// @ts-nocheck
'use client';
// import React from 'react';
// import { Smile, Baby, Apple, PersonStanding, Syringe, Bone } from 'lucide-react';

// export default function Specialties() {
//   const specialties = [
//     { name: "Dentist", icon: <Smile className="w-8 h-8 text-blue-500" /> },
//     { name: "Gynecologist", icon: <Baby className="w-8 h-8 text-pink-500" /> },
//     { name: "Dietitian", icon: <Apple className="w-8 h-8 text-green-500" /> },
//     { name: "Physiotherapist", icon: <PersonStanding className="w-8 h-8 text-orange-500" /> },
//     { name: "General Surgeon", icon: <Syringe className="w-8 h-8 text-teal-500" /> },
//     { name: "Orthopedist", icon: <Bone className="w-8 h-8 text-slate-600" /> },
//   ];

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
//       <div className="flex justify-between items-end mb-10">
//         <div>
//           <h2 className="text-2xl font-bold text-slate-900 mb-2">Top Specialities</h2>
//           <p className="text-slate-500">Consult with top doctors across specialties</p>
//         </div>
//         <button className="hidden md:block text-blue-600 font-semibold hover:text-blue-700 transition-colors">
//           View All Specialities
//         </button>
//       </div>

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//         {specialties.map((spec, idx) => (
//           <div key={idx} className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all cursor-pointer group">
//             <div className="w-16 h-16 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-50 transition-all">
//               {spec.icon}
//             </div>
//             <h4 className="font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">{spec.name}</h4>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



import { useState, useEffect, useRef } from "react";

// ─── Inline Icons ────────────────────────────────────────────────────────────
const Icons = {
  Tooth: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M15 22.5c2.5 0 4.5-2 4.5-4.5v-8c0-3.3-2.7-6-6-6H10.5c-3.3 0-6 2.7-6 6v8c0 2.5 2 4.5 4.5 4.5.8 0 1.5-.3 2-.8l1-1c.5-.5 1.5-.5 2 0l1 1c.5.5 1.2.8 2 .8Z" />
      <path d="M12 11v6" />
    </svg>
  ),
  WomenHealth: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
      <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M15 15a4 4 0 0 0-6 0" />
    </svg>
  ),
  Apple: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
      <path d="M10 2c1 .5 2 2 2 5" />
    </svg>
  ),
  Activity: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  Syringe: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="m18 2 4 4" />
      <path d="m17 7 3-3" />
      <path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" />
      <path d="m9 11 4 4" />
      <path d="m5 19-3 3" />
    </svg>
  ),
  Bone: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M17 10c.7-.7 1.4-1 2-1 2.8 0 5 2.2 5 5s-2.2 5-5 5c-.6 0-1.3-.3-2-1a3 3 0 0 1-4 0c-.7.7-1.4 1-2 1-2.8 0-5-2.2-5-5s2.2-5 5-5c.6 0 1.3.3 2 1a3 3 0 0 1 4 0Z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
};

// ─── Intersection Observer Hook ──────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Specialty Card Component ────────────────────────────────────────────────
function SpecialtyCard({ spec, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white rounded-2xl p-6 text-center border border-slate-200/60
                 cursor-pointer transition-all duration-300 flex flex-col items-center justify-center"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0) scale(1)" : "translateY(24px) scale(0.95)",
        transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s`,
        boxShadow: hovered
          ? `0 20px 40px ${spec.shadow}, 0 0 0 1px ${spec.borderColor}`
          : "0 4px 12px rgba(15,23,42,0.03)",
      }}
    >
      {/* Icon Container */}
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300"
        style={{
          background: hovered ? spec.gradient : spec.bg,
          color: hovered ? "#fff" : spec.color,
          transform: hovered ? "scale(1.1) translateY(-4px)" : "scale(1)",
          boxShadow: hovered ? `0 10px 20px ${spec.shadow}` : "none",
        }}
      >
        {spec.icon}
      </div>

      {/* Typography */}
      <h4
        className="font-bold text-slate-900 transition-colors duration-300 mb-1"
        style={{ color: hovered ? spec.color : "#0f172a" }}
      >
        {spec.name}
      </h4>
      <p className="text-xs font-medium text-slate-500 opacity-80 group-hover:opacity-100 transition-opacity">
        {spec.desc}
      </p>

      {/* Subtle indicator dot */}
      <div 
        className="absolute bottom-3 w-1.5 h-1.5 rounded-full transition-all duration-300"
        style={{
          background: spec.color,
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scale(1)" : "scale(0)",
        }}
      />
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
export default function TopSpecialties() {
  const [containerRef, inView] = useInView(0.1);

  const specialties = [
    { 
      name: "Dentistry", 
      desc: "Teeth & Jaw Care",
      icon: <Icons.Tooth />, 
      color: "#0ea5e9", // Sky
      bg: "#e0f2fe",
      borderColor: "rgba(14, 165, 233, 0.2)",
      shadow: "rgba(14, 165, 233, 0.12)",
      gradient: "linear-gradient(135deg, #38bdf8, #0284c7)"
    },
    { 
      name: "Gynecology", 
      desc: "Women's Health",
      icon: <Icons.WomenHealth />, 
      color: "#ec4899", // Pink
      bg: "#fce7f3",
      borderColor: "rgba(236, 72, 153, 0.2)",
      shadow: "rgba(236, 72, 153, 0.12)",
      gradient: "linear-gradient(135deg, #f472b6, #db2777)"
    },
    { 
      name: "Dietetics", 
      desc: "Food & Nutrition",
      icon: <Icons.Apple />, 
      color: "#10b981", // Emerald
      bg: "#d1fae5",
      borderColor: "rgba(16, 185, 129, 0.2)",
      shadow: "rgba(16, 185, 129, 0.12)",
      gradient: "linear-gradient(135deg, #34d399, #059669)"
    },
    { 
      name: "Physiotherapy", 
      desc: "Mobility & Rehab",
      icon: <Icons.Activity />, 
      color: "#f59e0b", // Amber
      bg: "#fef3c7",
      borderColor: "rgba(245, 158, 11, 0.2)",
      shadow: "rgba(245, 158, 11, 0.12)",
      gradient: "linear-gradient(135deg, #fbbf24, #d97706)"
    },
    { 
      name: "General Surgery", 
      desc: "Operations",
      icon: <Icons.Syringe />, 
      color: "#14b8a6", // Teal
      bg: "#ccfbf1",
      borderColor: "rgba(20, 184, 166, 0.2)",
      shadow: "rgba(20, 184, 166, 0.12)",
      gradient: "linear-gradient(135deg, #2dd4bf, #0f766e)"
    },
    { 
      name: "Orthopedics", 
      desc: "Bone & Joints",
      icon: <Icons.Bone />, 
      color: "#6366f1", // Indigo
      bg: "#e0e7ff",
      borderColor: "rgba(99, 102, 241, 0.2)",
      shadow: "rgba(99, 102, 241, 0.12)",
      gradient: "linear-gradient(135deg, #818cf8, #4f46e5)"
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .specialties-root { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
      `}</style>

      <section className="specialties-root relative py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6" ref={containerRef}>
          
          {/* ── Header ────────────────────────────────────────────────────── */}
          <div 
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s ease-out",
            }}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#0ea5e9" }}>
                Expert Care
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
                Top Specialities
              </h2>
              <p className="text-slate-500 text-sm md:text-base max-w-lg">
                Consult with specialized doctors across various disciplines to ensure you get the exact care you need.
              </p>
            </div>
            
            <a 
              href="/specialties" 
              className="group flex items-center gap-2 text-sm font-bold transition-all"
              style={{ color: "#0284c7" }}
            >
              <span className="group-hover:underline underline-offset-4">View All Specialities</span>
              <span className="transform transition-transform duration-300 group-hover:translate-x-1">
                <Icons.ArrowRight />
              </span>
            </a>
          </div>

          {/* ── Grid ──────────────────────────────────────────────────────── */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
            {specialties.map((spec, idx) => (
              <SpecialtyCard key={idx} spec={spec} index={idx} inView={inView} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}