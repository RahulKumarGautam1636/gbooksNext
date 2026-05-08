// @ts-nocheck
'use client';
import React, { useState, useEffect } from "react";
import { Link } from "@/lib/router";
import { Barcode, Server, CheckSquare, FileText, Activity, Microscope, CheckCircle2 } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.09 } }),
};

const LabHero = () => (
  <section className="relative pt-32 pb-24 px-6 lg:px-24 bg-white overflow-hidden min-h-[90vh] flex items-center">
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `linear-gradient(#f472b6 1px, transparent 1px), linear-gradient(to right, #f472b6 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="absolute top-0 right-0 w-175 h-175 bg-pink-50/80 rounded-full blur-3xl -translate-y-1/4 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-teal-50/80 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
    </div>
    <div className="relative z-10 container mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-pink-50 border border-pink-100 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-pink-500 animate-pulse" />
          <span className="text-xs font-bold text-pink-700 uppercase tracking-widest">Laboratory & Pathology</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          Precision <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-pink-500 to-teal-500">Diagnostics.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
          A comprehensive Laboratory Information System (LIS). Automate sample tracking, analyzer interfacing, and report delivery with zero errors.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/Signup" className="px-8 py-4 rounded-full bg-pink-600 text-white font-bold text-lg shadow-lg hover:bg-pink-700 transition-all hover:scale-105 text-center">Start Free Trial</Link>
          <button className="px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all">Device Integrations</button>
        </div>
      </div>

      <div className="relative h-130 flex items-center justify-center">
        <div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative w-full max-w-md">
          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl border-4 border-slate-800">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-700">
              <div>
                <h3 className="text-pink-400 font-bold text-sm tracking-wider">MAIN PATHOLOGY LAB</h3>
                <p className="text-slate-400 text-xs">Today&apos;s Throughput</p>
              </div>
              <Microscope className="w-5 h-5 text-pink-400" />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: "Samples Received", value: "1,248", pct: 80, color: "bg-blue-500" },
                { label: "Pending Analysis", value: "42", pct: 20, color: "bg-pink-500 animate-pulse" },
              ].map((s) => (
                <div key={s.label} className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                  <p className="text-slate-400 text-xs mb-1">{s.label}</p>
                  <p className="text-2xl font-black text-white">{s.value}</p>
                  <div className="w-full h-1 bg-slate-700 rounded-full mt-3">
                    <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {[
                { id: "SMP-9022", test: "CBC / Hemogram", status: "Processing", color: "text-amber-400" },
                { id: "SMP-9023", test: "Lipid Profile", status: "Completed", color: "text-green-400" },
                { id: "SMP-9024", test: "Thyroid (TSH)", status: "Completed", color: "text-green-400" },
              ].map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 rounded-xl bg-slate-800 border border-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🧪</span>
                    <div>
                      <p className="text-sm font-bold text-white">{item.test}</p>
                      <p className="text-[10px] text-slate-500">{item.id}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold ${item.color}`}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-pink-500/15 blur-[80px] -z-10 rounded-full" />
        </div>
      </div>
    </div>
  </section>
);

const features = [
  { title: "Sample Tracking", description: "Barcoded vials ensure 100% accurate sample identification from collection to disposal — zero mix-ups.", icon: <Barcode className="w-6 h-6" />, wide: true },
  { title: "Analyzer Interfacing", description: "Uni-directional and bi-directional interfacing with Sysmex, Roche, Abbott, and other analyzers.", icon: <Server className="w-6 h-6" /> },
  { title: "Auto-Verification", description: "Set normal ranges for auto-approval of routine reports, letting pathologists focus on critical cases.", icon: <CheckSquare className="w-6 h-6" /> },
  { title: "Instant Reporting", description: "SMS and email reports dispatched to patients and referring doctors immediately upon verification.", icon: <FileText className="w-6 h-6" /> },
  { title: "QC Management", description: "Internal Levey-Jennings quality control charts to monitor equipment accuracy and flag drift.", icon: <Activity className="w-6 h-6" /> },
  { title: "Outsource Management", description: "Track samples sent to external reference labs and seamlessly merge reports into the patient record.", icon: <Microscope className="w-6 h-6" /> },
];

const LabFeatures = () => (
  <section className="py-24 px-6 lg:px-8 bg-white">
    <div className="max-w-7xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-pink-50 text-pink-700 text-xs font-bold uppercase tracking-widest border border-pink-100">Laboratory Features</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Smart Laboratory OS</h2>
        <p className="text-slate-500 text-lg">Built for speed, accuracy, and high-volume processing — from clinics to NABL-accredited labs.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <div key={f.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.4} variants={fadeUp} className={`bg-slate-50 rounded-2xl p-7 border border-slate-100 hover:shadow-lg hover:-translate-y-0.5 transition-all ${f.wide ? "md:col-span-2" : ""}`}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-pink-50 text-pink-600">{f.icon}</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SampleJourney = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { title: "Sample Collection", desc: "Phlebotomist scans barcode. Sample registered in LIS with patient ID, test, and priority.", time: "Step 1" },
    { title: "Analyzer Processing", desc: "Sample loaded into interfaced analyzer. Results flow directly into LIS — no manual entry.", time: "Step 2" },
    { title: "Pathologist Verification", desc: "AI flags critical values. Pathologist reviews and digitally signs the report.", time: "Step 3" },
    { title: "Report Dispatch", desc: "Report PDF generated and emailed to patient and referring doctor simultaneously.", time: "Step 4" },
  ];
  return (
    <section className="py-24 px-6 lg:px-24 bg-white overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-pink-50 text-pink-700 text-xs font-bold uppercase tracking-widest">Sample Lifecycle</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Trace every drop</h2>
          <p className="text-lg text-slate-500 mb-12">End-to-end sample tracking prevents mix-ups and ensures rapid turnaround times (TAT) every time.</p>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={i} className={`relative p-6 rounded-2xl border transition-all duration-500 ${activeStep === i ? "bg-pink-50 border-pink-200 shadow-md scale-105" : "bg-white border-slate-100 opacity-60"}`}>
                <div className="flex justify-between items-center mb-2">
                  <h4 className={`text-lg font-bold ${activeStep === i ? "text-pink-900" : "text-slate-700"}`}>{step.title}</h4>
                  <span className="text-xs font-bold text-pink-600 bg-pink-100 px-2 py-0.5 rounded">{step.time}</span>
                </div>
                <p className="text-slate-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <div className="w-full max-w-sm bg-slate-900 rounded-3xl p-5 shadow-2xl border border-slate-800 relative overflow-hidden">
            <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-700">
              <p className="text-pink-400 font-bold text-sm">PATHOLOGY REPORT</p>
              <span className="text-slate-400 text-xs">Ref: #SMP-9022</span>
            </div>
            <div className="bg-slate-800 rounded-xl p-3 mb-3">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-slate-400">Patient</span><span className="text-white font-semibold">John Doe</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Referred By</span><span className="text-white font-semibold">Dr. S. Miller</span>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase border-b border-slate-700 pb-1">
                <span>Test</span><span>Result</span><span>Range</span>
              </div>
              {[
                { test: "Hemoglobin", result: "14.2 g/dL", range: "13–17", ok: true },
                { test: "WBC Count", result: "7,800 /cmm", range: "4k–11k", ok: true },
                { test: "Platelet", result: "250,000", range: "150k–450k", ok: true },
              ].map((r) => (
                <div key={r.test} className="flex justify-between text-xs items-center">
                  <span className="text-slate-400">{r.test}</span>
                  <span className={`font-bold ${r.ok ? "text-green-400" : "text-red-400"}`}>{r.result}</span>
                  <span className="text-slate-500">{r.range}</span>
                </div>
              ))}
            </div>
            <button className="w-full py-2.5 bg-pink-600 rounded-xl text-white font-bold text-sm">Send Report to Patient</button>
            {activeStep === 1 && (
              <div initial={{ top: 0 }} animate={{ top: "100%" }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="absolute left-0 w-full h-1 bg-pink-400/50 shadow-[0_0_20px_rgba(236,72,153,0.5)] z-20" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const labPlans = [
  {
    name: "Diagnostic Centre",
    price: "₹1,999",
    period: "/month",
    description: "For standalone diagnostic centres and collection points.",
    features: ["Up to 50 Tests/Day", "Sample Barcode Tracking", "Auto Report Generation", "WhatsApp Report Delivery", "Basic Billing", "Email Support"],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Hospital Lab",
    price: "₹4,499",
    period: "/month",
    description: "For hospital-integrated labs with OPD/IPD test ordering.",
    features: ["Unlimited Tests/Day", "OPD & IPD Integration", "Critical Value Alerts", "Reference Range Flags", "NABL Audit Trail", "Analyser Interface (HL7)", "Priority Support"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For multi-lab networks, chains and reference laboratories.",
    features: ["Multi-Lab Management", "Central Result Repository", "Franchise Reporting", "Custom Report Templates", "LIS/HIS API Integration", "Dedicated Implementation", "24/7 Support"],
    cta: "Contact Sales",
    popular: false,
  },
];

const LabPricing = () => (
  <section className="py-24 px-6 lg:px-8 bg-slate-50 border-y border-slate-100">
    <div className="max-w-5xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-pink-50 text-pink-700 text-xs font-bold uppercase tracking-widest border border-pink-100">Lab Pricing</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Simple, transparent pricing</h2>
        <p className="text-slate-500">No per-test charges. No setup fees. Cancel anytime.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 items-start">
        {labPlans.map((plan, i) => (
          <div key={plan.name} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.2} variants={fadeUp}
            className={`relative rounded-2xl p-8 ${plan.popular ? "bg-pink-600 text-white shadow-2xl shadow-pink-200 scale-105" : "bg-white border border-slate-200 shadow-sm"}`}>
            {plan.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white text-pink-600 text-xs font-extrabold shadow-lg">Most Popular</span>
            )}
            <h3 className={`font-extrabold text-xl mb-1 ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.name}</h3>
            <p className={`text-xs mb-6 ${plan.popular ? "text-pink-100" : "text-slate-400"}`}>{plan.description}</p>
            <div className="flex items-baseline gap-1 mb-7">
              <span className={`text-4xl font-extrabold ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.price}</span>
              {plan.period && <span className={`text-sm ${plan.popular ? "text-pink-100" : "text-slate-400"}`}>{plan.period}</span>}
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.popular ? "text-pink-50" : "text-slate-600"}`}>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? "text-white" : "text-pink-500"}`} />
                  {f}
                </li>
              ))}
            </ul>
            <Link href={plan.cta === "Contact Sales" ? "/Partner" : "/Signup"}
              className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all ${plan.popular ? "bg-white text-pink-600 hover:bg-pink-50" : "bg-pink-600 text-white hover:bg-pink-700"}`}>
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>
      <p className="text-center text-slate-400 text-sm mt-8">All plans include a 14-day free trial · No credit card required</p>
    </div>
  </section>
);

const LabCTA = () => (
  <section className="py-24 mx-4 md:mx-12 lg:mx-24 mb-24">
    <div className="relative w-full rounded-[3rem] bg-pink-900 overflow-hidden shadow-2xl shadow-pink-900/40">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="container mx-auto px-6 py-24 relative z-10 text-center">
        <div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Upgrade your lab efficiency</h2>
          <p className="text-pink-100 text-lg mb-10 max-w-2xl mx-auto">Deliver faster, accurate results and grow your diagnostic business with Gbooks LIS.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/Signup" className="px-10 py-5 rounded-full bg-white text-pink-900 font-bold text-lg hover:bg-pink-50 transition-colors shadow-2xl text-center">Start Free — No Credit Card</Link>
            <button className="px-10 py-5 rounded-full border border-pink-400/50 text-white font-bold text-lg hover:bg-pink-800 transition-colors">System Specs</button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function LaboratoryPage() {
  return (
    <main className="bg-white min-h-screen">
      <LabHero />
      <LabFeatures />
      <SampleJourney />
      <LabPricing />
      <LabCTA />
    </main>
  );
}
