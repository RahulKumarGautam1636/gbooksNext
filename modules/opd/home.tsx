'use client';
import { useState, useEffect } from 'react';
import { Clock, Headphones, BookmarkCheck, ChevronRight, ChevronLeft, Star, User, Crown, Zap, CircleUser } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { ATINDRA_ID, baseUrl, MEDICO_HEALTH_ID, PILLS_CURES } from '@/constants';
import { Link } from '@/lib/router';
import { useDept, getFrom, GridLoader } from '@/components/utils';
import { setAppnData, setModal } from '@/store/slices/slices';

export default function HealthcareHomepage() {
  
  const carouselImages = [
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop"
  ];

  // NEW WORK START ---------------------------------------------------------------------------------------------------------------------------------
  const [doctors, setDoctors] = useState({loading: true, data: [], err: {status: false, msg: ''}});
  const compCode = useSelector((i: RootState) => i.compCode);
  const compInfo = useSelector((i: RootState) => i.company.info);
  const { deptId } = useDept('OPD')[0]; 

  useEffect(() => {
    getDoctors(compCode, deptId);                               
  },[compCode, deptId]);  

  const renderDoctors = (data: typeof doctors) => {
    if (data.loading) {
      return <GridLoader count={5}/>;
    } else if (data.err.status) {
      return <div className='text-center my-5'><h2 className="text-danger mark">An error occured, please try again later. Error code: <span className='text-dark'>{data.err.msg}</span></h2></div>;
    } else if (data.data.length === 0) {
      return <div className='text-center my-5'><h2 className="bg-slate-200 py-3 text-red-600">NO DATA FOUND</h2></div>;
    } else {
      return (
        <div className='flex gap-3 flex-wrap justify-center'>
          {data.data.map((specialist, index) => <ProfileCard doctor={specialist} />)}
        </div>
      )
    }
  }

  const getDoctors = async (query: string, catId: string | number) => {
    if (!catId) return;
    const res = await getFrom(`${baseUrl}/api/Values/GetSpecificDoctors?CID=${query}&DID=0&CatId=${catId}`, {}, setDoctors);
    if (res) {
        setDoctors(res);          
    }
  }
  
  const bless_images = [
    'img/bg/bless/bg-1.jpeg',
    'img/bg/bless/bg-2.jpeg',
    'img/bg/bless/bg-5.jpeg'
  ];
  
  // const drug_house_images = [
  //   'img/bg/drugHouse/DrugHouse1.jpeg',        // Images not removed from public folder.
  //   'img/bg/drugHouse/DrugHouse2.jpeg',
  // ];

  const aiih_images = [
    'img/bg/aiih/AIIH1.jpg',
    'img/bg/aiih/AIIH2.jpg',
    'img/bg/aiih/AIIH3.jpg'
  ];

  const konar_images = [
    'img/bg/konar/konar1.jpeg',
    'img/bg/konar/konar2.jpeg',
    'img/bg/konar/konar3.jpeg'
  ];

  const parbati_images = [
    'img/bg/parbati/parbati1.jpeg'
  ]

  const uma_images = [
    'img/bg/uma/uma1.jpeg'
  ]

  const carousel_images = [
    'img/opd/features/feature-01.jpg',
    'img/opd/features/feature-03.jpg',
    'img/opd/features/feature-06.jpg',
    'img/opd/features/feature-04.jpg'
  ];
  
  const sabita_images = [
    'img/bg/sabita/sabita1.jpeg',
    'img/bg/sabita/sabita2.jpeg',
    'img/bg/sabita/sabita3.jpeg',
    'img/bg/sabita/sabita4.jpeg'
  ];
  
  const NewLif_images = [
    'img/bg/newLife/NewLif1.jpeg',
    'img/bg/newLife/NewLif2.jpeg',
    'img/bg/newLife/NewLif3.jpeg',
  ];

  const drishti_images = [
    'img/bg/drishti/drishti_1.jpeg',
    'img/bg/drishti/drishti_2.jpeg',
    'img/bg/drishti/drishti_3.jpeg',
    'img/bg/drishti/drishti_4.jpeg',
    'img/bg/drishti/drishti_5.jpeg',
    'img/bg/drishti/drishti_6.jpeg',
    'img/bg/drishti/drishti_7.jpeg'
  ];

  // const am_nursing_home_images = [
  //   'img/bg/drishti/drishti_1.jpeg',
  //   'img/bg/drishti/drishti_2.jpeg',
  //   'img/bg/drishti/drishti_3.jpeg',
  //   'img/bg/drishti/drishti_4.jpeg',
  //   'img/bg/drishti/drishti_5.jpeg',
  //   'img/bg/drishti/drishti_6.jpeg',
  //   'img/bg/drishti/drishti_7.jpeg'
  // ];

  const atindra_images = [
    'img/bg/atindra/atindra_1.jpeg',
    'img/bg/atindra/atindra_2.jpeg',
    'img/bg/atindra/atindra_3.jpeg',
  ];

  const renderBanner = () => {
    if (compCode === '4K%2Bip4H91KicEh1TMAw9Rw==') {
        return <BannerSlider data={bless_images} />; 
    }
    //  else if (compCode === 'Bv0gqRzSyTew7ShrfYGU9A==') {
    //     return <BannerSlider data={drug_house_images} />;
    // }
     else if (compCode === 'FDCukgURZyZHT27khrMMvw==') {
        return <BannerSlider data={aiih_images} />;
    } else if (compCode === 'b2F%2B3sGtvEzoUKp9S0w%2BCQ==') {
        return <BannerSlider data={konar_images} />;
    } else if (compCode === 'oe1ijNSpv7owBqEzXpB79w==') {
        return <BannerSlider data={parbati_images} />;
    } else if (compCode === 'PN09B97iCVwCjr/ENAIRIQ==') {
        return <BannerSlider data={uma_images} />;
    } else if (compCode === 'T3ejR0xi6tnbln/ChvC1Qg==') {
      return <BannerSlider data={sabita_images} />;
    } else if (compCode === '909NTpLAcY/Uq023SuQt2g==') {
      return <BannerSlider data={NewLif_images} />;
    } else if (compCode === '7o4TiZg3g39PcnSFOaoLzg==') {
      return <BannerSlider data={drishti_images} />;
    } else if (compCode === ATINDRA_ID) {
      return <BannerSlider data={atindra_images} />;
    } else {
        return <BannerSlider data={carousel_images} />
    }
  }

  // const renderHeroSection = () => {
  //   if (compCode === 'MjLxadrssyExUU7EojuDtw==') {                           // Am nursing home.
  //     return <Hero/>;
  //   } else {
  //     return (
  //       <div className='row pb-3'>
  //           <div className='col col-12 col-lg-5 order-2 order-lg-1'>
  //             <div className={`block ps-lg-5 ${compCode === '4K%2Bip4H91KicEh1TMAw9Rw==' ? 'pt-0' : ''}`} style={{fontSize: '1.6rem'}}>
  //               <div className="divider mb-2 mb-lg-3"></div>
  //               <h3 className="text-uppercase letter-spacing d-block d-md-none text-background text-info">{compInfo.COMPNAME}</h3>
  //               <span onClick={() => modalAction('LOGIN_MODAL', true, {mode: uType.PATIENT})} className="text-uppercase text-sm letter-spacing" style={{color: '#008bff'}}>A Total Health care solution</span>
  //               <h1 className="my-2 my-lg-3 text-background">Your most trusted health partner</h1>

  //               <p className="pr-5" style={{fontSize: '1em', color: '#2a2a2a', marginBottom: '2.9rem', fontFamily: 'Lato', lineHeight: '1.6em'}}><i className="fa-solid fa-house-medical"></i>
  //                   {  
  //                     compCode === '4K%2Bip4H91KicEh1TMAw9Rw==' ?
  //                     'The facility brings together an expert team of superspecialist doctors who work together with a compassionate nursing staff to provide patients accurate diagnosis and medical care. This hospital has high-end technological infrastructure and medical facilities including advanced Operation Theatres, Digital X-Ray, and  intensive Care Units.' :
  //                     'The facility brings together an expert team of superspecialist doctors who work together with a compassionate nursing staff to provide patients accurate diagnosis and medical care.'
  //                   }
  //                 </p>
  //               <div className="btn-container ">
  //                 <span onClick={() => makeAppointment(isLoggedIn, modalAction, true, uType.PATIENT, history)} className="btn btn-main-2 btn-round-full">MAKE APPOINTMENT <i className='bx bx-chevron-right ms-2 ps-2 text-[1.5em] align-bottom'></i></span>
  //               </div>
  //             </div>
  //           </div>
  //           <div className='col col-12 col-lg-7 order-1 order-lg-2'>
  //             {renderBanner()}                        
  //           </div>
  //       </div>
  //     )
  //   }
  // }

  // NEW WORK END ---------------------------------------------------------------------------------------------------------------------------------

  return (
    <div className="bg-gray-50">
      <style>{`
        .swiper {
          width: 100%;
          height: 100%;
        }

        .swiper-slide {
          text-align: center;
          font-size: 18px;
          background: #444;

          /* Center slide text vertically */
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .swiper-slide img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      `}</style>
      {/* Hero Section */}
      <section className="relative bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <div className="h-1 w-12 bg-pink-600 mb-4"></div>
                <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
                  A TOTAL HEALTH CARE SOLUTION
                </p>
              </div>
              
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                Your Most Trusted Health Partner
              </h1>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                The facility brings together an expert team of superspecialist doctors 
                who work together with a compassionate nursing staff to provide 
                patients accurate diagnosis and medical care.
              </p>
              
              <Link to={'/opd'} className="w-fit bg-gradient-to-r from-orange-600 to-pink-600 text-white cursor-pointer font-semibold px-8 py-4 rounded-full flex items-center gap-2 transition-colors duration-200 shadow-lg">
                MAKE APPOINTMENT
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl relative h-96 lg:h-[500px]">
                {/* {carouselImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`Healthcare facility ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors duration-200"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-800" />
                </button>
                
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors duration-200"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6 text-gray-800" />
                </button>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? 'bg-white w-8' 
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div> */}
                {renderBanner()}
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full opacity-20"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-blue-50 py-16 shadow-sm border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Online Appointment Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border-t-4 border-green-500">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <BookmarkCheck className="w-8 h-8 text-green-600" />
              </div>
              
              <p className="text-gray-600 font-semibold mb-2">24 Hours Service</p>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Online Appoinment</h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Get all time support for emergency. We have introduced the principle of family medicine.
              </p>
              
              <button className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200">
                Make a appointment
              </button>
            </div>

            {/* Working Hours Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border-t-4 border-pink-500">
              <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-pink-600" />
              </div>
              
              <p className="text-gray-600 font-semibold mb-2">Timing schedule</p>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Working Hours</h3>
              
              <div className="space-y-4">
                {(() => {
                  if (compCode === MEDICO_HEALTH_ID) {
                    return (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Mon - Sat :</span>
                          <span className="text-gray-900 font-semibold">8am - 10pm</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Sunday :</span>
                          <span className="text-gray-900 font-semibold">8am - 8pm</span>
                        </div>
                      </>
                    )
                  } else if (compCode === PILLS_CURES) {
                    return (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Mon - Sat :</span>
                          <span className="text-gray-900 font-semibold">8am - 8pm</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Sunday :</span>
                          <span className="text-gray-900 font-semibold">9am - 4pm</span>
                        </div>
                      </>
                    )
                  } else {
                    return (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Sun - Wed :</span>
                          <span className="text-gray-900 font-semibold">8:00 - 17:00</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Thu - Fri :</span>
                          <span className="text-gray-900 font-semibold">9:00 - 17:00</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">Sat - sun :</span>
                          <span className="text-gray-900 font-semibold">10:00 - 17:00</span>
                        </div>
                      </>
                    )
                  }
                })()}
              </div>
            </div>

            {/* Emergency Support Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border-t-4 border-orange-500">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Headphones className="w-8 h-8 text-orange-600" />
              </div>
              
              <p className="text-gray-600 font-semibold mb-2">Emergency Support</p>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                <a href="tel:+918420299632" className="hover:text-blue-600">+91 {compInfo.CONTACT1}</a>
              </h3>
              {compCode === MEDICO_HEALTH_ID && <h3 className="text-2xl font-bold text-gray-900 mb-4">
                <a href="tel:+918100282472" className="hover:text-blue-600">+91 8100282472</a>
              </h3>}
              
              <p className="text-gray-600 leading-relaxed">
                Get all time support for emergency. We have introduced the principle of family medicine. Get Conneted with us for any urgency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialities Section */}
      <section className="bg-white py-8 bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900">SPECIALITIES</h2>
            <div className="w-24 h-1 bg-gray-900 mx-auto"></div>
          </div>

          <div className="relative">
            {/* Navigation Arrows */}
            {/* <button
              onClick={prevSpecialist}
              disabled={specialistSlide === 0}
              className={`absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg transition-all duration-200 ${
                specialistSlide === 0 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-gray-100 cursor-pointer'
              }`}
              aria-label="Previous specialists"
            >
              <ChevronLeft className="w-6 h-6 text-gray-800" />
            </button>

            <button
              onClick={nextSpecialist}
              disabled={specialistSlide === maxSlide}
              className={`absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg transition-all duration-200 ${
                specialistSlide === maxSlide 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-gray-100 cursor-pointer'
              }`}
              aria-label="Next specialists"
            >
              <ChevronRight className="w-6 h-6 text-gray-800" />
            </button> */}

            {/* Specialists Cards Container */}
            {/* <div className="overflow-hidden py-4">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${specialistSlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(specialists.length / itemsPerPage) }).map((_, pageIndex) => (
                  <div key={pageIndex} className="min-w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {specialists
                        .slice(pageIndex * itemsPerPage, (pageIndex + 1) * itemsPerPage)
                        .map((specialist, index) => (
                          <ProfileCard data={specialist} />
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div> */}
            {renderDoctors(doctors)}
          </div>
        </div>
      </section>

      {/* Scroll to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-colors duration-200 z-50"
        aria-label="Scroll to top"
      >
        <ChevronRight className="w-6 h-6 transform -rotate-90" />
      </button>
    </div>
  );
}


export function ProfileCard({ doctor, selectedDate }: any) {

  const dispatch = useDispatch();

  const handleBooking = () => {
      let doctorData = {
          selectedAppnDate: selectedDate ? selectedDate : '', 
          docCompId: doctor.EncCompanyId, 
          // UnderDoctId: data.PartyCode, AppTime: '', TimeSlotId: '', AppointDate: '',
          doctor: doctor
      }
      dispatch(setAppnData(doctorData))
      dispatch(setModal({name: 'BOOK_OPD', state: true}))
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg w-full max-w-[14.6rem] p-2 flex flex-col">
      <div className="flex justify-center mb-3">
        <div className="relative">
          <div className="w-24 h-24 p-1">
            {/* <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                <CircleUser className='text-white w-12 h-12' />
              </div>
            </div> */}
            <img src={doctor.PhotoUrl !== '' ? doctor.PhotoUrl : '/img/user_unknown.png'} className='max-w-full' alt="doctor" />
          </div>
        </div>
      </div>
      <div className="text-center mb-2">
        <Link to={`/doctors/${doctor.PartyCode}`} className="font-bold text-gray-900 mb-2 inline-block">{doctor.Name}</Link>
        <p className="text-gray-600 font-semibold text-sm mb-1 truncate">{doctor.Qualification}</p>
        <p className="text-gray-500 text-sm">{doctor.SpecialistDesc}</p>
      </div>
      <div className='mt-auto'>
        <Link to={`/doctors/${doctor.PartyCode}`} className="block text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-md text-sm">
          View Profile
        </Link>
        <button onClick={handleBooking} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-md text-sm mt-1">
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export function BannerSlider({ data }: any) {
  return (
    <Swiper pagination={{clickable: true}} modules={[Pagination]} className="mySwiper">
      {data.map((i: any) => (<SwiperSlide><img src={i} alt="Slide" /></SwiperSlide>))}
    </Swiper>
  );
};