'use client';

import { Card } from './Card';
import { Button } from './Button';
import { ProductRecommendation } from '../../lib/types';
import { formatCurrency } from '../../lib/utils';
import { Star, ExternalLink } from 'lucide-react';

interface ProductCardProps {
  recommendation: ProductRecommendation;
}

export function ProductCard({ recommendation }: ProductCardProps) {
  const { product, reason, isPremium } = recommendation;

  return (
    <Card className="p-4 relative">
      {isPremium && (
        <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
          Premium
        </div>
      )}
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-textPrimary text-lg">{product.name}</h3>
          <p className="text-sm text-textSecondary capitalize">{product.category}</p>
        </div>
        
        <p className="text-textSecondary text-sm leading-relaxed">
          {product.description}
        </p>
        
        <div className="bg-accent/10 p-3 rounded-lg">
          <p className="text-sm text-textPrimary">
            <strong>Why recommended:</strong> {reason}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-textPrimary">
              {formatCurrency(product.price)}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm text-textSecondary">{product.rating}</span>
            </div>
          </div>
          
          <Button variant="primary" size="sm">
            <ExternalLink className="w-4 h-4 mr-2" />
            View Product
          </Button>
        </div>
      </div>
    </Card>
  );
}
