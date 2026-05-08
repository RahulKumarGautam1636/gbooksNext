'use client';
// import React, { useState } from 'react';
// import { ChevronRight, Check, Stethoscope, Brain, Heart, UserCheck, Smile, Ear, Users, BrainCircuit, Bone, Activity, User, Filter } from 'lucide-react';
// import CalendarBar from './CalendarBar';
// import DoctorCards from './DoctorCards';

// const SpecialistSidebar = () => {
//     const [selectedSpecialties, setSelectedSpecialties] = useState(['All']);
//     const [isExpanded, setIsExpanded] = useState(true);

//     const specialists = [
//         { id: 'all', name: 'All', icon: Filter, count: 245 },
//         { id: 'anaesthesiologist', name: 'Anaesthesiologist', icon: Activity, count: 18 },
//         { id: 'cardiologist', name: 'Cardiologist', icon: Heart, count: 32 },
//         { id: 'consultant', name: 'Consultant General Physician', icon: UserCheck, count: 45 },
//         { id: 'dentist', name: 'DENTIST', icon: Smile, count: 28 },
//         { id: 'ent', name: 'ENT', icon: Ear, count: 15 },
//         // { id: 'gastroenterologist', name: 'Gastroenterologist', icon: Stomach, count: 22 },
//         { id: 'general', name: 'General Physician', icon: Stethoscope, count: 56 },
//         { id: 'neurologist', name: 'Neurologist', icon: Brain, count: 19 },
//         { id: 'optometrist', name: 'Optometrist', icon: User, count: 24 },
//         { id: 'orthopaedic', name: 'Orthopaedic', icon: Bone, count: 38 },
//         { id: 'physician', name: 'PHYSICIAN', icon: Users, count: 42 }
//     ];

//     const handleSpecialtyToggle = (specialtyId) => {
//         if (specialtyId === 'all') {
//             setSelectedSpecialties(['all']);
//         } else {
//             const newSelection = selectedSpecialties.includes(specialtyId)
//                 ? selectedSpecialties.filter(id => id !== specialtyId)
//                 : [...selectedSpecialties.filter(id => id !== 'all'), specialtyId];

//             setSelectedSpecialties(newSelection.length === 0 ? ['all'] : newSelection);
//         }
//     };

//     return (
//         <div className='flex'>
//             <div className="w-80 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
//                 {/* Header */}
//                 <div className="px-6 py-5 border-b border-gray-100">
//                     <div className="flex items-center justify-between">
//                         <h2 className="text-lg font-semibold text-gray-800">Select Specialists</h2>
//                         <button
//                             onClick={() => setIsExpanded(!isExpanded)}
//                             className="text-gray-400 hover:text-gray-600 transition-colors"
//                         >
//                             <ChevronRight className={`h-5 w-5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
//                         </button>
//                     </div>
//                     <p className="text-sm text-gray-500 mt-1">Choose from {specialists.length} specialties</p>
//                 </div>

//                 {/* Specialists List */}
//                 {isExpanded && (
//                     <div className="max-h-[600px] overflow-y-auto">
//                         <div className="p-3">
//                             {specialists.map((specialist) => {
//                                 const Icon = specialist.icon;
//                                 const isSelected = selectedSpecialties.includes(specialist.id);

//                                 return (
//                                     <button
//                                         key={specialist.id}
//                                         onClick={() => handleSpecialtyToggle(specialist.id)}
//                                         className={`w-full mb-2 rounded-lg transition-all duration-200 ${isSelected
//                                             ? 'bg-secondary-500 text-white shadow-md hover:bg-secondary-600'
//                                             : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-secondary-300'
//                                             }`}
//                                     >
//                                         <div className="flex items-center justify-between px-4 py-3">
//                                             <div className="flex items-center space-x-3">
//                                                 <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${isSelected
//                                                     ? 'bg-white border-white'
//                                                     : 'bg-white border-gray-300'
//                                                     }`}>
//                                                     {isSelected && <Check className="h-3 w-3 text-secondary-500" />}
//                                                 </div>
//                                                 <Icon className={`h-5 w-5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
//                                                 <span className="font-medium text-sm text-left">
//                                                     {specialist.name}
//                                                 </span>
//                                             </div>
//                                             <div className="flex items-center space-x-2">
//                                                 <span className={`text-xs px-2 py-1 rounded-full ${isSelected
//                                                     ? 'bg-secondary-600 text-white'
//                                                     : 'bg-gray-100 text-gray-600'
//                                                     }`}>
//                                                     {specialist.count}
//                                                 </span>
//                                                 <ChevronRight className={`h-4 w-4 ${isSelected ? 'text-white' : 'text-gray-400'
//                                                     }`} />
//                                             </div>
//                                         </div>
//                                     </button>
//                                 );
//                             })}
//                         </div>
//                     </div>
//                 )}

//                 {/* Footer Actions */}
//                 <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
//                     <div className="flex space-x-3">
//                         <button
//                             onClick={() => setSelectedSpecialties(['all'])}
//                             className="flex-1 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//                         >
//                             Clear All
//                         </button>
//                         <button className="flex-1 px-4 py-2 text-sm font-medium text-white bg-secondary-500 rounded-lg hover:bg-secondary-600 transition-colors shadow-sm">
//                             Apply Filters
//                         </button>
//                     </div>
//                 </div>

//                 {/* Selected Count Badge */}
//                 {selectedSpecialties.length > 0 && !selectedSpecialties.includes('all') && (
//                     <div className="px-6 py-3 bg-secondary-50 border-t border-secondary-100">
//                         <p className="text-sm text-secondary-700 font-medium">
//                             {selectedSpecialties.length} {selectedSpecialties.length === 1 ? 'specialty' : 'specialties'} selected
//                         </p>
//                     </div>
//                 )}
//             </div>

//             <div className='w-[70%]'>

//             <CalendarBar />
//             </div>
//         </div>


//     );
// };

// export default SpecialistSidebar;


// import React, { useState } from 'react';
// import { ChevronRight, Check, Stethoscope, Brain, Heart, UserCheck, Smile, Ear, Users, BrainCircuit, Bone, Activity, User, Filter } from 'lucide-react';
// import CalendarBar from './CalendarBar';
// import DoctorCards from './DoctorCards';

// const SpecialistSidebar = () => {
//     const [selectedSpecialties, setSelectedSpecialties] = useState(['all']);
//     const [isExpanded, setIsExpanded] = useState(true);
//     const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

//     const specialists = [
//         { id: 'all', name: 'All', icon: Filter, count: 245 },
//         { id: 'anaesthesiologist', name: 'Anaesthesiologist', icon: Activity, count: 18 },
//         { id: 'cardiologist', name: 'Cardiologist', icon: Heart, count: 32 },
//         { id: 'consultant', name: 'Consultant General Physician', icon: UserCheck, count: 45 },
//         { id: 'dentist', name: 'DENTIST', icon: Smile, count: 28 },
//         { id: 'ent', name: 'ENT', icon: Ear, count: 15 },
//         { id: 'general', name: 'General Physician', icon: Stethoscope, count: 56 },
//         { id: 'neurologist', name: 'Neurologist', icon: Brain, count: 19 },
//         { id: 'optometrist', name: 'Optometrist', icon: User, count: 24 },
//         { id: 'orthopaedic', name: 'Orthopaedic', icon: Bone, count: 38 },
//         { id: 'physician', name: 'PHYSICIAN', icon: Users, count: 42 }
//     ];

//     const handleSpecialtyToggle = (specialtyId) => {
//         if (specialtyId === 'all') {
//             setSelectedSpecialties(['all']);
//         } else {
//             const newSelection = selectedSpecialties.includes(specialtyId)
//                 ? selectedSpecialties.filter(id => id !== specialtyId)
//                 : [...selectedSpecialties.filter(id => id !== 'all'), specialtyId];

//             setSelectedSpecialties(newSelection.length === 0 ? ['all'] : newSelection);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gray-50 p-4">
//             {/* Mobile Toggle Button */}
//             <button
//                 onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
//                 className="lg:hidden mb-4 px-4 py-2 bg-secondary-500 text-white rounded-lg font-medium"
//             >
//                 {isMobileSidebarOpen ? 'Hide' : 'Show'} Filters
//             </button>

//             <div className='flex flex-col lg:flex-row gap-4 lg:gap-6'>
//                 {/* Sidebar - 30% width on desktop */}
//                 <div className={`${isMobileSidebarOpen ? 'block' : 'hidden'} lg:block lg:w-[30%] xl:w-[25%]`}>
//                     <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
//                         {/* Header */}
//                         <div className="px-4 lg:px-6 py-4 lg:py-5 border-b border-gray-100">
//                             <div className="flex items-center justify-between">
//                                 <h2 className="text-lg font-semibold text-gray-800">Select Specialists</h2>
//                                 <button
//                                     onClick={() => setIsExpanded(!isExpanded)}
//                                     className="text-gray-400 hover:text-gray-600 transition-colors"
//                                 >
//                                     <ChevronRight className={`h-5 w-5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
//                                 </button>
//                             </div>
//                             <p className="text-sm text-gray-500 mt-1">Choose from {specialists.length} specialties</p>
//                         </div>

//                         {/* Specialists List */}
//                         {isExpanded && (
//                             <div className="max-h-[400px] lg:max-h-[500px] overflow-y-auto">
//                                 <div className="p-3">
//                                     {specialists.map((specialist) => {
//                                         const Icon = specialist.icon;
//                                         const isSelected = selectedSpecialties.includes(specialist.id);

//                                         return (
//                                             <button
//                                                 key={specialist.id}
//                                                 onClick={() => handleSpecialtyToggle(specialist.id)}
//                                                 className={`w-full mb-2 rounded-lg transition-all duration-200 ${isSelected
//                                                     ? 'bg-secondary-500 text-white shadow-md hover:bg-secondary-600'
//                                                     : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-secondary-300'
//                                                     }`}
//                                             >
//                                                 <div className="flex items-center justify-between px-3 lg:px-4 py-2.5 lg:py-3">
//                                                     <div className="flex items-center space-x-2 lg:space-x-3">
//                                                         <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${isSelected
//                                                             ? 'bg-white border-white'
//                                                             : 'bg-white border-gray-300'
//                                                             }`}>
//                                                             {isSelected && <Check className="h-3 w-3 text-secondary-500" />}
//                                                         </div>
//                                                         <Icon className={`h-4 w-4 lg:h-5 lg:w-5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
//                                                         <span className="font-medium text-xs lg:text-sm text-left line-clamp-1">
//                                                             {specialist.name}
//                                                         </span>
//                                                     </div>
//                                                     <div className="flex items-center space-x-1 lg:space-x-2">
//                                                         <span className={`text-xs px-2 py-1 rounded-full ${isSelected
//                                                             ? 'bg-secondary-600 text-white'
//                                                             : 'bg-gray-100 text-gray-600'
//                                                             }`}>
//                                                             {specialist.count}
//                                                         </span>
//                                                         <ChevronRight className={`h-3 w-3 lg:h-4 lg:w-4 ${isSelected ? 'text-white' : 'text-gray-400'
//                                                             }`} />
//                                                     </div>
//                                                 </div>
//                                             </button>
//                                         );
//                                     })}
//                                 </div>
//                             </div>
//                         )}

//                         {/* Footer Actions */}
//                         <div className="px-4 lg:px-6 py-3 lg:py-4 border-t border-gray-100 bg-gray-50">
//                             <div className="flex space-x-3">
//                                 <button
//                                     onClick={() => setSelectedSpecialties(['all'])}
//                                     className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
//                                 >
//                                     Clear All
//                                 </button>
//                                 <button className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-white bg-secondary-500 rounded-lg hover:bg-secondary-600 transition-colors shadow-sm">
//                                     Apply Filters
//                                 </button>
//                             </div>
//                         </div>

//                         {/* Selected Count Badge */}
//                         {selectedSpecialties.length > 0 && !selectedSpecialties.includes('all') && (
//                             <div className="px-4 lg:px-6 py-3 bg-secondary-50 border-t border-secondary-100">
//                                 <p className="text-xs lg:text-sm text-secondary-700 font-medium">
//                                     {selectedSpecialties.length} {selectedSpecialties.length === 1 ? 'specialty' : 'specialties'} selected
//                                 </p>
//                             </div>
//                         )}
//                     </div>
//                 </div>

//                 {/* Calendar Section - 70% width on desktop */}
//                 <div className='w-full lg:w-[70%] xl:w-[75%]'>
//                     <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 lg:p-6">
//                         <CalendarBar />
//                     </div>
//                 </div>
//             </div>
//             <DoctorCards/>
//         </div>
//     );
// };

// export default SpecialistSidebar;


import React, { useState } from 'react';
import { 
  ChevronRight, Check, Stethoscope, Brain, Heart, UserCheck, Smile, Ear, Users, 
  BrainCircuit, Bone, Activity, User, Filter, ChevronLeft, Eye, Calendar, Star, 
  Clock, MapPin, Phone, Award, GraduationCap, DollarSign, CheckCircle, Building
} from 'lucide-react';
import DoctorCards from './DoctorCard';
import CalendarBar from './CalendarBar';

// // CalendarBar Component (Integrated)
// const CalendarBar = () => {
//   // Get today's date (using 20 as today for demo purposes)
//   const TODAY_DATE = 20; // In production, this would be: new Date().getDate()
  
//   const [selectedDate, setSelectedDate] = useState(TODAY_DATE);
//   const [currentMonth, setCurrentMonth] = useState('August');
//   const [currentYear, setCurrentYear] = useState(2024);
//   const scrollContainerRef = React.useRef(null);
//   const dateRefs = React.useRef({});

//   // Generate calendar dates
//   const generateDates = () => {
//     const dates = [];
//     const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
//     // For demo, generating dates for August 2024
//     for (let i = 1; i <= 31; i++) {
//       const dayIndex = (i + 3) % 7; // August 2024 starts on Thursday
//       dates.push({
//         date: i,
//         day: daysOfWeek[dayIndex],
//         month: 'Aug',
//         isToday: i === TODAY_DATE,
//         isWeekend: dayIndex === 0 || dayIndex === 6
//       });
//     }
//     return dates;
//   };

//   const dates = generateDates();

//   // Scroll to a specific date
//   const scrollToDate = (date) => {
//     const container = scrollContainerRef.current;
//     const dateElement = dateRefs.current[date];
    
//     if (container && dateElement) {
//       const containerRect = container.getBoundingClientRect();
//       const elementRect = dateElement.getBoundingClientRect();
      
//       const scrollLeft = elementRect.left - containerRect.left + container.scrollLeft - (containerRect.width / 2) + (elementRect.width / 2);
      
//       container.scrollTo({
//         left: scrollLeft,
//         behavior: 'smooth'
//       });
//     }
//   };

//   // Scroll to today's date on mount
//   React.useEffect(() => {
//     setTimeout(() => {
//       scrollToDate(TODAY_DATE);
//     }, 100);
//   }, []);

//   const handleScroll = (direction) => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       const scrollAmount = 300; // Scroll multiple date cards at once
//       container.scrollBy({
//         left: direction === 'left' ? -scrollAmount : scrollAmount,
//         behavior: 'smooth'
//       });
//     }
//   };

//   const handleDateSelect = (date) => {
//     setSelectedDate(date);
//   };

//   const handleTodayClick = () => {
//     setSelectedDate(TODAY_DATE);
//     scrollToDate(TODAY_DATE);
//   };

//   return (
//     <div className="w-full bg-white">
//       <div className="w-full">
//         {/* Compact Header with Calendar */}
//         <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
//           {/* Left side - Month/Year and Actions */}
//           <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-4 lg:px-0">
//             <h2 className="text-lg lg:text-xl font-bold text-gray-800">{currentMonth} {currentYear}</h2>
//             <div className="flex items-center gap-2">
//               <button 
//                 onClick={handleTodayClick}
//                 className={`px-3 py-1 text-sm font-medium transition-colors ${
//                   selectedDate === TODAY_DATE 
//                     ? 'text-secondary-600 font-semibold' 
//                     : 'text-gray-700 hover:text-secondary-600'
//                 }`}
//               >
//                 Today
//               </button>
//               <button className="px-4 py-1.5 text-sm font-medium text-white bg-secondary-500 hover:bg-secondary-600 rounded-lg transition-colors">
//                 Book Appointment
//               </button>
//             </div>
//           </div>

//           {/* Right side - Date Stats */}
//           <div className="flex items-center gap-6 px-4 lg:px-0">
//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">Available:</span>
//               <span className="text-lg font-bold text-secondary-600">12</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-600">Booked:</span>
//               <span className="text-lg font-bold text-orange-500">3</span>
//             </div>
//           </div>
//         </div>

//         {/* Horizontal Calendar Strip */}
//         <div className="relative bg-gray-50 rounded-lg p-2">
//           <div className="flex items-center">
//             {/* Left Arrow */}
//             <button
//               onClick={() => handleScroll('left')}
//               className="absolute left-1 z-10 bg-white shadow-md rounded-lg p-1 hover:bg-gray-50 transition-colors border border-gray-200"
//             >
//               <ChevronLeft className="h-4 w-4 text-gray-600" />
//             </button>

//             {/* Dates Container - Compact Horizontal */}
//             <div 
//               ref={scrollContainerRef}
//               className="flex gap-1 overflow-x-auto scrollbar-hide px-10"
//               style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
//             >
//               {dates.map((dateInfo) => (
//                 <button
//                   key={dateInfo.date}
//                   ref={el => dateRefs.current[dateInfo.date] = el}
//                   onClick={() => handleDateSelect(dateInfo.date)}
//                   className={`
//                     min-w-[50px] lg:min-w-[60px] px-2 py-1.5 rounded-lg border transition-all duration-200 
//                     ${selectedDate === dateInfo.date 
//                       ? 'bg-secondary-500 border-secondary-500 text-white shadow-md' 
//                       : dateInfo.isToday
//                         ? 'bg-secondary-50 border-secondary-300 text-secondary-700 hover:border-secondary-400'
//                         : dateInfo.isWeekend
//                           ? 'bg-gray-100 border-gray-300 text-gray-500 hover:border-gray-400'
//                           : 'bg-white border-gray-300 text-gray-700 hover:border-secondary-300 hover:bg-secondary-50'
//                     }
//                   `}
//                 >
//                   <div className="flex flex-col items-center">
//                     <span className={`text-xs font-medium ${
//                       selectedDate === dateInfo.date ? 'text-secondary-100' : 'text-gray-500'
//                     }`}>
//                       {dateInfo.day}
//                     </span>
//                     <span className={`text-base lg:text-lg font-bold ${
//                       selectedDate === dateInfo.date ? 'text-white' : ''
//                     }`}>
//                       {dateInfo.date}
//                     </span>
//                     {dateInfo.isToday && (
//                       <div className={`w-1 h-1 rounded-full mt-0.5 ${
//                         selectedDate === dateInfo.date ? 'bg-white' : 'bg-secondary-500'
//                       }`} />
//                     )}
//                   </div>
//                 </button>
//               ))}
//             </div>

//             {/* Right Arrow */}
//             <button
//               onClick={() => handleScroll('right')}
//               className="absolute right-1 z-10 bg-white shadow-md rounded-lg p-1 hover:bg-gray-50 transition-colors border border-gray-200"
//             >
//               <ChevronRight className="h-4 w-4 text-gray-600" />
//             </button>
//           </div>
//         </div>

//         {/* Combined Info Bar */}
//         <div className="mt-4 flex flex-col lg:flex-row gap-3 px-4 lg:px-0">
//           {/* Selected Date Info - Compact */}
//           <div className="flex-1 flex items-center justify-between p-3 bg-secondary-50 rounded-lg border border-secondary-200">
//             <div>
//               <p className="text-xs text-gray-600">Selected</p>
//               <p className="text-sm font-semibold text-gray-800">
//                 {dates.find(d => d.date === selectedDate)?.day}, {currentMonth} {selectedDate}
//               </p>
//             </div>
//           </div>

//           {/* Time Slots - Horizontal Scroll */}
//           <div className="flex-[2] bg-gray-50 rounded-lg p-3">
//             <div className="flex items-center gap-2 overflow-x-auto">
//               <span className="text-xs font-medium text-gray-600 whitespace-nowrap">Slots:</span>
//               <div className="flex gap-1.5">
//                 {['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM', '5:00 PM', '6:30 PM', '7:30 PM'].map((time) => (
//                   <button
//                     key={time}
//                     className="px-2.5 py-1 text-xs font-medium bg-white border border-gray-200 rounded hover:border-secondary-300 hover:bg-secondary-50 transition-colors whitespace-nowrap"
//                   >
//                     {time}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // DoctorCards Component (Integrated)
// const DoctorCards = () => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedDate] = useState('22/08/2025');
  
//   const doctors = [
//     {
//       id: 1,
//       name: 'DR. ROHIT KUMAR',
//       specialty: 'Neurologist',
//       degree: 'MBBS',
//       availableSlots: 8,
//     },
//     {
//       id: 2,
//       name: 'DR. KISNANDU PADDER MAITY',
//       specialty: 'Orthopaedic',
//       degree: 'MBBS,MD',
//       availableSlots: 5,
//     },
//     {
//       id: 3,
//       name: 'DR. ROHAN KUMAR',
//       specialty: 'Neurologist',
//       degree: 'MBBS, MS',
//       availableSlots: 10,
//     },
//     {
//       id: 4,
//       name: 'Dr. S Roy',
//       specialty: 'Consultant General Physician',
//       degree: 'MBBS',
//       availableSlots: 12,
//     },
//     {
//       id: 5,
//       name: 'SWAPNA',
//       specialty: 'General Physician',
//       degree: 'M.B.B.S',
//       availableSlots: 7,
//     }
//   ];

//   const itemsPerPage = 6;
//   const totalPages = Math.ceil(doctors.length / itemsPerPage);

//   const DoctorAvatar = ({ name }) => {
//     const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);
//     return (
//       <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-secondary-400 to-primary-500 rounded-full flex items-center justify-center">
//         <span className="text-white text-base lg:text-lg font-bold">{initials}</span>
//       </div>
//     );
//   };

//   return (
//     <div className="w-full">
//       {/* Header */}
//       <div className="mb-4">
//         <h2 className="text-lg lg:text-xl font-bold text-gray-800">
//           Showing Doctors available on <span className="text-secondary-600">{selectedDate}</span>
//         </h2>
//         <p className="text-xs lg:text-sm text-gray-600 mt-1">
//           {doctors.length} doctors found
//         </p>
//       </div>

//       {/* Doctor Cards Grid - Responsive */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
//         {doctors.map((doctor) => (
//           <div key={doctor.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200">
//             <div className="p-3 lg:p-4">
//               {/* Top Row with Views Counter */}
//               <div className="flex justify-between items-start mb-2 lg:mb-3">
//                 <div className="flex items-center gap-1 text-gray-500 text-xs">
//                   <span>Total :</span>
//                   <span className="font-semibold">{doctor.availableSlots}</span>
//                   <Eye className="h-3 w-3 ml-1" />
//                 </div>
//               </div>
              
//               {/* Doctor Info Row */}
//               <div className="flex items-center gap-2 lg:gap-3">
//                 <DoctorAvatar name={doctor.name} />
//                 <div className="flex-1 min-w-0">
//                   <h3 className="font-semibold text-gray-800 text-xs lg:text-sm truncate">{doctor.name}</h3>
//                   <p className="text-gray-600 text-xs mt-0.5 truncate">{doctor.specialty}</p>
//                   <p className="text-gray-500 text-xs mt-0.5">{doctor.degree}</p>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex gap-2 mt-3 lg:mt-4">
//                 <button
//                   className="flex-1 px-2 lg:px-3 py-1.5 lg:py-2 rounded-md font-medium text-xs transition-all duration-200 
//                     bg-white border border-secondary-500 text-secondary-600 hover:bg-secondary-50"
//                 >
//                   VIEW DOCTOR
//                 </button>
//                 <button
//                   className="flex-1 px-2 lg:px-3 py-1.5 lg:py-2 rounded-md font-medium text-xs transition-all duration-200
//                     bg-secondary-500 text-white hover:bg-secondary-600"
//                 >
//                   BOOK APPOINTMENT
//                 </button>
//               </div>

//               {/* Quick Links */}
//               <div className="flex gap-1 mt-3 border-t pt-3">
//                 <button className="flex-1 text-[10px] font-medium text-secondary-600 hover:bg-secondary-50 py-1 lg:py-1.5 rounded transition">
//                   Clinics
//                 </button>
//                 <div className="w-px bg-gray-200"></div>
//                 <button className="flex-1 text-[10px] font-medium text-secondary-600 hover:bg-secondary-50 py-1 lg:py-1.5 rounded transition">
//                   Stories
//                 </button>
//                 <div className="w-px bg-gray-200"></div>
//                 <button className="flex-1 text-[10px] font-medium text-secondary-600 hover:bg-secondary-50 py-1 lg:py-1.5 rounded transition">
//                   Consult
//                 </button>
//                 <div className="w-px bg-gray-200"></div>
//                 <button className="flex-1 text-[10px] font-medium text-secondary-600 hover:bg-secondary-50 py-1 lg:py-1.5 rounded transition">
//                   Reviews
//                 </button>
//                 <div className="w-px bg-gray-200"></div>
//                 <button className="flex-1 text-[10px] font-medium text-secondary-600 hover:bg-secondary-50 py-1 lg:py-1.5 rounded transition">
//                   Your Stories
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Pagination */}
//       <div className="mt-6 bg-white rounded-lg shadow-sm p-3 lg:p-4 border border-gray-200">
//         <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
//           <p className="text-xs lg:text-sm text-gray-600">
//             Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, doctors.length)} of {doctors.length} items
//           </p>
          
//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
//               disabled={currentPage === 1}
//               className="px-3 py-1.5 text-xs lg:text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-1"
//             >
//               <ChevronLeft className="h-3 w-3 lg:h-4 lg:w-4" />
//               <span className="hidden sm:inline">Previous</span>
//             </button>
            
//             <div className="flex gap-1">
//               {[...Array(Math.min(3, totalPages))].map((_, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => setCurrentPage(idx + 1)}
//                   className={`w-8 h-8 lg:w-10 lg:h-10 rounded-lg font-medium text-xs lg:text-sm transition
//                     ${currentPage === idx + 1 
//                       ? 'bg-secondary-500 text-white' 
//                       : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                     }`}
//                 >
//                   {idx + 1}
//                 </button>
//               ))}
//             </div>
            
//             <button
//               onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
//               disabled={currentPage === totalPages}
//               className="px-3 py-1.5 text-xs lg:text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-1"
//             >
//               <span className="hidden sm:inline">Next</span>
//               <ChevronRight className="h-3 w-3 lg:h-4 lg:w-4" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// Main SpecialistSidebar Component
const SpecialistSidebar = () => {
    const [selectedSpecialties, setSelectedSpecialties] = useState(['all']);
    const [isExpanded, setIsExpanded] = useState(true);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    const specialists = [
        { id: 'all', name: 'All', icon: Filter, count: 245 },
        { id: 'anaesthesiologist', name: 'Anaesthesiologist', icon: Activity, count: 18 },
        { id: 'cardiologist', name: 'Cardiologist', icon: Heart, count: 32 },
        { id: 'consultant', name: 'Consultant General Physician', icon: UserCheck, count: 45 },
        { id: 'dentist', name: 'DENTIST', icon: Smile, count: 28 },
        { id: 'ent', name: 'ENT', icon: Ear, count: 15 },
        { id: 'general', name: 'General Physician', icon: Stethoscope, count: 56 },
        { id: 'neurologist', name: 'Neurologist', icon: Brain, count: 19 },
        { id: 'optometrist', name: 'Optometrist', icon: User, count: 24 },
        { id: 'orthopaedic', name: 'Orthopaedic', icon: Bone, count: 38 },
        { id: 'physician', name: 'PHYSICIAN', icon: Users, count: 42 }
    ];

    const handleSpecialtyToggle = (specialtyId) => {
        if (specialtyId === 'all') {
            setSelectedSpecialties(['all']);
        } else {
            const newSelection = selectedSpecialties.includes(specialtyId)
                ? selectedSpecialties.filter(id => id !== specialtyId)
                : [...selectedSpecialties.filter(id => id !== 'all'), specialtyId];

            setSelectedSpecialties(newSelection.length === 0 ? ['all'] : newSelection);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            {/* Mobile Toggle Button */}
            <button
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                className="lg:hidden mb-4 px-4 py-2 bg-secondary-500 text-white rounded-lg font-medium"
            >
                {isMobileSidebarOpen ? 'Hide' : 'Show'} Filters
            </button>

            <div className='flex flex-col lg:flex-row gap-4 lg:gap-6'>
                {/* Sidebar - 30% width on desktop */}
                <div className={`${isMobileSidebarOpen ? 'block' : 'hidden'} lg:block lg:w-[30%] xl:w-[25%]`}>
                    <div className="bg-secondary-50 rounded-xl shadow-lg border border-secondary-200 overflow-hidden">
                        {/* Header */}
                        <div className="px-4 lg:px-6 py-4 lg:py-5 border-b border-gray-100">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-gray-800">Select Specialists</h2>
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <ChevronRight className={`h-5 w-5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                                </button>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">Choose from {specialists.length} specialties</p>
                        </div>

                        {/* Specialists List */}
                        {isExpanded && (
                            // <div className="max-h-[400px] lg:max-h-[500px] overflow-y-auto">
                            <div>
                                <div className="p-3">
                                    {specialists.map((specialist) => {
                                        const Icon = specialist.icon;
                                        const isSelected = selectedSpecialties.includes(specialist.id);

                                        return (
                                            <button
                                                key={specialist.id}
                                                onClick={() => handleSpecialtyToggle(specialist.id)}
                                                className={`w-full mb-2 rounded-lg transition-all duration-200 ${isSelected
                                                    ? 'bg-secondary-500 text-white shadow-md hover:bg-secondary-600'
                                                    : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-secondary-300'
                                                    }`}
                                            >
                                                <div className="flex items-center justify-between px-3 lg:px-4 py-2.5 lg:py-3">
                                                    <div className="flex items-center space-x-2 lg:space-x-3">
                                                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${isSelected
                                                            ? 'bg-white border-white'
                                                            : 'bg-white border-gray-300'
                                                            }`}>
                                                            {isSelected && <Check className="h-3 w-3 text-secondary-500" />}
                                                        </div>
                                                        <Icon className={`h-4 w-4 lg:h-5 lg:w-5 ${isSelected ? 'text-white' : 'text-gray-500'}`} />
                                                        <span className="font-medium text-xs lg:text-sm text-left line-clamp-1">
                                                            {specialist.name}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center space-x-1 lg:space-x-2">
                                                        <span className={`text-xs px-2 py-1 rounded-full ${isSelected
                                                            ? 'bg-secondary-600 text-white'
                                                            : 'bg-gray-100 text-gray-600'
                                                            }`}>
                                                            {specialist.count}
                                                        </span>
                                                        <ChevronRight className={`h-3 w-3 lg:h-4 lg:w-4 ${isSelected ? 'text-white' : 'text-gray-400'
                                                            }`} />
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Footer Actions */}
                        <div className="px-4 lg:px-6 py-3 lg:py-4 border-t border-gray-100 bg-gray-50">
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setSelectedSpecialties(['all'])}
                                    className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    Clear All
                                </button>
                                <button className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-white bg-secondary-500 rounded-lg hover:bg-secondary-600 transition-colors shadow-sm">
                                    Apply Filters
                                </button>
                            </div>
                        </div>

                        {/* Selected Count Badge */}
                        {selectedSpecialties.length > 0 && !selectedSpecialties.includes('all') && (
                            <div className="px-4 lg:px-6 py-3 bg-secondary-50 border-t border-secondary-100">
                                <p className="text-xs lg:text-sm text-secondary-700 font-medium">
                                    {selectedSpecialties.length} {selectedSpecialties.length === 1 ? 'specialty' : 'specialties'} selected
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Calendar Section - 70% width on desktop */}
                <div className='w-full lg:w-[70%] xl:w-[75%]'>
                    {/* Calendar Component */}
                    <div className="bg-secondary-50 rounded-xl shadow-lg border border-gray-100 p-2 mb-2">
                        <CalendarBar />
                    </div>
                    
                    {/* Doctor Cards Component */}
                    <div className="bg-secondary-50 rounded-xl shadow-lg border border-gray-100 md:p-4 p-1 lg:p-6">
                        <DoctorCards />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpecialistSidebar;