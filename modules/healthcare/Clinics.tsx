'use client';
import React from 'react';
import { Link } from '@/lib/router';
import { MapPin, Phone, Clock, Star, Search, SlidersHorizontal, ArrowRight, Building2, Stethoscope } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { srcUrl } from '@/constants';

let demoClinic = {
  id: 8,
  name: "XYZ Women & Child Center",
  address: "Ballygunge Circular Road, Kolkata",
  phone: "+91 800 555 6666",
  timing: "09:00 AM - 08:00 PM",
  rating: 4.9,
  reviews: 620,
  specialties: ["Gynecology", "Pediatrics", "Vaccination"],
  isMain: false,
  image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop"
}

export default function Clinics() {
  const clinics = [
    {
      id: 1,
      name: "XYZ Main Hospital & OPD",
      address: "Sector 5, Salt Lake City, Kolkata",
      phone: "+91 800 123 4567",
      timing: "Open 24/7",
      rating: 4.9,
      reviews: 1240,
      specialties: ["Cardiology", "Neurology", "Orthopedics", "Emergency"],
      isMain: true,
      image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "XYZ Care Clinic - New Town",
      address: "Action Area 1, New Town, Kolkata",
      phone: "+91 800 111 2222",
      timing: "08:00 AM - 09:00 PM",
      rating: 4.7,
      reviews: 450,
      specialties: ["General Medicine", "Pediatrics", "Dentistry"],
      isMain: false,
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "XYZ Diagnostics & Wellness",
      address: "Park Street, Central Kolkata",
      phone: "+91 800 333 4444",
      timing: "07:00 AM - 08:00 PM",
      rating: 4.8,
      reviews: 890,
      specialties: ["Pathology", "Radiology", "Health Checkups"],
      isMain: false,
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "XYZ Women & Child Center",
      address: "Ballygunge Circular Road, Kolkata",
      phone: "+91 800 555 6666",
      timing: "09:00 AM - 08:00 PM",
      rating: 4.9,
      reviews: 620,
      specialties: ["Gynecology", "Pediatrics", "Vaccination"],
      isMain: false,
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 5,
      name: "XYZ Main Hospital & OPD",
      address: "Sector 5, Salt Lake City, Kolkata",
      phone: "+91 800 123 4567",
      timing: "Open 24/7",
      rating: 4.9,
      reviews: 1240,
      specialties: ["Cardiology", "Neurology", "Orthopedics", "Emergency"],
      isMain: true,
      image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 6,
      name: "XYZ Care Clinic - New Town",
      address: "Action Area 1, New Town, Kolkata",
      phone: "+91 800 111 2222",
      timing: "08:00 AM - 09:00 PM",
      rating: 4.7,
      reviews: 450,
      specialties: ["General Medicine", "Pediatrics", "Dentistry"],
      isMain: false,
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 7,
      name: "XYZ Diagnostics & Wellness",
      address: "Park Street, Central Kolkata",
      phone: "+91 800 333 4444",
      timing: "07:00 AM - 08:00 PM",
      rating: 4.8,
      reviews: 890,
      specialties: ["Pathology", "Radiology", "Health Checkups"],
      isMain: false,
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 8,
      name: "XYZ Women & Child Center",
      address: "Ballygunge Circular Road, Kolkata",
      phone: "+91 800 555 6666",
      timing: "09:00 AM - 08:00 PM",
      rating: 4.9,
      reviews: 620,
      specialties: ["Gynecology", "Pediatrics", "Vaccination"],
      isMain: false,
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const companiesList = useSelector((i: RootState) => i.companies.list);
  
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-3">
              <Building2 className="w-3.5 h-3.5" />
              <span>Our Network</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              Find a clinic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">near you</span>
            </h1>
            <p className="text-sm text-slate-500 font-light">
              Access world-class healthcare facilities, expert doctors, and advanced diagnostics.
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 relative z-20 mb-8">
        <div className="bg-white rounded-xl shadow-md shadow-slate-200/50 p-1.5 flex flex-col md:flex-row gap-1.5 border border-slate-100">
          <div className="flex-1 flex items-center px-3 bg-slate-50 rounded-lg border border-transparent focus-within:border-cyan-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-500/10 transition-all">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search clinic or specialty..." 
              className="w-full bg-transparent py-2 outline-none text-slate-700 placeholder-slate-400 text-sm font-medium"
            />
          </div>
          <div className="flex-[0.5] flex items-center px-3 bg-slate-50 rounded-lg border border-transparent focus-within:border-cyan-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-500/10 transition-all hidden md:flex">
            <MapPin className="w-4 h-4 text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Location" 
              className="w-full bg-transparent py-2 outline-none text-slate-700 placeholder-slate-400 text-sm font-medium"
            />
          </div>
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="md:hidden">Filters</span>
          </button>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {companiesList.map((clinic) => (<ClinicCard key={clinic.CompanyId} clinic={clinic} />))}
        </div>
      </div>
    </div>
  );
}

export const ClinicCard = ({ clinic }: any) => {
  return (
    <div className="group bg-white rounded-xl p-3 shadow-sm hover:shadow-md border border-slate-100 transition-all duration-200 flex flex-row gap-3">
      
      <div className="relative w-28 sm:w-32 flex-shrink-0 rounded-lg overflow-hidden self-stretch min-h-[120px]">
        <img 
          src={`${srcUrl}/Content/CompanyLogo/${clinic.LogoUrl}`} 
          onError={({ currentTarget }) => {
            currentTarget.onerror = null;                                   // prevents looping
            currentTarget.src = '/img/logo/opd2.png';
          }}
          alt={clinic.COMPNAME} 
          className="absolute inset-0 w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
        
        <div className="absolute bottom-1.5 left-1.5 flex items-center gap-0.5 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          <span className="text-[11px] font-bold text-slate-800"> 4.9</span>
        </div>
      </div>

      <div className="flex-grow flex flex-col min-w-0 justify-between py-0.5">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-cyan-600 transition-colors">
              {clinic.COMPNAME}
            </h3>
            {/* {false && (
              <span className="flex-shrink-0 bg-blue-50 text-blue-600 text-[9px] font-bold px-1.5 py-0.5 rounded border border-blue-100">
                Main
              </span>
            )} */}
          </div>
          
          <div className="flex flex-col gap-1.5 mb-2">
            <div className="flex items-start gap-1.5 text-slate-500">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-slate-400 mt-0.5" />
              <p className="text-[11px] leading-snug">{clinic.ADDRESS}</p>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <Clock className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
              <p className="text-[11px]">{demoClinic.timing}</p>
            </div>
            <div className="flex items-center gap-1.5 text-slate-800 font-semibold">
              <Phone className="w-3.5 h-3.5 flex-shrink-0 text-cyan-500" />
              <p className="text-[11px]">{demoClinic.phone}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mb-2">
            {demoClinic.specialties.slice(0, 2).map((spec, idx) => (
              <span key={idx} className="bg-slate-50 text-slate-600 border border-slate-100 text-[10px] px-1.5 py-0.5 rounded-sm font-medium flex items-center gap-1">
                <Stethoscope className="w-2.5 h-2.5 text-cyan-500" />
                {spec}
              </span>
            ))}
            {demoClinic.specialties.length > 2 && (
              <span className="bg-slate-50 text-slate-500 border border-slate-100 text-[10px] px-1.5 py-0.5 rounded-sm font-medium">
                +{demoClinic.specialties.length - 2}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <Link 
            to={`/clinics/${encodeURIComponent(clinic.EncCompanyId)}`}
            className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold py-1.5 rounded-md transition-colors text-[11px] flex items-center justify-center border border-slate-100"
          >
            Details
          </Link>
          <Link to={`/investigation/${encodeURIComponent(clinic.EncCompanyId)}`} className="flex-[1.2] bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-1.5 rounded-md transition-colors text-[11px] shadow-sm shadow-cyan-500/20 flex items-center justify-center gap-1.5">
            Book <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  )
}