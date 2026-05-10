/* =================================================
   Dan's URUS landing — dark cinematic hero + playful sections
   (Original design — no Lamborghini logos / branding)
   ================================================= */
const { useState, useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "name": "Dan",
  "tagline": "Super SUV. Super Sport.",
  "subtagline": "The perfect combination of power, luxury and presence.",
  "city": "the parking lot at the gym",
  "accent": "#ffb800",
  "model": "URUS"
}/*EDITMODE-END*/;

const css = `
@keyframes wiggle { 0%,100% { transform: rotate(0); } 25% { transform: rotate(-2deg); } 75% { transform: rotate(2deg); } }
@keyframes float-y { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes spin-slow { to { transform: rotate(360deg); } }
@keyframes blob { 0%,100% { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; }
                  33% { border-radius: 40% 60% 35% 65% / 60% 35% 65% 40%; }
                  66% { border-radius: 55% 45% 65% 35% / 40% 50% 50% 60%; } }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes engine-pulse { 0%,100% { transform: scaleX(1); } 50% { transform: scaleX(1.04); } }
@keyframes scroll-cue { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(40px); opacity: 0; } }
@keyframes fade-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
.wiggle:hover { animation: wiggle 0.4s ease-in-out; }
.fade-up { animation: fade-up 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
`;

/* ========== HERO (DARK) ========== */
function Hero({ name, tagline, subtagline, accent, model, onModels }) {
  const [active, setActive] = useState(0);

  return (
    <section style={{
      position: 'relative',
      minHeight: 'max(100vh, 780px)',
      paddingBottom: 160,
      background: '#0b0b0d',
      color: '#f0eee8',
      overflow: 'hidden',
    }}>
      {/* Backdrop image placeholder (mountain road / sunset) */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        background:
          'radial-gradient(120% 70% at 70% 30%, #2a2620 0%, #14130f 35%, #08080a 70%), ' +
          'linear-gradient(180deg, #0b0b0d 0%, #0b0b0d 45%, #050505 100%)',
      }} />
      {/* sunset stripe */}
      <div aria-hidden style={{
        position: 'absolute', left: '40%', right: 0, top: '18%', height: 220,
        background: `linear-gradient(180deg, ${accent}33 0%, ${accent}08 60%, transparent 100%)`,
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />
      {/* mountain silhouettes */}
      <svg aria-hidden viewBox="0 0 1440 400" preserveAspectRatio="none" style={{
        position: 'absolute', left: 0, right: 0, top: '20%', width: '100%', height: '50%',
        opacity: 0.55, pointerEvents: 'none',
      }}>
        <path d="M0 320 L120 220 L240 290 L380 140 L520 240 L640 180 L780 280 L900 200 L1040 260 L1180 160 L1320 240 L1440 200 L1440 400 L0 400 Z" fill="#1a1814" />
        <path d="M0 360 L150 280 L300 340 L450 220 L600 320 L780 260 L960 340 L1140 240 L1320 320 L1440 280 L1440 400 L0 400 Z" fill="#0e0d0a" opacity="0.9" />
      </svg>

      {/* light/glow under car */}
      <div aria-hidden style={{
        position: 'absolute', left: '50%', top: '60%', width: 900, height: 280,
        transform: 'translate(-30%, -50%)',
        background: `radial-gradient(ellipse at center, ${accent}22 0%, transparent 70%)`,
        filter: 'blur(20px)',
      }} />

      {/* car placeholder (right-aligned, large) */}
      <div style={{
        position: 'absolute', top: '35%', right: '-3%', width: '68%',
        transform: 'translateY(-20%)',
        display: 'flex', justifyContent: 'flex-end', alignItems: 'center',
      }}>
        <CarPlaceholder accent={accent} />
      </div>

      {/* NAV */}
      <Nav accent={accent} name={name} onModels={onModels} />

      {/* LEFT side rail — scroll cue */}
      <div style={{
        position: 'absolute', left: 32, bottom: 60, zIndex: 5,
        display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start',
        fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.4em', color: '#9b948a',
        textTransform: 'uppercase',
      }}>
        <span>SCROLL</span>
        <div style={{ position: 'relative', width: 1, height: 60, background: 'rgba(255,255,255,0.16)' }}>
          <div style={{
            position: 'absolute', left: -1, top: 0, width: 3, height: 14, background: accent,
            animation: 'scroll-cue 1.6s ease-in-out infinite',
          }} />
        </div>
      </div>

      {/* RIGHT side rail — section dots */}
      <div style={{
        position: 'absolute', right: 32, top: '50%', transform: 'translateY(-50%)', zIndex: 5,
        display: 'flex', flexDirection: 'column', gap: 18,
      }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <button key={i} onClick={() => setActive(i)} aria-label={`section ${i+1}`} style={{
            width: 8, height: 8, borderRadius: '50%',
            background: i === active ? accent : 'rgba(255,255,255,0.3)',
            border: 'none', padding: 0, cursor: 'pointer',
            transform: i === active ? 'scale(1.4)' : 'scale(1)',
            transition: 'all 200ms ease',
          }} />
        ))}
      </div>

      {/* HERO TEXT — left aligned */}
      <div style={{
        position: 'relative', zIndex: 4,
        padding: '180px 64px 0',
        maxWidth: 700,
      }} className="fade-up">
        <div style={{
          fontFamily: 'var(--mono)', fontSize: 14, letterSpacing: '0.4em',
          color: accent, textTransform: 'uppercase', marginBottom: 18,
        }}>
          {name.toUpperCase()}'S GARAGE
        </div>
        <h1 style={{
          fontFamily: 'var(--display)',
          fontSize: 'clamp(96px, 14vw, 220px)',
          lineHeight: 0.86,
          letterSpacing: '0.02em',
          fontWeight: 800,
          fontStyle: 'italic',
          margin: 0,
          color: '#f5f3ee',
          textShadow: '0 4px 30px rgba(0,0,0,0.6)',
        }}>
          {model}
        </h1>
        <div style={{
          marginTop: 28,
          fontFamily: 'var(--sans)',
          fontSize: 'clamp(22px, 2.2vw, 30px)',
          fontWeight: 600,
          color: '#f0eee8',
          letterSpacing: '-0.01em',
        }}>
          {tagline}
        </div>
        <p style={{
          marginTop: 18, maxWidth: 480,
          fontSize: 16, lineHeight: 1.6, color: '#a8a39a',
        }}>
          {subtagline}
        </p>
        <button className="wiggle" style={{
          marginTop: 36,
          display: 'inline-flex', alignItems: 'center', gap: 14,
          background: 'transparent', color: '#f5f3ee',
          border: `1.5px solid ${accent}`, padding: '14px 26px',
          fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.32em',
          textTransform: 'uppercase', cursor: 'pointer',
          transition: 'all 200ms ease',
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = accent; e.currentTarget.style.color = '#0b0b0d'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#f5f3ee'; }}
        >
          EXPLORE {model}
          <span style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 28, height: 28, borderRadius: '50%', border: `1.5px solid currentColor`,
          }}>→</span>
        </button>
      </div>

      {/* STATS BAR */}
      <StatsBar accent={accent} />
    </section>
  );
}

/* ========== NAV ========== */
function Nav({ accent, name, onModels }) {
  const links = ['HOME', 'MODELS', 'PERFORMANCE', 'GALLERY', 'ABOUT', 'CONTACT'];
  const [active, setActive] = useState(0);
  return (
    <nav style={{
      position: 'absolute', top: 0, left: 0, right: 0, zIndex: 6,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '24px 64px',
    }}>
      {/* original brand mark — geometric shield with first letter */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <BrandMark accent={accent} letter={name[0]} />
        <div style={{
          fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.32em',
          color: '#a8a39a', textTransform: 'uppercase', lineHeight: 1.2,
        }}>
          {name.toUpperCase()}<br />
          <span style={{ color: '#5a554d', fontSize: 9 }}>PRIVATE GARAGE</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 48 }}>
        {links.map((l, i) => (
          <a key={l} href="#" onClick={(e) => {
            e.preventDefault();
            setActive(i);
            if (l === 'MODELS') onModels && onModels();
          }}
            style={{
              fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.24em',
              color: i === active ? accent : '#cfc8bd',
              textDecoration: 'none',
              position: 'relative', paddingBottom: 6,
              borderBottom: i === active ? `2px solid ${accent}` : '2px solid transparent',
              transition: 'color 180ms ease',
            }}>
            {l}
          </a>
        ))}
      </div>
      <button aria-label="menu" style={{
        background: 'transparent', border: 'none', color: '#f0eee8',
        display: 'flex', flexDirection: 'column', gap: 4, cursor: 'pointer', padding: 6,
      }}>
        <span style={{ width: 22, height: 1.5, background: 'currentColor', display: 'block' }} />
        <span style={{ width: 22, height: 1.5, background: 'currentColor', display: 'block' }} />
        <span style={{ width: 22, height: 1.5, background: 'currentColor', display: 'block' }} />
      </button>
    </nav>
  );
}

/* original geometric shield emblem (no bull, no Lambo logo) */
function BrandMark({ accent, letter }) {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56">
      <defs>
        <linearGradient id="shield-g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a1814" />
          <stop offset="1" stopColor="#06060a" />
        </linearGradient>
      </defs>
      <path d="M28 4 L50 14 L50 30 Q 50 44 28 52 Q 6 44 6 30 L 6 14 Z"
        fill="url(#shield-g)" stroke={accent} strokeWidth="1.5" />
      <text x="28" y="35" textAnchor="middle"
        style={{ fontFamily: 'var(--display)', fontSize: 22, fontWeight: 800, fill: accent, fontStyle: 'italic' }}>
        {letter}
      </text>
      <line x1="14" y1="42" x2="42" y2="42" stroke={accent} strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

/* ========== CAR PLACEHOLDER (large, original drawing) ========== */
function CarPlaceholder({ accent }) {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 1000 }}>
      <svg viewBox="0 0 800 380" style={{ width: '100%', height: 'auto', display: 'block' }}>
        <defs>
          <linearGradient id="body-g" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1a1a1c" />
            <stop offset="0.5" stopColor="#0d0d10" />
            <stop offset="1" stopColor="#050507" />
          </linearGradient>
          <linearGradient id="glass-g" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3a3f4a" />
            <stop offset="1" stopColor="#15171b" />
          </linearGradient>
        </defs>

        {/* shadow */}
        <ellipse cx="400" cy="340" rx="340" ry="14" fill="#000" opacity="0.7" />

        {/* body */}
        <path d="M70 280 L120 200 Q 140 180 170 175 L 310 165 L 360 130 Q 380 118 420 116 L 540 116 Q 580 118 600 138 L 660 180 L 730 210 Q 750 220 750 245 L 750 290 Q 750 310 730 310 L 690 310 Q 690 340 660 340 Q 630 340 630 310 L 220 310 Q 220 340 190 340 Q 160 340 160 310 L 90 310 Q 70 310 70 295 Z"
          fill="url(#body-g)" stroke="#222" strokeWidth="1" />

        {/* roofline highlight */}
        <path d="M310 165 L 360 130 Q 380 118 420 116 L 540 116 Q 580 118 600 138 L 660 180"
          stroke="#4a4a50" strokeWidth="1.5" fill="none" opacity="0.6" />

        {/* windows */}
        <path d="M320 168 L 366 138 Q 380 130 410 130 L 470 130 L 470 200 L 320 200 Z" fill="url(#glass-g)" />
        <path d="M478 130 L 540 130 Q 575 130 590 144 L 615 175 L 478 200 Z" fill="url(#glass-g)" />

        {/* headlights */}
        <path d="M730 215 L 760 230 Q 765 240 758 250 L 730 250 Z" fill={accent} opacity="0.95" />
        <ellipse cx="745" cy="232" rx="14" ry="3" fill="#fff" opacity="0.9" />

        {/* grille */}
        <rect x="660" y="270" width="76" height="22" fill="#0a0a0a" stroke="#222" strokeWidth="0.5" />
        <g stroke="#1a1a1a" strokeWidth="1">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={i} x1={665 + i * 11} y1="272" x2={665 + i * 11} y2="290" />
          ))}
        </g>

        {/* model nameplate */}
        <rect x="360" y="294" width="80" height="14" rx="2" fill="#0a0a0a" stroke="#3a3a3a" strokeWidth="0.5" />
        <text x="400" y="304" textAnchor="middle"
          style={{ fontFamily: 'var(--display)', fontSize: 9, fill: '#cfc8bd', letterSpacing: '0.3em', fontStyle: 'italic' }}>
          URUS
        </text>

        {/* wheels */}
        <Wheel cx="190" cy="310" />
        <Wheel cx="660" cy="310" />

        {/* light reflection on body */}
        <path d="M170 200 L 280 175 L 280 195 L 170 220 Z" fill="#fff" opacity="0.04" />
        <path d="M100 270 L 720 270" stroke="#fff" strokeWidth="0.5" opacity="0.05" />
      </svg>

      {/* placeholder caption */}
      <div style={{
        position: 'absolute', bottom: 20, right: 20,
        fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.3em',
        color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase',
        background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.1)',
        padding: '6px 10px',
      }}>
        ↳ drop a real photo here
      </div>
    </div>
  );
}
function Wheel({ cx, cy }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="36" fill="#06060a" stroke="#1a1a1a" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="30" fill="#0d0d12" stroke="#2a2a2e" strokeWidth="1" />
      <circle cx={cx} cy={cy} r="10" fill="#1a1a1e" />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i * 60 * Math.PI) / 180;
        const x1 = cx + Math.cos(a) * 11, y1 = cy + Math.sin(a) * 11;
        const x2 = cx + Math.cos(a) * 28, y2 = cy + Math.sin(a) * 28;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#26262a" strokeWidth="3" />;
      })}
    </g>
  );
}

/* ========== STATS BAR ========== */
function StatsBar({ accent }) {
  const stats = [
    { icon: 'gauge',    k: 'TOP SPEED', v: '305 km/h' },
    { icon: 'engine',   k: 'POWER',     v: '666 CV' },
    { icon: 'stopwatch', k: '0–100 km/h', v: '3.1 s' },
    { icon: 'awd',      k: 'DRIVE',     v: 'AWD' },
  ];
  return (
    <div style={{
      position: 'absolute', left: '20%', right: 32, bottom: 32, zIndex: 5,
      background: 'rgba(8,8,10,0.78)',
      backdropFilter: 'blur(14px) saturate(140%)',
      WebkitBackdropFilter: 'blur(14px) saturate(140%)',
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    }}>
      {stats.map((s, i) => (
        <div key={s.k} style={{
          display: 'flex', alignItems: 'center', gap: 18,
          padding: '22px 28px',
          borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}>
          <StatIcon kind={s.icon} accent={accent} />
          <div>
            <div style={{
              fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.3em',
              color: '#9b948a', textTransform: 'uppercase',
            }}>{s.k}</div>
            <div style={{
              fontFamily: 'var(--display)', fontSize: 26, fontWeight: 700, fontStyle: 'italic',
              color: '#f5f3ee', marginTop: 4, letterSpacing: '0.01em',
            }}>{s.v}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatIcon({ kind, accent }) {
  const stroke = accent;
  const c = { stroke, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (kind === 'gauge') return (
    <svg width="34" height="34" viewBox="0 0 32 32"><path d="M5 20 A 11 11 0 0 1 27 20" {...c} /><line x1="16" y1="20" x2="22" y2="12" {...c} /><circle cx="16" cy="20" r="1.6" fill={accent} /></svg>
  );
  if (kind === 'engine') return (
    <svg width="34" height="34" viewBox="0 0 32 32"><rect x="6" y="11" width="20" height="13" rx="1.5" {...c} /><rect x="11" y="7" width="6" height="4" {...c} /><line x1="26" y1="15" x2="29" y2="15" {...c} /><line x1="26" y1="20" x2="29" y2="20" {...c} /><circle cx="14" cy="17" r="1.5" fill={accent} /></svg>
  );
  if (kind === 'stopwatch') return (
    <svg width="34" height="34" viewBox="0 0 32 32"><circle cx="16" cy="19" r="9" {...c} /><line x1="13" y1="6" x2="19" y2="6" {...c} /><line x1="16" y1="6" x2="16" y2="9" {...c} /><line x1="16" y1="19" x2="20" y2="15" {...c} /></svg>
  );
  if (kind === 'awd') return (
    <svg width="34" height="34" viewBox="0 0 32 32"><circle cx="9" cy="10" r="2" {...c} /><circle cx="23" cy="10" r="2" {...c} /><circle cx="9" cy="22" r="2" {...c} /><circle cx="23" cy="22" r="2" {...c} /><line x1="11" y1="10" x2="21" y2="10" {...c} /><line x1="11" y1="22" x2="21" y2="22" {...c} /><line x1="9" y1="12" x2="9" y2="20" {...c} /><line x1="23" y1="12" x2="23" y2="20" {...c} /></svg>
  );
}

/* ========== PLAYFUL SECTIONS BELOW ========== */
function Confessions({ accent, name }) {
  const lines = [
    { c: '#ff5d8f', k: 'monday',    v: 'cleaned the urus before cleaning the kitchen' },
    { c: '#3a7bff', k: 'tuesday',   v: 'drove 14 minutes out of the way to take the long road' },
    { c: '#2ecc71', k: 'wednesday', v: 'showed three (3) strangers the engine bay' },
    { c: '#ff8a3d', k: 'thursday',  v: 'sport+ mode at 8am in a residential area' },
    { c: '#a25dff', k: 'friday',    v: 'said "it\'s practical" with a straight face' },
    { c: accent,    k: 'saturday',  v: 'parked diagonally across two spots, on purpose' },
  ];
  return (
    <section id="confessions" style={{
      padding: '120px 64px',
      background: '#0b0b0d', color: '#f0eee8',
      borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{
          fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.4em',
          color: accent, textTransform: 'uppercase', marginBottom: 14,
        }}>
          ✦ this week, in {name.toLowerCase()}
        </div>
        <h2 style={{
          fontFamily: 'var(--display)', fontWeight: 800, fontStyle: 'italic',
          fontSize: 'clamp(56px, 9vw, 130px)', lineHeight: 0.92, margin: 0, letterSpacing: '0.01em',
        }}>
          confessions, <span style={{ color: accent }}>verified</span>.
        </h2>
        <div style={{ marginTop: 56, display: 'grid', gap: 0, border: '1px solid rgba(255,255,255,0.08)' }}>
          {lines.map((l, i) => (
            <div key={l.k} style={{
              display: 'grid', gridTemplateColumns: '160px 1fr auto', gap: 24, alignItems: 'center',
              padding: '20px 28px',
              borderBottom: i < lines.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
            }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: l.c, fontWeight: 600 }}>● {l.k}</span>
              <span style={{ fontFamily: 'var(--sans)', fontSize: 20, color: '#e5e0d6', textWrap: 'pretty' }}>{l.v}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: '#5a554d', letterSpacing: '0.3em' }}>GUILTY</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats({ accent, name }) {
  const items = [
    { c: accent,    k: 'unprovoked car-mentions', v: '47',    u: '/ day' },
    { c: '#3a7bff', k: 'photos of the urus',      v: '1,204', u: 'in camera roll' },
    { c: '#2ecc71', k: 'times said "want a ride"',v: '∞',     u: 'and counting' },
    { c: '#ff5d8f', k: 'actual races won',        v: '0',     u: 'against traffic lights' },
  ];
  return (
    <section id="stats" style={{ padding: '120px 64px', background: '#0e0e10', color: '#f0eee8' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.4em', color: accent, textTransform: 'uppercase', marginBottom: 14 }}>
          ✦ the {name.toLowerCase()} statistics
        </div>
        <h2 style={{
          fontFamily: 'var(--display)', fontWeight: 800, fontStyle: 'italic',
          fontSize: 'clamp(48px, 7vw, 100px)', lineHeight: 0.95, margin: 0, letterSpacing: '0.01em',
        }}>
          numbers, <span style={{ color: accent }}>verified by his friends</span>.
        </h2>
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {items.map((s) => (
            <div key={s.k} style={{
              padding: '28px 24px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.02)',
              borderTop: `2px solid ${s.c}`,
            }}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.3em', color: s.c, textTransform: 'uppercase', fontWeight: 600 }}>● {s.k}</div>
              <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontStyle: 'italic', fontSize: 56, lineHeight: 1, color: '#f5f3ee', marginTop: 18 }}>{s.v}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#7a7368', letterSpacing: '0.18em', marginTop: 10 }}>{s.u}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hello({ accent, name }) {
  const [honks, setHonks] = useState(() => +(localStorage.getItem('honks') || 0));
  const honk = () => { setHonks((h) => { const n = h + 1; localStorage.setItem('honks', n); return n; }); };
  return (
    <section id="hello" style={{
      padding: '140px 64px',
      background: 'linear-gradient(180deg, #0e0e10 0%, #050507 100%)',
      color: '#f0eee8', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.4em', color: accent, textTransform: 'uppercase', marginBottom: 18 }}>
        ✦ honk back ✦
      </div>
      <h2 style={{
        fontFamily: 'var(--display)', fontWeight: 800, fontStyle: 'italic',
        fontSize: 'clamp(56px, 9vw, 140px)', lineHeight: 0.92, margin: 0, letterSpacing: '0.01em',
      }}>
        send <span style={{ color: accent }}>{name.toLowerCase()}</span> some love
      </h2>
      <p style={{ marginTop: 22, fontSize: 18, color: '#a8a39a', maxWidth: 540, marginLeft: 'auto', marginRight: 'auto' }}>
        press the horn. it makes him happy. probably.
      </p>
      <button onClick={honk} className="wiggle" style={{
        marginTop: 40,
        appearance: 'none', border: `2px solid ${accent}`, borderRadius: 999,
        background: accent, color: '#0b0b0d', padding: '22px 44px',
        fontFamily: 'var(--display)', fontStyle: 'italic', fontWeight: 800, fontSize: 28,
        cursor: 'pointer', letterSpacing: '0.05em',
        transition: 'transform 120ms ease',
      }}
        onMouseDown={(e) => { e.currentTarget.style.transform = 'translateY(3px)'; }}
        onMouseUp={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
      >
        ⌒ HONK · {honks.toLocaleString()}
      </button>
      <div style={{ marginTop: 56, display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap', fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.24em', color: '#7a7368', textTransform: 'uppercase' }}>
        <a href={`mailto:${name.toLowerCase()}@example.com`} style={{ color: '#cfc8bd', textDecoration: 'none' }}>✉ {name.toLowerCase()}@example.com</a>
        <a href="#" style={{ color: '#cfc8bd', textDecoration: 'none' }}>◎ instagram</a>
        <a href="#" style={{ color: '#cfc8bd', textDecoration: 'none' }}>↗ strava</a>
      </div>
    </section>
  );
}

function Footer({ name, accent }) {
  return (
    <footer style={{
      padding: '32px 64px', background: '#050507', color: '#5a554d',
      display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
      fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase',
      borderTop: '1px solid rgba(255,255,255,0.04)',
    }}>
      <span>made by a friend who loves {name.toLowerCase()}</span>
      <span style={{ color: accent }}>{name.toUpperCase()} · PRIVATE GARAGE</span>
      <span>© {new Date().getFullYear()} · v2.0</span>
    </footer>
  );
}

/* ========== MODELS MODAL ========== */
function ModelsModal({ open, onClose, accent, name, model }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 32,
      animation: 'fade-up 300ms ease both',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        position: 'relative',
        width: '100%', maxWidth: 1200,
        maxHeight: '92vh',
        background: '#0e0e10',
        border: `1px solid ${accent}33`,
        boxShadow: `0 30px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)`,
        overflow: 'auto',
      }}>
        {/* header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '22px 32px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.4em', color: accent, textTransform: 'uppercase' }}>
              ✦ {name.toUpperCase()}'S COLLECTION · 1 MODEL
            </div>
            <div style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontWeight: 800, fontSize: 36, color: '#f5f3ee', marginTop: 4, letterSpacing: '0.01em' }}>
              The Garage
            </div>
          </div>
          <button onClick={onClose} aria-label="close" style={{
            width: 44, height: 44, borderRadius: '50%',
            background: 'transparent', border: '1px solid rgba(255,255,255,0.16)',
            color: '#cfc8bd', cursor: 'pointer', fontSize: 18, fontFamily: 'var(--mono)',
            transition: 'all 200ms ease',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = accent; e.currentTarget.style.color = '#0b0b0d'; e.currentTarget.style.borderColor = accent; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#cfc8bd'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.16)'; }}
          >×</button>
        </div>

        {/* body */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 0, alignItems: 'stretch' }}>
          {/* hero photo */}
          <div style={{
            position: 'relative',
            background: '#fafafa',
            minHeight: 420,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRight: '1px solid rgba(255,255,255,0.06)',
          }}>
            <img
              src="uploads/cc6e9116-0102-44a0-8d06-1a24d7c476e6.png"
              alt={`${name}'s SUV — front`}
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', maxHeight: '70vh' }}
            />
            {/* corner brackets */}
            {[
              { top: 12, left: 12, b: ['t','l'] },
              { top: 12, right: 12, b: ['t','r'] },
              { bottom: 12, left: 12, b: ['b','l'] },
              { bottom: 12, right: 12, b: ['b','r'] },
            ].map((c, i) => (
              <div key={i} style={{
                position: 'absolute', width: 18, height: 18,
                borderTop: c.b.includes('t') ? `2px solid ${accent}` : 'none',
                borderBottom: c.b.includes('b') ? `2px solid ${accent}` : 'none',
                borderLeft: c.b.includes('l') ? `2px solid ${accent}` : 'none',
                borderRight: c.b.includes('r') ? `2px solid ${accent}` : 'none',
                top: c.top, left: c.left, right: c.right, bottom: c.bottom,
              }} />
            ))}
            <div style={{
              position: 'absolute', top: 16, left: 16,
              fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.3em',
              background: 'rgba(0,0,0,0.7)', color: accent, padding: '6px 10px',
              border: `1px solid ${accent}`, textTransform: 'uppercase',
            }}>● LIVE · CHASSIS 666</div>
          </div>

          {/* details */}
          <div style={{ padding: '32px 36px', display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', color: '#9b948a', textTransform: 'uppercase' }}>MODEL</div>
              <div style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontWeight: 800, fontSize: 72, lineHeight: 0.9, color: '#f5f3ee', marginTop: 6, letterSpacing: '0.02em' }}>
                {model}
              </div>
              <div style={{ fontFamily: 'var(--sans)', fontSize: 14, color: '#a8a39a', marginTop: 10, lineHeight: 1.6 }}>
                The one and only. Black on black. Plate <span style={{ color: accent, fontFamily: 'var(--mono)', letterSpacing: '0.18em' }}>د ا ن · 666</span>. {name}'s pride and joy.
              </div>
            </div>

            {/* spec rows */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {[
                ['Owner',     name],
                ['Plate',     'د ا ن · 666 · KSA'],
                ['Color',     'Nero Noctis'],
                ['Top Speed', '305 km/h'],
                ['Power',     '666 CV'],
                ['0–100',     '3.1 s'],
                ['Drive',     'AWD · Active Vec.'],
                ['Status',    'in his driveway right now'],
              ].map(([k, v]) => (
                <div key={k} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.28em', color: '#7a7368', textTransform: 'uppercase' }}>{k}</span>
                  <span style={{ fontFamily: 'var(--sans)', fontSize: 14, color: '#e5e0d6', fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>

            {/* alt photo */}
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.32em', color: '#9b948a', textTransform: 'uppercase', marginBottom: 10 }}>
                IN THE WILD
              </div>
              <div style={{ position: 'relative', border: `1px solid ${accent}33`, overflow: 'hidden' }}>
                <img
                  src="uploads/2yos7x1zsjdh885qstg048o7n.jpg"
                  alt={`${name}'s SUV — at home`}
                  style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', bottom: 8, left: 8,
                  fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.24em',
                  background: 'rgba(0,0,0,0.7)', color: '#cfc8bd', padding: '4px 8px',
                  textTransform: 'uppercase',
                }}>HOME · DRIVEWAY</div>
              </div>
            </div>

            <button className="wiggle" style={{
              marginTop: 'auto',
              background: accent, color: '#0b0b0d', border: 'none',
              padding: '16px 24px',
              fontFamily: 'var(--mono)', fontSize: 12, letterSpacing: '0.3em',
              textTransform: 'uppercase', fontWeight: 700, cursor: 'pointer',
            }}>
              REQUEST A RIDE →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ========== APP ========== */
function App() {
  const [t, setTweak] = (window.useTweaks || (() => [TWEAK_DEFAULTS, () => {}]))(TWEAK_DEFAULTS);
  const [modelsOpen, setModelsOpen] = useState(false);
  useEffect(() => { document.documentElement.style.setProperty('--accent', t.accent); }, [t.accent]);
  useEffect(() => {
    document.body.style.background = '#0b0b0d';
    document.body.style.color = '#f0eee8';
  }, []);

  return (
    <div style={{ position: 'relative', background: '#0b0b0d', color: '#f0eee8' }}>
      <style>{css}</style>
      <Hero name={t.name} tagline={t.tagline} subtagline={t.subtagline} accent={t.accent} model={t.model} onModels={() => setModelsOpen(true)} />
      <Stats accent={t.accent} name={t.name} />
      <Confessions accent={t.accent} name={t.name} />
      <Hello accent={t.accent} name={t.name} />
      <Footer name={t.name} accent={t.accent} />

      <ModelsModal open={modelsOpen} onClose={() => setModelsOpen(false)} accent={t.accent} name={t.name} model={t.model} />

      {window.TweaksPanel && (
        <window.TweaksPanel title="Tweaks">
          <window.TweakSection title="Identity">
            <window.TweakText label="Friend's name" value={t.name} onChange={(v) => setTweak('name', v)} />
            <window.TweakText label="Model name" value={t.model} onChange={(v) => setTweak('model', v)} />
            <window.TweakText label="Tagline" value={t.tagline} onChange={(v) => setTweak('tagline', v)} />
            <window.TweakText label="Sub-tagline" value={t.subtagline} onChange={(v) => setTweak('subtagline', v)} />
          </window.TweakSection>
          <window.TweakSection title="Look">
            <window.TweakColor
              label="Accent"
              value={t.accent}
              onChange={(v) => setTweak('accent', v)}
              options={['#ffb800', '#e8ff3a', '#ff5d2a', '#3a7bff', '#2ecc71', '#ffffff']}
            />
          </window.TweakSection>
        </window.TweaksPanel>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
