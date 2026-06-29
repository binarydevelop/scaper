import { NextResponse } from "next/server";
import { notifyHighMatchJobs } from "@/lib/notifications";
import { scoreAndFilterJobs } from "@/lib/matcher";
import { runAllScrapers } from "@/lib/scrapers";
import { addJobs, getProfile } from "@/lib/store";

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const expected = process.env.CRON_SECRET;

  if (expected && authHeader !== `Bearer ${expected}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await getProfile();
  const scrape = await runAllScrapers();
  const scored = await scoreAndFilterJobs(profile, scrape.jobs);
  const inserted = await addJobs(scored);
  const highMatch = inserted.filter((job) => (job.matchScore ?? 0) >= 80).length;
  const notification = await notifyHighMatchJobs(highMatch);

  return NextResponse.json({
    inserted: inserted.length,
    highMatch,
    notification,
    results: scrape.results
  });
}
