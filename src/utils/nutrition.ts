import type { Food, MealLog, NutritionTotals } from '../types';
export function nutritionForGrams(food: Food, grams: number): NutritionTotals {
  const multiplier = Math.max(0, Number.isFinite(grams) ? grams : 0) / 100;
  return {
    calories: round(food.caloriesPer100g * multiplier),
    protein: round(food.proteinPer100g * multiplier),
    carbs: round(food.carbsPer100g * multiplier),
    fat: round(food.fatPer100g * multiplier)
  };
}
export function sumNutrition(rows: MealLog[]): NutritionTotals {
  return rows.reduce((acc, row) => ({ calories: acc.calories + row.calories, protein: acc.protein + row.protein, carbs: acc.carbs + row.carbs, fat: acc.fat + row.fat }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
}
const round = (n: number) => Math.round(n * 10) / 10;
