import { generatePlanner } from "../services/ai.services.js";
import { transformGeminiPlanToDB } from "../utils/plans.transformer.js";
import plansModel from "../model/plans.model.js";
import profileModel from '../model/profile.model.js'

export const createPlan = async (req, res) => {
    try {

        const userId = req.user.id
        const profile = await profileModel.findOne({ user: userId })
        if (!profile) {
            return res.status(400).json({ message: "Profile not found" });
        }

        const prompt = `
Generate a study plan in STRICT JSON format.

User Data:
- Subjects: ${profile.subjects}
- Daily Study Hours: ${profile.dailyStudyHours}
- Deadline: ${profile.deadline}

Rules:
- Balance subjects
- Prioritize weak subjects
- Include revision
- Do not exceed daily hours

Output ONLY valid JSON (no text, no explanation):

{
  "plan": [
    {
      "day": "Day 1",
      "tasks": [
        {
          "subject": "string",
          "topic": "string",
          "duration": number
        }
      ]
    }
  ]
}
`;
        const geminiResponse = await generatePlanner(prompt)
        if (!geminiResponse || !geminiResponse.plan) {
            return res.status(500).json({
                message: "AI failed to generate valid plan"
            });
        }
        const planData = transformGeminiPlanToDB(geminiResponse, userId)

        const plan = await plansModel.create(planData)
        res.status(201).json(plan);

    } catch (error) {
        console.log(error)
    }
}

export const createProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            exam,
            subjects,
            dailyStudyHours,
            deadline,
            weaksubjects,
            strongsubjects,
            preferences
        } = req.body;

        console.log("DESTRUCTURED:", {
            exam,
            dailyStudyHours,
            deadline
        });

        const profile = await profileModel.findOneAndUpdate(
            { user: userId },
            {
                user: userId,
                exam,
                subjects,
                dailyStudyHours,
                deadline,
                weaksubjects,
                strongsubjects,
                preferences
            },
            { new: true, upsert: true }
        );

        res.status(200).json(profile);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating profile" });
    }
};