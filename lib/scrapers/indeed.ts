import { createMockJob, type ScraperAdapter } from "@/lib/scrapers/base";

export const indeedScraper: ScraperAdapter = {
  source: "indeed",
  async scrape() {
    return [
      createMockJob({
        id: crypto.randomUUID(),
        title: "UI Engineer",
        company: "Orbit Systems",
        location: "Remote",
        source: "indeed",
        sourceType: "job_board",
        description: "Build rich dashboard interfaces for ops teams.",
        requirements: ["TypeScript", "Charts", "UI systems"],
        applyUrl: "https://example.com/orbit-systems/ui-engineer"
      })
    ];
  }
};
