// @ts-nocheck
'use client';
// import React from 'react';
// import { Video, Stethoscope, TestTube, ChevronRight } from 'lucide-react';

// export default function MainOfferings() {
//   const offerings = [
//     {
//       title: "Instant Video Consult",
//       desc: "Connect with doctors in 15 mins",
//       icon: <Video className="w-6 h-6 text-indigo-600" />,
//       color: "bg-indigo-50",
//       btnText: "Consult Now"
//     },
//     {
//       title: "Find Doctors Near You",
//       desc: "Confirmed appointments",
//       icon: <Stethoscope className="w-6 h-6 text-blue-600" />,
//       color: "bg-blue-50",
//       btnText: "Book Clinic Visit"
//     },
//     {
//       title: "Lab Tests at Home",
//       desc: "Sample pickup at your doorstep",
//       icon: <TestTube className="w-6 h-6 text-teal-600" />,
//       color: "bg-teal-50",
//       btnText: "Book Test"
//     }
//   ];

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {offerings.map((item, idx) => (
//           <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/40 border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col h-full">
//             <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
//               {item.icon}
//             </div>
//             <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
//             <p className="text-slate-500 mb-6 flex-grow">{item.desc}</p>
//             <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all gap-1">
//               {item.btnText} <ChevronRight className="w-4 h-4" />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// import React from 'react';
// import { Video, Stethoscope, TestTube, ChevronRight } from 'lucide-react';

// export default function MainOfferings() {
//   const offerings = [
//     {
//       title: "Instant Video Consult",
//       desc: "Connect with doctors in 15 mins",
//       icon: <Video className="w-6 h-6 text-indigo-600" />,
//       color: "bg-indigo-50",
//       btnText: "Consult Now",
//       link: "/clinics" // <-- Replace with your actual path
//     },
//     {
//       title: "Find Doctors Near You",
//       desc: "Confirmed appointments",
//       icon: <Stethoscope className="w-6 h-6 text-blue-600" />,
//       color: "bg-blue-50",
//       btnText: "Book Clinic Visit",
//       link: "/clinics" // <-- Replace with your actual path
//     },
//     {
//       title: "Lab Tests at Home",
//       desc: "Sample pickup at your doorstep",
//       icon: <TestTube className="w-6 h-6 text-teal-600" />,
//       color: "bg-teal-50",
//       btnText: "Book Test",
//       link: "/lab-tests" // <-- Replace with your actual path
//     }
//   ];

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {offerings.map((item, idx) => (
//           /* Changed from <div> to <a> to make the whole card clickable */
//           <a 
//             href={item.link} 
//             key={idx} 
//             className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/40 border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//           >
//             <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
//               {item.icon}
//             </div>
            
//             <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
            
//             <p className="text-slate-500 mb-6 flex-grow">{item.desc}</p>
            
//             {/* The visual text indicator at the bottom */}
//             <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all gap-1 mt-auto">
//               {item.btnText} <ChevronRight className="w-4 h-4" />
//             </div>
//           </a>
//         ))}
//       </div>
//     </div>
//   );
// }



import { useState, useEffect, useRef } from "react";

// ─── Inline Icons ────────────────────────────────────────────────────────────
const Icons = {
  Video: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="2" y="5" width="14" height="14" rx="2" />
      <path d="m22 7-6 4 6 4V7z" />
    </svg>
  ),
  Stethoscope: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M4.8 2.5A2 2 0 0 0 3 4.5v3a5 5 0 0 0 5 5 1 1 0 0 1 1 1v2a4 4 0 0 0 8 0v-1a1 1 0 0 1 1-1 2 2 0 1 0 0-4" />
      <path d="M8 2.5a2 2 0 0 1 2 2v3" />
    </svg>
  ),
  TestTube: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
      <path d="M8.5 2h7" /><path d="M14.5 16h-5" />
    </svg>
  ),
  Pill: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="m10.5 1.5 3 3-8 8-3-3a4.24 4.24 0 0 1 0-6 4.24 4.24 0 0 1 6 0z" />
      <path d="m13.5 10.5 3 3a4.24 4.24 0 0 1 0 6 4.24 4.24 0 0 1-6 0l-3-3" />
      <line x1="12" y1="8" x2="16" y2="12" />
    </svg>
  ),
  Emergency: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <line x1="12" y1="8" x2="12" y2="14" />
      <line x1="9" y1="11" x2="15" y2="11" />
    </svg>
  ),
  Ambulance: () => (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M10 17h4V5H2v12h3" /><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L18 8h-4v9h1" />
      <circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  Clock: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Check: () => (
    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Star: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Users: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
    </svg>
  ),
};

// ─── Intersection Observer Hook ──────────────────────────────────────────────
function useInView(threshold = 0.15) {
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

// ─── Offering Card ───────────────────────────────────────────────────────────
function OfferingCard({ item, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={item.link}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative bg-white rounded-2xl border border-slate-200/80 overflow-hidden
                 flex flex-col h-full cursor-pointer group
                 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `all 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s`,
        boxShadow: hovered
          ? "0 20px 50px rgba(8,145,178,0.12), 0 0 0 1px rgba(6,182,212,0.15)"
          : "0 4px 16px rgba(15,23,42,0.05), 0 0 0 1px rgba(226,232,240,0.6)",
      }}
    >
      {/* Top accent stripe */}
      <div className="h-1 w-full"
           style={{ background: item.gradient }} />

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Icon + badge row */}
        <div className="flex items-start justify-between mb-5">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all
                       duration-300 group-hover:scale-110 group-hover:shadow-lg"
            style={{
              background: item.iconBg,
              color: item.iconColor,
              boxShadow: hovered ? `0 8px 24px ${item.shadowColor}` : "none",
            }}
          >
            {item.icon}
          </div>
          {item.badge && (
            <span
              className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
              style={{ background: item.badgeBg, color: item.badgeColor }}
            >
              {item.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-grow">
          {item.desc}
        </p>

        {/* Feature tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {item.features.map((f, i) => (
            <span key={i} className="flex items-center gap-1.5 text-[11px] font-medium
                                     text-slate-500 bg-slate-50 border border-slate-100
                                     rounded-full px-2.5 py-1">
              <span className="text-emerald-500"><Icons.Check /></span>
              {f}
            </span>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-4 mb-5 pt-4 border-t border-slate-100">
          {item.stats.map((s, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="text-slate-400">{s.icon}</span>
              <span className="font-semibold text-slate-700">{s.value}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="flex items-center justify-between py-3 px-4 rounded-xl transition-all duration-300"
          style={{
            background: hovered ? item.gradient : "transparent",
            border: hovered ? "none" : "1.5px solid #e2e8f0",
          }}
        >
          <span
            className="text-sm font-bold transition-colors duration-300"
            style={{ color: hovered ? "#fff" : item.iconColor }}
          >
            {item.btnText}
          </span>
          <span
            className="transition-all duration-300"
            style={{
              color: hovered ? "#fff" : item.iconColor,
              transform: hovered ? "translateX(4px)" : "translateX(0)",
            }}
          >
            <Icons.ArrowRight />
          </span>
        </div>
      </div>
    </a>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
export default function MainOfferings() {
  const [containerRef, inView] = useInView(0.1);

  const offerings = [
    {
      title: "Instant Video Consult",
      desc: "Connect face-to-face with experienced doctors from home. Get prescriptions, follow-ups, and expert medical advice within minutes.",
      icon: <Icons.Video />,
      iconBg: "linear-gradient(135deg,#ecfeff,#cffafe)",
      iconColor: "#0891b2",
      shadowColor: "rgba(8,145,178,0.2)",
      gradient: "linear-gradient(to right,#06b6d4,#0891b2)",
      badge: "Live",
      badgeBg: "#ecfdf5",
      badgeColor: "#059669",
      btnText: "Consult Now",
      link: "/consult",
      features: ["15 min avg. wait", "Prescriptions", "Follow-up included"],
      stats: [
        { icon: <Icons.Star />, value: "4.9", label: "rating" },
        { icon: <Icons.Users />, value: "12K+", label: "consults" },
      ],
    },
    {
      title: "Find Doctors Near You",
      desc: "Browse top-rated specialists in your area. View profiles, check availability, read patient reviews, and book confirmed appointments.",
      icon: <Icons.Stethoscope />,
      iconBg: "linear-gradient(135deg,#dbeafe,#bfdbfe)",
      iconColor: "#2563eb",
      shadowColor: "rgba(37,99,235,0.2)",
      gradient: "linear-gradient(to right,#2563eb,#1d4ed8)",
      badge: null,
      badgeBg: "",
      badgeColor: "",
      btnText: "Book Clinic Visit",
      link: "/clinics",
      features: ["Verified profiles", "Instant confirm", "120+ doctors"],
      stats: [
        { icon: <Icons.Clock />, value: "30 min", label: "avg. wait" },
        { icon: <Icons.Users />, value: "50K+", label: "bookings" },
      ],
    },
    {
      title: "Lab Tests at Home",
      desc: "Get diagnostic tests done without leaving home. Certified phlebotomists, NABL-accredited labs, and digital reports within 24 hours.",
      icon: <Icons.TestTube />,
      iconBg: "linear-gradient(135deg,#ecfeff,#d1fae5)",
      iconColor: "#059669",
      shadowColor: "rgba(5,150,105,0.2)",
      gradient: "linear-gradient(to right,#059669,#047857)",
      badge: "Popular",
      badgeBg: "#fef3c7",
      badgeColor: "#b45309",
      btnText: "Book Home Test",
      link: "/lab-tests",
      features: ["Free pickup", "NABL certified", "24hr reports"],
      stats: [
        { icon: <Icons.Star />, value: "4.8", label: "rating" },
        { icon: <Icons.Users />, value: "8K+", label: "tests done" },
      ],
    },
    {
      title: "Order Medicines",
      desc: "Upload a prescription or search for medicines. Genuine products, auto-refill reminders, and doorstep delivery across Kolkata.",
      icon: <Icons.Pill />,
      iconBg: "linear-gradient(135deg,#fef3c7,#fde68a)",
      iconColor: "#b45309",
      shadowColor: "rgba(180,83,9,0.15)",
      gradient: "linear-gradient(to right,#d97706,#b45309)",
      badge: null,
      badgeBg: "",
      badgeColor: "",
      btnText: "Order Now",
      link: "/pharmacy",
      features: ["Genuine meds", "Auto-refill", "Same-day delivery"],
      stats: [
        { icon: <Icons.Clock />, value: "2 hrs", label: "delivery" },
        { icon: <Icons.Users />, value: "15K+", label: "orders" },
      ],
    },
    {
      title: "Emergency Care",
      desc: "Immediate access to emergency services. One-tap ambulance dispatch, real-time tracking, and direct coordination with nearby hospitals.",
      icon: <Icons.Emergency />,
      iconBg: "linear-gradient(135deg,#fee2e2,#fecaca)",
      iconColor: "#dc2626",
      shadowColor: "rgba(220,38,38,0.2)",
      gradient: "linear-gradient(to right,#dc2626,#b91c1c)",
      badge: "24/7",
      badgeBg: "#fef2f2",
      badgeColor: "#dc2626",
      btnText: "Get Help Now",
      link: "/emergency",
      features: ["1-tap dispatch", "GPS tracking", "Hospital network"],
      stats: [
        { icon: <Icons.Clock />, value: "8 min", label: "avg. response" },
        { icon: <Icons.Users />, value: "500+", label: "lives saved" },
      ],
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .offerings-root { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
      `}</style>

      <section className="offerings-root relative py-16" style={{ background: "#f0f4f8" }}>
        {/* Section header */}
        <div className="max-w-6xl mx-auto px-6 mb-10">
          <div
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.5s ease-out",
            }}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2"
                 style={{ color: "#0891b2" }}>
                Our Services
              </p>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Everything you need,{" "}
                <span className="text-transparent bg-clip-text"
                      style={{ backgroundImage: "linear-gradient(to right,#0891b2,#2563eb)" }}>
                  in one place.
                </span>
              </h2>
            </div>
            <a href="/services"
               className="flex items-center gap-1.5 text-sm font-semibold transition-all
                          hover:gap-2.5"
               style={{ color: "#0891b2" }}>
              <span>View all services</span>
              <Icons.ArrowRight />
            </a>
          </div>
        </div>

        {/* Cards grid */}
        <div ref={containerRef} className="max-w-6xl mx-auto px-6">
          {/* Top row — 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            {offerings.slice(0, 3).map((item, i) => (
              <OfferingCard key={i} item={item} index={i} inView={inView} />
            ))}
          </div>
          {/* Bottom row — 2 cards centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {offerings.slice(3).map((item, i) => (
              <OfferingCard key={i + 3} item={item} index={i + 3} inView={inView} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}