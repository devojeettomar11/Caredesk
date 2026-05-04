// ── pages/Login.jsx ──────────────────────────────────────

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, FormField, GlassCard } from '../components/UI';
import PublicNav from '../components/PublicNav';
import toast from 'react-hot-toast';

const DEPARTMENTS = [
  'Customer Support', 'Medical Support', 'Pharmacy Support',
  'Billing & Payments', 'Technical Team', 'Operations Team',
];

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('login');
  const [loading, setLoading] = useState(false);
  const [lf, setLf] = useState({ email:'', password:'' });
  const [rf, setRf] = useState({ name:'', email:'', password:'', department:'' });

  const handleLogin = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await login(lf.email, lf.password); toast.success('Welcome back!'); navigate('/dashboard'); }
    catch(err) { toast.error(err.message); }
    finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await register(rf); toast.success('Account created!'); navigate('/dashboard'); }
    catch(err) { toast.error(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', paddingTop:64, display:'flex', alignItems:'center', justifyContent:'center', padding:'80px 24px 40px' }}>
      <PublicNav />

      {/* Background */}
      <div style={{ position:'fixed', top:'30%', left:'50%', transform:'translate(-50%,-50%)', width:600, height:600, borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)', pointerEvents:'none' }} />

      <div style={{ width:'100%', maxWidth:440, position:'relative', zIndex:1 }}>

        {/* Header */}
        <div className="anim-fade-up" style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{
            width:56, height:56, borderRadius:16,
            background:'linear-gradient(135deg,#6366f1,#8b5cf6)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontWeight:900, fontSize:'1.4rem', color:'#fff',
            margin:'0 auto 20px',
            boxShadow:'0 8px 24px rgba(99,102,241,0.4)',
            animation:'float 3s ease-in-out infinite',
          }}>C</div>
          <h1 style={{ fontSize:'1.8rem', fontWeight:800, marginBottom:6 }}>Staff Portal</h1>
          <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.9rem' }}>Complaint handler access only</p>
        </div>

        {/* Tab bar */}
        <div className="anim-fade-up d1" style={{
          display:'flex', background:'rgba(255,255,255,0.04)',
          border:'1px solid rgba(255,255,255,0.07)',
          borderRadius:12, padding:4, marginBottom:20,
        }}>
          {['login','register'].map(t => (
            <button key={t} onClick={()=>setTab(t)} style={{
              flex:1, padding:'10px', borderRadius:9,
              background: tab===t ? 'rgba(255,255,255,0.09)' : 'transparent',
              border: tab===t ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
              color: tab===t ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)',
              fontWeight: tab===t ? 600 : 400,
              fontSize:'0.875rem', cursor:'pointer', transition:'all 0.2s',
              fontFamily:'var(--sans)',
            }}>
              {t === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          ))}
        </div>

        {/* Card */}
        <GlassCard glow className="anim-fade-up d2">
          {tab === 'login' ? (
            <form onSubmit={handleLogin}>
              <FormField label="Email Address">
                <input type="email" placeholder="handler@hospital.com" value={lf.email} onChange={e=>setLf(p=>({...p,email:e.target.value}))} required />
              </FormField>
              <FormField label="Password">
                <input type="password" placeholder="••••••••••" value={lf.password} onChange={e=>setLf(p=>({...p,password:e.target.value}))} required />
              </FormField>
              <Button type="submit" variant="primary" fullWidth loading={loading} size="lg" style={{marginTop:6}}>
                Sign In to Portal
              </Button>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                <FormField label="Full Name">
                  <input type="text" placeholder="Jane Doe" value={rf.name} onChange={e=>setRf(p=>({...p,name:e.target.value}))} required />
                </FormField>
                <FormField label="Email">
                  <input type="email" placeholder="jane@care.com" value={rf.email} onChange={e=>setRf(p=>({...p,email:e.target.value}))} required />
                </FormField>
              </div>
              <FormField label="Password">
                <input type="password" placeholder="Minimum 8 characters" value={rf.password} onChange={e=>setRf(p=>({...p,password:e.target.value}))} minLength={8} required />
              </FormField>
              <FormField label="Department">
                <select value={rf.department} onChange={e=>setRf(p=>({...p,department:e.target.value}))} required>
                  <option value="">Select department…</option>
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </FormField>
              <Button type="submit" variant="primary" fullWidth loading={loading} size="lg" style={{marginTop:6}}>
                Create Account
              </Button>
            </form>
          )}
        </GlassCard>

        <p className="anim-fade-up d3" style={{ textAlign:'center', marginTop:20, color:'rgba(255,255,255,0.2)', fontSize:'0.78rem' }}>
          This portal is for authorised staff only ·{' '}
          <Link to="/" style={{ color:'rgba(99,102,241,0.7)' }}>Submit a complaint instead</Link>
        </p>
      </div>
    </div>
  );
}
