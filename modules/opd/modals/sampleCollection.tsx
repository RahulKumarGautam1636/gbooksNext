// @ts-nocheck
'use client';
import SelectMember from "@/components/modals/memberSelect";
import { AppDispatch, RootState } from "@/store/store";
import { CircleUser, PencilLine, Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/light.css"; // You can choose a different theme
import { dumpCart, getMembers, setAppLoading, setModal, setPrescription } from "@/store/slices/slices";
import { getBase64String, getConfirmation, getDateDifference, sumByKey, uType, useDept, wait } from "@/components/utils";
import { toast } from "react-toastify";
import { baseUrl, BNH_ID } from "@/constants";
import axios from "axios";
import { AppointmentSuccess } from "@/components/alerts";
import { useNavigate } from "@/lib/router";
import { MyModal } from "@/components/modals";
import PaymentEntry from "@/src-pages/payments/paymentEntry";
import dayjs from "dayjs";

const steps = [
  { id: 1, label: "Login / Registration" },
  { id: 2, label: "Select Patient / Member" },
  { id: 3, label: "Verify Details" },
  { id: 4, label: "Submit Request" },
  { id: 5, label: "Booking Success" },
];

export default function SampleCollection() {

  const [form, setForm] = useState({
    // nationalId: "01010102302",
    // firstName: "",
    // lastName: "",
    // street: "",
    // streetOpt: "",
    // postCode: "",
    // city: "",
    // country: "",
    // phone: "",
    // email: "",
    remarks: "",
    appDate: new Date().toLocaleDateString('en-TT')
  });  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
  const compCode = useSelector((i: RootState) => i.compCode);
  const user = useSelector((i: RootState) => i.user);
  const { selected: selectedCompany } = useSelector((state: RootState) => state.companies);
  const { selectedMember, membersList } = useSelector((i: RootState) => i.members)

  const prescription = useSelector((i: RootState) => i.appData.prescription) as any
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate()

  const cart = useSelector((i: RootState) => i.cart)
  const cartArray = Object.values(cart);
  // const labTests = cartArray.filter((i: any) => i.type === 'LABTEST');
  const labTests = cartArray.filter((i: any) => (i.type === 'INVESTIGATION' || i.type === 'IPD' || i.type === 'Membership'));
  const testItemsCategory = cartArray.find((i: any) => (i.type !== 'Membership')) as any;
  const { deptCategory, deptId } = useDept(testItemsCategory?.type)[0];
  const itemsLength = labTests.length;
  let itemsValue = labTests.map((i: any) => i.SRate * i.count);
  let cartTotal = itemsLength !== 0 ? itemsValue.reduce((total, item) => total+item).toFixed(2) : '00';

  const modalData = useSelector((i: RootState) => i.modals.SAMPLE_COLLECTION.data) as any;
  const withSampleCollection = modalData?.sampleCollection || false;                     // Book with Lab Test items.
  const testDate = modalData?.testDate;                                           // Book with Lab Test items.
  const userMemberCard = modalData?.memberCard;
  const initPaymentData = { 
    status: false, 
    orderId: '',
    deptCategory: deptCategory, 
    deptId: deptId,
    onSuccess: () => {
      navigate(`/profile?tab=${withSampleCollection ? 'sampleCollection' : 'lab'}`);        
      dispatch(setModal({ name: "SAMPLE_COLLECTION", state: false }))
    }, 
    onClose: () => { 
      if (getConfirmation(`Cancelling the payment will cancel your order.`) === false) return; 
      dispatch(setModal({ name: "SAMPLE_COLLECTION", state: false })) 
    } 
  };
  const [paymentActive, setPaymentActive] = useState(initPaymentData);
  
  let orderList = labTests.map((i: any) => ({                           
      AutoId: i.AutoId,
      ItemId: i.ItemId, 
      BillQty: i.count,
      Rate: (((i.count * i.SRate) - (((i.count * i.SRate * i.IGSTRATE) / (i.IGSTRATE + 100))))/i.count).toFixed(2),
      Amount: i.count * i.SRate,

      DepartmentId: i.DepartmentId,
      SubCategoryId: i.SubCategoryId,

      TranDate: testDate,                 // Maintaining i.testDate but using testDate instead because item with different dates are not allowed for now.
      TranDateStr: testDate
  }))  

  // NEW WORK -----------------------------------------------------------------------------------------------------------------------------

  
  const handleBookingFormSubmit = async (e: any) => {
    e.preventDefault();

    let enqType;
    let enqDate;
    let referrerId;
    
    let operationType = 'Appointment';
    let billType = "ENQ";                       // "ENQ/ORDER"

    if (compCode === BNH_ID) {
        operationType = 'Registration'
    }

    if (withSampleCollection) {
      enqType = 'Sample Collection';
      enqDate = form.appDate;
      referrerId = prescription.patient.docPartyCode;
    } else {
      enqType = 'Lab Test Booking';
      enqDate = testDate;
      referrerId = prescription.patient.docPartyCode || user.ReferrerId;
    }

    let commonBody = {
      AgreementType: userMemberCard.AgreementType || '',
      CableCardNo: userMemberCard.CableCardNo || '',
      DeActivateFromDateStr: dayjs(userMemberCard.DeActivateFromDate).format("DD/MM/YYYY"),
      DeActivateToDateStr: dayjs(userMemberCard.DeActivateToDate).format("DD/MM/YYYY"),
    }

    if (!enqDate) return alert('An error occured. Error code: 007')
    if (!withSampleCollection && !itemsLength) return alert('Your Cart is empty. Please add some Tests in your cart to proceed.')
    if (!deptCategory || !deptId) return alert('An error occured. Invalid Department Category selection.')
    if (isLoggedIn) {
      let orderTotal = sumByKey(orderList, 'Amount'); 
      if (selectedMember.MemberId === user.MemberId) {     
        if (getConfirmation(`Book ${withSampleCollection ? 'Sample Collection' : 'Lab Tests'} for ${user.Name}`) === false) return; 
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
            EnqType: enqType,
            BillType: billType,        // "ENQ/ORDER"
            Category: deptCategory,
            OperationType: operationType,
            UserMemberAutoId: selectedMember.LinkAutoId,
            LocationId: selectedCompany.LocationId,
            EnquiryDetailsList: orderList,
            EnqDate: enqDate,
            EnqDateStr: enqDate,
            Doctor: {},
            UnderDoctId: 0,
            ReferrerId: referrerId,        // user.ReferrerId,   
            ProviderId: user.ProviderId,   
            MarketedId: user.MarketedId,   
            Remarks: form.remarks, 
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
            Amount: orderTotal,
            PBankId: 0,
            NextAppDateStr: new Date().toLocaleDateString('en-TT'),  
            EnqStatusId: 0,                        
            EnqStatusValue: "",                     
            RootId: 0,                             
            ParentId: 0,
            RelationShipWithHolder: 'Self',
            ...commonBody,
            EnclosedDocObj: {
              EnclosedDocList: [
                {
                  EnclosedId: '0',
                  AppId: '0',
                  EmpId: user.MemberId,              
                  AppType: 'Order',
                  EncloserType: '',
                  EncloserTypeDesc: '',
                  FileName: '',
                  FilePath: '',
                  Description: 'Prescription',
                  EnclosedDate: '',
                  EnclosedTime: '',
                  EnclosedDocList: '',
                  EnclosedDeleteDocList: '',
                  Remarks: prescription.file.name || '',           
                  FileExtension: prescription.file.extn,
                  filesToUpload: ''          // avoid using large base64 url. will set in placeOrder.
                }
              ]
            }  
        }
        console.log('user booking');
        makeBookingRequest(newbookingData);
      } else {
        if (getConfirmation(`Book ${withSampleCollection ? 'Sample Collection' : 'Lab Tests'} for ${selectedMember.MemberName}`) === false) return;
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
            EnqType: enqType,
            BillType: billType,        // "ENQ/ORDER"
            Category: deptCategory,
            OperationType: operationType,
            UserMemberAutoId: selectedMember.LinkAutoId,
            LocationId: selectedCompany.LocationId,
            EnquiryDetailsList: orderList,
            EnqDate: enqDate,
            EnqDateStr: enqDate,
            Doctor: {},
            UnderDoctId: selectedMember.UnderDoctId,
            ReferrerId: referrerId,        // selectedMember.ReferrerId,   
            ProviderId: selectedMember.ProviderId,   
            MarketedId: selectedMember.MarketedId,   
            Remarks: form.remarks, 
            DeptId: deptId,
            
            
            UserRoleId: 0,
            UserRoleLevelName: '',
            UserRoleLevelCode: '',
            UserLevelSeq: 0,
            UserId: selectedMember.UserId,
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
            RelationShipWithHolder: selectedMember.RelationShipWithHolder,
            ...commonBody,
            EnclosedDocObj: {
              EnclosedDocList: [
                {
                  EnclosedId: '0',
                  AppId: '0',
                  EmpId: prescription.patient?.memberId || user.MemberId,              
                  AppType: 'Order',
                  EncloserType: '',
                  EncloserTypeDesc: '',
                  FileName: '',
                  FilePath: '',
                  Description: 'Prescription',
                  EnclosedDate: '',
                  EnclosedTime: '',
                  EnclosedDocList: '',
                  EnclosedDeleteDocList: '',
                  Remarks: prescription.file.name || '',           
                  FileExtension: prescription.file.extn,
                  filesToUpload: ''          // avoid using large base64 url. will set in placeOrder.
                }
              ]
            }
        }
        console.log('member booking');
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
      console.log(params);   

      if (prescription.file.src) {
        let fileString = await getBase64String(prescription.file.src);            
        params.EnclosedDocObj.EnclosedDocList[0].filesToUpload = fileString;        
      } else {
        params.EnclosedDocObj = {}
      }

      dispatch(setAppLoading(true));
      const res = await axios.post(`${baseUrl}/api/Appointment/PostReg`, params);        // { status: 200, data: ["Y,42969", "1896"] }; 
      await wait(2000) 
      dispatch(getMembers({}));
      dispatch(setAppLoading(false));
      if (res.status === 200) {
        // try {const status = axios.post(`${process.env.NEXT_PUBLIC_BASE_URL_}`, {...params, Doctor: {Name: '', PartyId: 0}})} catch (error) {}
        dispatch(dumpCart());
        let appDate = getDateDifference(params.EnqDate);     
        
        dispatch(setModal({ name: "SAMPLE_COLLECTION", state: false }))    
        toast(<AppointmentSuccess title={'Successfully Booked'} content={withSampleCollection ? 'Sample Collection' : 'Lab Tests'} />, { position: "top-center", autoClose: 3000, pauseOnHover: false })
        setTimeout(() => { navigate(`/profile?tab=${withSampleCollection ? 'sampleCollection' : 'lab'}&day=${appDate}`) }, 2000);
      } else {
          alert('Something went wrong, try again later.');
      }
  }    

  return (
    // <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)" }}>
      <div className="flex flex-col lg:flex-row lg:rounded-3xl overflow-hidden shadow-2xl bg-white">
        {/* Sidebar */}
        <div className="hidden lg:flex flex-col pt-5 pb-6 px-8 lg:py-10 bg-gradient-to-b to-secondary-100 from-primary-100">
          <h2 className="text-2xl font-semibold text-gray-700 mb-6 lg:mb-8" style={{ fontFamily: "Georgia, serif" }}>{withSampleCollection ? 'Sample Collection' : 'Book Lab Tests'}</h2>
          <nav className="flex flex-col gap-1">
            {steps.map((step, i) => {
              const isActive = true // step.id === currentStep;
              const isDone = true // step.id < currentStep;
              return (
                <div key={step.id} className="flex items-start gap-3">
                  {/* Step indicator */}
                  <div className="flex flex-col items-center" style={{ minWidth: "28px" }}>
                    <div
                      className="flex items-center justify-center rounded-full text-sm font-semibold transition-all"
                      style={{
                        width: "28px",
                        height: "28px",
                        background: isActive || isDone ? "#00897b" : "transparent",
                        border: isActive || isDone ? "none" : "2px solid #b0bec5",
                        color: isActive || isDone ? "#fff" : "#90a4ae",
                      }}
                    >
                      {isDone ? (
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        step.id
                      )}
                    </div>
                    {i < steps.length - 1 && (
                      <div
                        className={`w-[2px] h-[16px] lg:h-[32px] mt-[2px] ${isDone ? 'bg-[#00897b]' : 'bg-[#cfd8dc]'}`}
                        // style={{
                        //   width: "2px",
                        //   height: "32px",
                        //   background: isDone ? "#00897b" : "#cfd8dc",
                        //   marginTop: "2px",
                        // }}
                      />
                    )}
                  </div>
                  {/* Label */}
                  <span className="pt-1 text-sm font-medium text-gray-600"> {step.label} </span>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Main Form */}
        <div className="flex-1 flex flex-col overflow-y-auto">
          <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 px-6 py-4 flex items-center justify-between lg:hidden">
            <h2 className="text-xl font-bold text-white">{withSampleCollection ? 'Book Sample Collection' : 'Book Lab Tests'}</h2>
          </div>
          <div className="p-4 lg:p-7">
          {/* Personal Details */}
          {/* <p className="text-xs font-bold tracking-widest text-teal-600 uppercase">Your Personal Details</p> */}
          <div>
            <SelectMember />
          </div>
          {/* <p className="text-xs font-bold tracking-widest text-teal-600 mb-6 uppercase mt-3">Appointment Details</p> */}

          {withSampleCollection && <>
          <h3 className="text-base font-bold text-slate-900 mb-4 mt-1">Appointment Details</h3>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <span className="text-[0.73rem] text-gray-700 absolute -top-2 left-3 bg-white px-1 rounded-sm">Appintment For</span>
              <select name="country" value={'1'} onChange={() => {}} className="w-full appearance-none border border-gray-300 rounded-lg px-4 py-3 pr-9 text-sm text-gray-500 outline-none focus:border-teal-500 transition-colors bg-gray-50">
                {/* <option value="">Country</option> */}
                <option value="1">Sample Collection</option>
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 5L7 9L11 5" stroke="#90a4ae" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="relative flex-1">
                <span className="text-[0.73rem] text-gray-700 absolute -top-2 left-3 bg-white px-1 rounded-sm">Appointment Date</span>
                {/* <input name="appDate" placeholder="Appointment Date" value={form.appDate} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-600 outline-none focus:border-teal-500 transition-colors bg-gray-50" /> */}
                    <Flatpickr className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-600 transition-colors bg-gray-50 focus:outline-none focus:border-secondary-500" 
                        value={form.appDate}

                        onChange={([date]) => setForm(pre => ({...pre, appDate: new Date(date).toLocaleDateString('en-TT')}))}
                            options={{
                            dateFormat: "d/m/Y",
                            minDate: "today",
                            disableMobile: true,
                            onOpen: () => {},
                            onClose: () => {},
                        }}
                    />
            </div>
          </div></>}
          <div className="flex flex-col lg:flex-row gap-4 my-5">
            <div className="relative flex-1">
                <span className="text-[0.73rem] text-gray-700 absolute -top-2 left-3 bg-white px-1 rounded-sm">Remarks</span>
                <input name="remarks" placeholder="Remarks" value={form.remarks} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-600 outline-none focus:border-teal-500 transition-colors bg-gray-50" />
            </div>

            {prescription.file?.name ? <div className="relative flex-1 flex gap-8 justify-between whitespace-nowrap">
              <div>
                <span className="text-[0.73rem]">Refer Doctor</span>
                <p className="text-gray-800 text-[0.85rem] font-semibold">{prescription.patient?.docName || 'Not Selected'}</p>
              </div>
              <div className="flex gap-5">
                <div>
                  <span className="text-[0.73rem]">Prescription</span>
                  <p className="text-gray-800 text-[0.85rem] font-semibold">{(prescription.file?.name).slice(0, 15)}</p>
                </div>
                <div className="cursor-pointer">
                  <Trash2 size={16} className="text-rose-500 mt-1 mb-1.5" onClick={() => dispatch(setPrescription({ patient: { docName: '', docAddress: '' }, file: { name: '', src: '', extn: '' } }))}/>
                  <PencilLine size={16} className="text-blue-500" onClick={() => dispatch(setModal({ name: "PRESC", state: true, data: { prescriptionSelectionOnly: true } }))}/>
                </div>
              </div>
            </div>
            :
            <div onClick={() => dispatch(setModal({ name: "PRESC", state: true, data: { prescriptionSelectionOnly: true } }))} className="flex-1 outline-1 outline-dotted outline-orange-500 rounded-lg py-3 text-sm text-orange-500 bg-gray-50 flex justify-center items-center cursor-pointer gap-2">
              <Plus size={16} /> <h3 className="text-sm">Add Prescription</h3>
            </div>}

            {/* <div className="relative flex-1">
                <span className="text-[0.73rem] text-gray-700 absolute -top-2 left-3 bg-white px-1 rounded-sm">Ref Doctor</span>
                <input name="refDoc" placeholder="Refer Doctor" value={''} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 outline-none focus:border-teal-500 transition-colors bg-gray-50" />
            </div>
            <div className="relative flex-1" onClick={() => dispatch(setModal({ name: "PRESC", state: true }))}>
                <span className="text-[0.73rem] text-gray-700 absolute -top-2 left-3 bg-white px-1 rounded-sm">Prescription</span>
                <input name="remarks" placeholder="Prescription" readOnly value={''} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 outline-none focus:border-teal-500 transition-colors bg-gray-50" />
            </div> */}
          </div>

          {/* <div className="flex gap-3 mb-4 items-center">
            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-3 bg-gray-50 text-sm text-gray-600" style={{ minWidth: "80px" }}>
              <span>🇳🇴</span>
              <span>+47</span>
            </div>
            <div className="relative flex-1">
              <input name="phone" placeholder="Your Phone Number" value={form.phone} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm text-gray-600 outline-none focus:border-teal-500 transition-colors bg-gray-50" />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-600 hover:text-teal-800">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="8" stroke="#00897b" strokeWidth="1.5" />
                  <path d="M9 8V13M9 6V5.5" stroke="#00897b" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative mb-6">
            <input name="email" type="email" placeholder="Your Email Address" value={form.email} onChange={handleChange} className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm text-gray-600 outline-none focus:border-teal-500 transition-colors bg-gray-50" />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-teal-600 hover:text-teal-800">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="8" stroke="#00897b" strokeWidth="1.5" />
                <path d="M9 8V13M9 6V5.5" stroke="#00897b" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div> */}

          {/* <hr className="border-gray-100 mb-6" /> */}

          {/* <div className="flex justify-end">
            <button onClick={(e) => handleBookingFormSubmit(e)} className="px-8 py-3 rounded-full text-white font-semibold text-sm shadow-md transition-all hover:shadow-lg hover:opacity-90 active:scale-95" style={{ background: "linear-gradient(135deg, #00897b, #00695c)" }}>
              SUBMIT REQUEST
            </button>
          </div> */}

          {!withSampleCollection && <div className="mb-5 flex flex-col gap-1.5 text-sm lg:text-base">
              <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-600">Total Amount</span>
                  <span className="font-semibold text-sky-800">₹ {cartTotal}</span>
              </div>
              <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-600">Hospital</span>
                  <span className="font-semibold text-sky-800">{selectedCompany.COMPNAME}</span>
              </div>
          </div>}
          <div className="flex gap-4 sticky bottom-0 left-0">
              <button onClick={() => dispatch(setModal({ name: "SAMPLE_COLLECTION", state: false }))} className={`flex-1 py-3 text-sm lg:text-base rounded-xl font-semibold transition-all bg-rose-600 hover:bg-rose-700 text-white shadow-lg`}>CANCEL</button>
              <button onClick={handleBookingFormSubmit} className={`flex-1 py-3 text-sm lg:text-base rounded-xl font-semibold transition-all bg-secondary-600 hover:bg-secondary-700 text-white shadow-lg`}>CONFIRM BOOKING</button>
          </div>
          </div>
        </div>
                                                                                                                                                                                                                                                                      {/* OrderId={paymentActive.orderId} onSuccess={paymentActive.onSuccess} */}
        <MyModal mobileFullScreen isActive={paymentActive.status} handleClose={() => paymentActive.onClose()} name='local-handler' classes='md:py-8 bg-white md:bg-transparent' containerClass={'w-full max-w-[55rem]'} child={<PaymentEntry paymentData={paymentActive} />} closeIconClass='top-4 right-4 text-gray-700 z-50' closeIcon />
      </div>
    // </div>
  );
}

export const Notice = ({ toastData, closeToast }: any) => {
  return (
    <div className='d-flex align-items-center gap-4'>
      <i className='bx bxs-info-circle' style={{fontSize: '3em', color: 'orangered'}}></i>
      <div>
        <h4 style={{color: 'orangered'}}>{toastData.title}</h4>
        <span>{toastData.msg}</span>
      </div>
    </div>
  )
}

export const noticeToast = (noticeData, options) => toast(<Notice toastData={noticeData} />, options); 

