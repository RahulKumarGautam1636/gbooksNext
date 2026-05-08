// @ts-nocheck
'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from '@/lib/router';
import {
  Calendar, Users, Star, BarChart2, CheckCircle,
  ArrowRight, Bell, Activity, Search, MapPin,
  TrendingDown, EyeOff, FileText, Smartphone, Monitor, ChevronRight,
  Database
} from 'lucide-react';
import { MyModal } from '@/components/modals';

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function AnimatedNumber({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return <span ref={ref}>{count.toLocaleString('en-IN')}{suffix}</span>;
}

export default function ForClinic() {
  const [heroRef, heroInView] = useInView(0.1);
  const [painRef, painInView] = useInView(0.1);
  const [demoRef, demoInView] = useInView(0.1);
  const [flowRef, flowInView] = useInView(0.1);
  const [roiRef, roiInView] = useInView(0.1);
  const [trustRef, trustInView] = useInView(0.1);

  // Demo States
  const [clinicName, setClinicName] = useState('');
  const [area, setArea] = useState('');
  const [isDemoActive, setIsDemoActive] = useState(false);
  const [activeView, setActiveView] = useState('patient'); // 'patient' | 'clinic'

  const demoSectionRef = useRef(null);

  const handleGenerateDemo = (e) => {
    e.preventDefault();
    if (!clinicName) return;
    setIsDemoActive(true);
    setTimeout(() => {
      demoSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const [popupOpen, setPopupOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  let partnerId = searchParams.get("PID");
  let verticle = searchParams.get("verticle");

  useEffect(() => {
    setTimeout(() => {
      setPopupOpen(true);
    }, 5000);
  }, [])

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", overflowX: 'hidden', backgroundColor: '#ffffff' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeDown { from { opacity:0; transform:translateY(-22px);} to { opacity:1; transform:translateY(0);} }
        @keyframes fadeUp   { from { opacity:0; transform:translateY(22px); } to { opacity:1; transform:translateY(0);} }
        @keyframes scaleIn  { from { opacity:0; transform:scale(0.94);     } to { opacity:1; transform:scale(1);  } }
        @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
        @keyframes float    { 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-10px); } }
        @keyframes pulse-ring { 0% { transform: scale(0.8); opacity: 0.5; } 100% { transform: scale(1.3); opacity: 0; } }
        
        .ani-fd  { animation: fadeDown 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .ani-fu  { animation: fadeUp  0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .ani-si  { animation: scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .ani-fi  { animation: fadeIn  0.6s ease both; }
        .ani-fl  { animation: float   4s ease-in-out infinite; }
        
        .d1 { animation-delay: 0.1s; } .d2 { animation-delay: 0.2s; } 
        .d3 { animation-delay: 0.3s; } .d4 { animation-delay: 0.4s; }

        .glass-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .hover-lift { transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        .hover-lift:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(14, 165, 233, 0.12); }

        .gradient-text {
          background: linear-gradient(135deg, #0284c7, #2563eb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Mockup specific styles */
        .mac-dot { width: 12px; height: 12px; border-radius: 50%; display: inline-block; margin-right: 8px; }
        .iphone-notch { width: 120px; height: 28px; background: #0f172a; position: absolute; top: 0; left: 50%; transform: translateX(-50%); border-bottom-left-radius: 18px; border-bottom-right-radius: 18px; z-index: 20; }
        
        .pulse-btn-wrapper::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          border-radius: inherit; border: 2px solid #0ea5e9; animation: pulse-ring 2s infinite; z-index: -1;
        }

        /* Connecting line for flow */
        .flow-line::after {
          content: ''; position: absolute; top: 50%; left: 10%; right: 10%; height: 2px;
          background: linear-gradient(90deg, transparent, #bae6fd, transparent);
          z-index: 0; transform: translateY(-50%);
        }
      `}</style>

      {/* ── SECTION 1: HERO & HOOK ───────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-[95vh] flex items-center pt-24 pb-20 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-sky-50/50 to-white z-0"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-sky-200/20 blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-200/20 blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

            {/* Left: Copy */}
            <div className="text-center lg:text-left min-w-[50vw]">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100/50 border border-sky-200 mb-8 ${heroInView ? 'ani-fd' : 'opacity-0'}`}>
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                <span className="text-sm font-bold text-sky-800 tracking-wide">For Clinics & Hospitals</span>
              </div>

              <h1 className={`text-[2.6rem] md:text-5xl lg:text-4xl font-extrabold leading-[1.15] text-slate-900 mb-6 ${heroInView ? 'ani-fd d1' : 'opacity-0'}`}>
                Patients are searching for clinics in your area right now.
              </h1>

              <h2 className={`text-xl md:text-3xl font-bold text-slate-500 mb-6 ${heroInView ? 'ani-fd d2' : 'opacity-0'}`}>
                Are they finding you... <span className="text-red-500 relative">or your competitor?<svg className="absolute w-full h-3 -bottom-1 left-0 text-rose-200" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" /></svg></span>
              </h2>

              <p className={`text-lg md:text-xl text-slate-600 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 ${heroInView ? 'ani-fu d3' : 'opacity-0'}`}>
                If your clinic is not visible online, you are losing patients daily. We don’t ask you to imagine the solution. We show you exactly how it works.
              </p>
            </div>

            {/* Right: Demo Generator Form */}
            <div className={`w-full max-w-[440px] mx-auto lg:mx-0 ${heroInView ? 'ani-si d2' : 'opacity-0'}`}>
              <div className="glass-card rounded-3xl p-8 shadow-[0_30px_60px_rgba(14,165,233,0.15)] relative">
                <div className="absolute -top-4 -right-4 bg-amber-400 text-amber-900 text-xs font-bold px-4 py-2 rounded-full shadow-lg transform rotate-6">
                  🔥 Instant Setup
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-2">See Your Future Clinic</h3>
                  <p className="text-slate-500 font-medium">Enter details to generate a live preview.</p>
                </div>

                <form onSubmit={handleGenerateDemo} className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">Clinic Name</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-sky-500 text-slate-400">
                        <Activity size={20} />
                      </div>
                      <input
                        type="text" required value={clinicName} onChange={(e) => setClinicName(e.target.value)}
                        placeholder="e.g. Sunrise Health Clinic"
                        className="w-full pl-12 pr-4 py-4 bg-white/60 border-2 border-slate-100 rounded-2xl focus:bg-white focus:ring-0 focus:border-sky-500 transition-all outline-none font-semibold text-slate-800 placeholder-slate-400 shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">Location Area</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-sky-500 text-slate-400">
                        <MapPin size={20} />
                      </div>
                      <input
                        type="text" required value={area} onChange={(e) => setArea(e.target.value)}
                        placeholder="e.g. Salt Lake, Kolkata"
                        className="w-full pl-12 pr-4 py-4 bg-white/60 border-2 border-slate-100 rounded-2xl focus:bg-white focus:ring-0 focus:border-sky-500 transition-all outline-none font-semibold text-slate-800 placeholder-slate-400 shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="pt-2 relative pulse-btn-wrapper rounded-2xl">
                    <button type="submit" className="relative w-full flex justify-center items-center gap-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-[0_10px_30px_rgba(14,165,233,0.4)] hover:shadow-[0_15px_40px_rgba(14,165,233,0.5)] transform hover:-translate-y-1">
                      See Your Clinic Profile Demo <ArrowRight size={20} />
                    </button>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 2: PAIN AMPLIFICATION ──────────────────────────────────────── */}
      {/* <section ref={painRef} className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 ${painInView ? 'ani-fd' : 'opacity-0'}`}>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Why <span className=" text-red-500 font-bold">Your</span> Clinic Stop Growing
            </h2>
            <p className="text-xl text-blue-500 font-bold max-w-2xl mx-auto">
              If your clinic is not visible online, you are losing patients daily.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: EyeOff, title: 'No Online Visibility', desc: 'Patients search Google, but find your competitors instead.', color: '#ef4444', bg: 'bg-rose-50', text: 'text-rose-500' },
              { icon: TrendingDown, title: 'Unpredictable Flow', desc: 'Waiting for walk-ins rather than having a booked schedule.', color: '#f97316', bg: 'bg-orange-50', text: 'text-orange-500' },
              { icon: Users, title: 'Referral Dependent', desc: 'Relying entirely on word-of-mouth restricts your scaling.', color: '#eab308', bg: 'bg-amber-50', text: 'text-amber-500' },
              { icon: FileText, title: 'Manual Management', desc: 'Paper records and phone bookings cause chaos and errors.', color: '#0ea5e9', bg: 'bg-sky-50', text: 'text-sky-500' },
            ].map((item, i) => (
              <div key={i} className={`hover-lift p-8 rounded-[2rem] border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] ${painInView ? `ani-fu d${i+1}` : 'opacity-0'}`}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.bg} ${item.text}`}>
                  <item.icon size={32} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section
        ref={painRef}
        className="py-24 relative overflow-hidden"
        style={{
          // Replace this URL with your actual image path (e.g., '/images/clinic-bg.jpg')
          backgroundImage: "url('img/healthcare/bankruptcy-concept-illustration_114360-1601.avif')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed' // Optional: Gives a nice parallax scrolling effect
        }}
      >
        {/* Overlay: Ensures text and cards stay readable over the image */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] z-0"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`text-center mb-16 ${painInView ? 'ani-fd' : 'opacity-0'}`}>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Why <span className="text-red-500 font-bold">Your</span> Clinic Stop Growing
            </h2>
            <p className="text-xl text-blue-500 font-bold max-w-2xl mx-auto">
              If your clinic is not visible online, you are losing patients daily.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: EyeOff, title: 'No Online Visibility', desc: 'Patients search Google, but find your competitors instead.', color: '#ef4444', bg: 'bg-rose-50', text: 'text-rose-500' },
              { icon: TrendingDown, title: 'Unpredictable Flow', desc: 'Waiting for walk-ins rather than having a booked schedule.', color: '#f97316', bg: 'bg-orange-50', text: 'text-orange-500' },
              { icon: Users, title: 'Referral Dependent', desc: 'Relying entirely on word-of-mouth restricts your scaling.', color: '#eab308', bg: 'bg-amber-50', text: 'text-amber-500' },
              { icon: FileText, title: 'Manual Management', desc: 'Paper records and phone bookings cause chaos and errors.', color: '#0ea5e9', bg: 'bg-sky-50', text: 'text-sky-500' },
            ].map((item, i) => (
              <div
                key={i}
                className={`hover-lift p-8 rounded-[2rem] border border-slate-100 bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] ${painInView ? `ani-fu d${i + 1}` : 'opacity-0'}`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.bg} ${item.text}`}>
                  <item.icon size={32} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3 & 5: THE INSTANT DEMO (GAME CHANGER) ──────────── */}
      <div ref={demoSectionRef}>
        {isDemoActive && (
          <section ref={demoRef} className="py-28 bg-slate-50 border-y border-slate-200 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-300 to-transparent"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16 ani-fd">
                <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-800 border border-emerald-200 px-5 py-2 rounded-full text-sm font-extrabold mb-6 shadow-sm">
                  <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span></span>
                  Your Demo is Ready
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                  This is how <span className="gradient-text">{clinicName}</span> will look
                </h2>
                <p className="text-slate-500 text-xl font-medium">Toggle between what your patients see and what you manage.</p>
              </div>

              {/* Sleek View Toggles */}
              <div className="flex justify-center mb-16 ani-fi d1">
                <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 inline-flex">
                  <button onClick={() => setActiveView('patient')} className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${activeView === 'patient' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}>
                    <Smartphone size={22} /> How patients see you
                  </button>
                  <button onClick={() => setActiveView('clinic')} className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${activeView === 'clinic' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}>
                    <Monitor size={22} /> How you manage
                  </button>
                </div>
              </div>

              {/* Patient View Mockup (iPhone Style) */}
              {activeView === 'patient' && (
                <div className="ani-fu mx-auto w-[340px] h-[720px] bg-slate-50 rounded-[3.5rem] border-[14px] border-slate-900 shadow-[0_30px_60px_rgba(0,0,0,0.3)] relative overflow-hidden flex flex-col">
                  <div className="iphone-notch"></div>

                  {/* Mock App Header */}
                  <div className="bg-sky-600 px-6 pt-14 pb-8 text-white relative shadow-md z-10 shrink-0">
                    <h3 className="text-2xl font-extrabold truncate text-center mb-1">{clinicName}</h3>
                    <div className="flex items-center justify-center text-sky-100 text-sm font-medium">
                      <MapPin size={14} className="mr-1" /> {area || 'Location'}
                    </div>
                  </div>

                  {/* Mock App Body */}
                  <div className="flex-1 p-5 overflow-y-auto no-scrollbar pb-10">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-5 flex justify-between items-center">
                      <div>
                        <div className="flex text-amber-400 mb-1.5 gap-0.5">
                          <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
                        </div>
                        <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Ratings ⭐</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-emerald-500 font-bold uppercase tracking-wider bg-emerald-50 px-2 py-1 rounded-md">New Listing</div>
                      </div>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-4 mt-8">Doctor list (sample)</h4>
                    {[1, 2].map(doc => (
                      <div key={doc} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-3 flex items-center gap-4">
                        <div className="w-14 h-14 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center font-extrabold text-lg">Dr</div>
                        <div className="flex-1">
                          <div className="font-bold text-slate-900">Sample Doctor Name</div>
                          <div className="text-sm text-slate-500 font-medium">Specialist</div>
                        </div>
                      </div>
                    ))}

                    <div className="mt-8 pt-4 border-t border-slate-200">
                      <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg shadow-[0_10px_20px_rgba(16,185,129,0.3)] flex justify-center items-center gap-2 transition-transform active:scale-95">
                        <Calendar size={20} /> Book Appointment
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Clinic / ERP View Mockup (Mac OS Browser Style) */}
              {activeView === 'clinic' && (
                <div className="ani-fu max-w-5xl mx-auto bg-slate-50 rounded-2xl shadow-[0_40px_80px_rgba(0,0,0,0.15)] border border-slate-300 overflow-hidden flex flex-col h-[650px]">
                  {/* Browser Chrome */}
                  <div className="bg-slate-200/80 backdrop-blur px-4 py-3 flex items-center border-b border-slate-300 shrink-0">
                    <div className="flex">
                      <span className="mac-dot dot-red"></span><span className="mac-dot dot-yellow"></span><span className="mac-dot dot-green"></span>
                    </div>
                    <div className="mx-auto bg-white/60 text-slate-600 text-xs font-bold px-6 py-1.5 rounded-md shadow-sm border border-slate-200">
                      {clinicName} - Dashboard
                    </div>
                    <div className="w-[52px]"></div> {/* spacer for centering */}
                  </div>

                  {/* ERP Content */}
                  <div className="flex-1 p-8 md:p-12 overflow-y-auto">
                    <div className="text-center mb-10">
                      <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-bold tracking-wide mb-3 uppercase">ERP Control</span>
                      <p className="font-extrabold text-slate-800 text-2xl md:text-3xl">Not just patients — you also manage everything</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-10">
                      {[
                        { label: 'Appointments', val: '12', color: 'text-sky-600', bg: 'bg-sky-50' },
                        { label: 'Patients', val: '28', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                        { label: 'Billing', val: '₹4,500', color: 'text-indigo-600', bg: 'bg-indigo-50' }
                      ].map((stat, i) => (
                        <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover-lift flex flex-col justify-center items-center">
                          <div className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-3">{stat.label}</div>
                          <div className={`text-5xl font-black ${stat.color}`}>{stat.val}</div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                      <h4 className="font-bold text-slate-800 text-lg mb-6 border-b border-slate-100 pb-4">Recent Activity</h4>
                      <div className="space-y-4">
                        <div className="h-4 bg-slate-100 rounded-full w-3/4"></div>
                        <div className="h-4 bg-slate-100 rounded-full w-1/2"></div>
                        <div className="h-4 bg-slate-100 rounded-full w-5/6"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* ── SECTION 4: PATIENT FLOW VISUAL ─────────────────────────────────────── */}
      <section ref={flowRef} className="py-28 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">How It Works</h2>
          </div>

          <div className="flow-line relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 z-10">
            {[
              { icon: Search, title: 'Patient searches', desc: 'Locals search for doctors online.', delay: 'd1' },
              { icon: Activity, title: 'Your clinic appears', desc: 'They find your professional profile.', delay: 'd2' },
              { icon: Calendar, title: 'Patient books', desc: 'Instant 24/7 online scheduling.', delay: 'd3' },
              { icon: Database, title: 'Get pataient data', desc: 'You get pataient list daily.', delay: 'd4' }
            ].map((step, i) => (
              <div key={i} className={`flex-1 relative group w-full md:w-auto ${flowInView ? `ani-fu ${step.delay}` : 'opacity-0'}`}>
                <div className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-slate-100 text-center relative z-20 hover-lift transition-all">
                  <div className="w-20 h-20 mx-auto bg-sky-50 border-4 border-white shadow-md rounded-2xl flex items-center justify-center mb-6 text-sky-500 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
                    <step.icon size={32} strokeWidth={2.5} />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-xl mb-2">{step.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                </div>
                {/* Mobile connecting arrows */}
                {i < 3 && <div className="md:hidden flex justify-center py-4 text-sky-200"><ArrowRight size={24} className="rotate-90" /></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: ROI IMPACT ─────────────────────────────────────────────── */}
      <section ref={roiRef} className="py-32 bg-emerald-50 relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-200/40 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-200/40 rounded-full blur-[100px]"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className={`bg-white p-12 md:p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(16,185,129,0.15)] border border-emerald-100 ${roiInView ? 'ani-si' : 'opacity-0'}`}>
            <h2 className="text-xl md:text-2xl font-extrabold text-emerald-500 mb-6 uppercase tracking-widest">The Real Impact</h2>
            <span className="text-red-500 font-bold">
              The return of investment
            </span>
            <div className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
              Just <span className="text-emerald-600 bg-emerald-50 px-2 rounded-lg">3 to 4 extra patients/day</span> <br className="hidden md:block" />
              = <span className="text-emerald-600">₹<AnimatedNumber target={50000} />+</span> monthly
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: TRUST ──────────────────────────────────────────────────── */}
      <section ref={trustRef} className="py-28 bg-white border-b border-slate-100">
        <div className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${trustInView ? 'ani-fd' : 'opacity-0'}`}>
          <h3 className="text-3xl font-extrabold text-slate-900 mb-16 tracking-tight">500+ clinics using</h3>

          <div className="flex flex-col md:flex-row gap-8 justify-center">
            {/* Testimonial */}
            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200 flex-1 text-left relative hover-lift">
              <div className="absolute top-6 right-8 text-slate-200 opacity-50">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              </div>
              <div className="flex text-amber-400 mb-6 gap-1 relative z-10"><Star size={22} fill="currentColor" /><Star size={22} fill="currentColor" /><Star size={22} fill="currentColor" /><Star size={22} fill="currentColor" /><Star size={22} fill="currentColor" /></div>
              <h4 className="font-bold text-slate-400 uppercase tracking-widest text-sm mb-4">Doctor testimonials</h4>
              <p className="text-slate-800 text-xl font-medium italic leading-relaxed relative z-10 mb-8">
                "We don’t ask clinics to register blindly. Once I saw the demo of how my clinic would look, the decision was instant. Our appointment volume increased drastically."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-xl">Dr</div>
                <div>
                  <div className="font-extrabold text-slate-900 text-lg">Dr. Ananya Roy</div>
                  <div className="text-slate-500 font-medium">City Care Polyclinic</div>
                </div>
              </div>
            </div>

            {/* Logos area */}
            <div className="bg-slate-50 p-10 rounded-3xl border border-slate-200 md:w-1/3 flex flex-col justify-center items-center">
              <h4 className="font-bold text-slate-400 uppercase tracking-widest text-sm mb-8">Clinic logos</h4>
              <div className="flex flex-wrap justify-center gap-6 opacity-30">
                <div className="w-20 h-20 bg-slate-300 rounded-2xl"></div>
                <div className="w-20 h-20 bg-slate-300 rounded-2xl"></div>
                <div className="w-20 h-20 bg-slate-300 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 8: CTA & POWER POSITIONING LINE ───────────────────────────── */}
      <section className="py-28 bg-slate-900 text-center relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-sky-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <h2 className="text-2xl md:text-4xl font-semibold text-white mb-16 leading-tight max-w-3xl mx-auto">
            We don’t ask you to imagine. We show you exactly how your clinic will look and how patients will come.
          </h2>

          <div className="bg-slate-800/50 p-8 md:p-12 rounded-[2.5rem] border border-slate-700 backdrop-blur max-w-2xl mx-auto">
            <h3 className="text-3xl font-extrabold text-white mb-4">Ready to turn searches into patients?</h3>
            <p className="text-slate-400 text-lg mb-10">
              Takes exactly 2 minutes. Enter your number, verify OTP, and your profile is live.
            </p>

            <Link
              to="/auth" // Route to low-friction signup
              className="group w-full flex justify-center items-center gap-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white px-8 py-5 rounded-2xl font-bold text-xl transition-all shadow-[0_0_40px_rgba(14,165,233,0.3)] hover:shadow-[0_0_60px_rgba(14,165,233,0.5)] transform hover:-translate-y-1"
            >
              Activate My Clinic Profile <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="mt-6 text-sm text-slate-500 font-bold uppercase tracking-wider">
              Free to start • Instantly live • Auto-created profile
            </p>
          </div>

        </div>
      </section>
      <Link
        to="/auth"
        className="fixed bottom-6 right-6 z-50 group flex justify-center items-center gap-1 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white px-4 py-4 rounded-2xl font-bold text-lg transition-all shadow-[0_0_40px_rgba(14,165,233,0.3)] hover:shadow-[0_0_60px_rgba(14,165,233,0.5)] transform hover:-translate-y-1"
      >
        Activate My Clinic <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </Link>
      <MyModal handleClose={setPopupOpen} isActive={popupOpen} name='local-modal' classes='lg:py-10' containerClass={'w-full max-w-[42rem]'} child={<ActivateClinicPopup partnerId={partnerId} verticle={verticle} />} />
    </div>
  );
}


const ActivateClinicPopup = ({ partnerId, verticle }: any) => {
  return (
    <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-200 backdrop-blur mx-auto text-center">
      <div>
        <img src="/img/healthcare/mike.webp" className='max-h-[10rem] mb-4 mx-auto' alt="Anouncement" />
      </div>
      <h3 className="text-3xl font-extrabold text-slate-700 mb-4">Ready to turn searches into patients?</h3>
      <p className="text-slate-500 text-lg mb-6">
        Takes exactly 2 minutes. Enter your number, verify OTP, and your profile is live.
      </p>

      <Link
        to={`/clinic/login/?PID=${partnerId}&verticle=${verticle}&type=reg`} // Route to low-friction signup
        className="group w-full flex justify-center items-center gap-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white px-8 py-5 rounded-2xl font-bold text-xl transition-all shadow-[0_0_40px_rgba(14,165,233,0.3)] hover:shadow-[0_0_60px_rgba(14,165,233,0.5)] transform hover:-translate-y-1"
      >
        Activate My Clinic Profile <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </Link>
      <p className="mt-6 text-sm text-slate-500 font-bold uppercase tracking-wider">
        Free to start • Instantly live • Auto-created profile
      </p>
    </div>
  )
}