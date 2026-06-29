import { NextResponse } from "next/server";
import { getAppSession } from "@/lib/auth";
import { scoreAndFilterJobs } from "@/lib/matcher";
import { runAllScrapers } from "@/lib/scrapers";
import { getProfile, addJobs, getScrapeSummary } from "@/lib/store";

export async function GET() {
  return POST();
}

export async function POST() {
  const session = await getAppSession();
  const profile = await getProfile(session?.user);
  const scrape = await runAllScrapers();
  const scored = await scoreAndFilterJobs(profile, scrape.jobs);
  const inserted = await addJobs(scored, session?.user);

  return NextResponse.json(
    getScrapeSummary(
      scrape.results.map((entry) => ({
        ...entry,
        newJobs: inserted.filter((job) => job.source === entry.source).length
      }))
    )
  );
}
