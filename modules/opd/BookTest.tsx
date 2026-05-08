// @ts-nocheck
'use client';
import { AppointmentSuccess } from '@/components/alerts';
import SelectMember from '@/components/modals/memberSelect';
import { getConfirmation, getDateDifference, getFrom, GridLoader, NoItems, sumByKey, useDept, uType, wait } from '@/components/utils';
import { baseUrl } from '@/constants';
import { dumpAppnData, dumpCart, getMembers, setAppLoading, setAppnData, setCompanies, setMembers, setModal } from '@/store/slices/slices';
import { RootState } from '@/store/store';
import axios from 'axios';
import { Clock, GraduationCap, Stethoscope, Users, Building, X, User, AlertCircle, Phone, MapPin, Plus, Edit2, CheckCircle, CreditCard, Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from '@/lib/router';
import { toast } from 'react-toastify';

const BookTest = ({ handleClose }: any) => {

    const { selected: selectedCompany } = useSelector((state: RootState) => state.companies);
    const { selectedMember, membersList } = useSelector((i: RootState) => i.members)
    const navigate = useNavigate()
    const cart = useSelector((i: RootState) => i.cart)
    const cartArray = Object.values(cart);
    // const labTests = cartArray.filter((i: any) => i.type === 'LABTEST');
    const labTests = cartArray.filter((i: any) => (i.type === 'INVESTIGATION' || i.type === 'IPD'));
    const dispatch = useDispatch();
    const [bookingData, setBookingData] = useState({ AppointDate: '', AppTime: '', TimeSlotId: null }); 
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
    const user = useSelector((i: RootState) => i.user);                                                     
    const itemsLength = labTests.length;
    let itemsValue = labTests.map((i: any) => i.SRate * i.count);
    let cartTotal = itemsLength !== 0 ? itemsValue.reduce((total, item) => total+item).toFixed(2) : '00';
    let testDate = new Date().toLocaleDateString('en-TT');  // itemsLength ? labTests[0].testDate : '';
    const [remarks, setRemarks] = useState('');
    // const invDeptId = useDeptId('INVESTIGATION')[0];   
    const { deptId: invDeptId } = useDept('INVESTIGATION')[0];  

    let orderList = labTests.map((i: any) => ({                           
        AutoId: i.AutoId,
        ItemId: i.ItemId, 
        BillQty: i.count,
        Rate: (((i.count * i.SRate) - (((i.count * i.SRate * i.IGSTRATE) / (i.IGSTRATE + 100))))/i.count).toFixed(2),
        Amount: i.count * i.SRate,

        DepartmentId: i.DepartmentId,
        SubCategoryId: i.SubCategoryId,

        TranDate: i.testDate,
        TranDateStr: i.testDate
    })) 

      const handleBookingFormSubmit = async (e) => {
        e.preventDefault();
        if (!labTests.length) return alert('Your Cart is empty. Please add some Tests in your cart to proceed.')
        if (isLoggedIn) {
          let orderTotal = sumByKey(orderList, 'Amount');
          if (selectedMember.MemberId === user.MemberId) {     
            if (getConfirmation(`Book Lab Test for ${user.Name} in ${selectedCompany.COMPNAME}`) === false) return; 
            const newbookingData = { 
                // ...bookingInfo,
                InsBy: user.UserId, 
                ExterInsBy: user.PartyCode, 
                Salutation: user.Salutation,
                Name: user.Name,
                EncCompanyId: selectedCompany.EncCompanyId,
                PartyCode: selectedCompany.CompUserPartyCode,          
                MPartyCode: selectedCompany.CompUserMPartyCode,        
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
                EnqType: 'Lab Test Booking',
                BillType: "ENQ",        // "ENQ/ORDER"
                LocationId: selectedCompany.LocationId,
                EnquiryDetailsList: orderList,
                EnqDate: testDate,
                EnqDateStr: testDate,
                Doctor: {},
                ReferrerId: user.ReferrerId,   
                ProviderId: user.ProviderId,   
                MarketedId: user.MarketedId,   
                Remarks: remarks, 
                DeptId: invDeptId,   
                
                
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
                Amount: orderTotal,
                PBankId: 0,
                NextAppDateStr: new Date().toLocaleDateString('en-TT'),  
                EnqStatusId: 0,                        
                EnqStatusValue: "",                     
                RootId: 0,                             
                ParentId: 0,
                RelationShipWithHolder: 'Self'  
            }
            console.log('user labtest booking');
            makeBookingRequest(newbookingData);
          } else {
            if (getConfirmation(`Book Lab Test for ${selectedMember.MemberName} in ${selectedCompany.COMPNAME}`) === false) return;
            const newbookingData = { 
                // ...bookingInfo,
                InsBy: user.UserId, 
                ExterInsBy: user.PartyCode, 
                Salutation: selectedMember.Salutation,
                Name: selectedMember.MemberName,
                EncCompanyId: selectedCompany.EncCompanyId,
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
                EnqType: 'Lab Test Booking',
                BillType: "ENQ",        // "ENQ/ORDER"
                LocationId: selectedCompany.LocationId,
                EnquiryDetailsList: orderList,
                EnqDate: testDate,
                EnqDateStr: testDate,
                Doctor: {},
                ReferrerId: selectedMember.ReferrerId,   
                ProviderId: selectedMember.ProviderId,   
                MarketedId: selectedMember.MarketedId,   
                Remarks: remarks, 
                DeptId: invDeptId,
                
                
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
                Amount: orderTotal,
                PBankId: 0,
                NextAppDateStr: new Date().toLocaleDateString('en-TT'),  
                EnqStatusId: 0,                        
                EnqStatusValue: "",                     
                RootId: 0,                             
                ParentId: 0,
                RelationShipWithHolder: selectedMember.RelationShipWithHolder
            }
            console.log('member labtest booking');
            makeBookingRequest(newbookingData);
          }
        //   setTimeout(() => { history.push(`/dashboard?tab=lab&day=${appDate}`) }, 2000);
        } else {
        //   userAction(bookingData);
        //   modalAction('LOGIN_MODAL', true, {mode: 'PATIENT'});
            dispatch(setModal({ name: "LOGIN", state: true, data: {type: uType.PATIENT} }))
        }
      }     
    
    const makeBookingRequest = async (params: any) => {
        // console.log(params);        
        // if (!params.UserId) return alert('Something went wrong, try again later. No user Id received: F');
        dispatch(setAppLoading(true));
        // const res = await axios.post(`${baseUrl}/api/Appointment/Post`, params);
        const res = await axios.post(`${baseUrl}/api/Appointment/PostReg`, params);         // { status: 200 };
        await wait(1000) 
        dispatch(getMembers());
        dispatch(setAppLoading(false));
        if (res.status === 200) {
            dispatch(dumpCart());
            dispatch(setModal({ name: "BOOK_TEST", state: false }))          
            toast(<AppointmentSuccess title={'Booked Successfully'} content={'Lab Tests'} />, { position: "top-center", autoClose: 2000, pauseOnHover: false })
            let appDate = getDateDifference(testDate); 
            setTimeout(() => { navigate(`/profile?tab=lab&day=${appDate}`) }, 2000);
        } else {
            alert('Something went wrong, try again later.');
        }
    }  

    return (
        <div className="bg-white lg:rounded-2xl lg:shadow-2xl h-screen lg:max-h-[calc(100vh-50px)] overflow-auto">
            <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 px-6 py-4 flex items-center justify-between" onClick={handleClose}>
                <h2 className="text-xl font-bold text-white">Book Lab Tests</h2>
                <button onClick={() => {}} className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"> <X className="h-5 w-5 text-white" /> </button>
            </div>
             
            <div className='p-4 lg:p-5'>
                <SelectMember />
                <div className="mb-1">
                    <label className="text-sm font-semibold text-slate-700 mb-2 block">Remarks</label>
                    <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent resize-none" rows="2" placeholder="Add any special remarks or notes for the doctor..."/>
                </div>
                <>
                    <div className="mb-3 flex flex-col gap-1.5">
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-slate-900">Total Amount</span>
                            <span className="text-base font-semibold text-secondary-700">₹ {cartTotal}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="font-semibold text-slate-900">Hospital</span>
                            <span className="text-base font-semibold text-secondary-700">{selectedCompany.COMPNAME}</span>
                        </div>
                    </div>
                    <div className="bg-green-50 rounded-xl p-4 border border-green-200 flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-green-800 mb-1">Ready to Confirm</p>
                            <p className="text-xs text-green-700">Your appointment details have been verified. Click confirm to proceed with the booking.</p>
                        </div>
                    </div>
                </>
            </div>
            <div className="py-4 px-6 flex gap-4 sticky bottom-0 left-0 bg-white border-t border-gray-200">
                <button onClick={() => dispatch(setModal({ name: "BOOK_TEST", state: false }))} className={`flex-1 py-3 text-sm lg:text-base rounded-xl font-semibold transition-all bg-rose-600 hover:bg-rose-700 text-white shadow-lg`}>CANCEL</button>
                <button onClick={handleBookingFormSubmit} disabled={itemsLength === 0} className={`flex-1 py-3 text-sm lg:text-base rounded-xl font-semibold transition-all ${itemsLength ? 'bg-secondary-600 hover:bg-secondary-700 text-white shadow-lg' : 'bg-slate-300 text-slate-500 cursor-not-allowed' }`}>CONFIRM BOOKING</button>
            </div>
        </div>
    )
}

export default BookTest;