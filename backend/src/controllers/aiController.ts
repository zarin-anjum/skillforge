import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import Enrollment from "../models/Enrollment";
import Course from "../models/Course";

const GEMINI_MODEL = "gemini-1.5-flash"; // free tier model
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

async function callGemini(
  prompt: string,
  systemInstruction: string,
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY not configured");

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemInstruction }],
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Gemini API error: ${err}`);
  }

  const data = (await response.json()) as {
    candidates: { content: { parts: { text: string }[] } }[];
  };

  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

export const generateCourseContent = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { title, category, level, outcomes, targetAudience } = req.body;

    if (!title || !category) {
      res.status(400).json({ error: "Title and category are required" });
      return;
    }

    const system = `You are an expert e-learning content strategist.
Generate professional, engaging course content for an online learning platform.
Always respond with valid JSON only. No markdown fences, no explanation, just the raw JSON object.`;

    const prompt = `Generate complete course content for:
Title: "${title}"
Category: ${category}
Level: ${level || "beginner"}
Target Audience: ${targetAudience || "aspiring professionals"}
Learning Outcomes: ${outcomes || "not specified"}

Return a JSON object with these exact keys:
{
  "description": "comprehensive 3-4 paragraph course description",
  "shortDescription": "one compelling sentence under 150 chars",
  "requirements": ["3-5 prerequisite items"],
  "outcomes": ["5-7 specific learning outcomes starting with action verbs"],
  "tags": ["5-8 relevant SEO tags"],
  "curriculum": [
    {
      "section": "Section title",
      "lessons": [
        { "title": "Lesson title", "duration": 15, "preview": false }
      ]
    }
  ]
}
Curriculum should have 4-6 sections with 3-5 lessons each.
Return ONLY the JSON object, nothing else.`;

    const result = await callGemini(prompt, system);
    const clean = result.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    res.json({ success: true, data: parsed });
  } catch (err: unknown) {
    console.error("[AI] generateCourseContent error:", err);
    res.status(500).json({ error: "AI generation failed. Please try again." });
  }
};

export const generateLearningPath = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
  try {
    const { goal, currentSkills, availableHoursPerWeek } = req.body;

    if (!goal) {
      res.status(400).json({ error: "Learning goal is required" });
      return;
    }

    const enrollments = await Enrollment.find({ userId: req.userId })
      .populate("courseId", "title category level tags")
      .lean();

    const enrolledCourses = enrollments.map((e: any) => ({
      title: e.courseId?.title,
      category: e.courseId?.category,
      level: e.courseId?.level,
      progress: e.progress,
    }));

    const availableCourses = await Course.find({ status: "published" })
      .select("_id title category level price rating duration shortDescription")
      .sort("-rating")
      .limit(30)
      .lean();

    const system = `You are an expert career coach and learning path designer.
Create personalized, actionable learning paths based on user goals and history.
Always respond with valid JSON only. No markdown fences, no explanation, just the raw JSON object.`;

    const prompt = `Design a personalized learning path for a student:

Goal: "${goal}"
Current Skills: ${currentSkills || "none specified"}
Available Time: ${availableHoursPerWeek || 5} hours/week
Already Enrolled/Completed:
${enrolledCourses.length > 0 ? JSON.stringify(enrolledCourses, null, 2) : "None yet"}

Available Platform Courses:
${JSON.stringify(
  availableCourses.map((c) => ({
    id: c._id,
    title: c.title,
    category: c.category,
    level: c.level,
    duration: c.duration,
    rating: c.rating,
  })),
  null,
  2,
)}

Return JSON:
{
  "pathTitle": "Personalized path name",
  "summary": "2-3 sentence overview of this learning path",
  "estimatedWeeks": 12,
  "phases": [
    {
      "phase": 1,
      "title": "Foundation",
      "duration": "3 weeks",
      "description": "What you will accomplish",
      "recommendedCourseIds": ["id1", "id2"],
      "skills": ["skill1", "skill2"]
    }
  ],
  "milestones": ["milestone 1", "milestone 2", "milestone 3"],
  "careerOutcomes": ["outcome 1", "outcome 2"],
  "weeklyPlan": "Brief weekly study schedule advice"
}
Only reference course IDs from the provided available courses.
Return ONLY the JSON object, nothing else.`;

    const result = await callGemini(prompt, system);
    const clean = result.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    const allRecommendedIds = parsed.phases.flatMap(
      (p: any) => p.recommendedCourseIds || [],
    );
    const hydratedCourses = availableCourses.filter((c) =>
      allRecommendedIds.includes(c._id.toString()),
    );

    res.json({
      success: true,
      data: { ...parsed, availableCourses: hydratedCourses },
    });
  } catch (err: unknown) {
    console.error("[AI] generateLearningPath error:", err);
    res.status(500).json({ error: "AI generation failed. Please try again." });
  }
};
