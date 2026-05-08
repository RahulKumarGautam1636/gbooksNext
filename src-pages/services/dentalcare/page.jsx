'use client';
// pages/services/dentalcare.js
"use client"
import Layout from '../../../components/Layout';
import Link from 'next/link';
import { useState } from 'react';
import { Smile, Clock, Users, UserCheck, Shield, DollarSign } from 'lucide-react';
import { COMPANY_ID } from '../../../constants/constants';

export default function Dentalcare() {
  const [selectedService, setSelectedService] = useState('all');
  const [openFAQ, setOpenFAQ] = useState({});

  const toggleFAQ = (index) => {
    setOpenFAQ(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // const services = [
  //   {
  //     id: 1,
  //     title: "General Dental Check-up",
  //     category: "preventive",
  //     description: "Comprehensive oral examination, cleaning, and preventive care to maintain optimal dental health",
  //     features: [
  //       "Complete oral examination",
  //       "Professional teeth cleaning",
  //       "Cavity detection and assessment",
  //       "Oral hygiene consultation"
  //     ],
  //     price: "Starting from ₹949",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  //       </svg>
  //     )
  //   },
  //   {
  //     id: 2,
  //     title: "Teeth Whitening",
  //     category: "cosmetic",
  //     description: "Professional teeth whitening treatments to restore your bright, confident smile",
  //     features: [
  //       "Professional whitening gel",
  //       "Safe and effective treatment",
  //       "Immediate visible results",
  //       "Long-lasting brightness"
  //     ],
  //     price: "Starting from ₹1199",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  //       </svg>
  //     )
  //   },
  //   {
  //     id: 3,
  //     title: "Root Canal Treatment",
  //     category: "restorative",
  //     description: "Advanced endodontic treatment to save damaged teeth and eliminate pain",
  //     features: [
  //       "Pain-free procedure",
  //       "Advanced anesthesia techniques",
  //       "Digital imaging guidance",
  //       "Crown placement included"
  //     ],
  //     price: "Starting from ₹3499",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  //       </svg>
  //     )
  //   },
  //   {
  //     id: 4,
  //     title: "Dental Implants",
  //     category: "restorative",
  //     description: "Permanent tooth replacement solution with titanium implants for natural-looking results",
  //     features: [
  //       "Titanium implant placement",
  //       "Custom crown fabrication",
  //       "Bone grafting if needed",
  //       "Lifetime warranty options"
  //     ],
  //     price: "Starting from ₹25,999",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  //       </svg>
  //     )
  //   },
  //   {
  //     id: 5,
  //     title: "Orthodontic Treatment",
  //     category: "orthodontics",
  //     description: "Comprehensive teeth alignment solutions including braces and clear aligners",
  //     features: [
  //       "Metal and ceramic braces",
  //       "Clear aligner options",
  //       "Digital treatment planning",
  //       "Regular monitoring visits"
  //     ],
  //     price: "Starting from ₹35,999",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  //       </svg>
  //     )
  //   },
  //   {
  //     id: 6,
  //     title: "Gum Disease Treatment",
  //     category: "periodontal",
  //     description: "Specialized periodontal care to treat and prevent gum disease and maintain oral health",
  //     features: [
  //       "Deep cleaning procedures",
  //       "Gum infection treatment",
  //       "Surgical options available",
  //       "Maintenance therapy"
  //     ],
  //     price: "Starting from ₹3,999",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  //       </svg>
  //     )
  //   },
  //   {
  //     id: 7,
  //     title: "Pediatric Dentistry",
  //     category: "pediatric",
  //     description: "Specialized dental care designed specifically for children in a comfortable environment",
  //     features: [
  //       "Child-friendly approach",
  //       "Preventive treatments",
  //       "Fluoride applications",
  //       "Sedation options available"
  //     ],
  //     price: "Starting from ₹699",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a2.5 2.5 0 015 0H17M9 10c0 2.761 2.239 5 5 5s5-2.239 5-5M9 10V9a3 3 0 013-3m5 11v3a1 1 0 11-2 0v-3M7 19a2 2 0 01-2-2V9a2 2 0 012-2h4l2 2h4a2 2 0 012 2v6a2 2 0 01-2 2H7z" />
  //       </svg>
  //     )
  //   },
  //   {
  //     id: 8,
  //     title: "Emergency Dental Care",
  //     category: "emergency",
  //     description: "Urgent dental care for accidents, severe pain, and dental emergencies",
  //     features: [
  //       "24/7 emergency hotline",
  //       "Same-day appointments",
  //       "Pain management",
  //       "Trauma treatment"
  //     ],
  //     price: "Starting from ₹1,999",
  //     icon: (
  //       <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  //       </svg>
  //     )
  //   }
  // ];



  const services = [
    {
      id: 1,
      title: "General Dental Check-up",
      category: "preventive",
      description: "Comprehensive oral examination, cleaning, and preventive care to maintain optimal dental health",
      features: [
        "Complete oral examination",
        "Professional teeth cleaning",
        "Cavity detection and assessment",
        "Oral hygiene consultation"
      ],
      price: "Starting from ₹949",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Digital X-ray",
      category: "diagnostic",
      description: "Advanced digital radiography for precise diagnosis and treatment planning",
      features: [
        "High-resolution imaging",
        "Instant results",
        "Lower radiation exposure",
        "Digital storage and sharing"
      ],
      price: "Starting from ₹199",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Root Canal Treatment",
      category: "restorative",
      description: "Advanced endodontic treatment to save damaged teeth and eliminate pain",
      features: [
        "Pain-free procedure",
        "Advanced anesthesia techniques",
        "Digital imaging guidance",
        "Crown placement included"
      ],
      price: "Starting from ₹3499",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Teeth Cleaning",
      category: "preventive",
      description: "Professional deep cleaning to remove plaque, tartar, and stains for healthier teeth and gums",
      features: [
        "Ultrasonic scaling",
        "Plaque and tartar removal",
        "Polishing and fluoride treatment",
        "Gum health assessment"
      ],
      price: "Starting from ₹1199",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    },
    {
      id: 5,
      title: "Surgical Treatment",
      category: "surgical",
      description: "Advanced oral and maxillofacial surgical procedures for complex dental conditions",
      features: [
        "Wisdom tooth extraction",
        "Oral surgery procedures",
        "Sedation options available",
        "Post-operative care included"
      ],
      price: "Starting from ₹1999",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
      )
    },
    {
      id: 6,
      title: "Preventive and Restorative Dentistry",
      category: "comprehensive",
      description: "Complete dental care combining preventive measures with restorative treatments",
      features: [
        "Comprehensive treatment planning",
        "Preventive care protocols",
        "Restorative procedures",
        "Long-term maintenance"
      ],
      price: "Starting from ₹1449",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: 7,
      title: "Prosthetic Dentistry",
      category: "prosthetic",
      description: "Custom prosthetic solutions including dentures, bridges, and implant-supported restorations",
      features: [
        "Custom denture fabrication",
        "Bridge construction",
        "Implant-supported prosthetics",
        "Precision fit and comfort"
      ],
      price: "Starting from ₹2449",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      id: 8,
      title: "Emergency Dental Care",
      category: "emergency",
      description: "Urgent dental care for accidents, severe pain, and dental emergencies",
      features: [
        "24/7 emergency hotline",
        "Same-day appointments",
        "Pain management",
        "Trauma treatment"
      ],
      price: "Starting from ₹1999",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    }
  ];
  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'preventive', name: 'Preventive' },
    { id: 'cosmetic', name: 'Cosmetic' },
    { id: 'restorative', name: 'Restorative' },
    { id: 'orthodontics', name: 'Orthodontics' },
    { id: 'periodontal', name: 'Gum Care' },
    { id: 'pediatric', name: 'Kids Dental' },
    { id: 'emergency', name: 'Emergency' }
  ];

  const filteredServices = selectedService === 'all'
    ? services
    : services.filter(service => service.category === selectedService);

  const benefits = [
    {
      title: "Modern Technology",
      description: "State-of-the-art equipment for precise and comfortable treatment",
      icon: <Shield className="w-12 h-12 text-white" />
    },
    {
      title: "Experienced Dentists",
      description: "Highly qualified dental professionals with years of experience",
      icon: <UserCheck className="w-12 h-12 text-white" />
    },
    {
      title: "Pain-Free Procedures",
      description: "Advanced anesthesia and sedation options for comfortable treatment",
      icon: <Smile className="w-12 h-12 text-white" />
    },
    {
      title: "Flexible Scheduling",
      description: "Convenient appointment times including evenings and weekends",
      icon: <Clock className="w-12 h-12 text-white" />
    },
    {
      title: "Family-Friendly",
      description: "Comprehensive dental care for patients of all ages",
      icon: <Users className="w-12 h-12 text-white" />
    },
    {
      title: "Affordable Plans",
      description: "Flexible payment options and insurance acceptance",
      icon: <DollarSign className="w-12 h-12 text-white" />
    }
  ];

  const process = [
    {
      step: 1,
      title: "Schedule Consultation",
      description: "Book your appointment online or call our dental office directly"
    },
    {
      step: 2,
      title: "Comprehensive Exam",
      description: "Thorough dental examination with digital X-rays if needed"
    },
    {
      step: 3,
      title: "Treatment Planning",
      description: "Customized treatment plan with clear explanation of procedures"
    },
    {
      step: 4,
      title: "Quality Treatment",
      description: "Professional dental care using the latest techniques and technology"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-white to-cyan-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-primary-100 text-primary-800 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <Smile className="w-4 h-4 mr-2" />
                Your Smile is Our Priority
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Complete <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Dental Care</span> Solutions
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Experience comprehensive dental care with our team of expert dentists. From routine cleanings to complex procedures, we provide exceptional care in a comfortable environment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a target='_blank' href={`https://gbooksindia.in?CID=${COMPANY_ID}`} className="bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all text-center font-semibold text-lg">
                  Book Appointment
                </a>
                <a href="tel:+91-96743-05430" className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl hover:bg-primary-50 transition-all text-center font-semibold text-lg flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Emergency Line
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-3xl transform rotate-3 opacity-20 blur-2xl"></div>
              <img
                src="https://t4.ftcdn.net/jpg/02/60/04/09/240_F_260040900_ofdmbt8CoZhuB9tPQDEfrr44Y3EWSDo8.jpg"
                alt="Modern Dental Office"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories Filter */}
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

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Dental Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive dental treatments delivered by experienced professionals using advanced technology
            </p>
          </div>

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
                  <a target='_blank' href={`https://gbooksindia.in?CID=${COMPANY_ID}`} className="text-primary-600 hover:text-primary-700 font-medium flex items-center group">
                    Book Now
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

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Dental Practice?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience exceptional dental care with our commitment to excellence and patient comfort
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform bg-gradient-to-r from-primary-600 to-cyan-500">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Your Dental Care Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From consultation to treatment, we ensure a smooth and comfortable experience
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="text-center relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-600 to-cyan-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[58%] w-[94%] h-0.5">
                    <div className="w-full h-full bg-gradient-to-r from-cyan-500 to-primary-600"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {[
                {
                  question: "How often should I visit the dentist?",
                  answer: "We recommend regular dental check-ups every six months for optimal oral health. However, some patients may need more frequent visits based on their individual needs and dental history."
                },
                {
                  question: "Do you accept dental insurance?",
                  answer: "Yes, we accept most major dental insurance plans. Our team will help verify your benefits and maximize your insurance coverage. We also offer flexible payment plans for uninsured patients."
                },
                {
                  question: "What should I expect during my first visit?",
                  answer: "Your first visit includes a comprehensive oral examination, digital X-rays if needed, professional cleaning, and a discussion of your dental health status and treatment options."
                },
                {
                  question: "Do you offer emergency dental services?",
                  answer: "Yes, we provide emergency dental care for urgent situations such as severe tooth pain, dental trauma, or broken teeth. Contact our emergency line for immediate assistance."
                },
                {
                  question: "Are your procedures painful?",
                  answer: "We prioritize patient comfort and use advanced anesthesia techniques to ensure pain-free procedures. We also offer sedation options for patients with dental anxiety."
                },
                {
                  question: "How long do dental procedures typically take?",
                  answer: "Treatment times vary depending on the procedure. Routine cleanings take about 60 minutes, while more complex procedures like root canals or implants may require multiple appointments."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${openFAQ[index] ? 'transform rotate-180' : ''
                        }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openFAQ[index] && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-cyan-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule your dental consultation today and take the first step towards optimal oral health and a confident smile
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a target='_blank' href={`https://gbooksindia.in?CID=${COMPANY_ID}`} className="bg-white text-primary-600 px-8 py-4 rounded-full hover:shadow-xl transition-all font-semibold text-lg">
              Book Appointment
            </a>
            <a href="tel:+91 9674305430
" className="bg-white/20 backdrop-blur text-white border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-primary-600 transition-all font-semibold text-lg">
              Emergency: +91-96743-05430

            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}