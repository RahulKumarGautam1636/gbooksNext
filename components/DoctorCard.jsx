'use client';
import React, { useState } from 'react';
import {
  Eye, Calendar, Star, Clock, MapPin, Phone, Award,
  GraduationCap, Stethoscope, Users, ChevronLeft,
  ChevronRight, Filter, Search, Heart, MessageCircle,
  Video, Building, DollarSign, CheckCircle, X,
  User, AlertCircle
} from 'lucide-react';

const DoctorCards = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDate, setSelectedDate] = useState('22/08/2025');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [selectedDateSlot, setSelectedDateSlot] = useState(23);

  const doctors = [
    {
      id: 1,
      name: 'DR. ROHIT KUMAR',
      specialty: 'Neurologist',
      degree: 'MBBS',
      availableSlots: 8,
      hospital: 'XYZ Multispeciality Hospital',
      location: 'HAZRA ROAD'
    },
    {
      id: 2,
      name: 'DR. KISNANDU PADDER MAITY',
      specialty: 'Orthopaedic',
      degree: 'MBBS,MD',
      availableSlots: 5,
      hospital: 'XYZ Multispeciality Hospital',
      location: 'HAZRA ROAD'
    },
    {
      id: 3,
      name: 'DR. ROHAN KUMAR',
      specialty: 'Neurologist',
      degree: 'MBBS, MS',
      availableSlots: 10,
      hospital: 'Apollo Hospitals',
      location: 'Canal Circular Road'
    },
    {
      id: 4,
      name: 'Dr. S Roy',
      specialty: 'Consultant General Physician',
      degree: 'MBBS',
      availableSlots: 12,
      hospital: 'Fortis Hospital',
      location: 'EM Bypass'
    },
    {
      id: 5,
      name: 'SWAPNA',
      specialty: 'General Physician',
      degree: 'M.B.B.S',
      availableSlots: 7,
      hospital: 'Ruby General Hospital',
      location: 'Kasba'
    }
  ];

  const timeSlots = [
    { time: '04:00 PM - 04:20 PM', available: true },
    { time: '04:20 PM - 04:40 PM', available: true },
    { time: '04:40 PM - 05:00 PM', available: true },
    { time: '05:00 PM - 05:20 PM', available: true },
    { time: '05:20 PM - 05:40 PM', available: false },
    { time: '05:40 PM - 06:00 PM', available: true },
    { time: '06:00 PM - 06:20 PM', available: true },
    { time: '06:20 PM - 06:40 PM', available: false },
    { time: '06:40 PM - 07:00 PM', available: true },
    { time: '07:00 PM - 07:20 PM', available: true },
  ];

  const dateSlots = [
    { date: 23, day: 'Aug', dayName: 'Fri', available: true },
    { date: 25, day: 'Aug', dayName: 'Mon', available: true },
    { date: 27, day: 'Aug', dayName: 'Wed', available: true },
  ];

  const itemsPerPage = 6;
  const totalPages = Math.ceil(doctors.length / itemsPerPage);

  const DoctorAvatar = ({ name }) => {
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);
    return (
      <div className="w-10 h-10 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center shadow-md">
        <span className="text-white text-sm font-bold">{initials}</span>
      </div>
    );
  };

  const handleBookClick = (doctor) => {
    setSelectedDoctor(doctor);
    setShowBookingModal(true);
    setSelectedTimeSlot(null);
    setSelectedDateSlot(23);
  };

  const handleNextClick = () => {
    if (selectedTimeSlot) {
      alert(`Appointment booked with ${selectedDoctor.name} at ${selectedTimeSlot}`);
      setShowBookingModal(false);
      setSelectedTimeSlot(null);
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Available Doctors on <span className="text-secondary-600">{selectedDate}</span>
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          {doctors.length} doctors found
        </p>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className="rounded-2xl border border-white/30 bg-white/40 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:bg-white/55 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300"
          >
            <div className="p-2.5">
              {/* Views/Slots Counter */}
              <div className="flex justify-end mb-1.5">
                <div className="flex items-center gap-1 text-gray-700/80 text-[10px]">
                  <span>Slots:</span>
                  <span className="font-semibold">{doctor.availableSlots}</span>
                  <Eye className="h-2.5 w-2.5" />
                </div>
              </div>

              {/* Doctor Info */}
              <div className="flex items-center gap-2">
                <DoctorAvatar name={doctor.name} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-xs truncate drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">{doctor.name}</h3>
                  <p className="text-gray-700/90 text-[10px] truncate">{doctor.specialty}</p>
                  <p className="text-gray-600/90 text-[10px]">{doctor.degree}</p>
                </div>
              </div>

              {/* Action Buttons (glassy) */}
              <div className="flex gap-1.5 mt-2">
                <button className="flex-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all duration-200 bg-white/40 text-secondary-700 hover:bg-white/70 backdrop-blur-md border border-secondary-300">
                  VIEW
                </button>
                <button onClick={() => handleBookClick(doctor)} className="flex-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all duration-200 bg-secondary-500/90 text-white hover:bg-secondary-600">
                  BOOK
                </button>
              </div>

              {/* Quick Links */}
              {/* <div className="flex gap-0.5 mt-2 pt-2 border-t border-white/40">
                {['Clinics', 'Stories', 'Consult', 'Reviews'].map((link, idx) => (
                  <React.Fragment key={link}>
                    {idx > 0 && <div className="w-px bg-white/40" />}
                    <button className="flex-1 text-[9px] font-medium text-secondary-700 hover:bg-white/50 py-0.5 rounded transition backdrop-blur-sm">
                      {link}
                    </button>
                  </React.Fragment>
                ))}
              </div> */}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {/* <div className="mt-6 flex justify-center">
        <div className="bg-white rounded-lg shadow-sm px-4 py-2 border border-gray-200">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 text-gray-600 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="text-sm text-gray-600 px-2">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 text-gray-600 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div> */}
      <div className="mt-3 bg-white rounded-lg shadow-sm p-2 border border-gray-200 w-[30%] justify-end">
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-gray-600">
            Page {currentPage} of {totalPages}
          </p>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1 text-xs text-gray-600 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>

            {[...Array(Math.min(3, totalPages))].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx + 1)}
                className={`w-6 h-6 rounded text-[10px] font-medium transition
                  ${currentPage === idx + 1
                    ? 'bg-secondary-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {idx + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1 text-xs text-gray-600 bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedDoctor && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Book Appointment</h2>
              <button
                onClick={() => setShowBookingModal(false)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-white" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              {/* Doctor Info Card */}
              <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-200">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center shadow-lg">
                    <User className="h-8 w-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900">{selectedDoctor.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Stethoscope className="h-4 w-4 text-secondary-600" />
                      <span className="text-sm text-secondary-600 font-medium">{selectedDoctor.specialty}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <GraduationCap className="h-4 w-4 text-slate-500" />
                      <span className="text-sm text-slate-600">{selectedDoctor.degree}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hospital Location */}
              <div className="bg-secondary-50 rounded-xl p-4 mb-6 border border-secondary-200">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg">
                    <Building className="h-5 w-5 text-secondary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{selectedDoctor.hospital}</h4>
                    <p className="text-sm text-slate-600">{selectedDoctor.location}</p>
                  </div>
                </div>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-700 mb-3">Select Date</h4>
                <div className="flex gap-3">
                  {dateSlots.map((slot) => (
                    <button
                      key={slot.date}
                      onClick={() => setSelectedDateSlot(slot.date)}
                      className={`flex gap-2 p-2 rounded-xl border-2 transition-all ${selectedDateSlot === slot.date
                          ? 'bg-secondary-600 border-secondary-600 text-white shadow-lg'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-secondary-300'
                        }`}
                    >
                      <div className="text-2xl font-bold flex items-center">{slot.date}</div>
                      <div className="text-xs flex flex-col justify-center items-center">
                        {slot.day}
                        <br />
                        {slot.dayName}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slot Status */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    <span className="text-xs text-slate-600">In Time</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3 text-slate-400" />
                    <span className="text-xs text-slate-600">Out Time</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-3 bg-secondary-500 rounded-full"></div>
                  <span className="text-sm font-semibold text-secondary-600">Available</span>
                </div>
              </div>

              {/* Time Slots Grid */}
              <div className="mb-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {timeSlots.map((slot, index) => (
                    <button
                      key={index}
                      onClick={() => slot.available && setSelectedTimeSlot(slot.time)}
                      disabled={!slot.available}
                      className={`p-3 rounded-lg text-sm font-medium transition-all ${selectedTimeSlot === slot.time
                          ? 'bg-secondary-600 text-white shadow-md'
                          : slot.available
                            ? 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-50'
                        }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selection Info */}
              <div className="bg-amber-50 rounded-lg p-3 flex items-center gap-2 border border-amber-200">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <p className="text-sm text-amber-800">
                  {selectedTimeSlot
                    ? `Selected: ${selectedTimeSlot} on ${selectedDateSlot} Aug`
                    : 'Select a time slot for Appointment.'}
                </p>
              </div>

              {/* Additional Services */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="h-4 w-4 text-slate-600" />
                    <span className="text-xs font-semibold text-slate-700">PHYSICIAN (DIABETES,THYROID,HYPER...)</span>
                  </div>
                  <p className="text-xs text-slate-500">Consultation available</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Stethoscope className="h-4 w-4 text-slate-600" />
                    <span className="text-xs font-semibold text-slate-700">Gastroenterologist</span>
                  </div>
                  <p className="text-xs text-slate-500">Specialist consultation</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
              <button
                onClick={handleNextClick}
                disabled={!selectedTimeSlot}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${selectedTimeSlot
                    ? 'bg-secondary-600 hover:bg-secondary-700 text-white shadow-lg'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
              >
                NEXT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCards;