export type JobType = "full-time" | "part-time" | "contract" | "internship" | "remote";
export type JobSource =
  | "linkedin"
  | "naukri"
  | "indeed"
  | "twitter"
  | "angellist"
  | "internshala"
  | "custom";
export type JobSourceType = "job_board" | "social_post" | "career_page";
export type JobStatus =
  | "new"
  | "reviewed"
  | "applied"
  | "rejected"
  | "interview"
  | "offer"
  | "manual_required";
export type ApplicationStatus =
  | "applied"
  | "screening"
  | "interview"
  | "offer"
  | "rejected";

export interface MatchData {
  matchScore: number;
  matchReasons: string[];
  gaps: string[];
  recommendApply: boolean;
  customCoverLetterPoints: string[];
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  salary?: string;
  description: string;
  requirements: string[];
  postedAt: string;
  applyUrl: string;
  source: JobSource;
  sourceType: JobSourceType;
  matchScore?: number;
  matchData?: MatchData;
  status: JobStatus;
  scrapedAt: string;
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  appliedAt: string;
  platform: JobSource;
  resumeUsedUrl?: string;
  coverLetterText?: string;
  status: ApplicationStatus;
  notes?: string;
  followUpSentAt?: string;
  responseReceivedAt?: string;
}

export interface UserPreferences {
  blacklistCompanies: string[];
  minMatchScore: number;
  dailyApplicationLimit: number;
  preferredJobType: "remote" | "hybrid" | "onsite";
  desiredRoles: string[];
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone: string;
  location: string;
  yearsOfExperience: number;
  skills: string[];
  desiredRoles: string[];
  salaryRange: string;
  industries: string[];
  noticePeriod: string;
  resumeUrl?: string;
  resumeText: string;
  preferences: UserPreferences;
}

export interface ScrapeRunResult {
  source: JobSource;
  found: number;
  newJobs: number;
  status: "searching" | "done" | "failed";
  message?: string;
}
