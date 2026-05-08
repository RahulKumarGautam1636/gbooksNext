'use client';
// import React, { useMemo, useState } from 'react';
// import {
//   Home,
//   ChevronRight,
//   User,
//   Users,
//   Phone,
//   MapPin,
//   Edit2,
//   Plus,
//   Camera,
//   Mail,
//   Calendar,
//   Shield,
//   ChevronDown,
//   X,
//   Check,
//   Trash2,
//   UserPlus,
//   Heart,
//   CreditCard,
//   Clock,
//   FileText,
//   Settings,
//   LogOut,
//   Bell,
//   Star,
//   Activity,
//   Building,
//   Globe
// } from 'lucide-react';

// const isSameDay = (d1, d2) => {
//   return (
//     d1.getFullYear() === d2.getFullYear() &&
//     d1.getMonth() === d2.getMonth() &&
//     d1.getDate() === d2.getDate()
//   );
// };

// const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

// const UserProfile = () => {
//   const [activeTab, setActiveTab] = useState('profile');
//   const [showAddMemberModal, setShowAddMemberModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [profileData, setProfileData] = useState({
//     name: 'Kumar Gautam',
//     age: 30,
//     gender: 'Male',
//     phone: '6000000012',
//     email: 'kumar.gautam@example.com',
//     address: 'example user address, West Bengal 743165',
//     uhid: 'UID0000223',
//     bloodGroup: 'O+',
//     emergencyContact: '+91 9876543210'
//   });

//   const [expandedMember, setExpandedMember] = useState(null);
//   const [familyMembers, setFamilyMembers] = useState([
//     {
//       id: 1,
//       name: 'Sameer K Gupta',
//       uhid: 'UID0000057',
//       relation: 'Brother',
//       age: 16,
//       gender: 'Male',
//       phone: '+91 9134534534',
//       dob: '19-03-2009',
//       address: 'Madhya Bangla hayatpur road Batangar Kolkata',
//       city: 'Kolkata',
//       country: 'INDIA'
//     },
//     {
//       id: 2,
//       name: 'Kumar Gautam',
//       uhid: 'UID0000223',
//       relation: 'Self',
//       age: 30,
//       gender: 'Male',
//       phone: '+91 6000000012',
//       dob: '17-08-1994',
//       address: 'example user address',
//       city: 'Kolkata',
//       country: 'INDIA'
//     },
//     {
//       id: 3,
//       name: 'Kumar Gautam',
//       uhid: 'UID0000223',
//       relation: 'Self',
//       age: 30,
//       gender: 'Male',
//       phone: '+91 6000000012',
//       dob: '17-08-1994',
//       address: 'example user address',
//       city: 'Kolkata',
//       country: 'INDIA'
//     },
//     {
//       id: 4,
//       name: 'Kumar Gautam',
//       uhid: 'UID0000223',
//       relation: 'Self',
//       age: 30,
//       gender: 'Male',
//       phone: '+91 6000000012',
//       dob: '17-08-1994',
//       address: 'example user address',
//       city: 'Kolkata',
//       country: 'INDIA'
//     },
//     {
//       id: 5,
//       name: 'Kumar Gautam',
//       uhid: 'UID0000223',
//       relation: 'Self',
//       age: 30,
//       gender: 'Male',
//       phone: '+91 6000000012',
//       dob: '17-08-1994',
//       address: 'example user address',
//       city: 'Kolkata',
//       country: 'INDIA'
//     }
//   ]);

//   const [newMember, setNewMember] = useState({
//     name: '',
//     relation: '',
//     age: '',
//     gender: 'Male',
//     phone: '',
//     dob: ''
//   });

//   // ---------------------- NEW: Appointments data & section tabs ----------------------
//   const [appointmentTab, setAppointmentTab] = useState('today'); // 'today' | 'upcoming' | 'previous'

//   // Sample data — replace with API data later
//   const [appointments] = useState([
//     {
//       id: 'APT-1028',
//       member: 'Kumar Gautam',
//       doctor: 'Dr. R. Sen',
//       department: 'Cardiology',
//       date: new Date(), // today
//       time: '04:30 PM',
//       location: 'MediCare, Salt Lake',
//       status: 'Confirmed'
//     },
//     {
//       id: 'APT-1027',
//       member: 'Sameer K Gupta',
//       doctor: 'Dr. P. Das',
//       department: 'Pediatrics',
//       date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 3), // upcoming
//       time: '11:00 AM',
//       location: 'City Clinic, Park Street',
//       status: 'Pending'
//     },
//     {
//       id: 'APT-1002',
//       member: 'Kumar Gautam',
//       doctor: 'Dr. A. Roy',
//       department: 'Orthopedics',
//       date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 5), // previous
//       time: '09:15 AM',
//       location: 'OrthoCare, Howrah',
//       status: 'Completed'
//     }
//   ]);

//   const today = useMemo(() => startOfDay(new Date()), []);

//   const todayList = useMemo(
//     () => appointments.filter(a => isSameDay(a.date, today)),
//     [appointments, today]
//   );
//   const upcomingList = useMemo(
//     () => appointments.filter(a => startOfDay(a.date) > today),
//     [appointments, today]
//   );
//   const previousList = useMemo(
//     () => appointments.filter(a => startOfDay(a.date) < today),
//     [appointments, today]
//   );

//   const sidebarItems = [
//     { id: 'profile', label: 'Profile', icon: User, active: true },
//     { id: 'appointments', label: 'My Appointments', icon: Calendar },
//     { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
//     { id: 'payments', label: 'Payment History', icon: CreditCard },
//     { id: 'health', label: 'Health Records', icon: Activity },
//     { id: 'settings', label: 'Settings', icon: Settings }
//   ];

//   const AppointmentCard = ({ a }) => (
//     <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col gap-3">
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-2">
//           <Calendar className="h-5 w-5 text-secondary-600" />
//           <p className="text-sm font-semibold text-slate-900">
//             {a.date.toLocaleDateString()} • {a.time}
//           </p>
//         </div>
//         <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
//           a.status === 'Confirmed' ? 'bg-secondary-100 text-secondary-700' :
//           a.status === 'Completed' ? 'bg-slate-100 text-slate-700' :
//           'bg-amber-100 text-amber-700'
//         }`}>
//           {a.status}
//         </span>
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//         <div className="text-sm">
//           <p className="text-slate-500">Doctor</p>
//           <p className="font-semibold text-slate-900">{a.doctor}</p>
//           <p className="text-xs text-slate-500">{a.department}</p>
//         </div>
//         <div className="text-sm">
//           <p className="text-slate-500">Patient</p>
//           <p className="font-semibold text-slate-900">{a.member}</p>
//           <p className="text-xs text-slate-500">UHID: {profileData.uhid}</p>
//         </div>
//         <div className="text-sm">
//           <p className="text-slate-500">Location</p>
//           <p className="font-semibold text-slate-900">{a.location}</p>
//         </div>
//       </div>
//       <div className="flex flex-wrap gap-3 pt-1">
//         <button className="px-3 py-2 text-sm rounded-lg bg-secondary-600 text-white hover:bg-secondary-700 transition">View Details</button>
//         <button className="px-3 py-2 text-sm rounded-lg bg-white border border-slate-200 hover:bg-slate-50">Reschedule</button>
//         <button className="px-3 py-2 text-sm rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50">Cancel</button>
//       </div>
//     </div>
//   );

//   const AppointmentSection = ({ list, emptyLabel }) => (
//     list.length ? (
//       <div className="grid grid-cols-1 gap-4">{list.map(a => <AppointmentCard key={a.id} a={a} />)}</div>
//     ) : (
//       <div className="text-center py-12">
//         <Calendar className="h-16 w-16 text-slate-300 mx-auto mb-4" />
//         <p className="text-slate-500">{emptyLabel}</p>
//         <button className="mt-4 px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
//           Book New Appointment
//         </button>
//       </div>
//     )
//   );

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* Header */}
//       <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16">
//             <div className="flex items-center space-x-2 text-sm">
//               <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
//                 <Home className="h-4 w-4 text-slate-600" />
//               </button>
//               <ChevronRight className="h-4 w-4 text-slate-400" />
//               <span className="text-slate-600">Home</span>
//               <ChevronRight className="h-4 w-4 text-slate-400" />
//               <span className="text-secondary-600 font-semibold">Profile</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors">
//                 <Bell className="h-5 w-5 text-slate-600" />
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </button>
//               <button className="flex items-center gap-2 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
//                 <LogOut className="h-4 w-4" />
//                 <span className="text-sm font-medium hidden sm:inline">Logout</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
//           {/* Left Sidebar */}
//           <div className="lg:col-span-1">
//             {/* Profile Card */}
//             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
//               <div className="text-center">
//                 <div className="relative inline-block mb-4">
//                   <div className="w-32 h-32 bg-secondary-600 rounded-full flex items-center justify-center mx-auto">
//                     <User className="h-16 w-16 text-white" />
//                   </div>
//                   <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-slate-50 transition-colors">
//                     <Camera className="h-4 w-4 text-slate-600" />
//                   </button>
//                 </div>
//                 <h2 className="text-xl font-bold text-slate-900 mb-1">{profileData.name}</h2>
//                 <p className="text-sm text-slate-600 mb-1">{profileData.gender}, {profileData.age} Years</p>
//                 <div className="flex items-center justify-center gap-1 text-secondary-600 mb-4">
//                   <Phone className="h-3 w-3" />
//                   <span className="text-sm font-medium">{profileData.phone}</span>
//                 </div>
//                 <div className="flex items-center justify-center gap-1 text-slate-500 text-xs">
//                   <MapPin className="h-3 w-3" />
//                   <span>{profileData.address}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Navigation Menu */}
//             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2">
//               {sidebarItems.map((item) => (
//                 <button
//                   key={item.id}
//                   onClick={() => setActiveTab(item.id)}
//                   className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
//                     activeTab === item.id
//                       ? 'bg-secondary-50 text-secondary-600'
//                       : 'hover:bg-slate-50 text-slate-600'
//                   }`}
//                 >
//                   <item.icon className="h-5 w-5" />
//                   <span className="text-sm font-medium">{item.label}</span>
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="lg:col-span-3">
//             {activeTab === 'profile' && (
//               <>
//                 {/* Profile Information */}
//                 <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
//                   <div className="flex items-center justify-between mb-6">
//                     <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
//                       <User className="h-6 w-6 text-secondary-600" />
//                       Personal Information
//                     </h3>
//                     <button 
//                       onClick={() => setShowEditModal(true)}
//                       className="flex items-center gap-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold"
//                     >
//                       <Edit2 className="h-4 w-4" />
//                       Edit Profile
//                     </button>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div className="space-y-4">
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">Full Name</label>
//                         <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.name}</p>
//                       </div>
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">UHID</label>
//                         <p className="text-sm font-semibold text-secondary-600 mt-1">{profileData.uhid}</p>
//                       </div>
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">Age</label>
//                         <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.age} Years</p>
//                       </div>
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">Gender</label>
//                         <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.gender}</p>
//                       </div>
//                     </div>
//                     <div className="space-y-4">
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">Phone Number</label>
//                         <p className="text-sm font-semibold text-slate-900 mt-1">+91 {profileData.phone}</p>
//                       </div>
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">Email</label>
//                         <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.email}</p>
//                       </div>
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">Blood Group</label>
//                         <p className="text-sm font-semibold text-red-600 mt-1">{profileData.bloodGroup}</p>
//                       </div>
//                       <div>
//                         <label className="text-xs text-slate-500 uppercase tracking-wider">Emergency Contact</label>
//                         <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.emergencyContact}</p>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mt-6 pt-6 border-t border-slate-200">
//                     <label className="text-xs text-slate-500 uppercase tracking-wider">Address</label>
//                     <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.address}</p>
//                   </div>
//                 </div>

//                 {/* Family Members Section */}
//                 <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
//                   <div className="flex items-center justify-between mb-6">
//                     <div>
//                       <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
//                         <Users className="h-6 w-6 text-secondary-600" />
//                         Family Members
//                       </h3>
//                       <p className="text-sm text-slate-500 mt-1">Manage your family members for easy appointment booking</p>
//                     </div>
//                     <button 
//                       onClick={() => setShowAddMemberModal(true)}
//                       className="flex items-center gap-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold"
//                     >
//                       <UserPlus className="h-4 w-4" />
//                       Add New Member
//                     </button>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                     {familyMembers.map((member) => (
//                       <div 
//                         key={member.id} 
//                         className={`bg-slate-50 rounded-xl border border-slate-200 overflow-hidden transition-all ${
//                           expandedMember === member.id ? 'md:col-span-2 lg:col-span-3' : ''
//                         }`}
//                       >
//                         {/* Card Header - Always Visible */}
//                         <div 
//                           className="p-4 hover:bg-slate-100 cursor-pointer transition-colors"
//                           onClick={() => setExpandedMember(expandedMember === member.id ? null : member.id)}
//                         >
//                           <div className="flex items-start justify-between">
//                             <div className="flex items-start gap-3">
//                               <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
//                                 <User className="h-6 w-6 text-secondary-600" />
//                               </div>
//                               <div className="flex-1">
//                                 <div className="flex items-center gap-2 flex-wrap">
//                                   <h4 className="font-semibold text-slate-900">{member.name}</h4>
//                                   {member.relation === 'Self' && (
//                                     <span className="px-2 py-0.5 bg-secondary-100 text-secondary-700 text-xs font-semibold rounded-full">
//                                       Primary
//                                     </span>
//                                   )}
//                                 </div>
//                                 <p className="text-xs text-secondary-600 mt-1">UHID: {member.uhid}</p>
//                                 <p className="text-xs text-slate-600">{member.relation}</p>
//                               </div>
//                             </div>
//                             <button className="p-1 hover:bg-white rounded-lg transition-colors">
//                               <ChevronRight className={`h-4 w-4 text-slate-400 transition-transform ${
//                                 expandedMember === member.id ? 'rotate-90' : ''
//                               }`} />
//                             </button>
//                           </div>
//                         </div>

//                         {/* Expandable Details */}
//                         {expandedMember === member.id && (
//                           <div className="px-4 pb-4 border-t border-slate-200 bg-white">
//                             <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                               {/* Gender */}
//                               <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
//                                 <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
//                                   <Users className="h-5 w-5 text-slate-600" />
//                                 </div>
//                                 <div>
//                                   <p className="text-xs text-slate-500">Gender</p>
//                                   <p className="text-sm font-semibold text-slate-900">{member.gender}</p>
//                                 </div>
//                               </div>

//                               {/* DOB */}
//                               <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
//                                 <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
//                                   <Calendar className="h-5 w-5 text-slate-600" />
//                                 </div>
//                                 <div>
//                                   <p className="text-xs text-slate-500">DOB</p>
//                                   <p className="text-sm font-semibold text-slate-900">{member.dob}</p>
//                                 </div>
//                               </div>

//                               {/* Mobile */}
//                               <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
//                                 <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
//                                   <Phone className="h-5 w-5 text-slate-600" />
//                                 </div>
//                                 <div>
//                                   <p className="text-xs text-slate-500">Mobile</p>
//                                   <p className="text-sm font-semibold text-slate-900">{member.phone}</p>
//                                 </div>
//                               </div>

//                               {/* Address */}
//                               <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg sm:col-span-2">
//                                 <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg mt-0.5">
//                                   <MapPin className="h-5 w-5 text-slate-600" />
//                                 </div>
//                                 <div className="flex-1">
//                                   <p className="text-xs text-slate-500">Address</p>
//                                   <p className="text-sm font-semibold text-slate-900">{member.address}</p>
//                                 </div>
//                               </div>

//                               {/* City & Country */}
//                               <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
//                                 <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
//                                   <Building className="h-5 w-5 text-slate-600" />
//                                 </div>
//                                 <div>
//                                   <p className="text-xs text-slate-500">City</p>
//                                   <p className="text-sm font-semibold text-slate-900">{member.city}, {member.country}</p>
//                                 </div>
//                               </div>
//                             </div>

//                             {/* Action Buttons */}
//                             <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-slate-100">
//                               <button className="flex-1 min-w-[200px] px-4 py-2.5 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold flex items-center justify-center gap-2">
//                                 <Calendar className="h-4 w-4" />
//                                 BOOK SERVICES
//                               </button>
//                               <button className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium text-slate-700">
//                                 <Edit2 className="h-4 w-4" />
//                                 Edit
//                               </button>
//                               <button className="px-4 py-2.5 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 text-sm font-medium text-red-600">
//                                 <Trash2 className="h-4 w-4" />
//                                 Delete
//                               </button>
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </>
//             )}

//             {/* ---------------------- UPDATED: My Appointments with 3 sections ---------------------- */}
//             {activeTab === 'appointments' && (
//               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
//                 <div className="flex items-center justify-between mb-6">
//                   <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
//                     <Calendar className="h-6 w-6 text-secondary-600" />
//                     My Appointments
//                   </h3>
//                   <button className="px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
//                     Book New Appointment
//                   </button>
//                 </div>

//                 {/* Section Tabs */}
//                 <div className="flex flex-wrap gap-2 mb-5">
//                   {[
//                     { id: 'today', label: 'Today' },
//                     { id: 'upcoming', label: 'Upcoming' },
//                     { id: 'previous', label: 'Previous' }
//                   ].map(t => (
//                     <button
//                       key={t.id}
//                       onClick={() => setAppointmentTab(t.id)}
//                       className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${
//                         appointmentTab === t.id
//                           ? 'bg-secondary-600 text-white border-secondary-600'
//                           : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
//                       }`}
//                     >
//                       {t.label}
//                     </button>
//                   ))}
//                 </div>

//                 {/* Counts */}
//                 <div className="flex flex-wrap gap-3 mb-6">
//                   <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">Today: <span className="font-semibold">{todayList.length}</span></div>
//                   <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">Upcoming: <span className="font-semibold">{upcomingList.length}</span></div>
//                   <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">Previous: <span className="font-semibold">{previousList.length}</span></div>
//                 </div>

//                 {/* Section Content */}
//                 {appointmentTab === 'today' && (
//                   <AppointmentSection list={todayList} emptyLabel="No appointments for today" />
//                 )}
//                 {appointmentTab === 'upcoming' && (
//                   <AppointmentSection list={upcomingList} emptyLabel="No upcoming appointments" />
//                 )}
//                 {appointmentTab === 'previous' && (
//                   <AppointmentSection list={previousList} emptyLabel="No previous appointments" />
//                 )}
//               </div>
//             )}

//             {activeTab === 'prescriptions' && (
//               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
//                 <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
//                   <FileText className="h-6 w-6 text-secondary-600" />
//                   Prescriptions
//                 </h3>
//                 <div className="text-center py-12">
//                   <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
//                   <p className="text-slate-500">No prescriptions available</p>
//                 </div>
//               </div>
//             )}

//             {activeTab === 'payments' && (
//               <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
//                 <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
//                   <CreditCard className="h-6 w-6 text-secondary-600" />
//                   Payment History
//                 </h3>
//                 <div className="text-center py-12">
//                   <CreditCard className="h-16 w-16 text-slate-300 mx-auto mb-4" />
//                   <p className="text-slate-500">No payment history</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Add Member Modal */}
//       {showAddMemberModal && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
//             <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
//               <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
//                 <UserPlus className="h-6 w-6 text-secondary-600" />
//                 Add Family Member
//               </h3>
//               <button
//                 onClick={() => setShowAddMemberModal(false)}
//                 className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
//               >
//                 <X className="h-5 w-5 text-slate-500" />
//               </button>
//             </div>

//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="text-sm font-semibold text-slate-700 mb-2 block">Full Name</label>
//                 <input
//                   type="text"
//                   className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                   placeholder="Enter full name"
//                   value={newMember.name}
//                   onChange={(e) => setNewMember({...newMember, name: e.target.value})}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Relation</label>
//                   <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
//                     <option>Father</option>
//                     <option>Mother</option>
//                     <option>Brother</option>
//                     <option>Sister</option>
//                     <option>Spouse</option>
//                     <option>Child</option>
//                     <option>Other</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Gender</label>
//                   <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
//                     <option>Male</option>
//                     <option>Female</option>
//                     <option>Other</option>
//                   </select>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Date of Birth</label>
//                   <input
//                     type="date"
//                     className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                   />
//                 </div>
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Blood Group</label>
//                   <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
//                     <option>O+</option>
//                     <option>O-</option>
//                     <option>A+</option>
//                     <option>A-</option>
//                     <option>B+</option>
//                     <option>B-</option>
//                     <option>AB+</option>
//                     <option>AB-</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="text-sm font-semibold text-slate-700 mb-2 block">Phone Number</label>
//                 <input
//                   type="tel"
//                   className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                   placeholder="+91 9876543210"
//                 />
//               </div>
//             </div>

//             <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3">
//               <button
//                 onClick={() => setShowAddMemberModal(false)}
//                 className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors"
//               >
//                 Cancel
//               </button>
//               <button className="px-6 py-2 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
//                 <Check className="h-4 w-4" />
//                 Add Member
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Profile Modal */}
//       {showEditModal && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
//             <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
//               <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
//                 <Edit2 className="h-6 w-6 text-secondary-600" />
//                 Edit Profile
//               </h3>
//               <button
//                 onClick={() => setShowEditModal(false)}
//                 className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
//               >
//                 <X className="h-5 w-5 text-slate-500" />
//               </button>
//             </div>

//             <div className="p-6 space-y-4">
//               <div>
//                 <label className="text-sm font-semibold text-slate-700 mb-2 block">Full Name</label>
//                 <input
//                   type="text"
//                   className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                   defaultValue={profileData.name}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Age</label>
//                   <input
//                     type="number"
//                     className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                     defaultValue={profileData.age}
//                   />
//                 </div>
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Gender</label>
//                   <select 
//                     className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                     defaultValue={profileData.gender}
//                   >
//                     <option>Male</option>
//                     <option>Female</option>
//                     <option>Other</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="text-sm font-semibold text-slate-700 mb-2 block">Phone Number</label>
//                 <input
//                   type="tel"
//                   className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                   defaultValue={profileData.phone}
//                 />
//               </div>

//               <div>
//                 <label className="text-sm font-semibold text-slate-700 mb-2 block">Email</label>
//                 <input
//                   type="email"
//                   className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                   defaultValue={profileData.email}
//                 />
//               </div>

//               <div>
//                 <label className="text-sm font-semibold text-slate-700 mb-2 block">Address</label>
//                 <textarea
//                   className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500 resize-none"
//                   rows="3"
//                   defaultValue={profileData.address}
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Blood Group</label>
//                   <select 
//                     className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                     defaultValue={profileData.bloodGroup}
//                   >
//                     <option>O+</option>
//                     <option>O-</option>
//                     <option>A+</option>
//                     <option>A-</option>
//                     <option>B+</option>
//                     <option>B-</option>
//                     <option>AB+</option>
//                     <option>AB-</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="text-sm font-semibold text-slate-700 mb-2 block">Emergency Contact</label>
//                   <input
//                     type="tel"
//                     className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
//                     defaultValue={profileData.emergencyContact}
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3">
//               <button
//                 onClick={() => setShowEditModal(false)}
//                 className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors"
//               >
//                 Cancel
//               </button>
//               <button className="px-6 py-2 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
//                 <Check className="h-4 w-4" />
//                 Save Changes
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserProfile;

import React, { useMemo, useState } from 'react';
import {
  Home,
  ChevronRight,
  User,
  Users,
  Phone,
  MapPin,
  Edit2,
  Plus,
  Camera,
  Mail,
  Calendar,
  Shield,
  ChevronDown,
  X,
  Check,
  Trash2,
  UserPlus,
  Heart,
  CreditCard,
  Clock,
  FileText,
  Settings,
  LogOut,
  Bell,
  Star,
  Activity,
  Building,
  Globe,
  TestTube,
  Pill
} from 'lucide-react';

const isSameDay = (d1, d2) => {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [profileData, setProfileData] = useState({
    name: 'Kumar Gautam',
    age: 30,
    gender: 'Male',
    phone: '6000000012',
    email: 'kumar.gautam@example.com',
    address: 'example user address, West Bengal 743165',
    uhid: 'UID0000223',
    bloodGroup: 'O+',
    emergencyContact: '+91 9876543210'
  });

  const [expandedMember, setExpandedMember] = useState(null);
  const [familyMembers, setFamilyMembers] = useState([
    {
      id: 1,
      name: 'Sameer K Gupta',
      uhid: 'UID0000057',
      relation: 'Brother',
      age: 16,
      gender: 'Male',
      phone: '+91 9134534534',
      dob: '19-03-2009',
      address: 'Madhya Bangla hayatpur road Batangar Kolkata',
      city: 'Kolkata',
      country: 'INDIA'
    },
    {
      id: 2,
      name: 'Kumar Gautam',
      uhid: 'UID0000223',
      relation: 'Self',
      age: 30,
      gender: 'Male',
      phone: '+91 6000000012',
      dob: '17-08-1994',
      address: 'example user address',
      city: 'Kolkata',
      country: 'INDIA'
    },
    {
      id: 3,
      name: 'Kumar Gautam',
      uhid: 'UID0000223',
      relation: 'Self',
      age: 30,
      gender: 'Male',
      phone: '+91 6000000012',
      dob: '17-08-1994',
      address: 'example user address',
      city: 'Kolkata',
      country: 'INDIA'
    },
    {
      id: 4,
      name: 'Kumar Gautam',
      uhid: 'UID0000223',
      relation: 'Self',
      age: 30,
      gender: 'Male',
      phone: '+91 6000000012',
      dob: '17-08-1994',
      address: 'example user address',
      city: 'Kolkata',
      country: 'INDIA'
    },
    {
      id: 5,
      name: 'Kumar Gautam',
      uhid: 'UID0000223',
      relation: 'Self',
      age: 30,
      gender: 'Male',
      phone: '+91 6000000012',
      dob: '17-08-1994',
      address: 'example user address',
      city: 'Kolkata',
      country: 'INDIA'
    }
  ]);

  const [newMember, setNewMember] = useState({
    name: '',
    relation: '',
    age: '',
    gender: 'Male',
    phone: '',
    dob: ''
  });

  // Appointments data & section tabs
  const [appointmentTab, setAppointmentTab] = useState('today');
  const [appointmentStatus, setAppointmentStatus] = useState('all');

  // Lab Tests data & section tabs
  const [labTestTab, setLabTestTab] = useState('today');
  const [labTestStatus, setLabTestStatus] = useState('all');

  // Pharmacy data & section tabs
  const [pharmacyTab, setPharmacyTab] = useState('today');
  const [pharmacyStatus, setPharmacyStatus] = useState('all');

  // Sample appointments data
  const [appointments] = useState([
    {
      id: 'APT-1028',
      member: 'Kumar Gautam',
      doctor: 'Dr. R. Sen',
      department: 'Cardiology',
      date: new Date(),
      time: '04:30 PM',
      location: 'MediCare, Salt Lake',
      status: 'Confirmed'
    },
    {
      id: 'APT-1027',
      member: 'Sameer K Gupta',
      doctor: 'Dr. P. Das',
      department: 'Pediatrics',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 3),
      time: '11:00 AM',
      location: 'City Clinic, Park Street',
      status: 'Pending'
    },
    {
      id: 'APT-1002',
      member: 'Kumar Gautam',
      doctor: 'Dr. A. Roy',
      department: 'Orthopedics',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 5),
      time: '09:15 AM',
      location: 'OrthoCare, Howrah',
      status: 'Completed'
    },
    {
      id: 'APT-1003',
      member: 'Kumar Gautam',
      doctor: 'Dr. S. Kumar',
      department: 'General Medicine',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 2),
      time: '02:00 PM',
      location: 'City Hospital, Kolkata',
      status: 'Cancelled'
    }
  ]);

  // Sample lab tests data
  const [labTests] = useState([
    {
      id: 'LAB-2028',
      member: 'Kumar Gautam',
      testName: 'Complete Blood Count',
      labName: 'PathLab Diagnostics',
      date: new Date(),
      time: '09:00 AM',
      location: 'PathLab, Salt Lake',
      status: 'Confirmed'
    },
    {
      id: 'LAB-2027',
      member: 'Sameer K Gupta',
      testName: 'Lipid Profile',
      labName: 'SRL Diagnostics',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 2),
      time: '08:30 AM',
      location: 'SRL Lab, Park Street',
      status: 'Pending'
    },
    {
      id: 'LAB-2002',
      member: 'Kumar Gautam',
      testName: 'Thyroid Function Test',
      labName: 'Metropolis Healthcare',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 3),
      time: '10:15 AM',
      location: 'Metropolis Lab, Howrah',
      status: 'Completed'
    }
  ]);

  // Sample pharmacy data
  const [pharmacyOrders] = useState([
    {
      id: 'PH-3028',
      member: 'Kumar Gautam',
      prescriptionId: 'RX-1001',
      pharmacyName: 'Apollo Pharmacy',
      date: new Date(),
      time: '03:00 PM',
      location: 'Apollo, Salt Lake',
      status: 'Confirmed',
      totalAmount: '₹450'
    },
    {
      id: 'PH-3027',
      member: 'Sameer K Gupta',
      prescriptionId: 'RX-1002',
      pharmacyName: 'MedPlus',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 1),
      time: '11:30 AM',
      location: 'MedPlus, Park Street',
      status: 'Pending',
      totalAmount: '₹320'
    },
    {
      id: 'PH-3002',
      member: 'Kumar Gautam',
      prescriptionId: 'RX-1003',
      pharmacyName: '1mg Pharmacy',
      date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 1),
      time: '05:45 PM',
      location: '1mg Online',
      status: 'Completed',
      totalAmount: '₹275'
    }
  ]);

  const today = useMemo(() => startOfDay(new Date()), []);

  // Appointment filters
  const getFilteredAppointments = (list, status) => {
    if (status === 'all') return list;
    return list.filter(item => item.status.toLowerCase() === status.toLowerCase());
  };

  const todayAppointments = useMemo(() => appointments.filter(a => isSameDay(a.date, today)), [appointments, today]);
  const upcomingAppointments = useMemo(() => appointments.filter(a => startOfDay(a.date) > today), [appointments, today]);
  const previousAppointments = useMemo(() => appointments.filter(a => startOfDay(a.date) < today), [appointments, today]);

  // Lab test filters
  const todayLabTests = useMemo(() => labTests.filter(a => isSameDay(a.date, today)), [labTests, today]);
  const upcomingLabTests = useMemo(() => labTests.filter(a => startOfDay(a.date) > today), [labTests, today]);
  const previousLabTests = useMemo(() => labTests.filter(a => startOfDay(a.date) < today), [labTests, today]);

  // Pharmacy filters
  const todayPharmacy = useMemo(() => pharmacyOrders.filter(a => isSameDay(a.date, today)), [pharmacyOrders, today]);
  const upcomingPharmacy = useMemo(() => pharmacyOrders.filter(a => startOfDay(a.date) > today), [pharmacyOrders, today]);
  const previousPharmacy = useMemo(() => pharmacyOrders.filter(a => startOfDay(a.date) < today), [pharmacyOrders, today]);

  const sidebarItems = [
    { id: 'profile', label: 'Profile', icon: User, active: true },
    { id: 'appointments', label: 'My Appointments', icon: Calendar },
    { id: 'labtests', label: 'Lab Tests', icon: TestTube },
    { id: 'pharmacy', label: 'Pharmacy', icon: Pill },
    { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
    { id: 'payments', label: 'Payment History', icon: CreditCard },
    { id: 'health', label: 'Health Records', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-secondary-100 text-secondary-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-amber-100 text-amber-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const StatusFilter = ({ currentStatus, onStatusChange, counts }) => (
    <div className="flex flex-wrap gap-2 mb-4">
      {[
        { id: 'all', label: 'All', count: counts.all },
        { id: 'pending', label: 'Pending', count: counts.pending },
        { id: 'confirmed', label: 'Confirmed', count: counts.confirmed },
        { id: 'completed', label: 'Completed', count: counts.completed },
        { id: 'cancelled', label: 'Cancelled', count: counts.cancelled }
      ].map(status => (
        <button
          key={status.id}
          onClick={() => onStatusChange(status.id)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${currentStatus === status.id
            ? 'bg-secondary-600 text-white border-secondary-600'
            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
        >
          {status.label} ({status.count})
        </button>
      ))}
    </div>
  );

  const AppointmentCard = ({ a }) => (
    <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-secondary-600" />
          <p className="text-sm font-semibold text-slate-900">
            {a.date.toLocaleDateString()} • {a.time}
          </p>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getStatusColor(a.status)}`}>
          {a.status}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="text-sm">
          <p className="text-slate-500">Doctor</p>
          <p className="font-semibold text-slate-900">{a.doctor}</p>
          <p className="text-xs text-slate-500">{a.department}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Patient</p>
          <p className="font-semibold text-slate-900">{a.member}</p>
          <p className="text-xs text-slate-500">UHID: {profileData.uhid}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Location</p>
          <p className="font-semibold text-slate-900">{a.location}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 pt-1">
        <button className="px-3 py-2 text-sm rounded-lg bg-secondary-600 text-white hover:bg-secondary-700 transition">View Details</button>
        {a.status.toLowerCase() !== 'completed' && a.status.toLowerCase() !== 'cancelled' && (
          <>
            <button className="px-3 py-2 text-sm rounded-lg bg-white border border-slate-200 hover:bg-slate-50">Reschedule</button>
            <button className="px-3 py-2 text-sm rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50">Cancel</button>
          </>
        )}
      </div>
    </div>
  );

  const LabTestCard = ({ test }) => (
    <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TestTube className="h-5 w-5 text-primary-600" />
          <p className="text-sm font-semibold text-slate-900">
            {test.date.toLocaleDateString()} • {test.time}
          </p>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getStatusColor(test.status)}`}>
          {test.status}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="text-sm">
          <p className="text-slate-500">Test Name</p>
          <p className="font-semibold text-slate-900">{test.testName}</p>
          <p className="text-xs text-slate-500">{test.labName}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Patient</p>
          <p className="font-semibold text-slate-900">{test.member}</p>
          <p className="text-xs text-slate-500">UHID: {profileData.uhid}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Location</p>
          <p className="font-semibold text-slate-900">{test.location}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 pt-1">
        <button className="px-3 py-2 text-sm rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition">View Details</button>
        {test.status.toLowerCase() === 'completed' && (
          <button className="px-3 py-2 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition">Download Report</button>
        )}
        {test.status.toLowerCase() !== 'completed' && test.status.toLowerCase() !== 'cancelled' && (
          <button className="px-3 py-2 text-sm rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50">Cancel</button>
        )}
      </div>
    </div>
  );

  const PharmacyCard = ({ order }) => (
    <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Pill className="h-5 w-5 text-purple-600" />
          <p className="text-sm font-semibold text-slate-900">
            {order.date.toLocaleDateString()} • {order.time}
          </p>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getStatusColor(order.status)}`}>
          {order.status}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="text-sm">
          <p className="text-slate-500">Prescription ID</p>
          <p className="font-semibold text-slate-900">{order.prescriptionId}</p>
          <p className="text-xs text-slate-500">{order.pharmacyName}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Patient</p>
          <p className="font-semibold text-slate-900">{order.member}</p>
          <p className="text-xs text-slate-500">Amount: {order.totalAmount}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Location</p>
          <p className="font-semibold text-slate-900">{order.location}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 pt-1">
        <button className="px-3 py-2 text-sm rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition">View Details</button>
        {order.status.toLowerCase() === 'completed' && (
          <button className="px-3 py-2 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition">Download Invoice</button>
        )}
        {order.status.toLowerCase() !== 'completed' && order.status.toLowerCase() !== 'cancelled' && (
          <button className="px-3 py-2 text-sm rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50">Cancel Order</button>
        )}
      </div>
    </div>
  );

  const GenericSection = ({ list, emptyLabel, CardComponent, buttonText, status, onStatusChange, counts }) => {
    const filteredList = getFilteredAppointments(list, status);

    return (
      <>
        <StatusFilter currentStatus={status} onStatusChange={onStatusChange} counts={counts} />
        {filteredList.length ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredList.map(item => <CardComponent key={item.id} {...{ [CardComponent === AppointmentCard ? 'a' : CardComponent === LabTestCard ? 'test' : 'order']: item }} />)}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">{emptyLabel}</p>
            <button className="mt-4 px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
              {buttonText}
            </button>
          </div>
        )}
      </>
    );
  };

  const getStatusCounts = (list) => {
    const counts = {
      all: list.length,
      pending: list.filter(item => item.status.toLowerCase() === 'pending').length,
      confirmed: list.filter(item => item.status.toLowerCase() === 'confirmed').length,
      completed: list.filter(item => item.status.toLowerCase() === 'completed').length,
      cancelled: list.filter(item => item.status.toLowerCase() === 'cancelled').length
    };
    return counts;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2 text-sm">
              <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                <Home className="h-4 w-4 text-slate-600" />
              </button>
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <span className="text-slate-600">Home</span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
              <span className="text-secondary-600 font-semibold">Profile</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <Bell className="h-5 w-5 text-slate-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                <LogOut className="h-4 w-4" />
                <span className="text-sm font-medium hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-32 h-32 bg-secondary-600 rounded-full flex items-center justify-center mx-auto">
                    <User className="h-16 w-16 text-white" />
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-slate-50 transition-colors">
                    <Camera className="h-4 w-4 text-slate-600" />
                  </button>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">{profileData.name}</h2>
                <p className="text-sm text-slate-600 mb-1">{profileData.gender}, {profileData.age} Years</p>
                <div className="flex items-center justify-center gap-1 text-secondary-600 mb-4">
                  <Phone className="h-3 w-3" />
                  <span className="text-sm font-medium">{profileData.phone}</span>
                </div>
                <div className="flex items-center justify-center gap-1 text-slate-500 text-xs">
                  <MapPin className="h-3 w-3" />
                  <span>{profileData.address}</span>
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id
                    ? 'bg-secondary-50 text-secondary-600'
                    : 'hover:bg-slate-50 text-slate-600'
                    }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <>
                {/* Profile Information */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <User className="h-6 w-6 text-secondary-600" />
                      Personal Information
                    </h3>
                    <button
                      onClick={() => setShowEditModal(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit Profile
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-slate-500 uppercase tracking-wider">Emergency Contact</label>
                        <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.emergencyContact}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-200">
                    <label className="text-xs text-slate-500 uppercase tracking-wider">Address</label>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{profileData.address}</p>
                  </div>
                </div>

                {/* Family Members Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Users className="h-6 w-6 text-secondary-600" />
                        Family Members
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">Manage your family members for easy appointment booking</p>
                    </div>
                    <button
                      onClick={() => setShowAddMemberModal(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold"
                    >
                      <UserPlus className="h-4 w-4" />
                      Add New Member
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {familyMembers.map((member) => (
                      <div
                        key={member.id}
                        className={`bg-slate-50 rounded-xl border border-slate-200 overflow-hidden transition-all ${expandedMember === member.id ? 'md:col-span-2 lg:col-span-3' : ''
                          }`}
                      >
                        {/* Card Header - Always Visible */}
                        <div
                          className="p-4 hover:bg-slate-100 cursor-pointer transition-colors"
                          onClick={() => setExpandedMember(expandedMember === member.id ? null : member.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <User className="h-6 w-6 text-secondary-600" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-semibold text-slate-900">{member.name}</h4>
                                  {member.relation === 'Self' && (
                                    <span className="px-2 py-0.5 bg-secondary-100 text-secondary-700 text-xs font-semibold rounded-full">
                                      Primary
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-secondary-600 mt-1">UHID: {member.uhid}</p>
                                <p className="text-xs text-slate-600">{member.relation}</p>
                              </div>
                            </div>
                            <button className="p-1 hover:bg-white rounded-lg transition-colors">
                              <ChevronRight className={`h-4 w-4 text-slate-400 transition-transform ${expandedMember === member.id ? 'rotate-90' : ''
                                }`} />
                            </button>
                          </div>
                        </div>

                        {/* Expandable Details */}
                        {expandedMember === member.id && (
                          <div className="px-4 pb-4 border-t border-slate-200 bg-white">
                            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                              {/* Gender */}
                              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
                                  <Users className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500">Gender</p>
                                  <p className="text-sm font-semibold text-slate-900">{member.gender}</p>
                                </div>
                              </div>

                              {/* DOB */}
                              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
                                  <Calendar className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500">DOB</p>
                                  <p className="text-sm font-semibold text-slate-900">{member.dob}</p>
                                </div>
                              </div>

                              {/* Mobile */}
                              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
                                  <Phone className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500">Mobile</p>
                                  <p className="text-sm font-semibold text-slate-900">{member.phone}</p>
                                </div>
                              </div>

                              {/* Address */}
                              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg sm:col-span-2">
                                <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg mt-0.5">
                                  <MapPin className="h-5 w-5 text-slate-600" />
                                </div>
                                <div className="flex-1">
                                  <p className="text-xs text-slate-500">Address</p>
                                  <p className="text-sm font-semibold text-slate-900">{member.address}</p>
                                </div>
                              </div>

                              {/* City & Country */}
                              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                <div className="flex items-center justify-center w-10 h-10 bg-slate-100 rounded-lg">
                                  <Building className="h-5 w-5 text-slate-600" />
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500">City</p>
                                  <p className="text-sm font-semibold text-slate-900">{member.city}, {member.country}</p>
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-slate-100">
                              <button className="flex-1 min-w-[200px] px-4 py-2.5 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold flex items-center justify-center gap-2">
                                <Calendar className="h-4 w-4" />
                                BOOK SERVICES
                              </button>
                              <button className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2 text-sm font-medium text-slate-700">
                                <Edit2 className="h-4 w-4" />
                                Edit
                              </button>
                              <button className="px-4 py-2.5 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 text-sm font-medium text-red-600">
                                <Trash2 className="h-4 w-4" />
                                Delete
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* My Appointments Section */}
            {activeTab === 'appointments' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-secondary-600" />
                    My Appointments
                  </h3>
                  <button className="px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
                    Book New Appointment
                  </button>
                </div>

                {/* Section Tabs */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {[
                    { id: 'today', label: 'Today' },
                    { id: 'upcoming', label: 'Upcoming' },
                    { id: 'previous', label: 'Previous' }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setAppointmentTab(t.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${appointmentTab === t.id
                        ? 'bg-secondary-600 text-white border-secondary-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Section Content */}
                {appointmentTab === 'today' && (
                  <GenericSection
                    list={todayAppointments}
                    emptyLabel="No appointments for today"
                    CardComponent={AppointmentCard}
                    buttonText="Book New Appointment"
                    status={appointmentStatus}
                    onStatusChange={setAppointmentStatus}
                    counts={getStatusCounts(todayAppointments)}
                  />
                )}
                {appointmentTab === 'upcoming' && (
                  <GenericSection
                    list={upcomingAppointments}
                    emptyLabel="No upcoming appointments"
                    CardComponent={AppointmentCard}
                    buttonText="Book New Appointment"
                    status={appointmentStatus}
                    onStatusChange={setAppointmentStatus}
                    counts={getStatusCounts(upcomingAppointments)}
                  />
                )}
                {appointmentTab === 'previous' && (
                  <GenericSection
                    list={previousAppointments}
                    emptyLabel="No previous appointments"
                    CardComponent={AppointmentCard}
                    buttonText="Book New Appointment"
                    status={appointmentStatus}
                    onStatusChange={setAppointmentStatus}
                    counts={getStatusCounts(previousAppointments)}
                  />
                )}
              </div>
            )}

            {/* Lab Tests Section */}
            {activeTab === 'labtests' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <TestTube className="h-6 w-6 text-primary-600" />
                    Lab Tests
                  </h3>
                  <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-semibold">
                    Book New Test
                  </button>
                </div>

                {/* Section Tabs */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {[
                    { id: 'today', label: 'Today' },
                    { id: 'upcoming', label: 'Upcoming' },
                    { id: 'previous', label: 'Previous' }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setLabTestTab(t.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${labTestTab === t.id
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Section Content */}
                {labTestTab === 'today' && (
                  <GenericSection
                    list={todayLabTests}
                    emptyLabel="No lab tests for today"
                    CardComponent={LabTestCard}
                    buttonText="Book New Test"
                    status={labTestStatus}
                    onStatusChange={setLabTestStatus}
                    counts={getStatusCounts(todayLabTests)}
                  />
                )}
                {labTestTab === 'upcoming' && (
                  <GenericSection
                    list={upcomingLabTests}
                    emptyLabel="No upcoming lab tests"
                    CardComponent={LabTestCard}
                    buttonText="Book New Test"
                    status={labTestStatus}
                    onStatusChange={setLabTestStatus}
                    counts={getStatusCounts(upcomingLabTests)}
                  />
                )}
                {labTestTab === 'previous' && (
                  <GenericSection
                    list={previousLabTests}
                    emptyLabel="No previous lab tests"
                    CardComponent={LabTestCard}
                    buttonText="Book New Test"
                    status={labTestStatus}
                    onStatusChange={setLabTestStatus}
                    counts={getStatusCounts(previousLabTests)}
                  />
                )}
              </div>
            )}

            {/* Pharmacy Section */}
            {activeTab === 'pharmacy' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Pill className="h-6 w-6 text-purple-600" />
                    Pharmacy Orders
                  </h3>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-semibold">
                    Order Medicines
                  </button>
                </div>

                {/* Section Tabs */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {[
                    { id: 'today', label: 'Today' },
                    { id: 'upcoming', label: 'Upcoming' },
                    { id: 'previous', label: 'Previous' }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setPharmacyTab(t.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all ${pharmacyTab === t.id
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Section Content */}
                {pharmacyTab === 'today' && (
                  <GenericSection
                    list={todayPharmacy}
                    emptyLabel="No pharmacy orders for today"
                    CardComponent={PharmacyCard}
                    buttonText="Order Medicines"
                    status={pharmacyStatus}
                    onStatusChange={setPharmacyStatus}
                    counts={getStatusCounts(todayPharmacy)}
                  />
                )}
                {pharmacyTab === 'upcoming' && (
                  <GenericSection
                    list={upcomingPharmacy}
                    emptyLabel="No upcoming pharmacy orders"
                    CardComponent={PharmacyCard}
                    buttonText="Order Medicines"
                    status={pharmacyStatus}
                    onStatusChange={setPharmacyStatus}
                    counts={getStatusCounts(upcomingPharmacy)}
                  />
                )}
                {pharmacyTab === 'previous' && (
                  <GenericSection
                    list={previousPharmacy}
                    emptyLabel="No previous pharmacy orders"
                    CardComponent={PharmacyCard}
                    buttonText="Order Medicines"
                    status={pharmacyStatus}
                    onStatusChange={setPharmacyStatus}
                    counts={getStatusCounts(previousPharmacy)}
                  />
                )}
              </div>
            )}

            {activeTab === 'prescriptions' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-secondary-600" />
                  Prescriptions
                </h3>
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No prescriptions available</p>
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-secondary-600" />
                  Payment History
                </h3>
                <div className="text-center py-12">
                  <CreditCard className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No payment history</p>
                </div>
              </div>
            )}

            {activeTab === 'health' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Activity className="h-6 w-6 text-secondary-600" />
                  Health Records
                </h3>
                <div className="text-center py-12">
                  <Activity className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No health records available</p>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Settings className="h-6 w-6 text-secondary-600" />
                  Settings
                </h3>
                <div className="text-center py-12">
                  <Settings className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Settings panel coming soon</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <UserPlus className="h-6 w-6 text-secondary-600" />
                Add Family Member
              </h3>
              <button
                onClick={() => setShowAddMemberModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                  placeholder="Enter full name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Relation</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
                    <option>Father</option>
                    <option>Mother</option>
                    <option>Brother</option>
                    <option>Sister</option>
                    <option>Spouse</option>
                    <option>Child</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Gender</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Date of Birth</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Blood Group</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Phone Number</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowAddMemberModal(false)}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="px-6 py-2 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
                <Check className="h-4 w-4" />
                Add Member
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Edit2 className="h-6 w-6 text-secondary-600" />
                Edit Profile
              </h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                  defaultValue={profileData.name}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Age</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                    defaultValue={profileData.age}
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Gender</label>
                  <select
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                    defaultValue={profileData.gender}
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Phone Number</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                  defaultValue={profileData.phone}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                  defaultValue={profileData.email}
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Address</label>
                <textarea
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500 resize-none"
                  rows="3"
                  defaultValue={profileData.address}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Blood Group</label>
                  <select
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                    defaultValue={profileData.bloodGroup}
                  >
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>Full Name</select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Emergency Contact</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500"
                    defaultValue={profileData.emergencyContact}
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button className="px-6 py-2 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
                <Check className="h-4 w-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;