import { createMockJob, type ScraperAdapter } from "@/lib/scrapers/base";

export const internshalaScraper: ScraperAdapter = {
  source: "internshala",
  async scrape() {
    return [
      createMockJob({
        id: crypto.randomUUID(),
        title: "Frontend Internship",
        company: "Pixel Birch",
        location: "Remote",
        source: "internshala",
        sourceType: "job_board",
        description: "Internship role for frontend and UI work.",
        requirements: ["React", "HTML", "CSS"],
        applyUrl: "https://example.com/pixel-birch/frontend-internship"
      })
    ];
  }
};
