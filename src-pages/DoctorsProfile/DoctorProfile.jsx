'use client';
// // import React, { useState } from 'react';
// // import { 
// //   ChevronLeft, 
// //   ChevronRight, 
// //   MapPin, 
// //   Clock, 
// //   Globe, 
// //   Phone, 
// //   Share2, 
// //   Star, 
// //   Calendar,
// //   Award,
// //   GraduationCap,
// //   Stethoscope,
// //   Users,
// //   MessageCircle,
// //   ThumbsUp,
// //   Building,
// //   Mail,
// //   Video,
// //   ChevronDown,
// //   Home
// // } from 'lucide-react';

// // const DoctorProfile = () => {
// //   const [selectedDate, setSelectedDate] = useState(22);
// //   const [selectedMonth, setSelectedMonth] = useState('August');
// //   const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
// //   const [showAllSlots, setShowAllSlots] = useState(false);
// //   const [activeTab, setActiveTab] = useState('overview');

// //   // Calendar dates
// //   const dates = [
// //     { day: 'Fri', date: 22, month: 'Aug', available: false },
// //     { day: 'Sat', date: 23, month: 'Aug', available: true },
// //     { day: 'Sun', date: 24, month: 'Aug', available: true },
// //     { day: 'Mon', date: 25, month: 'Aug', available: true },
// //     { day: 'Tue', date: 26, month: 'Aug', available: true },
// //     { day: 'Wed', date: 27, month: 'Aug', available: true },
// //     { day: 'Thu', date: 28, month: 'Aug', available: true },
// //   ];

// //   // Time slots (example data)
// //   const timeSlots = selectedDate === 22 ? [] : [
// //     { time: '09:00 AM', available: true },
// //     { time: '09:30 AM', available: true },
// //     { time: '10:00 AM', available: false },
// //     { time: '10:30 AM', available: true },
// //     { time: '11:00 AM', available: true },
// //     { time: '11:30 AM', available: true },
// //     { time: '02:00 PM', available: true },
// //     { time: '02:30 PM', available: false },
// //     { time: '03:00 PM', available: true },
// //     { time: '03:30 PM', available: true },
// //     { time: '04:00 PM', available: true },
// //     { time: '04:30 PM', available: true },
// //   ];

// //   const visibleSlots = showAllSlots ? timeSlots : timeSlots.slice(0, 6);

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       {/* Header/Breadcrumb */}
// //       <div className="bg-white border-b sticky top-0 z-40">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //           <div className="flex items-center justify-between h-14 sm:h-16">
// //             <div className="flex items-center space-x-2 text-sm">
// //               <Home className="h-4 w-4 text-gray-500" />
// //               <ChevronRight className="h-4 w-4 text-gray-400" />
// //               <span className="text-gray-500">Gbooks Doctors</span>
// //               <ChevronRight className="h-4 w-4 text-gray-400" />
// //               <span className="text-secondary-600 font-medium">Dr Arunabha Sengupta</span>
// //             </div>
// //             <button className="flex items-center space-x-2 text-secondary-600 hover:text-secondary-700 transition-colors">
// //               <Share2 className="h-5 w-5" />
// //               <span className="hidden sm:inline text-sm font-medium">SHARE</span>
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
// //           {/* Left Column - Doctor Info */}
// //           <div className="lg:col-span-2 space-y-6">
// //             {/* Doctor Card */}
// //             <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
// //               <div className="flex flex-col sm:flex-row gap-4">
// //                 {/* Doctor Image */}
// //                 <div className="flex-shrink-0 mx-auto sm:mx-0">
// //                   <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-xl flex items-center justify-center relative">
// //                     <svg className="w-24 h-24 sm:w-32 sm:h-32 text-secondary-600" viewBox="0 0 24 24" fill="currentColor">
// //                       <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
// //                     </svg>
// //                     <div className="absolute bottom-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
// //                   </div>
// //                 </div>

// //                 {/* Doctor Details */}
// //                 <div className="flex-1 text-center sm:text-left">
// //                   <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
// //                     Dr Arunabha Sengupta
// //                   </h1>

// //                   <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 mb-3">
// //                     <span className="text-gray-600 font-medium">Oncology</span>
// //                     <span className="text-gray-400">•</span>
// //                     <span className="text-gray-600 font-semibold">40+ Years experience</span>
// //                   </div>

// //                   <div className="flex items-center justify-center sm:justify-start gap-1 mb-3">
// //                     <span className="px-2 py-1 bg-gray-100 rounded text-sm font-medium text-gray-700">
// //                       MBBS
// //                     </span>
// //                     <span className="px-2 py-1 bg-gray-100 rounded text-sm font-medium text-gray-700">
// //                       MS
// //                     </span>
// //                   </div>

// //                   {/* Rating */}
// //                   <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
// //                     <div className="flex items-center">
// //                       {[1, 2, 3, 4, 5].map((star) => (
// //                         <Star
// //                           key={star}
// //                           className={`h-4 w-4 ${star <= 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
// //                         />
// //                       ))}
// //                     </div>
// //                     <span className="text-sm text-gray-600">4.5 (230 reviews)</span>
// //                   </div>

// //                   {/* Info Pills */}
// //                   <div className="space-y-2">
// //                     <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-gray-600">
// //                       <Clock className="h-4 w-4 text-secondary-600" />
// //                       <span>12:00 - 12:01 • Mon - Sun</span>
// //                     </div>
// //                     <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-gray-600">
// //                       <Globe className="h-4 w-4 text-secondary-600" />
// //                       <span>English • Hindi • Bangla</span>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Location Card */}
// //               <div className="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-100">
// //                 <div className="flex items-start justify-between">
// //                   <div className="flex items-start gap-3">
// //                     <div className="p-2 bg-white rounded-lg">
// //                       <MapPin className="h-5 w-5 text-secondary-600" />
// //                     </div>
// //                     <div>
// //                       <h3 className="font-semibold text-gray-900 mb-1">
// //                         Gbooks Hospitals, Kolkata
// //                       </h3>
// //                       <p className="text-sm text-gray-600">
// //                         58, Canal Circular Road, Kadapara, Phool Bagan
// //                       </p>
// //                       <p className="text-sm text-gray-600">
// //                         Kolkata, West Bengal 700054
// //                       </p>
// //                     </div>
// //                   </div>
// //                   <button className="p-2 hover:bg-white rounded-lg transition-colors">
// //                     <ChevronRight className="h-5 w-5 text-gray-400" />
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Tabs Section */}
// //             <div className="bg-white rounded-xl shadow-sm">
// //               <div className="border-b">
// //                 <div className="flex overflow-x-auto scrollbar-hide">
// //                   {['overview', 'experience', 'reviews', 'about'].map((tab) => (
// //                     <button
// //                       key={tab}
// //                       onClick={() => setActiveTab(tab)}
// //                       className={`px-4 sm:px-6 py-3 sm:py-4 text-sm font-medium capitalize whitespace-nowrap transition-colors ${
// //                         activeTab === tab
// //                           ? 'text-secondary-600 border-b-2 border-secondary-600'
// //                           : 'text-gray-500 hover:text-gray-700'
// //                       }`}
// //                     >
// //                       {tab}
// //                     </button>
// //                   ))}
// //                 </div>
// //               </div>

// //               <div className="p-4 sm:p-6">
// //                 {activeTab === 'overview' && (
// //                   <div className="space-y-6">
// //                     <div>
// //                       <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
// //                         <Stethoscope className="h-5 w-5 text-secondary-600" />
// //                         Specializations
// //                       </h3>
// //                       <div className="flex flex-wrap gap-2">
// //                         {['Medical Oncology', 'Chemotherapy', 'Immunotherapy', 'Targeted Therapy'].map((spec) => (
// //                           <span key={spec} className="px-3 py-1 bg-secondary-50 text-secondary-700 rounded-full text-sm">
// //                             {spec}
// //                           </span>
// //                         ))}
// //                       </div>
// //                     </div>

// //                     <div>
// //                       <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
// //                         <Award className="h-5 w-5 text-secondary-600" />
// //                         Awards & Recognition
// //                       </h3>
// //                       <ul className="space-y-2 text-sm text-gray-600">
// //                         <li className="flex items-start gap-2">
// //                           <div className="w-1.5 h-1.5 bg-secondary-600 rounded-full mt-1.5"></div>
// //                           Best Oncologist Award - Indian Medical Association (2020)
// //                         </li>
// //                         <li className="flex items-start gap-2">
// //                           <div className="w-1.5 h-1.5 bg-secondary-600 rounded-full mt-1.5"></div>
// //                           Excellence in Cancer Care - Gbooks Hospitals (2019)
// //                         </li>
// //                       </ul>
// //                     </div>

// //                     <div>
// //                       <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
// //                         <Users className="h-5 w-5 text-secondary-600" />
// //                         Patient Statistics
// //                       </h3>
// //                       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// //                         <div className="text-center p-3 bg-gray-50 rounded-lg">
// //                           <div className="text-2xl font-bold text-secondary-600">5000+</div>
// //                           <div className="text-xs text-gray-600">Patients Treated</div>
// //                         </div>
// //                         <div className="text-center p-3 bg-gray-50 rounded-lg">
// //                           <div className="text-2xl font-bold text-secondary-600">98%</div>
// //                           <div className="text-xs text-gray-600">Satisfaction Rate</div>
// //                         </div>
// //                         <div className="text-center p-3 bg-gray-50 rounded-lg">
// //                           <div className="text-2xl font-bold text-secondary-600">40+</div>
// //                           <div className="text-xs text-gray-600">Years Experience</div>
// //                         </div>
// //                         <div className="text-center p-3 bg-gray-50 rounded-lg">
// //                           <div className="text-2xl font-bold text-secondary-600">15+</div>
// //                           <div className="text-xs text-gray-600">Awards</div>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   </div>
// //                 )}

// //                 {activeTab === 'experience' && (
// //                   <div className="space-y-4">
// //                     <div className="border-l-4 border-secondary-600 pl-4">
// //                       <h4 className="font-semibold">Senior Consultant - Oncology</h4>
// //                       <p className="text-sm text-gray-600">Gbooks Hospitals, Kolkata</p>
// //                       <p className="text-xs text-gray-500">2010 - Present</p>
// //                     </div>
// //                     <div className="border-l-4 border-gray-300 pl-4">
// //                       <h4 className="font-semibold">Head of Oncology Department</h4>
// //                       <p className="text-sm text-gray-600">Fortis Hospital, Mumbai</p>
// //                       <p className="text-xs text-gray-500">2000 - 2010</p>
// //                     </div>
// //                     <div className="border-l-4 border-gray-300 pl-4">
// //                       <h4 className="font-semibold">Consultant Oncologist</h4>
// //                       <p className="text-sm text-gray-600">AIIMS, New Delhi</p>
// //                       <p className="text-xs text-gray-500">1990 - 2000</p>
// //                     </div>
// //                   </div>
// //                 )}

// //                 {activeTab === 'reviews' && (
// //                   <div className="space-y-4">
// //                     {[1, 2, 3].map((review) => (
// //                       <div key={review} className="border-b pb-4 last:border-0">
// //                         <div className="flex items-start gap-3">
// //                           <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
// //                             <span className="text-sm font-semibold">PS</span>
// //                           </div>
// //                           <div className="flex-1">
// //                             <div className="flex items-center gap-2 mb-1">
// //                               <span className="font-semibold">Patient {review}</span>
// //                               <div className="flex items-center">
// //                                 {[1, 2, 3, 4, 5].map((star) => (
// //                                   <Star
// //                                     key={star}
// //                                     className="h-3 w-3 text-yellow-400 fill-current"
// //                                   />
// //                                 ))}
// //                               </div>
// //                             </div>
// //                             <p className="text-sm text-gray-600">
// //                               Excellent doctor with great expertise. Very caring and explains everything clearly.
// //                             </p>
// //                             <p className="text-xs text-gray-500 mt-1">2 weeks ago</p>
// //                           </div>
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 )}

// //                 {activeTab === 'about' && (
// //                   <div className="space-y-4">
// //                     <p className="text-gray-600">
// //                       Dr. Arunabha Sengupta is a renowned oncologist with over 40 years of experience in treating various types of cancers. He has been instrumental in introducing advanced cancer treatment protocols in Eastern India.
// //                     </p>
// //                     <div>
// //                       <h4 className="font-semibold mb-2">Education</h4>
// //                       <ul className="space-y-1 text-sm text-gray-600">
// //                         <li>• MBBS - Calcutta Medical College (1980)</li>
// //                         <li>• MS - General Surgery - AIIMS, New Delhi (1985)</li>
// //                         <li>• Fellowship in Oncology - Johns Hopkins (1988)</li>
// //                       </ul>
// //                     </div>
// //                     <div>
// //                       <h4 className="font-semibold mb-2">Memberships</h4>
// //                       <ul className="space-y-1 text-sm text-gray-600">
// //                         <li>• Indian Medical Association (IMA)</li>
// //                         <li>• Association of Surgeons of India (ASI)</li>
// //                         <li>• Indian Society of Oncology (ISO)</li>
// //                       </ul>
// //                     </div>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>
// //           </div>

// //           {/* Right Column - Appointment Booking */}
// //           <div className="lg:col-span-1">
// //             <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 sticky top-20">
// //               <h2 className="text-lg font-semibold mb-4">Book Appointment</h2>

// //               {/* Hospital Selection */}
// //               <div className="mb-4">
// //                 <label className="text-sm text-gray-600 mb-2 block">Location</label>
// //                 <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
// //                   <div className="flex items-center justify-between">
// //                     <div className="flex items-center gap-2">
// //                       <Building className="h-4 w-4 text-secondary-600" />
// //                       <span className="text-sm font-medium">Gbooks Hospitals, Kolkata</span>
// //                     </div>
// //                     <ChevronDown className="h-4 w-4 text-gray-400" />
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Date Selection */}
// //               <div className="mb-4">
// //                 <label className="text-sm text-gray-600 mb-2 block">Select Date</label>
// //                 <div className="relative">
// //                   <div className="flex items-center gap-2 mb-3">
// //                     <button className="p-1 hover:bg-gray-100 rounded">
// //                       <ChevronLeft className="h-5 w-5 text-gray-600" />
// //                     </button>
// //                     <span className="flex-1 text-center font-medium">{selectedMonth} 2025</span>
// //                     <button className="p-1 hover:bg-gray-100 rounded">
// //                       <ChevronRight className="h-5 w-5 text-gray-600" />
// //                     </button>
// //                   </div>

// //                   <div className="grid grid-cols-7 gap-1 sm:gap-2">
// //                     {dates.map((dateItem) => (
// //                       <button
// //                         key={dateItem.date}
// //                         onClick={() => setSelectedDate(dateItem.date)}
// //                         disabled={!dateItem.available && dateItem.date !== 22}
// //                         className={`relative p-1 sm:p-2 rounded-lg text-center transition-all ${
// //                           selectedDate === dateItem.date
// //                             ? 'bg-secondary-600 text-white'
// //                             : dateItem.available
// //                             ? 'hover:bg-gray-100'
// //                             : 'text-gray-400 cursor-not-allowed'
// //                         }`}
// //                       >
// //                         <div className="text-xs">{dateItem.day}</div>
// //                         <div className="text-sm sm:text-base font-semibold">{dateItem.date}</div>
// //                       </button>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Time Slots */}
// //               <div className="mb-6">
// //                 <label className="text-sm text-gray-600 mb-2 block">Available Slots:</label>
// //                 {selectedDate === 22 ? (
// //                   <div className="p-4 bg-gray-50 rounded-lg text-center text-gray-500">
// //                     No slots available for this day.
// //                   </div>
// //                 ) : (
// //                   <>
// //                     <div className="grid grid-cols-3 gap-2">
// //                       {visibleSlots.map((slot, index) => (
// //                         <button
// //                           key={index}
// //                           onClick={() => setSelectedTimeSlot(slot.time)}
// //                           disabled={!slot.available}
// //                           className={`p-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
// //                             selectedTimeSlot === slot.time
// //                               ? 'bg-secondary-600 text-white'
// //                               : slot.available
// //                               ? 'bg-gray-50 hover:bg-secondary-50 hover:text-secondary-600 border border-gray-200'
// //                               : 'bg-gray-100 text-gray-400 cursor-not-allowed'
// //                           }`}
// //                         >
// //                           {slot.time}
// //                         </button>
// //                       ))}
// //                     </div>
// //                     {timeSlots.length > 6 && (
// //                       <button
// //                         onClick={() => setShowAllSlots(!showAllSlots)}
// //                         className="w-full mt-2 text-sm text-secondary-600 hover:text-secondary-700 font-medium"
// //                       >
// //                         {showAllSlots ? 'Show Less' : `View ${timeSlots.length - 6} More Slots`}
// //                       </button>
// //                     )}
// //                   </>
// //                 )}
// //               </div>

// //               {/* Consultation Type */}
// //               <div className="mb-6">
// //                 <label className="text-sm text-gray-600 mb-2 block">Consultation Type</label>
// //                 <div className="grid grid-cols-2 gap-2">
// //                   <button className="p-3 bg-secondary-50 border-2 border-secondary-600 rounded-lg flex items-center justify-center gap-2">
// //                     <Users className="h-4 w-4 text-secondary-600" />
// //                     <span className="text-sm font-medium text-secondary-600">In-Person</span>
// //                   </button>
// //                   <button className="p-3 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100">
// //                     <Video className="h-4 w-4 text-gray-600" />
// //                     <span className="text-sm font-medium text-gray-600">Video</span>
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* Consultation Fee */}
// //               <div className="mb-6 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
// //                 <div className="flex items-center justify-between">
// //                   <span className="text-sm text-gray-600">Consultation Fee</span>
// //                   <span className="text-lg font-bold text-gray-900">₹1,500</span>
// //                 </div>
// //               </div>

// //               {/* Action Buttons */}
// //               <div className="space-y-3">
// //                 <button className="w-full bg-secondary-600 hover:bg-secondary-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
// //                   <Calendar className="h-5 w-5" />
// //                   Book Appointment
// //                 </button>

// //                 <button className="w-full bg-white hover:bg-gray-50 text-secondary-600 border-2 border-secondary-600 font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
// //                   <Phone className="h-5 w-5" />
// //                   CALL
// //                 </button>

// //                 <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
// //                   <MessageCircle className="h-5 w-5" />
// //                   Chat with Doctor
// //                 </button>
// //               </div>

// //               {/* Emergency Note */}
// //               <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
// //                 <p className="text-xs text-red-700">
// //                   <span className="font-semibold">Emergency?</span> Call ambulance at <span className="font-bold">108</span>
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DoctorProfile;


// import React, { useState } from 'react';
// import { 
//   ChevronLeft, 
//   ChevronRight, 
//   MapPin, 
//   Clock, 
//   Globe, 
//   Phone, 
//   Share2, 
//   Star, 
//   Calendar,
//   Award,
//   GraduationCap,
//   Stethoscope,
//   Users,
//   MessageCircle,
//   ThumbsUp,
//   Building,
//   Mail,
//   Video,
//   ChevronDown,
//   Home,
//   Shield,
//   Heart,
//   Activity,
//   BookOpen,
//   Briefcase,
//   CheckCircle,
//   TrendingUp,
//   Zap,
//   UserCheck
// } from 'lucide-react';

// const DoctorProfile = () => {
//   const [selectedDate, setSelectedDate] = useState(22);
//   const [selectedMonth, setSelectedMonth] = useState('August');
//   const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
//   const [showAllSlots, setShowAllSlots] = useState(false);
//   const [activeTab, setActiveTab] = useState('overview');
//   const [consultationType, setConsultationType] = useState('in-person');

//   // Calendar dates
//   const dates = [
//     { day: 'Fri', date: 22, month: 'Aug', available: false },
//     { day: 'Sat', date: 23, month: 'Aug', available: true },
//     { day: 'Sun', date: 24, month: 'Aug', available: true },
//     { day: 'Mon', date: 25, month: 'Aug', available: true },
//     { day: 'Tue', date: 26, month: 'Aug', available: true },
//     { day: 'Wed', date: 27, month: 'Aug', available: true },
//     { day: 'Thu', date: 28, month: 'Aug', available: true },
//   ];

//   // Time slots (example data)
//   const timeSlots = selectedDate === 22 ? [] : [
//     { time: '09:00 AM', available: true },
//     { time: '09:30 AM', available: true },
//     { time: '10:00 AM', available: false },
//     { time: '10:30 AM', available: true },
//     { time: '11:00 AM', available: true },
//     { time: '11:30 AM', available: true },
//     { time: '02:00 PM', available: true },
//     { time: '02:30 PM', available: false },
//     { time: '03:00 PM', available: true },
//     { time: '03:30 PM', available: true },
//     { time: '04:00 PM', available: true },
//     { time: '04:30 PM', available: true },
//   ];

//   const visibleSlots = showAllSlots ? timeSlots : timeSlots.slice(0, 6);

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* Enhanced Header */}
//       <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-14 sm:h-16">
//             <div className="flex items-center space-x-1 sm:space-x-2 text-sm">
//               <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
//                 <Home className="h-4 w-4 text-slate-600" />
//               </button>
//               <ChevronRight className="h-4 w-4 text-slate-400" />
//               <span className="text-slate-600 hidden sm:inline">Gbooks Doctors</span>
//               <ChevronRight className="h-4 w-4 text-slate-400 hidden sm:inline" />
//               <span className="text-secondary-600 font-semibold">Dr Arunabha Sengupta</span>
//             </div>
//             <button className="flex items-center space-x-2 px-3 py-1.5 text-secondary-600 hover:bg-secondary-50 rounded-lg transition-all">
//               <Share2 className="h-5 w-5" />
//               <span className="hidden sm:inline text-sm font-semibold uppercase tracking-wide">Share</span>
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
//           {/* Left Column - Doctor Info */}
//           <div className="lg:col-span-2 space-y-6">
//             {/* Enhanced Doctor Card */}
//             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
//               <div className="bg-secondary-600 h-32 relative">
//                 <div className="absolute inset-0 bg-black/10"></div>
//                 <div className="absolute top-4 right-4 flex items-center gap-2">
//                   <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full flex items-center gap-1">
//                     <Shield className="h-3 w-3" />
//                     Verified
//                   </span>
//                 </div>
//               </div>

//               <div className="px-4 sm:px-6 pb-6 -mt-16">
//                 <div className="flex flex-col sm:flex-row gap-4">
//                   {/* Enhanced Doctor Image */}
//                   <div className="flex-shrink-0 mx-auto sm:mx-0">
//                     <div className="w-32 h-32 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center relative overflow-hidden">
//                       <div className="w-full h-full bg-slate-100 flex items-center justify-center">
//                         {/* <svg className="w-20 h-20 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
//                           <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
//                         </svg> */}
//                         <img src="data:image/jpeg;base64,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" alt="" srcset="" />
//                       </div>
//                       <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-3 border-white shadow-sm"></div>
//                     </div>
//                   </div>

//                   {/* Enhanced Doctor Details */}
//                   <div className="flex-1 text-center sm:text-left pt-4 z-99999">
//                     <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
//                       Dr Arunabha Sengupta
//                     </h1>

//                     <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-4">
//                       <div className="flex items-center gap-1.5">
//                         <Activity className="h-4 w-4 text-secondary-600" />
//                         <span className="text-slate-700 font-semibold">Oncology</span>
//                       </div>
//                       <div className="h-4 w-px bg-slate-300"></div>
//                       <div className="flex items-center gap-1.5">
//                         <Briefcase className="h-4 w-4 text-secondary-600" />
//                         <span className="text-slate-700 font-semibold">40+ Years</span>
//                       </div>
//                     </div>

//                     <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
//                       <span className="px-3 py-1.5 bg-secondary-50 border border-secondary-200 rounded-lg text-sm font-semibold text-secondary-700">
//                         MBBS
//                       </span>
//                       <span className="px-3 py-1.5 bg-secondary-50 border border-secondary-200 rounded-lg text-sm font-semibold text-secondary-700">
//                         MS
//                       </span>
//                     </div>

//                     {/* Enhanced Rating */}
//                     <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
//                       <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-50 rounded-lg">
//                         <Star className="h-4 w-4 text-amber-500 fill-current" />
//                         <span className="font-bold text-slate-900">4.5</span>
//                       </div>
//                       <span className="text-sm text-slate-600">230 Patient Reviews</span>
//                       <div className="hidden sm:block h-4 w-px bg-slate-300"></div>
//                       <span className="hidden sm:inline text-sm text-slate-600">98% Recommend</span>
//                     </div>

//                     {/* Enhanced Info Pills */}
//                     <div className="flex flex-wrap gap-3">
//                       <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
//                         <Clock className="h-4 w-4 text-secondary-600" />
//                         <span className="text-sm text-slate-700">Mon - Sun • 12:00 - 12:01</span>
//                       </div>
//                       <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
//                         <Globe className="h-4 w-4 text-secondary-600" />
//                         <span className="text-sm text-slate-700">English • Hindi • Bangla</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Enhanced Location Card */}
//               <div className="mx-4 sm:mx-6 mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
//                 <div className="flex items-start justify-between">
//                   <div className="flex items-start gap-3">
//                     <div className="p-2.5 bg-white rounded-xl shadow-sm">
//                       <MapPin className="h-5 w-5 text-secondary-600" />
//                     </div>
//                     <div>
//                       <h3 className="font-bold text-slate-900 mb-1.5">
//                         Gbooks Hospitals, Kolkata
//                       </h3>
//                       <p className="text-sm text-slate-600 leading-relaxed">
//                         58, Canal Circular Road, Kadapara, Phool Bagan<br/>
//                         Kolkata, West Bengal 700054
//                       </p>
//                       <button className="mt-2 text-sm font-semibold text-secondary-600 hover:text-secondary-700 flex items-center gap-1">
//                         Get Directions
//                         <ChevronRight className="h-4 w-4" />
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Enhanced Tabs Section */}
//             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
//               <div className="border-b border-slate-200 bg-slate-50">
//                 <div className="flex overflow-x-auto scrollbar-hide">
//                   {[
//                     { id: 'overview', icon: BookOpen, label: 'Overview' },
//                     { id: 'experience', icon: Briefcase, label: 'Experience' },
//                     { id: 'reviews', icon: Star, label: 'Reviews' },
//                     { id: 'about', icon: UserCheck, label: 'About' }
//                   ].map((tab) => (
//                     <button
//                       key={tab.id}
//                       onClick={() => setActiveTab(tab.id)}
//                       className={`px-4 sm:px-6 py-4 text-sm font-semibold capitalize whitespace-nowrap transition-all flex items-center gap-2 border-b-2 ${
//                         activeTab === tab.id
//                           ? 'text-secondary-600 border-secondary-600 bg-white'
//                           : 'text-slate-500 hover:text-slate-700 border-transparent hover:bg-white/50'
//                       }`}
//                     >
//                       <tab.icon className="h-4 w-4" />
//                       {tab.label}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="p-4 sm:p-6">
//                 {activeTab === 'overview' && (
//                   <div className="space-y-8">
//                     {/* Specializations */}
//                     <div className="bg-secondary-50 rounded-xl p-5 border border-secondary-100">
//                       <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-900">
//                         <Stethoscope className="h-5 w-5 text-secondary-600" />
//                         Specializations
//                       </h3>
//                       <div className="flex flex-wrap gap-2">
//                         {['Medical Oncology', 'Chemotherapy', 'Immunotherapy', 'Targeted Therapy', 'Radiation Oncology'].map((spec) => (
//                           <span key={spec} className="px-4 py-2 bg-white text-secondary-700 rounded-lg text-sm font-medium border border-secondary-200">
//                             {spec}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Stats Grid */}
//                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//                       <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
//                         <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
//                         <div className="text-2xl font-bold text-slate-900">5000+</div>
//                         <div className="text-xs text-slate-600">Patients Treated</div>
//                       </div>
//                       <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
//                         <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
//                         <div className="text-2xl font-bold text-slate-900">98%</div>
//                         <div className="text-xs text-slate-600">Success Rate</div>
//                       </div>
//                       <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
//                         <Zap className="h-8 w-8 text-amber-500 mx-auto mb-2" />
//                         <div className="text-2xl font-bold text-slate-900">40+</div>
//                         <div className="text-xs text-slate-600">Years Experience</div>
//                       </div>
//                       <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
//                         <Award className="h-8 w-8 text-purple-500 mx-auto mb-2" />
//                         <div className="text-2xl font-bold text-slate-900">15+</div>
//                         <div className="text-xs text-slate-600">Awards Won</div>
//                       </div>
//                     </div>

//                     {/* Awards Section */}
//                     <div>
//                       <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
//                         <Award className="h-5 w-5 text-secondary-600" />
//                         Awards & Recognition
//                       </h3>
//                       <div className="space-y-3">
//                         <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
//                           <div className="p-1 bg-amber-100 rounded">
//                             <Award className="h-4 w-4 text-amber-600" />
//                           </div>
//                           <div>
//                             <p className="font-semibold text-slate-900">Best Oncologist Award</p>
//                             <p className="text-sm text-slate-600">Indian Medical Association • 2020</p>
//                           </div>
//                         </div>
//                         <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
//                           <div className="p-1 bg-purple-100 rounded">
//                             <Award className="h-4 w-4 text-purple-600" />
//                           </div>
//                           <div>
//                             <p className="font-semibold text-slate-900">Excellence in Cancer Care</p>
//                             <p className="text-sm text-slate-600">Gbooks Hospitals • 2019</p>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === 'experience' && (
//                   <div className="space-y-6">
//                     {[
//                       { title: 'Senior Consultant - Oncology', org: 'Gbooks Hospitals, Kolkata', period: '2010 - Present', current: true },
//                       { title: 'Head of Oncology Department', org: 'Fortis Hospital, Mumbai', period: '2000 - 2010', current: false },
//                       { title: 'Consultant Oncologist', org: 'AIIMS, New Delhi', period: '1990 - 2000', current: false },
//                     ].map((exp, index) => (
//                       <div key={index} className="relative pl-8">
//                         <div className={`absolute left-0 top-0 w-4 h-4 rounded-full border-2 ${exp.current ? 'bg-secondary-600 border-secondary-600' : 'bg-white border-slate-300'}`}></div>
//                         {index < 2 && <div className="absolute left-2 top-4 w-0.5 h-full bg-slate-200"></div>}
//                         <div className={`p-4 rounded-xl ${exp.current ? 'bg-secondary-50 border border-secondary-200' : 'bg-slate-50 border border-slate-200'}`}>
//                           <h4 className="font-bold text-slate-900">{exp.title}</h4>
//                           <p className="text-sm text-slate-700 mt-1">{exp.org}</p>
//                           <p className="text-xs text-slate-500 mt-2">{exp.period}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 {activeTab === 'reviews' && (
//                   <div className="space-y-4">
//                     {[1, 2, 3].map((review) => (
//                       <div key={review} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
//                         <div className="flex items-start gap-3">
//                           <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
//                             <span className="text-sm font-bold text-secondary-700">PS</span>
//                           </div>
//                           <div className="flex-1">
//                             <div className="flex items-center justify-between mb-2">
//                               <div className="flex items-center gap-2">
//                                 <span className="font-bold text-slate-900">Patient {review}</span>
//                                 <div className="flex items-center">
//                                   {[1, 2, 3, 4, 5].map((star) => (
//                                     <Star
//                                       key={star}
//                                       className="h-3 w-3 text-amber-400 fill-current"
//                                     />
//                                   ))}
//                                 </div>
//                               </div>
//                               <span className="text-xs text-slate-500">2 weeks ago</span>
//                             </div>
//                             <p className="text-sm text-slate-700 leading-relaxed">
//                               Excellent doctor with great expertise. Very caring and explains everything clearly. Highly recommend for cancer treatment.
//                             </p>
//                             <div className="flex items-center gap-4 mt-3">
//                               <button className="flex items-center gap-1 text-xs text-slate-600 hover:text-secondary-600">
//                                 <ThumbsUp className="h-3 w-3" />
//                                 Helpful (12)
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}

//                 {activeTab === 'about' && (
//                   <div className="space-y-6">
//                     <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
//                       <h4 className="font-bold mb-3 flex items-center gap-2">
//                         <UserCheck className="h-5 w-5 text-secondary-600" />
//                         About Dr. Sengupta
//                       </h4>
//                       <p className="text-slate-700 leading-relaxed">
//                         Dr. Arunabha Sengupta is a renowned oncologist with over 40 years of experience in treating various types of cancers. He has been instrumental in introducing advanced cancer treatment protocols in Eastern India and has successfully treated over 5000 patients throughout his career.
//                       </p>
//                     </div>

//                     <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
//                       <h4 className="font-bold mb-3 flex items-center gap-2">
//                         <GraduationCap className="h-5 w-5 text-secondary-600" />
//                         Education
//                       </h4>
//                       <div className="space-y-2">
//                         <div className="flex items-center gap-2">
//                           <CheckCircle className="h-4 w-4 text-green-500" />
//                           <span className="text-sm text-slate-700">MBBS - Calcutta Medical College (1980)</span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <CheckCircle className="h-4 w-4 text-green-500" />
//                           <span className="text-sm text-slate-700">MS - General Surgery - AIIMS, New Delhi (1985)</span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <CheckCircle className="h-4 w-4 text-green-500" />
//                           <span className="text-sm text-slate-700">Fellowship in Oncology - Johns Hopkins (1988)</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Right Column - Enhanced Appointment Booking */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 sticky top-20">
//               <div className="flex items-center justify-between mb-6">
//                 <h2 className="text-xl font-bold text-slate-900">Book Appointment</h2>
//                 <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
//                   Available Today
//                 </span>
//               </div>

//               {/* Hospital Selection */}
//               <div className="mb-6">
//                 <label className="text-sm font-semibold text-slate-700 mb-2 block">Select Hospital</label>
//                 <button className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-secondary-300 transition-colors">
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center gap-3">
//                       <div className="p-2 bg-white rounded-lg">
//                         <Building className="h-4 w-4 text-secondary-600" />
//                       </div>
//                       <div className="text-left">
//                         <span className="text-sm font-semibold text-slate-900 block">Gbooks Hospitals</span>
//                         <span className="text-xs text-slate-500">Kolkata</span>
//                       </div>
//                     </div>
//                     <ChevronDown className="h-5 w-5 text-slate-400" />
//                   </div>
//                 </button>
//               </div>

//               {/* Date Selection */}
//               <div className="mb-6">
//                 <div className="flex items-center justify-between mb-3">
//                   <label className="text-sm font-semibold text-slate-700">Select Date</label>
//                   <div className="flex items-center gap-1">
//                     <button className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
//                       <ChevronLeft className="h-4 w-4 text-slate-600" />
//                     </button>
//                     <span className="px-2 text-sm font-medium text-slate-700">Aug 2025</span>
//                     <button className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
//                       <ChevronRight className="h-4 w-4 text-slate-600" />
//                     </button>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-7 gap-1">
//                   {dates.map((dateItem) => (
//                     <button
//                       key={dateItem.date}
//                       onClick={() => setSelectedDate(dateItem.date)}
//                       disabled={!dateItem.available && dateItem.date !== 22}
//                       className={`relative p-2 rounded-xl text-center transition-all ${
//                         selectedDate === dateItem.date
//                           ? 'bg-secondary-600 text-white shadow-lg scale-105'
//                           : dateItem.available
//                           ? 'hover:bg-slate-100 text-slate-700'
//                           : 'text-slate-400 cursor-not-allowed bg-slate-50'
//                       }`}
//                     >
//                       <div className="text-xs font-medium">{dateItem.day}</div>
//                       <div className="text-sm font-bold">{dateItem.date}</div>
//                       {dateItem.available && dateItem.date !== selectedDate && (
//                         <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full"></div>
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Consultation Type */}
//               {/* <div className="mb-6">
//                 <label className="text-sm font-semibold text-slate-700 mb-3 block">Consultation Type</label>
//                 <div className="grid grid-cols-2 gap-2">
//                   <button 
//                     onClick={() => setConsultationType('in-person')}
//                     className={`p-3 rounded-xl border-2 transition-all ${
//                       consultationType === 'in-person' 
//                         ? 'bg-secondary-50 border-secondary-600 shadow-md' 
//                         : 'bg-white border-slate-200 hover:border-slate-300'
//                     }`}
//                   >
//                     <Users className={`h-5 w-5 mx-auto mb-1 ${consultationType === 'in-person' ? 'text-secondary-600' : 'text-slate-500'}`} />
//                     <span className={`text-xs font-semibold ${consultationType === 'in-person' ? 'text-secondary-700' : 'text-slate-600'}`}>In-Person</span>
//                   </button>
//                   <button 
//                     onClick={() => setConsultationType('video')}
//                     className={`p-3 rounded-xl border-2 transition-all ${
//                       consultationType === 'video' 
//                         ? 'bg-secondary-50 border-secondary-600 shadow-md' 
//                         : 'bg-white border-slate-200 hover:border-slate-300'
//                     }`}
//                   >
//                     <Video className={`h-5 w-5 mx-auto mb-1 ${consultationType === 'video' ? 'text-secondary-600' : 'text-slate-500'}`} />
//                     <span className={`text-xs font-semibold ${consultationType === 'video' ? 'text-secondary-700' : 'text-slate-600'}`}>Video Call</span>
//                   </button>
//                 </div>
//               </div> */}

//               {/* Time Slots */}
//               <div className="mb-6">
//                 <label className="text-sm font-semibold text-slate-700 mb-3 block">Available Time Slots</label>
//                 {selectedDate === 22 ? (
//                   <div className="p-6 bg-slate-50 rounded-xl text-center">
//                     <Calendar className="h-8 w-8 text-slate-400 mx-auto mb-2" />
//                     <p className="text-sm text-slate-600">No slots available for this day</p>
//                   </div>
//                 ) : (
//                   <>
//                     <div className="grid grid-cols-3 gap-2">
//                       {visibleSlots.map((slot, index) => (
//                         <button
//                           key={index}
//                           onClick={() => setSelectedTimeSlot(slot.time)}
//                           disabled={!slot.available}
//                           className={`p-2.5 rounded-lg text-xs font-semibold transition-all ${
//                             selectedTimeSlot === slot.time
//                               ? 'bg-secondary-600 text-white shadow-md'
//                               : slot.available
//                               ? 'bg-slate-50 hover:bg-secondary-50 hover:text-secondary-600 border border-slate-200'
//                               : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-50'
//                           }`}
//                         >
//                           {slot.time}
//                         </button>
//                       ))}
//                     </div>
//                     {timeSlots.length > 6 && (
//                       <button
//                         onClick={() => setShowAllSlots(!showAllSlots)}
//                         className="w-full mt-3 text-sm text-secondary-600 hover:text-secondary-700 font-semibold flex items-center justify-center gap-1"
//                       >
//                         {showAllSlots ? (
//                           <>Show Less</>
//                         ) : (
//                           <>View {timeSlots.length - 6} More Slots</>
//                         )}
//                         <ChevronDown className={`h-4 w-4 transition-transform ${showAllSlots ? 'rotate-180' : ''}`} />
//                       </button>
//                     )}
//                   </>
//                 )}
//               </div>

//               {/* Fee Information */}
//               <div className="mb-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-sm font-medium text-slate-700">Consultation Fee</span>
//                   <div className="text-right">
//                     <span className="text-2xl font-bold text-slate-900">₹1,500</span>
//                     <span className="text-xs text-slate-500 block">+ ₹100 booking fee</span>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-1 text-xs text-amber-700">
//                   <CheckCircle className="h-3 w-3" />
//                   <span>Follow-up within 7 days at ₹500</span>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="space-y-3">
//                 <button className="w-full bg-secondary-600 hover:bg-secondary-700 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group">
//                   <Calendar className="h-5 w-5 group-hover:scale-110 transition-transform" />
//                   Book Appointment
//                 </button>

//                 {/* <div className="grid grid-cols-2 gap-3">
//                   <button className="bg-white hover:bg-slate-50 text-secondary-600 border-2 border-secondary-600 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
//                     <Phone className="h-4 w-4" />
//                     Call Now
//                   </button>
//                   <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
//                     <MessageCircle className="h-4 w-4" />
//                     Chat
//                   </button>
//                 </div> */}
//               </div>

//               {/* Quick Info */}
//               <div className="mt-6 p-3 bg-secondary-50 rounded-xl border border-secondary-200">
//                 <div className="flex items-start gap-2">
//                   <Shield className="h-4 w-4 text-secondary-600 mt-0.5" />
//                   <div>
//                     <p className="text-xs font-semibold text-secondary-800">100% Safe & Secure</p>
//                     <p className="text-xs text-secondary-700 mt-1">Your booking is confirmed instantly</p>
//                   </div>
//                 </div>
//               </div>

//               {/* Emergency */}
//               <div className="mt-3 p-3 bg-red-50 rounded-xl border border-red-200">
//                 <div className="flex items-center gap-2">
//                   <Phone className="h-4 w-4 text-red-600 animate-pulse" />
//                   <div>
//                     <p className="text-xs font-semibold text-red-800">Emergency? Call 108</p>
//                     <p className="text-xs text-red-700">24/7 Ambulance Service</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DoctorProfile;



import React, { useState } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    MapPin,
    Clock,
    Globe,
    Phone,
    Share2,
    Star,
    Calendar,
    Award,
    GraduationCap,
    Stethoscope,
    Users,
    MessageCircle,
    ThumbsUp,
    Building,
    Mail,
    Video,
    ChevronDown,
    Home,
    Shield,
    Heart,
    Activity,
    BookOpen,
    Briefcase,
    CheckCircle,
    TrendingUp,
    Zap,
    UserCheck,
    X,
    User,
    Edit2,
    Plus,
    Trash2,
    CreditCard
} from 'lucide-react';

const DoctorProfile = () => {
    const [selectedDate, setSelectedDate] = useState(22);
    const [selectedMonth, setSelectedMonth] = useState('August');
    const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
    const [showAllSlots, setShowAllSlots] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [consultationType, setConsultationType] = useState('in-person');
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [bookingStep, setBookingStep] = useState(1);
    const [patientDetails, setPatientDetails] = useState({
        name: '',
        uhid: '',
        phone: '',
        age: '',
        gender: 'Male',
        address: '',
        email: ''
    });

    // Calendar dates
    const dates = [
        { day: 'Fri', date: 22, month: 'Aug', available: false },
        { day: 'Sat', date: 23, month: 'Aug', available: true },
        { day: 'Sun', date: 24, month: 'Aug', available: true },
        { day: 'Mon', date: 25, month: 'Aug', available: true },
        { day: 'Tue', date: 26, month: 'Aug', available: true },
        { day: 'Wed', date: 27, month: 'Aug', available: true },
        { day: 'Thu', date: 28, month: 'Aug', available: true },
    ];

    // Time slots (example data)
    const timeSlots = selectedDate === 22 ? [] : [
        { time: '09:00 AM', available: true },
        { time: '09:30 AM', available: true },
        { time: '10:00 AM', available: false },
        { time: '10:30 AM', available: true },
        { time: '11:00 AM', available: true },
        { time: '11:30 AM', available: true },
        { time: '02:00 PM', available: true },
        { time: '02:30 PM', available: false },
        { time: '03:00 PM', available: true },
        { time: '03:30 PM', available: true },
        { time: '04:00 PM', available: true },
        { time: '04:30 PM', available: true },
    ];

    const visibleSlots = showAllSlots ? timeSlots : timeSlots.slice(0, 6);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Enhanced Header */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-14 sm:h-16">
                        <div className="flex items-center space-x-1 sm:space-x-2 text-sm">
                            <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                                <Home className="h-4 w-4 text-slate-600" />
                            </button>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                            <span className="text-slate-600 hidden sm:inline">Apollo Doctors</span>
                            <ChevronRight className="h-4 w-4 text-slate-400 hidden sm:inline" />
                            <span className="text-white font-semibold">Dr Arunabha Sengupta</span>
                        </div>
                        <button className="flex items-center space-x-2 px-3 py-1.5 text-secondary-600 hover:bg-secondary-50 rounded-lg transition-all">
                            <Share2 className="h-5 w-5" />
                            <span className="hidden sm:inline text-sm font-semibold uppercase tracking-wide">Share</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                    {/* Left Column - Doctor Info */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Enhanced Doctor Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="bg-gradient-to-r to-secondary-500 from-primary-600 h-32 relative">
                                <div className="absolute inset-0 bg-black/10"></div>
                                <div className="absolute top-4 right-4 flex items-center gap-2">
                                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full flex items-center gap-1">
                                        <Shield className="h-3 w-3" />
                                        Verified
                                    </span>
                                </div>
                            </div>

                            <div className="px-4 sm:px-6 pb-6 -mt-16 relative z-auto">
                                <div className="flex flex-col sm:flex-row gap-4">
                                    {/* Enhanced Doctor Image */}
                                    <div className="flex-shrink-0 mx-auto sm:mx-0">
                                        <div className="w-32 h-32 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center relative overflow-hidden">
                                            <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                                                <svg className="w-20 h-20 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                                                </svg>
                                            </div>
                                            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-3 border-white shadow-sm"></div>
                                        </div>
                                    </div>

                                    {/* Enhanced Doctor Details */}
                                    <div className="flex-1 text-center sm:text-left pt-4">
                                        <h1 className="text-2xl sm:text-3xl font-bold md:text-white text-black mb-3">
                                            Dr Arunabha Sengupta
                                        </h1>

                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-4">
                                            <div className="flex items-center gap-1.5">
                                                <Activity className="h-4 w-4 text-secondary-600" />
                                                <span className="text-slate-700 font-semibold">Oncology</span>
                                            </div>
                                            <div className="h-4 w-px bg-slate-300"></div>
                                            <div className="flex items-center gap-1.5">
                                                <Briefcase className="h-4 w-4 text-secondary-600" />
                                                <span className="text-slate-700 font-semibold">40+ Years</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
                                            <span className="px-3 py-1.5 bg-secondary-50 border border-secondary-200 rounded-lg text-sm font-semibold text-secondary-700">
                                                MBBS
                                            </span>
                                            <span className="px-3 py-1.5 bg-secondary-50 border border-secondary-200 rounded-lg text-sm font-semibold text-secondary-700">
                                                MS
                                            </span>
                                        </div>

                                        {/* Enhanced Rating */}
                                        <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
                                            <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-50 rounded-lg">
                                                <Star className="h-4 w-4 text-amber-500 fill-current" />
                                                <span className="font-bold text-slate-900">4.5</span>
                                            </div>
                                            <span className="text-sm text-slate-600">230 Patient Reviews</span>
                                            <div className="hidden sm:block h-4 w-px bg-slate-300"></div>
                                            <span className="hidden sm:inline text-sm text-slate-600">98% Recommend</span>
                                        </div>

                                        {/* Enhanced Info Pills */}
                                        <div className="flex flex-wrap gap-3">
                                            <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
                                                <Clock className="h-4 w-4 text-secondary-600" />
                                                <span className="text-sm text-slate-700">Mon - Sun • 12:00 - 12:01</span>
                                            </div>
                                            <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
                                                <Globe className="h-4 w-4 text-secondary-600" />
                                                <span className="text-sm text-slate-700">English • Hindi • Bangla</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Enhanced Location Card */}
                            <div className="mx-4 sm:mx-6 mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2.5 bg-white rounded-xl shadow-sm">
                                            <MapPin className="h-5 w-5 text-secondary-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 mb-1.5">
                                                Apollo Hospitals, Kolkata
                                            </h3>
                                            <p className="text-sm text-slate-600 leading-relaxed">
                                                58, Canal Circular Road, Kadapara, Phool Bagan<br />
                                                Kolkata, West Bengal 700054
                                            </p>
                                            <button className="mt-2 text-sm font-semibold text-secondary-600 hover:text-secondary-700 flex items-center gap-1">
                                                Get Directions
                                                <ChevronRight className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Tabs Section */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="border-b border-slate-200 bg-slate-50">
                                <div className="flex overflow-x-auto scrollbar-hide">
                                    {[
                                        { id: 'overview', icon: BookOpen, label: 'Overview' },
                                        { id: 'experience', icon: Briefcase, label: 'Experience' },
                                        { id: 'reviews', icon: Star, label: 'Reviews' },
                                        { id: 'about', icon: UserCheck, label: 'About' }
                                    ].map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`px-4 sm:px-6 py-4 text-sm font-semibold capitalize whitespace-nowrap transition-all flex items-center gap-2 border-b-2 ${activeTab === tab.id
                                                    ? 'text-secondary-600 border-secondary-600 bg-white'
                                                    : 'text-slate-500 hover:text-slate-700 border-transparent hover:bg-white/50'
                                                }`}
                                        >
                                            <tab.icon className="h-4 w-4" />
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="p-4 sm:p-6">
                                {activeTab === 'overview' && (
                                    <div className="space-y-8">
                                        {/* Specializations */}
                                        <div className="bg-secondary-50 rounded-xl p-5 border border-secondary-100">
                                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-900">
                                                <Stethoscope className="h-5 w-5 text-secondary-600" />
                                                Specializations
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {['Medical Oncology', 'Chemotherapy', 'Immunotherapy', 'Targeted Therapy', 'Radiation Oncology'].map((spec) => (
                                                    <span key={spec} className="px-4 py-2 bg-white text-secondary-700 rounded-lg text-sm font-medium border border-secondary-200">
                                                        {spec}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Stats Grid */}
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
                                                <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
                                                <div className="text-2xl font-bold text-slate-900">5000+</div>
                                                <div className="text-xs text-slate-600">Patients Treated</div>
                                            </div>
                                            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
                                                <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                                                <div className="text-2xl font-bold text-slate-900">98%</div>
                                                <div className="text-xs text-slate-600">Success Rate</div>
                                            </div>
                                            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
                                                <Zap className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                                                <div className="text-2xl font-bold text-slate-900">40+</div>
                                                <div className="text-xs text-slate-600">Years Experience</div>
                                            </div>
                                            <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-200 hover:shadow-md transition-shadow">
                                                <Award className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                                                <div className="text-2xl font-bold text-slate-900">15+</div>
                                                <div className="text-xs text-slate-600">Awards Won</div>
                                            </div>
                                        </div>

                                        {/* Awards Section */}
                                        <div>
                                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                                <Award className="h-5 w-5 text-secondary-600" />
                                                Awards & Recognition
                                            </h3>
                                            <div className="space-y-3">
                                                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                                                    <div className="p-1 bg-amber-100 rounded">
                                                        <Award className="h-4 w-4 text-amber-600" />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">Best Oncologist Award</p>
                                                        <p className="text-sm text-slate-600">Indian Medical Association • 2020</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                                                    <div className="p-1 bg-purple-100 rounded">
                                                        <Award className="h-4 w-4 text-purple-600" />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-900">Excellence in Cancer Care</p>
                                                        <p className="text-sm text-slate-600">Apollo Hospitals • 2019</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'experience' && (
                                    <div className="space-y-6">
                                        {[
                                            { title: 'Senior Consultant - Oncology', org: 'Apollo Hospitals, Kolkata', period: '2010 - Present', current: true },
                                            { title: 'Head of Oncology Department', org: 'Fortis Hospital, Mumbai', period: '2000 - 2010', current: false },
                                            { title: 'Consultant Oncologist', org: 'AIIMS, New Delhi', period: '1990 - 2000', current: false },
                                        ].map((exp, index) => (
                                            <div key={index} className="relative pl-8">
                                                <div className={`absolute left-0 top-0 w-4 h-4 rounded-full border-2 ${exp.current ? 'bg-secondary-600 border-secondary-600' : 'bg-white border-slate-300'}`}></div>
                                                {index < 2 && <div className="absolute left-2 top-4 w-0.5 h-full bg-slate-200"></div>}
                                                <div className={`p-4 rounded-xl ${exp.current ? 'bg-secondary-50 border border-secondary-200' : 'bg-slate-50 border border-slate-200'}`}>
                                                    <h4 className="font-bold text-slate-900">{exp.title}</h4>
                                                    <p className="text-sm text-slate-700 mt-1">{exp.org}</p>
                                                    <p className="text-xs text-slate-500 mt-2">{exp.period}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === 'reviews' && (
                                    <div className="space-y-4">
                                        {[1, 2, 3].map((review) => (
                                            <div key={review} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                                                <div className="flex items-start gap-3">
                                                    <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                        <span className="text-sm font-bold text-secondary-700">PS</span>
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-bold text-slate-900">Patient {review}</span>
                                                                <div className="flex items-center">
                                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                                        <Star
                                                                            key={star}
                                                                            className="h-3 w-3 text-amber-400 fill-current"
                                                                        />
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <span className="text-xs text-slate-500">2 weeks ago</span>
                                                        </div>
                                                        <p className="text-sm text-slate-700 leading-relaxed">
                                                            Excellent doctor with great expertise. Very caring and explains everything clearly. Highly recommend for cancer treatment.
                                                        </p>
                                                        <div className="flex items-center gap-4 mt-3">
                                                            <button className="flex items-center gap-1 text-xs text-slate-600 hover:text-secondary-600">
                                                                <ThumbsUp className="h-3 w-3" />
                                                                Helpful (12)
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {activeTab === 'about' && (
                                    <div className="space-y-6">
                                        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                                            <h4 className="font-bold mb-3 flex items-center gap-2">
                                                <UserCheck className="h-5 w-5 text-secondary-600" />
                                                About Dr. Sengupta
                                            </h4>
                                            <p className="text-slate-700 leading-relaxed">
                                                Dr. Arunabha Sengupta is a renowned oncologist with over 40 years of experience in treating various types of cancers. He has been instrumental in introducing advanced cancer treatment protocols in Eastern India and has successfully treated over 5000 patients throughout his career.
                                            </p>
                                        </div>

                                        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                                            <h4 className="font-bold mb-3 flex items-center gap-2">
                                                <GraduationCap className="h-5 w-5 text-secondary-600" />
                                                Education
                                            </h4>
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                    <span className="text-sm text-slate-700">MBBS - Calcutta Medical College (1980)</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                    <span className="text-sm text-slate-700">MS - General Surgery - AIIMS, New Delhi (1985)</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                    <span className="text-sm text-slate-700">Fellowship in Oncology - Johns Hopkins (1988)</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Enhanced Appointment Booking */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 sticky top-20">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-slate-900">Book Appointment</h2>
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                                    Available Today
                                </span>
                            </div>

                            {/* Hospital Selection */}
                            <div className="mb-6">
                                <label className="text-sm font-semibold text-slate-700 mb-2 block">Select Hospital</label>
                                <button className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-secondary-300 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white rounded-lg">
                                                <Building className="h-4 w-4 text-secondary-600" />
                                            </div>
                                            <div className="text-left">
                                                <span className="text-sm font-semibold text-slate-900 block">Apollo Hospitals</span>
                                                <span className="text-xs text-slate-500">Kolkata</span>
                                            </div>
                                        </div>
                                        <ChevronDown className="h-5 w-5 text-slate-400" />
                                    </div>
                                </button>
                            </div>

                            {/* Date Selection */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <label className="text-sm font-semibold text-slate-700">Select Date</label>
                                    <div className="flex items-center gap-1">
                                        <button className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                                            <ChevronLeft className="h-4 w-4 text-slate-600" />
                                        </button>
                                        <span className="px-2 text-sm font-medium text-slate-700">Aug 2025</span>
                                        <button className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                                            <ChevronRight className="h-4 w-4 text-slate-600" />
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-7 gap-1">
                                    {dates.map((dateItem) => (
                                        <button
                                            key={dateItem.date}
                                            onClick={() => setSelectedDate(dateItem.date)}
                                            disabled={!dateItem.available && dateItem.date !== 22}
                                            className={`relative p-2 rounded-xl text-center transition-all ${selectedDate === dateItem.date
                                                    ? 'bg-secondary-600 text-white shadow-lg scale-105'
                                                    : dateItem.available
                                                        ? 'hover:bg-slate-100 text-slate-700'
                                                        : 'text-slate-400 cursor-not-allowed bg-slate-50'
                                                }`}
                                        >
                                            <div className="text-xs font-medium">{dateItem.day}</div>
                                            <div className="text-sm font-bold">{dateItem.date}</div>
                                            {dateItem.available && dateItem.date !== selectedDate && (
                                                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full"></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Consultation Type */}
                            {/* <div className="mb-6">
                                <label className="text-sm font-semibold text-slate-700 mb-3 block">Consultation Type</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => setConsultationType('in-person')}
                                        className={`p-3 rounded-xl border-2 transition-all ${consultationType === 'in-person'
                                                ? 'bg-secondary-50 border-secondary-600 shadow-md'
                                                : 'bg-white border-slate-200 hover:border-slate-300'
                                            }`}
                                    >
                                        <Users className={`h-5 w-5 mx-auto mb-1 ${consultationType === 'in-person' ? 'text-secondary-600' : 'text-slate-500'}`} />
                                        <span className={`text-xs font-semibold ${consultationType === 'in-person' ? 'text-secondary-700' : 'text-slate-600'}`}>In-Person</span>
                                    </button>
                                    <button
                                        onClick={() => setConsultationType('video')}
                                        className={`p-3 rounded-xl border-2 transition-all ${consultationType === 'video'
                                                ? 'bg-secondary-50 border-secondary-600 shadow-md'
                                                : 'bg-white border-slate-200 hover:border-slate-300'
                                            }`}
                                    >
                                        <Video className={`h-5 w-5 mx-auto mb-1 ${consultationType === 'video' ? 'text-secondary-600' : 'text-slate-500'}`} />
                                        <span className={`text-xs font-semibold ${consultationType === 'video' ? 'text-secondary-700' : 'text-slate-600'}`}>Video Call</span>
                                    </button>
                                </div>
                            </div> */}

                            {/* Time Slots */}
                            <div className="mb-6">
                                <label className="text-sm font-semibold text-slate-700 mb-3 block">Available Time Slots</label>
                                {selectedDate === 22 ? (
                                    <div className="p-6 bg-slate-50 rounded-xl text-center">
                                        <Calendar className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                                        <p className="text-sm text-slate-600">No slots available for this day</p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="grid grid-cols-3 gap-2">
                                            {visibleSlots.map((slot, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => setSelectedTimeSlot(slot.time)}
                                                    disabled={!slot.available}
                                                    className={`p-2.5 rounded-lg text-xs font-semibold transition-all ${selectedTimeSlot === slot.time
                                                            ? 'bg-secondary-600 text-white shadow-md'
                                                            : slot.available
                                                                ? 'bg-slate-50 hover:bg-secondary-50 hover:text-secondary-600 border border-slate-200'
                                                                : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-50'
                                                        }`}
                                                >
                                                    {slot.time}
                                                </button>
                                            ))}
                                        </div>
                                        {timeSlots.length > 6 && (
                                            <button
                                                onClick={() => setShowAllSlots(!showAllSlots)}
                                                className="w-full mt-3 text-sm text-secondary-600 hover:text-secondary-700 font-semibold flex items-center justify-center gap-1"
                                            >
                                                {showAllSlots ? (
                                                    <>Show Less</>
                                                ) : (
                                                    <>View {timeSlots.length - 6} More Slots</>
                                                )}
                                                <ChevronDown className={`h-4 w-4 transition-transform ${showAllSlots ? 'rotate-180' : ''}`} />
                                            </button>
                                        )}
                                    </>
                                )}
                            </div>

                            {/* Fee Information */}
                            {/* <div className="mb-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Consultation Fee</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-slate-900">₹1,500</span>
                    <span className="text-xs text-slate-500 block">+ ₹100 booking fee</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-amber-700">
                  <CheckCircle className="h-3 w-3" />
                  <span>Follow-up within 7 days at ₹500</span>
                </div>
              </div> */}

                            {/* Action Buttons */}
                            <div className="space-y-3">
                                <button
                                    onClick={() => {
                                        if (selectedTimeSlot) {
                                            setShowBookingModal(true);
                                        } else {
                                            alert('Please select a time slot first');
                                        }
                                    }}
                                    className="w-full bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                                >
                                    <Calendar className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                    Book Appointment
                                </button>

                                {/* <div className="grid grid-cols-2 gap-3">
                  <button className="bg-white hover:bg-slate-50 text-secondary-600 border-2 border-secondary-600 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                    <Phone className="h-4 w-4" />
                    Call Now
                  </button>
                  <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    Chat
                  </button>
                </div> */}
                            </div>

                            {/* Quick Info */}
                            <div className="mt-6 p-3 bg-secondary-50 rounded-xl border border-secondary-200">
                                <div className="flex items-start gap-2">
                                    <Shield className="h-4 w-4 text-secondary-600 mt-0.5" />
                                    <div>
                                        <p className="text-xs font-semibold text-secondary-800">100% Safe & Secure</p>
                                        <p className="text-xs text-secondary-700 mt-1">Your booking is confirmed instantly</p>
                                    </div>
                                </div>
                            </div>

                            {/* Emergency */}
                            <div className="mt-3 p-3 bg-red-50 rounded-xl border border-red-200">
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-red-600 animate-pulse" />
                                    <div>
                                        <p className="text-xs font-semibold text-red-800">Emergency? Call 108</p>
                                        <p className="text-xs text-red-700">24/7 Ambulance Service</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            {showBookingModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Users className="h-6 w-6 text-secondary-600" />
                                <h2 className="text-xl font-bold text-slate-900">Patient Information</h2>
                            </div>
                            <button
                                onClick={() => {
                                    setShowBookingModal(false);
                                    setBookingStep(1);
                                }}
                                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <X className="h-5 w-5 text-slate-500" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6">
                            {bookingStep === 1 && (
                                <>
                                    {/* Patient Details Card */}
                                    <div className="bg-slate-50 rounded-xl p-6 mb-6">
                                        <div className="flex items-start gap-4 mb-6">
                                            <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <User className="h-8 w-8 text-secondary-600" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-bold text-slate-900 mb-1">Kumar Gautam</h3>
                                                <p className="text-sm text-secondary-600 mb-3">UHID : UID0000223</p>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                    <div className="flex items-center gap-2">
                                                        <Phone className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">Phone: +91 5000000002</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">Age: 30 Years</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Users className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">Gender: Male</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <MapPin className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">Address: example user address</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Family Members Section */}
                                    <div className="mb-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-lg font-bold text-slate-900">Family Members</h3>
                                            <button className="flex items-center gap-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
                                                <Plus className="h-4 w-4" />
                                                Add New
                                            </button>
                                        </div>

                                        <div className="bg-secondary-50 rounded-xl border border-secondary-100 overflow-hidden">
                                            <div className="grid grid-cols-3 gap-4 px-4 py-3 bg-secondary-100 border-b border-secondary-200">
                                                <span className="text-sm font-semibold text-slate-700">Name</span>
                                                <span className="text-sm font-semibold text-slate-700">Date of Birth</span>
                                                <span className="text-sm font-semibold text-slate-700 text-right">Gender/Action</span>
                                            </div>

                                            {[
                                                { name: 'Sameer K Gupta', dob: '19/03/2009', gender: 'Male' },
                                                { name: 'Kumar Gautam', dob: '17/08/1994', gender: 'Male' },
                                                { name: 'Kumar Gautam', dob: '17/08/1994', gender: 'Male' },
                                                { name: 'Kumar Gautam', dob: '17/08/1994', gender: 'Male' },
                                                { name: 'Kumar Gautam', dob: '17/08/1994', gender: 'Male' },
                                            ].map((member, index) => (
                                                <div key={index} className="grid grid-cols-3 gap-4 px-4 py-3 border-b border-secondary-100 last:border-0 hover:bg-white transition-colors">
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="radio"
                                                            name="familyMember"
                                                            className="w-4 h-4 text-secondary-600 border-slate-300 focus:ring-secondary-500"
                                                            defaultChecked={index === 0}
                                                        />
                                                        <span className="text-sm text-slate-700">{member.name}</span>
                                                    </div>
                                                    <span className="text-sm text-slate-600">{member.dob}</span>
                                                    <div className="flex items-center justify-end gap-2">
                                                        <span className="text-sm text-slate-600">{member.gender}</span>
                                                        <button className="p-1 hover:bg-slate-100 rounded transition-colors">
                                                            <Edit2 className="h-3 w-3 text-slate-400" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Remarks Section */}
                                    <div className="mb-6">
                                        <label className="text-sm font-semibold text-slate-700 mb-2 block">Remarks</label>
                                        <textarea
                                            className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent resize-none"
                                            rows="3"
                                            placeholder="Add any special remarks or notes for the doctor..."
                                        />
                                    </div>
                                </>
                            )}

                            {bookingStep === 2 && (
                                <>
                                    {/* Doctor Information Summary */}
                                    <div className="bg-slate-50 rounded-xl p-6 mb-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <Stethoscope className="h-8 w-8 text-secondary-600" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-bold text-slate-900 mb-1">DR. ROHIT KUMAR</h3>
                                                <p className="text-sm text-secondary-600 mb-3">Neurologist</p>
                                                <p className="text-sm text-slate-600 mb-1">MBBS</p>

                                                <div className="grid grid-cols-1 gap-2 mt-3">
                                                    <div className="flex items-center gap-2">
                                                        <Building className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">Clinic Name: XYZ Multispeciality Hospital</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">App Date: 22/08/2025</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Clock className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">12:00 PM</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Users className="h-4 w-4 text-slate-400" />
                                                        <span className="text-sm text-slate-700">Service: OPD</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Payment Summary */}
                                    <div className="bg-amber-50 rounded-xl p-6 mb-6 border border-amber-200">
                                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                            <CreditCard className="h-5 w-5 text-amber-600" />
                                            Payment Summary
                                        </h3>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-600">Consultation Fee</span>
                                                <span className="text-sm font-semibold text-slate-900">₹1,500</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-600">Booking Fee</span>
                                                <span className="text-sm font-semibold text-slate-900">₹100</span>
                                            </div>
                                            <div className="pt-2 border-t border-amber-200">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-base font-semibold text-slate-700">Total Amount</span>
                                                    <span className="text-lg font-bold text-slate-900">₹1,600</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Confirmation Message */}
                                    <div className="bg-green-50 rounded-xl p-4 border border-green-200 flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-semibold text-green-800 mb-1">Ready to Confirm</p>
                                            <p className="text-xs text-green-700">Your appointment details have been verified. Click confirm to proceed with the booking.</p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4">
                            <div className="flex items-center justify-between">
                                <button
                                    onClick={() => {
                                        if (bookingStep === 1) {
                                            setShowBookingModal(false);
                                        } else {
                                            setBookingStep(1);
                                        }
                                    }}
                                    className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors flex items-center gap-2"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                    {bookingStep === 1 ? 'CANCEL' : 'PREVIOUS'}
                                </button>

                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full transition-colors ${bookingStep === 1 ? 'bg-secondary-600' : 'bg-slate-300'}`}></div>
                                    <div className={`w-2 h-2 rounded-full transition-colors ${bookingStep === 2 ? 'bg-secondary-600' : 'bg-slate-300'}`}></div>
                                </div>

                                <button
                                    onClick={() => {
                                        if (bookingStep === 1) {
                                            setBookingStep(2);
                                        } else {
                                            // Handle booking confirmation
                                            alert('Appointment Confirmed Successfully!');
                                            setShowBookingModal(false);
                                            setBookingStep(1);
                                        }
                                    }}
                                    className="px-6 py-3 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-xl transition-colors flex items-center gap-2"
                                >
                                    {bookingStep === 1 ? 'NEXT' : 'CONFIRM'}
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DoctorProfile;