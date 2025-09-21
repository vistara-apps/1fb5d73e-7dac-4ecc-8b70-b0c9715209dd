import OpenAI from 'openai';
import { OnboardingData, HairCarePlan, ProtocolStep, ForbiddenAction, ProductRecommendation, TrimAdvice } from './types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateHairCarePlan(data: OnboardingData): Promise<Partial<HairCarePlan>> {
  const prompt = `
    Generate a comprehensive hair care plan for someone who recently had ${data.treatmentType} hair straightening treatment on ${data.treatmentDate}.
    
    Hair details:
    - Hair type: ${data.hairType}
    - Treatment: ${data.treatmentType}
    - Treatment date: ${data.treatmentDate}
    - Concerns: ${data.concerns.join(', ')}
    - Budget: ${data.budgetRange}
    - Time commitment: ${data.timeCommitment}
    
    Please provide:
    1. Immediate protocol steps (first 48-72 hours)
    2. Daily care routine
    3. Weekly maintenance
    4. Monthly treatments
    5. Critical forbidden actions
    6. Product recommendations
    7. Trim advice
    
    Focus on preventing common issues like hair flattening (压头发了) and maintaining treatment results.
    
    Format the response as JSON with the following structure:
    {
      "protocolSteps": [{"title": "", "description": "", "timeframe": "", "priority": "", "category": ""}],
      "forbiddenList": [{"action": "", "reason": "", "severity": "", "duration": ""}],
      "productRecs": [{"name": "", "description": "", "reason": "", "category": "", "priority": 1}],
      "trimAdvice": {"recommendedFrequency": "", "nextTrimDate": "", "signs": [], "tips": []}
    }
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a professional hair care specialist with expertise in post-chemical treatment care. Provide detailed, actionable advice.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error('No response from AI');

    return JSON.parse(response);
  } catch (error) {
    console.error('Error generating hair care plan:', error);
    throw new Error('Failed to generate personalized hair care plan');
  }
}

export async function generatePersonalizedAdvice(question: string, userPlan: HairCarePlan): Promise<string> {
  const prompt = `
    Based on the user's hair care plan and treatment history, provide personalized advice for this question: "${question}"
    
    User's treatment: ${userPlan.userId}
    Current protocol steps: ${userPlan.protocolSteps.map(step => step.title).join(', ')}
    
    Provide a helpful, specific answer that relates to their treatment and current care routine.
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a hair care expert providing personalized advice based on the user\'s specific treatment and care plan.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.6,
      max_tokens: 500,
    });

    return completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate advice at this time. Please try again.';
  } catch (error) {
    console.error('Error generating personalized advice:', error);
    throw new Error('Failed to generate personalized advice');
  }
}
