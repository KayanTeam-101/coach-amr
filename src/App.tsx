import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { AppShell } from './components/AppShell';
import { LandingPage, LoginPage, RegisterPage, CoachLoginPage } from './features/PublicPages';
import { CoachDashboardPage, CoachTraineeDetailPage, CoachTraineesPage, CoachPlansPage } from './features/CoachPages';
import { DashboardPage, MealsPage, ProfilePage, ProgressPage, WorkoutsPage } from './features/TraineePages';

function Gate({ role, children }: { role: 'trainee' | 'coach'; children: ReactNode }) {
  const { session, loading } = useAuth();
  if (loading) return <div className="app-loading"><img src="/assets/logo.svg" alt="AMR-Gym"/><span className="loading-spinner"/><p>بنجهز مساحتك...</p></div>;
  if (!session) return <Navigate to={role === 'coach' ? '/coach/login' : '/login'} replace/>;
  if (session.role !== role) return <Navigate to={session.role === 'coach' ? '/coach' : '/app'} replace/>;
  return <>{children}</>;
}
function RootRedirect() {
  const { session, loading } = useAuth();
  if (loading) return <div className="app-loading"><img src="/assets/logo.svg" alt="AMR-Gym"/><span className="loading-spinner"/></div>;
  if (session) return <Navigate to={session.role === 'coach' ? '/coach' : '/app'} replace/>;
  return <LandingPage/>;
}
function ScrollEffects() {
  const location = useLocation();
  const { loading, session } = useAuth();
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.section-block, .feature-card, .step-item, .plan-card, .faq-item, .testimonial-card, .final-cta'));
    if (!('IntersectionObserver' in window)) { nodes.forEach((node) => node.classList.add('in-view')); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [location.pathname, loading, session?.uid]);
  return null;
}
function RouteTree() {
  return <>
    <ScrollEffects/>
    <Routes>
      <Route path="/" element={<RootRedirect/>}/>
      <Route path="/register" element={<RegisterPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/coach/login" element={<CoachLoginPage/>}/>
      <Route path="/app" element={<Gate role="trainee"><AppShell/></Gate>}>
        <Route index element={<DashboardPage/>}/>
        <Route path="workouts" element={<WorkoutsPage/>}/>
        <Route path="meals" element={<MealsPage/>}/>
        <Route path="progress" element={<ProgressPage/>}/>
        <Route path="profile" element={<ProfilePage/>}/>
      </Route>
      <Route path="/coach" element={<Gate role="coach"><AppShell coach/></Gate>}>
        <Route index element={<CoachDashboardPage/>}/>
        <Route path="trainees" element={<CoachTraineesPage/>}/>
        <Route path="trainees/:id" element={<CoachTraineeDetailPage/>}/>
        <Route path="plans" element={<CoachPlansPage/>}/>
      </Route>
      <Route path="*" element={<div className="not-found"><img src="/assets/logo.svg" alt="AMR-Gym"/><span className="eyebrow">404 / NOT FOUND</span><h1>الصفحة دي مش موجودة.</h1><a href="/" className="primary-btn">ارجع للرئيسية ↖</a></div>}/>
    </Routes>
  </>;
}
export default function App() {
  return <BrowserRouter><AuthProvider><RouteTree/></AuthProvider></BrowserRouter>;
}
