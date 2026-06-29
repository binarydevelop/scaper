import { GoogleGenerativeAI } from "@google/generative-ai";
import type { MatchData, UserProfile } from "@/lib/types";

const modelName = "gemini-2.0-flash";

export async function scoreJobsWithGemini(
  profile: UserProfile,
  jobs: Array<{ title: string; description: string; requirements: string[] }>
): Promise<MatchData[]> {
  if (!process.env.GEMINI_API_KEY) {
    return jobs.map((job, index) => ({
      matchScore: Math.max(55, 90 - index * 8),
      matchReasons: [`Strong overlap with ${profile.skills.slice(0, 3).join(", ")}`],
      gaps: ["Gemini API key missing, returned fallback scoring."],
      recommendApply: true,
      customCoverLetterPoints: [`Mention impact relevant to ${job.title}`]
    }));
  }

  const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = client.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: "application/json"
    }
  });

  const prompt = `
Score these jobs for the following user profile and respond with a JSON array.

Profile:
${JSON.stringify(profile)}

Jobs:
${JSON.stringify(jobs)}
`;

  const response = await model.generateContent(prompt);
  const text = response.response.text();
  return JSON.parse(text) as MatchData[];
}

export async function generateTailoredMaterials(jobTitle: string, jobDescription: string) {
  if (!process.env.GEMINI_API_KEY) {
    return {
      summary: `Tailored summary for ${jobTitle}`,
      coverLetter:
        `Dear Hiring Team,\n\nI am applying for the ${jobTitle} role. My background aligns closely with the position.\n\nBest regards`
    };
  }

  const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = client.getGenerativeModel({
    model: "gemini-1.5-pro",
    generationConfig: {
      responseMimeType: "application/json"
    }
  });

  const prompt = `
Generate tailored application materials as JSON with keys summary and coverLetter.
Job Title: ${jobTitle}
Job Description: ${jobDescription}
`;

  const response = await model.generateContent(prompt);
  return JSON.parse(response.response.text()) as { summary: string; coverLetter: string };
}
