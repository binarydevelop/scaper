import { createMockJob, type ScraperAdapter } from "@/lib/scrapers/base";

export const twitterScraper: ScraperAdapter = {
  source: "twitter",
  async scrape() {
    return [
      createMockJob({
        id: crypto.randomUUID(),
        title: "Hiring: Senior Product Engineer",
        company: "Signal Forge",
        location: "Remote",
        source: "twitter",
        sourceType: "social_post",
        description: "Hiring post discovered from hashtag monitoring.",
        requirements: ["Next.js", "Node.js", "Fast iteration"],
        applyUrl: "https://example.com/signal-forge/senior-product-engineer"
      })
    ];
  }
};
