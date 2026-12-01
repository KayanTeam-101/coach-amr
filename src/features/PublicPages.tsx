import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Activity, ArrowDown, ArrowLeft, ArrowUpLeft, BadgeCheck, ChevronDown, Dumbbell, Flame, Menu, ShieldCheck, Sparkles, Target, X } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { membershipPlans } from '../config/plans';

export function LandingPage() {
  const { session } = useAuth();
  const [mobileMenu, setMobileMenu] = useState(false);
  if (session) return <Navigate to={session.role === 'coach' ? '/coach' : '/app'} replace/>;
  return <div className="landing-page">
    <header className="landing-nav wrap">
      <Link to="/" className="landing-brand"><img src="/assets/logo.svg" alt="AMR-Gym"/></Link>
      <nav className={mobileMenu ? 'landing-links show' : 'landing-links'}>
        <a href="#about" onClick={() => setMobileMenu(false)}>عن AMR</a><a href="#features" onClick={() => setMobileMenu(false)}>المميزات</a><a href="#plans" onClick={() => setMobileMenu(false)}>الباقات</a><a href="#faq" onClick={() => setMobileMenu(false)}>الأسئلة الشائعة</a>
      </nav>
      <div className="landing-nav-actions"><Link to="/login" className="nav-login">تسجيل الدخول</Link><Link to="/register" className="nav-join">ابدأ الآن <ArrowUpLeft size={15}/></Link></div>
      <button className="icon-btn landing-menu-btn" onClick={() => setMobileMenu((v) => !v)} aria-label="القائمة">{mobileMenu ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero-section wrap">
      <div className="hero-copy reveal">
        <div className="hero-kicker"><span className="status-dot"/> TRAIN SMARTER. LIVE STRONGER.</div>
        <h1>مش مجرد تمرين.<br/><span>دي بداية</span> <em>نسختك الأقوى.</em></h1>
        <p>خطة تدريب وتغذية منظمة، ومتابعة مستمرة مع الكوتش. كل خطوة بتتحسب، وكل تقدم ليه معنى.</p>
        <div className="hero-actions"><Link to="/register" className="primary-btn">ابدأ رحلتك الآن <ArrowUpLeft size={18}/></Link><a href="#about" className="hero-secondary">اكتشف AMR-Gym <ArrowDown size={16}/></a></div>
        <div className="hero-proof"><div className="proof-avatars"><span>ع</span><span>م</span><span>س</span></div><div><strong>كل تقدم يبدأ بخطوة</strong><small>خطتك في مكان واحد، بوضوح ومن غير تعقيد.</small></div></div>
      </div>
      <div className="hero-visual reveal">
        <div className="hero-image-wrap"><img src="/assets/hero-gym.png" alt="لقطة تدريب داخل صالة رياضية حديثة"/><div className="hero-image-shade"/></div><img className="hero-pulse-svg" src="/assets/pulse-orbit.svg" alt="" aria-hidden="true"/>
        <div className="hero-floating-card float-card-one"><div className="mini-icon lime"><Activity size={18}/></div><div><small>استمرارية تصنع الفرق</small><strong>خطوة وراء خطوة</strong></div></div>
        <div className="hero-floating-card float-card-two "><div className="ring-visual"><span>AMR</span></div><div><small>خطتك الشخصية</small><strong>تدريب • تغذية • تقدم</strong></div></div>
        <div className="hero-vertical-tag">BUILT FOR YOUR NEXT LEVEL</div>
      </div>
      <div className="hero-bottom-line"><span>01 / TRAINING SYSTEM</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
    </section>

    <section className="ticker-strip"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <span key={i}>DISCIPLINE <b>✳</b> CONSISTENCY <b>✳</b> SMART TRAINING <b>✳</b> BETTER HABITS <b>✳</b> AMR-GYM <b>✳</b></span>)}</div></section>

    <section className="section-block wrap" id="about">
      <div className="section-heading"><span className="eyebrow">01 / ABOUT AMR-GYM</span><h2>خلّي كل مجهود<br/><span>له اتجاه واضح.</span></h2></div>
      <div className="about-grid"><p className="about-lead">AMR-Gym بيجمع تفاصيل رحلتك الرياضية في مساحة واحدة: خطة من الكوتش، تسجيل يومي، ومؤشرات تساعدك تتابع تقدمك بهدوء ووعي.</p><div className="about-stats"><div><strong>01</strong><span>خطة تدريب واضحة</span></div><div><strong>02</strong><span>متابعة التغذية</span></div><div><strong>03</strong><span>تقدم قابل للمتابعة</span></div></div></div>
    </section>

    <section className="features-section" id="features"><div className="wrap"><div className="section-heading center-heading"><span className="eyebrow">02 / YOUR TOOLKIT</span><h2>كل اللي تحتاجه.<br/><span>في مكان واحد.</span></h2><p>تجربة بسيطة، لكن تفاصيلها معمولة علشان تساعدك تلتزم وتفهم رحلتك.</p></div>
      <div className="feature-grid">
        <article className="feature-card feature-large"><div className="feature-number">01</div><div className="feature-art art-workout"><Dumbbell size={74} strokeWidth={1.2}/><span className="art-orbit orbit-a"/><span className="art-orbit orbit-b"/></div><div><span className="feature-label">TRAINING</span><h3>تمرينك متخطط<br/>على مقاسك.</h3><p>اعرف تمرين اليوم، المجموعات والتكرارات، وسجل إنجازك بسهولة.</p></div></article>
        <article className="feature-card"><div className="feature-number">02</div><div className="feature-art art-food"><Flame size={58} strokeWidth={1.3}/><span className="food-orbit"/></div><div><span className="feature-label">NUTRITION</span><h3>أكل أوضح.<br/>اختيارات أذكى.</h3><p>سجل أكلك وشوف ملخص العناصر الغذائية بصورة سهلة.</p></div></article>
        <article className="feature-card"><div className="feature-number">03</div><div className="feature-art art-progress"><Target size={64} strokeWidth={1.3}/><span className="progress-cross">+</span></div><div><span className="feature-label">PROGRESS</span><h3>شوف التقدم<br/>بعينك.</h3><p>تابع سجل نشاطك ومؤشراتك على مدار الوقت.</p></div></article>
      </div>
    </div></section>

    <section className="how-section wrap"><div className="section-heading"><span className="eyebrow">03 / HOW IT WORKS</span><h2>بداية بسيطة.<br/><span>خطوات محسوبة.</span></h2></div><div className="steps-list"><div className="step-item"><span>01</span><div><h3>اختار الباقة المناسبة</h3><p>شوف تفاصيل الاشتراك التجريبية واختار اللي يناسبك.</p></div><ArrowLeft/></div><div className="step-item"><span>02</span><div><h3>أنشئ حسابك</h3><p>سجل بياناتك الأساسية علشان تبدأ مساحتك الشخصية.</p></div><ArrowLeft/></div><div className="step-item"><span>03</span><div><h3>تابع خطتك مع الكوتش</h3><p>راجع التمارين والوجبات وسجل نشاطك من لوحة واحدة.</p></div><ArrowLeft/></div></div></section>

    <section className="plans-section" id="plans"><div className="wrap"><div className="section-heading center-heading"><span className="eyebrow">04 / MEMBERSHIP</span><h2>اختار مستواك.<br/><span>وابدأ من هنا.</span></h2><p>الباقات والأسعار التالية أمثلة تجريبية قابلة للتعديل قبل الإطلاق.</p></div><div className="plans-grid">
      {membershipPlans.map((plan) => <article key={plan.key} className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}>{plan.featured && <span className="popular-chip">الأكثر ترشيحًا</span>}<div className="plan-top"><span>{plan.name}</span><Sparkles size={18}/></div><h3>{plan.description}</h3><div className="plan-price"><strong>{plan.price}</strong><span>جنيه<br/>{plan.period}</span></div><div className="plan-rule"/><ul>{plan.features.map((feature) => <li key={feature}><BadgeCheck size={16}/>{feature}</li>)}</ul><Link to={`/register?plan=${plan.key}`} className={plan.featured ? 'primary-btn plan-cta' : 'outline-btn plan-cta'}>اختار الباقة <ArrowUpLeft size={17}/></Link><small className="demo-note">سعر تجريبي قابل للتعديل</small></article>)}
    </div></div></section>

    <section className="testimonials-section wrap"><div className="testimonial-side"><span className="eyebrow">05 / COMMUNITY</span><h2>رحلتك مش لازم<br/><span>تكون لوحدك.</span></h2><p>تابع، اسأل، وراجع خطتك مع الكوتش في كل مرحلة.</p></div><div className="testimonial-card"><div className="quote-mark">“</div><p>كل حاجة بقت واضحة قدامي: تمريني، أكلي، والتزامي. المهم إني بقيت عارف الخطوة الجاية.</p><div className="testimonial-person"><span className="avatar avatar-lime">م</span><div><strong>عضو تجريبي</strong><small>نموذج توضيحي — ليس تقييمًا حقيقيًا</small></div></div></div></section>

    <section className="faq-section wrap" id="faq"><div className="section-heading"><span className="eyebrow">06 / FAQ</span><h2>أسئلة قبل<br/><span>ما تبدأ؟</span></h2></div><div className="faq-list">{[
      ['هل الأسعار نهائية؟','لا، الأسعار المعروضة تجريبية لتوضيح شكل الباقات، ويمكن تعديلها قبل الإطلاق.'],
      ['هل أقدر أستخدم الموقع من الموبايل؟','أيوه. الواجهة مصممة للموبايل أولًا، ويمكن تثبيت التطبيق على الأجهزة التي تدعم PWA.'],
      ['هل أقدر أعدل خطة الكوتش؟','تقدر تسجل وجباتك وتمارينك المنفذة، لكن الخطة الأصلية يحدّثها المدرب فقط.'],
      ['هل القيم الغذائية دقيقة 100%؟','القيم الغذائية تقديرية وقد تختلف حسب المنتج وطريقة التحضير. راجع الملصق الغذائي عند الحاجة.']
    ].map(([q, a]) => <details className="faq-item" key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</div></section>

    <section className="final-cta wrap"><div><span className="eyebrow">YOUR NEXT LEVEL STARTS HERE</span><h2>جاهز تبدأ<br/><span>بطريقة أذكى؟</span></h2></div><Link to="/register" className="primary-btn">أنشئ حسابك <ArrowUpLeft/></Link><div className="cta-glow"/></section>
    <footer className="landing-footer wrap"><img src="/assets/logo.svg" alt="AMR-Gym"/><span>© {new Date().getFullYear()} AMR-Gym. جميع الحقوق محفوظة.</span><div><Link to="/login">دخول المتدرب</Link><Link to="/coach/login">دخول المدرب</Link></div></footer>
  </div>;
}

export function LoginPage() {
  const { login, session } = useAuth(); const navigate = useNavigate(); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  if (session) return <Navigate to={session.role === 'coach' ? '/coach' : '/app'} replace/>;
  const submit = async (e: FormEvent) => { e.preventDefault(); setError(''); setBusy(true); try { await login(email, password); navigate('/app'); } catch (err) { setError(err instanceof Error ? err.message : 'تعذر تسجيل الدخول.'); } finally { setBusy(false); } };
  return <AuthFrame eyebrow="WELCOME BACK" title="نورت مساحتك." subtitle="سجّل دخولك وكمل من آخر نقطة وصلت لها."><form className="auth-form" onSubmit={submit}><label>البريد الإلكتروني<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com"/></label><label>كلمة المرور<input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"/></label>{error && <p className="form-error">{error}</p>}<button className="primary-btn full-btn" disabled={busy}>{busy ? 'جارٍ الدخول...' : 'تسجيل الدخول'} <ArrowUpLeft size={18}/></button></form><p className="auth-bottom">لسه معندكش حساب؟ <Link to="/register">أنشئ حساب جديد</Link></p></AuthFrame>;
}

export function RegisterPage() {
  const { register, session } = useAuth(); const navigate = useNavigate(); const [params] = useSearchParams(); const planKey = params.get('plan') || ''; const selectedPlan = useMemo(() => membershipPlans.find((p) => p.key === planKey), [planKey]);
  const [form, setForm] = useState({ displayName: '', age: '', weightKg: '', country: 'مصر', city: '', email: '', password: '', confirm: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  if (session) return <Navigate to="/app" replace/>;
  const change = (key: keyof typeof form, value: string) => setForm((v) => ({ ...v, [key]: value }));
  const submit = async (e: FormEvent) => { e.preventDefault(); setError(''); if (form.password.length < 8) { setError('كلمة المرور يجب أن تكون 8 أحرف على الأقل.'); return; } if (form.password !== form.confirm) { setError('تأكيد كلمة المرور غير مطابق.'); return; } const age = Number(form.age); if (!Number.isInteger(age) || age < 13 || age > 100) { setError('أدخل عمرًا صحيحًا.'); return; } const weight = form.weightKg ? Number(form.weightKg) : undefined; if (weight !== undefined && (!Number.isFinite(weight) || weight <= 0 || weight > 500)) { setError('راجع قيمة الوزن.'); return; } setBusy(true); try { await register({ displayName: form.displayName, age, weightKg: weight, country: form.country, city: form.city, email: form.email, password: form.password, planKey: selectedPlan?.key }); navigate('/app'); } catch (err) { setError(err instanceof Error ? err.message : 'تعذر إنشاء الحساب.'); } finally { setBusy(false); } };
  return <AuthFrame eyebrow="CREATE YOUR SPACE" title="ابدأ رحلتك." subtitle="بيانات بسيطة علشان نجهزلك مساحتك الرياضية." backToHome><form className="auth-form register-form" onSubmit={submit}>{selectedPlan && <div className="selected-plan"><span>الباقة المختارة</span><strong>{selectedPlan.name} · {selectedPlan.price} جنيه / شهريًا</strong></div>}<label>الاسم بالكامل<input required minLength={2} value={form.displayName} onChange={(e) => change('displayName', e.target.value)} placeholder="اسمك" autoComplete="name"/></label><div className="form-two"><label>العمر<input type="number" required min="13" max="100" step="1" value={form.age} onChange={(e) => change('age', e.target.value)} placeholder="مثال: 22"/></label><label>الوزن (كجم) <small>اختياري</small><input type="number" min="1" max="500" step="0.1" value={form.weightKg} onChange={(e) => change('weightKg', e.target.value)} placeholder="اختياري"/></label></div><div className="form-two"><label>البلد<input required value={form.country} onChange={(e) => change('country', e.target.value)}/></label><label>المدينة<input required value={form.city} onChange={(e) => change('city', e.target.value)} placeholder="مدينتك"/></label></div><label>البريد الإلكتروني<input type="email" required autoComplete="email" value={form.email} onChange={(e) => change('email', e.target.value)} placeholder="name@example.com"/></label><div className="form-two"><label>كلمة المرور<input type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={(e) => change('password', e.target.value)} placeholder="8 أحرف على الأقل"/></label><label>تأكيد كلمة المرور<input type="password" required autoComplete="new-password" value={form.confirm} onChange={(e) => change('confirm', e.target.value)} placeholder="أعد كتابة كلمة المرور"/></label></div><p className="privacy-note"><ShieldCheck size={15}/> لا نطلب صورًا شخصية. استخدم بيانات صحيحة، ويمكنك ترك الوزن فارغًا.</p>{error && <p className="form-error">{error}</p>}<button className="primary-btn full-btn" disabled={busy}>{busy ? 'جارٍ إنشاء الحساب...' : 'إنشاء الحساب'} <ArrowUpLeft size={18}/></button></form><p className="auth-bottom">عندك حساب بالفعل؟ <Link to="/login">سجل دخولك</Link></p></AuthFrame>;
}

export function CoachLoginPage() {
  const { loginCoach, session, demoMode } = useAuth(); const navigate = useNavigate(); const [username, setUsername] = useState('admin'); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  if (session?.role === 'coach') return <Navigate to="/coach" replace/>;
  const submit = async (e: FormEvent) => { e.preventDefault(); setError(''); setBusy(true); try { await loginCoach(username, password); navigate('/coach'); } catch (err) { setError(err instanceof Error ? err.message : 'تعذر تسجيل دخول المدرب.'); } finally { setBusy(false); } };
  return <AuthFrame eyebrow="COACH ACCESS" title="مساحة المدرب." subtitle="دخول مخصص لإدارة المتدربين والخطط."><form className="auth-form" onSubmit={submit}><label>اسم المستخدم<input value={username} required onChange={(e) => setUsername(e.target.value)} autoComplete="username"/></label><label>كلمة المرور<input type="password" value={password} required onChange={(e) => setPassword(e.target.value)} autoComplete="current-password"/></label>{error && <p className="form-error">{error}</p>}{demoMode && <p className="privacy-note demo-warning">وضع العرض فقط: اسم المستخدم admin وكلمة المرور coach-demo. لا تستخدم هذا الدخول في الإنتاج.</p>}<button className="primary-btn full-btn" disabled={busy}>{busy ? 'جارٍ التحقق...' : 'دخول لوحة المدرب'} <ArrowUpLeft size={18}/></button></form><p className="auth-bottom"><Link to="/">العودة إلى الصفحة الرئيسية</Link></p></AuthFrame>;
}

function AuthFrame({ eyebrow, title, subtitle, children, backToHome = false }: { eyebrow: string; title: string; subtitle: string; children: ReactNode; backToHome?: boolean }) {
  return <div className="auth-page"><div className="auth-decor decor-one"/><div className="auth-decor decor-two"/><div className="auth-top"><Link to="/" className="landing-brand"><img src="/assets/logo.svg" alt="AMR-Gym"/></Link>{backToHome && <Link to="/" className="auth-back">العودة للرئيسية <ArrowLeft size={15}/></Link>}</div><div className="auth-card glass-panel"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{subtitle}</p>{children}</div><div className="auth-foot">AMR-Gym · Train with purpose</div></div>;
}
