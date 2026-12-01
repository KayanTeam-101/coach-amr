export type UserRole = 'trainee' | 'coach';
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  age: number;
  weightKg?: number;
  country: string;
  city: string;
  planKey?: string;
  role: UserRole;
  coachUid?: string | null;
  createdAt: string;
}
export interface Food {
  id: string;
  name: string;
  category: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  defaultServing: number;
  source: string;
}
export type MealType = 'إفطار' | 'غداء' | 'عشاء' | 'سناك';
export interface MealLog {
  id: string;
  uid: string;
  date: string;
  mealType: MealType;
  foodId: string;
  foodName: string;
  grams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: string;
}
export interface Exercise {
  id: string;
  name: string;
  category: string;
  sets: number;
  reps: string;
  restSeconds: number;
  duration?: string;
  note: string;
  done?: boolean;
}
export interface WorkoutLog {
  id: string;
  uid: string;
  date: string;
  title: string;
  completed: boolean;
  completedExercises: number;
  totalExercises: number;
  durationMinutes: number;
}
export interface Plan {
  id: string;
  title: string;
  note?: string;
  exercises?: Exercise[];
  meals?: Array<{ name: string; time: string; items: string[]; note?: string }>;
  nutritionTargets?: Partial<NutritionTotals>;
  updatedAt: string;
}
export interface NutritionTotals { calories: number; protein: number; carbs: number; fat: number }
export interface AuthSession { uid: string; email: string; displayName: string; role: UserRole; demo?: boolean }
