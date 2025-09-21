export interface User {
  userId: string;
  hairType: 'fine' | 'medium' | 'thick' | 'coarse';
  treatmentType: 'chemical' | 'heat' | 'keratin' | 'japanese' | 'brazilian';
  preferences: string[];
  purchaseHistory: Purchase[];
  onboardingData?: OnboardingData;
}

export interface OnboardingData {
  treatmentType: 'chemical' | 'heat' | 'keratin' | 'japanese' | 'brazilian';
  treatmentDate: string;
  hairType: 'fine' | 'medium' | 'thick' | 'coarse';
  concerns: string[];
  hairLength: 'short' | 'medium' | 'long';
  previousTreatments: string[];
  currentProducts: string[];
  budgetRange?: string;
  timeCommitment?: string;
}

export interface HairCarePlan {
  planId: string;
  userId: string;
  protocolSteps: ProtocolStep[];
  forbiddenList: ForbiddenAction[];
  productRecs: ProductRecommendation[];
  trimAdvice: TrimAdvice;
  createdAt: string;
  updatedAt: string;
}

export interface ProtocolStep {
  id: string;
  title: string;
  description: string;
  timeframe: string;
  priority: 'high' | 'medium' | 'low';
  category: 'immediate' | 'daily' | 'weekly' | 'monthly';
}

export interface ForbiddenAction {
  id: string;
  action: string;
  reason: string;
  severity: 'critical' | 'high' | 'medium';
  timeframe: string;
}

export interface Product {
  productId: string;
  name: string;
  description: string;
  affiliateLink: string;
  compatibleTreatments: string[];
  price: number;
  rating: number;
  category: 'shampoo' | 'conditioner' | 'treatment' | 'styling' | 'protection';
}

export interface ProductRecommendation {
  product: Product;
  reason: string;
  priority: number;
  isPremium: boolean;
}

export interface TrimAdvice {
  recommendedDate: string;
  reason: string;
  signs: string[];
}

export interface Purchase {
  id: string;
  type: 'personalized_plan' | 'product_recommendation' | 'expert_qa';
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface AIResponse {
  protocolSteps: ProtocolStep[];
  forbiddenList: ForbiddenAction[];
  productRecommendations: ProductRecommendation[];
  trimAdvice: TrimAdvice;
  personalizedTips: string[];
}
