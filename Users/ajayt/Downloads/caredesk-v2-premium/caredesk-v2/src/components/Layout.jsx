// ── components/Layout.jsx ────────────────────────────────
// Sidebar layout for authenticated handlers.
// Left: collapsible sidebar with nav + profile.
// Right: main content area.

import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const NAV_ITEMS = [
  { to: '/dashboard',   icon: '⚡', label: 'Dashboard'  },
  { to: '/complaints',  icon: '💬', label: 'Complaints'  },
];

export default function Layout({ children }) {
  const { handler, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const initials = handler?.name?.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase() || '??';

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div style={{ display:'flex', minHeight:'100vh' }}>

      {/* ── Sidebar ──────────────────────────────────── */}
      <aside style={{
        width: collapsed ? 72 : 240,
        flexShrink:0,
        background:'rgba(255,255,255,0.025)',
        borderRight:'1px solid rgba(255,255,255,0.07)',
        backdropFilter:'blur(20px)',
        display:'flex', flexDirection:'column',
        position:'sticky', top:0, height:'100vh',
        transition:'width 0.3s cubic-bezier(.16,1,.3,1)',
        overflow:'hidden',
        zIndex:50,
      }}>
        {/* Brand */}
        <div style={{
          padding: collapsed ? '24px 0' : '24px 20px',
          borderBottom:'1px solid rgba(255,255,255,0.06)',
          display:'flex', alignItems:'center', justifyContent: collapsed ? 'center' : 'space-between',
          minHeight:72,
        }}>
          {!collapsed && (
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{
                width:34, height:34, borderRadius:10, flexShrink:0,
                background:'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:900, fontSize:'1rem', color:'#fff',
                boxShadow:'0 4px 12px rgba(99,102,241,0.4)',
              }}>C</div>
              <div>
                <div style={{ fontWeight:800, fontSize:'0.95rem', letterSpacing:'-0.01em' }}>MEDYGHAR CARE DESK</div>
                <div style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.35)', fontWeight:500 }}>Support Portal</div>
              </div>
            </div>
          )}
          {collapsed && (
            <div style={{
              width:34, height:34, borderRadius:10,
              background:'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontWeight:900, fontSize:'1rem', color:'#fff',
            }}>C</div>
          )}
          {/* Toggle */}
          <button
            onClick={() => setCollapsed(c=>!c)}
            style={{
              background:'rgba(255,255,255,0.05)',
              border:'1px solid rgba(255,255,255,0.08)',
              borderRadius:8, width:28, height:28,
              display:'flex', alignItems:'center', justifyContent:'center',
              color:'rgba(255,255,255,0.4)', cursor:'pointer',
              fontSize:'0.8rem', flexShrink:0, transition:'all 0.2s',
              ...(collapsed && { position:'absolute', display:'none' }),
            }}
          >
            {collapsed ? '›' : '‹'}
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, padding:'16px 10px', display:'flex', flexDirection:'column', gap:4 }}>
          <div style={{ fontSize:'0.65rem', fontWeight:700, color:'rgba(255,255,255,0.2)', letterSpacing:'0.1em', textTransform:'uppercase', padding:`4px ${collapsed?0:8}px 8px`, textAlign:collapsed?'center':'left' }}>
            {!collapsed ? 'MENU' : '—'}
          </div>
          {NAV_ITEMS.map(({ to, icon, label }) => (
            <NavLink key={to} to={to} style={({ isActive }) => ({
              display:'flex', alignItems:'center', gap:12,
              padding: collapsed ? '10px 0' : '10px 12px',
              borderRadius:10, textDecoration:'none',
              justifyContent: collapsed ? 'center' : 'flex-start',
              background: isActive ? 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.12))' : 'transparent',
              color: isActive ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.45)',
              border: isActive ? '1px solid rgba(99,102,241,0.25)' : '1px solid transparent',
              fontWeight: isActive ? 600 : 400,
              fontSize:'0.88rem',
              transition:'all 0.2s',
              boxShadow: isActive ? '0 2px 12px rgba(99,102,241,0.15)' : 'none',
            })}>
              <span style={{ fontSize:'1.1rem', flexShrink:0 }}>{icon}</span>
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Profile */}
        <div style={{
          borderTop:'1px solid rgba(255,255,255,0.06)',
          padding: collapsed ? '16px 0' : '16px 14px',
        }}>
          {!collapsed ? (
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{
                width:36, height:36, borderRadius:10, flexShrink:0,
                background:'linear-gradient(135deg, #6366f1, #06b6d4)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:800, fontSize:'0.82rem', color:'#fff',
              }}>{initials}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:'0.82rem', fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{handler?.name}</div>
                <div style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{handler?.department}</div>
              </div>
              <button onClick={handleLogout} title="Logout" style={{
                background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)',
                borderRadius:7, width:28, height:28, cursor:'pointer',
                display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                color:'rgba(255,255,255,0.35)', fontSize:'0.85rem', transition:'all 0.2s',
              }}>⎋</button>
            </div>
          ) : (
            <div style={{ display:'flex', justifyContent:'center' }}>
              <div style={{
                width:34, height:34, borderRadius:9,
                background:'linear-gradient(135deg, #6366f1, #06b6d4)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight:800, fontSize:'0.78rem', color:'#fff', cursor:'pointer',
              }} onClick={handleLogout} title="Logout">{initials}</div>
            </div>
          )}
        </div>
      </aside>

      {/* ── Main content ─────────────────────────────── */}
      <main style={{ flex:1, minWidth:0, overflowX:'hidden' }}>
        {children}
      </main>
    </div>
  );
}
