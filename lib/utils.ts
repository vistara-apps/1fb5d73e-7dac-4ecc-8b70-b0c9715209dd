import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getDaysAgo(date: string | Date): number {
  const now = new Date();
  const past = new Date(date);
  const diffTime = Math.abs(now.getTime() - past.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generatePlanId(): string {
  return `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getTreatmentDisplayName(treatmentType: string): string {
  const treatments: Record<string, string> = {
    chemical: 'Chemical Straightening',
    heat: 'Heat Straightening',
    keratin: 'Keratin Treatment',
    japanese: 'Japanese Straightening',
    brazilian: 'Brazilian Blowout',
  };
  return treatments[treatmentType] || treatmentType;
}

export function getHairTypeDisplayName(hairType: string): string {
  const types: Record<string, string> = {
    fine: 'Fine Hair',
    medium: 'Medium Hair',
    thick: 'Thick Hair',
    coarse: 'Coarse Hair',
  };
  return types[hairType] || hairType;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
