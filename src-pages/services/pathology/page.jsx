'use client';
// pages/services/pathology.js
"use client"
import Layout from '../../../components/Layout';
import Link from 'next/link';
import { useState } from 'react';
import { Activity, Clock, Users, UserCheck, Shield, DollarSign } from 'lucide-react';
import { COMPANY_ID } from '../../../constants/constants';

export default function Pathology() {
  const [selectedService, setSelectedService] = useState('all');
  const [openFAQ, setOpenFAQ] = useState({});

  const toggleFAQ = (index) => {
    setOpenFAQ(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const services = [
    {
      id: 1,
      title: "Complete Blood Count (CBC)",
      category: "routine",
      description: "Comprehensive blood analysis to evaluate overall health and detect various disorders",
      features: [
        "White blood cell count",
        "Red blood cell analysis",
        "Platelet count evaluation",
        "Hemoglobin measurement"
      ],
      price: "Starting from ₹299",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Diabetes Monitoring Panel",
      category: "diabetes",
      description: "Comprehensive diabetes screening and monitoring tests for effective management",
      features: [
        "Fasting blood glucose",
        "HbA1c (glycated hemoglobin)",
        "Post-meal glucose test",
        "Insulin level assessment"
      ],
      price: "Starting from ₹899",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Lipid Profile Assessment",
      category: "cardiac",
      description: "Complete cholesterol and lipid analysis for cardiovascular health evaluation",
      features: [
        "Total cholesterol measurement",
        "HDL and LDL cholesterol",
        "Triglyceride levels",
        "Cardiovascular risk assessment"
      ],
      price: "Starting from ₹599",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      id: 4,
      title: "Liver Function Tests",
      category: "organ",
      description: "Comprehensive liver health assessment through specialized biochemical markers",
      features: [
        "ALT and AST enzyme levels",
        "Bilirubin measurement",
        "Albumin and protein tests",
        "Alkaline phosphatase analysis"
      ],
      price: "Starting from ₹799",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      id: 5,
      title: "Thyroid Function Panel",
      category: "hormone",
      description: "Complete thyroid hormone evaluation for metabolic health assessment",
      features: [
        "TSH hormone measurement",
        "T3 and T4 levels",
        "Free T3 and Free T4",
        "Thyroid antibody testing"
      ],
      price: "Starting from ₹1,199",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    },
    {
      id: 6,
      title: "Cancer Markers Screening",
      category: "oncology",
      description: "Advanced tumor marker testing for early cancer detection and monitoring",
      features: [
        "PSA for prostate screening",
        "CA 125 for ovarian cancer",
        "AFP for liver cancer",
        "CEA for colorectal cancer"
      ],
      price: "Starting from ₹2,499",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: 7,
      title: "Infectious Disease Testing",
      category: "microbiology",
      description: "Comprehensive testing for bacterial, viral, and parasitic infections",
      features: [
        "Blood culture analysis",
        "Viral infection markers",
        "Bacterial sensitivity testing",
        "Parasitic examination"
      ],
      price: "Starting from ₹1,299",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      id: 8,
      title: "Comprehensive Health Checkup",
      category: "wellness",
      description: "Complete health assessment package combining multiple diagnostic tests",
      features: [
        "Full blood panel analysis",
        "Organ function assessment",
        "Vitamin and mineral levels",
        "Comprehensive health report"
      ],
      price: "Starting from ₹3,999",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    }
  ];

  const categories = [
    { id: 'all', name: 'All Tests' },
    { id: 'routine', name: 'Routine Tests' },
    { id: 'diabetes', name: 'Diabetes Care' },
    { id: 'cardiac', name: 'Heart Health' },
    { id: 'organ', name: 'Organ Function' },
    { id: 'hormone', name: 'Hormones' },
    { id: 'oncology', name: 'Cancer Screening' },
    { id: 'microbiology', name: 'Infections' },
    { id: 'wellness', name: 'Health Packages' }
  ];

  const filteredServices = selectedService === 'all' 
    ? services 
    : services.filter(service => service.category === selectedService);

  const benefits = [
    {
      title: "Advanced Technology",
      description: "State-of-the-art laboratory equipment ensuring precise and reliable results",
      icon: <Shield className="w-12 h-12 text-white" />
    },
    {
      title: "Qualified Pathologists",
      description: "Expert pathologists and laboratory technicians with extensive experience",
      icon: <UserCheck className="w-12 h-12 text-white" />
    },
    {
      title: "Quick Results",
      description: "Fast turnaround times with most results available within 24-48 hours",
      icon: <Clock className="w-12 h-12 text-white" />
    },
    {
      title: "Home Collection",
      description: "Convenient sample collection services available at your doorstep",
      icon: <Activity className="w-12 h-12 text-white" />
    },
    {
      title: "Quality Assurance",
      description: "Rigorous quality control measures ensuring accurate diagnostic results",
      icon: <Users className="w-12 h-12 text-white" />
    },
    {
      title: "Affordable Pricing",
      description: "Competitive pricing with comprehensive health packages and discounts",
      icon: <DollarSign className="w-12 h-12 text-white" />
    }
  ];

  const process = [
    {
      step: 1,
      title: "Book Your Test",
      description: "Schedule your laboratory test online or visit our collection center"
    },
    {
      step: 2,
      title: "Sample Collection",
      description: "Professional sample collection at our lab or your preferred location"
    },
    {
      step: 3,
      title: "Laboratory Analysis",
      description: "Advanced testing procedures conducted by qualified professionals"
    },
    {
      step: 4,
      title: "Results Delivery",
      description: "Receive detailed reports with expert interpretation and recommendations"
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
                <Activity className="w-4 h-4 mr-2" />
                Precision Diagnostics
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Advanced <span className="bg-gradient-to-r from-primary-600 to-cyan-500 bg-clip-text text-transparent">Pathology</span> Services
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Experience accurate and reliable diagnostic testing with our comprehensive pathology services. From routine blood tests to specialized screenings, we provide precise results to support your healthcare decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {/* <Link href="/consult" className="bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all text-center font-semibold text-lg">
                  Book Lab Test
                </Link> */}
                <a target='_blank' href={`https://gbooksindia.in?CID=${COMPANY_ID}`} className="bg-gradient-to-r from-primary-600 to-cyan-500 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all text-center font-semibold text-lg">
                 Book Lab Test
              </a>
                <a href="tel:+91 9674305430" className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl hover:bg-primary-50 transition-all text-center font-semibold text-lg flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Home Collection
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-3xl transform rotate-3 opacity-20 blur-2xl"></div>
              <img 
                src="https://t4.ftcdn.net/jpg/02/11/15/41/240_F_211154165_b9TAed2kFfANNvFhk4gTz9wjBKCrMNVF.jpg" 
                alt="Modern Pathology Laboratory" 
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
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedService === category.id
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
              Our Diagnostic Tests
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive laboratory testing services powered by advanced technology and expert analysis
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
                  {/* <Link 
                    href="/consult"
                    className="text-primary-600 hover:text-primary-700 font-medium flex items-center group"
                  >
                    Book Test
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link> */}
                  <a target='_blank' href={`https://gbooksindia.in?CID=${COMPANY_ID}`} className="text-primary-600 hover:text-primary-700 font-medium flex items-center group">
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

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Laboratory?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience excellence in diagnostic testing with our commitment to accuracy and patient care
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
              Your Testing Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple and efficient laboratory testing process designed for your convenience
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
                  question: "How should I prepare for laboratory tests?",
                  answer: "Preparation requirements vary depending on the specific test. Some tests require fasting for 8-12 hours, while others have no special requirements. We will provide detailed preparation instructions when you book your test."
                },
                {
                  question: "How long does it take to receive test results?",
                  answer: "Most routine tests are completed within 24-48 hours. Complex specialized tests may take 3-5 business days. We offer urgent processing for critical cases, and results are available through our online portal or mobile app."
                },
                {
                  question: "Do you offer home sample collection services?",
                  answer: "Yes, we provide convenient home collection services for most laboratory tests. Our trained phlebotomists will visit your location at your preferred time to collect samples safely and professionally."
                },
                {
                  question: "Are your laboratory results accurate and reliable?",
                  answer: "Our laboratory maintains the highest standards of quality assurance with regular calibration of equipment, participation in external quality assessment programs, and adherence to international laboratory standards."
                },
                {
                  question: "Can I book tests online?",
                  answer: "Yes, you can easily book laboratory tests through our website or mobile application. You can also call our customer service team for assistance with test selection and scheduling."
                },
                {
                  question: "Do you accept insurance for laboratory tests?",
                  answer: "We accept most major health insurance plans. Our billing team will verify your coverage and help you understand any out-of-pocket costs before testing. We also offer competitive self-pay rates."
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
                      className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                        openFAQ[index] ? 'transform rotate-180' : ''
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
            Ready to Get Your Health Insights?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Book your laboratory tests today and receive accurate diagnostic results to support your healthcare journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Link href="/consult" className="bg-white text-primary-600 px-8 py-4 rounded-full hover:shadow-xl transition-all font-semibold text-lg">
              Book Tests Now
            </Link> */}

            <a target='_blank' href={`https://gbooksindia.in?CID=${COMPANY_ID}`} className="bg-white text-primary-600 px-8 py-4 rounded-full hover:shadow-xl transition-all font-semibold text-lg">
                Book Tests Now
              </a>
            <a href="tel:+91 9674305430" className="bg-white/20 backdrop-blur text-white border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-primary-600 transition-all font-semibold text-lg">
              Home Collection: +91-96743-05430
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}