import { createMockJob, type ScraperAdapter } from "@/lib/scrapers/base";

export const naukriScraper: ScraperAdapter = {
  source: "naukri",
  async scrape() {
    return [
      createMockJob({
        id: crypto.randomUUID(),
        title: "React Lead",
        company: "ScaleMint",
        location: "Hyderabad",
        source: "naukri",
        sourceType: "job_board",
        description: "Lead a team shipping modern frontend experiences.",
        requirements: ["React", "Leadership", "Architecture"],
        applyUrl: "https://example.com/scalemint/react-lead"
      })
    ];
  }
};
