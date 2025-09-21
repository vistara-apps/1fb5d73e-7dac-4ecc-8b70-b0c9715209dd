export interface User {
  userId: string;
  hairType: 'fine' | 'medium' | 'thick' | 'curly' | 'coily';
  treatmentType: 'chemical' | 'heat' | 'keratin' | 'japanese' | 'brazilian';
  treatmentDate: string;
  concerns: string[];
  preferences: {
    budgetRange: 'low' | 'medium' | 'high';
    timeCommitment: 'minimal' | 'moderate' | 'extensive';
  };
  purchaseHistory: Purchase[];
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
  duration: string;
}

export interface Product {
  productId: string;
  name: string;
  description: string;
  price: number;
  affiliateLink?: string;
  compatibleTreatments: string[];
  category: 'shampoo' | 'conditioner' | 'treatment' | 'styling' | 'protection';
  rating: number;
}

export interface ProductRecommendation {
  product: Product;
  reason: string;
  priority: number;
  isPremium: boolean;
}

export interface TrimAdvice {
  recommendedFrequency: string;
  nextTrimDate: string;
  signs: string[];
  tips: string[];
}

export interface Purchase {
  id: string;
  type: 'plan' | 'recommendation' | 'consultation';
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface OnboardingData {
  hairType: User['hairType'];
  treatmentType: User['treatmentType'];
  treatmentDate: string;
  concerns: string[];
  budgetRange: User['preferences']['budgetRange'];
  timeCommitment: User['preferences']['timeCommitment'];
}
