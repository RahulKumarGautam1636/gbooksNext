// @ts-nocheck
'use client';
import { useState, useEffect } from 'react';
import { Link } from '@/lib/router';
import {
  Search, Calendar, Activity, Building2, Shield,
  Zap, ArrowRight, ChevronRight, Heart, Star, Users, Clock
} from 'lucide-react';

const PATIENT_FEATURES = [
  { icon: Search,   label: 'Find Doctors'   },
  { icon: Calendar, label: 'Book Clinics'   },
  { icon: Activity, label: 'Book Lab Tests' },
];

const PROVIDERS = [
  {
    icon: Building2,
    label: 'I run a Clinic',
    desc: 'Get online bookings, manage appointments & grow your patient base',
    route: '/for-clinics',
    color: '#0891b2',
    glowBg: 'rgba(8,145,178,0.1)',
    glowBorder: 'rgba(8,145,178,0.35)',
  },
  // {
  //   icon: Shield,
  //   label: 'I manage a Hospital',
  //   desc: 'Streamline OPDs, multi-department scheduling & modernize patient care',
  //   route: '/for-hospitals',
  //   color: '#2563eb',
  //   glowBg: 'rgba(37,99,235,0.1)',
  //   glowBorder: 'rgba(37,99,235,0.35)',
  // },
  // {
  //   icon: Zap,
  //   label: 'I operate a Lab',
  //   desc: 'Scale test bookings, manage home collections & deliver digital reports',
  //   route: '/for-labs',
  //   color: '#0d9488',
  //   glowBg: 'rgba(13,148,136,0.1)',
  //   glowBorder: 'rgba(13,148,136,0.35)',
  // },
];

export default function HealthcareHome() {
  const [mounted, setMounted] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [patientHover, setPatientHover] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", minHeight: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        @keyframes gwSlideLeft  { from { opacity:0; transform:translateX(-32px); } to { opacity:1; transform:translateX(0); } }
        @keyframes gwSlideRight { from { opacity:0; transform:translateX(32px);  } to { opacity:1; transform:translateX(0); } }
        @keyframes gwFadeUp     { from { opacity:0; transform:translateY(20px);  } to { opacity:1; transform:translateY(0); } }
        @keyframes gwPulse      { 0%,100%{ opacity:1; } 50%{ opacity:0.5; } }
        @keyframes gwFloat      { 0%,100%{ transform:translateY(0) rotate(0deg); } 50%{ transform:translateY(-8px) rotate(2deg); } }

        .gw-slide-l  { animation: gwSlideLeft  0.72s cubic-bezier(0.22,1,0.36,1) both; }
        .gw-slide-r  { animation: gwSlideRight 0.72s cubic-bezier(0.22,1,0.36,1) both; }
        .gw-fade-u   { animation: gwFadeUp     0.55s ease both; }

        .gw-d1 { animation-delay: 0.06s; }
        .gw-d2 { animation-delay: 0.14s; }
        .gw-d3 { animation-delay: 0.22s; }
        .gw-d4 { animation-delay: 0.30s; }
        .gw-d5 { animation-delay: 0.38s; }
        .gw-d6 { animation-delay: 0.46s; }
        .gw-d7 { animation-delay: 0.54s; }

        .pat-pill {
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .pat-pill:hover {
          background: rgba(255,255,255,0.9) !important;
          transform: translateY(-1px);
        }

        .pat-cta-btn {
          transition: transform 0.22s, box-shadow 0.22s;
        }
        .pat-cta-btn:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 16px 40px rgba(8,145,178,0.5) !important;
        }

        .prov-card-link {
          transition: background 0.22s, border-color 0.22s, transform 0.22s;
          text-decoration: none !important;
        }
        .prov-card-link:hover {
          transform: translateX(5px);
        }

        .prov-icon-box {
          transition: background 0.22s, border-color 0.22s;
        }

        .prov-arrow-icon {
          transition: transform 0.22s;
        }
        .prov-card-link:hover .prov-arrow-icon {
          transform: translateX(4px);
        }

        .float-deco { animation: gwFloat 6s ease-in-out infinite; }
        .float-deco-2 { animation: gwFloat 8s ease-in-out infinite 1.5s; }

        .gw-divider {
          width: 1px;
          background: linear-gradient(to bottom, transparent 0%, rgba(148,163,184,0.25) 20%, rgba(148,163,184,0.25) 80%, transparent 100%);
          flex-shrink: 0;
        }

        @media (max-width: 1023px) {
          .gw-right-panel { border-top: 1px solid rgba(255,255,255,0.06); }
        }
      `}</style>

      <div className="flex flex-col lg:flex-row" style={{ flex: 1 }}>

        {/* ════════════════════════════════════════
            PATIENT SIDE — Left panel
        ════════════════════════════════════════ */}
        <div
          className={mounted ? 'gw-slide-l' : 'opacity-0'}
          onMouseEnter={() => setPatientHover(true)}
          onMouseLeave={() => setPatientHover(false)}
          style={{
            flex: '0 0 55%',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(48px, 7vw, 88px) clamp(32px, 6vw, 80px)',
            background: 'linear-gradient(148deg, #f0f9ff 0%, #e0f7fe 28%, #cff4fd 55%, #bae6fd 78%, #93c5fd 100%)',
            transition: 'background 0.4s',
          }}
        >
          {/* Decorative blobs */}
          <div style={{ position:'absolute', top:'-60px', right:'-40px', width:'360px', height:'360px', borderRadius:'50%', background:'radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 65%)', pointerEvents:'none' }} />
          <div style={{ position:'absolute', bottom:'-80px', left:'-50px', width:'300px', height:'300px', borderRadius:'50%', background:'radial-gradient(circle, rgba(56,189,248,0.16) 0%, transparent 65%)', pointerEvents:'none' }} />
          <div style={{ position:'absolute', top:'42%', left:'-30px', width:'200px', height:'200px', borderRadius:'50%', background:'radial-gradient(circle, rgba(99,179,237,0.1) 0%, transparent 70%)', pointerEvents:'none' }} />

          {/* Floating decorative medical crosses */}
          <svg className="float-deco" style={{ position:'absolute', top:'14%', right:'6%', opacity: patientHover ? 0.14 : 0.08, transition:'opacity 0.4s' }} width="72" height="72" viewBox="0 0 72 72">
            <rect x="28" y="0"  width="16" height="72" rx="8" fill="#0891b2"/>
            <rect x="0"  y="28" width="72" height="16" rx="8" fill="#0891b2"/>
          </svg>
          <svg className="float-deco-2" style={{ position:'absolute', bottom:'18%', right:'10%', opacity: patientHover ? 0.1 : 0.06, transition:'opacity 0.4s' }} width="44" height="44" viewBox="0 0 44 44">
            <rect x="17" y="0"  width="10" height="44" rx="5" fill="#2563eb"/>
            <rect x="0"  y="17" width="44" height="10" rx="5" fill="#2563eb"/>
          </svg>
          {/* Floating heart */}
          <div className="float-deco" style={{ position:'absolute', bottom:'30%', left:'6%', opacity: patientHover ? 0.18 : 0.1, transition:'opacity 0.4s' }}>
            <Heart size={36} color="#0891b2" fill="#0891b2" />
          </div>

          {/* Content */}
          <div style={{ position:'relative', maxWidth:'500px' }}>

            {/* Badge */}
            <div className={mounted ? 'gw-fade-u gw-d1' : 'opacity-0'}
              style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.65)', backdropFilter:'blur(10px)', border:'1px solid rgba(8,145,178,0.3)', borderRadius:'100px', padding:'7px 18px', marginBottom:'30px', boxShadow:'0 2px 12px rgba(8,145,178,0.1)' }}>
              <Heart size={13} color="#0891b2" fill="#0891b2" />
              <span style={{ fontSize:'13px', fontWeight:700, color:'#0c4a6e', letterSpacing:'0.02em' }}>For Patients & Families</span>
            </div>

            {/* Heading */}
            <h1 className={mounted ? 'gw-fade-u gw-d2' : 'opacity-0'}
              style={{ fontSize:'clamp(1.9rem, 3.2vw, 2.9rem)', fontWeight:800, color:'#0c4a6e', lineHeight:1.12, marginBottom:'18px' }}>
              Find the Right Doctor,<br />
              <span style={{ background:'linear-gradient(135deg, #0891b2 0%, #2563eb 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                Clinic or Lab Near You
              </span>
            </h1>

            {/* Description */}
            <p className={mounted ? 'gw-fade-u gw-d3' : 'opacity-0'}
              style={{ fontSize:'1.05rem', color:'#1e5f7a', lineHeight:1.72, marginBottom:'32px', maxWidth:'420px' }}>
              Book verified doctors, top-rated clinics, and trusted diagnostic labs — all in one place, in minutes.
            </p>

            {/* Feature pills */}
            <div className={`flex flex-wrap gap-3 ${mounted ? 'gw-fade-u gw-d4' : 'opacity-0'}`} style={{ marginBottom:'36px' }}>
              {PATIENT_FEATURES.map(f => (
                <div key={f.label} className="pat-pill" style={{ display:'flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.6)', backdropFilter:'blur(10px)', border:'1px solid rgba(8,145,178,0.22)', borderRadius:'100px', padding:'9px 20px', cursor:'default' }}>
                  <f.icon size={15} color="#0891b2" />
                  <span style={{ fontSize:'13.5px', fontWeight:600, color:'#0c4a6e' }}>{f.label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className={mounted ? 'gw-fade-u gw-d5' : 'opacity-0'}>
              <Link
                to="/home"
                className="pat-cta-btn"
                style={{
                  display:'inline-flex', alignItems:'center', gap:'10px',
                  background:'linear-gradient(135deg, #0891b2 0%, #2563eb 100%)',
                  color:'white', padding:'15px 34px', borderRadius:'14px',
                  fontWeight:700, fontSize:'1.05rem', textDecoration:'none',
                  boxShadow:'0 6px 26px rgba(8,145,178,0.38)',
                }}
              >
                Find Healthcare <ArrowRight size={20} />
              </Link>
            </div>

            {/* Trust row */}
            <div className={`flex items-center gap-4 flex-wrap ${mounted ? 'gw-fade-u gw-d6' : 'opacity-0'}`} style={{ marginTop:'30px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'3px' }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={13} color="#f59e0b" fill="#f59e0b" />)}
                <span style={{ fontSize:'13px', color:'#1e5f7a', fontWeight:600, marginLeft:'6px' }}>4.9/5</span>
              </div>
              <div style={{ width:'1px', height:'14px', background:'rgba(8,145,178,0.3)' }} />
              <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
                <Users size={13} color="#1e5f7a" />
                <span style={{ fontSize:'13px', color:'#1e5f7a', fontWeight:500 }}>Trusted by 50,000+ patients</span>
              </div>
            </div>

          </div>
        </div>

        {/* Vertical divider — desktop only */}
        <div className="gw-divider hidden lg:block" />

        {/* ════════════════════════════════════════
            PROVIDER SIDE — Right panel
        ════════════════════════════════════════ */}
        <div
          className={`gw-right-panel ${mounted ? 'gw-slide-r' : 'opacity-0'}`}
          style={{
            flex: '0 0 45%',
            background: '#0f172a',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(48px, 6vw, 80px) clamp(28px, 5vw, 68px)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background glows */}
          <div style={{ position:'absolute', top:'-80px', right:'-60px', width:'380px', height:'380px', borderRadius:'50%', background:'radial-gradient(circle, rgba(37,99,235,0.1) 0%, transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'absolute', bottom:'-80px', left:'-40px', width:'300px', height:'300px', borderRadius:'50%', background:'radial-gradient(circle, rgba(13,148,136,0.08) 0%, transparent 70%)', pointerEvents:'none' }} />

          {/* Subtle grid texture */}
          <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize:'28px 28px', pointerEvents:'none' }} />

          <div style={{ position:'relative', maxWidth:'430px' }}>

            {/* Badge */}
            <div className={mounted ? 'gw-fade-u gw-d1' : 'opacity-0'}
              style={{ display:'inline-flex', alignItems:'center', gap:'8px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'100px', padding:'7px 18px', marginBottom:'28px' }}>
              {/* <Activity size={13} color="#64748b" /> */}
              <Activity size={13} color="#327038" />
              <span style={{ fontSize:'13px', fontWeight:700, color:'#94a3b8', letterSpacing:'0.03em' }}>For Healthcare Providers</span>
            </div>

            {/* Heading */}
            <h2 className={mounted ? 'gw-fade-u gw-d2' : 'opacity-0'}
              style={{ fontSize:'clamp(1.6rem, 2.6vw, 2.3rem)', fontWeight:800, color:'#f1f5f9', lineHeight:1.18, marginBottom:'12px' }}>
              Grow Your Practice<br />
              <span style={{ background:'linear-gradient(135deg, #38bdf8, #818cf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>
                with Gbooks
              </span>
            </h2>

            {/* Sub */}
            <p className={mounted ? 'gw-fade-u gw-d3' : 'opacity-0'}
              style={{ fontSize:'0.95rem', color:'#64748b', lineHeight:1.65, marginBottom:'30px' }}>
              Select your provider type to discover how Gbooks can help you reach more patients and manage your operations digitally.
            </p>

            {/* Provider option cards */}
            <div className={`flex flex-col gap-3 ${mounted ? 'gw-fade-u gw-d4' : 'opacity-0'}`}>
              {PROVIDERS.map((p, i) => (
                <Link
                  key={p.route}
                  to={p.route}
                  className="prov-card-link"
                  style={{ display:'flex', alignItems:'center', gap:'16px', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', padding:'18px 20px' }}
                  onMouseEnter={e => {
                    setHoveredCard(i);
                    e.currentTarget.style.background = p.glowBg;
                    e.currentTarget.style.borderColor = p.glowBorder;
                  }}
                  onMouseLeave={e => {
                    setHoveredCard(null);
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                  }}
                >
                  {/* Icon */}
                  <div
                    className="prov-icon-box"
                    style={{
                      width:'50px', height:'50px', borderRadius:'13px', flexShrink:0,
                      background: hoveredCard === i ? `${p.color}25` : 'rgba(255,255,255,0.06)',
                      border: hoveredCard === i ? `1px solid ${p.color}50` : '1px solid rgba(255,255,255,0.1)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      transition:'background 0.22s, border-color 0.22s',
                    }}
                  >
                    <p.icon size={22} color={hoveredCard === i ? p.color : '#64748b'} style={{ transition:'color 0.22s' }} />
                  </div>

                  {/* Text */}
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:'15px', fontWeight:700, color: hoveredCard === i ? '#f8fafc' : '#e2e8f0', marginBottom:'4px', transition:'color 0.22s' }}>
                      {p.label}
                    </div>
                    <div style={{ fontSize:'12.5px', color:'#475569', lineHeight:1.45 }}>
                      {p.desc}
                    </div>
                  </div>

                  {/* Arrow */}
                  <ChevronRight
                    size={18}
                    className="prov-arrow-icon"
                    color={hoveredCard === i ? p.color : '#334155'}
                    style={{ flexShrink:0, transition:'color 0.22s' }}
                  />
                </Link>
              ))}
            </div>

            {/* Bottom trust / stats line */}
            <div className={`flex flex-wrap gap-5 ${mounted ? 'gw-fade-u gw-d7' : 'opacity-0'}`} style={{ marginTop:'28px', paddingTop:'24px', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
              {[
                { val:'120+', label:'Clinics', color:'#0891b2' },
                { val:'45+',  label:'Hospitals', color:'#2563eb' },
                { val:'280+', label:'Labs', color:'#0d9488' },
              ].map(s => (
                <div key={s.label} style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                  <span style={{ fontSize:'14px', fontWeight:800, color:s.color }}>{s.val}</span>
                  <span style={{ fontSize:'12px', color:'#475569', fontWeight:500 }}>{s.label}</span>
                </div>
              ))}
              <div style={{ display:'flex', alignItems:'center', gap:'5px', marginLeft:'auto' }}>
                <Clock size={12} color="#475569" />
                <span style={{ fontSize:'12px', color:'#475569' }}>Go live in 24h</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
