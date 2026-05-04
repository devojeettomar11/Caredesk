// ── pages/SubmitComplaint.jsx ────────────────────────────

import { useState } from 'react';
import { createComplaint } from '../services/api';
import { Button, FormField, GlassCard } from '../components/UI';
import PublicNav from '../components/PublicNav';
import toast from 'react-hot-toast';

const DEPARTMENTS = [
  { value:'Customer Support',   icon:'🎯' },
  { value:'Medical Support',    icon:'🏥' },
  { value:'Pharmacy Support',   icon:'💊' },
  { value:'Billing & Payments', icon:'💳' },
  { value:'Technical Team',     icon:'⚙️' },
  { value:'Operations Team',    icon:'🔧' },
];

const PRIORITIES = [
  { value:'LOW',    label:'Low',    color:'#10b981', desc:'Non-urgent issue' },
  { value:'MEDIUM', label:'Medium', color:'#f59e0b', desc:'Needs attention'  },
  { value:'HIGH',   label:'High',   color:'#f43f5e', desc:'Urgent matter'    },
  { value:'URGENT', label:'Urgent', color:'#ff1744', desc:'Critical — act now' },
];

export default function SubmitComplaint() {
  const [form, setForm] = useState({ department:'', subject:'', description:'', priority:'MEDIUM', guestName:'', guestEmail:'' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [step, setStep] = useState(1); // 2-step form

  const u = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.department || !form.subject.trim() || !form.description.trim()) {
      toast.error('Please fill in all required fields.'); return;
    }
    setLoading(true);
    try {
      const res = await createComplaint(form);
      setSubmitted(res.data);
    } catch (err) { toast.error(err.message); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', paddingTop:64 }}>
      <PublicNav />

      {/* Background decorative orbs */}
      <div style={{ position:'fixed', top:'20%', left:'5%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', pointerEvents:'none', zIndex:0 }} />
      <div style={{ position:'fixed', bottom:'10%', right:'5%', width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)', pointerEvents:'none', zIndex:0 }} />

      <div style={{ maxWidth:680, margin:'0 auto', padding:'56px 24px', position:'relative', zIndex:1 }}>

        {submitted ? (
          // ── SUCCESS ────────────────────────────────
          <div className="anim-scale-in" style={{ textAlign:'center' }}>
            <GlassCard glow padding="56px 40px">
              {/* Success ring */}
              <div style={{ position:'relative', width:90, height:90, margin:'0 auto 28px' }}>
                <div style={{
                  width:90, height:90, borderRadius:'50%',
                  background:'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.2))',
                  border:'2px solid rgba(16,185,129,0.4)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'2.2rem',
                  animation:'pulseGlow 2s ease-in-out infinite',
                  boxShadow:'0 0 40px rgba(16,185,129,0.2)',
                }}>✓</div>
              </div>

              <h2 style={{ fontFamily:'var(--sans)', fontSize:'1.8rem', fontWeight:800, marginBottom:8, background:'linear-gradient(135deg,#fff,rgba(255,255,255,0.7))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                Complaint Submitted
              </h2>
              <p style={{ color:'rgba(255,255,255,0.45)', marginBottom:36, fontSize:'0.95rem' }}>
                Your complaint has been registered. Our team will review it shortly.
              </p>

              {/* Reference card */}
              <div style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:14, padding:'20px 24px', textAlign:'left', marginBottom:28 }}>
                {[
                  ['Reference ID', `#${submitted.id}`, '#6366f1'],
                  ['Department', submitted.department, null],
                  ['Subject', submitted.subject, null],
                  ['Status', 'OPEN', '#f59e0b'],
                  ['Priority', submitted.priority, null],
                ].map(([label, val, color]) => (
                  <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.35)', fontWeight:500 }}>{label}</span>
                    <span style={{ fontSize:'0.85rem', fontWeight:600, color: color || 'rgba(255,255,255,0.8)' }}>{val}</span>
                  </div>
                ))}
              </div>

              <Button variant="secondary" onClick={() => { setSubmitted(null); setStep(1); setForm({ department:'', subject:'', description:'', priority:'MEDIUM', guestName:'', guestEmail:'' }); }} fullWidth>
                Submit Another Complaint
              </Button>
            </GlassCard>
          </div>
        ) : (
          // ── FORM ──────────────────────────────────
          <>
            {/* Header */}
            <div className="anim-fade-up" style={{ marginBottom:40, textAlign:'center' }}>
              <div style={{
                display:'inline-flex', alignItems:'center', gap:8,
                background:'rgba(99,102,241,0.12)', border:'1px solid rgba(99,102,241,0.25)',
                borderRadius:20, padding:'5px 16px', marginBottom:20,
              }}>
                <span style={{ width:6, height:6, borderRadius:'50%', background:'#6366f1', boxShadow:'0 0 8px #6366f1', display:'inline-block' }} />
                <span style={{ fontSize:'0.75rem', fontWeight:700, color:'rgba(99,102,241,0.9)', letterSpacing:'0.08em' }}>SUPPORT PORTAL</span>
              </div>
              <h1 style={{ fontSize:'2.8rem', fontWeight:800, lineHeight:1.15, marginBottom:12,
                background:'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)',
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
              }}>
                How can we<br /><span style={{ fontStyle:'italic', fontFamily:'var(--serif)', fontWeight:400, background:'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>help you?</span>
              </h1>
              <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'1rem', maxWidth:480, margin:'0 auto' }}>
                Submit a complaint and our specialists will respond promptly.
              </p>
            </div>

            {/* Step indicator */}
            <div className="anim-fade-up d1" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12, marginBottom:32 }}>
              {[1,2].map(s => (
                <div key={s} style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{
                    width:30, height:30, borderRadius:'50%',
                    background: step >= s ? 'linear-gradient(135deg,#6366f1,#8b5cf6)' : 'rgba(255,255,255,0.06)',
                    border: step >= s ? 'none' : '1px solid rgba(255,255,255,0.12)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontSize:'0.78rem', fontWeight:700, color: step >= s ? '#fff' : 'rgba(255,255,255,0.3)',
                    transition:'all 0.3s',
                    boxShadow: step >= s ? '0 4px 12px rgba(99,102,241,0.4)' : 'none',
                  }}>{s}</div>
                  {s < 2 && <div style={{ width:40, height:2, background: step >= 2 ? 'linear-gradient(90deg,#6366f1,#8b5cf6)' : 'rgba(255,255,255,0.08)', borderRadius:1, transition:'all 0.3s' }} />}
                </div>
              ))}
            </div>

            <GlassCard glow className="anim-fade-up d2">
              {step === 1 ? (
                // ── STEP 1: Contact + Department ──
                <div>
                  <h3 style={{ fontSize:'1.05rem', fontWeight:700, marginBottom:6 }}>Contact Info & Department</h3>
                  <p style={{ fontSize:'0.83rem', color:'rgba(255,255,255,0.35)', marginBottom:24 }}>Optional: provide your details for follow-up</p>

                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
                    <FormField label="Your Name">
                      <input type="text" placeholder="John Doe" value={form.guestName} onChange={u('guestName')} />
                    </FormField>
                    <FormField label="Email Address">
                      <input type="email" placeholder="you@example.com" value={form.guestEmail} onChange={u('guestEmail')} />
                    </FormField>
                  </div>

                  <FormField label="Department *">
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginTop:4 }}>
                      {DEPARTMENTS.map(({ value, icon }) => {
                        const sel = form.department === value;
                        return (
                          <button key={value} type="button" onClick={() => setForm(p=>({...p, department:value}))} style={{
                            display:'flex', alignItems:'center', gap:10,
                            padding:'12px 14px', borderRadius:10, textAlign:'left',
                            background: sel ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
                            border: sel ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.07)',
                            color: sel ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.45)',
                            fontWeight: sel ? 600 : 400,
                            fontSize:'0.84rem', cursor:'pointer',
                            transition:'all 0.2s',
                            boxShadow: sel ? '0 0 20px rgba(99,102,241,0.12)' : 'none',
                          }}>
                            <span style={{ fontSize:'1.1rem' }}>{icon}</span>
                            <span>{value}</span>
                          </button>
                        );
                      })}
                    </div>
                  </FormField>

                  <Button variant="primary" fullWidth size="lg" style={{ marginTop:8 }}
                    disabled={!form.department}
                    onClick={() => setStep(2)}>
                    Continue →
                  </Button>
                </div>
              ) : (
                // ── STEP 2: Issue Details ──
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:20 }}>
                    <button onClick={() => setStep(1)} style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:8, width:30, height:30, cursor:'pointer', color:'rgba(255,255,255,0.5)', fontSize:'1rem' }}>←</button>
                    <div>
                      <h3 style={{ fontSize:'1.05rem', fontWeight:700 }}>Describe Your Issue</h3>
                      <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.3)' }}>{form.department}</p>
                    </div>
                  </div>

                  <FormField label="Subject *">
                    <input type="text" placeholder="Brief summary of your complaint…" value={form.subject} onChange={u('subject')} maxLength={120} required />
                  </FormField>

                  <FormField label="Description *">
                    <textarea rows={5} placeholder="Provide full details — the more specific, the faster we can help…" value={form.description} onChange={u('description')} required style={{ resize:'vertical' }} />
                  </FormField>

                  <FormField label="Priority">
                    <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginTop:4 }}>
                      {PRIORITIES.map(({ value, label, color, desc }) => {
                        const sel = form.priority === value;
                        return (
                          <button key={value} type="button" onClick={() => setForm(p=>({...p,priority:value}))} style={{
                            padding:'12px 8px', borderRadius:10, textAlign:'center',
                            background: sel ? `${color}18` : 'rgba(255,255,255,0.04)',
                            border: sel ? `1px solid ${color}55` : '1px solid rgba(255,255,255,0.07)',
                            cursor:'pointer', transition:'all 0.2s',
                          }}>
                            <div style={{ fontSize:'0.75rem', fontWeight:800, color: sel ? color : 'rgba(255,255,255,0.35)', letterSpacing:'0.04em', marginBottom:3 }}>{label}</div>
                            <div style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.25)', lineHeight:1.3 }}>{desc}</div>
                          </button>
                        );
                      })}
                    </div>
                  </FormField>

                  <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', margin:'20px 0 24px' }} />
                  <Button type="button" variant="primary" fullWidth loading={loading} size="lg" onClick={handleSubmit}>
                    Submit Complaint
                  </Button>
                </div>
              )}
            </GlassCard>
          </>
        )}
      </div>
    </div>
  );
}
