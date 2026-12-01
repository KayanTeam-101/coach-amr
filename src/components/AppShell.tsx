import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Activity, Apple, BarChart3, Dumbbell, LogOut, Menu, Settings, ShieldCheck, UserRound, X, Home } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../auth/AuthContext';

const traineeLinks = [
  { to: '/app', label: 'الرئيسية', icon: Home, end: true },
  { to: '/app/workouts', label: 'التمارين', icon: Dumbbell },
  { to: '/app/meals', label: 'التغذية', icon: Apple },
  { to: '/app/progress', label: 'تقدمي', icon: BarChart3 },
  { to: '/app/profile', label: 'حسابي', icon: UserRound }
];
const coachLinks = [
  { to: '/coach', label: 'نظرة عامة', icon: Home, end: true },
  { to: '/coach/trainees', label: 'المتدربون', icon: UserRound },
  { to: '/coach/plans', label: 'إدارة الخطط', icon: Activity }
];

export function AppShell({ coach = false }: { coach?: boolean }) {
  const { session, logout, demoMode } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = coach ? coachLinks : traineeLinks;
  const handleLogout = async () => { await logout(); navigate('/'); };
  return <div className="app-frame">
    <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-top"><img src="/assets/logo.svg" alt="AMR-Gym" className="brand-logo" /><button className="icon-btn mobile-close" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"><X size={19}/></button></div>
      <div className="sidebar-user glass-panel">
        <div className="avatar">{coach ? <ShieldCheck size={20}/> : (session?.displayName?.[0] || 'م').toUpperCase()}</div>
        <div><strong>{session?.displayName || 'متدرب AMR'}</strong><span>{coach ? 'لوحة المدرب' : 'عضو AMR-Gym'}</span></div>
      </div>
      <div className="nav-caption">القائمة الرئيسية</div>
      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={19}/><span>{label}</span>{to === '/app/meals' && <i className="nav-dot"/>}</NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="sync-status"><span className="status-dot"/><span>{demoMode ? 'وضع تجريبي محلي' : 'متصل ببياناتك'}</span></div>
        <button className="nav-link logout-link" onClick={handleLogout}><LogOut size={18}/><span>تسجيل الخروج</span></button>
        <small>AMR-Gym • Train with purpose</small>
      </div>
    </aside>
    {menuOpen && <button className="mobile-overlay" onClick={() => setMenuOpen(false)} aria-label="إغلاق القائمة"/>}
    <div className="app-main">
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(true)} aria-label="فتح القائمة"><Menu size={21}/></button>
        <div className="topbar-label"><span className="live-pulse"/> {coach ? 'مساحة المدرب' : 'مساحتك الرياضية'}</div>
        <div className="topbar-actions"><span className="top-date">{new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}</span><button className="icon-btn" onClick={() => navigate(coach ? '/coach' : '/app/profile')} aria-label="الإعدادات"><Settings size={18}/></button></div>
      </header>
      <main className="page-content"><Outlet/></main>
      <nav className="bottom-nav">
        {links.slice(0, 5).map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `bottom-link ${isActive ? 'active' : ''}`}><Icon size={19}/><span>{label}</span></NavLink>)}
      </nav>
    </div>
  </div>;
}
