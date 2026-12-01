import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, getIdTokenResult } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from '../lib/firebase';
import { demoStore } from '../lib/demoStore';
import type { AuthSession, UserProfile } from '../types';

interface RegisterPayload { displayName: string; age: number; weightKg?: number; country: string; city: string; email: string; password: string; planKey?: string }
interface AuthContextValue {
  session: AuthSession | null;
  profile: UserProfile | null;
  loading: boolean;
  demoMode: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginCoach: (username: string, password: string) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}
const AuthContext = createContext<AuthContextValue | null>(null);
const demoUsersKey = 'amr:demoUsers';
const demoSessionKey = 'amr:session';
const getDemoUsers = (): UserProfile[] => { try { return JSON.parse(localStorage.getItem(demoUsersKey) || '[]') as UserProfile[]; } catch { return []; } };

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadFirebaseUser = useCallback(async (user: NonNullable<typeof auth>['currentUser']) => {
    if (!user || !db) { setSession(null); setProfile(null); return; }
    const token = await getIdTokenResult(user);
    const role = token.claims.role === 'coach' ? 'coach' : 'trainee';
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    const data = snap.exists() ? snap.data() : {};
    const p: UserProfile = {
      uid: user.uid, email: user.email || '', displayName: String(data.displayName || user.displayName || 'متدرب'),
      age: Number(data.age || 0), weightKg: typeof data.weightKg === 'number' ? data.weightKg : undefined,
      country: String(data.country || ''), city: String(data.city || ''), planKey: data.planKey as string | undefined,
      role, coachUid: (data.coachUid as string | null | undefined) ?? null,
      createdAt: String(data.createdAt || new Date().toISOString())
    };
    setProfile(p);
    setSession({ uid: user.uid, email: user.email || '', displayName: p.displayName, role });
  }, []);

  useEffect(() => {
    if (firebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        try { await loadFirebaseUser(user); } catch (error) { console.error('Auth profile load failed', error); setSession(null); setProfile(null); }
        finally { setLoading(false); }
      });
      return unsubscribe;
    }
    try {
      const raw = localStorage.getItem(demoSessionKey);
      if (raw) {
        const current = JSON.parse(raw) as AuthSession;
        if (current.role === 'coach') {
          setSession(current); setProfile(null);
        } else {
          const p = demoStore.getProfile(current.uid);
          if (p) { setSession(current); setProfile(p); }
        }
      }
    } catch { localStorage.removeItem(demoSessionKey); }
    setLoading(false);
  }, [loadFirebaseUser]);

  const login = useCallback(async (email: string, password: string) => {
    if (!email.trim() || !password) throw new Error('أدخل البريد الإلكتروني وكلمة المرور.');
    if (firebaseConfigured && auth) {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      await loadFirebaseUser(credential.user);
      return;
    }
    const user = getDemoUsers().find((item) => item.email.toLowerCase() === email.trim().toLowerCase());
    if (!user) throw new Error('لا يوجد حساب تجريبي بهذا البريد. أنشئ حسابًا جديدًا أولًا.');
    const demoSession: AuthSession = { uid: user.uid, email: user.email, displayName: user.displayName, role: 'trainee', demo: true };
    localStorage.setItem(demoSessionKey, JSON.stringify(demoSession));
    setProfile(user); setSession(demoSession);
  }, [loadFirebaseUser]);

  const loginCoach = useCallback(async (username: string, password: string) => {
    if (username.trim() !== 'admin') throw new Error('اسم المستخدم غير صحيح.');
    if (firebaseConfigured && auth) {
      const coachEmail = import.meta.env.VITE_COACH_LOGIN_EMAIL as string | undefined;
      if (!coachEmail) throw new Error('أضف VITE_COACH_LOGIN_EMAIL في ملف البيئة أولًا.');
      await signInWithEmailAndPassword(auth, coachEmail, password);
      const token = await getIdTokenResult(auth.currentUser!, true);
      if (token.claims.role !== 'coach') { await signOut(auth); throw new Error('هذا الحساب ليس لديه صلاحية مدرب. اطلب تعيين Custom Claim من مسؤول المشروع.'); }
      await loadFirebaseUser(auth.currentUser);
      return;
    }
    if (password !== 'coach-demo') throw new Error('في الوضع التجريبي استخدم كلمة المرور التجريبية الموضحة أسفل النموذج.');
    const demoSession: AuthSession = { uid: 'demo-coach', email: 'admin@demo.amr-gym', displayName: 'المدرب عمرو', role: 'coach', demo: true };
    localStorage.setItem(demoSessionKey, JSON.stringify(demoSession));
    setSession(demoSession); setProfile(null);
  }, [loadFirebaseUser]);

  const register = useCallback(async (payload: RegisterPayload) => {
    if (firebaseConfigured && auth && db) {
      const credential = await createUserWithEmailAndPassword(auth, payload.email.trim(), payload.password);
      const profileData: UserProfile = {
        uid: credential.user.uid, email: payload.email.trim(), displayName: payload.displayName.trim(), age: payload.age,
        weightKg: payload.weightKg, country: payload.country.trim(), city: payload.city.trim(), planKey: payload.planKey,
        role: 'trainee', coachUid: null, createdAt: new Date().toISOString()
      };
      const firestoreProfile = Object.fromEntries(Object.entries(profileData).filter(([, value]) => value !== undefined));
      await setDoc(doc(db, 'users', credential.user.uid), { ...firestoreProfile, serverCreatedAt: serverTimestamp() });
      setProfile(profileData);
      setSession({ uid: credential.user.uid, email: profileData.email, displayName: profileData.displayName, role: 'trainee' });
      return;
    }
    const profileData: UserProfile = {
      uid: `demo-${crypto.randomUUID()}`, email: payload.email.trim(), displayName: payload.displayName.trim(), age: payload.age,
      weightKg: payload.weightKg, country: payload.country.trim(), city: payload.city.trim(), planKey: payload.planKey,
      role: 'trainee', coachUid: null, createdAt: new Date().toISOString()
    };
    const users = getDemoUsers().filter((item) => item.email.toLowerCase() !== profileData.email.toLowerCase());
    users.push(profileData); localStorage.setItem(demoUsersKey, JSON.stringify(users)); demoStore.setProfile(profileData);
    const demoSession: AuthSession = { uid: profileData.uid, email: profileData.email, displayName: profileData.displayName, role: 'trainee', demo: true };
    localStorage.setItem(demoSessionKey, JSON.stringify(demoSession)); setProfile(profileData); setSession(demoSession);
  }, []);

  const logout = useCallback(async () => {
    if (firebaseConfigured && auth) await signOut(auth);
    localStorage.removeItem(demoSessionKey); setSession(null); setProfile(null);
  }, []);
  const refreshProfile = useCallback(async () => {
    if (firebaseConfigured && auth?.currentUser) await loadFirebaseUser(auth.currentUser);
    else if (session?.uid && session.role === 'trainee') setProfile(demoStore.getProfile(session.uid));
  }, [loadFirebaseUser, session]);

  const value = useMemo(() => ({ session, profile, loading, demoMode: !firebaseConfigured, login, loginCoach, register, logout, refreshProfile }), [session, profile, loading, login, loginCoach, register, logout, refreshProfile]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth must be used inside AuthProvider'); return ctx; }
