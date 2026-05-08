'use client';
import React from 'react';
import { MapPin, Phone, ChevronRight } from 'lucide-react';
import { srcUrl } from '@/constants';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export default function Footer() {
  const compInfo = useSelector((i: RootState) => i.company.info)
  return (
    <footer className="bg-[#0B5F85] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex justify-start">
              <img 
                src={`${srcUrl}/Content/CompanyLogo/${compInfo.LogoUrl}`} 
                onError={({ currentTarget }) => {
                  currentTarget.onerror = null;                                   // prevents looping
                  currentTarget.src = '/img/logo/opd2.png';
                }}
                className='max-h-14 rounded'
              />
            </div>
            <h2 className='font-semibold mt-4'>{compInfo.COMPNAME}</h2>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">For Patients</h3>
            <ul className="space-y-2">
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Search for Doctors</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Login</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Register</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Booking</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Patient Dashboard</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">For Doctors</h3>
            <ul className="space-y-2">
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Appointments</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Login</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Register</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Doctor Dashboard</a>
              </li>
              <li className="flex items-center hover:text-gray-200 transition-colors">
                <ChevronRight className="w-4 h-4 mr-2" />
                <a href="#" className="text-sm">Privacy Policy</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-sm">{compInfo.ADDRESS}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 flex-shrink-0" />
                <a href={`tel:+91${compInfo.CONTACT1}`} className="text-sm hover:text-gray-200 transition-colors">
                  +91 {compInfo.CONTACT1}
                </a>
                {compInfo.CONTACT2 && <a href={`tel:+91${compInfo.CONTACT2}`} className="text-sm hover:text-gray-200 transition-colors">
                  &nbsp;&nbsp;&nbsp;/&nbsp;&nbsp; +91 {compInfo.CONTACT2}
                </a>}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-sm">
            <a href="#" className="hover:text-gray-200 transition-colors">Terms and Conditions</a>
            <span className="hidden sm:inline">|</span>
            <a href="#" className="hover:text-gray-200 transition-colors">Policy</a>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span>Powered by</span>
            <div className="bg-white rounded px-2 py-1">
                <img src="img/logo/612.jpeg" className='max-h-7 rounded' />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}