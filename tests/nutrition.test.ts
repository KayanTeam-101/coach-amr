import { describe, expect, it } from 'vitest';
import { nutritionForGrams, sumNutrition } from '../src/utils/nutrition';
import type { Food, MealLog } from '../src/types';

const rice: Food = { id: 'rice', name: 'أرز مطبوخ', category: 'حبوب', caloriesPer100g: 130, proteinPer100g: 2.7, carbsPer100g: 28.2, fatPer100g: 0.3, defaultServing: 100, source: 'test' };

describe('nutritionForGrams', () => {
  it('calculates macros proportionally for 100g', () => {
    expect(nutritionForGrams(rice, 100)).toEqual({ calories: 130, protein: 2.7, carbs: 28.2, fat: 0.3 });
  });
  it('calculates half portions and rounds to one decimal', () => {
    expect(nutritionForGrams(rice, 50)).toEqual({ calories: 65, protein: 1.4, carbs: 14.1, fat: 0.2 });
  });
  it('does not return negative quantities', () => {
    expect(nutritionForGrams(rice, -20)).toEqual({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  });
});

describe('sumNutrition', () => {
  it('sums multiple meal rows', () => {
    const rows: MealLog[] = [
      { id: '1', uid: 'u', date: '2026-12-01', mealType: 'إفطار', foodId: 'rice', foodName: 'أرز', grams: 100, calories: 130, protein: 2.7, carbs: 28.2, fat: 0.3, createdAt: '' },
      { id: '2', uid: 'u', date: '2026-12-01', mealType: 'غداء', foodId: 'rice', foodName: 'أرز', grams: 50, calories: 65, protein: 1.4, carbs: 14.1, fat: 0.2, createdAt: '' }
    ];
    expect(sumNutrition(rows)).toEqual({ calories: 195, protein: 4.1, carbs: 42.3, fat: 0.5 });
  });
});
