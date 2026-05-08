'use client';
// import React from 'react';
// import { Search, MapPin } from 'lucide-react';

// export default function Hero() {
//   return (
//     <div className="relative bg-white pt-16 pb-32 overflow-hidden">
//       {/* Background decoration */}
//       <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="text-center max-w-3xl mx-auto">
//           <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
//             Complete healthcare, <br/>
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
//               simplified for you.
//             </span>
//           </h1>
//           <p className="text-lg text-slate-600 mb-10">
//             Book appointments, consult top doctors online, and order medicines seamlessly. Your health journey starts here.
//           </p>
//         </div>

//         {/* Floating Search Bar */}
//         <div className="max-w-4xl mx-auto bg-white rounded-2xl md:rounded-full shadow-xl shadow-slate-200/50 border border-slate-100 p-2 md:p-3 flex flex-col md:flex-row gap-3">

//           {/* Location Input */}
//           <div className="flex-1 flex items-center px-4 bg-slate-50 rounded-full md:rounded-l-full md:rounded-r-none border border-transparent hover:border-slate-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
//             <MapPin className="w-5 h-5 text-slate-400 mr-3" />
//             <input 
//               type="text" 
//               placeholder="Kolkata" 
//               className="w-full bg-transparent py-3 outline-none text-slate-700 placeholder-slate-400"
//             />
//           </div>

//           {/* Divider (Desktop) */}
//           <div className="hidden md:block w-px bg-slate-200 my-2"></div>

//           {/* Main Search Input */}
//           <div className="flex-[2] flex items-center px-4 bg-slate-50 rounded-full md:rounded-r-full md:rounded-l-none border border-transparent hover:border-slate-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
//             <Search className="w-5 h-5 text-slate-400 mr-3" />
//             <input 
//               type="text" 
//               placeholder="Search doctors, clinics, hospitals..." 
//               className="w-full bg-transparent py-3 outline-none text-slate-700 placeholder-slate-400"
//             />
//           </div>

//           {/* Search Button */}
//           <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2">
//             Search
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }



// import { useState, useEffect } from "react";

// // ─── Inline Icons ────────────────────────────────────────────────────────────
// const Icons = {
//   Search: ({ size = 20, color = "currentColor" }) => (
//     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
//       <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
//     </svg>
//   ),
//   MapPin: ({ size = 20, color = "currentColor" }) => (
//     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
//     </svg>
//   ),
//   Stethoscope: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <path d="M4.8 2.5A2 2 0 0 0 3 4.5v3a5 5 0 0 0 5 5 1 1 0 0 1 1 1v2a4 4 0 0 0 8 0v-1a1 1 0 0 1 1-1 2 2 0 1 0 0-4" />
//       <path d="M8 2.5a2 2 0 0 1 2 2v3" />
//     </svg>
//   ),
//   Calendar: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
//       <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
//     </svg>
//   ),
//   Pill: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <path d="m10.5 1.5 3 3-8 8-3-3a4.24 4.24 0 0 1 0-6 4.24 4.24 0 0 1 6 0z" />
//       <path d="m13.5 10.5 3 3a4.24 4.24 0 0 1 0 6 4.24 4.24 0 0 1-6 0l-3-3" />
//       <line x1="12" y1="8" x2="16" y2="12" />
//     </svg>
//   ),
//   Video: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <rect x="2" y="5" width="14" height="14" rx="2" />
//       <path d="m22 7-6 4 6 4V7z" />
//     </svg>
//   ),
//   Shield: () => (
//     <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//     </svg>
//   ),
//   Check: () => (
//     <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//       <polyline points="20 6 9 17 4 12" />
//     </svg>
//   ),
//   Heart: () => (
//     <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//     </svg>
//   ),
//   Clock: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
//     </svg>
//   ),
//   Users: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
//       <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
//     </svg>
//   ),
//   ArrowRight: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//       <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
//     </svg>
//   ),
// };

// // ─── Animated Counter ────────────────────────────────────────────────────────
// function AnimatedNumber({ target, suffix = "" }) {
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     let frame;
//     const duration = 1800;
//     const start = performance.now();
//     function tick(now) {
//       const progress = Math.min((now - start) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       setVal(Math.floor(eased * target));
//       if (progress < 1) frame = requestAnimationFrame(tick);
//     }
//     frame = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(frame);
//   }, [target]);
//   return <>{val.toLocaleString()}{suffix}</>;
// }

// // ─── Quick Action Card ───────────────────────────────────────────────────────
// function QuickAction({ icon, title, subtitle, delay }) {
//   return (
//     <div
//       className="group bg-white rounded-2xl border border-slate-200/80 p-5 cursor-pointer
//                  transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
//                  hover:shadow-cyan-100/40 hover:border-cyan-200"
//       style={{ animation: `fadeSlideUp 0.6s ease-out ${delay}s both` }}
//     >
//       <div className="w-12 h-12 rounded-xl flex items-center justify-center text-cyan-600
//                       mb-4 transition-all duration-300 group-hover:scale-110"
//            style={{ background: "linear-gradient(135deg,#ecfeff,#dbeafe)" }}>
//         {icon}
//       </div>
//       <p className="font-bold text-[15px] text-slate-900 mb-1">{title}</p>
//       <p className="text-xs text-slate-500 leading-relaxed">{subtitle}</p>
//       <div className="flex items-center gap-1.5 mt-3 text-cyan-600 text-xs font-semibold
//                       opacity-0 translate-x-[-4px] group-hover:opacity-100
//                       group-hover:translate-x-0 transition-all duration-300">
//         <span>Get started</span>
//         <Icons.ArrowRight />
//       </div>
//     </div>
//   );
// }

// // ─── Trust Badge ─────────────────────────────────────────────────────────────
// function TrustBadge({ icon, label }) {
//   return (
//     <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
//       <div className="w-5 h-5 rounded-full flex items-center justify-center text-emerald-600
//                       bg-emerald-50">
//         {icon}
//       </div>
//       <span>{label}</span>
//     </div>
//   );
// }

// // ══════════════════════════════════════════════════════════════════════════════
// // HERO COMPONENT
// // ══════════════════════════════════════════════════════════════════════════════
// export default function Hero() {
//   const [searchFocused, setSearchFocused] = useState(false);

//   return (
//     <>
//       {/* Keyframes */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

//         .hero-root {
//           font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
//         }

//         @keyframes fadeSlideUp {
//           from { opacity: 0; transform: translateY(24px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeSlideDown {
//           from { opacity: 0; transform: translateY(-16px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to   { opacity: 1; }
//         }
//         @keyframes scaleIn {
//           from { opacity: 0; transform: scale(0.92); }
//           to   { opacity: 1; transform: scale(1); }
//         }
//         @keyframes pulse-ring {
//           0%   { transform: scale(1);   opacity: 0.5; }
//           100% { transform: scale(1.8); opacity: 0; }
//         }
//         @keyframes float {
//           0%, 100% { transform: translateY(0); }
//           50%      { transform: translateY(-8px); }
//         }

//         .anim-heading  { animation: fadeSlideDown 0.7s ease-out 0.1s both; }
//         .anim-subtitle { animation: fadeSlideUp   0.6s ease-out 0.3s both; }
//         .anim-search   { animation: scaleIn       0.5s ease-out 0.5s both; }
//         .anim-trust    { animation: fadeIn         0.5s ease-out 0.8s both; }
//         .anim-stats    { animation: fadeSlideUp    0.6s ease-out 1.0s both; }
//       `}</style>

//       <div className="hero-root relative overflow-hidden"
//            style={{ background: "linear-gradient(165deg, #ffffff 0%, #f0f9ff 35%, #ecfeff 55%, #f0fdf4 100%)" }}>

//         {/* ── Background Decorations ──────────────────────────────────────── */}
//         <div className="absolute inset-0 pointer-events-none overflow-hidden">
//           {/* Large soft gradient orbs */}
//           <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30"
//                style={{ background: "radial-gradient(circle, #a5f3fc 0%, transparent 70%)" }} />
//           <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full opacity-20"
//                style={{ background: "radial-gradient(circle, #bfdbfe 0%, transparent 70%)" }} />
//           <div className="absolute -bottom-20 right-1/4 w-[400px] h-[400px] rounded-full opacity-15"
//                style={{ background: "radial-gradient(circle, #a7f3d0 0%, transparent 70%)" }} />

//           {/* Subtle grid pattern */}
//           <div className="absolute inset-0 opacity-[0.03]"
//                style={{
//                  backgroundImage: "linear-gradient(#0891b2 1px, transparent 1px), linear-gradient(90deg, #0891b2 1px, transparent 1px)",
//                  backgroundSize: "60px 60px",
//                }} />

//           {/* Floating medical cross — decorative */}
//           <div className="absolute top-28 right-[15%] opacity-[0.06]"
//                style={{ animation: "float 6s ease-in-out infinite" }}>
//             <svg width="48" height="48" viewBox="0 0 48 48" fill="#0891b2">
//               <rect x="18" y="4" width="12" height="40" rx="3" />
//               <rect x="4" y="18" width="40" height="12" rx="3" />
//             </svg>
//           </div>
//           <div className="absolute bottom-40 left-[10%] opacity-[0.04]"
//                style={{ animation: "float 8s ease-in-out 2s infinite" }}>
//             <svg width="36" height="36" viewBox="0 0 48 48" fill="#0891b2">
//               <rect x="18" y="4" width="12" height="40" rx="3" />
//               <rect x="4" y="18" width="40" height="12" rx="3" />
//             </svg>
//           </div>
//         </div>

//         {/* ── Main Content ────────────────────────────────────────────────── */}
//         <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-8">

//           {/* ── Heading ───────────────────────────────────────────────────── */}
//           <div className="text-center max-w-3xl mx-auto">
//             {/* Pill badge */}
//             <div className="anim-heading inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200/60
//                             rounded-full px-4 py-1.5 mb-6">
//               <span className="relative flex h-2.5 w-2.5">
//                 <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"
//                       style={{ animation: "pulse-ring 2s infinite" }} />
//                 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" />
//               </span>
//               <span className="text-xs font-semibold text-cyan-700">Gbooks Healthcare Centre</span>
//             </div>

//             <h1 className="anim-heading text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold
//                            text-slate-900 tracking-tight leading-[1.15] mb-5">
//               Your health, our
//               <br />
//               <span className="text-transparent bg-clip-text"
//                     style={{ backgroundImage: "linear-gradient(to right, #0891b2, #2563eb)" }}>
//                 foremost priority.
//               </span>
//             </h1>

//             <p className="anim-subtitle text-base md:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto mb-10">
//               Book appointments with top specialists, consult online, and manage your
//               health journey — all from one trusted platform.
//             </p>
//           </div>

//           {/* ── Search Bar ────────────────────────────────────────────────── */}
//           <div className="anim-search max-w-3xl mx-auto mb-5">
//             <div
//               className="bg-white rounded-2xl md:rounded-full p-2 md:p-2.5
//                          flex flex-col md:flex-row gap-2 transition-all duration-300"
//               style={{
//                 boxShadow: searchFocused
//                   ? "0 8px 40px rgba(8,145,178,0.15), 0 0 0 2px rgba(6,182,212,0.2)"
//                   : "0 4px 24px rgba(15,23,42,0.06), 0 0 0 1px rgba(226,232,240,0.8)",
//               }}
//             >
//               {/* Location */}
//               <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
//                               md:rounded-full flex-shrink-0 border border-transparent
//                               hover:border-slate-200 transition-all group">
//                 <div className="text-cyan-500">
//                   <Icons.MapPin size={18} />
//                 </div>
//                 <input
//                   type="text"
//                   defaultValue="Kolkata"
//                   className="bg-transparent outline-none text-sm font-medium text-slate-700
//                              w-24 placeholder:text-slate-400"
//                   onFocus={() => setSearchFocused(true)}
//                   onBlur={() => setSearchFocused(false)}
//                 />
//               </div>

//               {/* Divider */}
//               <div className="hidden md:flex items-center">
//                 <div className="w-px h-7 bg-slate-200" />
//               </div>

//               {/* Search input */}
//               <div className="flex-1 flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
//                               md:rounded-full border border-transparent hover:border-slate-200
//                               focus-within:border-cyan-300 focus-within:bg-white transition-all">
//                 <div className="text-slate-400">
//                   <Icons.Search size={18} />
//                 </div>
//                 <input
//                   type="text"
//                   placeholder="Search doctors, specialities, clinics..."
//                   className="bg-transparent outline-none text-sm text-slate-700
//                              placeholder:text-slate-400 w-full"
//                   onFocus={() => setSearchFocused(true)}
//                   onBlur={() => setSearchFocused(false)}
//                 />
//               </div>

//               {/* Search button */}
//               <button
//                 className="px-7 py-3 rounded-xl md:rounded-full text-white text-sm font-bold
//                            tracking-wide transition-all duration-200 active:scale-[0.97]
//                            hover:shadow-lg hover:shadow-cyan-200/40 flex-shrink-0
//                            flex items-center justify-center gap-2"
//                 style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}
//               >
//                 <Icons.Search size={16} color="#fff" />
//                 <span>Search</span>
//               </button>
//             </div>
//           </div>

//           {/* ── Trust badges ──────────────────────────────────────────────── */}
//           <div className="anim-trust flex flex-wrap items-center justify-center gap-5 mb-16">
//             <TrustBadge icon={<Icons.Check />} label="Verified Doctors" />
//             <TrustBadge icon={<Icons.Shield />} label="Secure & Private" />
//             <TrustBadge icon={<Icons.Clock />}  label="24/7 Support" />
//             <TrustBadge icon={<Icons.Users />}  label="50,000+ Patients" />
//           </div>

//           {/* ── Quick Actions Grid ────────────────────────────────────────── */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
//             <QuickAction
//               icon={<Icons.Stethoscope />}
//               title="Find Doctors"
//               subtitle="Browse specialists and book in-person visits instantly."
//               delay={0.7}
//             />
//             <QuickAction
//               icon={<Icons.Video />}
//               title="Video Consult"
//               subtitle="Talk to a doctor online from the comfort of your home."
//               delay={0.85}
//             />
//             <QuickAction
//               icon={<Icons.Calendar />}
//               title="Book Tests"
//               subtitle="Schedule lab tests and health check-ups with ease."
//               delay={1.0}
//             />
//             <QuickAction
//               icon={<Icons.Pill />}
//               title="Order Medicines"
//               subtitle="Get prescribed medicines delivered to your doorstep."
//               delay={1.15}
//             />
//           </div>

//           {/* ── Stats Bar ─────────────────────────────────────────────────── */}
//           <div className="anim-stats max-w-3xl mx-auto">
//             <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/60
//                             shadow-sm shadow-slate-100/50 px-6 py-5">
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
//                 {[
//                   { value: 120,   suffix: "+", label: "Expert Doctors",     color: "#0891b2" },
//                   { value: 50000, suffix: "+", label: "Happy Patients",     color: "#2563eb" },
//                   { value: 15,    suffix: "+", label: "Specialities",       color: "#059669" },
//                   { value: 98,    suffix: "%", label: "Patient Satisfaction",color: "#d97706" },
//                 ].map((s, i) => (
//                   <div key={i} className="text-center">
//                     <p className="text-2xl md:text-3xl font-extrabold mb-1"
//                        style={{ color: s.color }}>
//                       <AnimatedNumber target={s.value} suffix={s.suffix} />
//                     </p>
//                     <p className="text-xs text-slate-500 font-medium">{s.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Bottom wave separator ───────────────────────────────────────── */}
//         <div className="relative h-16 mt-4">
//           <svg viewBox="0 0 1440 64" fill="none" className="absolute bottom-0 w-full"
//                preserveAspectRatio="none" style={{ height: "64px" }}>
//             <path d="M0 32C240 64 480 0 720 32C960 64 1200 0 1440 32V64H0V32Z"
//                   fill="#f0f4f8" />
//           </svg>
//         </div>
//       </div>
//     </>
//   );
// }



// import { useState, useEffect } from "react";

// // ─── Inline Icons ────────────────────────────────────────────────────────────
// const Icons = {
//   Search: ({ size = 20, color = "currentColor" }) => (
//     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
//       <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
//     </svg>
//   ),
//   MapPin: ({ size = 20, color = "currentColor" }) => (
//     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
//     </svg>
//   ),
//   Stethoscope: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <path d="M4.8 2.5A2 2 0 0 0 3 4.5v3a5 5 0 0 0 5 5 1 1 0 0 1 1 1v2a4 4 0 0 0 8 0v-1a1 1 0 0 1 1-1 2 2 0 1 0 0-4" />
//       <path d="M8 2.5a2 2 0 0 1 2 2v3" />
//     </svg>
//   ),
//   Calendar: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
//       <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
//     </svg>
//   ),
//   Pill: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <path d="m10.5 1.5 3 3-8 8-3-3a4.24 4.24 0 0 1 0-6 4.24 4.24 0 0 1 6 0z" />
//       <path d="m13.5 10.5 3 3a4.24 4.24 0 0 1 0 6 4.24 4.24 0 0 1-6 0l-3-3" />
//       <line x1="12" y1="8" x2="16" y2="12" />
//     </svg>
//   ),
//   Video: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <rect x="2" y="5" width="14" height="14" rx="2" />
//       <path d="m22 7-6 4 6 4V7z" />
//     </svg>
//   ),
//   Shield: () => (
//     <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//     </svg>
//   ),
//   Check: () => (
//     <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//       <polyline points="20 6 9 17 4 12" />
//     </svg>
//   ),
//   Heart: () => (
//     <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//     </svg>
//   ),
//   Clock: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
//     </svg>
//   ),
//   Users: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
//       <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
//     </svg>
//   ),
//   ArrowRight: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//       <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
//     </svg>
//   ),
// };

// // ─── Animated Counter ────────────────────────────────────────────────────────
// function AnimatedNumber({ target, suffix = "" }) {
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     let frame;
//     const duration = 1800;
//     const start = performance.now();
//     function tick(now) {
//       const progress = Math.min((now - start) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       setVal(Math.floor(eased * target));
//       if (progress < 1) frame = requestAnimationFrame(tick);
//     }
//     frame = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(frame);
//   }, [target]);
//   return <>{val.toLocaleString()}{suffix}</>;
// }

// // ─── Arrow Circle Icon ───────────────────────────────────────────────────────
// function ArrowCircle() {
//   return (
//     <div className="w-9 h-9 rounded-full border-2 border-slate-700 flex items-center justify-center
//                     flex-shrink-0 group-hover:bg-slate-800 group-hover:border-slate-800
//                     transition-all duration-300">
//       <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
//            className="group-hover:text-white transition-colors duration-300">
//         <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
//       </svg>
//     </div>
//   );
// }

// // ─── Trust Badge ─────────────────────────────────────────────────────────────
// function TrustBadge({ icon, label }) {
//   return (
//     <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
//       <div className="w-5 h-5 rounded-full flex items-center justify-center text-emerald-600
//                       bg-emerald-50">
//         {icon}
//       </div>
//       <span>{label}</span>
//     </div>
//   );
// }

// // ══════════════════════════════════════════════════════════════════════════════
// // HERO COMPONENT
// // ══════════════════════════════════════════════════════════════════════════════
// export default function Hero() {
//   const [searchFocused, setSearchFocused] = useState(false);

//   return (
//     <>
//       {/* Keyframes */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

//         .hero-root {
//           font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
//         }

//         @keyframes fadeSlideUp {
//           from { opacity: 0; transform: translateY(24px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeSlideDown {
//           from { opacity: 0; transform: translateY(-16px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to   { opacity: 1; }
//         }
//         @keyframes scaleIn {
//           from { opacity: 0; transform: scale(0.92); }
//           to   { opacity: 1; transform: scale(1); }
//         }
//         @keyframes pulse-ring {
//           0%   { transform: scale(1);   opacity: 0.5; }
//           100% { transform: scale(1.8); opacity: 0; }
//         }
//         @keyframes float {
//           0%, 100% { transform: translateY(0); }
//           50%      { transform: translateY(-8px); }
//         }

//         .anim-heading  { animation: fadeSlideDown 0.7s ease-out 0.1s both; }
//         .anim-subtitle { animation: fadeSlideUp   0.6s ease-out 0.3s both; }
//         .anim-search   { animation: scaleIn       0.5s ease-out 0.5s both; }
//         .anim-trust    { animation: fadeIn         0.5s ease-out 0.8s both; }
//         .anim-stats    { animation: fadeSlideUp    0.6s ease-out 1.0s both; }
//       `}</style>

//       <div className="hero-root relative overflow-hidden"
//            style={{ background: "linear-gradient(165deg, #ffffff 0%, #f0f9ff 35%, #ecfeff 55%, #f0fdf4 100%)" }}>

//         {/* ── Background Decorations ──────────────────────────────────────── */}
//         <div className="absolute inset-0 pointer-events-none overflow-hidden">
//           {/* Large soft gradient orbs */}
//           <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30"
//                style={{ background: "radial-gradient(circle, #a5f3fc 0%, transparent 70%)" }} />
//           <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full opacity-20"
//                style={{ background: "radial-gradient(circle, #bfdbfe 0%, transparent 70%)" }} />
//           <div className="absolute -bottom-20 right-1/4 w-[400px] h-[400px] rounded-full opacity-15"
//                style={{ background: "radial-gradient(circle, #a7f3d0 0%, transparent 70%)" }} />

//           {/* Subtle grid pattern */}
//           <div className="absolute inset-0 opacity-[0.03]"
//                style={{
//                  backgroundImage: "linear-gradient(#0891b2 1px, transparent 1px), linear-gradient(90deg, #0891b2 1px, transparent 1px)",
//                  backgroundSize: "60px 60px",
//                }} />

//           {/* Floating medical cross — decorative */}
//           <div className="absolute top-28 right-[15%] opacity-[0.06]"
//                style={{ animation: "float 6s ease-in-out infinite" }}>
//             <svg width="48" height="48" viewBox="0 0 48 48" fill="#0891b2">
//               <rect x="18" y="4" width="12" height="40" rx="3" />
//               <rect x="4" y="18" width="40" height="12" rx="3" />
//             </svg>
//           </div>
//           <div className="absolute bottom-40 left-[10%] opacity-[0.04]"
//                style={{ animation: "float 8s ease-in-out 2s infinite" }}>
//             <svg width="36" height="36" viewBox="0 0 48 48" fill="#0891b2">
//               <rect x="18" y="4" width="12" height="40" rx="3" />
//               <rect x="4" y="18" width="40" height="12" rx="3" />
//             </svg>
//           </div>
//         </div>

//         {/* ── Main Content ────────────────────────────────────────────────── */}
//         <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-8">

//           {/* ── Heading ───────────────────────────────────────────────────── */}
//           <div className="text-center max-w-3xl mx-auto">
//             {/* Pill badge */}
//             <div className="anim-heading inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200/60
//                             rounded-full px-4 py-1.5 mb-6">
//               <span className="relative flex h-2.5 w-2.5">
//                 <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"
//                       style={{ animation: "pulse-ring 2s infinite" }} />
//                 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" />
//               </span>
//               <span className="text-xs font-semibold text-cyan-700">Gbooks Healthcare Centre</span>
//             </div>

//             <h1 className="anim-heading text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold
//                            text-slate-900 tracking-tight leading-[1.15] mb-5">
//               Your health, our
//               <br />
//               <span className="text-transparent bg-clip-text"
//                     style={{ backgroundImage: "linear-gradient(to right, #0891b2, #2563eb)" }}>
//                 foremost priority.
//               </span>
//             </h1>

//             <p className="anim-subtitle text-base md:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto mb-10">
//               Book appointments with top specialists, consult online, and manage your
//               health journey — all from one trusted platform.
//             </p>
//           </div>

//           {/* ── Search Bar ────────────────────────────────────────────────── */}
//           <div className="anim-search max-w-3xl mx-auto mb-5">
//             <div
//               className="bg-white rounded-2xl md:rounded-full p-2 md:p-2.5
//                          flex flex-col md:flex-row gap-2 transition-all duration-300"
//               style={{
//                 boxShadow: searchFocused
//                   ? "0 8px 40px rgba(8,145,178,0.15), 0 0 0 2px rgba(6,182,212,0.2)"
//                   : "0 4px 24px rgba(15,23,42,0.06), 0 0 0 1px rgba(226,232,240,0.8)",
//               }}
//             >
//               {/* Location */}
//               <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
//                               md:rounded-full flex-shrink-0 border border-transparent
//                               hover:border-slate-200 transition-all group">
//                 <div className="text-cyan-500">
//                   <Icons.MapPin size={18} />
//                 </div>
//                 <input
//                   type="text"
//                   defaultValue="Kolkata"
//                   className="bg-transparent outline-none text-sm font-medium text-slate-700
//                              w-24 placeholder:text-slate-400"
//                   onFocus={() => setSearchFocused(true)}
//                   onBlur={() => setSearchFocused(false)}
//                 />
//               </div>

//               {/* Divider */}
//               <div className="hidden md:flex items-center">
//                 <div className="w-px h-7 bg-slate-200" />
//               </div>

//               {/* Search input */}
//               <div className="flex-1 flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
//                               md:rounded-full border border-transparent hover:border-slate-200
//                               focus-within:border-cyan-300 focus-within:bg-white transition-all">
//                 <div className="text-slate-400">
//                   <Icons.Search size={18} />
//                 </div>
//                 <input
//                   type="text"
//                   placeholder="Search doctors, specialities, clinics..."
//                   className="bg-transparent outline-none text-sm text-slate-700
//                              placeholder:text-slate-400 w-full"
//                   onFocus={() => setSearchFocused(true)}
//                   onBlur={() => setSearchFocused(false)}
//                 />
//               </div>

//               {/* Search button */}
//               <button
//                 className="px-7 py-3 rounded-xl md:rounded-full text-white text-sm font-bold
//                            tracking-wide transition-all duration-200 active:scale-[0.97]
//                            hover:shadow-lg hover:shadow-cyan-200/40 flex-shrink-0
//                            flex items-center justify-center gap-2"
//                 style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}
//               >
//                 <Icons.Search size={16} color="#fff" />
//                 <span>Search</span>
//               </button>
//             </div>
//           </div>

//           {/* ── Trust badges ──────────────────────────────────────────────── */}
//           <div className="anim-trust flex flex-wrap items-center justify-center gap-5 mb-16">
//             <TrustBadge icon={<Icons.Check />} label="Verified Doctors" />
//             <TrustBadge icon={<Icons.Shield />} label="Secure & Private" />
//             <TrustBadge icon={<Icons.Clock />}  label="24/7 Support" />
//             <TrustBadge icon={<Icons.Users />}  label="50,000+ Patients" />
//           </div>

//           {/* ── Quick Actions — Pill Buttons Bar ─────────────────────────── */}
//           <div className="max-w-4xl mx-auto mb-14"
//                style={{ animation: "fadeSlideUp 0.6s ease-out 0.7s both" }}>
//             <div className="rounded-2xl p-3 flex flex-col sm:flex-row gap-2 sm:gap-3"
//                  style={{
//                    background: "linear-gradient(135deg, rgba(14,42,59,0.92) 0%, rgba(8,145,178,0.88) 100%)",
//                    backdropFilter: "blur(12px)",
//                    boxShadow: "0 8px 32px rgba(8,145,178,0.2)",
//                  }}>
//               {[
//                 { label: "Book Appointment", link: "/doctors" },
//                 { label: "Find Hospital",    link: "/hospitals" },
//                 { label: "Book Health Check", link: "/health-check" },
//                 { label: "Get Expert Opinion", link: "/expert-opinion" },
//               ].map((item, i) => (
//                 <a
//                   key={i}
//                   href={item.link}
//                   className="group flex-1 flex items-center justify-between gap-3
//                              bg-white/95 hover:bg-white rounded-xl px-5 py-3.5
//                              transition-all duration-300 hover:shadow-lg hover:shadow-cyan-900/10
//                              hover:-translate-y-0.5 cursor-pointer"
//                 >
//                   <span className="text-sm font-bold text-slate-800 tracking-tight whitespace-nowrap">
//                     {item.label}
//                   </span>
//                   <ArrowCircle />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* ── Stats Bar ─────────────────────────────────────────────────── */}
//           <div className="anim-stats max-w-3xl mx-auto">
//             <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/60
//                             shadow-sm shadow-slate-100/50 px-6 py-5">
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
//                 {[
//                   { value: 120,   suffix: "+", label: "Expert Doctors",     color: "#0891b2" },
//                   { value: 50000, suffix: "+", label: "Happy Patients",     color: "#2563eb" },
//                   { value: 15,    suffix: "+", label: "Specialities",       color: "#059669" },
//                   { value: 98,    suffix: "%", label: "Patient Satisfaction",color: "#d97706" },
//                 ].map((s, i) => (
//                   <div key={i} className="text-center">
//                     <p className="text-2xl md:text-3xl font-extrabold mb-1"
//                        style={{ color: s.color }}>
//                       <AnimatedNumber target={s.value} suffix={s.suffix} />
//                     </p>
//                     <p className="text-xs text-slate-500 font-medium">{s.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Bottom wave separator ───────────────────────────────────────── */}
//         <div className="relative h-16 mt-4">
//           <svg viewBox="0 0 1440 64" fill="none" className="absolute bottom-0 w-full"
//                preserveAspectRatio="none" style={{ height: "64px" }}>
//             <path d="M0 32C240 64 480 0 720 32C960 64 1200 0 1440 32V64H0V32Z"
//                   fill="#f0f4f8" />
//           </svg>
//         </div>
//       </div>
//     </>
//   );
// }



// import { useState, useEffect } from "react";

// // ─── Inline Icons ────────────────────────────────────────────────────────────
// const Icons = {
//   Search: ({ size = 20, color = "currentColor" }) => (
//     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
//       <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
//     </svg>
//   ),
//   MapPin: ({ size = 20, color = "currentColor" }) => (
//     <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
//     </svg>
//   ),
//   Stethoscope: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <path d="M4.8 2.5A2 2 0 0 0 3 4.5v3a5 5 0 0 0 5 5 1 1 0 0 1 1 1v2a4 4 0 0 0 8 0v-1a1 1 0 0 1 1-1 2 2 0 1 0 0-4" />
//       <path d="M8 2.5a2 2 0 0 1 2 2v3" />
//     </svg>
//   ),
//   Calendar: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
//       <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
//     </svg>
//   ),
//   Pill: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <path d="m10.5 1.5 3 3-8 8-3-3a4.24 4.24 0 0 1 0-6 4.24 4.24 0 0 1 6 0z" />
//       <path d="m13.5 10.5 3 3a4.24 4.24 0 0 1 0 6 4.24 4.24 0 0 1-6 0l-3-3" />
//       <line x1="12" y1="8" x2="16" y2="12" />
//     </svg>
//   ),
//   Video: () => (
//     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
//       <rect x="2" y="5" width="14" height="14" rx="2" />
//       <path d="m22 7-6 4 6 4V7z" />
//     </svg>
//   ),
//   Shield: () => (
//     <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//     </svg>
//   ),
//   Check: () => (
//     <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//       <polyline points="20 6 9 17 4 12" />
//     </svg>
//   ),
//   Heart: () => (
//     <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//     </svg>
//   ),
//   Clock: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
//     </svg>
//   ),
//   Users: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//       <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
//       <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
//     </svg>
//   ),
//   ArrowRight: () => (
//     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//       <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
//     </svg>
//   ),
// };

// // ─── Animated Counter ────────────────────────────────────────────────────────
// function AnimatedNumber({ target, suffix = "" }) {
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     let frame;
//     const duration = 1800;
//     const start = performance.now();
//     function tick(now) {
//       const progress = Math.min((now - start) / duration, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       setVal(Math.floor(eased * target));
//       if (progress < 1) frame = requestAnimationFrame(tick);
//     }
//     frame = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(frame);
//   }, [target]);
//   return <>{val.toLocaleString()}{suffix}</>;
// }

// // ─── Arrow Circle Icon ───────────────────────────────────────────────────────
// function ArrowCircle() {
//   return (
//     <div className="w-9 h-9 rounded-full border-2 border-slate-700 flex items-center justify-center
//                     flex-shrink-0 group-hover:bg-slate-800 group-hover:border-slate-800
//                     transition-all duration-300">
//       <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
//         className="group-hover:text-white transition-colors duration-300">
//         <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
//       </svg>
//     </div>
//   );
// }

// // ─── Trust Badge ─────────────────────────────────────────────────────────────
// function TrustBadge({ icon, label }) {
//   return (
//     <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
//       <div className="w-5 h-5 rounded-full flex items-center justify-center text-emerald-600
//                       bg-emerald-50">
//         {icon}
//       </div>
//       <span>{label}</span>
//     </div>
//   );
// }

// // ══════════════════════════════════════════════════════════════════════════════
// // HERO COMPONENT
// // ══════════════════════════════════════════════════════════════════════════════
// export default function Hero() {
//   const [searchFocused, setSearchFocused] = useState(false);

//   return (
//     <>
//       {/* Keyframes */}
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

//         .hero-root {
//           font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
//         }

//         @keyframes fadeSlideUp {
//           from { opacity: 0; transform: translateY(24px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeSlideDown {
//           from { opacity: 0; transform: translateY(-16px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to   { opacity: 1; }
//         }
//         @keyframes scaleIn {
//           from { opacity: 0; transform: scale(0.92); }
//           to   { opacity: 1; transform: scale(1); }
//         }
//         @keyframes pulse-ring {
//           0%   { transform: scale(1);   opacity: 0.5; }
//           100% { transform: scale(1.8); opacity: 0; }
//         }
//         @keyframes float {
//           0%, 100% { transform: translateY(0); }
//           50%      { transform: translateY(-8px); }
//         }

//         .anim-heading  { animation: fadeSlideDown 0.7s ease-out 0.1s both; }
//         .anim-subtitle { animation: fadeSlideUp   0.6s ease-out 0.3s both; }
//         .anim-search   { animation: scaleIn       0.5s ease-out 0.5s both; }
//         .anim-trust    { animation: fadeIn         0.5s ease-out 0.8s both; }
//         .anim-stats    { animation: fadeSlideUp    0.6s ease-out 1.0s both; }
//       `}</style>

//       <div className="hero-root relative overflow-hidden"
//         style={{ background: "linear-gradient(165deg, #ffffff 0%, #f0f9ff 35%, #ecfeff 55%, #f0fdf4 100%)" }}>

//         {/* ── Background Decorations ──────────────────────────────────────── */}
//         <div className="absolute inset-0 pointer-events-none overflow-hidden">
//           {/* Large soft gradient orbs */}
//           <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30"
//             style={{ background: "radial-gradient(circle, #a5f3fc 0%, transparent 70%)" }} />
//           <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full opacity-20"
//             style={{ background: "radial-gradient(circle, #bfdbfe 0%, transparent 70%)" }} />
//           <div className="absolute -bottom-20 right-1/4 w-[400px] h-[400px] rounded-full opacity-15"
//             style={{ background: "radial-gradient(circle, #a7f3d0 0%, transparent 70%)" }} />

//           {/* Subtle grid pattern */}
//           <div className="absolute inset-0 opacity-[0.03]"
//             style={{
//               backgroundImage: "linear-gradient(#0891b2 1px, transparent 1px), linear-gradient(90deg, #0891b2 1px, transparent 1px)",
//               backgroundSize: "60px 60px",
//             }} />

//           {/* Floating medical cross — decorative */}
//           <div className="absolute top-28 right-[15%] opacity-[0.06]"
//             style={{ animation: "float 6s ease-in-out infinite" }}>
//             <svg width="48" height="48" viewBox="0 0 48 48" fill="#0891b2">
//               <rect x="18" y="4" width="12" height="40" rx="3" />
//               <rect x="4" y="18" width="40" height="12" rx="3" />
//             </svg>
//           </div>
//           <div className="absolute bottom-40 left-[10%] opacity-[0.04]"
//             style={{ animation: "float 8s ease-in-out 2s infinite" }}>
//             <svg width="36" height="36" viewBox="0 0 48 48" fill="#0891b2">
//               <rect x="18" y="4" width="12" height="40" rx="3" />
//               <rect x="4" y="18" width="40" height="12" rx="3" />
//             </svg>
//           </div>
//         </div>

//         {/* ── Main Content ────────────────────────────────────────────────── */}
//         <div className="relative z-10 max-w-6xl mx-auto px-6 pt-5 pb-8">

//           {/* ── Heading ───────────────────────────────────────────────────── */}
//           <div className="text-center max-w-3xl mx-auto">
//             {/* Pill badge */}
//             <div className="anim-heading inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200/60
//                             rounded-full px-4 py-1.5 mb-6">
//               <span className="relative flex h-2.5 w-2.5">
//                 <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"
//                   style={{ animation: "pulse-ring 2s infinite" }} />
//                 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" />
//               </span>
//               <span className="text-xs font-semibold text-cyan-700">Gbooks Healthcare Centre</span>
//             </div>

//             <h1 className="anim-heading text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold
//                            text-slate-900 tracking-tight leading-[1.15] mb-5">
//               Your health, our
//               <br />
//               <span className="text-transparent bg-clip-text"
//                 style={{ backgroundImage: "linear-gradient(to right, #0891b2, #2563eb)" }}>
//                 foremost priority.
//               </span>
//             </h1>

//             <p className="anim-subtitle text-base md:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto mb-10">
//               Book appointments with top specialists, consult online, and manage your
//               health journey — all from one trusted platform.
//             </p>
//           </div>

//           {/* ── Search Bar ────────────────────────────────────────────────── */}
//           <div className="anim-search max-w-3xl mx-auto mb-5">
//             <div
//               className="bg-white rounded-2xl md:rounded-full p-2 md:p-2.5
//                          flex flex-col md:flex-row gap-2 transition-all duration-300"
//               style={{
//                 boxShadow: searchFocused
//                   ? "0 8px 40px rgba(8,145,178,0.15), 0 0 0 2px rgba(6,182,212,0.2)"
//                   : "0 4px 24px rgba(15,23,42,0.06), 0 0 0 1px rgba(226,232,240,0.8)",
//               }}
//             >
//               {/* Location */}
//               <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
//                               md:rounded-full flex-shrink-0 border border-transparent
//                               hover:border-slate-200 transition-all group">
//                 <div className="text-cyan-500">
//                   <Icons.MapPin size={18} />
//                 </div>
//                 <input
//                   type="text"
//                   defaultValue="Kolkata"
//                   className="bg-transparent outline-none text-sm font-medium text-slate-700
//                              w-24 placeholder:text-slate-400"
//                   onFocus={() => setSearchFocused(true)}
//                   onBlur={() => setSearchFocused(false)}
//                 />
//               </div>

//               {/* Divider */}
//               <div className="hidden md:flex items-center">
//                 <div className="w-px h-7 bg-slate-200" />
//               </div>

//               {/* Search input */}
//               <div className="flex-1 flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
//                               md:rounded-full border border-transparent hover:border-slate-200
//                               focus-within:border-cyan-300 focus-within:bg-white transition-all">
//                 <div className="text-slate-400">
//                   <Icons.Search size={18} />
//                 </div>
//                 <input
//                   type="text"
//                   placeholder="Search doctors, specialities, clinics..."
//                   className="bg-transparent outline-none text-sm text-slate-700
//                              placeholder:text-slate-400 w-full"
//                   onFocus={() => setSearchFocused(true)}
//                   onBlur={() => setSearchFocused(false)}
//                 />
//               </div>

//               {/* Search button */}
//               <button
//                 className="px-7 py-3 rounded-xl md:rounded-full text-white text-sm font-bold
//                            tracking-wide transition-all duration-200 active:scale-[0.97]
//                            hover:shadow-lg hover:shadow-cyan-200/40 flex-shrink-0
//                            flex items-center justify-center gap-2"
//                 style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}
//               >
//                 <Icons.Search size={16} color="#fff" />
//                 <span>Search</span>
//               </button>
//             </div>
//           </div>

//           {/* ── Trust badges ──────────────────────────────────────────────── */}
//           <div className="anim-trust flex flex-wrap items-center justify-center gap-5 mb-16">
//             <TrustBadge icon={<Icons.Check />} label="Verified Doctors" />
//             <TrustBadge icon={<Icons.Shield />} label="Secure & Private" />
//             <TrustBadge icon={<Icons.Clock />} label="24/7 Support" />
//             <TrustBadge icon={<Icons.Users />} label="50,000+ Patients" />
//           </div>

//           {/* ── Quick Actions — Pill Buttons Bar ─────────────────────────── */}
//           <div className="max-w-2xl mx-auto mb-14"
//             style={{ animation: "fadeSlideUp 0.6s ease-out 0.7s both" }}>
//             <div className="rounded-full p-2 flex flex-col sm:flex-row gap-2 sm:gap-2.5"
//               style={{
//                 background: "linear-gradient(135deg, rgba(14,42,59,0.92) 0%, rgba(8,145,178,0.88) 100%)",
//                 backdropFilter: "blur(12px)",
//                 boxShadow: "0 8px 32px rgba(8,145,178,0.2)",
//               }}>
//               {[
//                 { label: "Find Clinic", link: "/clinics" },
//                 { label: "Find Doctors", link: "/doctors" },
//                 { label: "Book Lab Test", link: "/labtest" },
//               ].map((item, i) => (
//                 <a
//                   key={i}
//                   href={item.link}
//                   className="group flex-1 flex items-center justify-between gap-3
//                              bg-white/95 hover:bg-white rounded-full px-5 py-3
//                              transition-all duration-300 hover:shadow-lg hover:shadow-cyan-900/10
//                              hover:-translate-y-0.5 cursor-pointer"
//                 >
//                   <span className="text-sm font-bold text-slate-800 tracking-tight whitespace-nowrap">
//                     {item.label}
//                   </span>
//                   <ArrowCircle />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* ── Stats Bar ─────────────────────────────────────────────────── */}
//           <div className="anim-stats max-w-3xl mx-auto">
//             <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/60
//                             shadow-sm shadow-slate-100/50 px-6 py-5">
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
//                 {[
//                   { value: 120, suffix: "+", label: "Expert Doctors", color: "#0891b2" },
//                   { value: 50000, suffix: "+", label: "Happy Patients", color: "#2563eb" },
//                   { value: 15, suffix: "+", label: "Specialities", color: "#059669" },
//                   { value: 98, suffix: "%", label: "Patient Satisfaction", color: "#d97706" },
//                 ].map((s, i) => (
//                   <div key={i} className="text-center">
//                     <p className="text-2xl md:text-3xl font-extrabold mb-1"
//                       style={{ color: s.color }}>
//                       <AnimatedNumber target={s.value} suffix={s.suffix} />
//                     </p>
//                     <p className="text-xs text-slate-500 font-medium">{s.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ── Bottom wave separator ───────────────────────────────────────── */}
//         <div className="relative h-16 mt-4">
//           <svg viewBox="0 0 1440 64" fill="none" className="absolute bottom-0 w-full"
//             preserveAspectRatio="none" style={{ height: "64px" }}>
//             <path d="M0 32C240 64 480 0 720 32C960 64 1200 0 1440 32V64H0V32Z"
//               fill="#f0f4f8" />
//           </svg>
//         </div>
//       </div>
//     </>
//   );
// }

import { useState, useEffect } from "react";
import { Link } from "@/lib/router";

// ─── Inline Icons ────────────────────────────────────────────────────────────
const Icons = {
  Search: ({ size = 20, color = "currentColor" }) => (
    <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
  ),
  MapPin: ({ size = 20, color = "currentColor" }) => (
    <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Stethoscope: () => (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M4.8 2.5A2 2 0 0 0 3 4.5v3a5 5 0 0 0 5 5 1 1 0 0 1 1 1v2a4 4 0 0 0 8 0v-1a1 1 0 0 1 1-1 2 2 0 1 0 0-4" />
      <path d="M8 2.5a2 2 0 0 1 2 2v3" />
    </svg>
  ),
  Calendar: () => (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  Pill: () => (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="m10.5 1.5 3 3-8 8-3-3a4.24 4.24 0 0 1 0-6 4.24 4.24 0 0 1 6 0z" />
      <path d="m13.5 10.5 3 3a4.24 4.24 0 0 1 0 6 4.24 4.24 0 0 1-6 0l-3-3" />
      <line x1="12" y1="8" x2="16" y2="12" />
    </svg>
  ),
  Video: () => (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="2" y="5" width="14" height="14" rx="2" />
      <path d="m22 7-6 4 6 4V7z" />
    </svg>
  ),
  Shield: () => (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Heart: () => (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Clock: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Users: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  ),
};

// ─── Animated Counter ────────────────────────────────────────────────────────
function AnimatedNumber({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let frame;
    const duration = 1800;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return <>{val.toLocaleString()}{suffix}</>;
}

// ─── Arrow Circle Icon ───────────────────────────────────────────────────────
function ArrowCircle() {
  return (
    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 border-slate-700 flex items-center justify-center
                    flex-shrink-0 group-hover:bg-slate-800 group-hover:border-slate-800
                    transition-all duration-300">
      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
        className="group-hover:text-white transition-colors duration-300 sm:w-4 sm:h-4">
        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
      </svg>
    </div>
  );
}

// ─── Trust Badge ─────────────────────────────────────────────────────────────
function TrustBadge({ icon, label }) {
  return (
    <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
      <div className="w-5 h-5 rounded-full flex items-center justify-center text-emerald-600
                      bg-emerald-50">
        {icon}
      </div>
      <span>{label}</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// HERO COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
export default function Hero() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <>
      {/* Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .hero-root {
          font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.92); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(1.8); opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }

        .anim-heading  { animation: fadeSlideDown 0.7s ease-out 0.1s both; }
        .anim-subtitle { animation: fadeSlideUp   0.6s ease-out 0.3s both; }
        .anim-search   { animation: scaleIn       0.5s ease-out 0.5s both; }
        .anim-trust    { animation: fadeIn         0.5s ease-out 0.8s both; }
        .anim-stats    { animation: fadeSlideUp    0.6s ease-out 1.0s both; }
      `}</style>

      <div className="hero-root relative overflow-hidden"
        style={{ background: "linear-gradient(165deg, #ffffff 0%, #f0f9ff 35%, #ecfeff 55%, #f0fdf4 100%)" }}>

        {/* ── Background Decorations ──────────────────────────────────────── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Large soft gradient orbs */}
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-30"
            style={{ background: "radial-gradient(circle, #a5f3fc 0%, transparent 70%)" }} />
          <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #bfdbfe 0%, transparent 70%)" }} />
          <div className="absolute -bottom-20 right-1/4 w-[400px] h-[400px] rounded-full opacity-15"
            style={{ background: "radial-gradient(circle, #a7f3d0 0%, transparent 70%)" }} />

          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage: "linear-gradient(#0891b2 1px, transparent 1px), linear-gradient(90deg, #0891b2 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }} />

          {/* Floating medical cross — decorative */}
          <div className="absolute top-28 right-[15%] opacity-[0.2]"
            style={{ animation: "float 6s ease-in-out infinite" }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="#0891b2">
              <rect x="18" y="4" width="12" height="40" rx="3" />
              <rect x="4" y="18" width="40" height="12" rx="3" />
            </svg>
          </div>
          <div className="absolute bottom-40 left-[10%] opacity-[0.2]"
            style={{ animation: "float 8s ease-in-out 2s infinite" }}>
            <svg width="36" height="36" viewBox="0 0 48 48" fill="#0891b2">
              <rect x="18" y="4" width="12" height="40" rx="3" />
              <rect x="4" y="18" width="40" height="12" rx="3" />
            </svg>
          </div>
        </div>

        {/* ── Main Content ────────────────────────────────────────────────── */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-6 sm:pb-8">

          {/* ── Heading ───────────────────────────────────────────────────── */}
          <div className="text-center max-w-3xl mx-auto">
            {/* Pill badge */}
            <div className="anim-heading inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200/60
                            rounded-full px-4 py-1.5 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"
                  style={{ animation: "pulse-ring 2s infinite" }} />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500" />
              </span>
              <span className="text-xs font-semibold text-cyan-700">Gbooks Healthcare Centre</span>
            </div>

            <h1 className="anim-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold
                           text-slate-900 tracking-tight leading-[1.15] mb-4 sm:mb-5">
              Get More Patients. 
              <br />
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(to right, #0891b2, #2563eb)" }}>
                Manage Them Better. Grow Your Clinic Digitally.
              </span>
            </h1>

            <p className="anim-subtitle text-sm sm:text-base md:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto mb-8 sm:mb-10">
              Join 500+ clinics getting daily patient inquiries
            </p>
          </div>

          {/* ── Search Bar ────────────────────────────────────────────────── */}
          <div className="anim-search max-w-3xl mx-auto mb-4 sm:mb-5">
            <div
              className="bg-white rounded-2xl md:rounded-full p-2 md:p-2.5
                         flex flex-col md:flex-row gap-2 transition-all duration-300"
              style={{
                boxShadow: searchFocused
                  ? "0 8px 40px rgba(8,145,178,0.15), 0 0 0 2px rgba(6,182,212,0.2)"
                  : "0 4px 24px rgba(15,23,42,0.06), 0 0 0 1px rgba(226,232,240,0.8)",
              }}
            >
              {/* Location */}
              <div className="flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
                              md:rounded-full flex-shrink-0 border border-transparent
                              hover:border-slate-200 transition-all group">
                <div className="text-cyan-500">
                  <Icons.MapPin size={18} />
                </div>
                <input
                  type="text"
                  defaultValue="Kolkata"
                  className="bg-transparent outline-none text-sm font-medium text-slate-700
                             w-24 placeholder:text-slate-400"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>

              {/* Divider */}
              <div className="hidden md:flex items-center">
                <div className="w-px h-7 bg-slate-200" />
              </div>

              {/* Search input */}
              <div className="flex-1 flex items-center gap-2.5 px-4 py-2 bg-slate-50/80 rounded-xl
                              md:rounded-full border border-transparent hover:border-slate-200
                              focus-within:border-cyan-300 focus-within:bg-white transition-all">
                <div className="text-slate-400">
                  <Icons.Search size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Search doctors, specialities, clinics..."
                  className="bg-transparent outline-none text-sm text-slate-700
                             placeholder:text-slate-400 w-full"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>

              {/* Search button */}
              <button
                className="px-7 py-3 rounded-xl md:rounded-full text-white text-sm font-bold
                           tracking-wide transition-all duration-200 active:scale-[0.97]
                           hover:shadow-lg hover:shadow-cyan-200/40 flex-shrink-0
                           flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}
              >
                <Icons.Search size={16} color="#fff" />
                <span>Search</span>
              </button>
            </div>
          </div>

          {/* ── Trust badges ──────────────────────────────────────────────── */}
          <div className="anim-trust flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-10 sm:mb-16">
            <TrustBadge icon={<Icons.Check />} label="Verified Doctors" />
            <TrustBadge icon={<Icons.Shield />} label="Secure & Private" />
            <TrustBadge icon={<Icons.Clock />} label="24/7 Support" />
            <TrustBadge icon={<Icons.Users />} label="50,000+ Patients" />
          </div>

          {/* ── Quick Actions — Pill Buttons Bar ─────────────────────────── */}
          <div className="max-w-4xl mx-auto mb-10 sm:mb-14"
            style={{ animation: "fadeSlideUp 0.6s ease-out 0.7s both" }}>
            <div className="rounded-2xl sm:rounded-full p-2 grid grid-cols-2 sm:flex sm:flex-row gap-2 sm:gap-2.5"
              style={{
                background: "linear-gradient(135deg, rgba(14,42,59,0.92) 0%, rgba(8,145,178,0.88) 100%)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 8px 32px rgba(8,145,178,0.2)",
              }}>
              {[
                { label: "Find Clinic", link: "/clinics" },
                { label: "Find Doctors", link: "/doctors?page=INTDOCT" },
     
                { label: "Book Lab Test", link: "/investigation" },
              ].map((item, i) => (
                <Link
                  key={i}
                  to={item.link}
                  className="group flex-1 flex items-center justify-between gap-2 sm:gap-3
                             bg-white/95 hover:bg-white rounded-xl sm:rounded-full px-3 sm:px-5 py-2.5 sm:py-3
                             transition-all duration-300 hover:shadow-lg hover:shadow-cyan-900/10
                             hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-800 tracking-tight whitespace-nowrap">
                    {item.label}
                  </span>
                  <ArrowCircle />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Stats Bar ─────────────────────────────────────────────────── */}
          <div className="anim-stats max-w-3xl mx-auto">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/60
                            shadow-sm shadow-slate-100/50 px-4 sm:px-6 py-4 sm:py-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-4">
                {[
                  { value: 120, suffix: "+", label: "Expert Doctors", color: "#0891b2" },
                  { value: 50000, suffix: "+", label: "Happy Patients", color: "#2563eb" },
                  { value: 15, suffix: "+", label: "Specialities", color: "#059669" },
                  { value: 98, suffix: "%", label: "Patient Satisfaction", color: "#d97706" },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <p className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-0.5 sm:mb-1"
                      style={{ color: s.color }}>
                      <AnimatedNumber target={s.value} suffix={s.suffix} />
                    </p>
                    <p className="text-[10px] sm:text-xs text-slate-500 font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom wave separator ───────────────────────────────────────── */}
        <div className="relative h-16 mt-4">
          <svg viewBox="0 0 1440 64" fill="none" className="absolute bottom-0 w-full"
            preserveAspectRatio="none" style={{ height: "64px" }}>
            <path d="M0 32C240 64 480 0 720 32C960 64 1200 0 1440 32V64H0V32Z"
              fill="#f0f4f8" />
          </svg>
        </div>
      </div>
    </>
  );
}

