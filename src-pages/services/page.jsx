'use client';
// // // pages/services.js
// // import Layout from '../../components/Layout';
// // import Link from 'next/link';

// // export default function Services() {
// //   const services = [
// //     {
// //       category: "Diagnostic Services",
// //       icon: (
// //         <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
// //         </svg>
// //       ),
// //       gradient: "from-primary-600 to-cyan-500",
// //       services: [
// //         "Complete Blood Count (CBC)",
// //         "Lipid Profile",
// //         "Liver Function Tests",
// //         "Kidney Function Tests",
// //         "Thyroid Profile",
// //         "Diabetes Screening",
// //         "Vitamin & Mineral Tests",
// //         "Allergy Testing"
// //       ]
// //     },
// //     {
// //       category: "Imaging Services",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// //         </svg>
// //       ),
// //       gradient: "from-purple-600 to-pink-500",
// //       services: [
// //         "X-Ray",
// //         "Ultrasound",
// //         "CT Scan",
// //         "MRI",
// //         "ECG",
// //         "Echo Cardiography",
// //         "Mammography",
// //         "Bone Density Scan"
// //       ]
// //     },
// //     {
// //       category: "Medical Specialties",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
// //         </svg>
// //       ),
// //       gradient: "from-green-600 to-emerald-500",
// //       services: [
// //         "General Medicine",
// //         "Cardiology",
// //         "Pediatrics",
// //         "Orthopedics",
// //         "Gynecology & Obstetrics",
// //         "Dermatology",
// //         "ENT",
// //         "Neurology"
// //       ]
// //     },
// //     {
// //       category: "Preventive Care",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
// //         </svg>
// //       ),
// //       gradient: "from-orange-600 to-red-500",
// //       services: [
// //         "Annual Health Checkups",
// //         "Vaccination Programs",
// //         "Cancer Screening",
// //         "Heart Health Screening",
// //         "Diabetes Prevention",
// //         "Weight Management",
// //         "Lifestyle Counseling",
// //         "Nutrition Consultation"
// //       ]
// //     }
// //   ];

// //   const packages = [
// //     {
// //       name: "Basic Health Package",
// //       price: "₹199",
// //       features: [
// //         "Complete Blood Count",
// //         "Basic Metabolic Panel",
// //         "Lipid Profile",
// //         "Thyroid Function Test",
// //         "Doctor Consultation",
// //         "Health Report"
// //       ],
// //       popular: false
// //     },
// //     {
// //       name: "Comprehensive Package",
// //       price: "₹399",
// //       features: [
// //         "All Basic Package Tests",
// //         "Liver & Kidney Function",
// //         "Vitamin D & B12",
// //         "HbA1c Test",
// //         "ECG & Chest X-Ray",
// //         "Specialist Consultation",
// //         "Detailed Health Report"
// //       ],
// //       popular: true
// //     },
// //     {
// //       name: "Executive Package",
// //       price: "₹799",
// //       features: [
// //         "All Comprehensive Tests",
// //         "Cancer Markers",
// //         "Cardiac Risk Assessment",
// //         "Ultrasound Abdomen",
// //         "Stress Test",
// //         "Multiple Specialist Consultations",
// //         "Premium Health Report",
// //         "Follow-up Consultation"
// //       ],
// //       popular: false
// //     }
// //   ];

// //   return (
// //     <Layout>
// //       {/* Hero Section */}
// //       <section className="relative bg-gradient-to-br from-primary-50 to-cyan-50 py-20">
// //         <div className="container mx-auto px-4">
// //           <div className="max-w-4xl mx-auto text-center">
// //             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
// //               Our Medical <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Services</span>
// //             </h1>
// //             <p className="text-xl text-gray-600">
// //               Comprehensive healthcare solutions tailored to your needs
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services Categories */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="grid md:grid-cols-2 gap-12">
// //             {services.map((category, index) => (
// //               <div key={index} className="bg-gray-50 rounded-2xl p-8">
// //                 <div className="flex items-center mb-6">
// //                   <div className={`w-16 h-16 bg-gradient-to-r ₹{category.gradient} rounded-xl flex items-center justify-center mr-4`}>
// //                     {category.icon}
// //                   </div>
// //                   <h2 className="text-2xl font-bold text-gray-900">{category.category}</h2>
// //                 </div>
// //                 <div className="grid sm:grid-cols-2 gap-4">
// //                   {category.services.map((service, idx) => (
// //                     <div key={idx} className="flex items-center">
// //                       <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                       </svg>
// //                       <span className="text-gray-700">{service}</span>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Health Packages */}
// //       <section className="py-20 bg-gray-50">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Health Check-up Packages
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Choose from our specially designed health packages for comprehensive preventive care
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
// //             {packages.map((pkg, index) => (
// //               <div 
// //                 key={index} 
// //                 className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ₹{
// //                   pkg.popular ? 'ring-4 ring-primary-600 ring-opacity-50' : ''
// //                 }`}
// //               >
// //                 {pkg.popular && (
// //                   <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
// //                     Most Popular
// //                   </div>
// //                 )}
// //                 <div className="p-8">
// //                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
// //                   <div className="mb-6">
// //                     <span className="text-4xl font-bold text-primary-600">{pkg.price}</span>
// //                     <span className="text-gray-600">/package</span>
// //                   </div>
// //                   <ul className="space-y-3 mb-8">
// //                     {pkg.features.map((feature, idx) => (
// //                       <li key={idx} className="flex items-start">
// //                         <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                         </svg>
// //                         <span className="text-gray-700">{feature}</span>
// //                       </li>
// //                     ))}
// //                   </ul>
// //                   <Link 
// //                     href="/consult" 
// //                     className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ₹{
// //                       pkg.popular 
// //                         ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white hover:shadow-lg'
// //                         : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
// //                     }`}
// //                   >
// //                     Book Package
// //                   </Link>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Emergency Services */}
// //       {/* <section className="py-20 bg-gradient-to-r from-red-600 to-orange-500">
// //         <div className="container mx-auto px-4">
// //           <div className="max-w-4xl mx-auto text-center text-white">
// //             <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-6">
// //               <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
// //               </svg>
// //             </div>
// //             <h2 className="text-3xl lg:text-4xl font-bold mb-4">24/7 Emergency Services</h2>
// //             <p className="text-xl mb-8 text-white/90">
// //               Our emergency department is equipped to handle all medical emergencies with experienced staff available round the clock
// //             </p>
// //             <div className="flex flex-col sm:flex-row gap-4 justify-center">
// //               <a href="tel:+15551234567" className="bg-white text-red-600 px-8 py-4 rounded-full hover:shadow-xl transition-all font-semibold text-lg flex items-center justify-center">
// //                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
// //                 </svg>
// //                 Call Emergency
// //               </a>
// //               <Link href="/consult" className="bg-white/20 backdrop-blur text-white border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-red-600 transition-all font-semibold text-lg">
// //                 Book Urgent Care
// //               </Link>
// //             </div>
// //           </div>
// //         </div>
// //       </section> */}

// //       {/* Why Choose Our Services */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Why Choose Our Services?
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Experience healthcare that combines expertise with compassion
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2 text-gray-700">Quick Results</h3>
// //               <p className="text-gray-600">Most test results available within 24 hours</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2 text-gray-700">100% Accurate</h3>
// //               <p className="text-gray-600">NABL certified lab with quality assurance</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2 text-gray-700">Affordable Pricing</h3>
// //               <p className="text-gray-600">Transparent pricing with no hidden charges</p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </Layout>
// //   );
// // }


// // // pages/services.js
// // "use client"
// // import Layout from '../../components/Layout';
// // import Link from 'next/link';

// // export default function Services() {
// //   const services = [
// //     {
// //       category: "Homecare",
// //       slug: "homecare",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
// //         </svg>
// //       ),
// //       gradient: "from-primary-600 to-cyan-500",
// //       description: "Professional medical care in the comfort of your home",
// //       services: [
// //         "Doctor Home Visits",
// //         "Nursing Care at Home",
// //         "Physiotherapy Services",
// //         "Post-Surgery Care",
// //         "Elderly Care Services",
// //         "IV Therapy at Home",
// //         "Wound Dressing",
// //         "Sample Collection"
// //       ]
// //     },
// //     {
// //       category: "Pathology",
// //       slug: "pathology",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
// //         </svg>
// //       ),
// //       gradient: "from-purple-600 to-pink-500",
// //       description: "Advanced laboratory testing with accurate results",
// //       services: [
// //         "Complete Blood Count (CBC)",
// //         "Lipid Profile",
// //         "Liver Function Tests",
// //         "Kidney Function Tests",
// //         "Thyroid Profile",
// //         "Diabetes Screening",
// //         "Vitamin & Mineral Tests",
// //         "Allergy Testing"
// //       ]
// //     },
// //     {
// //       category: "Radiology",
// //       slug: "radiology",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// //         </svg>
// //       ),
// //       gradient: "from-green-600 to-emerald-500",
// //       description: "State-of-the-art imaging services for accurate diagnosis",
// //       services: [
// //         "X-Ray",
// //         "Ultrasound",
// //         "CT Scan",
// //         "MRI",
// //         "ECG",
// //         "Echo Cardiography",
// //         "Mammography",
// //         "Bone Density Scan"
// //       ]
// //     },
// //     {
// //       category: "polyclinic",
// //       slug: "polyclinic",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
// //         </svg>
// //       ),
// //       gradient: "from-orange-600 to-red-500",
// //       description: "Multi-specialty consultations under one roof",
// //       services: [
// //         "General Medicine",
// //         "Cardiology",
// //         "Pediatrics",
// //         "Orthopedics",
// //         "Gynecology & Obstetrics",
// //         "Dermatology",
// //         "ENT",
// //         "Neurology"
// //       ]
// //     },
// //     {
// //       category: "Dentalcare",
// //       slug: "dentalcare",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //         </svg>
// //       ),
// //       gradient: "from-secondary-600 to-primary-500",
// //       description: "Complete dental care for a healthy smile",
// //       services: [
// //         "Dental Check-ups",
// //         "Teeth Cleaning & Scaling",
// //         "Root Canal Treatment",
// //         "Dental Implants",
// //         "Orthodontics & Braces",
// //         "Teeth Whitening",
// //         "Pediatric Dentistry",
// //         "Oral Surgery"
// //       ]
// //     }
// //   ];

// //   const packages = [
// //     {
// //       name: "Basic Health Package",
// //       price: "$199",
// //       features: [
// //         "Complete Blood Count",
// //         "Basic Metabolic Panel",
// //         "Lipid Profile",
// //         "Thyroid Function Test",
// //         "Doctor Consultation",
// //         "Health Report"
// //       ],
// //       popular: false
// //     },
// //     {
// //       name: "Comprehensive Package",
// //       price: "$399",
// //       features: [
// //         "All Basic Package Tests",
// //         "Liver & Kidney Function",
// //         "Vitamin D & B12",
// //         "HbA1c Test",
// //         "ECG & Chest X-Ray",
// //         "Specialist Consultation",
// //         "Detailed Health Report"
// //       ],
// //       popular: true
// //     },
// //     {
// //       name: "Executive Package",
// //       price: "$799",
// //       features: [
// //         "All Comprehensive Tests",
// //         "Cancer Markers",
// //         "Cardiac Risk Assessment",
// //         "Ultrasound Abdomen",
// //         "Stress Test",
// //         "Multiple Specialist Consultations",
// //         "Premium Health Report",
// //         "Follow-up Consultation"
// //       ],
// //       popular: false
// //     }
// //   ];

// //   return (
// //     <Layout>
// //       {/* Hero Section */}
// //       <section className="relative bg-gradient-to-br from-primary-50 to-cyan-50 py-20">
// //         <div className="container mx-auto px-4">
// //           <div className="max-w-4xl mx-auto text-center">
// //             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
// //               Our Medical <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Services</span>
// //             </h1>
// //             <p className="text-xl text-gray-600">
// //               Comprehensive healthcare solutions tailored to your needs
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services Categories */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="grid md:grid-cols-2 gap-12">
// //             {services.map((category, index) => (
// //               <div key={index} className="bg-gray-50 rounded-2xl p-8">
// //                 <div className="flex items-center mb-6">
// //                   <div className={`w-16 h-16 bg-gradient-to-r ${category.gradient} rounded-xl flex items-center justify-center mr-4`}>
// //                     {category.icon}
// //                   </div>
// //                   <h2 className="text-2xl font-bold text-gray-900">{category.category}</h2>
// //                 </div>
// //                 <div className="grid sm:grid-cols-2 gap-4">
// //                   {category.services.map((service, idx) => (
// //                     <div key={idx} className="flex items-center">
// //                       <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                       </svg>
// //                       <span className="text-gray-700">{service}</span>
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Health Packages */}
// //       <section className="py-20 bg-gray-50">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Health Check-up Packages
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Choose from our specially designed health packages for comprehensive preventive care
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
// //             {packages.map((pkg, index) => (
// //               <div 
// //                 key={index} 
// //                 className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
// //                   pkg.popular ? 'ring-4 ring-primary-600 ring-opacity-50' : ''
// //                 }`}
// //               >
// //                 {pkg.popular && (
// //                   <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
// //                     Most Popular
// //                   </div>
// //                 )}
// //                 <div className="p-8">
// //                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
// //                   <div className="mb-6">
// //                     <span className="text-4xl font-bold text-primary-600">{pkg.price}</span>
// //                     <span className="text-gray-600">/package</span>
// //                   </div>
// //                   <ul className="space-y-3 mb-8">
// //                     {pkg.features.map((feature, idx) => (
// //                       <li key={idx} className="flex items-start">
// //                         <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                         </svg>
// //                         <span className="text-gray-700">{feature}</span>
// //                       </li>
// //                     ))}
// //                   </ul>
// //                   <Link 
// //                     href="/consult" 
// //                     className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ${
// //                       pkg.popular 
// //                         ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white hover:shadow-lg'
// //                         : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
// //                     }`}
// //                   >
// //                     Book Package
// //                   </Link>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>     
// //       {/* Why Choose Our Services */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Why Choose Our Services?
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Experience healthcare that combines expertise with compassion
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2">Quick Results</h3>
// //               <p className="text-gray-600">Most test results available within 24 hours</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2">100% Accurate</h3>
// //               <p className="text-gray-600">NABL certified lab with quality assurance</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2">Affordable Pricing</h3>
// //               <p className="text-gray-600">Transparent pricing with no hidden charges</p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </Layout>
// //   );
// // }

// // pages/services.js

// // "use client"
// // import Layout from '../../components/Layout';
// // import Link from 'next/link';

// // export default function Services() {
// //   const services = [
// //     {
// //       category: "Homecare",
// //       slug: "homecare",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
// //         </svg>
// //       ),
// //       gradient: "from-primary-600 to-cyan-500",
// //       description: "Professional medical care in the comfort of your home",
// //       services: [
// //         "Doctor Home Visits",
// //         "Nursing Care at Home",
// //         "Physiotherapy Services",
// //         "Post-Surgery Care",
// //         "Elderly Care Services",
// //         "IV Therapy at Home",
// //         "Wound Dressing",
// //         "Sample Collection"
// //       ]
// //     },
// //     {
// //       category: "Pathology",
// //       slug: "pathology",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
// //         </svg>
// //       ),
// //       gradient: "from-purple-600 to-pink-500",
// //       description: "Advanced laboratory testing with accurate results",
// //       services: [
// //         "Complete Blood Count (CBC)",
// //         "Lipid Profile",
// //         "Liver Function Tests",
// //         "Kidney Function Tests",
// //         "Thyroid Profile",
// //         "Diabetes Screening",
// //         "Vitamin & Mineral Tests",
// //         "Allergy Testing"
// //       ]
// //     },
// //     {
// //       category: "Radiology",
// //       slug: "radiology",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// //         </svg>
// //       ),
// //       gradient: "from-green-600 to-emerald-500",
// //       description: "State-of-the-art imaging services for accurate diagnosis",
// //       services: [
// //         "X-Ray",
// //         "Ultrasound",
// //         "CT Scan",
// //         "MRI",
// //         "ECG",
// //         "Echo Cardiography",
// //         "Mammography",
// //         "Bone Density Scan"
// //       ]
// //     },
// //     {
// //       category: "polyclinic",
// //       slug: "polyclinic",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
// //         </svg>
// //       ),
// //       gradient: "from-orange-600 to-red-500",
// //       description: "Multi-specialty consultations under one roof",
// //       services: [
// //         "General Medicine",
// //         "Cardiology",
// //         "Pediatrics",
// //         "Orthopedics",
// //         "Gynecology & Obstetrics",
// //         "Dermatology",
// //         "ENT",
// //         "Neurology"
// //       ]
// //     },
// //     {
// //       category: "Dentalcare",
// //       slug: "dentalcare",
// //       icon: (
// //         <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //         </svg>
// //       ),
// //       gradient: "from-secondary-600 to-primary-500",
// //       description: "Complete dental care for a healthy smile",
// //       services: [
// //         "Dental Check-ups",
// //         "Teeth Cleaning & Scaling",
// //         "Root Canal Treatment",
// //         "Dental Implants",
// //         "Orthodontics & Braces",
// //         "Teeth Whitening",
// //         "Pediatric Dentistry",
// //         "Oral Surgery"
// //       ]
// //     }
// //   ];

// //   const packages = [
// //     {
// //       name: "Basic Health Package",
// //       price: "$199",
// //       features: [
// //         "Complete Blood Count",
// //         "Basic Metabolic Panel",
// //         "Lipid Profile",
// //         "Thyroid Function Test",
// //         "Doctor Consultation",
// //         "Health Report"
// //       ],
// //       popular: false
// //     },
// //     {
// //       name: "Comprehensive Package",
// //       price: "$399",
// //       features: [
// //         "All Basic Package Tests",
// //         "Liver & Kidney Function",
// //         "Vitamin D & B12",
// //         "HbA1c Test",
// //         "ECG & Chest X-Ray",
// //         "Specialist Consultation",
// //         "Detailed Health Report"
// //       ],
// //       popular: true
// //     },
// //     {
// //       name: "Executive Package",
// //       price: "$799",
// //       features: [
// //         "All Comprehensive Tests",
// //         "Cancer Markers",
// //         "Cardiac Risk Assessment",
// //         "Ultrasound Abdomen",
// //         "Stress Test",
// //         "Multiple Specialist Consultations",
// //         "Premium Health Report",
// //         "Follow-up Consultation"
// //       ],
// //       popular: false
// //     }
// //   ];

// //   return (
// //     <Layout>
// //       {/* Hero Section */}
// //       <section className="relative bg-gradient-to-br from-primary-50 to-cyan-50 py-20">
// //         <div className="container mx-auto px-4">
// //           <div className="max-w-4xl mx-auto text-center">
// //             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
// //               Our Medical <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Services</span>
// //             </h1>
// //             <p className="text-xl text-gray-600">
// //               Comprehensive healthcare solutions tailored to your needs
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services Categories */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
// //             {services.map((category, index) => (
// //               <div key={index} className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
// //                 <div className={`h-48 bg-[url('/assets/hcare.jpg')] bg-cover p-8 flex items-center justify-center relative overflow-hidden`}>
// //                   {/* <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
// //                   <div className="relative z-10">
// //                     {category.icon}
// //                   </div> */}
// //                   <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
// //                   <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full"></div>
// //                 </div>
// //                 <div className="p-8">
// //                   <h2 className="text-2xl font-bold text-gray-900 mb-3">{category.category}</h2>
// //                   <p className="text-gray-600 mb-6">{category.description}</p>
// //                   <div className="space-y-3 mb-6">
// //                     {category.services.slice(0, 4).map((service, idx) => (
// //                       <div key={idx} className="flex items-center">
// //                         <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                         </svg>
// //                         <span className="text-gray-700">{service}</span>
// //                       </div>
// //                     ))}
// //                     {category.services.length > 4 && (
// //                       <p className="text-sm text-gray-500 ml-8">+{category.services.length - 4} more services</p>
// //                     )}
// //                   </div>
// //                   <Link 
// //                     href={`/services/${category.slug}`}
// //                     className="inline-flex items-center justify-center w-full bg-gradient-to-r from-primary-600 to-cyan-500 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all font-semibold group"
// //                   >
// //                     View More
// //                     <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
// //                     </svg>
// //                   </Link>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Health Packages */}
// //       <section className="py-20 bg-gray-50">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Health Check-up Packages
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Choose from our specially designed health packages for comprehensive preventive care
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
// //             {packages.map((pkg, index) => (
// //               <div 
// //                 key={index} 
// //                 className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${
// //                   pkg.popular ? 'ring-4 ring-primary-600 ring-opacity-50' : ''
// //                 }`}
// //               >
// //                 {pkg.popular && (
// //                   <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
// //                     Most Popular
// //                   </div>
// //                 )}
// //                 <div className="p-8">
// //                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
// //                   <div className="mb-6">
// //                     <span className="text-4xl font-bold text-primary-600">{pkg.price}</span>
// //                     <span className="text-gray-600">/package</span>
// //                   </div>
// //                   <ul className="space-y-3 mb-8">
// //                     {pkg.features.slice(0, 5).map((feature, idx) => (
// //                       <li key={idx} className="flex items-start">
// //                         <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                         </svg>
// //                         <span className="text-gray-700">{feature}</span>
// //                       </li>
// //                     ))}
// //                     {pkg.features.length > 5 && (
// //                       <li className="text-sm text-gray-500 ml-7">+{pkg.features.length - 5} more features</li>
// //                     )}
// //                   </ul>
// //                   <div className="space-y-3">
// //                     <Link 
// //                       href="/consult" 
// //                       className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ${
// //                         pkg.popular 
// //                           ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white hover:shadow-lg'
// //                           : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
// //                       }`}
// //                     >
// //                       Book Package
// //                     </Link>
// //                     <Link 
// //                       href={`/packages/${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
// //                       className="block w-full py-3 rounded-lg text-center font-semibold transition-all border-2 border-primary-600 text-primary-600 hover:bg-primary-50 group"
// //                     >
// //                       <span className="flex items-center justify-center">
// //                         View More Details
// //                         <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
// //                         </svg>
// //                       </span>
// //                     </Link>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>      
// //       {/* Why Choose Our Services */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Why Choose Our Services?
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Experience healthcare that combines expertise with compassion
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2">Quick Results</h3>
// //               <p className="text-gray-600">Most test results available within 24 hours</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2">100% Accurate</h3>
// //               <p className="text-gray-600">NABL certified lab with quality assurance</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl font-semibold mb-2">Affordable Pricing</h3>
// //               <p className="text-gray-600">Transparent pricing with no hidden charges</p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </Layout>
// //   );
// // }



// // "use client"
// // import Layout from '../../components/Layout';
// // import Link from 'next/link';
// // import Image from 'next/image';

// // export default function Services() {
// //   const services = [
// //     {
// //       category: "Homecare",
// //       slug: "homecare",
// //       image: "/assets/homecare.jpg",
// //       gradient: "from-primary-600 to-cyan-500",
// //       description: "Professional medical care in the comfort of your home",
// //       services: [
// //         "Doctor Visits & Procedures",
// //         "Nursing Care",
// //         "Medical Equipment",
// //         "Oxygen & Consumables",
// //       ]
// //     },
// //     {
// //       category: "Pathology",
// //       slug: "pathology",
// //       image: "/assets/Pathology.jpg",
// //       gradient: "from-purple-600 to-pink-500",
// //       description: "Advanced laboratory testing with accurate results",
// //       services: [
// //         "Complete Blood Count (CBC)",
// //         "Lipid Profile",
// //         "Liver Function Tests",
// //         "Kidney Function Tests",
// //         "Thyroid Profile",
// //         "Diabetes Screening",
// //         "Vitamin & Mineral Tests",
// //         "Allergy Testing"
// //       ],
// //       not_view:true
// //     },
// //     {
// //       category: "Radiology",
// //       slug: "radiology",
// //       image: "/assets/Radiology.jpg",
// //       gradient: "from-green-600 to-emerald-500",
// //       description: "State-of-the-art imaging services for accurate diagnosis",
// //       services: [
// //         "X-Ray",
// //         "Ultrasound",
// //         "CT Scan",
// //         "MRI",
// //         "ECG",
// //         "Echo Cardiography",
// //         "Mammography",
// //         "Bone Density Scan"
// //       ],
// //       not_view:true
// //     },
// //     {
// //       category: "Polyclinic",
// //       slug: "polyclinic",
// //       image: "/assets/Policlinic.jpg",
// //       gradient: "from-orange-600 to-red-500",
// //       description: "Multi-specialty consultations under one roof",
// //       services: [
// //         "General Medicine",
// //         "Cardiology",
// //         "Pediatrics",
// //         "Orthopedics",
// //         "Gynecology & Obstetrics",
// //         "Dermatology",
// //         "ENT",
// //         "Neurology"
// //       ]
// //     },
// //     {
// //       category: "Dentalcare",
// //       slug: "dentalcare",
// //       image: "/assets/Dentalcare.jpg",
// //       gradient: "from-secondary-600 to-primary-500",
// //       description: "Complete dental care for a healthy smile",
// //       services: [
// //         "Dental Check-ups",
// //         "Teeth Cleaning & Scaling",
// //         "Root Canal Treatment",
// //         "Dental Implants",
// //         "Orthodontics & Braces",
// //         "Teeth Whitening",
// //         "Pediatric Dentistry",
// //         "Oral Surgery"
// //       ]
// //     }
// //   ];

// //   const packages = [
// //     {
// //       name: "Basic Health Package",
// //       price: "₹199",
// //       features: [
// //         "Complete Blood Count",
// //         "Basic Metabolic Panel",
// //         "Lipid Profile",
// //         "Thyroid Function Test",
// //         "Doctor Consultation",
// //         "Health Report"
// //       ],
// //       popular: false
// //     },
// //     {
// //       name: "Comprehensive Package",
// //       price: "₹399",
// //       features: [
// //         "All Basic Package Tests",
// //         "Liver & Kidney Function",
// //         "Vitamin D & B12",
// //         "HbA1c Test",
// //         "ECG & Chest X-Ray",
// //         "Specialist Consultation",
// //         "Detailed Health Report"
// //       ],
// //       popular: true
// //     },
// //     {
// //       name: "Executive Package",
// //       price: "₹799",
// //       features: [
// //         "All Comprehensive Tests",
// //         "Cancer Markers",
// //         "Cardiac Risk Assessment",
// //         "Ultrasound Abdomen",
// //         "Stress Test",
// //         "Multiple Specialist Consultations",
// //         "Premium Health Report",
// //         "Follow-up Consultation"
// //       ],
// //       popular: false
// //     }
// //   ];

// //   return (
// //     <Layout>
// //       {/* Hero Section */}
// //       <section className="relative bg-gradient-to-br from-primary-50 to-cyan-50 py-20">
// //         <div className="container mx-auto px-4">
// //           <div className="max-w-4xl mx-auto text-center">
// //             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
// //               Our Medical <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Services</span>
// //             </h1>
// //             <p className="text-xl text-gray-600">
// //               Comprehensive healthcare solutions tailored to your needs
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Services Categories */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
// //             {services.map((category, index) => (
// //               <div key={index} className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
// //                 <div className="h-48 bg-gray-100 relative overflow-hidden">
// //                   <Image
// //                     src={category.image}
// //                     alt={category.category}
// //                     fill
// //                     className="object-cover"
// //                     sizes="100%"
// //                     priority={index === 0}
// //                   />
// //                   <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
// //                   <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full"></div>
// //                 </div>
// //                 <div className="p-8">
// //                   <h2 className="text-2xl font-bold text-gray-900 mb-3">{category.category}</h2>
// //                   <p className="text-gray-600 mb-6">{category.description}</p>
// //                   <div className="space-y-3 mb-6">
// //                     {category.services.slice(0, 4).map((service, idx) => (
// //                       <div key={idx} className="flex items-center">
// //                         <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
// //                         </svg>
// //                         <span className="text-gray-700">{service}</span>
// //                       </div>
// //                     ))}
// //                     {category.services.length > 4 && (
// //                       <p className="text-sm text-gray-500 ml-8">+{category.services.length - 4} more services</p>
// //                     )}
// //                   </div>
// //                   <Link
// //                     href={`/services/${category.slug}`}
// //                     className="inline-flex items-center justify-center w-full bg-gradient-to-r from-primary-600 to-cyan-500 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all font-semibold group"
// //                   >
// //                     View More
// //                     <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
// //                     </svg>
// //                   </Link>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Health Packages */}
// //       <section className="py-20 bg-gray-50">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Health Check-up Packages
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Choose from our specially designed health packages for comprehensive preventive care
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
// //             {packages.map((pkg, index) => (
// //               <div
// //                 key={index}
// //                 className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${pkg.popular ? 'ring-4 ring-primary-600 ring-opacity-50' : ''
// //                   }`}
// //               >
// //                 {pkg.popular && (
// //                   <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
// //                     Most Popular
// //                   </div>
// //                 )}
// //                 <div className="p-8">
// //                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
// //                   <div className="mb-6">
// //                     <span className="text-4xl font-bold text-primary-600">{pkg.price}</span>
// //                     <span className="text-gray-600">/package</span>
// //                   </div>
// //                   <ul className="space-y-3 mb-8">
// //                     {pkg.features.slice(0, 5).map((feature, idx) => (
// //                       <li key={idx} className="flex items-start">
// //                         <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
// //                         </svg>
// //                         <span className="text-gray-700">{feature}</span>
// //                       </li>
// //                     ))}
// //                     {pkg.features.length > 5 && (
// //                       <li className="text-sm text-gray-500 ml-7">+{pkg.features.length - 5} more features</li>
// //                     )}
// //                   </ul>
// //                   <div className="space-y-3">
// //                     <Link
// //                       href="/consult"
// //                       className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ${pkg.popular
// //                           ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white hover:shadow-lg'
// //                           : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
// //                         }`}
// //                     >
// //                       Book Package
// //                     </Link>
// //                     <Link
// //                       href={`/packages/${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
// //                       className="block w-full py-3 rounded-lg text-center font-semibold transition-all border-2 border-primary-600 text-primary-600 hover:bg-primary-50 group"
// //                     >
// //                       <span className="flex items-center justify-center">
// //                         View More Details
// //                         <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
// //                         </svg>
// //                       </span>
// //                     </Link>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>

// //       {/* Why Choose Our Services */}
// //       <section className="py-20 bg-white">
// //         <div className="container mx-auto px-4">
// //           <div className="text-center mb-16">
// //             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
// //               Why Choose Our Services?
// //             </h2>
// //             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
// //               Experience healthcare that combines expertise with compassion
// //             </p>
// //           </div>
// //           <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl text-gray-900 font-semibold mb-2">Quick Results</h3>
// //               <p className="text-gray-600">Most test results available within 24 hours</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl text-gray-900 font-semibold mb-2">100% Accurate</h3>
// //               <p className="text-gray-600">NABL certified lab with quality assurance</p>
// //             </div>
// //             <div className="text-center">
// //               <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
// //                 <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
// //                 </svg>
// //               </div>
// //               <h3 className="text-xl text-gray-900 font-semibold mb-2">Affordable Pricing</h3>
// //               <p className="text-gray-600">Transparent pricing with no hidden charges</p>
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </Layout>
// //   );
// // }



// "use client"
// import Layout from '../../components/Layout';
// import Link from 'next/link';
// import Image from 'next/image';

// export default function Services() {
//   const services = [
//     {
//       category: "Homecare",
//       slug: "homecare",
//       image: "/assets/homecare.jpg",
//       gradient: "from-primary-600 to-cyan-500",
//       description: "Professional medical care in the comfort of your home",
//       services: [
//         "Doctor Visits & Procedures",
//         "Nursing Care",
//         "Medical Equipment",
//         "Oxygen & Consumables",
//       ]
//     },
//     {
//       category: "Pathology",
//       slug: "pathology",
//       image: "/assets/Pathology.jpg",
//       gradient: "from-purple-600 to-pink-500",
//       description: "Advanced laboratory testing with accurate results",
//       poweredBy: "Agilus Diagnostic",
//       services: [
//         "Complete Blood Count (CBC)",
//         "Lipid Profile",
//         "Liver Function Tests",
//         "Kidney Function Tests",
//         "Thyroid Profile",
//         "Diabetes Screening",
//         "Vitamin & Mineral Tests",
//         "Allergy Testing"
//       ],
//       not_view:true
//     },
//     {
//       category: "Radiology",
//       slug: "radiology",
//       image: "/assets/Radiology.jpg",
//       gradient: "from-green-600 to-emerald-500",
//       description: "State-of-the-art imaging services for accurate diagnosis",
//       comingSoon: true,
//       services: [
//         "X-Ray",
//         "Ultrasound",
//         "CT Scan",
//         "MRI",
//         "ECG",
//         "Echo Cardiography",
//         "Mammography",
//         "Bone Density Scan"
//       ],
//       not_view:true
//     },
//     {
//       category: "Polyclinic",
//       slug: "polyclinic",
//       image: "/assets/Policlinic.jpg",
//       gradient: "from-orange-600 to-red-500",
//       description: "Multi-specialty consultations under one roof",
//       comingSoon: true,
//       services: [
//         "General Medicine",
//         "Cardiology",
//         "Pediatrics",
//         "Orthopedics",
//         "Gynecology & Obstetrics",
//         "Dermatology",
//         "ENT",
//         "Neurology"
//       ]
//     },
//     {
//       category: "Dentalcare",
//       slug: "dentalcare",
//       image: "/assets/Dentalcare.jpg",
//       gradient: "from-secondary-600 to-primary-500",
//       description: "Complete dental care for a healthy smile",
//       services: [
//         "Dental Check-ups",
//         "Teeth Cleaning & Scaling",
//         "Root Canal Treatment",
//         "Dental Implants",
//         "Orthodontics & Braces",
//         "Teeth Whitening",
//         "Pediatric Dentistry",
//         "Oral Surgery"
//       ]
//     }
//   ];

//   const packages = [
//     {
//       name: "Basic Health Package",
//       price: "₹199",
//       features: [
//         "Complete Blood Count",
//         "Basic Metabolic Panel",
//         "Lipid Profile",
//         "Thyroid Function Test",
//         "Doctor Consultation",
//         "Health Report"
//       ],
//       popular: false
//     },
//     {
//       name: "Comprehensive Package",
//       price: "₹399",
//       features: [
//         "All Basic Package Tests",
//         "Liver & Kidney Function",
//         "Vitamin D & B12",
//         "HbA1c Test",
//         "ECG & Chest X-Ray",
//         "Specialist Consultation",
//         "Detailed Health Report"
//       ],
//       popular: true
//     },
//     {
//       name: "Executive Package",
//       price: "₹799",
//       features: [
//         "All Comprehensive Tests",
//         "Cancer Markers",
//         "Cardiac Risk Assessment",
//         "Ultrasound Abdomen",
//         "Stress Test",
//         "Multiple Specialist Consultations",
//         "Premium Health Report",
//         "Follow-up Consultation"
//       ],
//       popular: false
//     }
//   ];

//   return (
//     <Layout>
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-br from-primary-50 to-cyan-50 py-20">
//         <div className="container mx-auto px-4">
//           <div className="max-w-4xl mx-auto text-center">
//             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
//               Our Medical <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Services</span>
//             </h1>
//             <p className="text-xl text-gray-600">
//               Comprehensive healthcare solutions tailored to your needs
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Services Categories */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {services.map((category, index) => (
//               <div key={index} className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group relative">
//                 {/* Coming Soon Badge */}
//                 {category.comingSoon && (
//                   <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
//                     Coming Soon
//                   </div>
//                 )}

//                 {/* Powered by Badge */}
//                 {category.poweredBy && (
//                   <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
//                     Powered by {category.poweredBy}
//                   </div>
//                 )}

//                 <div className="h-48 bg-gray-100 relative overflow-hidden">
//                   <Image
//                     src={category.image}
//                     alt={category.category}
//                     fill
//                     className="object-cover"
//                     sizes="100%"
//                     priority={index === 0}
//                   />
//                   <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
//                   <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full"></div>
//                 </div>
//                 <div className="p-8">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-3">{category.category}</h2>

//                   <p className="text-gray-600 mb-6">{category.description}</p>
//                   <div className="space-y-3 mb-6">
//                     {category.services.slice(0, 4).map((service, idx) => (
//                       <div key={idx} className="flex items-center">
//                         <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                         </svg>
//                         <span className="text-gray-700">{service}</span>
//                       </div>
//                     ))}
//                     {category.services.length > 4 && (
//                       <p className="text-sm text-gray-500 ml-8">+{category.services.length - 4} more services</p>
//                     )}
//                   </div>

//                   {category.comingSoon ? (
//                     <div className="inline-flex items-center justify-center w-full bg-gray-300 text-gray-600 py-3 px-6 rounded-xl font-semibold cursor-not-allowed">
//                       Coming Soon
//                     </div>
//                   ) : (
//                     <Link
//                       href={`/services/${category.slug}`}
//                       className="inline-flex items-center justify-center w-full bg-gradient-to-r from-primary-600 to-cyan-500 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all font-semibold group"
//                     >
//                       View More
//                       <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                       </svg>
//                     </Link>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Health Packages */}
//       <section className="py-20 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Health Check-up Packages
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Choose from our specially designed health packages for comprehensive preventive care
//             </p>
//           </div>
//           <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//             {packages.map((pkg, index) => (
//               <div
//                 key={index}
//                 className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${pkg.popular ? 'ring-4 ring-primary-600 ring-opacity-50' : ''
//                   }`}
//               >
//                 {pkg.popular && (
//                   <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
//                     Most Popular
//                   </div>
//                 )}
//                 <div className="p-8">
//                   <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
//                   <div className="mb-6">
//                     <span className="text-4xl font-bold text-primary-600">{pkg.price}</span>
//                     <span className="text-gray-600">/package</span>
//                   </div>
//                   <ul className="space-y-3 mb-8">
//                     {pkg.features.slice(0, 5).map((feature, idx) => (
//                       <li key={idx} className="flex items-start">
//                         <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                         </svg>
//                         <span className="text-gray-700">{feature}</span>
//                       </li>
//                     ))}
//                     {pkg.features.length > 5 && (
//                       <li className="text-sm text-gray-500 ml-7">+{pkg.features.length - 5} more features</li>
//                     )}
//                   </ul>
//                   <div className="space-y-3">
//                     <Link
//                       href="/consult"
//                       className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ${pkg.popular
//                           ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white hover:shadow-lg'
//                           : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
//                         }`}
//                     >
//                       Book Package
//                     </Link>
//                     <Link
//                       href={`/packages/${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
//                       className="block w-full py-3 rounded-lg text-center font-semibold transition-all border-2 border-primary-600 text-primary-600 hover:bg-primary-50 group"
//                     >
//                       <span className="flex items-center justify-center">
//                         View More Details
//                         <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                       </span>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Our Services */}
//       <section className="py-20 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
//               Why Choose Our Services?
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Experience healthcare that combines expertise with compassion
//             </p>
//           </div>
//           <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//             <div className="text-center">
//               <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl text-gray-900 font-semibold mb-2">Quick Results</h3>
//               <p className="text-gray-600">Most test results available within 24 hours</p>
//             </div>
//             <div className="text-center">
//               <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl text-gray-900 font-semibold mb-2">100% Accurate</h3>
//               <p className="text-gray-600">NABL certified lab with quality assurance</p>
//             </div>
//             <div className="text-center">
//               <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
//                 </svg>
//               </div>
//               <h3 className="text-xl text-gray-900 font-semibold mb-2">Affordable Pricing</h3>
//               <p className="text-gray-600">Transparent pricing with no hidden charges</p>
//             </div>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// }


"use client"
import Layout from '../../components/Layout';
import Link from 'next/link';
import Image from 'next/image';

export default function Services() {
  const services = [
    {
      category: "Homecare",
      slug: "homecare",
      image: "/assets/homecare.jpg",
      gradient: "from-primary-600 to-cyan-500",
      description: "Professional medical care in the comfort of your home",
      services: [
        "Doctor Visits & Procedures",
        "Nursing Care",
        "Medical Equipment",
        "Oxygen & Consumables",
      ]
    },
    {
      category: "Pathology",
      slug: "pathology",
      image: "/assets/Pathology.jpg",
      gradient: "from-purple-600 to-pink-500",
      description: "Advanced laboratory testing with accurate results",
      poweredBy: "Agilus Diagnostic",
      poweredByLogo: "/assets/agilus1.png",
      services: [
        "Complete Blood Count (CBC)",
        "Lipid Profile",
        "Liver Function Tests",
        "Kidney Function Tests",
        "Thyroid Profile",
        "Diabetes Screening",
        "Vitamin & Mineral Tests",
        "Allergy Testing"
      ],
      not_view: true
    },
    {
      category: "Radiology",
      slug: "radiology",
      image: "/assets/Radiology.jpg",
      gradient: "from-green-600 to-emerald-500",
      description: "State-of-the-art imaging services for accurate diagnosis",
      comingSoon: true,
      services: [
        "X-Ray",
        "Ultrasound",
        "CT Scan",
        "MRI",
        "ECG",
        "Echo Cardiography",
        "Mammography",
        "Bone Density Scan"
      ],
      not_view: true
    },
    {
      category: "Polyclinic",
      slug: "polyclinic",
      image: "/assets/Policlinic.jpg",
      gradient: "from-orange-600 to-red-500",
      description: "Multi-specialty consultations under one roof",
      comingSoon: true,
      services: [
        "General Medicine",
        "Cardiology",
        "Pediatrics",
        "Orthopedics",
        "Gynecology & Obstetrics",
        "Dermatology",
        "ENT",
        "Neurology"
      ]
    },
    {
      category: "Dentalcare",
      slug: "dentalcare",
      image: "/assets/Dentalcare.jpg",
      gradient: "from-secondary-600 to-primary-500",
      description: "Complete dental care for a healthy smile",
      services: [
        "Dental Check-ups",
        "Teeth Cleaning & Scaling",
        "Root Canal Treatment",
        "Dental Implants",
        "Orthodontics & Braces",
        "Teeth Whitening",
        "Pediatric Dentistry",
        "Oral Surgery"
      ]
    }
  ];

  const packages = [
    {
      name: "Basic Health Package",
      price: "₹199",
      features: [
        "Complete Blood Count",
        "Basic Metabolic Panel",
        "Lipid Profile",
        "Thyroid Function Test",
        "Doctor Consultation",
        "Health Report"
      ],
      popular: false
    },
    {
      name: "Comprehensive Package",
      price: "₹399",
      features: [
        "All Basic Package Tests",
        "Liver & Kidney Function",
        "Vitamin D & B12",
        "HbA1c Test",
        "ECG & Chest X-Ray",
        "Specialist Consultation",
        "Detailed Health Report"
      ],
      popular: true
    },
    {
      name: "Executive Package",
      price: "₹799",
      features: [
        "All Comprehensive Tests",
        "Cancer Markers",
        "Cardiac Risk Assessment",
        "Ultrasound Abdomen",
        "Stress Test",
        "Multiple Specialist Consultations",
        "Premium Health Report",
        "Follow-up Consultation"
      ],
      popular: false
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-cyan-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Medical <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-gray-600">
              Comprehensive healthcare solutions tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((category, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group relative">
                {/* Coming Soon Badge */}
                {category.comingSoon && (
                  <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Coming Soon
                  </div>
                )}

                {/* Powered by Badge with Logo */}
                {category.poweredBy && (
                  <div className="absolute top-2.5 left-0 z-10 px-3 py-1.5 rounded-full">
                    <div className='flex'>

                      <div className="text-sm font-semibold bg-gradient-to-r from-orange-500 to-red-500 px-3 py-1 rounded-full text-white -mb-4">Powered by</div>
                    </div>
                    {category.poweredByLogo ? (
                      <div className="flex items-center gap-1.5">
                        <div className="relative w-35 h-35">
                          <Image
                            src={category.poweredByLogo}
                            alt={category.poweredBy}
                            fill
                            className="object-contain"
                            sizes="auto"
                          />
                        </div>
                        {/* <span className="text-sm font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                          {category.poweredBy}
                        </span> */}
                      </div>
                    ) : (
                      <span className="text-sm font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                        {category.poweredBy}
                      </span>
                    )}
                  </div>
                )}

                <div className="h-48 bg-gray-100 relative overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.category}
                    fill
                    className="object-cover"
                    sizes="100%"
                    priority={index === 0}
                  />
                  <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-white/10 rounded-full"></div>
                  <div className="absolute -top-20 -left-20 w-40 h-40 bg-white/10 rounded-full"></div>
                </div>
                <div className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{category.category}</h2>

                  <p className="text-gray-600 mb-6">{category.description}</p>
                  <div className="space-y-3 mb-6">
                    {category.services.slice(0, 4).map((service, idx) => (
                      <div key={idx} className="flex items-center">
                        <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                    {category.services.length > 4 && (
                      <p className="text-sm text-gray-500 ml-8">+{category.services.length - 4} more services</p>
                    )}
                  </div>

                  {category.comingSoon ? (
                    <div className="inline-flex items-center justify-center w-full bg-gray-300 text-gray-600 py-3 px-6 rounded-xl font-semibold cursor-not-allowed">
                      Coming Soon
                    </div>
                  ) : (
                    <Link
                      href={`/services/${category.slug}`}
                      className="inline-flex items-center justify-center w-full bg-gradient-to-r from-primary-600 to-cyan-500 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all font-semibold group"
                    >
                      View More
                      <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Packages */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Health Check-up Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our specially designed health packages for comprehensive preventive care
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-lg overflow-hidden ${pkg.popular ? 'ring-4 ring-primary-600 ring-opacity-50' : ''
                  }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-4 py-1 rounded-bl-lg text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{pkg.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-primary-600">{pkg.price}</span>
                    <span className="text-gray-600">/package</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.slice(0, 5).map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                    {pkg.features.length > 5 && (
                      <li className="text-sm text-gray-500 ml-7">+{pkg.features.length - 5} more features</li>
                    )}
                  </ul>
                  <div className="space-y-3">
                    <Link
                      href="/consult"
                      className={`block w-full py-3 rounded-lg text-center font-semibold transition-all ${pkg.popular
                        ? 'bg-gradient-to-r from-primary-600 to-cyan-500 text-white hover:shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                        }`}
                    >
                      Book Package
                    </Link>
                    <Link
                      href={`/packages/${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
                      className="block w-full py-3 rounded-lg text-center font-semibold transition-all border-2 border-primary-600 text-primary-600 hover:bg-primary-50 group"
                    >
                      <span className="flex items-center justify-center">
                        View More Details
                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience healthcare that combines expertise with compassion
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl text-gray-900 font-semibold mb-2">Quick Results</h3>
              <p className="text-gray-600">Most test results available within 24 hours</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl text-gray-900 font-semibold mb-2">100% Accurate</h3>
              <p className="text-gray-600">NABL certified lab with quality assurance</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl text-gray-900 font-semibold mb-2">Affordable Pricing</h3>
              <p className="text-gray-600">Transparent pricing with no hidden charges</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}