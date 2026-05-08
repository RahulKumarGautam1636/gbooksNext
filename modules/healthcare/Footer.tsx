'use client';
import React from 'react';
import { Activity, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

// --- Custom Social Icons (Since Lucide removed brand icons) ---
const FacebookIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 font-sans pt-16 pb-8 border-t-4 border-cyan-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
                <Activity className="text-blue-600 w-6 h-6" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Gbooks
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Providing world-class healthcare services, instant consultations, and comprehensive diagnostic facilities all under one roof. Your health, our priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-colors">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-colors">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-colors">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-colors">
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* For Patients */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">For Patients</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Search for Doctors</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Search for Clinics</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Search for Hospitals</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Book Diagnostic Tests</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Read Health Articles</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> About Us</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Contact Us</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Careers</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Privacy Policy</a></li>
              <li><a href="#" className="text-sm hover:text-cyan-400 transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-400">123 Healthcare Avenue, Sector 5, Salt Lake City, Kolkata, WB 700091</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                <span className="text-sm text-slate-400">+91 800 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-500 flex-shrink-0" />
                <span className="text-sm text-slate-400">support@xyzhospital.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            Copyright © {currentYear}, XYZ Multispeciality Hospital. All rights reserved.
          </p>
          <div className="flex gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mastercard_2019_logo.svg/1200px-Mastercard_2019_logo.svg.png" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  );
}