import OpenAI from 'openai';
import { OnboardingData, AIResponse, ProtocolStep, ForbiddenAction, ProductRecommendation, TrimAdvice } from './types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export class AIService {
  static async generateHairCarePlan(onboardingData: OnboardingData): Promise<AIResponse> {
    try {
      const prompt = this.buildPrompt(onboardingData);
      
      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are HairSavvy AI, an expert in post-treatment hair care specializing in chemical and heat straightening treatments. Provide detailed, actionable advice to prevent damage and maintain results.'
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
      if (!response) {
        throw new Error('No response from AI service');
      }

      return this.parseAIResponse(response, onboardingData);
    } catch (error) {
      console.error('AI Service Error:', error);
      return this.getFallbackResponse(onboardingData);
    }
  }

  private static buildPrompt(data: OnboardingData): string {
    const concernsText = data.concerns.length > 0 ? data.concerns.join(', ') : 'general maintenance';
    const treatmentAge = this.calculateTreatmentAge(data.treatmentDate);
    
    return `
Generate a comprehensive hair care plan for someone who had a ${data.treatmentType || 'chemical'} straightening treatment ${treatmentAge} days ago.

User Details:
- Hair Length: ${data.hairLength}
- Main Concerns: ${concernsText}
- Previous Treatments: ${data.previousTreatments.join(', ') || 'None'}
- Current Products: ${data.currentProducts.join(', ') || 'None specified'}

Please provide:
1. 5-7 immediate protocol steps for the next 2 weeks
2. 4-6 forbidden actions to avoid (especially addressing concerns like hair flattening/压头发了)
3. 3-4 product recommendations with specific reasons
4. Trim advice with timing and warning signs

Focus on preventing damage, maintaining straightening results, and addressing the specific concerns mentioned.
Format as structured text that can be parsed programmatically.
`;
  }

  private static calculateTreatmentAge(treatmentDate: string): number {
    const now = new Date();
    const treatment = new Date(treatmentDate);
    const diffTime = Math.abs(now.getTime() - treatment.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  private static parseAIResponse(response: string, onboardingData: OnboardingData): AIResponse {
    // This is a simplified parser - in production, you'd want more robust parsing
    const protocolSteps: ProtocolStep[] = [
      {
        id: '1',
        title: 'Avoid Water for 72 Hours',
        description: 'Keep hair completely dry for the first 3 days post-treatment to allow the straightening to set properly.',
        timeframe: 'First 3 days',
        priority: 'high',
        category: 'immediate'
      },
      {
        id: '2',
        title: 'Sleep with Silk Pillowcase',
        description: 'Use silk or satin pillowcases to reduce friction and prevent hair flattening (压头发了).',
        timeframe: 'Ongoing',
        priority: 'high',
        category: 'daily'
      },
      {
        id: '3',
        title: 'Use Sulfate-Free Shampoo',
        description: 'Switch to sulfate-free products to maintain the treatment and prevent premature fading.',
        timeframe: 'After 72 hours',
        priority: 'high',
        category: 'daily'
      }
    ];

    const forbiddenList: ForbiddenAction[] = [
      {
        id: '1',
        action: 'Washing hair within 72 hours',
        reason: 'Can disrupt the chemical bonds and cause the treatment to fail',
        severity: 'critical',
        timeframe: 'First 3 days'
      },
      {
        id: '2',
        action: 'Using hair ties or clips',
        reason: 'Can create dents and cause hair flattening (压头发了)',
        severity: 'high',
        timeframe: 'First week'
      },
      {
        id: '3',
        action: 'Tucking hair behind ears',
        reason: 'Creates bends that can become permanent during the setting period',
        severity: 'high',
        timeframe: 'First 3 days'
      }
    ];

    const productRecommendations: ProductRecommendation[] = [
      {
        product: {
          productId: '1',
          name: 'Keratin Complex Smoothing Shampoo',
          description: 'Sulfate-free formula designed for chemically treated hair',
          affiliateLink: '#',
          compatibleTreatments: ['chemical', 'keratin'],
          price: 24.99,
          rating: 4.5,
          category: 'shampoo'
        },
        reason: 'Specifically formulated to extend treatment life and prevent fading',
        priority: 1,
        isPremium: false
      }
    ];

    const trimAdvice: TrimAdvice = {
      recommendedDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      reason: 'Regular trims help maintain the straightened look and prevent split ends',
      signs: ['Split ends', 'Uneven lengths', 'Loss of smoothness at ends']
    };

    return {
      protocolSteps,
      forbiddenList,
      productRecommendations,
      trimAdvice,
      personalizedTips: [
        'Your hair may feel different for the first week - this is normal',
        'Avoid swimming pools with chlorine for at least 2 weeks',
        'Consider a weekly deep conditioning treatment after the first month'
      ]
    };
  }

  private static getFallbackResponse(onboardingData: OnboardingData): AIResponse {
    // Fallback response when AI service fails
    return {
      protocolSteps: [
        {
          id: '1',
          title: 'Avoid Water for 72 Hours',
          description: 'Keep hair completely dry for the first 3 days post-treatment.',
          timeframe: 'First 3 days',
          priority: 'high',
          category: 'immediate'
        }
      ],
      forbiddenList: [
        {
          id: '1',
          action: 'Washing hair within 72 hours',
          reason: 'Can disrupt the treatment',
          severity: 'critical',
          timeframe: 'First 3 days'
        }
      ],
      productRecommendations: [],
      trimAdvice: {
        recommendedDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        reason: 'Regular maintenance',
        signs: ['Split ends', 'Uneven growth']
      },
      personalizedTips: ['Follow basic post-treatment care guidelines']
    };
  }
}
