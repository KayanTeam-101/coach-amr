/** Assign an existing Firebase Auth user to a coach. Run only from a trusted admin environment. */
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
const projectId = process.env.GCLOUD_PROJECT || process.env.FIREBASE_PROJECT_ID;
const traineeUid = process.env.TRAINEE_UID;
const coachUid = process.env.COACH_UID;
if (!projectId || !traineeUid || !coachUid) throw new Error('Set GCLOUD_PROJECT, TRAINEE_UID, and COACH_UID.');
initializeApp({ credential: applicationDefault(), projectId });
const db = getFirestore();
await db.collection('users').doc(traineeUid).update({ coachUid });
console.log(`Assigned trainee ${traineeUid} to coach ${coachUid}.`);
