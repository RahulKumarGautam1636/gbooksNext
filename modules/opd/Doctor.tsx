// @ts-nocheck
'use client';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock, Globe, Phone, Share2, Star, Calendar, Award, GraduationCap, Stethoscope, Users, MessageCircle, ThumbsUp, Building, Mail, Video, ChevronDown, Home, Shield, Heart, Activity, BookOpen, Briefcase, CheckCircle, TrendingUp, Zap, UserCheck, X, User, Edit2, Plus, Trash2, CreditCard, PhoneCall, Hospital, CircleDot } from 'lucide-react';
import { useParams } from '@/lib/router';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { baseUrl, defaultId } from '@/constants';
import { useDept, getFrom, GridLoader, NoItems, uType } from '@/components/utils';
import { setAppnData, setModal } from '@/store/slices/slices';

const DoctorProfile = () => {
    const [selectedDate2, setSelectedDate2] = useState(22);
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
    const timeSlots = selectedDate2 === 22 ? [] : [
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

// NEW WORK --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    const { id } = useParams();
    const [doctorData, setDoctorData] = useState({loading: true, data: [], err: {status: false, msg: ''}});
    // const user = useSelector((i: RootState) => i.user)
    const selectedCompany = useSelector((i: RootState) => i.companies.selected)
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn)
    const { deptId } = useDept('OPD')[0]; 

    useEffect(() => {
        getDoctorData(selectedCompany.EncCompanyId, id, deptId);
    }, [selectedCompany.EncCompanyId, id, deptId])

    const getDoctorData = async (companyCode: string, docId: string, catId: number) => {
        if (!companyCode || !catId) return;
        // companyCode = compCode === defaultId ? zero : compCode;
        const res = await getFrom(`${baseUrl}/api/Values/GetSpecificDoctors?CID=${companyCode}&DID=${docId}&CatId=${catId}`, {}, setDoctorData);
        if (res) {
            setTimeout(() => {
            setDoctorData(res);  
            }, 1000)
        }                                                                                                   
    }  

    const doctor = doctorData.data.length ? doctorData.data[0] : {}

    // BOOKING ---------------------------------------------------------------------------------------------------------------
    const [dateTabsList, setDateTabsList] = useState({loading: true, data: [], err: {status: false, msg: ''}});
    const [dateSlotsList, setDateSlotsList] = useState({loading: true, data: [], err: {status: false, msg: ''}});
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedSlot, setSelectedSlot] = useState({ AppointDate: '', AppTime: '', TimeSlotId: null, companyId: '' });
    const compCode = useSelector((i: RootState) => i.compCode);
    useEffect(() => {
        if (!selectedCompany.EncCompanyId || !doctor.PartyCode) return;
        getDateTabsList(selectedCompany.EncCompanyId, doctor.PartyCode, selectedDate);
        // return () => {                                                               
        //     setBookingData({ AppointDate: '', AppTime: '', TimeSlotId: null })
        //     setDateSlotsList({loading: true, data: [], err: {status: false, msg: ''}});                                                                                                  
        // }                                                                              
    },[doctor.PartyCode, selectedCompany.EncCompanyId]) 

    async function getDateTabsList(companyCode: string, doctorId: number, choosenDate: string) {

        const res = await getFrom(`${baseUrl}/api/AppSchedule/Get?CID=${companyCode}&DID=${doctorId}`, {}, setDateTabsList);
        if (res) {
            setTimeout(() => {
                setDateTabsList(res);
                if (doctor.PartyCode) {
                    if (!res.data.length) {
                        setDateSlotsList({loading: false, data: [], err: {status: false, msg: ''}}); 
                        return;
                    }
                    let isDateAvailable = res.data.find((i: any) => i.SDateStr === choosenDate);            
                    if (isDateAvailable) {
                        getDateSlotsList(doctor.PartyCode, choosenDate);
                    } else {
                        setSelectedDate(res.data[0]?.SDateStr);
                        getDateSlotsList(doctor.PartyCode, res.data[0]?.SDateStr || '');          // Pass first received tab Date (SDateStr) only if it't exist to make a new request for app slots.
                    }                                                                                  // At initial render we don't have any dateTabsList and sDateStr hence replace it with empty strings.
                }  
            },500)                                                                             
        }
    } 

    async function getDateSlotsList(docId: number, sDate: string) {
        if (docId !== null) {         
          const res = await getFrom(`${baseUrl}/api/AppSchedule/Get?CID=${selectedCompany.EncCompanyId}&DID=${docId}&FDate=${sDate}&TDate=${sDate}`, {}, setDateSlotsList);
          if (res) {
            setTimeout(() => {
              setDateSlotsList(res);
            }, 1000);
          }
        } 
    } 

    console.log(dateTabsList, dateSlotsList, selectedSlot);
    const dispatch = useDispatch()

    const handleDateChange = (i: any) => {
        setSelectedDate(i.SDateStr);
        getDateSlotsList(doctor.PartyCode, i.SDateStr); 
        selectSlot('', '', '', '');
    }

    const selectSlot = (AutoId, SDateStr, SInTimeStr, EncCompanyId) => {
        setSelectedSlot(pre => ({...pre, AppointDate: SDateStr, AppTime: SInTimeStr, TimeSlotId: AutoId, companyId: EncCompanyId }))
    }
    
    const handleBooking = () => {
        if (!selectedSlot.TimeSlotId) return alert('Please select a Time Slot.')
        if (!isLoggedIn) return dispatch(setModal({ name: "LOGIN", state: true, data: { type: uType.PATIENT } }))
        let docData = {
            selectedAppnDate: selectedDate ? selectedDate : '', 
            docCompId: selectedCompany.EncCompanyId,
            doctor: doctor,
            slot: selectedSlot
        }
        dispatch(setAppnData(docData))
        dispatch(setModal({name: 'BOOK_OPD', state: true}))
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Enhanced Header */}
            {/* <div className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-14 sm:h-16">
                        <div className="flex items-center space-x-1 sm:space-x-2 text-sm">
                            <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                                <Home className="h-4 w-4 text-slate-600" />
                            </button>
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                            <span className="text-slate-600 hidden sm:inline">Apollo Doctors</span>
                            <ChevronRight className="h-4 w-4 text-slate-400 hidden sm:inline" />
                            <span className="text-white font-semibold">{doctor.Name}</span>
                        </div>
                        <button className="flex items-center space-x-2 px-3 py-1.5 text-secondary-600 hover:bg-secondary-50 rounded-lg transition-all">
                            <Share2 className="h-5 w-5" />
                            <span className="hidden sm:inline text-sm font-semibold uppercase tracking-wide">Share</span>
                        </button>
                    </div>
                </div>
            </div> */}

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
                    {/* Left Column - Doctor Info */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Enhanced Doctor Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                             {doctorData.loading ? <GridLoader count={1} containerClass='mb-6'/> :
                             <>
                            <div className="bg-gradient-to-r to-secondary-500 from-primary-600 h-[7rem] relative">
                                <div className="absolute inset-0 bg-black/10"></div>
                                <div className="absolute top-4 right-4 flex items-center gap-2">
                                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full flex items-center gap-1">
                                        <Shield className="h-3 w-3" />
                                        Verified
                                    </span>
                                </div>
                            </div>
                            <div className="px-4 sm:px-6 pb-6 -mt-16 relative z-auto">
                                <div className="flex flex-col items-center sm:items-start sm:flex-row gap-4">
                                    {/* Enhanced Doctor Image */}
                                    <img src={doctor.PhotoUrl ? doctor.PhotoUrl : '/img/opd/doctor.jpg'} alt={'doctor'} className="max-h-40 max-w-40 md:max-h-48 md:max-w-48 rounded-lg border border-white/30 shadow-lg" />
                                    {/* <div className="flex-shrink-0 mx-auto sm:mx-0">
                                        <div className="w-32 h-32 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center relative overflow-hidden">
                                            <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                                                <svg className="w-20 h-20 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                                                </svg>
                                            </div>
                                            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-500 rounded-full border-3 border-white shadow-sm"></div>
                                        </div>
                                    </div> */}

                                    {/* Enhanced Doctor Details */}
                                    <div className="flex-1 text-center sm:text-left pt-4">
                                        <h1 className="text-2xl sm:text-3xl font-bold md:text-white text-black mb-6">{doctor.Name}</h1>

                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-4">
                                            <div className="flex items-center gap-1.5">
                                                <Activity className="h-4 w-4 text-secondary-600" />
                                                <span className="text-slate-700 font-semibold">{doctor.SpecialistDesc}</span>
                                            </div>
                                            <div className="h-4 w-px bg-slate-300"></div>
                                            {/* <div className="flex items-center gap-1.5">
                                                <Briefcase className="h-4 w-4 text-secondary-600" />
                                                <span className="text-slate-700 font-semibold">40+ Years</span>
                                            </div> */}
                                        </div>

                                        <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
                                            <span className="px-3 py-1.5 bg-secondary-50 border border-secondary-200 rounded-lg text-sm font-semibold text-secondary-700">
                                                {doctor.Qualification}
                                            </span>
                                            {/* <span className="px-3 py-1.5 bg-secondary-50 border border-secondary-200 rounded-lg text-sm font-semibold text-secondary-700">
                                                MS
                                            </span> */}
                                        </div>

                                        {/* Enhanced Rating */}
                                        {/* <div className="flex items-center justify-center sm:justify-start gap-3 mb-4">
                                            <div className="flex items-center gap-1 px-3 py-1.5 bg-amber-50 rounded-lg">
                                                <Star className="h-4 w-4 text-amber-500 fill-current" />
                                                <span className="font-bold text-slate-900">4.5</span>
                                            </div>
                                            <span className="text-sm text-slate-600">230 Patient Reviews</span>
                                            <div className="hidden sm:block h-4 w-px bg-slate-300"></div>
                                            <span className="hidden sm:inline text-sm text-slate-600">98% Recommend</span>
                                        </div> */}

                                        {/* Enhanced Info Pills */}
                                        <div className="flex flex-wrap gap-3">
                                            {/* <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
                                                <Clock className="h-4 w-4 text-secondary-600" />
                                                <span className="text-sm text-slate-700">Mon - Sun • 12:00 - 12:01</span>
                                            </div> */}
                                            {/* <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
                                                <Globe className="h-4 w-4 text-secondary-600" />
                                                <span className="text-sm text-slate-700">English • Hindi • Bangla</span>
                                            </div> */}
                                            <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
                                                <PhoneCall className="h-4 w-4 text-secondary-600" />
                                                <span className="text-sm text-slate-700">{doctor.RegMob1} {doctor.RegMob2 && '/ ' + doctor.RegMob2}</span>
                                            </div>
                                            <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
                                                <MapPin className="h-4 w-4 text-secondary-600" />
                                                <span className="text-sm text-slate-700">{doctor.Address1}, {doctor.StateDesc}</span>
                                            </div>
                                        </div>
                                        {doctor.Remarks && <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg mt-4">
                                            <CircleDot className="h-4 w-4 text-secondary-600" />
                                            <span className="text-sm text-slate-700">{doctor.Remarks}</span>
                                        </div>}
                                    </div>
                                </div>
                            </div></>}

                            {/* Enhanced Location Card */}
                            <div className="mx-4 sm:mx-6 mb-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2.5 bg-white rounded-xl border border-gray-200">
                                            <Hospital className="h-8 w-8 text-secondary-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 mb-1.5">{selectedCompany.COMPNAME}</h3>
                                            <p className="text-sm text-slate-600 leading-relaxed">{selectedCompany.ADDRESS}, {selectedCompany.StateDesc}</p>
                                            {/* <button className="mt-2 text-sm font-semibold text-secondary-600 hover:text-secondary-700 flex items-center gap-1">
                                                Get Directions
                                                <ChevronRight className="h-4 w-4" />
                                            </button> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Tabs Section */}
                        {/* <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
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
                        </div> */}
                    </div>

                    {/* Right Column - Enhanced Appointment Booking */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 sticky top-20">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-slate-900">Book Appointment</h2>
                                {dateSlotsList.data.length ? 
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Available</span>
                                :
                                <span className="px-3 py-1 bg-rose-100 text-rose-700 text-xs font-semibold rounded-full">Not Available</span>
                                }
                            </div>

                            {/* Hospital Selection */}
                            {compCode === defaultId && <div className="mb-6">
                                <label className="text-sm font-semibold text-slate-700 mb-2 block">Select Hospital</label>
                                <button className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-secondary-300 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white rounded-lg border border-gray-100">
                                                <Building className="h-7 w-7 text-secondary-600" />
                                            </div>
                                            <div className="text-left">
                                                <span className="text-sm font-semibold text-slate-900 block">XYZ Multispeciality Hospital</span>
                                                <span className="text-xs text-slate-500">Kolkata</span>
                                            </div>
                                        </div>
                                        <ChevronDown className="h-5 w-5 text-slate-400" />
                                    </div>
                                </button>
                            </div>}

                            {/* Date Selection */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <label className="text-sm font-semibold text-slate-700">Select Date</label>
                                    <div className="flex items-center gap-1">
                                        {/* <button className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                                            <ChevronLeft className="h-4 w-4 text-slate-600" />
                                        </button> */}
                                        {/* <span className="px-2 text-sm font-medium text-slate-700">Aug 2025</span> */}
                                        {/* <button className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                                            <ChevronRight className="h-4 w-4 text-slate-600" />
                                        </button> */}
                                    </div>
                                </div>
                                <div className="flex gap-3 overflow-auto p-1">
                                    {(() => {
                                        if (dateTabsList.loading) {
                                            return <GridLoader containerClass='w-full gap-3' classes='h-[50px] flex-1 rounded-lg' count={6} />
                                        } else if (!dateTabsList.data.length) {
                                            return <NoItems title='No slots available for this day' />
                                        }  else {
                                            return dateTabsList.data.map((slotDate) => (
                                                <button
                                                    key={slotDate.SDateStr}
                                                    onClick={() => handleDateChange(slotDate)}
                                                    // disabled={!dateItem.available && dateItem.date !== 22}
                                                    className={`relative py-2 px-4 rounded-xl text-center transition-all ${selectedDate === slotDate.SDateStr
                                                            ? 'bg-gradient-to-r to-secondary-500 from-primary-600 text-white shadow-lg scale-105'
                                                            // : dateItem.available
                                                                : 'bg-slate-100 text-slate-700'
                                                                // : 'text-slate-400 cursor-not-allowed bg-slate-50'
                                                        }`}
                                                >
                                                    <div className="text-xs font-medium">{slotDate.Month}</div>
                                                    <div className="text-sm font-bold">{slotDate.Day}</div>
                                                    <div className="text-[0.7rem] font-medium">{slotDate.DName.substring(0, 3)}</div>
                                                    {/* {dateItem.available && dateItem.date !== selectedDate2 && (
                                                        <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full"></div>
                                                    )} */}
                                                </button>
                                            ))
                                        }
                                    })()}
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
                                {(() => {
                                    if (dateSlotsList.loading) {
                                        return <GridLoader classes='h-[46px] flex-1 rounded-lg' count={3} />
                                    } else if (!dateSlotsList.data.length) {
                                        return <NoItems title='No slots available for this day' />
                                    } else {
                                        return (
                                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[21.3rem] overflow-auto">
                                                {dateSlotsList.data.map((i) => (
                                                    <button key={i.TimeStr} onClick={() => selectSlot(i.AutoId, i.SDateStr, i.SInTimeStr, i.EncCompanyId)} className={`py-3 rounded-lg text-sm font-medium transition-all ${selectedSlot.TimeSlotId === i.AutoId ? 'bg-gradient-to-r to-secondary-500 from-primary-600 text-white shadow-md' : 'bg-purple-50 text-primary-700 hover:bg-primary-100 border border-purple-200'}`}>
                                                        {i.TimeStr}
                                                    </button>
                                                ))}
                                            </div>
                                        )
                                    }
                                })()}
                                {/* <div className="grid grid-cols-3 gap-2">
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
                                </div> */}
                                {/* {timeSlots.length > 6 && (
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
                                )} */}
                                  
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
                                <button onClick={handleBooking} className="w-full bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"> 
                                    <Calendar className="h-5 w-5 group-hover:scale-110 transition-transform" /> Book Appointment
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
                                        <p className="text-xs text-secondary-700 mt-1">Get Your booking confirmed instantly</p>
                                    </div>
                                </div>
                            </div>

                            {/* Emergency */}
                            {/* <div className="mt-3 p-3 bg-red-50 rounded-xl border border-red-200">
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-red-600 animate-pulse" />
                                    <div>
                                        <p className="text-xs font-semibold text-red-800">Emergency? Call 108</p>
                                        <p className="text-xs text-red-700">24/7 Ambulance Service</p>
                                    </div>
                                </div>
                            </div> */}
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