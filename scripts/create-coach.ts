/** Run with application-default credentials and explicit environment variables.
 * Never commit a service-account JSON or the coach password to this repository.
 */
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const projectId = process.env.GCLOUD_PROJECT || process.env.FIREBASE_PROJECT_ID;
const email = process.env.COACH_EMAIL;
const password = process.env.COACH_PASSWORD;
if (!projectId || !email || !password) throw new Error('Set GCLOUD_PROJECT, COACH_EMAIL, and COACH_PASSWORD in the shell environment.');
if (password.length < 12) throw new Error('Use a unique coach password of at least 12 characters.');
initializeApp({ credential: applicationDefault(), projectId });
const auth = getAuth();
const db = getFirestore();

async function main() {
  let user;
  try { user = await auth.getUserByEmail(email!); }
  catch { user = await auth.createUser({ email: email!, password: password!, displayName: 'AMR Gym Coach' }); }
  await auth.updateUser(user.uid, { password: password!, displayName: 'AMR Gym Coach', disabled: false });
  await auth.setCustomUserClaims(user.uid, { role: 'coach' });
  await db.collection('coaches').doc(user.uid).set({ email, displayName: 'AMR Gym Coach', createdAt: FieldValue.serverTimestamp() }, { merge: true });
  console.log(`Coach account ready: ${email} (${user.uid}). Username on the site: admin.`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
