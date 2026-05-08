// @ts-nocheck
'use client';
import { Link } from "@/lib/router";
import { BedDouble, ClipboardList, Calendar, Utensils, LogOut, Shield, CheckCircle2 } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.09 } }),
};

const IPDHero = () => (
  <section className="relative pt-32 pb-24 px-6 lg:px-24 bg-white overflow-hidden min-h-[90vh] flex items-center">
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `linear-gradient(#2dd4bf 1px, transparent 1px), linear-gradient(to right, #2dd4bf 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="absolute top-0 right-0 w-175 h-175 bg-teal-50/80 rounded-full blur-3xl -translate-y-1/4 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-blue-50/80 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
    </div>
    <div className="relative z-10 container mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-teal-50 border border-teal-100 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
          <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">In-Patient Department</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          24/7 Care. <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-blue-600">Zero Errors.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
          Optimize bed occupancy, automate nursing stations, and streamline discharge summaries with a unified IPD suite.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/Signup" className="px-8 py-4 rounded-full bg-teal-600 text-white font-bold text-lg shadow-lg hover:bg-teal-700 transition-all hover:scale-105 text-center">Start Free Trial</Link>
          <button className="px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all">See Dashboard</button>
        </div>
      </div>

      <div className="relative h-130 flex items-center justify-center">
        <div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative w-full max-w-md">
          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl border-4 border-slate-800">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-700">
              <div>
                <h3 className="text-teal-400 font-bold text-sm tracking-wider">ICU WING B</h3>
                <p className="text-slate-400 text-xs">Real-time Bed Status</p>
              </div>
              <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">Live ●</div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { id: "B-01", status: "Occupied", vitals: "Stable", color: "bg-teal-900/50 border-teal-500/30 text-teal-400" },
                { id: "B-02", status: "Critical", vitals: "Alert", color: "bg-red-900/50 border-red-500/30 text-red-400" },
                { id: "B-03", status: "Discharging", vitals: "---", color: "bg-amber-900/50 border-amber-500/30 text-amber-400" },
                { id: "B-04", status: "Vacant", vitals: "Ready", color: "bg-slate-800 border-slate-700 text-slate-500" },
              ].map((bed) => (
                <div key={bed.id} className={`p-4 rounded-2xl border ${bed.color}`}>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-lg">{bed.id}</span>
                    <div className={`w-2 h-2 rounded-full ${bed.status === "Critical" ? "bg-red-500 animate-ping" : "bg-current"}`} />
                  </div>
                  <div className="text-xs font-medium opacity-80">{bed.status}</div>
                  <div className="text-[10px] uppercase tracking-wider mt-1 opacity-60">{bed.vitals}</div>
                </div>
              ))}
            </div>
            <div className="bg-slate-800 rounded-xl p-3 flex justify-between items-center text-xs text-slate-400">
              <span>Total Beds: <span className="text-white font-bold">120</span></span>
              <span>Available: <span className="text-teal-400 font-bold">18</span></span>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-teal-500/15 blur-[80px] -z-10 rounded-full" />
        </div>
      </div>
    </div>
  </section>
);

const features = [
  { title: "Bed Management", description: "Visual dashboard to track occupancy, maintenance, and allocation across all wards in real time.", icon: <BedDouble className="w-6 h-6" />, wide: true },
  { title: "Nursing Station", description: "Digital vitals charting, medication administration records (MAR), and shift handovers on tablet.", icon: <ClipboardList className="w-6 h-6" /> },
  { title: "OT Scheduling", description: "Manage operation theaters, surgeon availability, and equipment inventory with conflict detection.", icon: <Calendar className="w-6 h-6" /> },
  { title: "Diet & Nutrition", description: "Custom meal plans for patients based on diagnosis — integrated with the hospital kitchen.", icon: <Utensils className="w-6 h-6" /> },
  { title: "Discharge Summary", description: "Auto-generate discharge summaries with one click, reducing patient wait time by 50%.", icon: <LogOut className="w-6 h-6" /> },
  { title: "IPD Billing", description: "Live tracking of room charges, consumables, and doctor visits to prevent revenue leakage.", icon: <Shield className="w-6 h-6" /> },
];

const IPDFeatures = () => (
  <section className="py-24 px-6 lg:px-8 bg-white">
    <div className="max-w-7xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest border border-teal-100">IPD Features</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Complete ward control</h2>
        <p className="text-slate-500 text-lg">From admission to discharge, manage every aspect of the patient's stay without paper.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <div key={f.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.4} variants={fadeUp} className={`bg-slate-50 rounded-2xl p-7 border border-slate-100 hover:shadow-lg hover:-translate-y-0.5 transition-all ${f.wide ? "md:col-span-2" : ""}`}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-teal-50 text-teal-600">{f.icon}</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const InPatientFlow = () => {
  const steps = [
    { title: "Admission", desc: "Patient assigned a bed. Wristband generated. Insurance pre-auth initiated automatically.", time: "Day 1" },
    { title: "Care Plan", desc: "Doctor sets treatment protocol. Nurses receive real-time alerts for medication schedules.", time: "Day 1–2" },
    { title: "Daily Rounds", desc: "Vitals recorded on tablet. Lab reports auto-synced to patient file before each round.", time: "Daily" },
    { title: "OT & Procedures", desc: "Theatre bookings, consent forms and anaesthetic notes all managed in one workflow.", time: "As Needed" },
    { title: "Billing & Discharge", desc: "Final itemized bill generated instantly. Summary emailed to patient on exit.", time: "Exit Day" },
  ];
  return (
    <section className="py-24 px-6 lg:px-24 bg-white overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest">In-Patient Lifecycle</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Streamlined from admission to discharge</h2>
          <p className="text-lg text-slate-500 mb-12">Gbooks replaces paper charts with a unified digital workflow, ensuring no data is lost during shift changes.</p>
          <div className="relative border-l-2 border-slate-100 ml-4 space-y-10">
            {steps.map((s, i) => (
              <div key={i} className="relative pl-10">
                <div className="absolute -left-2.25 top-1 w-4 h-4 rounded-full bg-white border-4 border-teal-500" />
                <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded mb-2 inline-block">{s.time}</span>
                <h4 className="text-lg font-bold text-slate-900">{s.title}</h4>
                <p className="text-slate-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-full max-w-sm bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-800">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-700">
              <p className="text-teal-400 font-bold text-sm">PATIENT FILES</p>
              <p className="text-slate-400 text-xs">Ward: General · 12 Active</p>
            </div>
            {[
              { initials: "JD", name: "John Doe", bed: "Bed 102 · Post-Op Recovery", badge: "Stable", badgeColor: "text-green-400 bg-green-500/10" },
              { initials: "AS", name: "Alice Smith", bed: "Bed 104 · Dengue Treatment", badge: "Due Meds", badgeColor: "text-amber-400 bg-amber-500/10" },
              { initials: "RK", name: "Raj Kumar", bed: "Bed 108 · Observation", badge: "Discharge", badgeColor: "text-slate-400 bg-slate-700" },
            ].map((p) => (
              <div key={p.name} className="flex items-center gap-3 p-3 rounded-xl border border-slate-800 mb-2 last:mb-0">
                <div className="w-10 h-10 rounded-full bg-teal-700 flex items-center justify-center text-white font-bold text-sm">{p.initials}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="text-white font-bold text-sm">{p.name}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.badgeColor}`}>{p.badge}</span>
                  </div>
                  <p className="text-slate-500 text-[10px]">{p.bed}</p>
                </div>
              </div>
            ))}
            <button className="w-full mt-3 py-2.5 bg-teal-600 rounded-xl text-white font-bold text-sm">View All Patients</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ipdPlans = [
  {
    name: "Nursing Home",
    price: "₹3,999",
    period: "/month",
    description: "For nursing homes and small hospitals up to 30 beds.",
    features: ["Up to 30 Beds", "Admission & Discharge", "Nursing Station Charting", "Basic Billing", "Diet Orders", "Email Support"],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Hospital",
    price: "₹9,999",
    period: "/month",
    description: "For mid-size hospitals with up to 150 beds and OT facilities.",
    features: ["Up to 150 Beds", "OT & Procedure Scheduling", "Insurance & TPA Billing", "Medication Administration Records", "Discharge Summary Generator", "Ward & ICU Management", "Priority Support"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large hospital groups with unlimited beds and multi-campus operations.",
    features: ["Unlimited Beds & Wards", "Multi-Campus Management", "HL7/FHIR Integration", "NABH Compliance Reports", "Custom Consent Forms", "Dedicated Implementation Team", "24/7 Support"],
    cta: "Contact Sales",
    popular: false,
  },
];

const IPDPricing = () => (
  <section className="py-24 px-6 lg:px-8 bg-slate-50 border-y border-slate-100">
    <div className="max-w-5xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest border border-teal-100">Hospital / IPD Pricing</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Simple, transparent pricing</h2>
        <p className="text-slate-500">No per-bed charges. No hidden setup fees. Cancel anytime.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 items-start">
        {ipdPlans.map((plan, i) => (
          <div key={plan.name} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.2} variants={fadeUp}
            className={`relative rounded-2xl p-8 ${plan.popular ? "bg-teal-600 text-white shadow-2xl shadow-teal-200 scale-105" : "bg-white border border-slate-200 shadow-sm"}`}>
            {plan.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white text-teal-600 text-xs font-extrabold shadow-lg">Most Popular</span>
            )}
            <h3 className={`font-extrabold text-xl mb-1 ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.name}</h3>
            <p className={`text-xs mb-6 ${plan.popular ? "text-teal-100" : "text-slate-400"}`}>{plan.description}</p>
            <div className="flex items-baseline gap-1 mb-7">
              <span className={`text-4xl font-extrabold ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.price}</span>
              {plan.period && <span className={`text-sm ${plan.popular ? "text-teal-100" : "text-slate-400"}`}>{plan.period}</span>}
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.popular ? "text-teal-50" : "text-slate-600"}`}>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? "text-white" : "text-teal-500"}`} />
                  {f}
                </li>
              ))}
            </ul>
            <Link href={plan.cta === "Contact Sales" ? "/Partner" : "/Signup"}
              className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all ${plan.popular ? "bg-white text-teal-600 hover:bg-teal-50" : "bg-teal-600 text-white hover:bg-teal-700"}`}>
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
      <p className="text-center text-slate-400 text-sm mt-8">All plans include a 14-day free trial · No credit card required</p>
    </div>
  </section>
);

const IPDCTA = () => (
  <section className="py-24 mx-4 md:mx-12 lg:mx-24 mb-24">
    <div className="relative w-full rounded-[3rem] bg-teal-900 overflow-hidden shadow-2xl shadow-teal-900/40">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="container mx-auto px-6 py-24 relative z-10 text-center">
        <div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Optimize your in-patient care</h2>
          <p className="text-teal-100 text-lg mb-10 max-w-2xl mx-auto">Reduce administrative burden on nurses and improve patient outcomes with Gbooks IPD module.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/Signup" className="px-10 py-5 rounded-full bg-white text-teal-900 font-bold text-lg hover:bg-teal-50 transition-colors shadow-2xl text-center">Start Free — No Credit Card</Link>
            <button className="px-10 py-5 rounded-full border border-teal-400/50 text-white font-bold text-lg hover:bg-teal-800 transition-colors">Book a Demo</button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function IPDPage() {
  return (
    <main className="bg-white min-h-screen">
      <IPDHero />
      <IPDFeatures />
      <InPatientFlow />
      <IPDPricing />
      <IPDCTA />
    </main>
  );
}
