import type { MealLog, Plan, UserProfile, WorkoutLog } from '../types';

const read = <T,>(key: string, fallback: T): T => {
  try { const raw = localStorage.getItem(`amr:${key}`); return raw ? JSON.parse(raw) as T : fallback; }
  catch { return fallback; }
};
const write = (key: string, value: unknown) => localStorage.setItem(`amr:${key}`, JSON.stringify(value));
export const demoStore = {
  getProfile: (uid: string) => read<UserProfile | null>(`profile:${uid}`, null),
  setProfile: (p: UserProfile) => write(`profile:${p.uid}`, p),
  getMeals: (uid: string) => read<MealLog[]>(`meals:${uid}`, []),
  setMeals: (uid: string, rows: MealLog[]) => write(`meals:${uid}`, rows),
  getWorkouts: (uid: string) => read<WorkoutLog[]>(`workouts:${uid}`, []),
  setWorkouts: (uid: string, rows: WorkoutLog[]) => write(`workouts:${uid}`, rows),
  getMealPlan: (uid: string) => read<Plan | null>(`meal-plan:${uid}`, null),
  setMealPlan: (uid: string, plan: Plan) => write(`meal-plan:${uid}`, plan),
  getWorkoutPlan: (uid: string) => read<Plan | null>(`workout-plan:${uid}`, null),
  setWorkoutPlan: (uid: string, plan: Plan) => write(`workout-plan:${uid}`, plan),
  getTrainees: () => read<UserProfile[]>('trainees', []),
  setTrainees: (rows: UserProfile[]) => write('trainees', rows)
};
