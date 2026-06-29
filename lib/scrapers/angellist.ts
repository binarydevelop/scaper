import { createMockJob, type ScraperAdapter } from "@/lib/scrapers/base";

export const angellistScraper: ScraperAdapter = {
  source: "angellist",
  async scrape() {
    return [
      createMockJob({
        id: crypto.randomUUID(),
        title: "Founding Full Stack Engineer",
        company: "VaultRiver",
        location: "Remote",
        source: "angellist",
        sourceType: "job_board",
        description: "Own product and platform at a seed-stage startup.",
        requirements: ["React", "Node.js", "Postgres", "Ownership"],
        applyUrl: "https://example.com/vaultriver/founding-fullstack-engineer"
      })
    ];
  }
};
