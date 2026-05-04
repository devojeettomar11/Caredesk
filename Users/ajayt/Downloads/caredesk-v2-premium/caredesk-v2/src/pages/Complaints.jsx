// ── pages/Complaints.jsx ─────────────────────────────────

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getHandlerComplaints, pickupComplaint, updateComplaintStatus, getComplaintTimeline } from '../services/api';
import { GlassCard, Button, StatusBadge, PriorityBadge, Spinner, Modal, FormField, EmptyState } from '../components/UI';
import toast from 'react-hot-toast';
import { formatDistanceToNow, format } from 'date-fns';

const STATUS_OPTIONS = ['OPEN','ASSIGNED','IN_PROGRESS','RESOLVED','CLOSED','REOPENED'];

// ── Timeline modal ────────────────────────────────────────
function TimelineModal({ complaint, onClose }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!complaint) return;
    getComplaintTimeline(complaint.id)
      .then(res => setLogs(res.data || []))
      .catch(err => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [complaint]);

  const ACTION_ICONS = { PICKUP:'🎯', STATUS_CHANGE:'🔄', NOTE_ADDED:'📝', CREATED:'✨' };
  const ACTION_COLORS = { PICKUP:'#06b6d4', STATUS_CHANGE:'#8b5cf6', NOTE_ADDED:'#10b981', CREATED:'#f59e0b' };

  return (
    <Modal open={!!complaint} onClose={onClose} title={`Complaint #${complaint?.id} Timeline`} width={580}>
      {/* Complaint summary strip */}
      {complaint && (
        <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:12, padding:'14px 16px', marginBottom:20 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
            <span style={{ fontWeight:700, fontSize:'0.92rem', flex:1, minWidth:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{complaint.subject}</span>
            <StatusBadge status={complaint.status} />
            <PriorityBadge priority={complaint.priority} />
          </div>
          <p style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.3)', marginTop:4 }}>{complaint.department}</p>
        </div>
      )}

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:40 }}><Spinner /></div>
      ) : logs.length === 0 ? (
        <EmptyState icon="📋" title="No timeline entries yet" />
      ) : (
        <div style={{ position:'relative' }}>
          {/* Connector line */}
          <div style={{ position:'absolute', left:19, top:24, bottom:8, width:2, background:'rgba(255,255,255,0.06)', borderRadius:1 }} />

          {logs.map((log, i) => {
            const col = ACTION_COLORS[log.action] || '#6366f1';
            return (
              <div key={log.id} className={`anim-fade-up`} style={{ animationDelay:`${i*0.05}s`, display:'flex', gap:16, marginBottom:18 }}>
                {/* Icon */}
                <div style={{
                  flexShrink:0, width:38, height:38, borderRadius:'50%',
                  background:`${col}18`, border:`2px solid ${col}33`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'1rem', zIndex:1,
                  boxShadow:`0 0 16px ${col}20`,
                }}>
                  {ACTION_ICONS[log.action] || '📌'}
                </div>

                <div style={{ flex:1, paddingTop:4 }}>
                  <div style={{ fontWeight:600, fontSize:'0.87rem', color:'rgba(255,255,255,0.8)', marginBottom:6 }}>
                    {log.content}
                  </div>

                  {/* Status transition pills */}
                  {log.oldStatus && log.newStatus && (
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                      <StatusBadge status={log.oldStatus} />
                      <span style={{ color:'rgba(255,255,255,0.25)', fontSize:'0.8rem' }}>→</span>
                      <StatusBadge status={log.newStatus} />
                    </div>
                  )}

                  <div style={{ display:'flex', gap:14, fontSize:'0.72rem', color:'rgba(255,255,255,0.28)' }}>
                    {log.handler && <span>By <strong style={{ color:'rgba(255,255,255,0.5)', fontWeight:600 }}>{log.handler.name}</strong></span>}
                    <span>{format(new Date(log.createdAt), 'MMM d, yyyy · HH:mm')}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Modal>
  );
}

// ── Update modal ──────────────────────────────────────────
function UpdateModal({ complaint, onClose, onSave }) {
  const [form, setForm] = useState({ status: complaint?.status || 'IN_PROGRESS', resolutionNotes: complaint?.resolutionNotes || '' });
  const [loading, setLoading] = useState(false);

  const STATUS_COLORS = { OPEN:'#f59e0b', ASSIGNED:'#06b6d4', IN_PROGRESS:'#8b5cf6', RESOLVED:'#10b981', CLOSED:'#475569', REOPENED:'#f43f5e' };

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateComplaintStatus(complaint.id, form);
      toast.success('Status updated successfully!');
      onSave(); onClose();
    } catch (err) { toast.error(err.message); }
    finally { setLoading(false); }
  };

  return (
    <Modal open={!!complaint} onClose={onClose} title={`Update Complaint #${complaint?.id}`}>
      {complaint && (
        <div style={{ background:'rgba(255,255,255,0.04)', borderRadius:10, padding:'12px 14px', marginBottom:20 }}>
          <div style={{ fontWeight:600, fontSize:'0.9rem', marginBottom:2 }}>{complaint.subject}</div>
          <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.35)' }}>{complaint.department}</div>
        </div>
      )}

      <FormField label="New Status">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginTop:4 }}>
          {STATUS_OPTIONS.map(s => {
            const sel = form.status === s;
            const col = STATUS_COLORS[s] || '#6366f1';
            return (
              <button key={s} type="button" onClick={()=>setForm(p=>({...p,status:s}))} style={{
                padding:'9px 6px', borderRadius:9, textAlign:'center',
                background: sel ? `${col}18` : 'rgba(255,255,255,0.04)',
                border: sel ? `1px solid ${col}44` : '1px solid rgba(255,255,255,0.07)',
                color: sel ? col : 'rgba(255,255,255,0.4)',
                fontSize:'0.73rem', fontWeight: sel ? 700 : 400,
                cursor:'pointer', transition:'all 0.2s',
              }}>
                {s.replace('_',' ')}
              </button>
            );
          })}
        </div>
      </FormField>

      <FormField label="Resolution Notes">
        <textarea
          rows={4}
          placeholder="Describe what action was taken, what was found, and next steps…"
          value={form.resolutionNotes}
          onChange={e=>setForm(p=>({...p,resolutionNotes:e.target.value}))}
          style={{ resize:'vertical' }}
        />
      </FormField>

      <div style={{ display:'flex', gap:10, marginTop:8 }}>
        <Button variant="ghost" fullWidth onClick={onClose}>Cancel</Button>
        <Button variant="primary" fullWidth loading={loading} onClick={handleSave}>Save Changes</Button>
      </div>
    </Modal>
  );
}

// ── Main page ──────────────────────────────────────────────
export default function Complaints() {
  const [searchParams] = useSearchParams();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState(searchParams.get('status') || '');
  const [filterPriority, setFilterPriority] = useState('');
  const [search, setSearch] = useState('');
  const [timelineTarget, setTimelineTarget] = useState(null);
  const [updateTarget, setUpdateTarget] = useState(null);
  const [pickingUpId, setPickingUpId] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'cards'

  const fetch = useCallback(() => {
    setLoading(true);
    getHandlerComplaints({ page, limit:15, ...(filterStatus&&{status:filterStatus}), ...(filterPriority&&{priority:filterPriority}) })
      .then(res => { setComplaints(res.data?.data||[]); setPagination(res.data?.pagination||{}); })
      .catch(err => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [page, filterStatus, filterPriority]);

  useEffect(() => { fetch(); }, [fetch]);

  const handlePickup = async (id) => {
    setPickingUpId(id);
    try { await pickupComplaint(id); toast.success('Complaint assigned to you!'); fetch(); }
    catch(err) { toast.error(err.message); }
    finally { setPickingUpId(null); }
  };

  const displayed = search.trim()
    ? complaints.filter(c => c.subject.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase()) || String(c.id).includes(search))
    : complaints;

  const FILTER_CHIPS = ['OPEN','ASSIGNED','IN_PROGRESS','RESOLVED','CLOSED'];
  const CHIP_COLORS  = { OPEN:'#f59e0b', ASSIGNED:'#06b6d4', IN_PROGRESS:'#8b5cf6', RESOLVED:'#10b981', CLOSED:'#475569' };

  return (
    <div style={{ padding:'36px 32px', maxWidth:1200, margin:'0 auto' }}>

      {/* Header */}
      <div className="anim-fade-up" style={{ marginBottom:28, display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
        <div>
          <h1 style={{ fontSize:'2rem', fontWeight:800, marginBottom:4,
            background:'linear-gradient(135deg,#fff,rgba(255,255,255,0.6))',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
          }}>Complaints</h1>
          <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.85rem' }}>
            Manage, assign, and resolve incoming complaints
          </p>
        </div>
        {/* View toggle */}
        <div style={{ display:'flex', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:9, padding:3, gap:3 }}>
          {['table','cards'].map(v => (
            <button key={v} onClick={()=>setViewMode(v)} style={{
              padding:'6px 14px', borderRadius:7, cursor:'pointer',
              background: viewMode===v ? 'rgba(255,255,255,0.1)' : 'transparent',
              border: viewMode===v ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
              color: viewMode===v ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.3)',
              fontSize:'0.78rem', fontWeight:600, transition:'all 0.2s', fontFamily:'var(--sans)',
            }}>
              {v === 'table' ? '▦ Table' : '⊞ Cards'}
            </button>
          ))}
        </div>
      </div>

      {/* Filter chips */}
      <div className="anim-fade-up d1" style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:20 }}>
        <button onClick={()=>{setFilterStatus('');setPage(1);}} style={{
          padding:'5px 14px', borderRadius:20, cursor:'pointer',
          background: !filterStatus ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.04)',
          border: !filterStatus ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.08)',
          color: !filterStatus ? '#a5b4fc' : 'rgba(255,255,255,0.35)',
          fontSize:'0.78rem', fontWeight:600, transition:'all 0.2s', fontFamily:'var(--sans)',
        }}>All</button>
        {FILTER_CHIPS.map(s => {
          const active = filterStatus === s;
          const col = CHIP_COLORS[s];
          return (
            <button key={s} onClick={()=>{setFilterStatus(s);setPage(1);}} style={{
              padding:'5px 14px', borderRadius:20, cursor:'pointer',
              background: active ? `${col}18` : 'rgba(255,255,255,0.04)',
              border: active ? `1px solid ${col}44` : '1px solid rgba(255,255,255,0.08)',
              color: active ? col : 'rgba(255,255,255,0.35)',
              fontSize:'0.78rem', fontWeight:600, transition:'all 0.2s', fontFamily:'var(--sans)',
            }}>{s.replace('_',' ')}</button>
          );
        })}
        {/* Priority filter */}
        <select value={filterPriority} onChange={e=>{setFilterPriority(e.target.value);setPage(1);}} style={{
          padding:'4px 12px', borderRadius:20, border:'1px solid rgba(255,255,255,0.08)',
          background:'rgba(255,255,255,0.04)', color:'rgba(255,255,255,0.45)',
          fontSize:'0.78rem', fontWeight:600, width:'auto',
        }}>
          <option value="">All Priorities</option>
          {['LOW','MEDIUM','HIGH','URGENT'].map(p=><option key={p} value={p}>{p}</option>)}
        </select>
        {/* Search */}
        <input type="text" placeholder="🔍 Search…" value={search} onChange={e=>setSearch(e.target.value)} style={{ flex:'1 1 200px', minWidth:140, padding:'5px 14px', borderRadius:20, height:'auto', fontSize:'0.78rem' }} />
      </div>

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:80 }}><Spinner /></div>
      ) : displayed.length === 0 ? (
        <EmptyState icon="📭" title="No complaints found" description="Try adjusting your filters." />
      ) : viewMode === 'table' ? (
        // ── TABLE VIEW ──────────────────────────────
        <GlassCard className="anim-fade-up d2" padding="0">
          {/* Header */}
          <div style={{ display:'grid', gridTemplateColumns:'64px 1fr 150px 90px 110px 130px 140px', gap:12, padding:'12px 20px', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
            {['ID','Subject','Dept','Priority','Status','Submitted','Actions'].map(h=>(
              <span key={h} style={{ fontSize:'0.67rem', fontWeight:700, color:'rgba(255,255,255,0.22)', letterSpacing:'0.08em', textTransform:'uppercase' }}>{h}</span>
            ))}
          </div>
          {displayed.map((c, i) => (
            <div key={c.id} className={`anim-fade-up`} style={{ animationDelay:`${i*0.03}s` }}>
              <div style={{
                display:'grid', gridTemplateColumns:'64px 1fr 150px 90px 110px 130px 140px',
                gap:12, padding:'14px 20px',
                borderBottom:'1px solid rgba(255,255,255,0.04)',
                transition:'background 0.15s',
              }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.03)'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}
              >
                <span style={{ fontSize:'0.8rem', fontWeight:700, color:'rgba(99,102,241,0.8)', alignSelf:'center' }}>#{c.id}</span>
                <div style={{ alignSelf:'center', minWidth:0 }}>
                  <div style={{ fontSize:'0.85rem', fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', marginBottom:2 }}>{c.subject}</div>
                  <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.description?.slice(0,60)}…</div>
                </div>
                <span style={{ fontSize:'0.73rem', color:'rgba(255,255,255,0.4)', alignSelf:'center', overflow:'hidden', textOverflow:'ellipsis' }}>{c.department?.split(' ')[0]}</span>
                <span style={{ alignSelf:'center' }}><PriorityBadge priority={c.priority} /></span>
                <span style={{ alignSelf:'center' }}><StatusBadge status={c.status} /></span>
                <span style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.28)', alignSelf:'center' }}>
                  {formatDistanceToNow(new Date(c.createdAt),{addSuffix:true})}
                </span>
                <div style={{ display:'flex', gap:5, alignSelf:'center' }}>
                  {!c.handlerId ? (
                    <Button variant="cyan" size="xs" loading={pickingUpId===c.id} onClick={()=>handlePickup(c.id)}>Pickup</Button>
                  ) : (
                    <Button variant="secondary" size="xs" onClick={()=>setUpdateTarget(c)}>Update</Button>
                  )}
                  <Button variant="ghost" size="xs" onClick={()=>setTimelineTarget(c)}>Log</Button>
                </div>
              </div>
            </div>
          ))}
        </GlassCard>
      ) : (
        // ── CARDS VIEW ──────────────────────────────
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:14 }}>
          {displayed.map((c, i) => (
            <GlassCard key={c.id} hover className="anim-fade-up" style={{ animationDelay:`${i*0.04}s` }}>
              {/* Card header */}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12, gap:8 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                  <span style={{ fontSize:'0.72rem', fontWeight:700, color:'rgba(99,102,241,0.8)' }}>#{c.id}</span>
                  <StatusBadge status={c.status} />
                  <PriorityBadge priority={c.priority} />
                </div>
              </div>
              <h4 style={{ fontSize:'0.92rem', fontWeight:700, marginBottom:6, overflow:'hidden', display:'-webkit-box', WebkitLineClamp:1, WebkitBoxOrient:'vertical' }}>{c.subject}</h4>
              <p style={{ fontSize:'0.8rem', color:'rgba(255,255,255,0.4)', marginBottom:12, overflow:'hidden', display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', lineHeight:1.5 }}>
                {c.description}
              </p>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:12, borderTop:'1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.25)', fontWeight:500 }}>{c.department}</div>
                  <div style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.2)' }}>{formatDistanceToNow(new Date(c.createdAt),{addSuffix:true})}</div>
                </div>
                <div style={{ display:'flex', gap:6 }}>
                  {!c.handlerId ? (
                    <Button variant="cyan" size="xs" loading={pickingUpId===c.id} onClick={()=>handlePickup(c.id)}>Pickup</Button>
                  ) : (
                    <Button variant="secondary" size="xs" onClick={()=>setUpdateTarget(c)}>Update</Button>
                  )}
                  <Button variant="ghost" size="xs" onClick={()=>setTimelineTarget(c)}>Timeline</Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:10, marginTop:28 }}>
          <Button variant="ghost" size="sm" disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))}>← Prev</Button>
          <span style={{ padding:'7px 16px', background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:8, fontSize:'0.83rem', color:'rgba(255,255,255,0.5)' }}>
            {page} / {pagination.totalPages}
          </span>
          <Button variant="ghost" size="sm" disabled={page>=pagination.totalPages} onClick={()=>setPage(p=>p+1)}>Next →</Button>
        </div>
      )}

      <TimelineModal complaint={timelineTarget} onClose={()=>setTimelineTarget(null)} />
      <UpdateModal complaint={updateTarget} onClose={()=>setUpdateTarget(null)} onSave={fetch} />
    </div>
  );
}
