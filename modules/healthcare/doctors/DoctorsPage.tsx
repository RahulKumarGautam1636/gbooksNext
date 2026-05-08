// @ts-nocheck
'use client';
import { getDatesArray, getFrom, useDept } from "@/components/utils";
import { baseUrl, zero } from "@/constants";
import { RootState } from "@/store/store";
import { useState, useMemo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "@/lib/router";

// ─── Data ────────────────────────────────────────────────────────────────────
const specialities = [
  "Anesthesiologist", "Cardiologist", "Consultant General Physician",
  "Dentist", "ENT", "Gastroenterologist", "Neurologist", "Orthopedic",
  "Pediatrician", "Psychiatrist", "Radiologist", "Urologist",
];

const doctors2 = [
  { id: 1, name: "Dr. Ananya Roy", spec: "Cardiologist", qual: "Doctor of Medicine (MD) in General Medicine", fees: 800, gender: "F", days: [0, 2, 4] },
  { id: 2, name: "Dr. Aditya Sharma", spec: "General Physician", qual: "MBBS, MD in General Medicine", fees: 500, gender: "M", days: [0, 1, 3, 5] },
  { id: 3, name: "Dr. Amar Verma", spec: "General Physician", qual: "MBBS, MD", fees: 1000, gender: "M", days: [0, 3, 6] },
  { id: 4, name: "Dr. Priya Sen", spec: "Pediatrician", qual: "MBBS, MD in Pediatrics", fees: 700, gender: "F", days: [1, 3, 5] },
  { id: 5, name: "Dr. Rohan Das", spec: "Orthopedic", qual: "MS Orthopedics, MBBS", fees: 900, gender: "M", days: [2, 4, 6] },
  { id: 6, name: "Dr. Meera Joshi", spec: "Dentist", qual: "BDS, MDS in Prosthodontics", fees: 400, gender: "F", days: [0, 2, 5] },
  { id: 7, name: "Dr. Kabir Khan", spec: "ENT", qual: "MS ENT, MBBS", fees: 650, gender: "M", days: [1, 4, 6] },
  { id: 8, name: "Dr. Sanya Bose", spec: "Neurologist", qual: "DM Neurology, MBBS", fees: 1200, gender: "F", days: [2, 5] },
  { id: 9, name: "Dr. Arjun Mehta", spec: "Gastroenterologist", qual: "DM Gastroenterology, MD", fees: 1100, gender: "M", days: [0, 3] },
  { id: 10, name: "Dr. Neha Gupta", spec: "Anesthesiologist", qual: "MD Anesthesiology, MBBS", fees: 850, gender: "F", days: [1, 3, 5] },
  { id: 11, name: "Dr. Suresh Rao", spec: "Radiologist", qual: "MD Radiology, MBBS", fees: 750, gender: "M", days: [0, 2, 4] },
  { id: 12, name: "Dr. Tanya Mishra", spec: "Psychiatrist", qual: "MD Psychiatry, MBBS", fees: 950, gender: "F", days: [2, 4, 6] },
];

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];
const STRIP_SIZE = 14;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function addDays(base, n) {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
}
function formatDisplay(d) {
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

// ─── Icons ────────────────────────────────────────────────────────────────────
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

// ─── Custom Checkbox ──────────────────────────────────────────────────────────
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

// ─── Doctor Avatar ────────────────────────────────────────────────────────────
function DoctorAvatar({ gender, size = "md" }) {
  const dims = size === "lg" ? "w-16 h-16" : "w-14 h-14";
  const svgW = size === "lg" ? 38 : 34;
  const svgH = size === "lg" ? 48 : 44;
  return (
    <div className={`${dims} rounded-full flex items-center justify-center flex-shrink-0`}
      style={{ background: "linear-gradient(135deg,#e0f7fa,#dbeafe)" }}>
      {gender === "F" ? (
        <svg width={svgW} height={svgH} viewBox="0 0 40 52" fill="none">
          <circle cx="20" cy="14" r="10" fill="#a5d8e0" />
          <path d="M4 48c0-9 7-16 16-16s16 7 16 16" fill="#0891b2" />
          <rect x="15" y="30" width="10" height="8" rx="2" fill="#fff" />
        </svg>
      ) : (
        <svg width={svgW} height={svgH} viewBox="0 0 40 52" fill="none">
          <circle cx="20" cy="13" r="10" fill="#a5d8e0" />
          <path d="M4 48c0-9 7-16 16-16s16 7 16 16" fill="#0891b2" />
          <rect x="15" y="30" width="10" height="7" rx="2" fill="#fff" />
          <rect x="17" y="24" width="6" height="8" rx="1" fill="#e2e8f0" />
        </svg>
      )}
    </div>
  );
}

// ─── Doctor Card (Horizontal Layout) ──────────────────────────────────────────
function DoctorCard({ doc }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col gap-4
                    transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl
                    hover:shadow-cyan-100/50 hover:border-cyan-200/80 group">
      {/* Top row: avatar + info + fees */}
      <div className="flex items-start gap-4">
        <DoctorAvatar gender={doc.gender} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="font-bold text-[15px] text-slate-900 truncate leading-tight">{doc.name}</p>
              <p className="text-xs text-cyan-600 font-semibold mt-1">{doc.spec}</p>
              <p className="text-xs text-slate-400 mt-0.5 truncate leading-relaxed">{doc.qual}</p>
            </div>
            <span className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-100
                             px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
              Fees : {doc.fees}
            </span>
          </div>
        </div>
      </div>
      {/* Bottom row: buttons */}
      <div className="flex gap-3">
        <Link to="/doctors" className="flex-1 py-2.5 text-xs font-bold rounded-xl border-2 border-cyan-500
                           text-cyan-600 bg-white hover:bg-cyan-50 transition-all tracking-widest
                           active:scale-[0.97]">
          VIEW
        </Link>
        <button
          className="flex-1 py-2.5 text-xs font-bold rounded-xl text-white tracking-widest
                     shadow-md shadow-cyan-200/40
                     bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg hover:shadow-cyan-300/40
                     transition-all active:scale-[0.97]"
        >
          BOOK
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function DoctorsPage() {
  const today = new Date(2026, 3, 2); // swap with new Date() in production

  const [selectedOffset, setSelectedOffset] = useState(0);
  const [stripStart, setStripStart] = useState(0);
  const [selectedSpec, setSelectedSpec] = useState("all");
  const [specSearch, setSpecSearch] = useState("");
  const [docSearch, setDocSearch] = useState("");
  const [searchType, setSearchType] = useState("Doctor");
  const { id } = useParams();
  console.log(id);
  

  const selectedDate = addDays(today, selectedOffset);
  const selectedDOW = selectedDate.getDay();
  const monthLabel = `${MONTH_NAMES[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
  const displayDate = formatDisplay(selectedDate);

  const stripDates = Array.from({ length: STRIP_SIZE }, (_, i) => ({
    offset: stripStart + i,
    date: addDays(today, stripStart + i),
  }));

  const filtered = useMemo(() => {
    let list = doctors2;
    if (selectedSpec !== "all")
      list = list.filter(d => d.spec.toLowerCase() === selectedSpec.toLowerCase());
    if (docSearch.trim()) {
      const q = docSearch.toLowerCase();
      list = searchType === "Doctor"
        ? list.filter(d => d.name.toLowerCase().includes(q))
        : list.filter(d => d.spec.toLowerCase().includes(q));
    }
    return list;
  }, [selectedSpec, docSearch, searchType]);

  const available = filtered.filter(d => d.days.includes(selectedDOW));
  const others = filtered.filter(d => !d.days.includes(selectedDOW));

  const visibleSpecs = specialities.filter(s =>
    s.toLowerCase().includes(specSearch.toLowerCase())
  );

  function handleSelectSpec(val) {
    setSelectedSpec(prev => (prev === val ? "all" : val));
  }

  const activeRowStyle = {
    background: "linear-gradient(to right,#06b6d4,#2563eb)",
    color: "#fff",
    fontWeight: 600,
  };
  const inactiveRowStyle = {};

  // NEW WORK ----------------------------------------------------------------------------------------------------------------------------

  const dispatch = useDispatch();
  // const isLoggedIn = useSelector((state: RootState) => state.isLoggedIn);
  // const user = useSelector((state: any) => state.user);
  // const company = useSelector((state: RootState) => state.company.info);
  const { list, selected, status, error } = useSelector((state: RootState) => state.companies);
  const depts = useSelector((state: RootState) => state.depts);
  const isMobile = useSelector((state: RootState) => state.isMobile);
  const compCode = useSelector((state: RootState) => state.compCode);
  const [doctors, setDoctors] = useState({ loading: true, data: { PartyMasterList: [], CompanyMasterList: [] }, err: { status: false, msg: "" } });
  const [otherDayDoctors, setOtherDayDoctors] = useState({ loading: true, data: { PartyMasterList: [], CompanyMasterList: [] }, err: { status: false, msg: "" } });
  const [filterdates, setFilterDates] = useState({ dates: getDatesArray(new Date(), 30), activeDate: new Date().toLocaleDateString("en-TT") });
  const { deptId } = useDept('OPD')[0]; 
  const [selectionActive, setSelectionActive] = useState(false);
  
  useEffect(() => {
    let controller = new AbortController();
    const getDoctors = async (companyCode: string, subCode: string, activeDate: string) => {
      if (!companyCode || subCode === undefined || !activeDate) return;
      const res = await getFrom(`${baseUrl}/api/Values/Get?CID=${companyCode}&type=INTDOCT&prefixText=&Specialist=${subCode}&Sdate=${activeDate}&Area=&Pin=&LowerFeesRange=&UpperFeesRange=`, {}, setDoctors, controller.signal);
      if (res) {
        setTimeout(() => {
          setDoctors((pre) => ({ loading: false, data: { ...pre.data, PartyMasterList: res.data }, err: { status: false, msg: "" } }));
        }, 500);
      }
    };
    getDoctors(selected.EncCompanyId, depts.selected?.SubCode, filterdates.activeDate);
    return () => controller.abort();
  }, [selected.EncCompanyId, depts.selected?.SubCode, filterdates.activeDate]);

  useEffect(() => {
    let controller = new AbortController();
    const getOtherDayDoctors = async (companyCode: string, subCode: string, catId: number) => {
      if (!companyCode || subCode === undefined || !catId) return;
      const res = await getFrom(`${baseUrl}/api/Values/GetAllDoctors?CID=${companyCode}&SID=${subCode}&CatId=${catId}`, {}, setOtherDayDoctors, controller.signal);
      if (res) {
        setTimeout(() => {
          setOtherDayDoctors((pre) => ({ loading: false, data: { ...pre.data, PartyMasterList: res.data }, err: { status: false, msg: "" } }));
        }, 500);
      }
    };
    getOtherDayDoctors(selected.EncCompanyId, depts.selected?.SubCode, deptId);
    return () => controller.abort();
  }, [selected.EncCompanyId, depts.selected?.SubCode, deptId]);


// ------------------------------------------------------------------------------
  const [isOpen, setIsOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('Doctor');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTypes = [
    'Doctor',
    // 'Clincs',
  ];

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setIsOpen(false);
  };

  const handleCloseSearch = () => {
    setFoundDoctors({loading: false, data: {PartyMasterList: [], CompanyMasterList: []}, err: {status: false, msg: ''}})
    setSearchKey({query: '', filterBy: 'INTDOCT'})
    setFoundDoctorViewActive(false);
  };


  const [searchKey, setSearchKey] = useState({query: '', filterBy: 'INTDOCT'});
  const [foundDoctors, setFoundDoctors] = useState({loading: false, data: {PartyMasterList: [], CompanyMasterList: []}, err: {status: false, msg: ''}});
  const [foundDoctorViewActive, setFoundDoctorViewActive] = useState(false);

    useEffect(() => {
        const getSearchResult = async (companyCode: string, key: string) => {                      
            if (!companyCode) return alert('no companyCode received');                  
                const res = await getFrom(`${baseUrl}/api/search/Get?CID=${companyCode}&Type=${key.filterBy}&SearchString=${key.query}`, {}, setFoundDoctors);
            if (res) {
                setFoundDoctors(res);
            } else {
                console.log('No data received');
            }
        }  
        const timer = setTimeout(() => {
            if (searchKey.query.length < 2) return;
            // if (compCode === defaultId) {
            //     getSearchResult(zero, searchKey);                 // search every company if default company compCode.
            // } else {
                getSearchResult(compCode, searchKey);             // search only the current company if not default company compCode.
            // }
            setFoundDoctorViewActive(true);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchKey, zero, compCode])

  const handleSearchInput = (e) => {
    setSearchKey(pre => ({...pre, [e.target.name]: e.target.value}));
    // setListActive(true); 
  }

  const [filterDeptText, setFilterDeptText] = useState('')
  const [filterDept, setFilterDept] = useState('')
  const filteredDepartments = depts.list.filter((i: any) => ((i.Description).toLowerCase()).includes((filterDept).toLowerCase())); 

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#f0f4f8" }}>
      <div className="flex" style={{ minHeight: "100vh" }}>
        {/* ── SIDEBAR ─────────────────────────────────────────────────────── */}
        <aside
          className="bg-white border-r border-slate-200/80 self-start
                     shadow-sm shadow-slate-200/50"
          style={{ width: 280, minWidth: 280 }}
        >
          <div className="p-5">
            <p className="text-base font-bold text-slate-800 mb-4 tracking-tight">Select Department</p>

            {/* Spec search with gradient button */}
            <div className="flex gap-2 mb-4">
              <input
                value={specSearch}
                onChange={(e) => setSpecSearch(e.target.value)}
                placeholder="Search Specialities"
                className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 text-xs outline-none
                           focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all
                           placeholder:text-slate-400"
              />
              <button
                className="w-10 h-10 flex items-center justify-center rounded-lg text-white
                           flex-shrink-0 shadow-md shadow-blue-200/40 transition-all
                           bg-gradient-to-r from-cyan-500 to-blue-600
                           hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg
                           active:scale-95"
              >
                <SearchIcon size={15} color="#fff" />
              </button>
            </div>

            {/* ALL row */}
            <button
              onClick={() => setSelectedSpec("all")}
              style={selectedSpec === "all" ? activeRowStyle : inactiveRowStyle}
              className={`w-full flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm mb-1
                          transition-all
                          ${selectedSpec !== "all" ? "hover:bg-slate-50 text-slate-700" : ""}`}
            >
              <SidebarCheckbox checked={selectedSpec === "all"} />
              <span className="flex-1 text-left">All</span>
              <ChevronRight active={selectedSpec === "all"} />
            </button>

            {/* Spec list */}
            <div className="flex flex-col gap-0.5">
              {visibleSpecs.map((s) => {
                const isActive = selectedSpec === s;
                return (
                  <button
                    key={s}
                    onClick={() => handleSelectSpec(s)}
                    style={isActive ? activeRowStyle : inactiveRowStyle}
                    className={`w-full flex items-center gap-2.5 px-3 py-3 rounded-xl text-[13px]
                                transition-all
                                ${!isActive ? "hover:bg-slate-50 text-slate-600" : ""}`}
                  >
                    {/* <SidebarCheckbox checked={isActive} /> */}
                    <span className="flex-1 text-left">{s}</span>
                    <ChevronRight active={isActive} />
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ── MAIN ────────────────────────────────────────────────────────── */}
        <main className="flex-1 min-w-0 p-6 flex flex-col gap-5">
          {/* Calendar Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100">
            <div className="flex justify-between items-center mb-5 gap-3 flex-wrap">
              <p className="text-2xl font-extrabold text-slate-900 tracking-tight">{monthLabel}</p>

              <div className="flex items-center gap-2 flex-shrink-0">
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="border border-slate-200 rounded-lg px-3 py-2.5 text-xs outline-none
                             focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100
                             font-semibold text-slate-700 bg-white transition-all cursor-pointer"
                >
                  <option>Doctor</option>
                  <option>Speciality</option>
                </select>
                <input
                  value={docSearch}
                  onChange={(e) => setDocSearch(e.target.value)}
                  placeholder={`Search ${searchType}`}
                  className="border border-slate-200 rounded-lg px-3 py-2.5 text-xs outline-none
                             focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100
                             transition-all w-40 placeholder:text-slate-400"
                />
                <button
                  className="w-10 h-10 flex items-center justify-center rounded-lg text-white
                             flex-shrink-0 shadow-md shadow-blue-200/40 transition-all
                             bg-gradient-to-r from-cyan-500 to-blue-600
                             hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg
                             active:scale-95"
                >
                  <SearchIcon size={15} color="#fff" />
                </button>
              </div>
            </div>

            {/* Date Strip */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setStripStart((s) => Math.max(0, s - 7))}
                className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center
                           hover:border-cyan-400 hover:text-cyan-600 hover:bg-cyan-50/50
                           transition-all flex-shrink-0 text-slate-400 active:scale-90"
              >
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div className="flex gap-1.5 overflow-hidden flex-1">
                {stripDates.map(({ offset, date }) => {
                  const isActive = offset === selectedOffset;
                  return (
                    <button
                      key={offset}
                      onClick={() => setSelectedOffset(offset)}
                      style={isActive ? { background: "linear-gradient(to bottom,#06b6d4,#2563eb)", border: "none", color: "#fff" } : {}}
                      className={`flex-1 min-w-0 rounded-xl py-2 text-center border transition-all
                                  ${isActive ? "shadow-md shadow-cyan-200/50" : "bg-white border-slate-200 text-slate-600 hover:border-cyan-300 hover:text-cyan-600 hover:bg-cyan-50/30"}`}
                    >
                      <div className="text-[10px] font-semibold leading-none tracking-wide uppercase">{DAY_NAMES[date.getDay()]}</div>
                      <div className="text-base font-extrabold leading-tight mt-1">{String(date.getDate()).padStart(2, "0")}</div>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setStripStart((s) => s + 7)}
                className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center
                           hover:border-cyan-400 hover:text-cyan-600 hover:bg-cyan-50/50
                           transition-all flex-shrink-0 text-slate-400 active:scale-90"
              >
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Available Doctors */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100">
            <div className="flex justify-between items-center mb-5">
              <p className="text-base font-bold text-slate-900">
                Available Doctors on <span className="text-orange-500 font-extrabold">{displayDate}</span>
              </p>
              <p className="text-sm text-slate-500">
                Available : <span className="font-extrabold text-cyan-600 text-lg">{available.length}</span>
              </p>
            </div>
            {available.length > 0 ? (
              <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
                {available.map((doc) => (
                  <DoctorCard key={doc.id} doc={doc} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-400 text-sm">No doctors available on this date.</p>
              </div>
            )}
          </div>

          {/* Other Doctors */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100">
            <div className="flex justify-between items-center mb-5">
              <p className="text-base font-bold text-slate-900">All Doctors available on other days</p>
              <p className="text-sm text-slate-500">{others.length} doctors found</p>
            </div>
            {others.length > 0 ? (
              <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
                {others.map((doc) => (
                  <DoctorCard key={doc.id} doc={doc} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-400 text-sm">No other doctors found.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}