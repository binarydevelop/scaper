import { demoApplications, demoJobs, demoUser } from "@/lib/data";
import { createSupabaseServerClient, hasSupabaseEnv } from "@/lib/supabase";
import type {
  Application,
  ApplicationStatus,
  Job,
  JobSource,
  JobSourceType,
  JobStatus,
  ScrapeRunResult,
  UserPreferences,
  UserProfile
} from "@/lib/types";
import { dedupeKey } from "@/lib/utils";

type SessionActor = {
  email?: string | null;
  name?: string | null;
};

type UserRow = {
  id: string;
  email: string;
  name: string | null;
  profile_json: Record<string, unknown> | null;
  resume_url: string | null;
  resume_text: string | null;
  preferences_json: Record<string, unknown> | null;
  created_at?: string;
};

type JobRow = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: Job["type"];
  salary: string | null;
  description: string;
  requirements_json: string[] | null;
  posted_at: string;
  apply_url: string;
  source: JobSource;
  source_type: JobSourceType;
  match_score: number | null;
  match_data_json: Job["matchData"] | null;
  status: JobStatus;
  scraped_at: string;
  user_id: string;
};

type ApplicationRow = {
  id: string;
  job_id: string;
  user_id: string;
  applied_at: string;
  platform: JobSource;
  resume_used_url: string | null;
  cover_letter_text: string | null;
  status: ApplicationStatus;
  notes: string | null;
  follow_up_sent_at: string | null;
  response_received_at: string | null;
};

const jobs = [...demoJobs];
const applications = [...demoApplications];
let profile = demoUser;

function mapUserRowToProfile(row: UserRow): UserProfile {
  const profileJson = row.profile_json ?? {};
  const preferencesJson = row.preferences_json ?? {};

  return {
    id: row.id,
    email: row.email,
    name: row.name ?? String(profileJson.name ?? row.email),
    phone: String(profileJson.phone ?? ""),
    location: String(profileJson.location ?? ""),
    yearsOfExperience: Number(profileJson.yearsOfExperience ?? 0),
    skills: Array.isArray(profileJson.skills) ? profileJson.skills.map(String) : [],
    desiredRoles: Array.isArray(profileJson.desiredRoles) ? profileJson.desiredRoles.map(String) : [],
    salaryRange: String(profileJson.salaryRange ?? ""),
    industries: Array.isArray(profileJson.industries) ? profileJson.industries.map(String) : [],
    noticePeriod: String(profileJson.noticePeriod ?? ""),
    resumeUrl: row.resume_url ?? undefined,
    resumeText: row.resume_text ?? "",
    preferences: {
      blacklistCompanies: Array.isArray(preferencesJson.blacklistCompanies)
        ? preferencesJson.blacklistCompanies.map(String)
        : [],
      minMatchScore: Number(preferencesJson.minMatchScore ?? 60),
      dailyApplicationLimit: Number(preferencesJson.dailyApplicationLimit ?? 10),
      preferredJobType:
        preferencesJson.preferredJobType === "hybrid" || preferencesJson.preferredJobType === "onsite"
          ? preferencesJson.preferredJobType
          : "remote",
      desiredRoles: Array.isArray(preferencesJson.desiredRoles)
        ? preferencesJson.desiredRoles.map(String)
        : Array.isArray(profileJson.desiredRoles)
          ? profileJson.desiredRoles.map(String)
          : []
    }
  };
}

function mapProfileToUserRow(nextProfile: UserProfile) {
  return {
    email: nextProfile.email,
    name: nextProfile.name,
    resume_url: nextProfile.resumeUrl ?? null,
    resume_text: nextProfile.resumeText,
    profile_json: {
      phone: nextProfile.phone,
      location: nextProfile.location,
      yearsOfExperience: nextProfile.yearsOfExperience,
      skills: nextProfile.skills,
      desiredRoles: nextProfile.desiredRoles,
      salaryRange: nextProfile.salaryRange,
      industries: nextProfile.industries,
      noticePeriod: nextProfile.noticePeriod
    },
    preferences_json: nextProfile.preferences
  };
}

function mapJobRow(row: JobRow): Job {
  return {
    id: row.id,
    title: row.title,
    company: row.company,
    location: row.location,
    type: row.type,
    salary: row.salary ?? undefined,
    description: row.description,
    requirements: row.requirements_json ?? [],
    postedAt: row.posted_at,
    applyUrl: row.apply_url,
    source: row.source,
    sourceType: row.source_type,
    matchScore: row.match_score ?? undefined,
    matchData: row.match_data_json ?? undefined,
    status: row.status,
    scrapedAt: row.scraped_at
  };
}

function mapJobToInsert(job: Job, userId: string) {
  return {
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    type: job.type,
    salary: job.salary ?? null,
    description: job.description,
    requirements_json: job.requirements,
    posted_at: job.postedAt,
    apply_url: job.applyUrl,
    source: job.source,
    source_type: job.sourceType,
    match_score: job.matchScore ?? null,
    match_data_json: job.matchData ?? null,
    status: job.status,
    scraped_at: job.scrapedAt,
    user_id: userId
  };
}

function mapApplicationRow(row: ApplicationRow): Application {
  return {
    id: row.id,
    jobId: row.job_id,
    userId: row.user_id,
    appliedAt: row.applied_at,
    platform: row.platform,
    resumeUsedUrl: row.resume_used_url ?? undefined,
    coverLetterText: row.cover_letter_text ?? undefined,
    status: row.status,
    notes: row.notes ?? undefined,
    followUpSentAt: row.follow_up_sent_at ?? undefined,
    responseReceivedAt: row.response_received_at ?? undefined
  };
}

function mapApplicationToInsert(application: Application) {
  return {
    id: application.id,
    job_id: application.jobId,
    user_id: application.userId,
    applied_at: application.appliedAt,
    platform: application.platform,
    resume_used_url: application.resumeUsedUrl ?? null,
    cover_letter_text: application.coverLetterText ?? null,
    status: application.status,
    notes: application.notes ?? null,
    follow_up_sent_at: application.followUpSentAt ?? null,
    response_received_at: application.responseReceivedAt ?? null
  };
}

async function getOrCreateSupabaseProfile(actor?: SessionActor | null) {
  const client = createSupabaseServerClient();
  if (!client || !actor?.email) {
    return null;
  }

  const existing = await client.from("users").select("*").eq("email", actor.email).maybeSingle<UserRow>();
  if (existing.error) {
    throw existing.error;
  }

  if (existing.data) {
    return mapUserRowToProfile(existing.data);
  }

  const seededProfile: UserProfile = {
    ...demoUser,
    id: crypto.randomUUID(),
    email: actor.email,
    name: actor.name ?? demoUser.name
  };

  const inserted = await client
    .from("users")
    .insert({
      id: seededProfile.id,
      ...mapProfileToUserRow(seededProfile)
    })
    .select("*")
    .single<UserRow>();

  if (inserted.error) {
    throw inserted.error;
  }

  return mapUserRowToProfile(inserted.data);
}

async function getSupabaseJobs(userId: string) {
  const client = createSupabaseServerClient();
  if (!client) return null;

  const response = await client.from("jobs").select("*").eq("user_id", userId).order("posted_at", { ascending: false });
  if (response.error) {
    throw response.error;
  }

  return (response.data as JobRow[]).map(mapJobRow);
}

async function getSupabaseApplications(userId: string) {
  const client = createSupabaseServerClient();
  if (!client) return null;

  const response = await client
    .from("applications")
    .select("*")
    .eq("user_id", userId)
    .order("applied_at", { ascending: false });
  if (response.error) {
    throw response.error;
  }

  return (response.data as ApplicationRow[]).map(mapApplicationRow);
}

export function getStorageMode() {
  return hasSupabaseEnv() ? "supabase" : "demo";
}

export async function getProfile(actor?: SessionActor | null) {
  const supabaseProfile = await getOrCreateSupabaseProfile(actor);
  return supabaseProfile ?? profile;
}

export async function saveProfile(nextProfile: UserProfile, actor?: SessionActor | null) {
  const client = createSupabaseServerClient();
  if (!client || !actor?.email) {
    profile = nextProfile;
    return profile;
  }

  const currentProfile = await getOrCreateSupabaseProfile(actor);
  const mergedProfile = { ...nextProfile, id: currentProfile?.id ?? nextProfile.id, email: actor.email };
  const response = await client
    .from("users")
    .upsert({
      id: mergedProfile.id,
      ...mapProfileToUserRow(mergedProfile)
    })
    .select("*")
    .single<UserRow>();

  if (response.error) {
    throw response.error;
  }

  return mapUserRowToProfile(response.data);
}

export async function getJobs(actor?: SessionActor | null) {
  const currentProfile = await getProfile(actor);
  if (getStorageMode() === "supabase") {
    const remoteJobs = await getSupabaseJobs(currentProfile.id);
    if (remoteJobs) {
      return remoteJobs;
    }
  }

  return jobs;
}

export async function getApplications(actor?: SessionActor | null) {
  const currentProfile = await getProfile(actor);
  if (getStorageMode() === "supabase") {
    const remoteApplications = await getSupabaseApplications(currentProfile.id);
    if (remoteApplications) {
      return remoteApplications;
    }
  }

  return applications;
}

export async function updateJobStatus(jobId: string, status: JobStatus, actor?: SessionActor | null) {
  const client = createSupabaseServerClient();
  const currentProfile = await getProfile(actor);

  if (client && getStorageMode() === "supabase") {
    const response = await client
      .from("jobs")
      .update({ status })
      .eq("id", jobId)
      .eq("user_id", currentProfile.id)
      .select("*")
      .maybeSingle<JobRow>();

    if (response.error) {
      throw response.error;
    }

    return response.data ? mapJobRow(response.data) : null;
  }

  const job = jobs.find((entry) => entry.id === jobId);
  if (!job) {
    return null;
  }

  job.status = status;
  return job;
}

export async function addJobs(nextJobs: Job[], actor?: SessionActor | null) {
  const currentProfile = await getProfile(actor);
  const client = createSupabaseServerClient();

  if (client && getStorageMode() === "supabase") {
    const existingJobs = await getSupabaseJobs(currentProfile.id);
    const existing = new Set((existingJobs ?? []).map((job) => dedupeKey(job)));
    const insertedJobs = nextJobs.filter((job) => !existing.has(dedupeKey(job)));

    if (insertedJobs.length === 0) {
      return [];
    }

    const response = await client
      .from("jobs")
      .insert(insertedJobs.map((job) => mapJobToInsert(job, currentProfile.id)))
      .select("*");

    if (response.error) {
      throw response.error;
    }

    return (response.data as JobRow[]).map(mapJobRow);
  }

  const existing = new Set(jobs.map((job) => dedupeKey(job)));
  const inserted: Job[] = [];

  for (const job of nextJobs) {
    const key = dedupeKey(job);
    if (existing.has(key)) continue;
    jobs.unshift(job);
    existing.add(key);
    inserted.push(job);
  }

  return inserted;
}

export async function addApplication(application: Application, actor?: SessionActor | null) {
  const client = createSupabaseServerClient();
  const currentProfile = await getProfile(actor);
  const nextApplication = { ...application, userId: currentProfile.id };

  if (client && getStorageMode() === "supabase") {
    const response = await client
      .from("applications")
      .insert(mapApplicationToInsert(nextApplication))
      .select("*")
      .single<ApplicationRow>();

    if (response.error) {
      throw response.error;
    }

    await updateJobStatus(nextApplication.jobId, "applied", actor);
    return mapApplicationRow(response.data);
  }

  applications.unshift(nextApplication);
  await updateJobStatus(nextApplication.jobId, "applied", actor);
  return nextApplication;
}

export function getScrapeSummary(results: ScrapeRunResult[]) {
  const totalFound = results.reduce((sum, item) => sum + item.found, 0);
  const totalNew = results.reduce((sum, item) => sum + item.newJobs, 0);
  return { totalFound, totalNew, results };
}

export function buildProfileFromFormData(baseProfile: UserProfile, formData: FormData): UserProfile {
  const parseList = (key: string) =>
    String(formData.get(key) ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);

  const preferredJobType = String(formData.get("preferredJobType") ?? "remote");
  const preferences: UserPreferences = {
    blacklistCompanies: parseList("blacklistCompanies"),
    minMatchScore: Number(formData.get("minMatchScore") ?? baseProfile.preferences.minMatchScore),
    dailyApplicationLimit: Number(
      formData.get("dailyApplicationLimit") ?? baseProfile.preferences.dailyApplicationLimit
    ),
    preferredJobType:
      preferredJobType === "hybrid" || preferredJobType === "onsite" ? preferredJobType : "remote",
    desiredRoles: parseList("desiredRoles")
  };

  return {
    ...baseProfile,
    name: String(formData.get("name") ?? baseProfile.name),
    email: String(formData.get("email") ?? baseProfile.email),
    phone: String(formData.get("phone") ?? baseProfile.phone),
    location: String(formData.get("location") ?? baseProfile.location),
    yearsOfExperience: Number(formData.get("yearsOfExperience") ?? baseProfile.yearsOfExperience),
    skills: parseList("skills"),
    desiredRoles: parseList("desiredRoles"),
    salaryRange: String(formData.get("salaryRange") ?? baseProfile.salaryRange),
    industries: parseList("industries"),
    noticePeriod: String(formData.get("noticePeriod") ?? baseProfile.noticePeriod),
    resumeText: String(formData.get("resumeText") ?? baseProfile.resumeText),
    preferences
  };
}
