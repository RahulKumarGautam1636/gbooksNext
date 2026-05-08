'use client';
import { setAppnData, setModal } from "@/store/slices/slices";
import { ArrowRight, Calendar, CheckCircle2, Eye, IndianRupee, MapPin, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux"
import { Link } from "@/lib/router";


const doctorObj = {
  id: 1,
  name: "Dr. Anita Sharma",
  degree: "MBBS, MD - Cardiology",
  specialty: "Cardiologist",
  experience: "15+ Years",
  rating: 4.9,
  reviews: 840,
  clinic: "XYZ Main Hospital",
  location: "Sector 5, Salt Lake City",
  nextAvailable: "Today, 4:30 PM",
  fee: "1000",
  isVerified: true,
  image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop"
}

export default function DoctorCard({ doctor, selectedDate, docCompId='', variant=1 }: any) {

    const dispatch = useDispatch();

    const handleBooking = () => {
        let doctorData = {
            selectedAppnDate: selectedDate ? selectedDate : '', 
            // docCompId: docCompId, 
            // UnderDoctId: data.PartyCode, AppTime: '', TimeSlotId: '', AppointDate: '',
            doctor: doctor
        }
        dispatch(setAppnData(doctorData))
        dispatch(setModal({name: 'BOOK_OPD', state: true, data: { compId: docCompId }}))
    }

    const Bullet = () => <span className="mx-1.5 text-secondary-700">•</span>;
    const InfoChip = ({ children }) => (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-[12px] font-bold rounded-full bg-gray-100 border border-gray-200 text-slate-700">
            {children}
        </span>
    );

    if (variant === 1) {
        return (
            <div className="rounded-2xl shadow-1 bg-white transition-all duration-300" >
                {doctor.Rate ? <div className="flex justify-end px-3 pt-1.5">
                    <div className="flex items-center gap-1 text-gray-700 text-[12px]">
                        <span>Fees :</span>
                        <span className="font-semibold">{doctor.Rate}</span>
                    </div>
                </div> : <div>&nbsp;</div>}
                <div className="px-2.5 pb-2.5">
                    <div className="flex items-center gap-3">
                        <img src={doctor.PhotoUrl ? doctor.PhotoUrl : '/img/opd/doctor.jpg'} alt={'doctor'} className="h-18 w-18 rounded-lg object-cover border border-white/30 shadow-inner" />
                        <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 text-[0.9rem] truncate drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]">{doctor.Name}</h3>
                            <p className="text-gray-700/90 text-[0.8rem] truncate mt-1">{doctor.SpecialistDesc}</p>
                            <p className="text-gray-600/90 text-[0.8rem] mt-1 truncate" title={doctor.Qualification}>{doctor.Qualification}</p>
                        </div>
                    </div>
                    <div className="flex gap-1.5 mt-2">
                        <Link to={`/doctors/${doctor.PartyCode}/${doctor.SpecialistId !== '' ? `?specialistId=${doctor.SpecialistId}` : ''}`} className="text-center flex-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all duration-200 bg-white/40 text-secondary-700 hover:bg-white/70 backdrop-blur-md border border-secondary-300">
                            VIEW
                        </Link>
                        <button onClick={handleBooking} className="flex-1 px-2 py-1 rounded-lg text-[10px] font-medium transition-all duration-200 bg-gradient-to-r to-secondary-500 from-primary-600 text-white">
                            BOOK
                        </button>
                    </div>
                </div>
            </div>
        )
    } else if (variant === 2) {
        return (
            <div className="rounded-2xl shadow-1 bg-white p-3 md:p-4">
                <div className="flex items-start justify-between gap-3 lg:gap-6 flex-col lg:flex-row flex-wrap">
                    <Link to={`/doctors/${doctor.PartyCode}/${doctor.SpecialistId !== '' ? `?specialistId=${doctor.SpecialistId}` : ''}`} className="flex gap-4 flex-1">
                        <img src={doctor.PhotoUrl ? doctor.PhotoUrl : '/img/opd/doctor.jpg'} alt={'doctor'} className="h-24 w-24 md:h-28 md:w-28 rounded-lg object-cover border border-white/30 shadow-inner" />
                        <div className="flex flex-col gap-1">
                            <h2 className="text-[0.9rem] lg:text-lg font-semibold text-gray-900">{doctor.Name}</h2>
                            <p className="text-gray-600 text-[0.8rem] lg:text-sm">{doctor.SpecialistDesc}</p>
                            <p className="text-gray-500 text-[0.8rem] lg:text-sm">{doctor.Qualification}</p>
                            {doctor.Rate ? <div className="flex items-center gap-2 flex-wrap font-semibold mt-1">
                                <InfoChip>
                                    <span className="h-2 w-2 rounded-full bg-secondary-600 inline-block" />Fee : &nbsp;&nbsp;₹ {doctor.Rate}
                                </InfoChip>
                            </div> : null}
                        </div>
                    </Link>
                    <button onClick={handleBooking} className="w-full lg:w-auto h-9 lg:h-11 px-4 lg:px-6 my-auto rounded-2xl bg-secondary-500/90 text-white font-semibold tracking-wide shadow hover:bg-secondary-600 transition text-sm lg:text-base">BOOK APPOINTMENT</button>
                </div>
            </div>
        )
    } else if (variant === 3) {
        return (
        <div key={doctor.PartyCode} className="group bg-white rounded-xl p-3 shadow-sm hover:shadow-md border border-slate-100 transition-all duration-200 flex flex-row gap-3">
            <div className="relative w-24 sm:w-28 flex-shrink-0 rounded-lg overflow-hidden self-stretch min-h-[130px]">
                <img src={doctor.PhotoUrl ? doctor.PhotoUrl : '/img/opd/doctor.jpg'} alt={doctor.Name} className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-1.5 left-1.5 flex items-center gap-0.5 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded shadow-sm">
                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                <span className="text-[11px] font-bold text-slate-800">{doctor.rating}</span>
                </div>
            </div>

            <div className="flex-grow flex flex-col min-w-0 justify-between py-0.5">
                <div>
                <div className="flex items-start justify-between gap-2 mb-0.5">
                    <div className="flex items-center gap-1 flex-wrap">
                    <h3 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-cyan-600 transition-colors">
                        {doctor.Name}
                    </h3>
                    {doctor.isVerified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500" />
                    )}
                    </div>
                </div>
                
                <p className="text-[10px] font-medium text-slate-500 mb-2">{doctor.Qualification}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[10px] px-1.5 py-0.5 rounded font-semibold">
                    {doctor.SpecialistDesc}
                    </span>
                    <span className="bg-slate-50 text-slate-600 border border-slate-100 text-[10px] px-1.5 py-0.5 rounded font-medium">
                    {doctorObj.experience}
                    </span>
                </div>

                <div className="flex flex-col gap-1.5 mb-2">
                    <div className="flex items-start gap-1.5 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-slate-400 mt-0.5" />
                    <p className="text-[11px] leading-snug">{doctorObj.clinic}, {doctorObj.location}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 font-medium bg-slate-50 w-fit px-1.5 py-0.5 rounded border border-slate-100">
                    <Calendar className="w-3 h-3 flex-shrink-0 text-cyan-500" />
                    <p className="text-[10px]">{doctorObj.nextAvailable}</p>
                    </div>
                </div>
                </div>

                <div className="flex items-center gap-2 mt-1 pt-2 border-t border-slate-100">
                <div className="flex flex-col flex-1">
                    <span className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">Consultation</span>
                    <div className="flex items-center text-slate-800 font-bold text-xs">
                    <IndianRupee className="w-3 h-3" />
                    {doctor.Rate}
                    </div>
                </div>
                <button onClick={handleBooking} className="flex-[1.5] bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-1.5 rounded-md transition-colors text-[11px] shadow-sm shadow-cyan-500/20 flex items-center justify-center gap-1.5">
                    Book Slot <ArrowRight className="w-3 h-3" />
                </button>
                </div>
            </div>
            </div>
        )
    }
}


export const InactiveWarningCard = ({ closeToast }) => {
  return (
    <div className="modal-content" style={{maxWidth: '56rem', fontFamily: 'Lato'}}>
        <div className="modal-header p-3 px-4">
            <h5 className="modal-title text-danger fw-bold" id="exampleModalLabel"><i className="bx bx-shield-quarter"></i> Please Note !</h5>
            <Link className="btn-close" to='/' onClick={closeToast} aria-label="Close" ></Link>
        </div>
        <div className="modal-body p-3 px-4" style={{borderBottom: '1px solid #e7e7e7', borderTop: '1px solid rgb(235 235 235)'}}>
            <h6 style={{lineHeight: '1.8em', fontWeight: 600, fontSize: '1.2em'}}>Your Registration is Waiting for approval from the Admin. You will be able to <span style={{color: 'blue'}}>login</span> after approval.</h6>
            <p className='mb-0 mt-2 text-end' style={{color: '#565656', fontSize: '1em'}}><i className='bx bxs-hand-right text-danger me-2'></i> Please keep your Credentials for future Logins.</p>
        </div>
        <div className="modal-footer p-3 px-4">
            <Link to='/' onClick={closeToast} className="btn btn-primary" style={{padding: '0.5em 2em', fontWeight: 600}}>CLOSE</Link>
        </div>
    </div>
  )
}