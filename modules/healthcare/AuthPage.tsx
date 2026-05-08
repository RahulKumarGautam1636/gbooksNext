// @ts-nocheck
'use client';
import { useFetch } from "@/components/utils";
import { baseUrl } from "@/constants";
import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "@/lib/router";

// ─── Icons ───────────────────────────────────────────────────────────────────
const I = {
  Mail: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,4 12,13 2,4"/></svg>,
  Lock: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  User: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Phone: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Eye: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  EyeOff: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
  Activity: ({ s = 20 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Shield: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Check: ({ s = 14 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
  Heart: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  Calendar: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  ArrowRight: ({ s = 16 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  ArrowLeft: ({ s = 16 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Building: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>,
  MapPin: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  FileText: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  Clock: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Globe: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/></svg>,
  Stethoscope: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4.8 2.5A2 2 0 0 0 3 4.5v3a5 5 0 0 0 5 5 1 1 0 0 1 1 1v2a4 4 0 0 0 8 0v-1a1 1 0 0 1 1-1 2 2 0 1 0 0-4"/><path d="M8 2.5a2 2 0 0 1 2 2v3"/></svg>,
  CreditCard: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  Upload: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  Hash: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>,
  Bed: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>,
};

// ─── Floating Medical Cross ──────────────────────────────────────────────────
function FloatingCross({ className, style }) {
  return (
    <div className={`absolute pointer-events-none ${className}`} style={style}>
      <svg width="40" height="40" viewBox="0 0 48 48" fill="#0891b2" opacity="0.06">
        <rect x="18" y="4" width="12" height="40" rx="3" />
        <rect x="4" y="18" width="40" height="12" rx="3" />
      </svg>
    </div>
  );
}

// ─── Trust Feature ───────────────────────────────────────────────────────────
function TrustFeature({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
           style={{ background: "rgba(255,255,255,0.1)" }}>
        <span className="text-cyan-300">{icon}</span>
      </div>
      <div>
        <p className="text-sm font-bold text-white">{title}</p>
        <p className="text-xs text-cyan-200/60 mt-0.5 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

// ─── Input Field ─────────────────────────────────────────────────────────────
function Field({ icon, type = "text", placeholder, value, onChange, name, togglePassword, showPassword, required = false }) {
  const [focused, setFocused] = useState(false);
  return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 border"
      style={{
        background: focused ? "#fff" : "#f8fafc",
        borderColor: focused ? "#06b6d4" : "#e2e8f0",
        boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.1)" : "none",
      }}
    >
      <span className="flex-shrink-0 transition-colors duration-300"
            style={{ color: focused ? "#0891b2" : "#94a3b8" }}>
        {icon}
      </span>
      <input
        type={togglePassword ? (showPassword ? "text" : "password") : type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 bg-transparent outline-none text-sm text-slate-800
                   placeholder:text-slate-400 font-medium min-w-0"
        autoComplete="off"
      />
      {togglePassword && (
        <button type="button" onClick={togglePassword}
                className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors p-0.5">
          {showPassword ? <I.EyeOff /> : <I.Eye />}
        </button>
      )}
    </div>
  );
}

// ─── Select Field ────────────────────────────────────────────────────────────
function SelectField({ icon, name, value, labelKey, valueKey, onChange, options, placeholder, required=false }) {
  const [focused, setFocused] = useState(false);
  const handleSelect = (e: any) => {
    const item = options.find((i: any) => String(i[valueKey]) === String(e.target.value)) 
    onChange(item);    
  }
   return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 border"
      style={{
        background: focused ? "#fff" : "#f8fafc",
        borderColor: focused ? "#06b6d4" : "#e2e8f0",
        boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.1)" : "none",
      }}
    >
      <span className="flex-shrink-0 transition-colors duration-300"
            style={{ color: focused ? "#0891b2" : "#94a3b8" }}>
        {icon}
      </span>
      <select
        name={name}
        value={value[valueKey]}
        onChange={handleSelect}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 bg-transparent outline-none text-sm text-slate-800 font-medium
                   min-w-0 cursor-pointer appearance-none"
        style={{ color: value[valueKey] ? "#1e293b" : "#94a3b8" }}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((o: any) => (
          <option key={o[valueKey]} value={o[valueKey]}>{o[labelKey]}</option>
        ))}
      </select>
      <svg width="12" height="12" fill="none" stroke="#94a3b8" strokeWidth="2.5" viewBox="0 0 24 24" className="flex-shrink-0">
        <path d="m6 9 6 6 6-6"/>
      </svg>
    </div>
  );
}

// ─── Textarea Field ──────────────────────────────────────────────────────────
function TextareaField({ icon, placeholder, value, onChange, name, rows = 3 }) {
  const [focused, setFocused] = useState(false);
  return (
    <div
      className="flex gap-3 rounded-xl px-4 py-3 transition-all duration-300 border"
      style={{
        background: focused ? "#fff" : "#f8fafc",
        borderColor: focused ? "#06b6d4" : "#e2e8f0",
        boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.1)" : "none",
      }}
    >
      <span className="flex-shrink-0 mt-0.5 transition-colors duration-300"
            style={{ color: focused ? "#0891b2" : "#94a3b8" }}>
        {icon}
      </span>
      <textarea
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 bg-transparent outline-none text-sm text-slate-800
                   placeholder:text-slate-400 font-medium resize-none leading-relaxed"
      />
    </div>
  );
}

// ─── Password Strength ───────────────────────────────────────────────────────
function PasswordStrength({ password }) {
  const checks = [
    { label: "8+ chars", pass: password.length >= 8 },
    { label: "Uppercase", pass: /[A-Z]/.test(password) },
    { label: "Number", pass: /\d/.test(password) },
    { label: "Special", pass: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
  ];
  const strength = checks.filter(c => c.pass).length;
  const colors = ["#ef4444", "#f59e0b", "#f59e0b", "#22c55e", "#059669"];
  if (!password) return null;
  return (
    <div className="mt-2">
      <div className="flex gap-1.5 mb-1.5">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="flex-1 h-1.5 rounded-full transition-all duration-500"
               style={{ background: i < strength ? colors[strength] : "#e2e8f0" }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {checks.map((c, i) => (
          <span key={i} className="flex items-center gap-1 text-[10px] transition-colors"
                style={{ color: c.pass ? "#059669" : "#94a3b8" }}>
            {c.pass ? <I.Check s={9} /> : <span className="w-2 h-2 rounded-full border border-slate-300 inline-block" />}
            {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Step Indicator ──────────────────────────────────────────────────────────
function StepIndicator({ steps, current }) {
  return (
    <div className="flex items-center gap-1 mb-7">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={i} className="flex items-center flex-1 gap-1">
            {/* Step circle */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                         flex-shrink-0 transition-all duration-500"
              style={done
                ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" }
                : active
                  ? { background: "#fff", border: "2px solid #06b6d4", color: "#0891b2" }
                  : { background: "#f1f5f9", color: "#94a3b8" }}
            >
              {done ? <I.Check s={12} /> : i + 1}
            </div>
            {/* Label */}
            <span className={`text-[11px] font-semibold hidden sm:inline truncate transition-colors
                              ${active ? "text-slate-800" : done ? "text-cyan-600" : "text-slate-400"}`}>
              {step}
            </span>
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="flex-1 h-0.5 rounded-full mx-1 transition-all duration-500"
                   style={{ background: done ? "linear-gradient(to right,#06b6d4,#2563eb)" : "#e2e8f0" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Section Label ───────────────────────────────────────────────────────────
function SectionLabel({ text }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3 mt-1">{text}</p>
  );
}

// ─── Checkbox ────────────────────────────────────────────────────────────────
function Checkbox({ checked, onClick, children }) {
  return (
    <label className="flex items-start gap-2.5 cursor-pointer group">
      <span
        onClick={onClick}
        style={checked
          ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", border: "none" }
          : { background: "#fff", border: "1.5px solid #cbd5e1" }}
        className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0
                   transition-all cursor-pointer mt-0.5"
      >
        {checked && (
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className="text-xs text-slate-500 leading-relaxed select-none" onClick={onClick}>
        {children}
      </span>
    </label>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN — CLINIC AUTH PAGE
// ══════════════════════════════════════════════════════════════════════════════
export default function ClinicAuthPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [step, setStep] = useState(0);
  const [showPw, setShowPw] = useState(false);
  const [showCpw, setShowCpw] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  let partnerId = searchParams.get("PID");
  let verticle = searchParams.get("verticle");
  let type = searchParams.get("type");
  const [productList, productsLoading, productsError] = useFetch(`${baseUrl}/api/item/Get_AllLinkItemsPagination?CID=${'KuZ/n6rq%2BWwPTGNkjeF4xw=='}&ItemGroupId=0&ItemId=0&DeptId=0&SubCatId=0&TPAId=0&PartyCode=0&PageNo=1&PageSize=21&SearchStr=`, 'KuZ/n6rq%2BWwPTGNkjeF4xw==');
  const productsList = productList?.ItemSupplierLinkList || []; 
  const products = productsList.filter((i: any) => i.ItemGroup === verticle);


  const [login, setLogin] = useState({ email: "", password: "" });
  const [reg, setReg] = useState({
    clinicName: "",
    clinicPhone: "",
    otp: "",
    panGst: "",
    providerCode: "",
  });
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    if (type === 'reg') setMode('register');
  },[type])

  const STEPS = ["Phone Number", "OTP Verification", "Organisation Details"];

  function handleLogin(e) {
    setLogin(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }
  function handleReg(e) {
    setReg(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function switchMode(m) {
    setMode(m);
    setStep(0);
    setShowPw(false);
    setShowCpw(false);
    setSuccess(false);
    setAgreed(false);
    setOtpSent(false);
    setLogin({ email: "", password: "" });
    setReg({ clinicName: "", clinicPhone: "", otp: "", panGst: "", providerCode: "" });
  }

  function sendOtp() {
    if (!reg.clinicPhone || reg.clinicPhone.length < 10) return;
    setOtpSent(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3500);
    }, 1500);
  }

  function nextStep() {
    if (step === 0) sendOtp();
    if (step < STEPS.length - 1) setStep(s => s + 1);
  }
  function prevStep() { if (step > 0) setStep(s => s - 1); }

  const isLogin = mode === "login";

  // ── Registration step content ──────────────────────────────────────────
  function renderRegStep() {
    switch (step) {
      case 0: return (
        <div className="flex flex-col gap-3">
          <SelectField icon={<I.User />} name="designation" value={{}} onChange={(item: any) => console.log(item)} valueKey={'AutoId'} labelKey={'Description'} placeholder="Select a Product *" options={products} required />
          <SectionLabel text="Organisation Information" />
          <Field icon={<I.Building />} placeholder="Organisation Name *" name="clinicName" value={reg.clinicName} onChange={handleReg} required />
          <Field icon={<I.Phone />} type="tel" placeholder="Phone Number *" name="clinicPhone" value={reg.clinicPhone} onChange={handleReg} required />
          <p className="text-[11px] text-slate-400 ml-1 font-medium">
            We'll send a 6-digit OTP to verify this number.
          </p>
        </div>
      );
      case 1: return (
        <div className="flex flex-col gap-3">
          <SectionLabel text="OTP Verification" />
          <p className="text-xs text-slate-500 -mt-1 ml-1">
            Enter the 6-digit code sent to <span className="font-bold text-slate-700">{reg.clinicPhone || "your phone"}</span>
          </p>
          <Field icon={<I.Shield />} type="text" placeholder="Enter 6-digit OTP *" name="otp" value={reg.otp} onChange={handleReg} required />
          <div className="flex items-center justify-between mt-1">
            <span className="text-[11px] text-slate-400 font-medium">Didn't receive the code?</span>
            <button type="button" onClick={sendOtp}
              className="text-xs font-bold hover:underline underline-offset-2" style={{ color: "#0891b2" }}>
              Resend OTP
            </button>
          </div>
        </div>
      );
      case 2: return (
        <div className="flex flex-col gap-3">
          <Field icon={<I.MapPin />} placeholder="Address *" name="addressLine1" value={reg.addressLine1} onChange={handleReg} required />
          <div className="grid grid-cols-3 gap-3">
            <Field icon={<I.MapPin />} placeholder="City *" name="city" value={reg.city} onChange={handleReg} required />
            <Field icon={<I.MapPin />} placeholder="State *" name="state" value={reg.state} onChange={handleReg} required />
            <Field icon={<I.Hash />} placeholder="PIN Code *" name="pincode" value={reg.pincode} onChange={handleReg} required />
          </div>
          <SectionLabel text="Legal & Compliance" />
          <div className="grid grid-cols-2 gap-3">
            <Field icon={<I.FileText />} placeholder="GST Number" name="gstNumber" value={reg.gstNumber} onChange={handleReg} />
            <Field icon={<I.CreditCard />} placeholder="PAN Number *" name="panNumber" value={reg.panNumber} onChange={handleReg} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field icon={<I.FileText />} placeholder="Reg. Number *" name="registrationNumber" value={reg.registrationNumber} onChange={handleReg} required />
            <Field icon={<I.Shield />} placeholder="NABL Accreditation No." name="nablAccreditation" value={reg.nablAccreditation} onChange={handleReg} />
          </div>
        </div>
      );
      default: return null;
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .cauth-root { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        @keyframes fadeSlideUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeSlideDown { from { opacity:0; transform:translateY(-12px); } to { opacity:1; transform:translateY(0); } }
        @keyframes scaleIn       { from { opacity:0; transform:scale(0.95); }      to { opacity:1; transform:scale(1); } }
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
        @keyframes checkPop { 0% { transform:scale(0); opacity:0; } 60% { transform:scale(1.15); } 100% { transform:scale(1); opacity:1; } }
        @keyframes spin { to { transform:rotate(360deg); } }
        .anim-form  { animation: scaleIn 0.45s ease-out 0.1s both; }
        .anim-brand { animation: fadeSlideDown 0.5s ease-out 0.15s both; }
      `}</style>

      <div className="cauth-root min-h-screen flex" style={{ background: "#f0f4f8" }}>

        {/* ═══ LEFT PANEL ═══════════════════════════════════════════════════ */}
        <div className="hidden lg:flex lg:w-[46%] xl:w-[43%] relative overflow-hidden flex-col justify-between"
             style={{ background: "linear-gradient(160deg, #0e2a3b 0%, #0c4a6e 40%, #0891b2 100%)" }}>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-10"
                 style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }} />
            <div className="absolute bottom-20 -left-20 w-[350px] h-[350px] rounded-full opacity-10"
                 style={{ background: "radial-gradient(circle, #2563eb, transparent)" }} />
            <div className="absolute inset-0 opacity-[0.03]"
                 style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
          </div>
          <FloatingCross className="top-28 right-16" style={{ animation: "float 6s ease-in-out infinite" }} />
          <FloatingCross className="bottom-52 left-14" style={{ animation: "float 7s ease-in-out 1.5s infinite" }} />

          <div className="relative z-10 p-10 xl:p-14 flex flex-col h-full justify-center">
            {/* Logo */}
            <div className="anim-brand flex items-center gap-3 mb-16">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
                   style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}>
                <I.Activity s={22} />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight">Gbooks</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300/60 ml-2">for clinics</span>
              </div>
            </div>

            <div className="mb-14">
              <h1 className="text-3xl xl:text-[2.5rem] font-extrabold text-white tracking-tight leading-tight mb-4"
                  style={{ animation: "fadeSlideUp 0.6s ease-out 0.2s both" }}>
                Transform your practice
                <br />
                <span className="text-transparent bg-clip-text"
                      style={{ backgroundImage: "linear-gradient(to right,#67e8f9,#93c5fd)" }}>
                  with Gbooks.
                </span>
              </h1>
              <p className="text-cyan-200/60 text-sm leading-relaxed max-w-sm"
                 style={{ animation: "fadeSlideUp 0.6s ease-out 0.35s both" }}>
                Join our network of trusted clinics. Connect with patients seeking quality healthcare in your area and streamline your daily operations.
              </p>
            </div>

            <div className="flex flex-col gap-5" style={{ animation: "fadeSlideUp 0.6s ease-out 0.5s both" }}>
              <TrustFeature icon={<I.Shield s={18} />} title="Trusted Network"
                desc="Partner with 50+ clinics that trust Gbooks" />
              <TrustFeature icon={<I.Calendar s={18} />} title="Scheduling Made Simple"
                desc="Appointments manage themselves, reminders reduce no-shows" />
              <TrustFeature icon={<I.Heart s={18} />} title="Patients Finding You"
                desc="Thousands of patients searching for care like yours" />
            </div>
          </div>

          <div className="relative z-10 mx-8 xl:mx-12 mb-8 px-6 py-4 rounded-2xl flex items-center justify-between"
               style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.1)",
                        animation: "fadeSlideUp 0.5s ease-out 0.7s both" }}>
            {[
              { val: "50+", label: "Partner Clinics" },
              { val: "120+", label: "Doctors" },
              { val: "98%", label: "Satisfaction" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-lg font-extrabold text-white">{s.val}</p>
                <p className="text-[10px] text-cyan-300/60 font-semibold uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ═══ RIGHT PANEL — FORM ═════════════════════════════════════════ */}
        <div className="flex-1 flex items-start lg:items-center justify-center px-4 sm:px-6 py-8 relative overflow-y-auto">
          <div className="absolute -top-20 -right-20 h-72 rounded-full opacity-20 pointer-events-none"
               style={{ background: "radial-gradient(circle, #a5f3fc, transparent)" }} />

          <div className="w-full max-w-xl relative z-10">

            {/* Mobile logo */}
            <div className="lg:hidden flex items-center justify-center gap-2.5 mb-6">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                <I.Activity s={20} />
              </div>
              <span className="text-xl font-extrabold text-slate-800 tracking-tight">Gbooks</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 ml-1">for clinics</span>
            </div>

            {/* Mode toggle */}
            <div className="anim-form bg-white rounded-2xl border border-slate-200/80 shadow-sm shadow-slate-200/50 p-1.5 flex gap-1 mb-5">
              {[
                { key: "login", label: "Organisation Login" },
                { key: "register", label: "Register Organisation" },
              ].map(t => (
                <button key={t.key} onClick={() => switchMode(t.key)}
                  style={mode === t.key ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" } : {}}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all tracking-wide
                    ${mode === t.key ? "shadow-md shadow-cyan-200/40" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}>
                  {t.label}
                </button>
              ))}
            </div>

            {/* Form card */}
            <div className="anim-form bg-white rounded-2xl border border-slate-200/80 shadow-sm shadow-slate-100 p-6 sm:p-8">

              {/* ── LOGIN ───────────────────────────────────────────────── */}
              {isLogin && (
                <>
                  <div className="mb-7">
                    <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Welcome Back</h2>
                    <p className="text-sm text-slate-400 mt-1">Access your clinic dashboard</p>
                  </div>
                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-3.5">
                      <Field icon={<I.Mail />} type="email" placeholder="Registered Email" name="email" value={login.email} onChange={handleLogin} required />
                      <Field icon={<I.Lock />} type="password" placeholder="Password" name="password" value={login.password} onChange={handleLogin}
                        togglePassword={() => setShowPw(p => !p)} showPassword={showPw} required />
                    </div>
                    <div className="flex items-center justify-between mt-5 mb-6">
                      <Checkbox checked={agreed} onClick={() => setAgreed(a => !a)}>Remember me</Checkbox>
                      <a href="#" className="text-xs font-semibold hover:underline underline-offset-2" style={{ color: "#0891b2" }}>Forgot password?</a>
                    </div>
                    <button type="submit" disabled={loading}
                      className="w-full py-3.5 rounded-xl text-sm font-bold tracking-widest text-white transition-all active:scale-[0.98]
                                 shadow-lg shadow-cyan-200/40 hover:shadow-xl hover:shadow-cyan-300/50 flex items-center justify-center gap-2
                                 disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}>
                      {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" style={{ animation: "spin 0.6s linear infinite" }} />
                        : success ? <><span style={{ animation: "checkPop 0.4s ease-out both" }}><I.Check s={16} /></span> LOGGED IN!</>
                        : <>LOGIN TO DASHBOARD <I.ArrowRight s={15} /></>}
                    </button>
                  </form>
                </>
              )}

              {/* ── REGISTER ────────────────────────────────────────────── */}
              {!isLogin && (
                <>
                  <div className="mb-5">
                    <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Join Our Network</h2>
                    <p className="text-sm text-slate-400 mt-1">A few simple steps and you're live</p>
                  </div>

                  <StepIndicator steps={STEPS} current={step} />

                  <form onSubmit={step === STEPS.length - 1 ? handleSubmit : e => { e.preventDefault(); nextStep(); }}>
                    {renderRegStep()}

                    {/* Navigation */}
                    <div className="flex gap-3 mt-7">
                      {step > 0 && (
                        <button type="button" onClick={prevStep}
                          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold
                                     border-2 border-slate-200 text-slate-600 hover:bg-slate-50 transition-all active:scale-[0.98]">
                          <I.ArrowLeft s={14} /> Back
                        </button>
                      )}
                      <button type="submit" disabled={loading || (step === STEPS.length - 1 && !agreed)}
                        className="flex-1 py-3 rounded-xl text-sm font-bold tracking-widest text-white transition-all active:scale-[0.98]
                                   shadow-lg shadow-cyan-200/40 hover:shadow-xl hover:shadow-cyan-300/50 flex items-center justify-center gap-2
                                   disabled:opacity-60 disabled:cursor-not-allowed"
                        style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}>
                        {step < STEPS.length - 1 ? (
                          <>NEXT: {STEPS[step + 1].toUpperCase()} <I.ArrowRight s={14} /></>
                        ) : loading ? (
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" style={{ animation: "spin 0.6s linear infinite" }} />
                        ) : success ? (
                          <><span style={{ animation: "checkPop 0.4s ease-out both" }}><I.Check s={16} /></span> REGISTRATION SUBMITTED!</>
                        ) : (
                          <>SUBMIT REGISTRATION <I.ArrowRight s={14} /></>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}

              {/* Switch mode */}
              <p className="text-center text-xs text-slate-400 mt-6">
                {isLogin ? "Don't have an account?" : "Already registered?"}{" "}
                <button onClick={() => switchMode(isLogin ? "register" : "login")}
                  className="font-bold hover:underline underline-offset-2 transition-colors" style={{ color: "#0891b2" }}>
                  {isLogin ? "Join us here" : "Access your dashboard"}
                </button>
              </p>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 mt-5" style={{ animation: "fadeSlideUp 0.5s ease-out 0.6s both" }}>
              {[
                { icon: <I.Shield s={14} />, label: "SSL Secured" },
                { icon: <I.Check s={12} />, label: "NABL Partners" },
                { icon: <I.FileText s={12} />, label: "GST Compliant" },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                  <span className="text-emerald-500">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


// import { useState, useRef, useEffect } from "react";
// import { useSearchParams } from "@/lib/router";

// // ─── Icons ───────────────────────────────────────────────────────────────────
// const I = {
//   Mail: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,4 12,13 2,4"/></svg>,
//   Lock: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
//   User: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
//   Phone: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
//   Eye: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
//   EyeOff: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>,
//   Activity: ({ s = 20 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
//   Shield: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
//   Check: ({ s = 14 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
//   Heart: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
//   Calendar: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
//   ArrowRight: ({ s = 16 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
//   ArrowLeft: ({ s = 16 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
//   Building: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01"/></svg>,
//   MapPin: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
//   FileText: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
//   Clock: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
//   Globe: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/></svg>,
//   Stethoscope: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M4.8 2.5A2 2 0 0 0 3 4.5v3a5 5 0 0 0 5 5 1 1 0 0 1 1 1v2a4 4 0 0 0 8 0v-1a1 1 0 0 1 1-1 2 2 0 1 0 0-4"/><path d="M8 2.5a2 2 0 0 1 2 2v3"/></svg>,
//   CreditCard: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
//   Upload: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
//   Hash: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>,
//   Bed: ({ s = 18 }) => <svg width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>,
// };

// // ─── Floating Medical Cross ──────────────────────────────────────────────────
// function FloatingCross({ className, style }) {
//   return (
//     <div className={`absolute pointer-events-none ${className}`} style={style}>
//       <svg width="40" height="40" viewBox="0 0 48 48" fill="#0891b2" opacity="0.06">
//         <rect x="18" y="4" width="12" height="40" rx="3" />
//         <rect x="4" y="18" width="40" height="12" rx="3" />
//       </svg>
//     </div>
//   );
// }

// // ─── Trust Feature ───────────────────────────────────────────────────────────
// function TrustFeature({ icon, title, desc }) {
//   return (
//     <div className="flex items-start gap-3">
//       <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
//            style={{ background: "rgba(255,255,255,0.1)" }}>
//         <span className="text-cyan-300">{icon}</span>
//       </div>
//       <div>
//         <p className="text-sm font-bold text-white">{title}</p>
//         <p className="text-xs text-cyan-200/60 mt-0.5 leading-relaxed">{desc}</p>
//       </div>
//     </div>
//   );
// }

// // ─── Input Field ─────────────────────────────────────────────────────────────
// function Field({ icon, type = "text", placeholder, value, onChange, name, togglePassword, showPassword, required = false }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <div
//       className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 border"
//       style={{
//         background: focused ? "#fff" : "#f8fafc",
//         borderColor: focused ? "#06b6d4" : "#e2e8f0",
//         boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.1)" : "none",
//       }}
//     >
//       <span className="flex-shrink-0 transition-colors duration-300"
//             style={{ color: focused ? "#0891b2" : "#94a3b8" }}>
//         {icon}
//       </span>
//       <input
//         type={togglePassword ? (showPassword ? "text" : "password") : type}
//         name={name}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         required={required}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         className="flex-1 bg-transparent outline-none text-sm text-slate-800
//                    placeholder:text-slate-400 font-medium min-w-0"
//         autoComplete="off"
//       />
//       {togglePassword && (
//         <button type="button" onClick={togglePassword}
//                 className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition-colors p-0.5">
//           {showPassword ? <I.EyeOff /> : <I.Eye />}
//         </button>
//       )}
//     </div>
//   );
// }

// // ─── Select Field ────────────────────────────────────────────────────────────
// function SelectField({ icon, name, value, onChange, options, placeholder, required = false }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <div
//       className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 border"
//       style={{
//         background: focused ? "#fff" : "#f8fafc",
//         borderColor: focused ? "#06b6d4" : "#e2e8f0",
//         boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.1)" : "none",
//       }}
//     >
//       <span className="flex-shrink-0 transition-colors duration-300"
//             style={{ color: focused ? "#0891b2" : "#94a3b8" }}>
//         {icon}
//       </span>
//       <select
//         name={name}
//         value={value}
//         onChange={onChange}
//         required={required}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         className="flex-1 bg-transparent outline-none text-sm text-slate-800 font-medium
//                    min-w-0 cursor-pointer appearance-none"
//         style={{ color: value ? "#1e293b" : "#94a3b8" }}
//       >
//         <option value="" disabled>{placeholder}</option>
//         {options.map(o => (
//           <option key={o} value={o}>{o}</option>
//         ))}
//       </select>
//       <svg width="12" height="12" fill="none" stroke="#94a3b8" strokeWidth="2.5" viewBox="0 0 24 24" className="flex-shrink-0">
//         <path d="m6 9 6 6 6-6"/>
//       </svg>
//     </div>
//   );
// }

// // ─── Textarea Field ──────────────────────────────────────────────────────────
// function TextareaField({ icon, placeholder, value, onChange, name, rows = 3 }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <div
//       className="flex gap-3 rounded-xl px-4 py-3 transition-all duration-300 border"
//       style={{
//         background: focused ? "#fff" : "#f8fafc",
//         borderColor: focused ? "#06b6d4" : "#e2e8f0",
//         boxShadow: focused ? "0 0 0 3px rgba(6,182,212,0.1)" : "none",
//       }}
//     >
//       <span className="flex-shrink-0 mt-0.5 transition-colors duration-300"
//             style={{ color: focused ? "#0891b2" : "#94a3b8" }}>
//         {icon}
//       </span>
//       <textarea
//         name={name}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         rows={rows}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         className="flex-1 bg-transparent outline-none text-sm text-slate-800
//                    placeholder:text-slate-400 font-medium resize-none leading-relaxed"
//       />
//     </div>
//   );
// }

// // ─── Password Strength ───────────────────────────────────────────────────────
// function PasswordStrength({ password }) {
//   const checks = [
//     { label: "8+ chars", pass: password.length >= 8 },
//     { label: "Uppercase", pass: /[A-Z]/.test(password) },
//     { label: "Number", pass: /\d/.test(password) },
//     { label: "Special", pass: /[!@#$%^&*(),.?":{}|<>]/.test(password) },
//   ];
//   const strength = checks.filter(c => c.pass).length;
//   const colors = ["#ef4444", "#f59e0b", "#f59e0b", "#22c55e", "#059669"];
//   if (!password) return null;
//   return (
//     <div className="mt-2">
//       <div className="flex gap-1.5 mb-1.5">
//         {[0, 1, 2, 3].map(i => (
//           <div key={i} className="flex-1 h-1.5 rounded-full transition-all duration-500"
//                style={{ background: i < strength ? colors[strength] : "#e2e8f0" }} />
//         ))}
//       </div>
//       <div className="flex flex-wrap gap-x-3 gap-y-1">
//         {checks.map((c, i) => (
//           <span key={i} className="flex items-center gap-1 text-[10px] transition-colors"
//                 style={{ color: c.pass ? "#059669" : "#94a3b8" }}>
//             {c.pass ? <I.Check s={9} /> : <span className="w-2 h-2 rounded-full border border-slate-300 inline-block" />}
//             {c.label}
//           </span>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── Step Indicator ──────────────────────────────────────────────────────────
// function StepIndicator({ steps, current }) {
//   return (
//     <div className="flex items-center gap-1 mb-7">
//       {steps.map((step, i) => {
//         const done = i < current;
//         const active = i === current;
//         return (
//           <div key={i} className="flex items-center flex-1 gap-1">
//             {/* Step circle */}
//             <div
//               className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
//                          flex-shrink-0 transition-all duration-500"
//               style={done
//                 ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" }
//                 : active
//                   ? { background: "#fff", border: "2px solid #06b6d4", color: "#0891b2" }
//                   : { background: "#f1f5f9", color: "#94a3b8" }}
//             >
//               {done ? <I.Check s={12} /> : i + 1}
//             </div>
//             {/* Label */}
//             <span className={`text-[11px] font-semibold hidden sm:inline truncate transition-colors
//                               ${active ? "text-slate-800" : done ? "text-cyan-600" : "text-slate-400"}`}>
//               {step}
//             </span>
//             {/* Connector line */}
//             {i < steps.length - 1 && (
//               <div className="flex-1 h-0.5 rounded-full mx-1 transition-all duration-500"
//                    style={{ background: done ? "linear-gradient(to right,#06b6d4,#2563eb)" : "#e2e8f0" }} />
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ─── Section Label ───────────────────────────────────────────────────────────
// function SectionLabel({ text }) {
//   return (
//     <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-3 mt-1">{text}</p>
//   );
// }

// // ─── Checkbox ────────────────────────────────────────────────────────────────
// function Checkbox({ checked, onClick, children }) {
//   return (
//     <label className="flex items-start gap-2.5 cursor-pointer group">
//       <span
//         onClick={onClick}
//         style={checked
//           ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", border: "none" }
//           : { background: "#fff", border: "1.5px solid #cbd5e1" }}
//         className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0
//                    transition-all cursor-pointer mt-0.5"
//       >
//         {checked && (
//           <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
//             <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
//           </svg>
//         )}
//       </span>
//       <span className="text-xs text-slate-500 leading-relaxed select-none" onClick={onClick}>
//         {children}
//       </span>
//     </label>
//   );
// }

// // ══════════════════════════════════════════════════════════════════════════════
// // MAIN — CLINIC AUTH PAGE
// // ══════════════════════════════════════════════════════════════════════════════
// export default function ClinicAuthPage() {
//   const [mode, setMode] = useState("login"); // "login" | "register"
//   const [step, setStep] = useState(0);
//   const [showPw, setShowPw] = useState(false);
//   const [showCpw, setShowCpw] = useState(false);
//   const [agreed, setAgreed] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);

//   const params = useSearchParams()[0];
//   let type = params.get("type"); 

//   useEffect(() => {
//     if (type === 'reg') {
//       switchMode('register');
//     }
//   }, [type])

//   // ── Login form
//   const [login, setLogin] = useState({ email: "", password: "" });

//   // ── Registration form (multi-step)
//   const [reg, setReg] = useState({
//     // Step 0 — Owner / Admin
//     ownerName: "",
//     ownerEmail: "",
//     ownerPhone: "",
//     password: "",
//     confirmPassword: "",
//     designation: "",
//     // Step 1 — Clinic Details
//     clinicName: "",
//     clinicType: "",
//     clinicPhone: "",
//     clinicEmail: "",
//     website: "",
//     establishedYear: "",
//     totalBeds: "",
//     specialties: "",
//     // Step 2 — Address & Legal
//     addressLine1: "",
//     addressLine2: "",
//     city: "",
//     state: "",
//     pincode: "",
//     gstNumber: "",
//     panNumber: "",
//     registrationNumber: "",
//     nablAccreditation: "",
//     // Step 3 — Timings & Description
//     openTime: "",
//     closeTime: "",
//     workingDays: "",
//     emergencyAvailable: "",
//     description: "",
//   });

//   const STEPS = ["Owner Info", "Clinic Details", "Address & Legal", "Timings & More"];

//   function handleLogin(e) {
//     setLogin(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }
//   function handleReg(e) {
//     setReg(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   }

//   function switchMode(m) {
//     setMode(m);
//     setStep(0);
//     setShowPw(false);
//     setShowCpw(false);
//     setSuccess(false);
//     setAgreed(false);
//     setLogin({ email: "", password: "" });
//   }

//   function handleSubmit(e) {
//     e.preventDefault();
//     setLoading(true);
//     setTimeout(() => {
//       setLoading(false);
//       setSuccess(true);
//       setTimeout(() => setSuccess(false), 3500);
//     }, 1500);
//   }

//   function nextStep() { if (step < STEPS.length - 1) setStep(s => s + 1); }
//   function prevStep() { if (step > 0) setStep(s => s - 1); }

//   const isLogin = mode === "login";

//   // ── Registration step content ──────────────────────────────────────────
//   function renderRegStep() {
//     switch (step) {
//       case 0: return (
//         <div className="flex flex-col gap-3">
//           <SectionLabel text="Admin / Owner Information" />
//           <Field icon={<I.User />} placeholder="Full Name *" name="ownerName" value={reg.ownerName} onChange={handleReg} required />
//           <Field icon={<I.Mail />} type="email" placeholder="Email Address *" name="ownerEmail" value={reg.ownerEmail} onChange={handleReg} required />
//           <Field icon={<I.Phone />} type="tel" placeholder="Phone Number *" name="ownerPhone" value={reg.ownerPhone} onChange={handleReg} required />
//           <SelectField icon={<I.User />} name="designation" value={reg.designation} onChange={handleReg}
//             placeholder="Designation *" options={["Owner / Proprietor", "Managing Director", "Medical Director", "Administrator", "IT Manager", "Other"]} required />
//           <SectionLabel text="Set Password" />
//           <Field icon={<I.Lock />} type="password" placeholder="Password *" name="password" value={reg.password} onChange={handleReg}
//             togglePassword={() => setShowPw(p => !p)} showPassword={showPw} required />
//           <PasswordStrength password={reg.password} />
//           <Field icon={<I.Lock />} type="password" placeholder="Confirm Password *" name="confirmPassword" value={reg.confirmPassword} onChange={handleReg}
//             togglePassword={() => setShowCpw(p => !p)} showPassword={showCpw} required />
//           {reg.confirmPassword && reg.password !== reg.confirmPassword && (
//             <p className="text-xs text-red-500 ml-1 -mt-1 font-medium">Passwords do not match</p>
//           )}
//         </div>
//       );
//       case 1: return (
//         <div className="flex flex-col gap-3">
//           <SectionLabel text="Clinic / Hospital Information" />
//           <Field icon={<I.Building />} placeholder="Clinic / Hospital Name *" name="clinicName" value={reg.clinicName} onChange={handleReg} required />
//           <SelectField icon={<I.Building />} name="clinicType" value={reg.clinicType} onChange={handleReg}
//             placeholder="Clinic Type *" options={[
//               "Single Doctor Clinic", "Polyclinic", "Multispeciality Hospital",
//               "Super Speciality Hospital", "Daycare & OPD Centre", "Diagnostics & Wellness Centre",
//               "Nursing Home", "Women & Child Hospital", "Eye Hospital", "Dental Clinic", "Other"
//             ]} required />
//           <div className="grid grid-cols-2 gap-3">
//             <Field icon={<I.Phone />} type="tel" placeholder="Clinic Phone *" name="clinicPhone" value={reg.clinicPhone} onChange={handleReg} required />
//             <Field icon={<I.Mail />} type="email" placeholder="Clinic Email" name="clinicEmail" value={reg.clinicEmail} onChange={handleReg} />
//           </div>
//           <div className="grid grid-cols-2 gap-3">
//             <Field icon={<I.Globe />} placeholder="Website (optional)" name="website" value={reg.website} onChange={handleReg} />
//             <Field icon={<I.Calendar />} placeholder="Established Year" name="establishedYear" value={reg.establishedYear} onChange={handleReg} />
//           </div>
//           <div className="grid grid-cols-2 gap-3">
//             <Field icon={<I.Bed />} placeholder="Total Beds" name="totalBeds" value={reg.totalBeds} onChange={handleReg} />
//             <Field icon={<I.Stethoscope />} placeholder="No. of Specialties" name="specialties" value={reg.specialties} onChange={handleReg} />
//           </div>
//         </div>
//       );
//       case 2: return (
//         <div className="flex flex-col gap-3">
//           <SectionLabel text="Address" />
//           <Field icon={<I.MapPin />} placeholder="Address Line 1 *" name="addressLine1" value={reg.addressLine1} onChange={handleReg} required />
//           <Field icon={<I.MapPin />} placeholder="Address Line 2 (Landmark)" name="addressLine2" value={reg.addressLine2} onChange={handleReg} />
//           <div className="grid grid-cols-3 gap-3">
//             <Field icon={<I.MapPin />} placeholder="City *" name="city" value={reg.city} onChange={handleReg} required />
//             <Field icon={<I.MapPin />} placeholder="State *" name="state" value={reg.state} onChange={handleReg} required />
//             <Field icon={<I.Hash />} placeholder="PIN Code *" name="pincode" value={reg.pincode} onChange={handleReg} required />
//           </div>
//           <SectionLabel text="Legal & Compliance" />
//           <div className="grid grid-cols-2 gap-3">
//             <Field icon={<I.FileText />} placeholder="GST Number" name="gstNumber" value={reg.gstNumber} onChange={handleReg} />
//             <Field icon={<I.CreditCard />} placeholder="PAN Number *" name="panNumber" value={reg.panNumber} onChange={handleReg} required />
//           </div>
//           <div className="grid grid-cols-2 gap-3">
//             <Field icon={<I.FileText />} placeholder="Clinic Reg. Number *" name="registrationNumber" value={reg.registrationNumber} onChange={handleReg} required />
//             <Field icon={<I.Shield />} placeholder="NABL Accreditation No." name="nablAccreditation" value={reg.nablAccreditation} onChange={handleReg} />
//           </div>
//         </div>
//       );
//       case 3: return (
//         <div className="flex flex-col gap-3">
//           <SectionLabel text="Operating Hours" />
//           <div className="grid grid-cols-2 gap-3">
//             <Field icon={<I.Clock />} type="time" placeholder="Opening Time *" name="openTime" value={reg.openTime} onChange={handleReg} required />
//             <Field icon={<I.Clock />} type="time" placeholder="Closing Time *" name="closeTime" value={reg.closeTime} onChange={handleReg} required />
//           </div>
//           <SelectField icon={<I.Calendar />} name="workingDays" value={reg.workingDays} onChange={handleReg}
//             placeholder="Working Days *" options={[
//               "Monday – Saturday", "Monday – Friday", "All 7 Days", "Custom"
//             ]} required />
//           <SelectField icon={<I.Shield />} name="emergencyAvailable" value={reg.emergencyAvailable} onChange={handleReg}
//             placeholder="24/7 Emergency Services?" options={["Yes", "No"]} />
//           <SectionLabel text="About Your Clinic" />
//           <TextareaField icon={<I.FileText />} placeholder="Brief description of your clinic, facilities, and specialties..." name="description" value={reg.description} onChange={handleReg} rows={4} />

//           {/* Terms */}
//           <div className="mt-2">
//             <Checkbox checked={agreed} onClick={() => setAgreed(a => !a)}>
//               I certify that all the information provided is accurate. I agree to the{" "}
//               <a href="#" className="font-semibold underline underline-offset-2"
//                  style={{ color: "#0891b2" }} onClick={e => e.stopPropagation()}>
//                 Partner Terms of Service
//               </a>{" "}and{" "}
//               <a href="#" className="font-semibold underline underline-offset-2"
//                  style={{ color: "#0891b2" }} onClick={e => e.stopPropagation()}>
//                 Privacy Policy
//               </a>.
//             </Checkbox>
//           </div>
//         </div>
//       );
//       default: return null;
//     }
//   }

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
//         .cauth-root { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
//         @keyframes fadeSlideUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes fadeSlideDown { from { opacity:0; transform:translateY(-12px); } to { opacity:1; transform:translateY(0); } }
//         @keyframes scaleIn       { from { opacity:0; transform:scale(0.95); }      to { opacity:1; transform:scale(1); } }
//         @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
//         @keyframes checkPop { 0% { transform:scale(0); opacity:0; } 60% { transform:scale(1.15); } 100% { transform:scale(1); opacity:1; } }
//         @keyframes spin { to { transform:rotate(360deg); } }
//         .anim-form  { animation: scaleIn 0.45s ease-out 0.1s both; }
//         .anim-brand { animation: fadeSlideDown 0.5s ease-out 0.15s both; }
//       `}</style>

//       <div className="cauth-root min-h-screen flex" style={{ background: "#f0f4f8" }}>

//         {/* ═══ LEFT PANEL ═══════════════════════════════════════════════════ */}
//         <div className="hidden lg:flex lg:w-[46%] xl:w-[43%] relative overflow-hidden flex-col justify-between"
//              style={{ background: "linear-gradient(160deg, #0e2a3b 0%, #0c4a6e 40%, #0891b2 100%)" }}>
//           <div className="absolute inset-0 pointer-events-none">
//             <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-10"
//                  style={{ background: "radial-gradient(circle, #06b6d4, transparent)" }} />
//             <div className="absolute bottom-20 -left-20 w-[350px] h-[350px] rounded-full opacity-10"
//                  style={{ background: "radial-gradient(circle, #2563eb, transparent)" }} />
//             <div className="absolute inset-0 opacity-[0.03]"
//                  style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
//           </div>
//           <FloatingCross className="top-28 right-16" style={{ animation: "float 6s ease-in-out infinite" }} />
//           <FloatingCross className="bottom-52 left-14" style={{ animation: "float 7s ease-in-out 1.5s infinite" }} />

//           <div className="relative z-10 p-10 xl:p-14 flex flex-col h-full justify-center">
//             {/* Logo */}
//             <div className="anim-brand flex items-center gap-3 mb-16">
//               <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
//                    style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}>
//                 <I.Activity s={22} />
//               </div>
//               <div>
//                 <span className="text-xl font-extrabold text-white tracking-tight">Gbooks</span>
//                 <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300/60 ml-2">for clinics</span>
//               </div>
//             </div>

//             <div className="mb-14">
//               <h1 className="text-3xl xl:text-[2.5rem] font-extrabold text-white tracking-tight leading-tight mb-4"
//                   style={{ animation: "fadeSlideUp 0.6s ease-out 0.2s both" }}>
//                 Grow your practice
//                 <br />
//                 <span className="text-transparent bg-clip-text"
//                       style={{ backgroundImage: "linear-gradient(to right,#67e8f9,#93c5fd)" }}>
//                   with Gbooks.
//                 </span>
//               </h1>
//               <p className="text-cyan-200/60 text-sm leading-relaxed max-w-sm"
//                  style={{ animation: "fadeSlideUp 0.6s ease-out 0.35s both" }}>
//                 Register your clinic on Gbooks and reach thousands of patients looking
//                 for quality healthcare in Kolkata and beyond.
//               </p>
//             </div>

//             <div className="flex flex-col gap-5" style={{ animation: "fadeSlideUp 0.6s ease-out 0.5s both" }}>
//               <TrustFeature icon={<I.Shield s={18} />} title="Verified Partner Network"
//                 desc="Join our trusted network of 50+ accredited clinics" />
//               <TrustFeature icon={<I.Calendar s={18} />} title="Smart Appointment System"
//                 desc="Automated scheduling, reminders & queue management" />
//               <TrustFeature icon={<I.Heart s={18} />} title="50,000+ Patient Reach"
//                 desc="Get discovered by patients searching for care daily" />
//             </div>
//           </div>

//           <div className="relative z-10 mx-8 xl:mx-12 mb-8 px-6 py-4 rounded-2xl flex items-center justify-between"
//                style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.1)",
//                         animation: "fadeSlideUp 0.5s ease-out 0.7s both" }}>
//             {[
//               { val: "50+", label: "Partner Clinics" },
//               { val: "120+", label: "Doctors" },
//               { val: "98%", label: "Satisfaction" },
//             ].map((s, i) => (
//               <div key={i} className="text-center">
//                 <p className="text-lg font-extrabold text-white">{s.val}</p>
//                 <p className="text-[10px] text-cyan-300/60 font-semibold uppercase tracking-wider">{s.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* ═══ RIGHT PANEL — FORM ═════════════════════════════════════════ */}
//         <div className="flex-1 flex items-start lg:items-center justify-center px-4 sm:px-6 py-8 relative overflow-y-auto">
//           <div className="absolute -top-20 -right-20 h-72 rounded-full opacity-20 pointer-events-none"
//                style={{ background: "radial-gradient(circle, #a5f3fc, transparent)" }} />

//           <div className="w-full max-w-xl relative z-10">

//             {/* Mobile logo */}
//             <div className="lg:hidden flex items-center justify-center gap-2.5 mb-6">
//               <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
//                 <I.Activity s={20} />
//               </div>
//               <span className="text-xl font-extrabold text-slate-800 tracking-tight">Gbooks</span>
//               <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-600 ml-1">for clinics</span>
//             </div>

//             {/* Mode toggle */}
//             <div className="anim-form bg-white rounded-2xl border border-slate-200/80 shadow-sm shadow-slate-200/50 p-1.5 flex gap-1 mb-5">
//               {[
//                 { key: "login", label: "Clinic Login" },
//                 { key: "register", label: "Register Clinic" },
//               ].map(t => (
//                 <button key={t.key} onClick={() => switchMode(t.key)}
//                   style={mode === t.key ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" } : {}}
//                   className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all tracking-wide
//                     ${mode === t.key ? "shadow-md shadow-cyan-200/40" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}>
//                   {t.label}
//                 </button>
//               ))}
//             </div>

//             {/* Form card */}
//             <div className="anim-form bg-white rounded-2xl border border-slate-200/80 shadow-sm shadow-slate-100 p-6 sm:p-8">

//               {/* ── LOGIN ───────────────────────────────────────────────── */}
//               {isLogin && (
//                 <>
//                   <div className="mb-7">
//                     <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Clinic Dashboard Login</h2>
//                     <p className="text-sm text-slate-400 mt-1">Access your clinic management portal</p>
//                   </div>
//                   <form onSubmit={handleSubmit}>
//                     <div className="flex flex-col gap-3.5">
//                       <Field icon={<I.Mail />} type="email" placeholder="Registered Email" name="email" value={login.email} onChange={handleLogin} required />
//                       <Field icon={<I.Lock />} type="password" placeholder="Password" name="password" value={login.password} onChange={handleLogin}
//                         togglePassword={() => setShowPw(p => !p)} showPassword={showPw} required />
//                     </div>
//                     <div className="flex items-center justify-between mt-5 mb-6">
//                       <Checkbox checked={agreed} onClick={() => setAgreed(a => !a)}>Remember me</Checkbox>
//                       <a href="#" className="text-xs font-semibold hover:underline underline-offset-2" style={{ color: "#0891b2" }}>Forgot password?</a>
//                     </div>
//                     <button type="submit" disabled={loading}
//                       className="w-full py-3.5 rounded-xl text-sm font-bold tracking-widest text-white transition-all active:scale-[0.98]
//                                  shadow-lg shadow-cyan-200/40 hover:shadow-xl hover:shadow-cyan-300/50 flex items-center justify-center gap-2
//                                  disabled:opacity-70 disabled:cursor-not-allowed"
//                       style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}>
//                       {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" style={{ animation: "spin 0.6s linear infinite" }} />
//                         : success ? <><span style={{ animation: "checkPop 0.4s ease-out both" }}><I.Check s={16} /></span> LOGGED IN!</>
//                         : <>LOGIN TO DASHBOARD <I.ArrowRight s={15} /></>}
//                     </button>
//                   </form>
//                 </>
//               )}

//               {/* ── REGISTER ────────────────────────────────────────────── */}
//               {!isLogin && (
//                 <>
//                   <div className="mb-5">
//                     <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Register Your Clinic</h2>
//                     <p className="text-sm text-slate-400 mt-1">Complete all steps to join the Gbooks network</p>
//                   </div>

//                   <StepIndicator steps={STEPS} current={step} />

//                   <form onSubmit={step === STEPS.length - 1 ? handleSubmit : e => { e.preventDefault(); nextStep(); }}>
//                     {renderRegStep()}

//                     {/* Navigation */}
//                     <div className="flex gap-3 mt-7">
//                       {step > 0 && (
//                         <button type="button" onClick={prevStep}
//                           className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold
//                                      border-2 border-slate-200 text-slate-600 hover:bg-slate-50 transition-all active:scale-[0.98]">
//                           <I.ArrowLeft s={14} /> Back
//                         </button>
//                       )}
//                       <button type="submit" disabled={loading || (step === STEPS.length - 1 && !agreed)}
//                         className="flex-1 py-3 rounded-xl text-sm font-bold tracking-widest text-white transition-all active:scale-[0.98]
//                                    shadow-lg shadow-cyan-200/40 hover:shadow-xl hover:shadow-cyan-300/50 flex items-center justify-center gap-2
//                                    disabled:opacity-60 disabled:cursor-not-allowed"
//                         style={{ background: "linear-gradient(to right,#06b6d4,#2563eb)" }}>
//                         {step < STEPS.length - 1 ? (
//                           <>NEXT: {STEPS[step + 1].toUpperCase()} <I.ArrowRight s={14} /></>
//                         ) : loading ? (
//                           <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" style={{ animation: "spin 0.6s linear infinite" }} />
//                         ) : success ? (
//                           <><span style={{ animation: "checkPop 0.4s ease-out both" }}><I.Check s={16} /></span> REGISTRATION SUBMITTED!</>
//                         ) : (
//                           <>SUBMIT REGISTRATION <I.ArrowRight s={14} /></>
//                         )}
//                       </button>
//                     </div>
//                   </form>
//                 </>
//               )}

//               {/* Switch mode */}
//               <p className="text-center text-xs text-slate-400 mt-6">
//                 {isLogin ? "Want to register your clinic?" : "Already registered?"}{" "}
//                 <button onClick={() => switchMode(isLogin ? "register" : "login")}
//                   className="font-bold hover:underline underline-offset-2 transition-colors" style={{ color: "#0891b2" }}>
//                   {isLogin ? "Register here" : "Login"}
//                 </button>
//               </p>
//             </div>

//             {/* Trust badges */}
//             <div className="flex items-center justify-center gap-4 mt-5" style={{ animation: "fadeSlideUp 0.5s ease-out 0.6s both" }}>
//               {[
//                 { icon: <I.Shield s={14} />, label: "SSL Secured" },
//                 { icon: <I.Check s={12} />, label: "NABL Partners" },
//                 { icon: <I.FileText s={12} />, label: "GST Compliant" },
//               ].map((b, i) => (
//                 <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
//                   <span className="text-emerald-500">{b.icon}</span>
//                   {b.label}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }