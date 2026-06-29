import { createMockJob, type ScraperAdapter } from "@/lib/scrapers/base";

export const linkedinScraper: ScraperAdapter = {
  source: "linkedin",
  async scrape() {
    return [
      createMockJob({
        id: crypto.randomUUID(),
        title: "Frontend Platform Engineer",
        company: "Helix Stack",
        location: "Remote",
        source: "linkedin",
        sourceType: "job_board",
        description: "Build scalable product interfaces and hiring workflows.",
        requirements: ["React", "Next.js", "Product ownership"],
        applyUrl: "https://example.com/helix-stack/frontend-platform-engineer"
      }),
      createMockJob({
        id: crypto.randomUUID(),
        title: "We are hiring: Founding Engineer",
        company: "Crafted Labs",
        location: "Bengaluru",
        source: "linkedin",
        sourceType: "social_post",
        description: "Hiring post sourced from LinkedIn feed monitoring.",
        requirements: ["Startup experience", "TypeScript", "Rapid execution"],
        applyUrl: "https://example.com/crafted-labs/founding-engineer"
      })
    ];
  }
};
