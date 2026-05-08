'use client';
// // pages/services/homecare.js
// "use client"
// import Layout from '../../../components/Layout';
// import Link from 'next/link';
// import { useState } from 'react';
// import { Home, Clock, Users, UserCheck, Shield, DollarSign } from 'lucide-react';
// import { COMPANY_ID } from '../../../constants/constants';

// export default function Homecare() {
//   const [selectedService, setSelectedService] = useState('all');
//   const [openFAQ, setOpenFAQ] = useState({});

//   const toggleFAQ = (index) => {
//     setOpenFAQ(prev => ({
//       ...prev,
//       [index]: !prev[index]
//     }));
//   };

//   const services = [
//     {
//       id: 1,
//       title: "Doctor Home Visits",
//       category: "medical",
//       description: "Experienced doctors visit your home for consultations, check-ups, and basic treatments",
//       features: [
//         "General health check-ups",
//         "Prescription management",
//         "Basic diagnostic tests",
//         "Follow-up consultations"
//       ],
//       price: "Starting from ₹799",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//         </svg>
//       )
//     },
//     {
//       id: 2,
//       title: "Nursing Care at Home",
//       category: "nursing",
//       description: "Professional nursing services for patients requiring continuous medical attention",
//       features: [
//         "24/7 nursing support",
//         "Medication administration",
//         "Wound care and dressing",
//         "Vital signs monitoring"
//       ],
//       price: "Starting from ₹1,499/day",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
//         </svg>
//       )
//     },
//     {
//       id: 3,
//       title: "Physiotherapy Services",
//       category: "therapy",
//       description: "Expert physiotherapists help restore mobility and manage pain in your home",
//       features: [
//         "Post-surgery rehabilitation",
//         "Chronic pain management",
//         "Mobility exercises",
//         "Personalized treatment plans"
//       ],
//       price: "Starting from ₹999/session",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//         </svg>
//       )
//     },
//     {
//       id: 4,
//       title: "Post-Surgery Care",
//       category: "medical",
//       description: "Comprehensive care for patients recovering from surgical procedures",
//       features: [
//         "Surgical wound care",
//         "Pain management",
//         "Recovery monitoring",
//         "Rehabilitation support"
//       ],
//       price: "Starting from ₹1,999/day",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
//         </svg>
//       )
//     },
//     {
//       id: 5,
//       title: "Elderly Care Services",
//       category: "eldercare",
//       description: "Specialized care for senior citizens ensuring comfort and well-being",
//       features: [
//         "Daily assistance",
//         "Medication reminders",
//         "Companionship",
//         "Health monitoring"
//       ],
//       price: "Starting from ₹1,299/day",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
//         </svg>
//       )
//     },
//     {
//       id: 6,
//       title: "IV Therapy at Home",
//       category: "medical",
//       description: "Safe and sterile IV therapy administered by qualified healthcare professionals",
//       features: [
//         "IV fluids administration",
//         "Antibiotic therapy",
//         "Nutritional support",
//         "Hydration therapy"
//       ],
//       price: "Starting from ₹1,199/session",
//       icon: (
//         <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
//         </svg>
//       )
//     }
//   ];

//   const categories = [
//     { id: 'all', name: 'All Services' },
//     { id: 'medical', name: 'Medical Care' },
//     { id: 'nursing', name: 'Nursing' },
//     { id: 'therapy', name: 'Therapy' },
//     { id: 'eldercare', name: 'Elder Care' }
//   ];

//   const filteredServices = selectedService === 'all'
//     ? services
//     : services.filter(service => service.category === selectedService);

//   const benefits = [
//     {
//       title: "Comfort of Home",
//       description: "Receive quality healthcare in familiar surroundings",
//       icon: <Home className="w-12 h-12 text-white" />
//     },
//     {
//       title: "Save Time",
//       description: "No waiting rooms or travel time to hospitals",
//       icon: <Clock className="w-12 h-12 text-white" />
//     },
//     {
//       title: "Personalized Care",
//       description: "One-on-one attention from healthcare professionals",
//       icon: <UserCheck className="w-12 h-12 text-white" />
//     },
//     {
//       title: "Family Involvement",
//       description: "Family members can be present during care",
//       icon: <Users className="w-12 h-12 text-white" />
//     },
//     {
//       title: "Reduced Risk",
//       description: "Lower exposure to hospital-acquired infections",
//       icon: <Shield className="w-12 h-12 text-white" />
//     },
//     {
//       title: "Cost Effective",
//       description: "More affordable than extended hospital stays",
//       icon: <DollarSign className="w-12 h-12 text-white" />
//     }
//   ];

//   const process = [
//     {
//       step: 1,
//       title: "Book Service",
//       description: "Choose your required service and book online or call us"
//     },
//     {
//       step: 2,
//       title: "Consultation",
//       description: "Our team contacts you to understand your specific needs"
//     },
//     {
//       step: 3,
//       title: "Professional Assigned",
//       description: "We match you with the right healthcare professional"
//     },
//     {
//       step: 4,
//       title: "Home Visit",
//       description: "Healthcare professional visits your home at scheduled time"
//     }
//   ];

//   return (
//     <Layout>
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-br from-primary-50 via-white to-cyan-50 py-20">
//         <div className="container mx-auto px-4">
//           <div className="grid lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <div className="inline-flex items-center bg-primary-100 text-primary-800 text-sm font-medium px-4 py-2 rounded-full mb-6">
//                 <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
//                 </svg>
//                 Healthcare at Your Doorstep
//               </div>
//               <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
//                 Professional <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Homecare</span> Services
//               </h1>
//               <p className="text-xl text-gray-600 mb-8">
//                 Experience hospital-quality healthcare in the comfort of your home. Our qualified professionals bring medical expertise right to your doorstep.
//               </p>
//               <div className="flex flex-col sm:flex-row gap-4">
//                 <Link href="/consult" className="bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all text-center font-semibold text-lg">
//                   Book Home Visit
//                 </Link>
//                 <a href="tel:+15551234567" className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl hover:bg-primary-50 transition-all text-center font-semibold text-lg flex items-center justify-center">
//                   <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
//                   </svg>
//                   Call Now
//                 </a>
//               </div>
//             </div>
//             <div className="relative">
//               <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-3xl transform rotate-3 opacity-20 blur-2xl"></div>
//               <img
//                 src="https://t3.ftcdn.net/jpg/15/17/79/28/240_F_1517792807_ooeRaYx57N9cfyHNWeGpXFVvIT0kT91x.jpg"
//                 alt="Homecare Services"
//                 className="relative rounded-3xl shadow-2xl w-full"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Service Categories Filter */}
//       <section className="py-8 bg-white border-b z-40">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-wrap justify-center gap-4">
//             {categories.map(category => (
//               <button
//                 key={category.id}
//                 onClick={() => setSelectedService(category.id)}
//                 className={`px-6 py-3 rounded-full font-medium transition-all ${selectedService === category.id
//                     ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white shadow-lg'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                   }`}
//               >
//                 {category.name}
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Services Grid */}
//       <section className="py-20 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Our Homecare Services
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Professional healthcare services delivered to your home by qualified professionals
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {filteredServices.map(service => (
//               <div key={service.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 group">
//                 <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-cyan-500 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
//                   {service.icon}
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
//                 <p className="text-gray-600 mb-6">{service.description}</p>
//                 <ul className="space-y-2 mb-6">
//                   {service.features.map((feature, idx) => (
//                     <li key={idx} className="flex items-start">
//                       <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                       </svg>
//                       <span className="text-gray-700 text-sm">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//                 <div className="flex items-center justify-between">
//                   <span className="text-lg font-semibold text-primary-600">{service.price}</span>
//                   {/* <Link
//                     href="/consult"
//                     className="text-primary-600 hover:text-primary-700 font-medium flex items-center group"
//                   >
//                     Book Now
//                     <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                     </svg>
//                   </Link> */}
//                   <a target='_blank' href={`https://gbooksindia.in?CID=${COMPANY_ID}`} className="text-primary-600 hover:text-primary-700 font-medium flex items-center group">
//                     Book Appointment
//                     <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                     </svg>
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Benefits Section */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Why Choose Homecare?
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Experience the advantages of receiving healthcare at home
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {benefits.map((benefit, index) => (
//               <div key={index} className="text-center group">
//                 <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform bg-gradient-to-r from-primary-600 to-cyan-500">
//                   {benefit.icon}
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
//                 <p className="text-gray-600">{benefit.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Process Section */}
//       <section className="py-20 bg-gradient-to-br from-primary-50 to-cyan-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               How It Works
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Getting homecare services is simple and hassle-free
//             </p>
//           </div>

//           <div className="grid md:grid-cols-4 gap-8 relative">
//             {process.map((item, index) => (
//               <div key={index} className="relative">
//                 <div className="text-center relative z-10">
//                   <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-cyan-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
//                     {item.step}
//                   </div>
//                   <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
//                   <p className="text-gray-600 text-sm">{item.description}</p>
//                 </div>
//                 {index < process.length - 1 && (
//                   <div className="hidden md:block absolute top-8 left-[58%] w-[94%] h-0.5">
//                     <div className="w-full h-full bg-gradient-to-r from-cyan-500 to-primary-600"></div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="max-w-3xl mx-auto">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center">
//               Frequently Asked Questions
//             </h2>

//             <div className="space-y-4">
//               {[
//                 {
//                   question: "What areas do you serve?",
//                   answer: "We currently provide homecare services within a 50km radius of our main facility. Contact us to check if we serve your area."
//                 },
//                 {
//                   question: "Are your healthcare professionals qualified?",
//                   answer: "Yes, all our healthcare professionals are licensed, certified, and undergo thorough background checks. They have extensive experience in their respective fields."
//                 },
//                 {
//                   question: "How do I book a homecare service?",
//                   answer: "You can book our services online through our website, call our helpline, or visit our facility. We'll assess your needs and schedule a visit at your convenience."
//                 },
//                 {
//                   question: "Do you provide emergency services?",
//                   answer: "While we offer urgent care services, for life-threatening emergencies, please call emergency services immediately. We can provide follow-up care after emergency treatment."
//                 }
//               ].map((faq, index) => (
//                 <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
//                   <button
//                     onClick={() => toggleFAQ(index)}
//                     className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
//                   >
//                     <h3 className="text-lg font-semibold text-gray-900 pr-4">
//                       {faq.question}
//                     </h3>
//                     <svg
//                       className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${openFAQ[index] ? 'transform rotate-180' : ''
//                         }`}
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                     </svg>
//                   </button>
//                   {openFAQ[index] && (
//                     <div className="px-6 pb-4">
//                       <p className="text-gray-600">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 bg-gradient-to-r from-primary-600 to-cyan-500">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
//             Ready to Experience Healthcare at Home?
//           </h2>
//           <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
//             Book your homecare service today and enjoy professional medical care in the comfort of your home
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link href="/consult" className="bg-white text-primary-600 px-8 py-4 rounded-full hover:shadow-xl transition-all font-semibold text-lg">
//               Book Home Visit Now
//             </Link>
//             <a href="tel:+15551234567" className="bg-white/20 backdrop-blur text-white border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-primary-600 transition-all font-semibold text-lg">
//               Call Us: +1 (555) 123-4567
//             </a>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// }

// pages/services/radiology.js


"use client"
import Layout from '../../../components/Layout';
import Link from 'next/link';
import { useState } from 'react';
import { Shield, Clock, Users, CheckCircle, DollarSign, Activity } from 'lucide-react';
import { COMPANY_ID } from '../../../constants/constants';

export default function Radiology() {
  const [selectedService, setSelectedService] = useState('all');
  const [openFAQ, setOpenFAQ] = useState({});

  const toggleFAQ = (index) => {
    setOpenFAQ(prev => ({ ...prev, [index]: !prev[index] }));
  };

const services = [
  {
    id: 1,
    title: "Digital X-Ray",
    category: "imaging",
    description: "Quick and accurate skeletal, chest, and limb imaging with low-dose radiation.",
    features: [
      "Low radiation protocols",
      "Chest, spine & limb studies",
      "Immediate preview",
      "Radiologist report"
    ],
    price: "Starting from ₹499",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 2,
    title: "Ultrasound (USG)",
    category: "imaging",
    description: "High-resolution scans for abdomen, pelvis, obstetric, and soft tissues.",
    features: [
      "Obstetric growth scans",
      "Abdomen & pelvis",
      "Soft tissue & thyroid",
      "Real-time guidance"
    ],
    price: "Starting from ₹899",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 3,
    title: "Color Doppler",
    category: "vascular",
    description: "Evaluation of blood vessels and flow dynamics using advanced Doppler.",
    features: [
      "Carotid Doppler",
      "Peripheral arterial/venous Doppler",
      "Renal Doppler",
      "Pregnancy Doppler"
    ],
    price: "Starting from ₹1,299",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 4,
    title: "ECG",
    category: "cardiac",
    description: "Electrocardiogram for rhythm, conduction, and ischemic changes.",
    features: [
      "12-lead ECG",
      "Immediate printout",
      "Interpretation by physician",
      "Non-invasive"
    ],
    price: "Starting from ₹299",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 5,
    title: "Echocardiography (ECHO)",
    category: "cardiac",
    description: "Ultrasound-based cardiac imaging for structural and functional assessment.",
    features: [
      "2D/Color Doppler",
      "Valvular assessment",
      "LV function evaluation",
      "Adult & pediatric"
    ],
    price: "Starting from ₹1,999",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 6,
    title: "24hr Holter Monitoring",
    category: "cardiac",
    description: "24-48 hour ECG monitoring for arrhythmia detection.",
    features: [
      "Portable device",
      "Continuous recording",
      "Arrhythmia analysis",
      "Detailed report"
    ],
    price: "Starting from ₹3,499",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 7,
    title: "PFT (Pulmonary Function Test)",
    category: "respiratory",
    description: "Evaluates lung capacity, airflow, and respiratory efficiency.",
    features: [
      "Spirometry assessment",
      "Obstructive/restrictive patterns",
      "Pre & post bronchodilator",
      "Doctor interpretation"
    ],
    price: "Starting from ₹1,499",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 8,
    title: "Uroflowmetry",
    category: "urology",
    description: "Measures urine flow rate to assess bladder and urethra function.",
    features: [
      "Non-invasive test",
      "Real-time flow measurement",
      "Bladder outlet obstruction evaluation",
      "Doctor review"
    ],
    price: "Starting from ₹1,299",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 9,
    title: "NCV (Nerve Conduction Velocity)",
    category: "neuro",
    description: "Measures speed and strength of electrical signals in nerves.",
    features: [
      "Upper & lower limb studies",
      "Peripheral neuropathy evaluation",
      "Motor & sensory nerves",
      "Pain-free procedure"
    ],
    price: "Starting from ₹1,999",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 10,
    title: "EEG (Electroencephalogram)",
    category: "neuro",
    description: "Brain wave recording for epilepsy and neurological conditions.",
    features: [
      "Seizure evaluation",
      "Sleep & awake studies",
      "Report by neurologist",
      "Non-invasive"
    ],
    price: "Starting from ₹2,499",
    icon: <Activity className="w-8 h-8" />
  },
  {
    id: 11,
    title: "EMG (Electromyography)",
    category: "neuro",
    description: "Assesses muscle activity and neuromuscular disorders.",
    features: [
      "Motor unit analysis",
      "Muscle weakness evaluation",
      "Peripheral nerve disorders",
      "Performed by specialist"
    ],
    price: "Starting from ₹2,999",
    icon: <Activity className="w-8 h-8" />
  }
];


  const categories = [
  { id: 'all', name: 'All Services' },
  { id: 'imaging', name: 'Imaging' },
  { id: 'vascular', name: 'Doppler / Vascular' },
  { id: 'cardiac', name: 'Cardiac' },
  { id: 'respiratory', name: 'Respiratory' },
  { id: 'urology', name: 'Urology' },
  { id: 'neuro', name: 'Neurophysiology' }
];

  const filteredServices = selectedService === 'all'
    ? services
    : services.filter(service => service.category === selectedService);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-cyan-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Advanced <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Radiology & Diagnostics</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Accurate, safe, and reliable diagnostic tests performed by experts using modern equipment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/consult" className="bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all font-semibold text-lg">
              Book a Test
            </Link>
            <a href="tel:+15551234567" className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl hover:bg-primary-50 transition-all font-semibold text-lg flex items-center justify-center">
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedService(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${selectedService === category.id
                    ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map(service => (
              <div key={service.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 group">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-cyan-500 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-primary-600">{service.price}</span>
                  <a target="_blank" href={`https://gbooksindia.in?CID=${COMPANY_ID}`} rel="noreferrer" className="text-primary-600 hover:text-primary-700 font-medium flex items-center group">
                    Book Appointment
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
