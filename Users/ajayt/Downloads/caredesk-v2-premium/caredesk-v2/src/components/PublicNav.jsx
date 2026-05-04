// ── components/PublicNav.jsx ─────────────────────────────
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './UI';

export default function PublicNav() {
  const navigate = useNavigate();
  return (
    <nav style={{
      position:'fixed', top:0, left:0, right:0, zIndex:100,
      padding:'0 32px',
      height:64,
      display:'flex', alignItems:'center', justifyContent:'space-between',
      background:'rgba(5,7,15,0.7)',
      backdropFilter:'blur(24px) saturate(1.5)',
      borderBottom:'1px solid rgba(255,255,255,0.06)',
    }}>
      <Link to="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none' }}>
        <div style={{
          width:32, height:32, borderRadius:9,
          background:'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontWeight:900, color:'#fff', fontSize:'0.95rem',
          boxShadow:'0 4px 12px rgba(99,102,241,0.35)',
        }}>C</div>
        <span style={{ fontWeight:800, fontSize:'1rem', color:'rgba(255,255,255,0.92)' }}>
          Care<span style={{ background:'linear-gradient(135deg,#6366f1,#8b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Desk</span>
        </span>
      </Link>

      <div style={{ display:'flex', gap:8 }}>
        <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>Staff Login</Button>
        <Button variant="primary" size="sm" onClick={() => navigate('/')}>Submit Complaint</Button>
      </div>
    </nav>
  );
}
