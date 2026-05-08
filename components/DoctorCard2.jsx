'use client';
// import React, { useState } from 'react';
// import { Phone, ChevronLeft, ChevronRight } from 'lucide-react';
// const DoctorCard2 = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedDate] = useState('22/08/2025');

//   const doctors = [
//     {
//       id: 1,
//       name: 'Dr Mahesh Goenka',
//       specialty: 'Gastroenterology & Hepatology',
//       experience: '45+ Years',
//       degree: 'MBBS, MD, DM(Gastro), MNAMS, FACG, FASGE(USA)',
//       languages: ['English', 'Hindi', 'Bangla'],
//       timing: '11:00 – 11:01',
//       days: 'Mon - Sun',
//       hospital: 'Gbooks, Kolkata',
//       photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop' // demo image
//     },
//     {
//       id: 2,
//       name: 'Dr Rohit Kumar',
//       specialty: 'Neurologist',
//       experience: '12 Years',
//       degree: 'MBBS, MD (Med), DM (Neuro)',
//       languages: ['English', 'Hindi'],
//       timing: '10:00 – 12:00',
//       days: 'Mon - Sat',
//       hospital: 'Gbooks, Kolkata',
//       photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=400&auto=format&fit=crop'
//     },
//     {
//       id: 3,
//       name: 'Dr Mahesh Goenka',
//       specialty: 'Gastroenterology & Hepatology',
//       experience: '45+ Years',
//       degree: 'MBBS, MD, DM(Gastro), MNAMS, FACG, FASGE(USA)',
//       languages: ['English', 'Hindi', 'Bangla'],
//       timing: '11:00 – 11:01',
//       days: 'Mon - Sun',
//       hospital: 'Gbooks, Kolkata',
//       photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop' // demo image
//     },
//     {
//       id: 4,
//       name: 'Dr Rohit Kumar',
//       specialty: 'Neurologist',
//       experience: '12 Years',
//       degree: 'MBBS, MD (Med), DM (Neuro)',
//       languages: ['English', 'Hindi'],
//       timing: '10:00 – 12:00',
//       days: 'Mon - Sat',
//       hospital: 'Gbooks, Kolkata',
//       photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=400&auto=format&fit=crop'
//     },
//     {
//       id: 5,
//       name: 'Dr Mahesh Goenka',
//       specialty: 'Gastroenterology & Hepatology',
//       experience: '45+ Years',
//       degree: 'MBBS, MD, DM(Gastro), MNAMS, FACG, FASGE(USA)',
//       languages: ['English', 'Hindi', 'Bangla'],
//       timing: '11:00 – 11:01',
//       days: 'Mon - Sun',
//       hospital: 'Gbooks, Kolkata',
//       photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop' // demo image
//     },
//     {
//       id: 6,
//       name: 'Dr Rohit Kumar',
//       specialty: 'Neurologist',
//       experience: '12 Years',
//       degree: 'MBBS, MD (Med), DM (Neuro)',
//       languages: ['English', 'Hindi'],
//       timing: '10:00 – 12:00',
//       days: 'Mon - Sat',
//       hospital: 'Gbooks, Kolkata',
//       photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=400&auto=format&fit=crop'
//     },
//   ];

//   const itemsPerPage = 6;
//   const totalPages = Math.ceil(doctors.length / itemsPerPage);

//   const Bullet = () => <span className="mx-1.5 text-secondary-700">•</span>;

//   const InfoChip = ({ children }) => (
//     <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded-full border border-secondary-700/20 bg-white shadow-sm text-slate-700">
//       {children}
//     </span>
//   );

//   return (
//     <div className="w-full bg-white">
//       {/* Header */}
//       <div className="mb-3">
//         <h3 className="text-sm font-semibold text-slate-800">
//           All Available Doctors Realated to • <span className="text-secondary-700">ENT</span>
//         </h3>
//         <p className="text-[10px] text-slate-600 mt-0.5">{doctors.length} doctors found</p>
//       </div>

//       {/* Cards – Apollo-like horizontal layout */}
//       <div className="space-y-3 overflow-x-auto max-h-screen">
//         {doctors.map((d,index) => (
//           <div
//             key={index+"doc"}
//             className="rounded-2xl border border-secondary-700/30 bg-white shadow-[0_2px_12px_rgba(2,44,34,0.06)] p-3 md:p-4"
//           >
//             <div className="grid grid-cols-[96px,1fr,220px] items-center gap-3 md:gap-4">
//               {/* Photo */}
//               <div className="row-span-2 md:row-span-3">
//                 <img
//                   src={d.photo}
//                   alt={d.name}
//                   className="h-24 w-24 md:h-28 md:w-28 rounded-lg object-cover border border-secondary-700/20"
//                 />
//               </div>

//               {/* Primary info */}
//               <div className="min-w-0">
//                 <h3 className="text-base md:text-lg font-semibold text-slate-900 truncate">{d.name}</h3>
//                 <p className="text-sm text-slate-700 mt-0.5 flex flex-wrap items-center">
//                   <span>{d.specialty}</span>
//                   <Bullet />
//                   <span>{d.experience} experience</span>
//                 </p>
//                 <p className="text-[12px] md:text-[13px] text-slate-600 mt-1">{d.degree}</p>
//               </div>

//               {/* CTA right */}
//               <div className="col-start-3 row-start-1 row-end-4 hidden md:flex items-center justify-center">
//                 <button className="w-full max-w-[220px] h-12 rounded-full bg-secondary-100 hover:bg-secondary-200 text-slate-900 font-semibold tracking-wide shadow-[inset_0_-2px_0_rgba(0,0,0,0.06)] transition">
//                   BOOK APPOINTMENT
//                 </button>
//               </div>

//               {/* Divider under primary */}
//               <div className="col-span-2 md:col-span-1 border-t border-slate-200/70 my-2" />

//               {/* Meta row */}
//               <div className="flex flex-wrap items-center gap-2 min-w-0">
//                 <div className="flex items-center gap-3 text-[12px] text-slate-700">
//                   <span className="truncate">{d.languages.join(' · ')}</span>
//                   <Bullet />
//                   <span>{d.timing}</span>
//                   <Bullet />
//                   <span>{d.days}</span>
//                 </div>
//               </div>

//               {/* Chips + Call */}
//               <div className="flex items-center gap-2 flex-wrap">
//                 <InfoChip>
//                   <span className="h-2 w-2 rounded-full bg-secondary-600 inline-block" />
//                   {d.hospital}
//                 </InfoChip>

//                 <button className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-secondary-800 text-white text-sm font-semibold shadow hover:bg-secondary-900 transition">
//                   <Phone className="h-4 w-4" />
//                   CALL
//                 </button>
//               </div>

//               {/* Mobile CTA */}
//               <div className="md:hidden col-span-2 mt-3">
//                 <button className="w-full h-11 rounded-full bg-secondary-100 hover:bg-secondary-200 text-slate-900 font-semibold tracking-wide shadow-[inset_0_-2px_0_rgba(0,0,0,0.06)] transition">
//                   BOOK APPOINTMENT
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Pagination */}
//       <div className="mt-3 rounded-lg p-2 border border-secondary-700/20 bg-white">
//         <div className="flex items-center justify-between">
//           <p className="text-[11px] text-slate-700">Page {currentPage} of {totalPages}</p>
//           <div className="flex items-center gap-1">
//             <button
//               onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
//               disabled={currentPage === 1}
//               className="p-1 text-xs text-slate-700 bg-white border border-secondary-700/20 rounded hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
//             >
//               <ChevronLeft className="h-3 w-3" />
//             </button>
//             {[...Array(Math.min(3, totalPages))].map((_, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => setCurrentPage(idx + 1)}
//                 className={`w-6 h-6 rounded text-[10px] font-medium border transition 
//                   ${currentPage === idx + 1 ? 'text-white bg-secondary-700 border-secondary-700' : 'text-slate-700 bg-white border-secondary-700/20 hover:bg-secondary-50'}`}
//               >
//                 {idx + 1}
//               </button>
//             ))}
//             <button
//               onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
//               disabled={currentPage === totalPages}
//               className="p-1 text-xs text-slate-700 bg-white border border-secondary-700/20 rounded hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
//             >
//               <ChevronRight className="h-3 w-3" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoctorCard2;



import React, { useState } from 'react';
import { Phone, ChevronLeft, ChevronRight } from 'lucide-react';

const DoctorCard2 = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDate] = useState('22/08/2025');

  const doctors = [
    {
      id: 1,
      name: 'Dr Mahesh Goenka',
      specialty: 'Gastroenterology & Hepatology',
      experience: '45+ Years',
      degree: 'MBBS, MD, DM(Gastro), MNAMS, FACG, FASGE(USA)',
      languages: ['English', 'Hindi', 'Bangla'],
      timing: '11:00 – 11:01',
      days: 'Mon - Sun',
      hospital: 'Gbooks, Kolkata',
      photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Dr Rohit Kumar',
      specialty: 'Neurologist',
      experience: '12 Years',
      degree: 'MBBS, MD (Med), DM (Neuro)',
      languages: ['English', 'Hindi'],
      timing: '10:00 – 12:00',
      days: 'Mon - Sat',
      hospital: 'Gbooks, Kolkata',
      photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Dr Mahesh Goenka',
      specialty: 'Gastroenterology & Hepatology',
      experience: '45+ Years',
      degree: 'MBBS, MD, DM(Gastro), MNAMS, FACG, FASGE(USA)',
      languages: ['English', 'Hindi', 'Bangla'],
      timing: '11:00 – 11:01',
      days: 'Mon - Sun',
      hospital: 'Gbooks, Kolkata',
      photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 4,
      name: 'Dr Rohit Kumar',
      specialty: 'Neurologist',
      experience: '12 Years',
      degree: 'MBBS, MD (Med), DM (Neuro)',
      languages: ['English', 'Hindi'],
      timing: '10:00 – 12:00',
      days: 'Mon - Sat',
      hospital: 'Gbooks, Kolkata',
      photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 5,
      name: 'Dr Mahesh Goenka',
      specialty: 'Gastroenterology & Hepatology',
      experience: '45+ Years',
      degree: 'MBBS, MD, DM(Gastro), MNAMS, FACG, FASGE(USA)',
      languages: ['English', 'Hindi', 'Bangla'],
      timing: '11:00 – 11:01',
      days: 'Mon - Sun',
      hospital: 'Gbooks, Kolkata',
      photo: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop'
    },
    {
      id: 6,
      name: 'Dr Rohit Kumar',
      specialty: 'Neurologist',
      experience: '12 Years',
      degree: 'MBBS, MD (Med), DM (Neuro)',
      languages: ['English', 'Hindi'],
      timing: '10:00 – 12:00',
      days: 'Mon - Sat',
      hospital: 'Gbooks, Kolkata',
      photo: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=400&auto=format&fit=crop'
    },
  ];

  const itemsPerPage = 6;
  const totalPages = Math.ceil(doctors.length / itemsPerPage);

  const Bullet = () => <span className="mx-1.5 text-secondary-700">•</span>;

  const InfoChip = ({ children }) => (
    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] rounded-full border border-white/40 bg-white/60 backdrop-blur-xl shadow-sm text-slate-700">
      {children}
    </span>
  );

  return (
    <div className="w-full md:p-3 rounded-2xl">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-slate-800">
          All Available Doctors Related to • <span className="text-secondary-700">ENT</span>
        </h3>
        <p className="text-[10px] text-slate-600 mt-0.5">{doctors.length} doctors found</p>
      </div>

      {/* Cards – glassmorphism */}
      <div className="space-y-3 overflow-x-auto max-h-[90vh]">
        {doctors.map((d, index) => (
          <div key={index + "doc"} className="rounded-2xl border border-white/30 bg-white/40 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:bg-white/55 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-300 p-3 md:p-4 m-2">
            <div className="grid grid-cols-[96px,1fr,220px] items-center gap-3 md:gap-4">
              <div className="row-span-2 md:row-span-3">
                <img src={d.photo} alt={d.name} className="h-24 w-24 md:h-28 md:w-28 rounded-lg object-cover border border-white/30 shadow-inner" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 truncate drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">{d.name}</h3>
                <p className="text-sm text-gray-800 mt-0.5 flex flex-wrap items-center">
                  <span>{d.specialty}</span>
                  <Bullet />
                  <span>{d.experience} experience</span>
                </p>
                <p className="text-[12px] md:text-[13px] text-gray-700 mt-1">{d.degree}</p>
              </div>
              <div className="col-start-3 row-start-1 row-end-4 hidden md:flex items-center justify-center">
                <button
                  className="w-full max-w-[220px] h-12 rounded-full 
                         bg-secondary-500/90 text-white font-semibold tracking-wide shadow 
                         hover:bg-secondary-600 transition"
                >
                  BOOK APPOINTMENT
                </button>
              </div>
              <div className="col-span-2 md:col-span-1 border-t border-white/40 my-2" />
              <div className="flex flex-wrap items-center gap-2 min-w-0 text-[12px] text-gray-700">
                <span className="truncate">{d.languages.join(" · ")}</span>
                <Bullet />
                <span>{d.timing}</span>
                <Bullet />
                <span>{d.days}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <InfoChip>
                  <span className="h-2 w-2 rounded-full bg-secondary-600 inline-block" />
                  {d.hospital}
                </InfoChip>
              </div>
              <div className="md:hidden col-span-2 mt-3">
                <button className="w-full h-11 rounded-full bg-secondary-500/90 text-white font-semibold tracking-wide shadow hover:bg-secondary-600 transition">BOOK APPOINTMENT</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-3 rounded-lg p-2 border border-white/40 bg-white/60 backdrop-blur-xl w-[30%] justify-end">
        <div className="flex items-center justify-between">
          <p className="text-[11px] text-slate-800">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="p-1 text-xs text-slate-800 bg-white/70 border border-white/50 rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition">
              <ChevronLeft className="h-3 w-3" />
            </button>
            {[...Array(Math.min(3, totalPages))].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx + 1)}
                className={`w-6 h-6 rounded text-[10px] font-medium border transition 
                  ${currentPage === idx + 1 ? "text-white bg-secondary-700 border-secondary-700" : "text-slate-800 bg-white/70 border-white/50 hover:bg-white"}`}
              >
                {idx + 1}
              </button>
            ))}
            <button onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className="p-1 text-xs text-slate-800 bg-white/70 border border-white/50 rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition">
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard2;
