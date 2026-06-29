import { scoreJobsWithGemini } from "@/lib/gemini";
import type { Job, UserProfile } from "@/lib/types";

export async function scoreAndFilterJobs(profile: UserProfile, jobs: Job[]) {
  const scores = await scoreJobsWithGemini(
    profile,
    jobs.map((job) => ({
      title: job.title,
      description: job.description,
      requirements: job.requirements
    }))
  );

  return jobs
    .map((job, index) => ({
      ...job,
      matchScore: scores[index]?.matchScore ?? 0,
      matchData: scores[index]
    }))
    .filter((job) => (job.matchScore ?? 0) >= profile.preferences.minMatchScore);
}
