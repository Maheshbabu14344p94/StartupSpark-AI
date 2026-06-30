// src/services/geminiService.js
import axios from 'axios';

/**
 * Sends the startup idea details to Google Gemini API and returns a structured analysis report.
 * @param {Object} ideaData Input data from the user
 * @param {string} ideaData.idea The core idea description
 * @param {string} ideaData.industry Selected industry
 * @param {string} ideaData.targetMarket Target market description
 * @param {string} ideaData.country Country/Region
 * @param {string} ideaData.businessModel Proposed business model
 * @returns {Promise<Object>} The parsed validation report object
 */
export const analyzeStartupIdea = async (ideaData) => {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('Gemini API key is not configured. Please define EXPO_PUBLIC_GEMINI_API_KEY in your .env file.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const prompt = `
You are a senior startup consultant, venture capitalist, and business strategist.
Analyze the following startup idea.

Startup Idea Details:
- Startup Idea: "${ideaData.idea}"
- Industry: ${ideaData.industry || 'General/Not Specified'}
- Target Market: ${ideaData.targetMarket || 'General/Not Specified'}
- Country/Region: ${ideaData.country || 'Global'}
- Proposed Business Model: ${ideaData.businessModel || 'General/Not Specified'}

Evaluate the following metrics (from 0 to 100):
1. Market Demand: Evaluates customer need and market size (0-100).
2. Competition Level: Evaluates competitive threat level (0-100 where 100 means extremely high competition, and 0 means no competition).
3. Revenue Potential: Evaluates monetization power and price viability (0-100).
4. Scalability: Evaluates ability to grow without proportional cost increase (0-100).
5. Risk Level: Evaluates operational, legal, and execution risks (0-100 where 100 is high risk, 0 is low risk).
6. Innovation Score: Evaluates uniqueness, technology moat, or differentiation (0-100).

Determine a suitable badge category based on the Overall Score:
- If Overall Score is >= 85: "Investor Ready"
- If Overall Score is 65-84: "Strong Potential Startup"
- If Overall Score is < 65: "Needs Refinement"

Provide a professional, investor-style report.
You MUST respond with a JSON object containing the exact structure below. Do not include any explanation outside of the JSON.

Expected JSON Structure:
{
  "overallScore": number,
  "badge": "Investor Ready" | "Strong Potential Startup" | "Needs Refinement",
  "marketDemandScore": number,
  "marketDemandDesc": "Brief 1-sentence analysis of market demand",
  "competitionScore": number,
  "competitionDesc": "Brief 1-sentence analysis of competition",
  "revenueScore": number,
  "revenueDesc": "Brief 1-sentence analysis of revenue potential",
  "scalabilityScore": number,
  "scalabilityDesc": "Brief 1-sentence analysis of scalability",
  "riskScore": number,
  "riskDesc": "Brief 1-sentence analysis of risk profile",
  "innovationScore": number,
  "innovationDesc": "Brief 1-sentence analysis of innovation level",
  "executiveSummary": "A concise, professional 2-3 sentence executive summary of the startup idea and its viability.",
  "strengths": ["Strength detail 1", "Strength detail 2", "Strength detail 3"],
  "weaknesses": ["Weakness detail 1", "Weakness detail 2", "Weakness detail 3"],
  "risks": ["Risk detail 1", "Risk detail 2", "Risk detail 3"],
  "opportunities": ["Opportunity detail 1", "Opportunity detail 2", "Opportunity detail 3"],
  "suggestedImprovements": ["Actionable improvement 1", "Actionable improvement 2", "Actionable improvement 3"],
  "recommendedBusinessModel": {
    "strategy": "e.g. Freemium + Subscription",
    "reason": "Brief reason why this model fits best."
  },
  "successProbability": number
}
`;

  try {
    const response = await axios.post(
      endpoint,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2, // Low temperature for more deterministic analysis structures
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 25000, // 25s timeout for AI response
      }
    );

    const candidateText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!candidateText) {
      throw new Error('Empty response received from the Gemini API.');
    }

    // Parse response
    const parsedData = JSON.parse(candidateText.trim());
    return parsedData;

  } catch (error) {
    console.error('Gemini API Error:', error?.response?.data || error.message);
    if (error.code === 'ECONNABORTED') {
      throw new Error('Connection timed out. Gemini API took too long to respond. Please try again.');
    }
    if (error.response) {
      throw new Error(`API Error: ${error.response.data?.error?.message || 'Server returned an error.'}`);
    }
    // If JSON parsing fails or other issues
    if (error instanceof SyntaxError) {
      throw new Error('Failed to parse the AI analysis report format. Please try again.');
    }
    throw error;
  }
};

/**
 * Generates copywriting pitches (one-liner, elevator pitch, cold email) for a startup idea.
 * @param {string} idea The startup idea description
 * @returns {Promise<Object>} The generated pitches object
 */
export const generateCopywritingPitches = async (idea) => {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('Gemini API key is not configured.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const prompt = `
You are an expert startup copywriter and positioning consultant.
Generate three types of copywriting pitches for this startup idea: "${idea}"

Pitches to generate:
1. One-Liner (Twitter/X bio style, < 140 chars)
2. Elevator Pitch (30 seconds, 3 brief paragraphs covering Problem, Solution, and Market hook)
3. Cold Investor Email (A short email to a VC containing Subject, hook, details, and call to action)

You MUST respond with a JSON object containing the exact structure below. Do not include any explanation outside of the JSON.

Expected JSON Structure:
{
  "oneLiner": "One-liner text",
  "elevatorPitch": "Elevator pitch text",
  "coldEmail": {
    "subject": "Email Subject Line",
    "body": "Dear [Investor],\\n\\n[Hook...]\\n\\n[Body...]\\n\\nBest,\\n[Founder]"
  }
}
`;

  try {
    const response = await axios.post(
      endpoint,
      {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.7, // Higher temp for more creative copywriting
        },
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 20000,
      }
    );

    const candidateText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) throw new Error('Empty response received.');
    return JSON.parse(candidateText.trim());
  } catch (error) {
    console.error('Gemini Copywriting Error:', error);
    throw new Error('Failed to generate pitch copy. Please check network and try again.');
  }
};

/**
 * Generates an MVP Launch Playbook with 5 validation tasks.
 * @param {string} idea The startup idea description
 * @param {string} businessModel The business model context
 * @returns {Promise<Object>} Playbook task list object
 */
export const generateLaunchPlaybook = async (idea, businessModel) => {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('Gemini API key is not configured.');
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const prompt = `
You are an expert lean startup coach.
Create a step-by-step MVP launch playbook consisting of 5 actionable tasks to build and validate this startup idea: "${idea}"
Business Model Context: "${businessModel}"

Provide 5 validation tasks. Format each task with a Title, Description, and success criteria.
You MUST respond with a JSON object containing the exact structure below. Do not include any explanation outside of the JSON.

Expected JSON Structure:
{
  "tasks": [
    {
      "step": 1,
      "title": "Title of Step 1",
      "description": "Actionable explanation of what the founder should do",
      "successCriteria": "Clear measurable metric to declare success"
    },
    {
      "step": 2,
      "title": "Title of Step 2",
      "description": "Actionable explanation",
      "successCriteria": "Clear metric"
    },
    {
      "step": 3,
      "title": "Title of Step 3",
      "description": "Actionable explanation",
      "successCriteria": "Clear metric"
    },
    {
      "step": 4,
      "title": "Title of Step 4",
      "description": "Actionable explanation",
      "successCriteria": "Clear metric"
    },
    {
      "step": 5,
      "title": "Title of Step 5",
      "description": "Actionable explanation",
      "successCriteria": "Clear metric"
    }
  ]
}
`;

  try {
    const response = await axios.post(
      endpoint,
      {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.5,
        },
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 20000,
      }
    );

    const candidateText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidateText) throw new Error('Empty response received.');
    return JSON.parse(candidateText.trim());
  } catch (error) {
    console.error('Gemini Playbook Error:', error);
    throw new Error('Failed to generate launch playbook. Please try again.');
  }
};
