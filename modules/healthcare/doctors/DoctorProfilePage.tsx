// @ts-nocheck
"use client";
import { useState } from "react";

// ─── Sample Doctor Data ──────────────────────────────────────────────────────
const doctor = {
  id: 1,
  name: "Dr. Ananya Roy",
  spec: "Cardiologist",
  qual: "Doctor of Medicine (MD) in General Medicine",
  fees: 800,
  gender: "F",
  days: [0, 2, 4],
  experience: 12,
  registration: "WB-MED-29834",
  languages: ["English", "Hindi", "Bengali"],
  phone: "+91 98765 43210",
  email: "dr.ananya@xyz.in",
  bio: "Dr. Ananya Roy is a highly experienced cardiologist with over 12 years of practice in interventional and preventive cardiology. She specializes in echocardiography, cardiac catheterization, and heart failure management. Known for her patient-first approach, she has successfully treated over 5,000 patients and is actively involved in cardiovascular research.",
  education: [
    { degree: "MD — General Medicine",                  institute: "AIIMS, New Delhi",           year: "2014" },
    { degree: "DM — Cardiology",                         institute: "PGIMER, Chandigarh",         year: "2017" },
    { degree: "Fellowship — Interventional Cardiology",  institute: "Mount Sinai Hospital, USA",  year: "2019" },
  ],
  awards: [
    "Best Young Cardiologist Award — Indian College of Cardiology, 2022",
    "Excellence in Patient Care — WBMC Annual Conference, 2023",
    "Published 14 papers in peer-reviewed journals",
  ],
  services: [
    "Echocardiography (2D, 3D, Stress)",
    "Cardiac Catheterization",
    "Coronary Angioplasty & Stenting",
    "Heart Failure Management",
    "Preventive Cardiology & Risk Assessment",
    "Holter Monitoring & Ambulatory BP",
    "Pacemaker Implantation",
    "Cardiac Rehabilitation Programs",
  ],
  slots: {
    morning:   ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"],
    afternoon: ["02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM"],
    evening:   ["06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"],
  },
  reviews: [
    { name: "Rahul M.",  rating: 5, date: "Mar 2026", text: "Extremely thorough and caring. Dr. Roy explained everything clearly and made me feel at ease during my cardiac evaluation." },
    { name: "Sunita K.", rating: 5, date: "Feb 2026", text: "Best cardiologist I have visited. Very patient with all my questions and the follow-up care has been excellent." },
    { name: "Amit P.",   rating: 4, date: "Jan 2026", text: "Very professional and knowledgeable. The waiting time was slightly long but the consultation quality was top-notch." },
    { name: "Deepa S.",  rating: 5, date: "Dec 2025", text: "Dr. Ananya is truly exceptional. Her preventive cardiology advice has transformed my lifestyle for the better." },
  ],
};

const DAY_NAMES      = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_NAMES_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_NAMES    = ["January", "February", "March", "April", "May", "June",
                        "July", "August", "September", "October", "November", "December"];

const BOOKING_STRIP = 7;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function addDays(base, n) {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
}
function formatDisplay(d) {
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

// ─── Icons ───────────────────────────────────────────────────────────────────
const Icon = {
  Back: () => (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="m15 18-6-6 6-6" />
    </svg>
  ),
  Star: ({ filled }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#f59e0b" : "none"}
         stroke={filled ? "#f59e0b" : "#cbd5e1"} strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Clock: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Calendar: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  Phone: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Mail: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="4" width="20" height="16" rx="2" /><polyline points="22,4 12,13 2,4" />
    </svg>
  ),
  MapPin: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Award: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  Briefcase: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  GraduationCap: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M22 10l-10-5L2 10l10 5 10-5z" /><path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5" />
      <line x1="22" y1="10" x2="22" y2="16" />
    </svg>
  ),
  Globe: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
    </svg>
  ),
  Shield: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  ChevLeft: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="m15 18-6-6 6-6" />
    </svg>
  ),
  ChevRight: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="m9 18 6-6-6-6" />
    </svg>
  ),
};

// ─── Doctor Avatar (Large) ───────────────────────────────────────────────────
function DoctorAvatarLarge({ gender }) {
  return (
    <div className="w-28 h-28 rounded-full flex items-center justify-center flex-shrink-0
                    border-4 border-white shadow-lg"
         style={{ background: "linear-gradient(135deg,#e0f7fa,#dbeafe)" }}>
      {gender === "F" ? (
        <svg width="60" height="72" viewBox="0 0 40 52" fill="none">
          <circle cx="20" cy="14" r="10" fill="#a5d8e0" />
          <path d="M4 48c0-9 7-16 16-16s16 7 16 16" fill="#0891b2" />
          <rect x="15" y="30" width="10" height="8" rx="2" fill="#fff" />
        </svg>
      ) : (
        <svg width="60" height="72" viewBox="0 0 40 52" fill="none">
          <circle cx="20" cy="13" r="10" fill="#a5d8e0" />
          <path d="M4 48c0-9 7-16 16-16s16 7 16 16" fill="#0891b2" />
          <rect x="15" y="30" width="10" height="7" rx="2" fill="#fff" />
          <rect x="17" y="24" width="6" height="8" rx="1" fill="#e2e8f0" />
        </svg>
      )}
    </div>
  );
}

// ─── Star Rating ─────────────────────────────────────────────────────────────
function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => <Icon.Star key={i} filled={i <= rating} />)}
    </div>
  );
}

// ─── Stat Pill ───────────────────────────────────────────────────────────────
function StatPill({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 bg-white rounded-xl border border-slate-200/80 px-4 py-3
                    shadow-sm shadow-slate-100 transition-all hover:shadow-md hover:border-cyan-200/60">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-cyan-600 flex-shrink-0"
           style={{ background: "linear-gradient(135deg,#ecfeff,#dbeafe)" }}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-slate-400 font-medium">{label}</p>
        <p className="text-sm font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

// ─── Section Card ────────────────────────────────────────────────────────────
function SectionCard({ title, icon, children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200/80 shadow-sm shadow-slate-100 ${className}`}>
      <div className="flex items-center gap-2.5 px-6 pt-5 pb-4">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-cyan-600"
             style={{ background: "linear-gradient(135deg,#ecfeff,#dbeafe)" }}>
          {icon}
        </div>
        <p className="text-base font-bold text-slate-900">{title}</p>
      </div>
      <div className="px-6 pb-6">{children}</div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ══════════════════════════════════════════════════════════════════════════════
export default function DoctorProfilePage() {
  const today = new Date(2026, 3, 2);
  const doc   = doctor;

  const [selectedOffset, setSelectedOffset] = useState(0);
  const [stripStart, setStripStart]         = useState(0);
  const [selectedSlot, setSelectedSlot]     = useState(null);
  const [activeTab, setActiveTab]           = useState("about");
  const [booked, setBooked]                 = useState(false);

  const selectedDate = addDays(today, selectedOffset);
  const selectedDOW  = selectedDate.getDay();
  const isAvailable  = doc.days.includes(selectedDOW);
  const displayDate  = formatDisplay(selectedDate);
  const monthLabel   = `${MONTH_NAMES[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;

  const bookingDates = Array.from({ length: BOOKING_STRIP }, (_, i) => ({
    offset: stripStart + i,
    date:   addDays(today, stripStart + i),
  }));

  const avgRating = (doc.reviews.reduce((s, r) => s + r.rating, 0) / doc.reviews.length).toFixed(1);

  function handleBook() {
    if (!selectedSlot || !isAvailable) return;
    setBooked(true);
    setTimeout(() => setBooked(false), 4000);
  }

  const tabs = [
    { key: "about",    label: "About" },
    { key: "services", label: "Services" },
    { key: "reviews",  label: "Reviews" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#f0f4f8" }}>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <div className="relative"
           style={{ background: "linear-gradient(135deg,#0e2a3b 0%,#0c4a6e 40%,#0891b2 100%)" }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-10"
               style={{ background: "radial-gradient(circle,#06b6d4,transparent)" }} />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full opacity-10"
               style={{ background: "radial-gradient(circle,#2563eb,transparent)" }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-6 pb-20">
          <button className="flex items-center gap-2 text-cyan-200 hover:text-white transition-colors
                             mb-6 text-sm font-medium">
            <Icon.Back />
            <span>Back to Doctors</span>
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <DoctorAvatarLarge gender={doc.gender} />
            <div className="flex-1 min-w-0">
              <p className="text-2xl font-extrabold text-white tracking-tight">{doc.name}</p>
              <p className="text-cyan-300 font-semibold mt-1">{doc.spec}</p>
              <p className="text-cyan-200/70 text-sm mt-0.5">{doc.qual}</p>
              <div className="flex flex-wrap items-center gap-4 mt-3">
                <div className="flex items-center gap-1.5">
                  <StarRating rating={Math.round(Number(avgRating))} />
                  <span className="text-white font-bold text-sm">{avgRating}</span>
                  <span className="text-cyan-300/70 text-xs">({doc.reviews.length} reviews)</span>
                </div>
                <span className="text-cyan-400/40">|</span>
                <div className="flex items-center gap-1.5 text-cyan-200 text-sm">
                  <Icon.Briefcase />
                  <span>{doc.experience} years exp.</span>
                </div>
                <span className="text-cyan-400/40">|</span>
                <div className="flex items-center gap-1.5 text-cyan-200 text-sm">
                  <Icon.Globe />
                  <span>{doc.languages.join(", ")}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-5 py-3 text-center">
                <p className="text-cyan-300/70 text-xs font-medium">Consultation Fee</p>
                <p className="text-white text-2xl font-extrabold">₹{doc.fees}</p>
              </div>
              <span className="text-cyan-300/60 text-xs flex items-center gap-1.5">
                <Icon.Shield />
                Reg: {doc.registration}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatPill icon={<Icon.Briefcase />}  label="Experience" value={`${doc.experience} Years`} />
          <StatPill icon={<Icon.Star filled />} label="Rating"     value={`${avgRating} / 5.0`} />
          <StatPill icon={<Icon.Award />}       label="Reviews"    value={`${doc.reviews.length} Reviews`} />
          <StatPill icon={<Icon.Calendar />}    label="Available"  value={doc.days.map(d => DAY_NAMES[d]).join(", ")} />
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left Column */}
          <div className="flex-1 min-w-0 flex flex-col gap-5">
            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm shadow-slate-100
                            px-2 py-2 flex gap-1">
              {tabs.map(t => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  style={activeTab === t.key
                    ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" }
                    : {}}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all tracking-wide
                              ${activeTab === t.key
                                ? "shadow-md shadow-cyan-200/40"
                                : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === "about" && (
              <>
                <SectionCard title="About" icon={<Icon.Briefcase />}>
                  <p className="text-sm text-slate-600 leading-relaxed">{doc.bio}</p>
                </SectionCard>

                <SectionCard title="Education & Training" icon={<Icon.GraduationCap />}>
                  <div className="flex flex-col gap-4">
                    {doc.education.map((e, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                             style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }} />
                        <div>
                          <p className="text-sm font-bold text-slate-800">{e.degree}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{e.institute} — {e.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Awards & Recognition" icon={<Icon.Award />}>
                  <div className="flex flex-col gap-3">
                    {doc.awards.map((a, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0
                                        mt-0.5 text-cyan-600"
                             style={{ background: "linear-gradient(135deg,#ecfeff,#dbeafe)" }}>
                          <Icon.Check />
                        </div>
                        <p className="text-sm text-slate-600">{a}</p>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Contact Information" icon={<Icon.Phone />}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { icon: <Icon.Phone />,  label: "Phone",        value: doc.phone },
                      { icon: <Icon.Mail />,   label: "Email",        value: doc.email },
                      { icon: <Icon.MapPin />, label: "Location",     value: "XYZ health Care, New Town, Kolkata" },
                      { icon: <Icon.Shield />, label: "Registration", value: doc.registration },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-cyan-600"
                             style={{ background: "linear-gradient(135deg,#ecfeff,#dbeafe)" }}>
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">{item.label}</p>
                          <p className="text-sm font-semibold text-slate-700">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              </>
            )}

            {activeTab === "services" && (
              <SectionCard title="Services Offered" icon={<Icon.Briefcase />}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {doc.services.map((s, i) => (
                    <div key={i}
                         className="flex items-center gap-3 bg-slate-50/80 rounded-xl px-4 py-3
                                    border border-slate-100 hover:border-cyan-200 hover:bg-cyan-50/30
                                    transition-all">
                      <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0
                                      text-cyan-600"
                           style={{ background: "linear-gradient(135deg,#ecfeff,#dbeafe)" }}>
                        <Icon.Check />
                      </div>
                      <span className="text-sm text-slate-700 font-medium">{s}</span>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {activeTab === "reviews" && (
              <SectionCard title={`Patient Reviews (${doc.reviews.length})`} icon={<Icon.Star filled />}>
                <div className="flex flex-col gap-4">
                  {doc.reviews.map((r, i) => (
                    <div key={i}
                         className="bg-slate-50/80 rounded-xl border border-slate-100 p-4
                                    hover:border-cyan-200/60 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full flex items-center justify-center
                                          text-white text-xs font-bold"
                               style={{ background: "linear-gradient(135deg,#06b6d4,#2563eb)" }}>
                            {r.name.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">{r.name}</p>
                            <StarRating rating={r.rating} />
                          </div>
                        </div>
                        <span className="text-xs text-slate-400 font-medium">{r.date}</span>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed mt-1">{r.text}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}
          </div>

          {/* ── Right Column ──────────────────────────────────────────────── */}
          <div className="w-full lg:w-[400px] flex-shrink-0 flex flex-col gap-5">

            {/* Weekly Schedule */}
            <SectionCard title="Weekly Schedule" icon={<Icon.Calendar />}>
              <div className="flex flex-col gap-1.5">
                {DAY_NAMES_FULL.map((day, i) => {
                  const avail = doc.days.includes(i);
                  return (
                    <div key={i}
                         className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm
                                     ${avail
                                       ? "bg-cyan-50/50 border border-cyan-100"
                                       : "bg-slate-50 border border-slate-100"}`}>
                      <span className={`font-medium ${avail ? "text-slate-800" : "text-slate-400"}`}>
                        {day}
                      </span>
                      {avail ? (
                        <span className="text-xs font-semibold text-cyan-600 bg-cyan-100/60
                                         px-2 py-0.5 rounded-full">Available</span>
                      ) : (
                        <span className="text-xs font-medium text-slate-400">Unavailable</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            {/* ─── BOOKING WIDGET ─────────────────────────────────────────── */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm shadow-slate-100">
              {/* Header */}
              <div className="flex items-center gap-3 px-6 pt-5 pb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                     style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}>
                  <Icon.Clock />
                </div>
                <p className="text-lg font-bold text-slate-900">Book Appointment</p>
              </div>

              <div className="px-6 pb-6">
                {/* Month label */}
                <p className="text-sm font-bold text-slate-700 mb-3">{monthLabel}</p>

                {/* ────────────────────────────────────────────────────────── */}
                {/* 7-DAY CALENDAR STRIP (fixed)                              */}
                {/* ────────────────────────────────────────────────────────── */}
                <div className="flex items-center gap-2 mb-5">
                  {/* Prev */}
                  <button
                    onClick={() => setStripStart(s => Math.max(0, s - 7))}
                    className="w-8 h-8 rounded-full border border-slate-200 flex items-center
                               justify-center hover:border-cyan-400 hover:text-cyan-600
                               hover:bg-cyan-50/50 transition-all flex-shrink-0 text-slate-400
                               active:scale-90"
                  >
                    <Icon.ChevLeft />
                  </button>

                  {/* 7 date cells — CSS Grid keeps them equal width */}
                  <div className="flex-1 grid grid-cols-7 gap-1.5">
                    {bookingDates.map(({ offset, date }) => {
                      const isActive = offset === selectedOffset;
                      const dayAvail = doc.days.includes(date.getDay());
                      const dateNum  = String(date.getDate()).padStart(2, "0");
                      const dayLabel = DAY_NAMES[date.getDay()];

                      return (
                        <button
                          key={offset}
                          onClick={() => {
                            setSelectedOffset(offset);
                            setSelectedSlot(null);
                            setBooked(false);
                          }}
                          className="flex flex-col items-center py-2.5 rounded-xl transition-all relative"
                          style={isActive
                            ? {
                                background: "linear-gradient(to bottom,#06b6d4,#2563eb)",
                                color: "#fff",
                                boxShadow: "0 4px 14px rgba(6,182,212,0.35)",
                              }
                            : {}}
                        >
                          {/* Day name */}
                          <span
                            className={`text-[11px] font-semibold leading-none
                                        ${isActive
                                          ? "text-cyan-100"
                                          : dayAvail
                                            ? "text-slate-500"
                                            : "text-slate-300"}`}
                          >
                            {dayLabel}
                          </span>

                          {/* Date number */}
                          <span
                            className={`text-lg font-extrabold leading-tight mt-1
                                        ${isActive
                                          ? "text-white"
                                          : dayAvail
                                            ? "text-slate-800"
                                            : "text-slate-300"}`}
                          >
                            {dateNum}
                          </span>

                          {/* Availability dot */}
                          {dayAvail && (
                            <span
                              className={`w-1.5 h-1.5 rounded-full mt-1.5
                                          ${isActive ? "bg-cyan-200" : "bg-cyan-400"}`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Next */}
                  <button
                    onClick={() => setStripStart(s => s + 7)}
                    className="w-8 h-8 rounded-full border border-slate-200 flex items-center
                               justify-center hover:border-cyan-400 hover:text-cyan-600
                               hover:bg-cyan-50/50 transition-all flex-shrink-0 text-slate-400
                               active:scale-90"
                  >
                    <Icon.ChevRight />
                  </button>
                </div>

                {/* Availability badge */}
                <div
                  className={`flex items-center gap-2.5 mb-5 px-4 py-2.5 rounded-xl text-xs
                              font-semibold
                              ${isAvailable
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-red-50 text-red-500 border border-red-200"}`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0
                                ${isAvailable ? "bg-emerald-500" : "bg-red-400"}`}
                  />
                  {isAvailable
                    ? `Available on ${displayDate}`
                    : `Not available on ${displayDate}`}
                </div>

                {/* Time Slots */}
                {isAvailable && (
                  <div className="flex flex-col gap-5">
                    {Object.entries(doc.slots).map(([period, slots]) => (
                      <div key={period}>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                          {period === "morning"
                            ? "Morning"
                            : period === "afternoon"
                              ? "Afternoon"
                              : "Evening"}
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {slots.map(slot => {
                            const isSel = selectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                onClick={() => { setSelectedSlot(slot); setBooked(false); }}
                                style={isSel
                                  ? { background: "linear-gradient(to right,#06b6d4,#2563eb)",
                                      color: "#fff" }
                                  : {}}
                                className={`py-2.5 rounded-xl text-xs font-semibold border
                                            transition-all active:scale-95 text-center
                                            ${isSel
                                              ? "border-transparent shadow-md shadow-cyan-200/40"
                                              : "border-slate-200 text-slate-600 bg-white hover:border-cyan-300 hover:text-cyan-600"}`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Unavailable state */}
                {!isAvailable && (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center
                                    justify-center bg-slate-100 text-slate-400">
                      <Icon.Calendar />
                    </div>
                    <p className="text-sm text-slate-500 font-medium">
                      Doctor is not available on this date.
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Available on {doc.days.map(d => DAY_NAMES_FULL[d]).join(", ")}
                    </p>
                  </div>
                )}

                {/* Book button */}
                {isAvailable && (
                  <div className="mt-6">
                    {booked ? (
                      <div className="flex items-center justify-center gap-2 py-3.5 rounded-xl
                                      bg-emerald-50 border border-emerald-200 text-emerald-700
                                      text-sm font-bold">
                        <Icon.Check />
                        Booked for {displayDate} at {selectedSlot}
                      </div>
                    ) : (
                      <button
                        onClick={handleBook}
                        disabled={!selectedSlot}
                        style={selectedSlot
                          ? { background: "linear-gradient(to right,#06b6d4,#2563eb)" }
                          : { background: "#e2e8f0" }}
                        className={`w-full py-3.5 rounded-xl text-sm font-bold tracking-widest
                                    transition-all active:scale-[0.98]
                                    ${selectedSlot
                                      ? "text-white shadow-lg shadow-cyan-200/40 hover:shadow-xl hover:shadow-cyan-300/50"
                                      : "text-slate-400 cursor-not-allowed shadow-none"}`}
                      >
                        {selectedSlot ? "CONFIRM BOOKING" : "SELECT A TIME SLOT"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}