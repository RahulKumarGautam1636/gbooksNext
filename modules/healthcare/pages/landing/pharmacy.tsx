// @ts-nocheck
'use client';
import { Link } from "@/lib/router";
import { Pill, AlertTriangle, Scan, Truck, Shield, Store, CheckCircle2 } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.09 } }),
};

const PharmacyHero = () => (
  <section className="relative pt-32 pb-24 px-6 lg:px-24 bg-white overflow-hidden min-h-[90vh] flex items-center">
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `linear-gradient(#2dd4bf 1px, transparent 1px), linear-gradient(to right, #2dd4bf 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="absolute top-0 right-0 w-175 h-175 bg-orange-50/80 rounded-full blur-3xl -translate-y-1/4 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-teal-50/80 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
    </div>
    <div className="relative z-10 container mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-orange-50 border border-orange-100 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-xs font-bold text-orange-700 uppercase tracking-widest">Pharmacy Module</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          Zero Expiry. <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-teal-600">Smart Inventory.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
          Manage medicine stocks with AI-driven expiry alerts, automated re-ordering, and lightning-fast dispensing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/Signup" className="px-8 py-4 rounded-full bg-orange-600 text-white font-bold text-lg shadow-lg hover:bg-orange-700 transition-all hover:scale-105 text-center">Start Free Trial</Link>
          <button className="px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all">Live Demo</button>
        </div>
      </div>

      <div className="relative h-130 flex items-center justify-center">
        <div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative w-full max-w-md">
          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl border-4 border-slate-800">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-700">
              <div>
                <h3 className="text-orange-400 font-bold text-sm tracking-wider">CENTRAL PHARMACY</h3>
                <p className="text-slate-400 text-xs">Inventory Status · Live</p>
              </div>
              <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">Live ●</div>
            </div>
            <div className="space-y-3 mb-4">
              {[
                { name: "Paracetamol 500mg", batch: "#8829 · Exp: 2027", qty: "4,500 units", pct: 80, color: "bg-teal-500", qcolor: "text-teal-400" },
                { name: "Amoxicillin 250mg", batch: "#1029 · Exp: 2025", qty: "120 units", pct: 30, color: "bg-amber-500", qcolor: "text-amber-400" },
                { name: "Insulin Glargine", batch: "LOW STOCK ALERT", qty: "5 units", pct: 10, color: "bg-red-500", qcolor: "text-red-400" },
              ].map((item) => (
                <div key={item.name} className={`p-3 rounded-xl border flex justify-between items-center ${item.pct <= 10 ? "bg-red-900/20 border-red-500/30" : "bg-slate-800/50 border-slate-700"}`}>
                  <div>
                    <p className="text-white font-bold text-sm">{item.name}</p>
                    <p className={`text-[10px] ${item.pct <= 10 ? "text-red-300 font-bold" : "text-slate-500"}`}>{item.batch}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-sm ${item.qcolor}`}>{item.qty}</p>
                    <div className="w-16 h-1.5 bg-slate-700 rounded-full mt-1 overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full ${item.pct <= 10 ? "animate-pulse" : ""}`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-2.5 bg-orange-600 rounded-xl text-white font-bold text-sm">Generate Purchase Order</button>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-orange-500/15 blur-[80px] -z-10 rounded-full" />
        </div>
      </div>
    </div>
  </section>
);

const features = [
  { title: "E-Prescription Sync", description: "Doctor's prescriptions appear instantly on the pharmacist's screen. Zero manual entry, zero miscommunication.", icon: <Pill className="w-6 h-6" />, wide: true },
  { title: "Expiry Management", description: "FIFO logic ensures older stock is dispensed first. Automated expiry alerts 60 days in advance.", icon: <AlertTriangle className="w-6 h-6" /> },
  { title: "Barcode Scanning", description: "Compatible with all standard barcode and QR scanners for lightning-fast billing and stock updates.", icon: <Scan className="w-6 h-6" /> },
  { title: "Supplier Portal", description: "Manage purchase orders, track deliveries, and handle vendor payments in one place.", icon: <Truck className="w-6 h-6" /> },
  { title: "Narcotic Control", description: "Strict tracking and detailed audit logs for controlled substances — Schedule H & H1 compliance.", icon: <Shield className="w-6 h-6" /> },
  { title: "Multi-Store Sync", description: "Centralized inventory view across multiple pharmacy branches with inter-store transfer management.", icon: <Store className="w-6 h-6" /> },
];

const PharmacyFeatures = () => (
  <section className="py-24 px-6 lg:px-8 bg-white">
    <div className="max-w-7xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-orange-50 text-orange-700 text-xs font-bold uppercase tracking-widest border border-orange-100">Pharmacy Features</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Complete Pharmacy OS</h2>
        <p className="text-slate-500 text-lg">Built for speed, accuracy, and compliance. Prevent revenue leakage effortlessly.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <div key={f.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.4} variants={fadeUp} className={`bg-slate-50 rounded-2xl p-7 border border-slate-100 hover:shadow-lg hover:-translate-y-0.5 transition-all ${f.wide ? "md:col-span-2" : ""}`}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-orange-50 text-orange-600">{f.icon}</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PrescriptionFlow = () => {
  const steps = [
    { title: "Digital Rx Received", desc: "Doctor sends prescription directly to the pharmacy queue — appears on pharmacist screen instantly.", time: "Step 1" },
    { title: "Inventory Check", desc: "System auto-checks stock availability, batch numbers, and expiry before dispensing.", time: "Step 2" },
    { title: "Picking & Labeling", desc: "Pharmacist picks items. System generates patient-specific dosage labels via printer.", time: "Step 3" },
    { title: "Drug Interaction Check", desc: "AI cross-checks the prescription against patient allergies and existing medications.", time: "Step 4" },
    { title: "Handover & Bill", desc: "Final pharmacist verification. Bill created automatically and synced to hospital billing.", time: "Step 5" },
  ];
  return (
    <section className="py-24 px-6 lg:px-24 bg-white overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-orange-50 text-orange-700 text-xs font-bold uppercase tracking-widest">Dispensing Workflow</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Error-free dispensing in 5 steps</h2>
          <p className="text-lg text-slate-500 mb-12">Eliminate medication errors with our digital verification workflow — built for high-volume hospital pharmacies.</p>
          <div className="relative border-l-2 border-slate-100 ml-4 space-y-10">
            {steps.map((s, i) => (
              <div key={i} className="relative pl-10">
                <div className="absolute -left-2.25 top-1 w-4 h-4 rounded-full bg-white border-4 border-orange-500" />
                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded mb-2 inline-block">{s.time}</span>
                <h4 className="text-lg font-bold text-slate-900">{s.title}</h4>
                <p className="text-slate-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-full max-w-sm bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-800">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-700">
              <p className="text-orange-400 font-bold text-sm">ORDER #4022</p>
              <span className="text-green-400 text-xs font-bold">Rx Verified</span>
            </div>
            <p className="text-slate-400 text-xs mb-3">Patient: Sarah Jenkins (OPD)</p>
            <div className="space-y-2 mb-4">
              {[
                { icon: "💊", name: "Amoxicillin 500mg", dose: "1 Strip · 2x Daily", price: "₹120" },
                { icon: "🧴", name: "Cough Syrup 100ml", dose: "1 Bottle · Nightly", price: "₹85" },
                { icon: "💊", name: "Paracetamol 650mg", dose: "2 Strips · SOS", price: "₹60" },
              ].map((m) => (
                <div key={m.name} className="flex items-center justify-between bg-slate-800/60 px-3 py-2.5 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{m.icon}</span>
                    <div>
                      <p className="text-slate-200 text-xs font-semibold">{m.name}</p>
                      <p className="text-slate-500 text-[10px]">{m.dose}</p>
                    </div>
                  </div>
                  <p className="text-teal-400 font-bold text-sm">{m.price}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between mb-3 text-sm">
              <span className="text-slate-400">Total Amount</span>
              <span className="text-white font-black">₹265.00</span>
            </div>
            <button className="w-full py-2.5 bg-orange-600 rounded-xl text-white font-bold text-sm">Print Label & Bill</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const pharmacyPlans = [
  {
    name: "Standalone",
    price: "₹1,499",
    period: "/month",
    description: "For independent pharmacies and single-counter dispensaries.",
    features: ["1 Dispensing Counter", "Inventory Management", "Expiry & Low-Stock Alerts", "GST Billing", "Barcode Scanning", "Email Support"],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Hospital Pharmacy",
    price: "₹3,999",
    period: "/month",
    description: "For hospital pharmacies integrated with OPD and IPD modules.",
    features: ["Unlimited Counters", "Prescription-Linked Dispensing", "Drug Interaction Alerts", "Supplier POs & GRN", "Batch & Serial Tracking", "Return & Expiry Management", "Priority Support"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For pharmacy chains and multi-location hospital groups.",
    features: ["Multi-Branch Inventory", "Central Purchase Management", "Franchise Reporting", "API Integration", "Custom Label Printing", "Dedicated Account Manager", "24/7 Support"],
    cta: "Contact Sales",
    popular: false,
  },
];

const PharmacyPricing = () => (
  <section className="py-24 px-6 lg:px-8 bg-slate-50 border-y border-slate-100">
    <div className="max-w-5xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest border border-teal-100">Pharmacy Pricing</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Simple, transparent pricing</h2>
        <p className="text-slate-500">No per-transaction fees. No hidden charges. Cancel anytime.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 items-start">
        {pharmacyPlans.map((plan, i) => (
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

const PharmacyCTA = () => (
  <section className="py-24 mx-4 md:mx-12 lg:mx-24 mb-24">
    <div className="relative w-full rounded-[3rem] bg-teal-900 overflow-hidden shadow-2xl shadow-teal-900/40">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="container mx-auto px-6 py-24 relative z-10 text-center">
        <div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Optimize your inventory today</h2>
          <p className="text-teal-100 text-lg mb-10 max-w-2xl mx-auto">Reduce medicine wastage by 20% and speed up dispensing with Gbooks Pharmacy module.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/Signup" className="px-10 py-5 rounded-full bg-white text-teal-900 font-bold text-lg hover:bg-teal-50 transition-colors shadow-2xl text-center">Start Free — No Credit Card</Link>
            <button className="px-10 py-5 rounded-full border border-teal-400/50 text-white font-bold text-lg hover:bg-teal-800 transition-colors">Schedule a Demo</button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function PharmacyPage() {
  return (
    <main className="bg-white min-h-screen">
      <PharmacyHero />
      <PharmacyFeatures />
      <PrescriptionFlow />
      <PharmacyPricing />
      <PharmacyCTA />
    </main>
  );
}
