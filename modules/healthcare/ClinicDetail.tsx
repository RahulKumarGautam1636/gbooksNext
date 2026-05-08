// @ts-nocheck
'use client';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useParams, Link } from '@/lib/router';
import {
  MapPin, Phone, Clock, Star, ShieldCheck, X,
  Calendar, CheckCircle2, User, ThumbsUp,
  Building2, Navigation, Mail, Award, Map, ArrowRight,
  ClipboardList,
  Sparkles,
  Stethoscope,
  Timer,
  Globe,
  Lock,
  AlertCircle,
  Trash2,
  Plus,
  CheckCheck,
  Eye,
  EyeOff
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { baseUrl, srcUrl } from '@/constants';
import { useFetch } from '@/components/utils';
import { Loader } from '@/components/modals';

// =====================================================================================================================================================

// function Stethoscope(props) {
//   return (
//     <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
//       <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
//       <circle cx="20" cy="10" r="2" />
//     </svg>
//   );
// }

// ─────────────────────────────────────────────────────────────────────────────
// PROGRESS CONTEXT
// ─────────────────────────────────────────────────────────────────────────────
const ProgressContext = createContext(null);
export function useProgress() { return useContext(ProgressContext); }

const STEPS = [
  { key: 'clinic_profile', label: 'Clinic Profile', weight: 25, Icon: Building2 },
  { key: 'add_doctors', label: 'Add Doctors', weight: 25, Icon: Stethoscope },
  { key: 'doctor_slots', label: 'Doctor Time Slots', weight: 25, Icon: Timer },
  { key: 'online_listing', label: 'Online Visibility', weight: 25, Icon: Globe },
];

function ProgressProvider({ children }) {
  const [completed, setCompleted] = useState({});
  const complete = (key) => setCompleted(p => ({ ...p, [key]: true }));
  const uncomplete = (key) => setCompleted(p => { const n = { ...p }; delete n[key]; return n; });
  const percentage = STEPS.reduce((s, st) => s + (completed[st.key] ? st.weight : 0), 0);
  const isUnlocked = percentage === 100;
  
  return (
    <ProgressContext.Provider value={{ completed, complete, uncomplete, percentage, steps: STEPS, isUnlocked }}>
      {children}
    </ProgressContext.Provider>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DB (WITH DIGIPIN ADDED)
// ─────────────────────────────────────────────────────────────────────────────
const clinicsDatabase = [
  {
    id: 1, name: "XYZ Main Hospital & OPD", type: "Multispeciality Hospital",
    rating: 4.9, reviewsCount: 1240,
    about: "XYZ Main Hospital is a premier healthcare facility offering world-class care across multiple specialties.",
    address: "Sector 5, Salt Lake City, Kolkata, West Bengal 700091",
    digipin: "39J49LL8T4", // <--- DIGIPIN ADDED
    phone: "+91 800 123 4567", email: "contact@xyzmain.com", timing: "Open 24/7, Mon - Sun",
    coverImage: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=1600&auto=format&fit=crop",
    referredBy: { partnerName: "HealthNet Corporate Solutions", partnerId: "HN-2026-9981", status: "Premium Partner" },
    departments: ["Cardiology", "Neurology", "Orthopedics", "Pediatrics"],
    doctors: [{ id: 1, name: "Dr. Alok Kumar Baidya", specialty: "Cardiologist", degrees: "MBBS, MD", exp: "15+ Years", fee: "₹1000" }],
    facilities: ["24/7 Emergency", "In-house Pharmacy", "Pathology Lab"],
    branches: [{ id: 2, name: "XYZ Care Clinic", area: "New Town", distance: "4.2 km away", phone: "+91 800 111 2222" }]
  },
  {
    id: 2, name: "XYZ Care Clinic - New Town", type: "Daycare & OPD Clinic",
    rating: 4.7, reviewsCount: 450,
    about: "Our New Town branch specializes in quick, effective daycare procedures and general medicine consultations.",
    address: "Action Area 1, New Town, Kolkata, West Bengal 700156",
    digipin: "39J49LX9T4", // <--- DIGIPIN ADDED
    phone: "+91 800 111 2222", email: "newtown@xyzmain.com", timing: "08:00 AM - 09:00 PM, Mon - Sat",
    coverImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop",
    referredBy: { partnerName: "MediAssist TPA", partnerId: "MA-NT-445", status: "Network Clinic" },
    departments: ["General Medicine", "Pediatrics", "Dentistry"],
    doctors: [{ id: 4, name: "Dr. Sofikul Sir", specialty: "General Physician", degrees: "MBBS", exp: "8+ Years", fee: "₹600" }],
    facilities: ["Daycare Wards", "Pharmacy", "Sample Collection"],
    branches: [{ id: 1, name: "XYZ Main Hospital & OPD", area: "Salt Lake", distance: "4.2 km away", phone: "+91 800 123 4567" }]
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// PROGRESS BAR SIDEBAR WIDGET
// ─────────────────────────────────────────────────────────────────────────────
function BookingProgressBar({ onOpenModal }: any) {
  const { percentage, steps, completed } = useProgress();
  const barColor = percentage < 30 ? '#f87171' : percentage < 60 ? '#fb923c' : percentage < 85 ? '#38bdf8' : '#22c55e';

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-cyan-500" /> Profile Setup
        </h3>
        <span className="text-xl font-extrabold tabular-nums transition-all duration-500" style={{ color: barColor }}>
          {percentage}%
        </span>
      </div>
      <p className="text-xs text-slate-500 mb-3">
        {percentage === 100 ? '🎉 Profile complete! Booking is unlocked.' : 'Complete all steps to unlock booking'}
      </p>

      <div className="relative h-2.5 bg-slate-100 rounded-full overflow-hidden mb-5">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentage}%`, background: `linear-gradient(90deg, ${barColor}99, ${barColor})` }}
        />
      </div>

      <ul className="space-y-2.5 mb-5">
        {steps.map(({ key, label, weight, Icon }) => {
          const done = !!completed[key];
          return (
            <li key={key} className="flex items-center gap-3">
              <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${done ? 'bg-green-100' : 'bg-slate-100'}`}>
                {done ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Icon className="w-3.5 h-3.5 text-slate-400" />}
              </span>
              <span className={`text-sm flex-1 ${done ? 'text-slate-700 font-medium' : 'text-slate-400'}`}>{label}</span>
              {done && <span className="text-xs font-bold text-green-500">+{weight}%</span>}
            </li>
          );
        })}
      </ul>

      <button
        onClick={onOpenModal}
        className="w-full py-2.5 rounded-xl text-sm font-bold bg-linear-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-blue-600 transition-all shadow-md shadow-cyan-200 flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4" />
        {percentage === 100 ? 'View Setup' : 'Complete Profile Setup'}
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LOCKED BOOK BUTTON
// ─────────────────────────────────────────────────────────────────────────────
function BookButton({ onOpenModal, href }: any) {
  const { isUnlocked, percentage } = useProgress();

  if (isUnlocked) {
    return (
      <Link
        to={href}
        className="w-full md:w-auto bg-cyan-500 hover:bg-cyan-600 text-white text-lg font-bold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 flex-shrink-0"
      >
        <Calendar className="w-5 h-5" /> Book Appointment
      </Link>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2 flex-shrink-0 w-full md:w-auto">
      <button
        onClick={onOpenModal}
        className="w-full md:w-auto relative bg-slate-100 border-2 border-dashed border-slate-300 text-slate-400 text-lg font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-slate-200 transition-all group"
      >
        <Lock className="w-5 h-5 group-hover:text-slate-600 transition-colors" />
        <span className="group-hover:text-slate-600 transition-colors">Book Appointment</span>
        <span className="absolute -top-2.5 -right-2.5 bg-orange-500 text-white text-xs font-extrabold px-2 py-0.5 rounded-full shadow-md">
          {percentage}%
        </span>
      </button>
      <button
        onClick={onOpenModal}
        className="text-xs text-amber-600 font-semibold hover:underline flex items-center gap-1"
      >
        <AlertCircle className="w-3.5 h-3.5" /> Complete clinic profile to unlock booking
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REUSABLE FIELD
// ─────────────────────────────────────────────────────────────────────────────
function Field({ label, value, onChange, placeholder, type = 'text', small }) {
  return (
    <div>
      <label className={`block font-bold text-slate-500 uppercase tracking-wider mb-1.5 ${small ? 'text-[10px]' : 'text-xs'}`}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 bg-slate-50 transition-all"
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 1: Clinic Profile
// ─────────────────────────────────────────────────────────────────────────────
function StepClinicProfile({ onSave, initialData }) {
  const [form, setForm] = useState(initialData || { clinicName: '', tagline: '', gstin: '', website: '', beds: '', established: '', description: '' });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const filled = Object.values(form).filter(Boolean).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Clinic / Hospital Name *" value={form.clinicName} onChange={v => set('clinicName', v)} placeholder="e.g. XYZ Main Hospital" />
        <Field label="Tagline" value={form.tagline} onChange={v => set('tagline', v)} placeholder="Your care, our priority" />
        <Field label="GSTIN" value={form.gstin} onChange={v => set('gstin', v)} placeholder="22AAAAA0000A1Z5" />
        <Field label="Website" value={form.website} onChange={v => set('website', v)} placeholder="https://yourclinic.com" />
        <Field label="No. of Beds" value={form.beds} onChange={v => set('beds', v)} placeholder="50" type="number" />
        <Field label="Year Established" value={form.established} onChange={v => set('established', v)} placeholder="2010" type="number" />
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">About / Description</label>
        <textarea rows={3} value={form.description} onChange={e => set('description', e.target.value)}
          placeholder="Describe your clinic's specialties and services…"
          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 bg-slate-50 resize-none" />
      </div>
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-slate-400">{filled} / 7 fields filled</span>
        <button onClick={() => onSave(form)} disabled={!form.clinicName}
          className="bg-gradient-to-r from-cyan-500 to-blue-500 disabled:opacity-40 text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:from-cyan-600 hover:to-blue-600 transition-all shadow-md">
          Save & Continue →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 2: Add Doctors
// ─────────────────────────────────────────────────────────────────────────────
function StepAddDoctors({ onSave, initialData }) {
  const [doctors, setDoctors] = useState(initialData?.doctors || []);
  const [draft, setDraft] = useState({ name: '', specialty: '', degrees: '', exp: '', fee: '' });
  const setD = (k, v) => setDraft(p => ({ ...p, [k]: v }));

  function addDoctor() {
    if (!draft.name || !draft.specialty) return;
    setDoctors(p => [...p, { ...draft, id: Date.now() }]);
    setDraft({ name: '', specialty: '', degrees: '', exp: '', fee: '' });
  }

  return (
    <div className="space-y-5">
      {doctors.length > 0 && (
        <div className="space-y-2">
          {doctors.map(doc => (
            <div key={doc.id} className="flex items-center gap-3 bg-violet-50 border border-violet-100 rounded-xl px-4 py-3">
              <div className="w-9 h-9 bg-violet-100 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-violet-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-800 text-sm truncate">{doc.name}</p>
                <p className="text-xs text-violet-600">{doc.specialty} · {doc.degrees}</p>
              </div>
              <span className="text-xs font-bold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded">{doc.fee}</span>
              <button onClick={() => setDoctors(p => p.filter(d => d.id !== doc.id))} className="text-slate-300 hover:text-red-400 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="border border-dashed border-slate-300 rounded-2xl p-4 space-y-3 bg-slate-50/60">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
          <Plus className="w-3.5 h-3.5" /> Add New Doctor
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Full Name *" value={draft.name} onChange={v => setD('name', v)} placeholder="Dr. Alok Baidya" small />
          <Field label="Specialty *" value={draft.specialty} onChange={v => setD('specialty', v)} placeholder="Cardiologist" small />
          <Field label="Degrees" value={draft.degrees} onChange={v => setD('degrees', v)} placeholder="MBBS, MD" small />
          <Field label="Experience" value={draft.exp} onChange={v => setD('exp', v)} placeholder="10+ Years" small />
          <Field label="Consultation Fee" value={draft.fee} onChange={v => setD('fee', v)} placeholder="₹800" small />
        </div>
        <button onClick={addDoctor} disabled={!draft.name || !draft.specialty}
          className="flex items-center gap-1.5 text-sm font-bold text-violet-600 disabled:text-slate-400 hover:text-violet-800 transition-colors py-1">
          <Plus className="w-4 h-4" /> Add to List
        </button>
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-slate-400">{doctors.length} doctor{doctors.length !== 1 ? 's' : ''} added</span>
        <button onClick={() => onSave({ doctors })} disabled={doctors.length === 0}
          className="bg-gradient-to-r from-violet-500 to-purple-500 disabled:opacity-40 text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:from-violet-600 hover:to-purple-600 transition-all shadow-md">
          Save & Continue →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 3: Doctor Time Slots
// ─────────────────────────────────────────────────────────────────────────────
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function StepDoctorSlots({ onSave, initialData, doctors }) {
  const [slots, setSlots] = useState(initialData?.slots || {});
  const [activeDr, setActiveDr] = useState(doctors?.[0]?.id ?? null);

  function toggleDay(drId, day) {
    setSlots(p => {
      const curr = p[drId]?.days || [];
      return { ...p, [drId]: { ...p[drId], days: curr.includes(day) ? curr.filter(d => d !== day) : [...curr, day] } };
    });
  }
  function setTime(drId, field, val) {
    setSlots(p => ({ ...p, [drId]: { ...p[drId], [field]: val } }));
  }

  const allSet = doctors?.length > 0 && doctors.every(d => slots[d.id]?.days?.length > 0 && slots[d.id]?.from && slots[d.id]?.to);

  if (!doctors || doctors.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <User className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="font-medium">No doctors added yet.</p>
        <p className="text-sm mt-1">Go back to Step 2 and add doctors first.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex gap-2 flex-wrap">
        {doctors.map(d => {
          const hasSlot = slots[d.id]?.days?.length > 0 && slots[d.id]?.from && slots[d.id]?.to;
          return (
            <button key={d.id} onClick={() => setActiveDr(d.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${activeDr === d.id ? 'bg-orange-500 text-white border-orange-500 shadow' :
                  hasSlot ? 'bg-green-50 text-green-700 border-green-300' :
                    'bg-white text-slate-600 border-slate-200 hover:border-orange-300'
                }`}>
              {hasSlot && <CheckCircle2 className="w-3 h-3" />}
              {d.name.replace('Dr. ', 'Dr. ')}
            </button>
          );
        })}
      </div>

      {activeDr && doctors.map(d => d.id !== activeDr ? null : (
        <div key={d.id} className="space-y-4">
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
            <p className="text-xs font-bold text-orange-700 mb-3 uppercase tracking-wider">{d.name} — Available Days</p>
            <div className="flex gap-2 flex-wrap">
              {DAYS.map(day => {
                const active = slots[d.id]?.days?.includes(day);
                return (
                  <button key={day} onClick={() => toggleDay(d.id, day)}
                    className={`w-12 h-10 rounded-lg text-xs font-bold transition-all border-2 ${active ? 'bg-orange-500 text-white border-orange-500 shadow' : 'bg-white text-slate-500 border-slate-200 hover:border-orange-300'
                      }`}>
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">Start Time</label>
              <input type="time" value={slots[d.id]?.from || ''} onChange={e => setTime(d.id, 'from', e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-300 bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">End Time</label>
              <input type="time" value={slots[d.id]?.to || ''} onChange={e => setTime(d.id, 'to', e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-300 bg-slate-50" />
            </div>
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-slate-400">{allSet ? '✓ All doctors have slots' : 'Set availability for each doctor'}</span>
        <button onClick={() => onSave({ slots })} disabled={!allSet}
          className="bg-gradient-to-r from-orange-500 to-amber-400 disabled:opacity-40 text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:from-orange-600 hover:to-amber-500 transition-all shadow-md">
          Save & Continue →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STEP 4: Online Visibility
// ─────────────────────────────────────────────────────────────────────────────
const PLATFORM_LIST = ['Google Health', 'Practo', 'JustDial', 'Lybrate', 'Apollo 247'];

function StepOnlineListing({ onSave, initialData }) {
  const [visible, setVisible] = useState(initialData?.visible ?? null);
  const [acceptOnline, setAcceptOnline] = useState(initialData?.acceptOnline ?? false);
  const [platforms, setPlatforms] = useState(initialData?.platforms || []);

  function togglePlatform(p) {
    setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-bold text-slate-700 mb-3">Show this clinic to patients online?</p>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => setVisible(true)}
            className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${visible === true ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-emerald-300'
              }`}>
            <Eye className={`w-5 h-5 flex-shrink-0 ${visible === true ? 'text-emerald-600' : 'text-slate-400'}`} />
            <div>
              <p className={`font-bold text-sm ${visible === true ? 'text-emerald-700' : 'text-slate-600'}`}>Yes, show online</p>
              <p className="text-xs text-slate-400 mt-0.5">Patients can find & book</p>
            </div>
          </button>
          <button onClick={() => setVisible(false)}
            className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${visible === false ? 'border-slate-500 bg-slate-50' : 'border-slate-200 hover:border-slate-300'
              }`}>
            <EyeOff className={`w-5 h-5 flex-shrink-0 ${visible === false ? 'text-slate-600' : 'text-slate-400'}`} />
            <div>
              <p className={`font-bold text-sm ${visible === false ? 'text-slate-700' : 'text-slate-600'}`}>Keep private</p>
              <p className="text-xs text-slate-400 mt-0.5">Not visible publicly</p>
            </div>
          </button>
        </div>
      </div>

      <label className="flex items-center gap-4 cursor-pointer p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-colors">
        <div onClick={() => setAcceptOnline(p => !p)}
          className={`relative w-12 h-6 rounded-full transition-colors cursor-pointer flex-shrink-0 ${acceptOnline ? 'bg-emerald-500' : 'bg-slate-300'}`}>
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${acceptOnline ? 'left-7' : 'left-1'}`} />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-700">Accept online appointments</p>
          <p className="text-xs text-slate-500 mt-0.5">Patients can book directly through the platform</p>
        </div>
      </label>

      <div>
        <p className="text-sm font-bold text-slate-700 mb-3">List on partner platforms <span className="font-normal text-slate-400">(optional)</span></p>
        <div className="flex flex-wrap gap-2">
          {PLATFORM_LIST.map(p => (
            <button key={p} onClick={() => togglePlatform(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${platforms.includes(p) ? 'bg-emerald-100 border-emerald-400 text-emerald-700' : 'bg-white border-slate-200 text-slate-500 hover:border-emerald-300'
                }`}>
              {platforms.includes(p) ? '✓ ' : '+ '}{p}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-slate-400">{visible !== null ? '✓ Visibility set' : 'Choose a visibility option to continue'}</span>
        <button onClick={() => onSave({ visible, acceptOnline, platforms })} disabled={visible === null}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 disabled:opacity-40 text-white font-bold px-6 py-2.5 rounded-xl text-sm hover:from-emerald-600 hover:to-teal-600 transition-all shadow-md">
          Finish Setup ✓
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PROFILE SETUP MODAL
// ─────────────────────────────────────────────────────────────────────────────
const MODAL_STEPS = [
  { key: 'clinic_profile', title: 'Clinic Profile Details', subtitle: 'Basic information about your clinic', Icon: Building2, gradient: 'from-blue-500 to-cyan-400' },
  { key: 'add_doctors', title: 'Add Doctors', subtitle: 'Register the doctors working at this clinic', Icon: Stethoscope, gradient: 'from-violet-500 to-purple-500' },
  { key: 'doctor_slots', title: 'Doctor Time Slots', subtitle: 'Set weekly availability for each doctor', Icon: Timer, gradient: 'from-orange-500 to-amber-400' },
  { key: 'online_listing', title: 'Online Visibility', subtitle: 'Control how your clinic appears to patients', Icon: Globe, gradient: 'from-emerald-500 to-teal-500' },
];

function ProfileSetupModal({ isOpen, onClose }) {
  const { completed, complete, percentage } = useProgress();
  const [activeStep, setActiveStep] = useState(0);
  const [savedData, setSavedData] = useState({});
  const overlayRef = useRef(null);

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  function handleSave(stepKey, data) {
    setSavedData(p => ({ ...p, [stepKey]: data }));
    complete(stepKey);
    if (activeStep < MODAL_STEPS.length - 1) setActiveStep(s => s + 1);
    else onClose();
  }

  const cur = MODAL_STEPS[activeStep];
  const CurIcon = cur.Icon;

  return (
    <div
      ref={overlayRef}
      onClick={e => { if (e.target === overlayRef.current) onClose(); }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm"
      style={{ animation: 'fadeIn 0.18s ease' }}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
        style={{ animation: 'slideUp 0.22s ease' }}
      >

        {/* Gradient Header */}
        <div className={`bg-gradient-to-r ${cur.gradient} p-6 text-white relative flex-shrink-0`}>
          <button onClick={onClose}
            className="absolute right-5 top-5 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 bg-white/20 rounded-2xl flex items-center justify-center">
              <CurIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest">Step {activeStep + 1} of {MODAL_STEPS.length}</p>
              <h2 className="text-xl font-extrabold leading-tight">{cur.title}</h2>
            </div>
          </div>
          {/* Progress pills */}
          <div className="flex gap-1.5">
            {MODAL_STEPS.map((s, i) => (
              <button key={s.key} onClick={() => setActiveStep(i)}
                className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${i < activeStep ? 'bg-white' : i === activeStep ? 'bg-white/80' : 'bg-white/30'
                  }`} />
            ))}
          </div>
        </div>

        {/* Tab Nav */}
        <div className="flex border-b border-slate-100 flex-shrink-0 bg-white overflow-x-auto">
          {MODAL_STEPS.map((s, i) => {
            const SIcon = s.Icon;
            const done = !!completed[s.key];
            const active = activeStep === i;
            return (
              <button key={s.key} onClick={() => setActiveStep(i)}
                className={`flex-1 flex flex-col items-center gap-1.5 px-2 py-3 text-xs font-bold transition-all min-w-[72px] border-b-2 ${active ? 'border-slate-800 text-slate-800 bg-slate-50/50' :
                    done ? 'border-green-400 text-green-600' :
                      'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                  }`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center ${done ? 'bg-green-100' : active ? 'bg-slate-100' : 'bg-slate-50'}`}>
                  {done
                    ? <CheckCheck className="w-3.5 h-3.5 text-green-500" />
                    : <SIcon className="w-3.5 h-3.5" />}
                </span>
                <span className="text-center leading-tight hidden sm:block">{s.title.split(' ').slice(0, 2).join(' ')}</span>
              </button>
            );
          })}
        </div>

        {/* Form body */}
        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-sm text-slate-500 mb-5">{cur.subtitle}</p>

          {activeStep === 0 && <StepClinicProfile onSave={d => handleSave('clinic_profile', d)} initialData={savedData['clinic_profile']} />}
          {activeStep === 1 && <StepAddDoctors onSave={d => handleSave('add_doctors', d)} initialData={savedData['add_doctors']} />}
          {activeStep === 2 && <StepDoctorSlots onSave={d => handleSave('doctor_slots', d)} initialData={savedData['doctor_slots']} doctors={savedData['add_doctors']?.doctors || []} />}
          {activeStep === 3 && <StepOnlineListing onSave={d => handleSave('online_listing', d)} initialData={savedData['online_listing']} />}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-28 h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }} />
            </div>
            <span className="text-xs font-bold text-slate-500">{percentage}% complete</span>
          </div>
          {percentage === 100 && (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5 animate-pulse">
              <CheckCircle2 className="w-4 h-4" /> Booking Unlocked!
            </span>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0 }                        to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(28px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export default function ClinicDetail() {

  const { id } = useParams();

  return (
    <ProgressProvider>
      <ClinicDetailInner id={id} />
    </ProgressProvider>
  );
}

// =====================================================================================================================================================

const demoClinic = {
  id: 1,
  name: "XYZ Main Hospital & OPD",
  type: "Multispeciality Hospital",
  rating: 4.9,
  reviewsCount: 1240,
  about: "XYZ Main Hospital is a premier healthcare facility...",
  address: "Sector 5, Salt Lake City, Kolkata, West Bengal 700091",
  phone: "+91 800 123 4567",
  email: "contact@xyzmain.com",
  timing: "Open 24/7, Mon - Sun",
  coverImage: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=1600&auto=format&fit=crop",
  referredBy: { partnerName: "HealthNet Corporate Solutions", partnerId: "HN-2026-9981", status: "Premium Partner" },
  departments: ["Cardiology", "Neurology", "Orthopedics", "Pediatrics"],
  doctors: [
    { id: 1, name: "Dr. Alok Kumar Baidya", specialty: "Cardiologist", degrees: "MBBS, MD", exp: "15+ Years", fee: "₹1000" }
  ],
  reviews: [
    { id: 1, user: "Rajesh S.", rating: 5, date: "2 weeks ago", text: "Excellent facility..." }
  ],
  facilities: ["24/7 Emergency", "In-house Pharmacy", "Pathology Lab"],
  branches: [
    { id: 2, name: "XYZ Care Clinic", area: "New Town", distance: "4.2 km away", phone: "+91 800 111 2222" }
  ]
}

function ClinicDetailInner({ id }: any) {

  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);

  const [data, isLoading, error] = useFetch(`${baseUrl}/api/CompMast/GetCompDetails?CID=${id}&LOCID=0`, String(id));
  const clinic = data;
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!clinic) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Clinic Not Found</h2>
        <Link to="/clinics" className="text-cyan-600 hover:underline">Return to Clinics List</Link>
      </div>
    );
  }

  if (isLoading) return <Loader size={4} local />
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans pb-24">
      <ProfileSetupModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      {/* Dynamic Cover Image */}
      <div className="w-full h-64 md:h-80 relative">
        <img 
          src={`${srcUrl}/Content/CompanyLogo/${clinic.LogoUrl}`} 
          onError={({ currentTarget }) => {
            currentTarget.onerror = null;                                   // prevents looping
            currentTarget.src = '/img/logo/opd2.png';
          }}
          alt={clinic.COMPNAME} 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">

        {/* Main Header Card */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {clinic.CATCHLINE}
                </span>
                <span className="flex items-center gap-1 bg-green-50 text-green-700 text-sm font-bold px-2 py-0.5 rounded">
                  <Star className="w-3.5 h-3.5 fill-current" /> {demoClinic.rating}
                </span>
                <span className="text-slate-500 text-sm hover:underline cursor-pointer">
                  ({demoClinic.reviewsCount} Patient Reviews)
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">{clinic.COMPNAME}</h1>
              <div className="flex items-center gap-2 text-slate-500 font-medium">
                <MapPin className="w-4 h-4 text-cyan-500" />
                <p>{clinic.ADDRESS}</p>
              </div>
            </div>

            {/* <button className="w-full md:w-auto bg-cyan-500 hover:bg-cyan-600 text-white text-lg font-bold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 flex-shrink-0">
              <Calendar className="w-5 h-5" />
              Book Appointment
            </button> */}

            {/* <Link to={`/booking/${encodeURIComponent(clinic.EncCompanyId)}`} className="w-full md:w-auto bg-cyan-500 hover:bg-cyan-600 text-white text-lg font-bold px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 flex-shrink-0" >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </Link> */}
            <BookButton href={`/booking/${encodeURIComponent(clinic.EncCompanyId)}`} onOpenModal={openModal} />
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT COLUMN: Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Referred By / Partner Banner */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Verified Corporate Partner</p>                
                <p className="text-slate-800 font-medium">
                  This clinic is officially referred by
                  <Link to={`/partner/${demoClinic.referredBy.partnerId}`} className="font-bold text-blue-600 hover:underline ml-1">
                    {demoClinic.referredBy.partnerName}
                  </Link>
                </p>
                <p className="text-sm text-slate-500 mt-1">Partner ID: {demoClinic.referredBy.partnerId} • {demoClinic.referredBy.status}</p>
              </div>
            </div>

            {/* About Section */}
            <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-cyan-500" /> About Clinic
              </h2>
              <p className="text-slate-600 leading-relaxed font-light">
                {demoClinic.about}
              </p>
            </section>

            {/* Other Branches Section */}
            {demoClinic.branches && demoClinic.branches.length > 0 && (
              <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                  <Map className="w-5 h-5 text-cyan-500" /> Other Branches in Network
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {demoClinic.branches.map((branch) => (
                    <Link
                      to={`/clinic/${branch.id}`}
                      key={branch.id}
                      className="group border border-slate-100 rounded-2xl p-5 hover:border-cyan-300 hover:shadow-md hover:bg-cyan-50/30 transition-all flex flex-col"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">{branch.name}</h4>
                      </div>
                      <p className="text-sm font-medium text-slate-600 mb-1">{branch.area}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                        <span className="bg-slate-100 px-2 py-1 rounded">{branch.distance}</span>
                        <span>•</span>
                        <span>{branch.phone}</span>
                      </div>
                      <div className="mt-auto flex items-center text-sm font-bold text-cyan-600 gap-1 group-hover:gap-2 transition-all">
                        View Branch Details <ArrowRight className="w-4 h-4" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Departments */}
            <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-5 flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-500" /> Departments & Specialties
              </h2>
              <div className="flex flex-wrap gap-3">
                {demoClinic.departments.map((dept, idx) => (
                  <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-700 font-medium px-4 py-2 rounded-lg text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" /> {dept}
                  </span>
                ))}
              </div>
            </section>

            {/* Doctors */}
            <section className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-cyan-500" /> Available Doctors
                </h2>
                <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {demoClinic.doctors.map((doc) => (
                  <div key={doc.id} className="border border-slate-100 rounded-2xl p-4 hover:border-blue-200 hover:shadow-md transition-all group">
                    <div className="flex gap-4">
                      <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-slate-400" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{doc.name}</h4>
                        <p className="text-sm text-cyan-600 font-medium mb-1">{doc.specialty}</p>
                        <p className="text-xs text-slate-500 mb-3">{doc.degrees} • {doc.exp}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-700">{doc.fee}</span>
                          <button className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-1.5 rounded-lg text-sm font-bold transition-colors">
                            Book
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* RIGHT COLUMN: Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">

              {/* PROGRESS BAR */}
              <BookingProgressBar onOpenModal={openModal} />

              {/* Contact Info Card */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-5">Clinic Details</h3>

                <ul className="space-y-5">
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-cyan-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-800">Timings</p>
                      <p className="text-sm text-slate-500">{demoClinic.timing}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-cyan-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-800">Phone</p>
                      <p className="text-sm text-slate-500">{clinic.CONTACT1} {clinic.CONTACT2 && ' / ' + clinic.CONTACT2}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-cyan-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-800">Email</p>
                      <p className="text-sm text-slate-500">{clinic.MAILID}</p>
                    </div>
                  </li>
                </ul>

                <hr className="my-6 border-slate-100" />

                <button className="w-full flex items-center justify-center gap-2 border border-blue-600 text-blue-600 font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors">
                  <Navigation className="w-4 h-4" /> Get Directions
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}