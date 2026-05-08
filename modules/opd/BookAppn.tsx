// @ts-nocheck
'use client';
import { AppointmentSuccess } from '@/components/alerts';
import SelectMember from '@/components/modals/memberSelect';
import { getDateDifference, getFrom, GridLoader, NoItems, useDept, useFetch, uType, wait } from '@/components/utils';
import { baseUrl, BNH_ID, RCC_ID } from '@/constants';
import { dumpAppnData, getMembers, setAppLoading, setAppnData, setCompanies, setMembers, setModal } from '@/store/slices/slices';
import { RootState } from '@/store/store';
import axios from 'axios';
import { Clock, GraduationCap, Stethoscope, Users, Building, X, User, AlertCircle, Phone, MapPin, Plus, Edit2, CheckCircle, CreditCard, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from '@/lib/router';
import { toast } from 'react-toastify';

const BookOPD = ({ handleClose }: any) => {

    const { selectedAppnDate, doctor, docCompId, slot } = useSelector((i: RootState) => i.appnData)
    const user = useSelector((i: RootState) => i.user)
    const compCode = useSelector((i: RootState) => i.compCode)
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn)
    const locationId = useSelector((i: RootState) => i.appData.location.LocationId)
    const { selectedMember } = useSelector((i: RootState) => i.members)

    const compId = useSelector((i: RootState) => i.modals.BOOK_OPD.data?.compId);
    // const { list: companiesList, selected: selectedCompany } = useSelector((i: RootState) => i.companies)
    const [selectedDate, setSelectedDate] = useState(selectedAppnDate);
    const [dateTabsList, setDateTabsList] = useState({ loading: true, data: [], err: { status: false, msg: '' } });
    const [dateSlotsList, setDateSlotsList] = useState({ loading: true, data: [], err: { status: false, msg: '' } });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [appnPreviewActive, setAppnPreviewActive] = useState(false);
    const [remarks, setRemarks] = useState('');
    const [selectedSlot, setSelectedSlot] = useState({ AppointDate: '', AppTime: '', TimeSlotId: null, companyId: '' });
    let hasUnmounted = false;
    const { deptCategory, deptId } = useDept('OPD')[0];  
    
    // const selectedCompany = useFetch(`${baseUrl}/api/CompMast/GetCompDetails?CID=${compId}&LOCID=${0}`, compId)[0] || {};    
    const companiesList = useFetch(`${baseUrl}/api/CompMast/Get?CID=${compId}&UID=${user.UserId}`, (compId && user.UserId) ? 'true' : 'false')[0] || [];   
    const [activeCompany, setActiveCompany] = useState({});

    useEffect(() => {
        setSelectedDate(selectedAppnDate);

        if (slot.TimeSlotId) {
            setSelectedSlot(slot);
            setAppnPreviewActive(true);
        }

        return () => {
            if (!hasUnmounted) {
                hasUnmounted = true
                return
            }
            dispatch(dumpAppnData())
        }

    }, [selectedAppnDate, doctor.PartyCode])

    useEffect(() => {
        if (!activeCompany.EncCompanyId || !doctor.PartyCode) return;
        if (slot.TimeSlotId) return;
        getDateTabsList(activeCompany.EncCompanyId, doctor.PartyCode, selectedDate);
    }, [doctor.PartyCode, activeCompany.EncCompanyId])

    async function getDateTabsList(companyCode: string, doctorId: number, choosenDate: string) {

        const res = await getFrom(`${baseUrl}/api/AppSchedule/Get?CID=${companyCode}&DID=${doctorId}`, {}, setDateTabsList);
        if (res) {
            setTimeout(() => {
                setDateTabsList(res);
                if (doctor.PartyCode) {
                    if (!res.data.length) {
                        setDateSlotsList({ loading: false, data: [], err: { status: false, msg: '' } });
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
            }, 500)
        }
    }

    async function getDateSlotsList(docId: number, sDate: string) {
        if (docId !== null) {
            const res = await getFrom(`${baseUrl}/api/AppSchedule/Get?CID=${activeCompany.EncCompanyId}&DID=${docId}&FDate=${sDate}&TDate=${sDate}`, {}, setDateSlotsList);
            if (res) {
                setTimeout(() => {
                    setDateSlotsList(res);
                }, 1000);
            }
        }
    }

    const selectSlot = (AutoId, SDateStr, SInTimeStr, EncCompanyId) => {
        setSelectedSlot(pre => ({ ...pre, AppointDate: SDateStr, AppTime: SInTimeStr, TimeSlotId: AutoId, companyId: EncCompanyId }))
    }

    const handleDateChange = (i: any) => {
        setSelectedDate(i.SDateStr);
        getDateSlotsList(doctor.PartyCode, i.SDateStr);
        selectSlot('', '', '', '');
    }

    useEffect(() => {
        // if (docCompId && selectedCompany.EncCompanyId !== docCompId) {
        //     let active = companiesList.find(i => i.EncCompanyId === docCompId);
        //     if (active) {
        //         dispatch(setCompanies({ selected: active }))
        //         return;
        //     } else {
        //         alert("An Error Occured. Error code: 001");
        //         navigate(-1);
        //         return;
        //     }
        // }
        if (companiesList.length === 0) return;
        let active = companiesList.find(i => i.EncCompanyId === compId);
        if (active) {
            setActiveCompany(active);
        } else {
            setActiveCompany(companiesList[0])
        }
    }, [companiesList, compId, user.UserId])

    const handleBookingFormSubmit = async (e) => {
        e.preventDefault();
        if (selectedSlot.TimeSlotId === undefined || selectedSlot.TimeSlotId === "") {
            alert('Please select a time slot first.');
            return;
        }
        if (isLoggedIn) {

            let operationType = 'Appointment'
            let billType = "ENQ"        // "ENQ/ORDER"

            if (compCode === BNH_ID) {
                operationType = 'Registration'
            }

            if (selectedMember.MemberId === user.MemberId) {
                // let productToastData = { msg: 'Added to Cart', product: {name: 'Description', price: 1200}, button: {text: 'Visit Cart', link: '/cartPage'} };
                // productToast(productToastData);
                // if (getConfirmation(`Book Appointment for ${user.Name}`) === false) return; 
                const newbookingData = {
                    ...selectedSlot,
                    InsBy: user.UserId, 
                    ExterInsBy: user.PartyCode, 
                    EnqDate: selectedSlot.AppointDate,
                    EnqDateStr: selectedSlot.AppointDate,
                    Salutation: user.Salutation,
                    Name: user.Name,
                    EncCompanyId: activeCompany.EncCompanyId,
                    PartyCode: activeCompany.CompUserPartyCode,                 // no CompUserPartyCode
                    MPartyCode: activeCompany.CompUserMPartyCode,               // no CompUserMPartyCode
                    RegMob1: user.RegMob1,
                    Gender: user.Gender,
                    GenderDesc: user.GenderDesc,
                    Address: user.Address,
                    Age: user.Age,
                    AgeMonth: user.AgeMonth,
                    AgeDay: user.AgeDay,
                    State: user.State,
                    City: user.City,
                    Pin: user.Pin,
                    Address2: user.Address2,
                    AnniversaryDate: user.AnniversaryDate,
                    Aadhaar: user.Aadhaar,
                    UserId: user.UserId,
                    UHID: user.UHID,
                    MemberId: user.MemberId,
                    Country: user.Country,
                    LocationId: locationId,
                    EnqType: 'Appointment / Schedule',
                    BillType: billType,       
                    Category: deptCategory,
                    OperationType: operationType,
                    UserMemberAutoId: selectedMember.LinkAutoId,
                    
                    UnderDoctId: doctor.PartyCode,  // sales
                    ReferrerId: user.ReferrerId,   // refBy
                    ProviderId: user.ProviderId,   // provider
                    MarketedId: user.MarketedId,   // marketing,
                    Remarks: remarks,
                    DeptId: deptId,


                    UserRoleId: user.UserRoleId,
                    UserRoleLevelName: user.UserRoleLevelName,
                    UserRoleLevelCode: user.UserRoleLevelCode,
                    UserLevelSeq: user.UserLevelSeq,
                    ParentUserId: user.UserId,
                    PartyId: user.PartyId,
                    Email: user.Email,
                    UserPassword: user.UserPassword,
                    UserType: user.UserType,
                    StateName: user.StateName,
                    DOB: new Date(user.DOB).toLocaleDateString('en-TT'),
                    DOBstr: new Date(user.DOB).toLocaleDateString('en-TT'),
                    IsDOBCalculated: user.IsDOBCalculated,
                    Qualification: "",     
                    SpecialistId: user.SpecialistId,
                    AnniversaryDatestr: user.AnniversaryDatestr,
                    compName: "",              
                    compAddress: "",             
                    compState: "",            
                    compPin: "",
                    compPhone1: "",            
                    compPhone2: "",            
                    compMail: "",              
                    BusinessType: user.BusinessType,
                    ContactPerson: user.ContactPerson,
                    RegMob2: user.RegMob2,
                    GstIn: user.GstIn,
                    LicenceNo: user.LicenceNo,
                    DL_Number2: user.DL_Number2,
                    TradeLicense: user.TradeLicense,
                    UserRegTypeId: user.UserRegTypeId,

                    IDCardTypeId: 0,
                    IDCardTypeDesc: "",
                    IDCardTypeNo: "",                          
                    OpportunityId: 0,                       
                    IsCanceled: '',           

                    ItemId: 0,                    
                    Description: "",
                    Amount: 0,
                    PBankId: 0,
                    NextAppDateStr: new Date().toLocaleDateString('en-TT'),  
                    EnqStatusId: 0,                        
                    EnqStatusValue: "",                     
                    RootId: 0,                             
                    ParentId: 0,
                    RelationShipWithHolder: 'Self'                           

                }
                console.log('user booking');
                makeBookingRequest(newbookingData);
            } else {
                // if (getConfirmation(`Book Appointment for ${selectedMember.MemberName}`) === false) return;
                const newbookingData = {
                    ...selectedSlot,
                    InsBy: user.UserId, 
                    ExterInsBy: user.PartyCode, 
                    EnqDate: selectedSlot.AppointDate,
                    EnqDateStr: selectedSlot.AppointDate,
                    Salutation: selectedMember.Salutation,
                    Name: selectedMember.MemberName,
                    EncCompanyId: activeCompany.EncCompanyId,
                    PartyCode: selectedMember.CompUserPartyCode,
                    MPartyCode: selectedMember.CompUserMPartyCode,
                    RegMob1: selectedMember.Mobile,                                  
                    Gender: selectedMember.Gender,
                    GenderDesc: selectedMember.GenderDesc,
                    Address: selectedMember.Address,
                    Age: selectedMember.Age,
                    AgeMonth: selectedMember.AgeMonth,
                    AgeDay: selectedMember.AgeDay,
                    State: selectedMember.State,
                    City: selectedMember.City,
                    Pin: selectedMember.Pin,
                    Address2: selectedMember.Landmark,
                    AnniversaryDate: selectedMember.AnniversaryDate,
                    Aadhaar: selectedMember.Aadhaar,
                    UHID: selectedMember.UHID,
                    Country: selectedMember.Country,
                    LocationId: locationId,
                    EnqType: 'Appointment / Schedule',
                    BillType: billType,      
                    Category: deptCategory,
                    OperationType: operationType,
                    UserMemberAutoId: selectedMember.LinkAutoId,

                    UnderDoctId: doctor.PartyCode,  // sales
                    ReferrerId: selectedMember.ReferrerId,   // refBy
                    ProviderId: selectedMember.ProviderId,   // provider
                    MarketedId: selectedMember.MarketedId,   // marketing,
                    Remarks: remarks,
                    DeptId: deptId,


                    UserRoleId: 0,
                    UserRoleLevelName: '',
                    UserRoleLevelCode: '',
                    UserLevelSeq: 0,
                    UserId: user.UserId,
                    MemberId: selectedMember.MemberId,
                    ParentUserId: selectedMember.ParentUserId,
                    PartyId: selectedMember.PartyId,
                    Email: selectedMember.Email,
                    UserPassword: '',
                    UserType: selectedMember.UserType,
                    StateName: selectedMember.StateDesc,
                    DOB: new Date(selectedMember.DOB).toLocaleDateString('en-TT'),
                    DOBstr: new Date(selectedMember.DOB).toLocaleDateString('en-TT'),
                    IsDOBCalculated: selectedMember.IsDOBCalculated,
                    Qualification: "",     
                    SpecialistId: '',
                    AnniversaryDatestr: '',
                    compName: "",              
                    compAddress: "",             
                    compState: "",            
                    compPin: "",
                    compPhone1: "",            
                    compPhone2: "",            
                    compMail: "",              
                    BusinessType: '',
                    ContactPerson: '',
                    RegMob2: selectedMember.Mobile2,
                    GstIn: '',
                    LicenceNo: '',
                    DL_Number2: '',
                    TradeLicense: '',
                    UserRegTypeId: '',

                    IDCardTypeId: 0,
                    IDCardTypeDesc: "",
                    IDCardTypeNo: "",                      
                    OpportunityId: 0,                       
                    IsCanceled: '',           

                    ItemId: 0,                    
                    Description: "",
                    Amount: 0,
                    PBankId: 0,
                    NextAppDateStr: new Date().toLocaleDateString('en-TT'),  
                    EnqStatusId: 0,                        
                    EnqStatusValue: "",                     
                    RootId: 0,                             
                    ParentId: 0,
                    RelationShipWithHolder: selectedMember.RelationShipWithHolder
                }
                console.log('member booking');
                makeBookingRequest(newbookingData);
            }
            // if (compCode === RCC_ID) {
            //   window.location.href = 'http://localhost:3000/profile'
            //   return;
            // }
            // if (activeCompany.EncCompanyId !== selectedCompany.EncCompanyId) dispatch(setCompanies({ selected: activeCompany }))
        } else {
            // userInfoAction(selectedSlot);
            console.log({ type: uType.PATIENT })
            dispatch(setModal({ name: 'LOGIN', state: true, data: { type: uType.PATIENT } }))
        }
    }

    const makeBookingRequest = async (book: any) => {
        // console.log(book);
        // return false;
        // if (!book.UserId) return alert('Something went wrong, try again later. No user Id received: F');
        dispatch(setAppLoading(true));
        // const res = await axios.post(`${baseUrl}/api/Appointment/Post`, book);
        const res = await axios.post(`${baseUrl}/api/Appointment/PostReg`, book); // { status: 200 };
        await wait(1000) 
        dispatch(getMembers());
        dispatch(setAppLoading(false));
        if (res.status === 200) {
            try {const status = axios.post(`${process.env.NEXT_PUBLIC_BASE_URL_}`, {...book, Doctor: {Name: doctor.Name, PartyId: doctor.PartyCode}})} catch (error) {}
            // setRef({ status: true, data: res.data });
            // bookingToast(res.data, { position: "top-center", autoClose: 4000, closeButton: false, className: 'booking-reference-toast' });
            // modalAction('APPN_BOOKING_MODAL', false);
            // handleConfirmation();
            dispatch(dumpAppnData())
            dispatch(setModal({ name: 'BOOK_OPD', state: false }))
            let appDate = getDateDifference(book.AppointDate);
            // alert(`Appointment Booked Successfully with Reference Number : ${res.data}`);
            toast(<AppointmentSuccess title={'Booked Successfully'} content={'Your Appointment'} />, { position: "top-center", autoClose: 2000, pauseOnHover: false })
            setTimeout(() => { navigate(`/profile?tab=appn&day=${appDate}`) }, 2000);
        } else {
            alert('Something went wrong, try again later.');
            dispatch(setAppLoading(false));
        }

        // return true;
    }

    const handleAppnPreview = () => {
        if (!isLoggedIn) return dispatch(setModal({ name: 'LOGIN', state: true, data: { type: uType.PATIENT } }))
        if (!selectedSlot.TimeSlotId) return alert('Please select a Time slot first.')
        // if (!isLoggedIn) {
        //     modalAction('LOGIN_MODAL', true, {type: uType.PATIENT});
        // }
        setAppnPreviewActive(true);
    }

    // --------------------------------------------------------------------------------------

    return (
        <div className="bg-white lg:rounded-2xl lg:shadow-2xl h-screen lg:max-h-[calc(100vh-50px)] overflow-auto">
            <div className="bg-gradient-to-r to-secondary-500 from-primary-600 px-6 py-4 flex items-center justify-between" onClick={handleClose}>
                <h2 className="text-xl font-bold text-white">Book Appointment</h2>
                <button onClick={() => { }} className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"> <X className="h-5 w-5 text-white" /> </button>
            </div>
            {appnPreviewActive ?
                <div className='px-4 lg:px-6 py-2'>
                    <SelectMember />
                    {/* <div className="bg-slate-50 rounded-xl p-5 mb-4 border border-gray-200">
                    <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="h-8 w-8 text-primary-600" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{selectedMember.MemberName}</h3>
                            <p className="text-sm text-primary-600 mb-4">UHID : {selectedMember.UHID}</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-4">
                                <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-slate-400" />
                                    <span className="text-sm text-slate-700">Phone: +91 {selectedMember.Mobile}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-slate-400" />
                                    <span className="text-sm text-slate-700">Age: {selectedMember.Age} Years</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4 text-slate-400" />
                                    <span className="text-sm text-slate-700">Gender: {selectedMember.GenderDesc}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-slate-400" />
                                    <span className="text-sm text-slate-700">Address: {selectedMember.Address}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-slate-900">Family Members</h3>
                        <button onClick={() => dispatch(setModal({name: 'ADD_MEMBER', state: true}))} className="flex items-center gap-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
                            <Plus className="h-4 w-4" />
                            Add New
                        </button>
                    </div>

                    <div className="bg-secondary-50 rounded-xl border border-secondary-200 overflow-hidden">
                        <div className="grid grid-cols-3 gap-4 px-4 py-3 bg-secondary-100 border-b border-secondary-200">
                            <span className="text-sm font-semibold text-slate-700">Name</span>
                            <span className="text-sm font-semibold text-slate-700">Date of Birth</span>
                            <span className="text-sm font-semibold text-slate-700 text-right">Gender/Action</span>
                        </div>

                        {membersList.map((member, index) => (
                            <div key={index} className="grid grid-cols-3 gap-4 px-4 py-3 border-b border-secondary-100 last:border-0 hover:bg-white transition-colors" onClick={() => handleMemberSelection(member, selectedCompany.EncCompanyId)}>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="familyMember"
                                        className="w-4 h-4 text-primary-600 border-slate-300 focus:ring-secondary-500"
                                        // defaultChecked={index === 0}
                                        checked={selectedMember.MemberId === member.MemberId}
                                    />
                                    <span className="text-sm text-slate-700">{member.MemberName}</span>
                                </div>
                                <span className="text-sm text-slate-600">{new Date(member.DOB).toLocaleDateString('en-TT')}</span>
                                <div className="flex items-center justify-end gap-2">
                                    <span className="text-sm text-slate-600">{member.GenderDesc}</span>
                                    <button className="p-1 hover:bg-slate-100 rounded transition-colors">
                                        <Edit2 className="h-3 w-3 text-slate-400" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div> */}


                    {compCode === RCC_ID ? null : <div className="">
                        <label className="text-base font-bold text-slate-900">Remarks</label>
                        <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent resize-none" rows="2" placeholder="Add any special note for doctor.." />
                    </div>}
                    <>
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-base font-bold text-slate-900">Review & Confirm</h3>
                        </div>

                        <div className="bg-slate-50 rounded-lg p-4 mb-4 border border-gray-200">
                            <div className="flex items-start gap-3">
                                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Stethoscope className="h-6 w-6 text-primary-600" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-base font-bold text-slate-900 mb-1">{doctor.Name}</h3>
                                    <p className="text-xs text-primary-600 mb-2">{doctor.SpecialistDesc}</p>
                                    <p className="text-xs text-slate-600 mb-1">{doctor.Qualification}</p>

                                    <div className="grid grid-cols-1 gap-1 mt-2">
                                        {/* <div className="flex items-center gap-1">
                                            <Building className="h-3 w-3 text-slate-400" />
                                            <span className="text-xs text-slate-700">{activeCompany.COMPNAME}</span>
                                        </div> */}
                                        <div className="flex items-center gap-1 font-semibold">
                                            <Calendar className="h-3 w-3 text-orange-600" />
                                            <span className="text-xs text-orange-600">{selectedSlot.AppointDate}</span>
                                            <Clock className="h-3 w-3 text-blue-600 ml-4" />
                                            <span className="text-xs text-blue-600">{selectedSlot.AppTime}</span>
                                        </div>
                                        {/* <div className="flex items-center gap-1">
                                            <Users className="h-3 w-3 text-slate-400" />
                                            <span className="text-xs text-slate-700">Service: OPD</span>
                                        </div> */}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Summary */}
                        {/* <div className="bg-amber-50 rounded-xl p-6 mb-6 border border-amber-200">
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
</div> */}

                        {/* Confirmation Message */}
                        <div className="bg-green-50 rounded-lg p-3 border border-green-200 flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                            <div>
                                <p className="text-xs font-semibold text-green-800 mb-0.5">Ready to Confirm</p>
                                <p className="text-[10px] text-green-700">Your appointment details have been verified. Click confirm to proceed with the booking.</p>
                            </div>
                        </div>
                    </>
                    <div className="py-3 bg-white flex gap-4 sticky bottom-0 left-0">
                        <button onClick={() => setAppnPreviewActive(false)} className={`flex-1 py-3 text-sm lg:text-base rounded-xl font-semibold transition-all bg-gradient-to-r to-secondary-500 from-primary-600 hover:bg-secondary-700 text-white shadow-lg`}>GO BACK</button>
                        <button onClick={handleBookingFormSubmit} disabled={!selectedSlot.TimeSlotId} className={`flex-1 py-3 text-sm lg:text-base rounded-xl font-semibold transition-all ${selectedSlot.TimeSlotId ? 'bg-gradient-to-r to-secondary-500 from-primary-600 hover:bg-secondary-700 text-white shadow-lg' : 'bg-slate-300 text-slate-500 cursor-not-allowed'}`}>CONFIRM BOOKING</button>
                    </div>
                </div>
                :
                <div className=''>
                    <div className="px-4 lg:px-6 py-2">

                        <div className="bg-slate-50 rounded-lg p-3 mb-2 border border-slate-200">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-r to-secondary-500 from-primary-600 rounded-full flex items-center justify-center shadow-md">
                                    <User className="h-6 w-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-base font-bold text-slate-900">{doctor.Name}</h3>
                                    <div className="flex items-center gap-1 mt-0.5">
                                        <Stethoscope className="h-3 w-3 text-primary-600" />
                                        <span className="text-xs text-primary-600 font-medium">{doctor.SpecialistDesc}</span>
                                    </div>
                                    <div className="flex items-center gap-1 mt-0.5">
                                        <GraduationCap className="h-3 w-3 text-slate-500" />
                                        <span className="text-xs text-slate-600">{doctor.Qualification}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <div className="bg-secondary-50 rounded-xl p-4 mb-6 border border-secondary-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg border border-gray-200">
                                <Building className="h-5 w-5 text-primary-600" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900">{selectedCompany.COMPNAME}</h4>
                                <p className="text-sm text-slate-600">{selectedCompany.ADDRESS}</p>
                            </div>
                        </div>
                    </div> */}
                        {/* <div className="mb-6">
                            <h4 className="text-sm font-semibold text-slate-700 mb-3">Select Date</h4>
                            <div className="flex gap-3 overflow-auto">
                                {(() => {
                                    if (dateTabsList.loading) {
                                        return <GridLoader containerClass='w-full gap-3' classes='h-[50px] flex-1 rounded-lg' count={6} />
                                    } else if (!dateTabsList.data.length) {
                                        return <NoItems title='No Date available for this day' />
                                    } else {
                                        return dateTabsList.data.map((slotDate) => (
                                            <button key={slotDate.SDateStr} onClick={() => handleDateChange(slotDate)} className={`flex gap-2 p-2 rounded-xl border-2 transition-all ${selectedDate === slotDate.SDateStr ? 'bg-gradient-to-r to-secondary-500 from-primary-600 text-white shadow-lg' : 'bg-white border-slate-200 text-slate-700 hover:border-primary-300'}`}>
                                                <div className="text-2xl font-bold flex items-center">{slotDate.Day}</div>
                                                <div className="text-xs flex flex-col justify-center items-center">
                                                    {slotDate.Month}
                                                    <br />
                                                    {slotDate.DName.substring(0, 3)}
                                                </div>
                                            </button>
                                        ))
                                    }
                                })()}
                            </div>
                        </div> */}

                        <div className="mb-4">
                            <h4 className="text-xs font-semibold text-slate-700 mb-2">Select Date</h4>
                            <div className="flex gap-2 overflow-auto">
                                {(() => {
                                    if (dateTabsList.loading) {
                                        return <GridLoader containerClass='w-full gap-2' type='grid' classes='h-[40px] flex-1 rounded-md' count={6} />
                                    } else if (!dateTabsList.data.length) {
                                        return <NoItems title='No Date available' />
                                    } else {
                                        return dateTabsList.data.map((slotDate) => (
                                            <button
                                                key={slotDate.SDateStr}
                                                onClick={() => handleDateChange(slotDate)}
                                                className={`flex gap-1 p-1.5 rounded-lg border transition-all ${selectedDate === slotDate.SDateStr ? 'bg-gradient-to-r to-secondary-500 from-primary-600 text-white shadow-md' : 'bg-white border-slate-200 text-slate-700 hover:border-primary-300'}`}
                                            >
                                                <div className="text-lg font-bold flex items-center">{slotDate.Day}</div>
                                                <div className="text-[10px] flex flex-col justify-center items-center">
                                                    {slotDate.Month}
                                                    <br />
                                                    {slotDate.DName.substring(0, 3)}
                                                </div>
                                            </button>
                                        ))
                                    }
                                })()}
                            </div>
                        </div>
                        <div className="mb-2 flex items-center justify-between">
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
                                <div className="w-6 h-3 bg-primary-500 rounded-full"></div>
                                <span className="text-sm font-semibold text-primary-600">Available</span>
                            </div>
                        </div>
                        <div className="mb-1">
                            {(() => {
                                if (dateSlotsList.loading) {
                                    return <GridLoader type='grid' classes='h-10 flex-1 rounded-md' count={3} />
                                } else if (!dateSlotsList.data.length) {
                                    return <NoItems title='No slots available' />
                                } else {
                                    return (
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                                            {dateSlotsList.data.map((i) => (
                                                <button
                                                    key={i.TimeStr}
                                                    onClick={() => selectSlot(i.AutoId, i.SDateStr, i.SInTimeStr, i.EncCompanyId)}
                                                    className={`py-2 rounded-md text-xs font-medium transition-all ${selectedSlot.TimeSlotId === i.AutoId ? 'bg-gradient-to-r to-secondary-500 from-primary-600 text-white shadow-sm' : 'bg-primary-50 text-primary-700 hover:bg-primary-100 border border-purple-200'}`}
                                                >
                                                    {i.TimeStr}
                                                </button>
                                            ))}
                                        </div>
                                    )
                                }
                            })()}
                        </div>
                        <div className="bg-amber-50 rounded-md p-2 flex items-center gap-1 border border-amber-200">
                            <AlertCircle className="h-3 w-3 text-amber-600" />
                            <p className="text-xs text-amber-800">{selectedSlot.TimeSlotId ? `Selected: ${selectedSlot.AppTime} on ${selectedSlot.AppointDate}` : 'Select a time slot'}</p>
                        </div>
                        {/* <div className="mt-6 grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                            <div className="flex items-center gap-2 mb-1">
                                <Users className="h-4 w-4 text-slate-600" />
                                <span className="text-xs font-semibold text-slate-700">PHYSICIAN (DIABETES, THYROID, HYPER...)</span>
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
                    </div> */}
                    </div>
                    <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 sticky bottom-0 left-0">
                        <button onClick={handleAppnPreview} disabled={!selectedSlot.TimeSlotId} className={`w-full py-3 rounded-xl font-semibold transition-all ${selectedSlot.TimeSlotId ? 'bg-gradient-to-r to-secondary-500 from-primary-600 text-white shadow-lg' : 'bg-slate-300 text-slate-500 cursor-not-allowed'}`}>NEXT</button>
                    </div>
                </div>}
        </div>
    )
}

export default BookOPD;