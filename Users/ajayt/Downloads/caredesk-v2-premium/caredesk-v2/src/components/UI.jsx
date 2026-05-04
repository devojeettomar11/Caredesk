// ── components/UI.jsx — Premium Design System ───────────

import React, { useState } from 'react';

// ════════════════════════════════════════════════════════
// Button — premium with gradient, glow, shimmer hover
// ════════════════════════════════════════════════════════
export function Button({ children, variant='primary', size='md', loading=false,
  fullWidth=false, onClick, type='button', disabled, style, icon }) {

  const sizes = {
    xs: { padding:'5px 12px',  fontSize:'0.75rem', gap:5  },
    sm: { padding:'7px 16px',  fontSize:'0.82rem', gap:6  },
    md: { padding:'11px 22px', fontSize:'0.9rem',  gap:8  },
    lg: { padding:'14px 28px', fontSize:'1rem',    gap:9  },
  };
  const s = sizes[size] || sizes.md;

  const base = {
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    gap: s.gap, fontWeight:600, borderRadius: 10,
    cursor: disabled||loading ? 'not-allowed' : 'pointer',
    opacity: disabled||loading ? 0.5 : 1,
    transition: 'all 0.25s cubic-bezier(.16,1,.3,1)',
    whiteSpace:'nowrap', width: fullWidth ? '100%' : 'auto',
    padding: s.padding, fontSize: s.fontSize,
    position:'relative', overflow:'hidden',
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      color: '#fff',
      boxShadow: '0 4px 20px rgba(99,102,241,0.4), inset 0 1px 0 rgba(255,255,255,0.2)',
    },
    secondary: {
      background: 'rgba(255,255,255,0.06)',
      color: 'rgba(255,255,255,0.85)',
      border: '1px solid rgba(255,255,255,0.1)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
    },
    ghost: {
      background: 'transparent',
      color: 'rgba(255,255,255,0.5)',
      border: '1px solid rgba(255,255,255,0.07)',
    },
    danger: {
      background: 'rgba(244,63,94,0.12)',
      color: '#f43f5e',
      border: '1px solid rgba(244,63,94,0.25)',
    },
    cyan: {
      background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
      color: '#fff',
      boxShadow: '0 4px 20px rgba(6,182,212,0.3)',
    },
    emerald: {
      background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
      color: '#fff',
      boxShadow: '0 4px 20px rgba(16,185,129,0.3)',
    },
  };

  return (
    <button type={type} onClick={onClick} disabled={disabled||loading}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={e => {
        if(disabled||loading) return;
        e.currentTarget.style.transform = 'translateY(-1px)';
        if(variant==='primary') e.currentTarget.style.boxShadow = '0 8px 30px rgba(99,102,241,0.55), inset 0 1px 0 rgba(255,255,255,0.2)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        if(variant==='primary') e.currentTarget.style.boxShadow = '0 4px 20px rgba(99,102,241,0.4), inset 0 1px 0 rgba(255,255,255,0.2)';
      }}
    >
      {loading && <span style={{ width:14, height:14, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'currentColor', borderRadius:'50%', animation:'spin 0.7s linear infinite', flexShrink:0 }} />}
      {icon && !loading && <span style={{fontSize:'1em', lineHeight:1}}>{icon}</span>}
      {children}
    </button>
  );
}

// ════════════════════════════════════════════════════════
// GlassCard
// ════════════════════════════════════════════════════════
export function GlassCard({ children, style, onClick, hover=false, glow=false, padding='24px' }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: hovered ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${hovered ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.08)'}`,
        backdropFilter: 'blur(20px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
        borderRadius: 20,
        padding,
        boxShadow: glow
          ? '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 40px rgba(99,102,241,0.08)'
          : '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s cubic-bezier(.16,1,.3,1)',
        transform: hovered && hover ? 'translateY(-2px)' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ════════════════════════════════════════════════════════
// StatusBadge — premium pill with glow dot
// ════════════════════════════════════════════════════════
const STATUS_MAP = {
  OPEN:        { label:'Open',        c:'#f59e0b', bg:'rgba(245,158,11,0.1)',  border:'rgba(245,158,11,0.25)'  },
  ASSIGNED:    { label:'Assigned',    c:'#06b6d4', bg:'rgba(6,182,212,0.1)',   border:'rgba(6,182,212,0.25)'   },
  IN_PROGRESS: { label:'In Progress', c:'#8b5cf6', bg:'rgba(139,92,246,0.1)',  border:'rgba(139,92,246,0.25)'  },
  RESOLVED:    { label:'Resolved',    c:'#10b981', bg:'rgba(16,185,129,0.1)',  border:'rgba(16,185,129,0.25)'  },
  CLOSED:      { label:'Closed',      c:'#64748b', bg:'rgba(100,116,139,0.1)', border:'rgba(100,116,139,0.25)' },
  REOPENED:    { label:'Reopened',    c:'#f43f5e', bg:'rgba(244,63,94,0.1)',   border:'rgba(244,63,94,0.25)'   },
};

export function StatusBadge({ status }) {
  const m = STATUS_MAP[status] || { label:status, c:'#94a3b8', bg:'rgba(148,163,184,0.1)', border:'rgba(148,163,184,0.2)' };
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:6,
      padding:'4px 11px', borderRadius:20,
      fontSize:'0.73rem', fontWeight:700, letterSpacing:'0.04em',
      color:m.c, background:m.bg, border:`1px solid ${m.border}`,
    }}>
      <span style={{ width:6, height:6, borderRadius:'50%', background:m.c, boxShadow:`0 0 6px ${m.c}`, flexShrink:0 }} />
      {m.label}
    </span>
  );
}

// ════════════════════════════════════════════════════════
// PriorityBadge
// ════════════════════════════════════════════════════════
const PRI_MAP = {
  LOW:    { c:'#10b981', bg:'rgba(16,185,129,0.1)'  },
  MEDIUM: { c:'#f59e0b', bg:'rgba(245,158,11,0.1)'  },
  HIGH:   { c:'#f43f5e', bg:'rgba(244,63,94,0.1)'   },
  URGENT: { c:'#ff1744', bg:'rgba(255,23,68,0.12)'  },
};
export function PriorityBadge({ priority }) {
  const m = PRI_MAP[priority] || PRI_MAP.MEDIUM;
  return (
    <span style={{
      padding:'3px 9px', borderRadius:6, fontSize:'0.69rem',
      fontWeight:800, letterSpacing:'0.1em', textTransform:'uppercase',
      color:m.c, background:m.bg,
    }}>{priority}</span>
  );
}

// ════════════════════════════════════════════════════════
// Spinner
// ════════════════════════════════════════════════════════
export function Spinner({ size=36 }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:12 }}>
      <div style={{
        width:size, height:size,
        border:'2px solid rgba(255,255,255,0.06)',
        borderTopColor:'#6366f1',
        borderRadius:'50%',
        animation:'spin 0.8s linear infinite',
      }} />
    </div>
  );
}

// ════════════════════════════════════════════════════════
// Modal — premium overlay with blur
// ════════════════════════════════════════════════════════
export function Modal({ open, onClose, title, children, width=540 }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position:'fixed', inset:0, zIndex:1000,
      background:'rgba(0,0,0,0.7)',
      backdropFilter:'blur(12px)',
      display:'flex', alignItems:'center', justifyContent:'center',
      padding:16,
      animation:'fadeIn 0.2s ease',
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        width:'100%', maxWidth:width, maxHeight:'90vh', overflowY:'auto',
        background:'linear-gradient(145deg, rgba(20,25,45,0.98) 0%, rgba(13,18,33,0.98) 100%)',
        border:'1px solid rgba(255,255,255,0.1)',
        borderRadius:24,
        boxShadow:'0 32px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)',
        animation:'scaleIn 0.3s cubic-bezier(.16,1,.3,1)',
      }}>
        {/* Header gradient line */}
        <div style={{ height:3, background:'linear-gradient(90deg,#6366f1,#8b5cf6,#06b6d4)', borderRadius:'24px 24px 0 0' }} />
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'20px 24px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
          <h3 style={{ fontSize:'1.05rem', fontWeight:700 }}>{title}</h3>
          <button onClick={onClose} style={{
            background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
            color:'rgba(255,255,255,0.5)', borderRadius:8, width:32, height:32,
            cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'1.1rem', transition:'all 0.2s',
          }}>×</button>
        </div>
        <div style={{ padding:24 }}>{children}</div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════
// FormField
// ════════════════════════════════════════════════════════
export function FormField({ label, error, children, style }) {
  return (
    <div style={{ marginBottom:18, ...style }}>
      {label && <label>{label}</label>}
      {children}
      {error && <p style={{ color:'#f43f5e', fontSize:'0.75rem', marginTop:5 }}>{error}</p>}
    </div>
  );
}

// ════════════════════════════════════════════════════════
// EmptyState
// ════════════════════════════════════════════════════════
export function EmptyState({ icon='📭', title, description, action }) {
  return (
    <div style={{ textAlign:'center', padding:'60px 24px' }}>
      <div style={{ fontSize:'3.5rem', marginBottom:16, filter:'grayscale(0.3)', animation:'float 3s ease-in-out infinite' }}>{icon}</div>
      <h3 style={{ fontSize:'1rem', fontWeight:700, marginBottom:8, color:'rgba(255,255,255,0.7)' }}>{title}</h3>
      {description && <p style={{ fontSize:'0.85rem', color:'rgba(255,255,255,0.35)', maxWidth:280, margin:'0 auto 20px' }}>{description}</p>}
      {action}
    </div>
  );
}

// ════════════════════════════════════════════════════════
// StatCard — premium metric card with gradient accent
// ════════════════════════════════════════════════════════
export function StatCard({ label, value, icon, gradient, delay=0, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}
      className="anim-fade-up"
      style={{
        animationDelay:`${delay}s`,
        background: hov ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.04)',
        border:`1px solid ${hov ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius:20,
        padding:'22px 24px',
        cursor: onClick ? 'pointer' : 'default',
        transition:'all 0.3s cubic-bezier(.16,1,.3,1)',
        transform: hov && onClick ? 'translateY(-3px)' : 'none',
        boxShadow: hov ? '0 16px 40px rgba(0,0,0,0.4)' : '0 4px 20px rgba(0,0,0,0.2)',
        position:'relative', overflow:'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position:'absolute', top:-40, right:-40,
        width:120, height:120, borderRadius:'50%',
        background:gradient,
        opacity:0.12, filter:'blur(30px)',
        pointerEvents:'none',
      }} />
      <div style={{ position:'relative', zIndex:1 }}>
        <div style={{
          width:42, height:42, borderRadius:12,
          background:gradient,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'1.2rem', marginBottom:14,
          boxShadow:`0 4px 16px rgba(0,0,0,0.3)`,
        }}>{icon}</div>
        <div style={{ fontFamily:'var(--sans)', fontWeight:800, fontSize:'2rem', lineHeight:1, marginBottom:6 }}>
          {value}
        </div>
        <div style={{ fontSize:'0.78rem', fontWeight:500, color:'rgba(255,255,255,0.45)', letterSpacing:'0.05em', textTransform:'uppercase' }}>
          {label}
        </div>
      </div>
    </div>
  );
}
