'use client';

import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ProductRecommendation } from '../lib/types';
import { Star, Lock, ExternalLink, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  recommendation: ProductRecommendation;
  onUnlockPremium: (productId: string) => void;
}

export function ProductCard({ recommendation, onUnlockPremium }: ProductCardProps) {
  const { product, reason, priority, isPremium } = recommendation;

  if (!product) {
    return (
      <Card className="p-4">
        <p className="text-textSecondary">Product information unavailable</p>
      </Card>
    );
  }

  const getPriorityColor = (priority: number) => {
    if (priority >= 8) return 'text-green-600 bg-green-100';
    if (priority >= 6) return 'text-blue-600 bg-blue-100';
    if (priority >= 4) return 'text-orange-600 bg-orange-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'shampoo': return '🧴';
      case 'conditioner': return '💧';
      case 'treatment': return '✨';
      case 'styling': return '💫';
      case 'protection': return '🛡️';
      default: return '🔹';
    }
  };

  return (
    <Card className={`p-4 transition-all duration-200 hover:shadow-lg ${
      isPremium ? 'border-primary/30 bg-primary/5' : ''
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-lg">{getCategoryIcon(product.category)}</span>
          <div>
            <h3 className="font-semibold text-textPrimary">{product.name}</h3>
            <p className="text-xs text-textSecondary capitalize">{product.category}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(priority)}`}>
            Priority {priority}/10
          </span>
          {isPremium && (
            <div className="flex items-center space-x-1 text-primary">
              <Lock className="w-3 h-3" />
              <span className="text-xs">Premium</span>
            </div>
          )}
        </div>
      </div>

      <p className="text-textSecondary text-sm mb-4 leading-relaxed">
        {product.description}
      </p>

      {isPremium ? (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Lock className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Premium Insight</span>
          </div>
          <p className="text-xs text-textSecondary mb-3">
            Unlock detailed analysis, ingredient breakdown, and personalized usage tips.
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onUnlockPremium(product.productId)}
            className="w-full"
          >
            Unlock for $0.50
          </Button>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-3 mb-4">
          <p className="text-sm text-textSecondary">
            <strong>Why recommended:</strong> {reason}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-sm text-textSecondary ml-1">
            {product.rating.toFixed(1)}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="font-semibold text-textPrimary">
            ${product.price.toFixed(2)}
          </span>
          {product.affiliateLink && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => window.open(product.affiliateLink, '_blank')}
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Buy
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
