// import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';
// import { readFileSync } from 'node:fs';
// import { initializeTestEnvironment, assertFails, assertSucceeds, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
// import { doc, getDoc, setDoc } from 'firebase/firestore';

// let testEnv: RulesTestEnvironment;
// const projectId = 'demo-amr-gym';

// beforeAll(async () => {
//   testEnv = await initializeTestEnvironment({
//     projectId,
//     firestore: { rules: readFileSync('firestore.rules', 'utf8') }
//   });
// });
// afterAll(async () => { await testEnv.cleanup(); });
// beforeEach(async () => {
//   await testEnv.clearFirestore();
//   await testEnv.withSecurityRulesDisabled(async (ctx) => {
//     const db = ctx.firestore();
//     await setDoc(doc(db, 'users', 'trainee-a'), { uid: 'trainee-a', role: 'trainee', coachUid: 'coach-a', displayName: 'Trainee A' });
//     await setDoc(doc(db, 'users', 'trainee-b'), { uid: 'trainee-b', role: 'trainee', coachUid: 'coach-b', displayName: 'Trainee B' });
//   });
// });

// describe('AMR-Gym Firestore access rules', () => {
//   it('allows a trainee to read their own profile', async () => {
//     const db = testEnv.authenticatedContext('trainee-a').firestore();
//     await assertSucceeds(getDoc(doc(db, 'users', 'trainee-a')));
//   });
//   it('denies a trainee reading another trainee profile', async () => {
//     const db = testEnv.authenticatedContext('trainee-a').firestore();
//     await assertFails(getDoc(doc(db, 'users', 'trainee-b')));
//   });
//   it('allows a coach to read an assigned trainee plan', async () => {
//     const db = testEnv.authenticatedContext('coach-a', { role: 'coach' }).firestore();
//     await assertSucceeds(getDoc(doc(db, 'users', 'trainee-a', 'plans', 'workoutPlan')));
//   });
//   it('denies a coach reading a trainee assigned to another coach', async () => {
//     const db = testEnv.authenticatedContext('coach-a', { role: 'coach' }).firestore();
//     await assertFails(getDoc(doc(db, 'users', 'trainee-b', 'plans', 'workoutPlan')));
//   });
//   it('denies a trainee modifying a coach-owned plan', async () => {
//     const db = testEnv.authenticatedContext('trainee-a').firestore();
//     await assertFails(setDoc(doc(db, 'users', 'trainee-a', 'plans', 'mealPlan'), { title: 'Self assigned', updatedAt: new Date().toISOString() }));
//   });
//   it('allows the assigned coach to create a plan', async () => {
//     const db = testEnv.authenticatedContext('coach-a', { role: 'coach' }).firestore();
//     await assertSucceeds(setDoc(doc(db, 'users', 'trainee-a', 'plans', 'mealPlan'), { id: 'mealPlan', title: 'Meal plan', updatedAt: new Date().toISOString(), meals: [] }));
//   });
// });
