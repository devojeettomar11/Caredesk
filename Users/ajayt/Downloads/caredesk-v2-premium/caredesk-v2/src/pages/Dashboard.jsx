// ── pages/Dashboard.jsx ──────────────────────────────────

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHandlerComplaints } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StatCard, StatusBadge, PriorityBadge, Spinner, GlassCard, Button, EmptyState } from '../components/UI';
import { formatDistanceToNow } from 'date-fns';

// Mini horizontal bar chart for status breakdown
function StatusBar({ complaints }) {
  const statuses = ['OPEN','ASSIGNED','IN_PROGRESS','RESOLVED','CLOSED'];
  const colors   = { OPEN:'#f59e0b', ASSIGNED:'#06b6d4', IN_PROGRESS:'#8b5cf6', RESOLVED:'#10b981', CLOSED:'#475569' };
  const counts   = Object.fromEntries(statuses.map(s => [s, complaints.filter(c=>c.status===s).length]));
  const total    = complaints.length || 1;

  return (
    <div>
      {/* Bar */}
      <div style={{ display:'flex', borderRadius:6, overflow:'hidden', height:8, gap:2, marginBottom:14 }}>
        {statuses.map(s => counts[s] > 0 && (
          <div key={s} style={{
            flex: counts[s]/total, background:colors[s],
            minWidth:4, transition:'flex 0.5s ease',
          }} />
        ))}
      </div>
      {/* Legend */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:'8px 16px' }}>
        {statuses.filter(s=>counts[s]>0).map(s => (
          <div key={s} style={{ display:'flex', alignItems:'center', gap:5 }}>
            <div style={{ width:8, height:8, borderRadius:2, background:colors[s] }} />
            <span style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.45)' }}>{s.replace('_',' ')} ({counts[s]})</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Department breakdown
function DeptBreakdown({ complaints }) {
  const depts = {};
  complaints.forEach(c => { depts[c.department] = (depts[c.department]||0)+1; });
  const sorted = Object.entries(depts).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const max = sorted[0]?.[1] || 1;

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
      {sorted.map(([dept, count]) => (
        <div key={dept}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
            <span style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.6)', fontWeight:500 }}>{dept}</span>
            <span style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.35)', fontWeight:600 }}>{count}</span>
          </div>
          <div style={{ height:4, background:'rgba(255,255,255,0.06)', borderRadius:2, overflow:'hidden' }}>
            <div style={{
              height:'100%', borderRadius:2,
              background:'linear-gradient(90deg, #6366f1, #8b5cf6)',
              width:`${(count/max)*100}%`,
              transition:'width 0.8s cubic-bezier(.16,1,.3,1)',
            }} />
          </div>
        </div>
      ))}
      {sorted.length === 0 && <p style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.2)', textAlign:'center', padding:16 }}>No data yet</p>}
    </div>
  );
}

export default function Dashboard() {
  const { handler } = useAuth();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHandlerComplaints({ limit:50 })
      .then(res => setComplaints(res.data?.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    open:       complaints.filter(c=>c.status==='OPEN').length,
    assigned:   complaints.filter(c=>c.status==='ASSIGNED').length,
    inProgress: complaints.filter(c=>c.status==='IN_PROGRESS').length,
    resolved:   complaints.filter(c=>c.status==='RESOLVED').length,
  };
  const recent = [...complaints].sort((a,b)=>new Date(b.updatedAt)-new Date(a.updatedAt)).slice(0,6);
  const urgent = complaints.filter(c=>['URGENT','HIGH'].includes(c.priority) && !['RESOLVED','CLOSED'].includes(c.status));
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{ padding:'36px 32px', maxWidth:1200, margin:'0 auto' }}>

      {/* ── Page header ─────────────────────────────── */}
      <div className="anim-fade-up" style={{ marginBottom:36, display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
        <div>
          <p style={{ fontSize:'0.75rem', fontWeight:600, color:'rgba(99,102,241,0.7)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:6 }}>
            {greeting},
          </p>
          <h1 style={{ fontSize:'2.2rem', fontWeight:800, lineHeight:1.15,
            background:'linear-gradient(135deg,#fff 0%,rgba(255,255,255,0.65) 100%)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
          }}>
            {handler?.name?.split(' ')[0]} 👋
          </h1>
          <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.88rem', marginTop:4 }}>
            {handler?.department} · Here's what's happening today
          </p>
        </div>
        <div style={{ display:'flex', gap:10 }}>
          <Button variant="secondary" size="sm" onClick={() => navigate('/complaints?status=OPEN')} icon="📬">
            Open Queue
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/complaints')} icon="💬">
            All Complaints
          </Button>
        </div>
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:80 }}><Spinner /></div>
      ) : (
        <>
          {/* ── Stat cards ─────────────────────────── */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:14, marginBottom:24 }}>
            <StatCard label="Open" value={stats.open}       icon="📬" gradient="linear-gradient(135deg,#f59e0b,#f97316)" delay={0.05} onClick={()=>navigate('/complaints?status=OPEN')} />
            <StatCard label="Assigned" value={stats.assigned}   icon="🎯" gradient="linear-gradient(135deg,#06b6d4,#3b82f6)" delay={0.10} onClick={()=>navigate('/complaints?status=ASSIGNED')} />
            <StatCard label="In Progress" value={stats.inProgress} icon="⚙️" gradient="linear-gradient(135deg,#8b5cf6,#6366f1)" delay={0.15} onClick={()=>navigate('/complaints?status=IN_PROGRESS')} />
            <StatCard label="Resolved" value={stats.resolved}   icon="✅" gradient="linear-gradient(135deg,#10b981,#06b6d4)" delay={0.20} onClick={()=>navigate('/complaints?status=RESOLVED')} />
          </div>

          {/* ── Three-column middle row ─────────────── */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 340px', gap:14, marginBottom:14 }}>

            {/* Status breakdown */}
            <GlassCard style={{ animationDelay:'0.25s' }} className="anim-fade-up">
              <h3 style={{ fontSize:'0.9rem', fontWeight:700, marginBottom:4, display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ width:8, height:8, borderRadius:2, background:'linear-gradient(135deg,#6366f1,#8b5cf6)', display:'inline-block' }} />
                Status Distribution
              </h3>
              <p style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.3)', marginBottom:20 }}>
                {complaints.length} total complaints
              </p>
              <StatusBar complaints={complaints} />
            </GlassCard>

            {/* Dept breakdown */}
            <GlassCard style={{ animationDelay:'0.30s' }} className="anim-fade-up">
              <h3 style={{ fontSize:'0.9rem', fontWeight:700, marginBottom:4, display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ width:8, height:8, borderRadius:2, background:'linear-gradient(135deg,#06b6d4,#10b981)', display:'inline-block' }} />
                By Department
              </h3>
              <p style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.3)', marginBottom:18 }}>Volume per department</p>
              <DeptBreakdown complaints={complaints} />
            </GlassCard>

            {/* Urgent alerts */}
            <GlassCard style={{ animationDelay:'0.35s', borderColor: urgent.length>0 ? 'rgba(244,63,94,0.2)' : undefined }} className="anim-fade-up">
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
                <h3 style={{ fontSize:'0.9rem', fontWeight:700 }}>Needs Attention</h3>
                {urgent.length > 0 && (
                  <span style={{
                    background:'rgba(244,63,94,0.15)', color:'#f43f5e',
                    border:'1px solid rgba(244,63,94,0.25)',
                    borderRadius:20, padding:'2px 9px', fontSize:'0.7rem', fontWeight:700,
                    animation:'pulseGlow 2.5s infinite',
                  }}>{urgent.length} URGENT</span>
                )}
              </div>
              {urgent.length === 0 ? (
                <div style={{ textAlign:'center', padding:'20px 0' }}>
                  <div style={{ fontSize:'2rem', marginBottom:8 }}>🎉</div>
                  <p style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.3)' }}>All clear! No urgent issues.</p>
                </div>
              ) : (
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {urgent.slice(0,4).map(c => (
                    <div key={c.id} style={{
                      padding:'10px 12px', borderRadius:10,
                      background:'rgba(244,63,94,0.06)',
                      border:'1px solid rgba(244,63,94,0.15)',
                    }}>
                      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:6 }}>
                        <span style={{ fontSize:'0.75rem', fontWeight:600, color:'rgba(255,255,255,0.7)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                          #{c.id} {c.subject}
                        </span>
                        <PriorityBadge priority={c.priority} />
                      </div>
                      <div style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.25)', marginTop:3 }}>{c.department}</div>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>

          {/* ── Recent activity ─────────────────────── */}
          <GlassCard className="anim-fade-up" style={{ animationDelay:'0.40s' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
              <div>
                <h3 style={{ fontSize:'0.95rem', fontWeight:700, marginBottom:2 }}>Recent Activity</h3>
                <p style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.3)' }}>Latest updates across all complaints</p>
              </div>
              <Button variant="ghost" size="sm" onClick={()=>navigate('/complaints')}>View All →</Button>
            </div>

            {recent.length === 0 ? (
              <EmptyState icon="📭" title="No recent activity" description="Complaints will appear here once they come in." />
            ) : (
              <div>
                {/* Table header */}
                <div style={{ display:'grid', gridTemplateColumns:'60px 1fr 160px 100px 100px 120px', gap:12, padding:'0 12px 10px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
                  {['ID','Subject','Department','Priority','Status','Updated'].map(h => (
                    <span key={h} style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.25)', letterSpacing:'0.07em', textTransform:'uppercase' }}>{h}</span>
                  ))}
                </div>
                {recent.map((c, i) => (
                  <div key={c.id}
                    onClick={() => navigate('/complaints')}
                    className={`anim-fade-up d${Math.min(i+1,6)}`}
                    style={{
                      display:'grid', gridTemplateColumns:'60px 1fr 160px 100px 100px 120px',
                      gap:12, padding:'13px 12px',
                      borderBottom:'1px solid rgba(255,255,255,0.04)',
                      cursor:'pointer', borderRadius:10,
                      transition:'background 0.2s',
                    }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.04)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}
                  >
                    <span style={{ fontSize:'0.78rem', fontWeight:700, color:'rgba(99,102,241,0.8)' }}>#{c.id}</span>
                    <span style={{ fontSize:'0.83rem', fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', color:'rgba(255,255,255,0.8)' }}>{c.subject}</span>
                    <span style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.35)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.department}</span>
                    <span><PriorityBadge priority={c.priority} /></span>
                    <span><StatusBadge status={c.status} /></span>
                    <span style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.3)' }}>
                      {formatDistanceToNow(new Date(c.updatedAt), { addSuffix:true })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </>
      )}
    </div>
  );
}
