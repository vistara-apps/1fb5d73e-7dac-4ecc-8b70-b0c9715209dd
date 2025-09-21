'use client';

import { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ProductCard } from './ProductCard';
import { ProductRecommendation } from '../lib/types';
import { ShoppingBag, Star, DollarSign } from 'lucide-react';

interface ProductRecommendationsProps {
  recommendations: ProductRecommendation[];
  userBudget: 'low' | 'medium' | 'high';
}

export function ProductRecommendations({ recommendations, userBudget }: ProductRecommendationsProps) {
  const [filter, setFilter] = useState<'all' | 'free' | 'premium'>('all');

  const budgetLabels = {
    low: 'Budget-Friendly',
    medium: 'Moderate',
    high: 'Premium'
  };

  const filteredRecommendations = recommendations.filter(rec => {
    if (filter === 'free') return !rec.isPremium;
    if (filter === 'premium') return rec.isPremium;
    return true;
  }).sort((a, b) => b.priority - a.priority);

  const handleUnlockPremium = (productId: string) => {
    // In a real app, this would handle the micro-transaction
    console.log('Unlocking premium recommendation:', productId);
    // For demo purposes, we'll just show an alert
    alert('Premium feature unlocked! In a real app, this would process a $0.50 payment.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-textPrimary mb-2">Product Recommendations</h2>
          <p className="text-textSecondary">
            Curated for your {budgetLabels[userBudget]} budget and treatment type
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <DollarSign className="w-4 h-4 text-textSecondary" />
          <span className="text-sm text-textSecondary">{budgetLabels[userBudget]}</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'all', label: 'All Products' },
          { id: 'free', label: 'Free Recommendations' },
          { id: 'premium', label: 'Premium Insights' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`flex-1 py-2 px-4 rounded-md transition-all duration-200 text-sm font-medium ${
              filter === tab.id
                ? 'bg-surface text-primary shadow-sm'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRecommendations.map((recommendation, index) => (
          <ProductCard
            key={recommendation.product?.productId || index}
            recommendation={recommendation}
            onUnlockPremium={handleUnlockPremium}
          />
        ))}
      </div>

      {filteredRecommendations.length === 0 && (
        <Card className="p-8 text-center">
          <ShoppingBag className="w-12 h-12 text-textSecondary mx-auto mb-4" />
          <p className="text-textSecondary">
            {filter === 'premium' 
              ? 'No premium recommendations available yet.'
              : 'No product recommendations found. Please regenerate your plan.'
            }
          </p>
        </Card>
      )}

      {/* Budget Upgrade Suggestion */}
      {userBudget === 'low' && (
        <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="flex items-start space-x-3">
            <Star className="w-5 h-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold text-textPrimary mb-2">
                Unlock Premium Product Insights
              </h3>
              <p className="text-textSecondary text-sm mb-3">
                Get detailed ingredient analysis, professional-grade recommendations, 
                and exclusive discounts for just $0.50 per product.
              </p>
              <Button variant="primary" size="sm">
                Upgrade Recommendations
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
