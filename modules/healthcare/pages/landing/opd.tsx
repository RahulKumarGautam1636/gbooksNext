// @ts-nocheck
'use client';
import React from "react";
// import { motion } from "framer-motion";
import { Calendar, UserPlus, FileText, Activity, Monitor, CreditCard, CheckCircle2 } from "lucide-react";
import { Link } from "@/lib/router";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeUp: any = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.09 } }),
};

const OPDHero = () => (
  <section className="relative pt-6 pb-10 px-6 lg:px-24 bg-white overflow-hidden min-h-[90vh] flex items-center">
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 opacity-[0.3]" style={{ backgroundImage: `linear-gradient(#2dd4bf 1px, transparent 1px), linear-gradient(to right, #2dd4bf 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="absolute top-0 right-0 w-175 h-175 bg-teal-50/80 rounded-full blur-3xl -translate-y-1/4 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-blue-50/80 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
    </div>
    <div className="relative z-10 container mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-teal-50 border border-teal-100 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
          <span className="text-xs font-bold text-teal-700 uppercase tracking-widest">OPD Module</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          Wait Less. <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-blue-600">Care More.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
          Streamline your Outpatient Department with smart queue management, paperless prescriptions, and rapid check-ins.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/Signup" className="px-8 py-4 rounded-full bg-teal-600 text-white font-bold text-lg shadow-lg hover:bg-teal-700 transition-all hover:scale-105 text-center">Start Free Trial</Link>
          <button className="px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all">Watch Demo</button>
        </div>
      </div>

      <div className="relative h-130 flex items-center justify-center">
        <div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative w-full max-w-md">
          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl border-4 border-slate-800">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-700">
              <div>
                <h3 className="text-teal-400 font-bold text-sm tracking-wider">OPD HALL A</h3>
                <p className="text-slate-400 text-xs">Live Token Status</p>
              </div>
              <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full animate-pulse">Operational</div>
            </div>
            <div className="bg-slate-800 rounded-2xl p-6 text-center mb-4 border border-slate-700">
              <div className="text-slate-400 text-xs uppercase mb-2">Serving Token</div>
              <div className="text-6xl font-black text-white mb-2">A-104</div>
              <div className="text-teal-400 font-bold">Dr. Sarah Jenkins</div>
              <div className="text-slate-500 text-xs">General Medicine • Room 3</div>
            </div>
            <div className="space-y-2">
              {["A-105", "A-106", "A-107"].map((token, i) => (
                <div key={i} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center text-xs font-bold">{i + 1}</div>
                    <span className="text-slate-300 font-bold">{token}</span>
                  </div>
                  <span className="text-xs text-slate-500">~{10 + i * 15} mins</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-teal-500/15 blur-[80px] -z-10 rounded-full" />
        </div>
      </div>
    </div>
  </section>
);

const features = [
  { title: "Smart Scheduling", description: "AI-powered calendar that prevents double bookings and optimizes doctor availability across departments.", icon: <Calendar className="w-6 h-6" />, wide: true },
  { title: "Quick Registration", description: "Scan existing patient IDs or QR codes for 10-second check-ins at the front desk.", icon: <UserPlus className="w-6 h-6" /> },
  { title: "E-Prescriptions", description: "Digital Rx sent directly to the pharmacy and patient's mobile app — zero paper.", icon: <FileText className="w-6 h-6" /> },
  { title: "Vitals Tracking", description: "Record BP, BMI, and temperature directly into the EMR history from any device.", icon: <Activity className="w-6 h-6" /> },
  { title: "Queue Display", description: "Cast live token status to waiting room TVs via Chromecast or Apple TV.", icon: <Monitor className="w-6 h-6" /> },
  { title: "Auto-Billing", description: "Consultation fees and procedure charges are invoiced automatically at checkout.", icon: <CreditCard className="w-6 h-6" /> },
];

const OPDFeatures = () => (
  <section className="py-24 px-6 lg:px-8 bg-white">
    <div className="max-w-7xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center max-w-2xl mx-auto mb-16">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest border border-teal-100">OPD Features</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Optimized for speed and care</h2>
        <p className="text-slate-500 text-lg">Handle high patient volumes without the chaos. Tools designed for busy front desks and doctors.</p>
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

const PatientFlow = () => {
  const steps = [
    { title: "Online Booking", desc: "Patient books a slot via the hospital app or website. Confirmation SMS sent instantly.", time: "10:00 AM" },
    { title: "Kiosk Check-in", desc: "Patient arrives and gets a digital token from the lobby kiosk — no queues at the desk.", time: "10:15 AM" },
    { title: "Vitals & History", desc: "Nurse records vitals which auto-sync to the doctor's screen before consultation.", time: "10:20 AM" },
    { title: "Consultation", desc: "Doctor reviews EMR, diagnoses, and prescribes digitally. Labs ordered in one click.", time: "10:30 AM" },
    { title: "Pharmacy & Exit", desc: "Meds are ready at the counter. Bill is auto-settled. Patient exits in minutes.", time: "10:45 AM" },
  ];
  return (
    <section className="py-24 px-6 lg:px-24 bg-white overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest">Patient Flow</span>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">The paperless visit</h2>
          <p className="text-lg text-slate-500 mb-12">See how Gbooks transforms a chaotic 2-hour wait into a smooth 45-minute experience.</p>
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
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-700">
              <p className="text-teal-400 font-bold text-sm">DOCTOR PORTAL</p>
              <p className="text-slate-400 text-xs">Token A-104 · In Cabin</p>
            </div>
            <div className="bg-slate-800 rounded-2xl p-4 mb-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-teal-700 flex items-center justify-center text-white font-bold">JD</div>
                <div>
                  <p className="text-white font-bold text-sm">John Doe (34/M)</p>
                  <p className="text-slate-400 text-xs">ID: #99283 · Blood: O+</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[{ l: "BP", v: "120/80" }, { l: "Temp", v: "98.6°F" }, { l: "Weight", v: "78kg" }].map((s) => (
                  <div key={s.l} className="bg-slate-700/50 p-2 rounded text-center">
                    <p className="text-[10px] text-slate-400">{s.l}</p>
                    <p className="text-white font-bold text-sm">{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-lg p-3 min-h-16">
                <p className="text-slate-400 text-xs italic mb-2">Prescription / Notes...</p>
                <div className="space-y-1.5">
                  <div className="h-2 w-3/4 bg-slate-100 rounded" />
                  <div className="h-2 w-1/2 bg-slate-100 rounded" />
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-2.5 bg-teal-600 rounded-xl text-white font-bold text-sm">Save & Next</button>
              <button className="flex-1 py-2.5 bg-slate-800 rounded-xl text-slate-300 font-bold text-sm">Order Lab</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const opdPlans = [
  {
    name: "Clinic",
    price: "₹1,999",
    period: "/month",
    description: "For small clinics & polyclinics with up to 3 doctors.",
    features: ["Up to 3 Doctors", "100 Patients/Day", "Smart Queue & Token", "E-Prescriptions", "Basic Billing", "Email Support"],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Hospital OPD",
    price: "₹4,999",
    period: "/month",
    description: "For multi-specialty hospitals with high patient volumes.",
    features: ["Unlimited Doctors", "Unlimited Patients", "Multi-Room Scheduling", "Vitals & EMR Integration", "Insurance Billing", "WhatsApp Reminders", "Priority Support"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For hospital chains and multi-branch OPD networks.",
    features: ["Unlimited Branches", "Central Patient Registry", "Custom Workflows", "API & HIS Integration", "Analytics Dashboard", "Dedicated Account Manager", "24/7 Support"],
    cta: "Contact Sales",
    popular: false,
  },
];

const OPDPricing = () => (
  <section className="py-24 px-6 lg:px-8 bg-slate-50 border-y border-slate-100">
    <div className="max-w-5xl mx-auto">
      <div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest border border-teal-100">OPD Pricing</span>
        <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Simple, transparent pricing</h2>
        <p className="text-slate-500">No setup fees. No per-patient charges. Cancel anytime.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 items-start">
        {opdPlans.map((plan, i) => (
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

const OPDCTA = () => (
  <section className="py-24 mx-4 md:mx-12 lg:mx-24 mb-24">
    <div className="relative w-full rounded-[3rem] bg-teal-900 overflow-hidden shadow-2xl shadow-teal-900/40">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
      <div className="container mx-auto px-6 py-24 relative z-10 text-center">
        <div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
          <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Ready to clear the lobby?</h2>
          <p className="text-teal-100 text-lg mb-10 max-w-2xl mx-auto">Implement Gbooks OPD module today and reduce patient wait times by up to 40%.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/Signup" className="px-10 py-5 rounded-full bg-white text-teal-900 font-bold text-lg hover:bg-teal-50 transition-colors shadow-2xl text-center">Start Free — No Credit Card</Link>
            <button className="px-10 py-5 rounded-full border border-teal-400/50 text-white font-bold text-lg hover:bg-teal-800 transition-colors">Schedule a Demo</button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default function OPDPage() {
  return (
    <main className="bg-white min-h-screen">
      <OPDHero />
      <OPDFeatures />
      <PatientFlow />
      <OPDPricing />
      <OPDCTA />
    </main>
  );
}
