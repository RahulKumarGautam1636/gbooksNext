// @ts-nocheck
'use client';
import { useState, useMemo } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const categories = [
  "Full Body Checkup",
  "Diabetes",
  "Thyroid",
  "Heart Health",
  "Liver Function",
  "Kidney Function",
  "Vitamin & Nutrition",
  "Infection & Immunity",
  "Women's Health",
  "Men's Health",
  "Allergy",
  "Cancer Screening",
];

const tests = [
  { id: 1,  name: "Complete Blood Count (CBC)",      cat: "Full Body Checkup",    price: 350,  mrp: 500,  params: 24, reportHrs: 6,  popular: true,  homeCollection: true  },
  { id: 2,  name: "Comprehensive Metabolic Panel",   cat: "Full Body Checkup",    price: 1200, mrp: 1800, params: 42, reportHrs: 12, popular: true,  homeCollection: true  },
  { id: 3,  name: "HbA1c (Glycated Hemoglobin)",     cat: "Diabetes",             price: 420,  mrp: 600,  params: 1,  reportHrs: 6,  popular: true,  homeCollection: true  },
  { id: 4,  name: "Fasting Blood Sugar (FBS)",       cat: "Diabetes",             price: 80,   mrp: 150,  params: 1,  reportHrs: 4,  popular: false, homeCollection: true  },
  { id: 5,  name: "Thyroid Profile (T3, T4, TSH)",   cat: "Thyroid",              price: 550,  mrp: 800,  params: 3,  reportHrs: 8,  popular: true,  homeCollection: true  },
  { id: 6,  name: "Lipid Profile",                   cat: "Heart Health",         price: 450,  mrp: 650,  params: 8,  reportHrs: 6,  popular: true,  homeCollection: true  },
  { id: 7,  name: "Liver Function Test (LFT)",       cat: "Liver Function",       price: 520,  mrp: 750,  params: 12, reportHrs: 8,  popular: false, homeCollection: true  },
  { id: 8,  name: "Kidney Function Test (KFT)",      cat: "Kidney Function",      price: 480,  mrp: 700,  params: 10, reportHrs: 8,  popular: false, homeCollection: true  },
  { id: 9,  name: "Vitamin D Total",                 cat: "Vitamin & Nutrition",  price: 650,  mrp: 1000, params: 1,  reportHrs: 12, popular: true,  homeCollection: true  },
  { id: 10, name: "Vitamin B12",                     cat: "Vitamin & Nutrition",  price: 580,  mrp: 900,  params: 1,  reportHrs: 12, popular: false, homeCollection: true  },
  { id: 11, name: "Iron Studies",                    cat: "Vitamin & Nutrition",  price: 750,  mrp: 1100, params: 4,  reportHrs: 10, popular: false, homeCollection: true  },
  { id: 12, name: "C-Reactive Protein (CRP)",        cat: "Infection & Immunity", price: 380,  mrp: 550,  params: 1,  reportHrs: 6,  popular: false, homeCollection: true  },
  { id: 13, name: "ESR (Erythrocyte Sedimentation)", cat: "Infection & Immunity", price: 120,  mrp: 200,  params: 1,  reportHrs: 4,  popular: false, homeCollection: true  },
  { id: 14, name: "PAP Smear",                       cat: "Women's Health",       price: 900,  mrp: 1400, params: 1,  reportHrs: 48, popular: false, homeCollection: false },
  { id: 15, name: "PSA (Prostate Specific Antigen)", cat: "Men's Health",         price: 700,  mrp: 1050, params: 1,  reportHrs: 12, popular: false, homeCollection: true  },
  { id: 16, name: "Allergy Panel (30 Allergens)",    cat: "Allergy",              price: 2800, mrp: 4200, params: 30, reportHrs: 48, popular: false, homeCollection: true  },
  { id: 17, name: "CA-125 (Ovarian Marker)",         cat: "Cancer Screening",     price: 950,  mrp: 1500, params: 1,  reportHrs: 24, popular: false, homeCollection: true  },
  { id: 18, name: "CEA (Carcinoembryonic Antigen)",  cat: "Cancer Screening",     price: 850,  mrp: 1300, params: 1,  reportHrs: 24, popular: false, homeCollection: true  },
];

const packages = [
  { id: 101, name: "Gbooks Basic Health Checkup",    price: 999,  mrp: 2400, testsCount: 65,  reportHrs: 24, includes: ["CBC", "Blood Sugar", "Lipid Profile", "LFT", "KFT", "Thyroid", "Urine Routine"] },
  { id: 102, name: "Gbooks Comprehensive Checkup",   price: 2499, mrp: 5500, testsCount: 92,  reportHrs: 24, includes: ["All Basic tests", "Vitamin D", "B12", "Iron", "HbA1c", "ECG", "Chest X-Ray"] },
  { id: 103, name: "Gbooks Women's Wellness Package", price: 1999, mrp: 4200, testsCount: 78, reportHrs: 36, includes: ["Full Body Checkup", "Thyroid", "Iron", "Calcium", "PAP Smear", "Mammography"] },
  { id: 104, name: "Gbooks Cardiac Risk Assessment",  price: 1799, mrp: 3800, testsCount: 45, reportHrs: 24, includes: ["Lipid Profile", "HbA1c", "CRP", "Homocysteine", "ECG", "Treadmill Test"] },
];

// ─── Icons ───────────────────────────────────────────────────────────────────
function SearchIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2.5" viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
  );
}
function ChevronRight({ active }) {
  return (
    <svg width="14" height="14" fill="none" stroke={active ? "#fff" : "#94a3b8"} strokeWidth="2" viewBox="0 0 24 24">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
const Icon = {
  TestTube: () => (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
      <path d="M8.5 2h7" /><path d="M14.5 16h-5" />
    </svg>
  ),
  Clock: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Home: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Check: () => (
    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Shield: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Tag: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  Beaker: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M4.5 3h15" /><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
      <path d="M6 14h12" />
    </svg>
  ),
  Cart: () => (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  Trash: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  Star: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Plus: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Minus: () => (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
};

// ─── Sidebar Checkbox ────────────────────────────────────────────────────────
function SidebarCheckbox({ checked }) {
  return (
    <span
      style={
        checked
          ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", border: "none" }
          : { background: "#fff", border: "1.5px solid #cbd5e1" }
      }
      className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-all"
    >
      {checked && (
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

// ─── Package Card ────────────────────────────────────────────────────────────
function PackageCard({ pkg, onAdd, inCart }) {
  const discount = Math.round(((pkg.mrp - pkg.price) / pkg.mrp) * 100);
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden
                    transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg
                    hover:shadow-cyan-100/50 hover:border-cyan-200/80 group">
      {/* Top gradient strip */}
      <div className="h-1.5 w-full"
           style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }} />

      <div className="p-3.5">
        {/* Badge row */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-cyan-700
                           bg-cyan-50 border border-cyan-200/60 rounded-full px-2 py-0.5">
            {pkg.testsCount} Tests Included
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700
                           bg-emerald-50 border border-emerald-200/60 rounded-full px-2 py-0.5">
            {discount}% OFF
          </span>
        </div>

        {/* Title */}
        <p className="text-[14px] font-bold text-slate-900 mb-1.5 leading-tight">{pkg.name}</p>

        {/* Includes */}
        <div className="flex flex-wrap gap-1 mb-2.5">
          {pkg.includes.slice(0, 4).map((t, i) => (
            <span key={i} className="text-[9px] font-medium text-slate-500 bg-slate-50
                                     border border-slate-100 rounded-full px-1.5 py-0.5">
              {t}
            </span>
          ))}
          {pkg.includes.length > 4 && (
            <span className="text-[9px] font-semibold text-cyan-600 bg-cyan-50
                             border border-cyan-100 rounded-full px-1.5 py-0.5">
              +{pkg.includes.length - 4} more
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 mb-2.5 text-[11px] text-slate-500">
          <span className="flex items-center gap-1"><Icon.Clock /> {pkg.reportHrs}hr report</span>
          <span className="flex items-center gap-1"><Icon.Home /> Home collection</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
          <div>
            <span className="text-base font-extrabold text-slate-900">₹{pkg.price.toLocaleString()}</span>
            <span className="text-[10px] text-slate-400 line-through ml-1.5">₹{pkg.mrp.toLocaleString()}</span>
          </div>
          <button
            onClick={() => onAdd(pkg)}
            style={inCart
              ? { background: "#ecfdf5", color: "#059669", border: "1.5px solid #a7f3d0" }
              : { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" }}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all
                       active:scale-95 shadow-sm"
          >
            {inCart ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Test Card ───────────────────────────────────────────────────────────────
function TestCard({ test, onAdd, inCart }) {
  const discount = Math.round(((test.mrp - test.price) / test.mrp) * 100);
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 flex flex-col gap-2
                    transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg
                    hover:shadow-cyan-100/50 hover:border-cyan-200/80">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-bold text-slate-900 leading-tight">{test.name}</p>
          <p className="text-[11px] text-cyan-600 font-semibold mt-0.5">{test.cat}</p>
        </div>
        {test.popular && (
          <span className="flex items-center gap-1 text-[9px] font-bold text-amber-700
                           bg-amber-50 border border-amber-200/60 rounded-full px-1.5 py-0.5
                           flex-shrink-0">
            <Icon.Star /> Popular
          </span>
        )}
      </div>

      {/* Info chips */}
      <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 mt-1">
        <span className="flex items-center gap-1 bg-slate-50 border border-slate-100
                         rounded-md px-2 py-0.5 font-medium">
          <Icon.Beaker /> {test.params} {test.params === 1 ? "Param" : "Params"}
        </span>
        <span className="flex items-center gap-1 bg-slate-50 border border-slate-100
                         rounded-md px-2 py-0.5 font-medium">
          <Icon.Clock /> Reports in {test.reportHrs}hrs
        </span>
        {test.homeCollection && (
          <span className="flex items-center gap-1 bg-emerald-50 border border-emerald-100
                           rounded-md px-2 py-0.5 font-medium text-emerald-600">
            <Icon.Home /> Home Collection
          </span>
        )}
      </div>

      {/* Price + CTA */}
      <div className="flex items-center justify-between pt-2.5 mt-auto border-t border-slate-100">
        <div className="flex items-baseline gap-1.5">
          <span className="text-base font-extrabold text-slate-900">₹{test.price}</span>
          <span className="text-[10px] text-slate-400 line-through">₹{test.mrp}</span>
          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50
                           rounded-full px-1.5 py-0.5">{discount}% off</span>
        </div>
        <button
          onClick={() => onAdd(test)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold
                     tracking-wide transition-all active:scale-95 border-2"
          style={inCart
            ? { background: "#ecfdf5", color: "#059669", borderColor: "#a7f3d0" }
            : { background: "#fff", color: "#0891b2", borderColor: "#06b6d4" }}
        >
          {inCart ? (
            <><Icon.Check /> Added</>
          ) : (
            <><Icon.Plus /> Add</>
          )}
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ══════════════════════════════════════════════════════════════════════════════
export default function LabTestsPage() {
  const [selectedCat, setSelectedCat]   = useState("all");
  const [catSearch, setCatSearch]        = useState("");
  const [testSearch, setTestSearch]      = useState("");
  const [cart, setCart]                  = useState([]);
  const [activeView, setActiveView]     = useState("tests"); // "tests" | "packages"

  const visibleCats = categories.filter(c =>
    c.toLowerCase().includes(catSearch.toLowerCase())
  );

  const filtered = useMemo(() => {
    let list = tests;
    if (selectedCat !== "all")
      list = list.filter(t => t.cat.toLowerCase() === selectedCat.toLowerCase());
    if (testSearch.trim()) {
      const q = testSearch.toLowerCase();
      list = list.filter(t =>
        t.name.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q)
      );
    }
    return list;
  }, [selectedCat, testSearch]);

  const cartIds = new Set(cart.map(c => c.id));
  const cartTotal = cart.reduce((s, c) => s + c.price, 0);
  const cartMrp   = cart.reduce((s, c) => s + c.mrp, 0);

  function toggleCart(item) {
    setCart(prev =>
      prev.find(c => c.id === item.id)
        ? prev.filter(c => c.id !== item.id)
        : [...prev, item]
    );
  }

  function handleSelectCat(val) {
    setSelectedCat(prev => (prev === val ? "all" : val));
  }

  const activeRowStyle = {
    background: "linear-gradient(to right,#06b6d4,#2563eb)",
    color: "#fff",
    fontWeight: 600,
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#f0f4f8" }}>
      <div className="flex" style={{ minHeight: "100vh" }}>

        {/* ── SIDEBAR ─────────────────────────────────────────────────────── */}
        <aside
          className="bg-white border-r border-slate-200/80 self-start shadow-sm shadow-slate-200/50"
          style={{ width: 280, minWidth: 280 }}
        >
          <div className="p-5">
            <p className="text-base font-bold text-slate-800 mb-4 tracking-tight">Test Categories</p>

            {/* Category search */}
            <div className="flex gap-2 mb-4">
              <input
                value={catSearch}
                onChange={e => setCatSearch(e.target.value)}
                placeholder="Search Categories"
                className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-xs outline-none
                           focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all
                           placeholder:text-slate-400"
              />
              <button
                className="w-10 h-10 flex items-center justify-center rounded-lg text-white
                           flex-shrink-0 shadow-md shadow-blue-200/40 transition-all
                           bg-gradient-to-r from-cyan-500 to-blue-600
                           hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg active:scale-95"
              >
                <SearchIcon size={15} color="#fff" />
              </button>
            </div>

            {/* All row */}
            <button
              onClick={() => setSelectedCat("all")}
              style={selectedCat === "all" ? activeRowStyle : {}}
              className={`w-full flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm mb-1
                          transition-all
                          ${selectedCat !== "all" ? "hover:bg-slate-50 text-slate-700" : ""}`}
            >
              <SidebarCheckbox checked={selectedCat === "all"} />
              <span className="flex-1 text-left">All Tests</span>
              <ChevronRight active={selectedCat === "all"} />
            </button>

            {/* Category list */}
            <div className="flex flex-col gap-0.5">
              {visibleCats.map(c => {
                const isActive = selectedCat === c;
                return (
                  <button
                    key={c}
                    onClick={() => handleSelectCat(c)}
                    style={isActive ? activeRowStyle : {}}
                    className={`w-full flex items-center gap-2.5 px-3 py-3 rounded-xl text-[13px]
                                transition-all
                                ${!isActive ? "hover:bg-slate-50 text-slate-600" : ""}`}
                  >
                    <SidebarCheckbox checked={isActive} />
                    <span className="flex-1 text-left">{c}</span>
                    <ChevronRight active={isActive} />
                  </button>
                );
              })}
            </div>

            {/* NABL badge */}
            <div className="mt-6 p-4 rounded-xl bg-emerald-50/80 border border-emerald-200/60">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-emerald-600
                                bg-emerald-100">
                  <Icon.Shield />
                </div>
                <p className="text-xs font-bold text-emerald-800">NABL Accredited Labs</p>
              </div>
              <p className="text-[11px] text-emerald-700/70 leading-relaxed">
                All tests processed in NABL certified laboratories ensuring highest accuracy and reliability.
              </p>
            </div>
          </div>
        </aside>

        {/* ── MAIN ────────────────────────────────────────────────────────── */}
        <main className="flex-1 min-w-0 p-6 flex flex-col gap-5">

          {/* Search + View Toggle */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              {/* View toggle */}
              <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
                {[
                  { key: "tests",    label: "Individual Tests" },
                  { key: "packages", label: "Health Packages" },
                ].map(v => (
                  <button
                    key={v.key}
                    onClick={() => setActiveView(v.key)}
                    style={activeView === v.key
                      ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" }
                      : {}}
                    className={`px-5 py-2 rounded-lg text-xs font-bold transition-all tracking-wide
                                ${activeView === v.key
                                  ? "shadow-md shadow-cyan-200/40"
                                  : "text-slate-500 hover:text-slate-700"}`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <input
                  value={testSearch}
                  onChange={e => setTestSearch(e.target.value)}
                  placeholder="Search tests..."
                  className="border border-slate-200 rounded-lg px-3 py-2.5 text-xs outline-none
                             focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all
                             w-48 placeholder:text-slate-400"
                />
                <button
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-white
                             flex-shrink-0 shadow-md shadow-blue-200/40 transition-all
                             bg-gradient-to-r from-cyan-500 to-blue-600
                             hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg active:scale-95"
                >
                  <SearchIcon size={15} color="#fff" />
                </button>
              </div>
            </div>
          </div>

          {/* ── Health Packages ────────────────────────────────────────────── */}
          {activeView === "packages" && (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100">
              <div className="flex justify-between items-center mb-5">
                <p className="text-base font-bold text-slate-900">Health Packages</p>
                <p className="text-sm text-slate-500">
                  <span className="font-bold text-cyan-600">{packages.length}</span> packages available
                </p>
              </div>
              <div className="grid gap-4"
                   style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
                {packages.map(pkg => (
                  <PackageCard
                    key={pkg.id}
                    pkg={pkg}
                    onAdd={toggleCart}
                    inCart={cartIds.has(pkg.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ── Individual Tests ───────────────────────────────────────────── */}
          {activeView === "tests" && (
            <>
              {/* Popular tests banner */}
              {selectedCat === "all" && !testSearch.trim() && (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100">
                  <div className="flex justify-between items-center mb-5">
                    <div className="flex items-center gap-2">
                      <Icon.Star />
                      <p className="text-base font-bold text-slate-900">Popular Tests</p>
                    </div>
                  </div>
                  <div className="grid gap-4"
                       style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
                    {tests.filter(t => t.popular).map(test => (
                      <TestCard
                        key={test.id}
                        test={test}
                        onAdd={toggleCart}
                        inCart={cartIds.has(test.id)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* All / Filtered tests */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100">
                <div className="flex justify-between items-center mb-5">
                  <p className="text-base font-bold text-slate-900">
                    {selectedCat === "all" ? "All Tests" : selectedCat}
                  </p>
                  <p className="text-sm text-slate-500">
                    <span className="font-bold text-cyan-600">{filtered.length}</span> tests found
                  </p>
                </div>
                {filtered.length > 0 ? (
                  <div className="grid gap-4"
                       style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
                    {filtered.map(test => (
                      <TestCard
                        key={test.id}
                        test={test}
                        onAdd={toggleCart}
                        inCart={cartIds.has(test.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center
                                    justify-center bg-slate-100 text-slate-400">
                      <Icon.TestTube />
                    </div>
                    <p className="text-sm text-slate-500 font-medium">No tests found.</p>
                    <p className="text-xs text-slate-400 mt-1">Try a different category or search term.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </main>

        {/* ── CART SIDEBAR ────────────────────────────────────────────────── */}
        {cart.length > 0 && (
          <aside
            className="bg-white border-l border-slate-200/80 self-start sticky top-0
                       shadow-sm shadow-slate-200/50 overflow-y-auto"
            style={{ width: 320, minWidth: 320, maxHeight: "100vh" }}
          >
            <div className="p-5">
              {/* Header */}
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                     style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}>
                  <Icon.Cart />
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900">Your Cart</p>
                  <p className="text-xs text-slate-400">{cart.length} {cart.length === 1 ? "item" : "items"}</p>
                </div>
              </div>

              {/* Cart items */}
              <div className="flex flex-col gap-2.5 mb-5">
                {cart.map(item => (
                  <div key={item.id}
                       className="flex items-center justify-between gap-2 bg-slate-50 rounded-xl
                                  border border-slate-100 px-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">{item.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">₹{item.price}</p>
                    </div>
                    <button
                      onClick={() => toggleCart(item)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400
                                 hover:bg-red-50 hover:text-red-500 transition-all flex-shrink-0"
                    >
                      <Icon.Trash />
                    </button>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="border-t border-slate-100 pt-4 mb-5">
                <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                  <span>Total MRP</span>
                  <span className="line-through">₹{cartMrp.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-emerald-600 font-semibold mb-3">
                  <span>You Save</span>
                  <span>₹{(cartMrp - cartTotal).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900">
                  <span>To Pay</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Home collection info */}
              <div className="flex items-center gap-2 bg-cyan-50/80 border border-cyan-200/60
                              rounded-xl px-3 py-2.5 mb-5">
                <div className="w-6 h-6 rounded-md flex items-center justify-center text-cyan-600
                                bg-cyan-100/80 flex-shrink-0">
                  <Icon.Home />
                </div>
                <p className="text-[11px] text-cyan-700 font-medium leading-relaxed">
                  Free home sample collection available for your selected tests.
                </p>
              </div>

              {/* Checkout */}
              <button
                className="w-full py-3.5 rounded-xl text-sm font-bold tracking-widest text-white
                           transition-all active:scale-[0.98] shadow-lg shadow-cyan-200/40
                           hover:shadow-xl hover:shadow-cyan-300/50"
                style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}
              >
                BOOK NOW
              </button>

              {/* Trust badges */}
              <div className="flex flex-col gap-2 mt-5 pt-4 border-t border-slate-100">
                {[
                  { icon: <Icon.Shield />, text: "100% Safe & Hygienic" },
                  { icon: <Icon.Clock />,  text: "Reports within 24 hours" },
                  { icon: <Icon.Home />,   text: "Certified Phlebotomists" },
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                    <span className="text-emerald-500">{b.icon}</span>
                    {b.text}
                  </div>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}