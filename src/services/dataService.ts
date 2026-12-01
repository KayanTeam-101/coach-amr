import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, setDoc, where } from 'firebase/firestore';
import { db, firebaseConfigured } from '../lib/firebase';
import { demoStore } from '../lib/demoStore';
import type { MealLog, Plan, UserProfile, WorkoutLog } from '../types';

// Short-lived in-memory cache prevents repeat reads while moving between app pages.
// Writes invalidate only the affected user's cache keys; Firestore persistence remains the offline layer.
const CACHE_TTL_MS = 20_000;
const memoryCache = new Map<string, { at: number; value: unknown }>();
function cached<T>(key: string): T | undefined {
  const entry = memoryCache.get(key);
  if (!entry) return undefined;
  if (Date.now() - entry.at > CACHE_TTL_MS) { memoryCache.delete(key); return undefined; }
  return entry.value as T;
}
function storeCache<T>(key: string, value: T): T { memoryCache.set(key, { at: Date.now(), value }); return value; }
function invalidate(key: string) { memoryCache.delete(key); }
function invalidateUser(uid: string, prefix: string) { invalidate(`${prefix}:${uid}`); }

export async function listMeals(uid: string, date: string): Promise<MealLog[]> {
  const key = `meals:${uid}:${date}`;
  const hit = cached<MealLog[]>(key); if (hit) return hit;
  let rows: MealLog[];
  if (firebaseConfigured && db) {
    const q = query(collection(db, 'users', uid, 'mealLogs'), where('date', '==', date), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as MealLog);
  } else rows = demoStore.getMeals(uid).filter((row) => row.date === date);
  return storeCache(key, rows);
}
export async function createMeal(row: MealLog): Promise<MealLog> {
  let saved = row;
  if (firebaseConfigured && db) {
    const { id, ...payload } = row; void id;
    const ref = await addDoc(collection(db, 'users', row.uid, 'mealLogs'), payload);
    saved = { ...row, id: ref.id };
  } else { const rows = demoStore.getMeals(row.uid); rows.unshift(row); demoStore.setMeals(row.uid, rows); }
  invalidate(`meals:${row.uid}:${row.date}`);
  return saved;
}
export async function updateMeal(uid: string, row: MealLog): Promise<void> {
  if (firebaseConfigured && db) {
    const { id, ...payload } = row;
    await setDoc(doc(db, 'users', uid, 'mealLogs', id), payload);
  } else {
    const rows = demoStore.getMeals(uid).map((item) => item.id === row.id ? row : item);
    demoStore.setMeals(uid, rows);
  }
  invalidate(`meals:${uid}:${row.date}`);
}
export async function removeMeal(uid: string, id: string): Promise<void> {
  if (firebaseConfigured && db) { await deleteDoc(doc(db, 'users', uid, 'mealLogs', id)); }
  else {
    const rows = demoStore.getMeals(uid);
    const removed = rows.find((row) => row.id === id);
    demoStore.setMeals(uid, rows.filter((row) => row.id !== id));
    if (removed) invalidate(`meals:${uid}:${removed.date}`);
  }
  for (const key of memoryCache.keys()) if (key.startsWith(`meals:${uid}:`)) memoryCache.delete(key);
}
export async function listWorkouts(uid: string): Promise<WorkoutLog[]> {
  const key = `workouts:${uid}`;
  const hit = cached<WorkoutLog[]>(key); if (hit) return hit;
  let rows: WorkoutLog[];
  if (firebaseConfigured && db) {
    const q = query(collection(db, 'users', uid, 'workoutLogs'), orderBy('date', 'desc'));
    const snap = await getDocs(q); rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as WorkoutLog);
  } else rows = demoStore.getWorkouts(uid);
  return storeCache(key, rows);
}
export async function saveWorkout(row: WorkoutLog): Promise<void> {
  if (firebaseConfigured && db) { const { id, ...payload } = row; await setDoc(doc(db, 'users', row.uid, 'workoutLogs', id), payload); }
  else { const rows = demoStore.getWorkouts(row.uid).filter((item) => item.id !== row.id); rows.unshift(row); demoStore.setWorkouts(row.uid, rows); }
  invalidateUser(row.uid, 'workouts');
}
export async function getPlan(uid: string, kind: 'meal' | 'workout'): Promise<Plan | null> {
  const key = `plan:${uid}:${kind}`;
  const hit = cached<Plan | null>(key); if (hit !== undefined) return hit;
  let result: Plan | null;
  if (firebaseConfigured && db) {
    const snap = await getDoc(doc(db, 'users', uid, 'plans', `${kind}Plan`));
    result = snap.exists() ? ({ id: snap.id, ...snap.data() } as Plan) : null;
  } else result = kind === 'meal' ? demoStore.getMealPlan(uid) : demoStore.getWorkoutPlan(uid);
  return storeCache(key, result);
}
export async function savePlan(uid: string, kind: 'meal' | 'workout', plan: Plan): Promise<void> {
  if (firebaseConfigured && db) await setDoc(doc(db, 'users', uid, 'plans', `${kind}Plan`), plan);
  else if (kind === 'meal') demoStore.setMealPlan(uid, plan); else demoStore.setWorkoutPlan(uid, plan);
  invalidate(`plan:${uid}:${kind}`);
}
export async function listTrainees(coachUid: string): Promise<UserProfile[]> {
  const key = `trainees:${coachUid}`;
  const hit = cached<UserProfile[]>(key); if (hit) return hit;
  let rows: UserProfile[];
  if (firebaseConfigured && db) {
    const snap = await getDocs(query(collection(db, 'users'), where('coachUid', '==', coachUid), orderBy('displayName')));
    rows = snap.docs.map((d) => d.data() as UserProfile);
  } else rows = demoStore.getTrainees();
  return storeCache(key, rows);
}
export async function getTraineeProfile(uid: string): Promise<UserProfile | null> {
  const key = `trainee:${uid}`;
  const hit = cached<UserProfile | null>(key); if (hit !== undefined) return hit;
  let result: UserProfile | null;
  if (firebaseConfigured && db) {
    const snap = await getDoc(doc(db, 'users', uid));
    result = snap.exists() ? (snap.data() as UserProfile) : null;
  } else result = demoStore.getTrainees().find((item) => item.uid === uid) || demoStore.getProfile(uid);
  return storeCache(key, result);
}
