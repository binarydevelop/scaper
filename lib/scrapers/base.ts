import type { Job, JobSource, JobSourceType } from "@/lib/types";

export interface ScraperAdapter {
  source: JobSource;
  scrape(): Promise<Job[]>;
}

export function createMockJob(params: {
  id: string;
  title: string;
  company: string;
  location: string;
  source: JobSource;
  sourceType: JobSourceType;
  description: string;
  requirements: string[];
  applyUrl: string;
}): Job {
  return {
    ...params,
    type: params.location.toLowerCase().includes("remote") ? "remote" : "full-time",
    salary: "Compensation undisclosed",
    postedAt: new Date().toISOString(),
    status: "new",
    scrapedAt: new Date().toISOString()
  };
}
