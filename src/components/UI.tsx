import type { ReactNode } from 'react';
import { ArrowUpLeft, Plus, Search, Sparkles } from 'lucide-react';

export function PageTitle({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="page-title-row"><div><span className="eyebrow">{eyebrow || 'AMR-GYM / YOUR SPACE'}</span><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{action && <div className="page-title-action">{action}</div>}</div>;
}
export function StatCard({ label, value, unit, note, icon, tone = 'lime' }: { label: string; value: string | number; unit?: string; note?: string; icon: ReactNode; tone?: 'lime' | 'purple' | 'white' }) {
  return <div className={`stat-card stat-${tone}`}><div className="stat-top"><span>{label}</span><div className="stat-icon">{icon}</div></div><div className="stat-value">{value}<small>{unit}</small></div>{note && <div className="stat-note">{note}</div>}</div>;
}
export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-orbit"><Sparkles size={25}/></div><h3>{title}</h3><p>{text}</p>{action}</div>;
}
export function GlassCard({ children, className = '' }: { children: ReactNode; className?: string }) { return <section className={`glass-panel content-card ${className}`}>{children}</section>; }
export function PrimaryButton({ children, onClick, type = 'button', disabled = false }: { children: ReactNode; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean }) {
  return <button type={type} className="primary-btn" onClick={onClick} disabled={disabled}>{children}<ArrowUpLeft size={17}/></button>;
}
export function GhostButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) { return <button className="ghost-btn" onClick={onClick}>{children}</button>; }
export function SearchField({ value, onChange, placeholder = 'ابحث...' }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <label className="search-field"><Search size={17}/><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}/></label>;
}
export function AddButton({ onClick, children = 'إضافة' }: { onClick: () => void; children?: ReactNode }) { return <button className="add-btn" onClick={onClick}><Plus size={16}/>{children}</button>; }
