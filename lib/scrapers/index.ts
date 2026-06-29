import { angellistScraper } from "@/lib/scrapers/angellist";
import { indeedScraper } from "@/lib/scrapers/indeed";
import { internshalaScraper } from "@/lib/scrapers/internshala";
import { linkedinScraper } from "@/lib/scrapers/linkedin";
import { naukriScraper } from "@/lib/scrapers/naukri";
import { twitterScraper } from "@/lib/scrapers/twitter";
import type { ScrapeRunResult } from "@/lib/types";

const adapters = [
  linkedinScraper,
  naukriScraper,
  indeedScraper,
  twitterScraper,
  angellistScraper,
  internshalaScraper
];

export async function runAllScrapers() {
  const settled = await Promise.allSettled(adapters.map((adapter) => adapter.scrape()));

  const results = settled.map((item, index): ScrapeRunResult => {
    const source = adapters[index].source;
    if (item.status === "fulfilled") {
      return {
        source,
        found: item.value.length,
        newJobs: item.value.length,
        status: "done"
      };
    }

    return {
      source,
      found: 0,
      newJobs: 0,
      status: "failed",
      message: item.reason instanceof Error ? item.reason.message : "Unknown scraper failure"
    };
  });

  const jobs = settled.flatMap((item) => (item.status === "fulfilled" ? item.value : []));

  return { jobs, results };
}
