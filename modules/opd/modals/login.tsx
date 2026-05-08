// @ts-nocheck
'use client';
import { SyntheticEvent, useEffect, useState } from "react";
import { X, LogIn, CalendarClock, FlaskRound, FileText, Users, MoreHorizontal } from "lucide-react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/light.css"; // You can choose a different theme
import dayjs from "dayjs";
import Select from "react-select";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { useNavigate, useSearchParams } from "@/lib/router";
import { ASTHA_MEDICAL_ID, baseUrl, defaultId, gender, initReg, RCC_ID, salutations, states, WECARE_ID } from "@/constants";
import axios from "axios";
import { setAppLoading, setLogin, setModal, setUser } from "@/store/slices/slices";
import { encrypt, FormField, handleNumberInputs, useRegType, uType } from "@/components/utils";
import { validRegType } from "@/components/init";

interface loginDataType {
  phone: string;
  password: string;
  EncCompanyId: string;
}

const noRegistration = [ASTHA_MEDICAL_ID, WECARE_ID]

const Login = () => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const searchParams = useSearchParams()[0]

  // NEW WORK --------------------------------------------------------------------------------------------------------------

  const loginType = useSelector((i: RootState) => i.modals.LOGIN.data?.type) as any;
  const openSampleCollectionForm = useSelector((i: RootState) => i.modals.LOGIN.data?.openSc);
  const openLabTestForm = useSelector((i: RootState) => i.modals.LOGIN.data?.openLabForm);
  const testDate = useSelector((i: RootState) => i.modals.LOGIN.data?.testDate);
  const redirectTo = useSelector((i: RootState) => i.modals.LOGIN.data?.redirect);

  let task: any;
  if (searchParams.get("task")?.length) {
    task = searchParams.get("task")
  } else if (openSampleCollectionForm) {
    task = 'sc'
  } else if (openLabTestForm) {
    task = 'lt'
  }

  const dispatch = useDispatch<AppDispatch>();
  const compCode = useSelector((state: RootState) => state.compCode);
  const isLoggedIn = useSelector((state: RootState) => state.isLoggedIn);
  const user = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();
  const [loginError, setLoginError] = useState({ status: false, message: "" });
  const [loginData, setLoginData] = useState({ phone: "", password: "", EncCompanyId: compCode }); // 9330241456 // 8583814626
  const [activeTab, setActiveTab] = useState("login");
  const [specializations, setSpecializations] = useState<any[]>([]);
  const hasNoRegisteration = false // loginType.level !== 60  // false     // noRegistration.includes(compCode)
  const regTypes = { 60: 'Customer', 57: 'SP', 58: 'AP', REFERRER: 'MP', 55: 'MarketBy' };
  useRegType(regTypes[loginType.level]);  

  useEffect(() => {
    if (hasNoRegisteration) {
      if (activeTab === 'login') return;
        alert(`Registering as ${loginType.description} is Not Allowed.`)
        setActiveTab('login');
        return;
    }
  }, [activeTab])

  const handleLoginFormSubmit = (e) => {
    e.preventDefault();
    if (!loginData.phone || !loginData.password) return;
    makeLoginRequest(loginData);
  };

  const makeLoginRequest = async (params: loginDataType) => {
    dispatch(setAppLoading(true));
    const body = { UserName: params.phone, UserPassword: params.password, EncCompanyId: params.EncCompanyId };
    const res = await axios.post(`${baseUrl}/api/UserAuth/CheckCompLogin`, body);
    dispatch(setAppLoading(false));
    const data = res.data[0];
    // let appBusinessType = globalData.businessType.CodeValue;
    // if (res.data.BusinessType !== appBusinessType) return alert('You are not Allowed to log in.');       // BLOCK LOGIN IF MISMATCH FOUND      
    if (data.Remarks === 'INVALID') {
      setLoginError({status: true, message: 'The username or password is incorrect.'});
    } else if (!validRegType(data.UserRegTypeId)) {
      return alert('Invalid User. Can not Login.');
    } else if (data.Remarks === 'NOTINCOMPANY') {
      setRegData((pre => ({             
        ...pre,
        Salutation: data.Salutation,
        Name: data.Name,
        PartyCode: '',
        PartyId: '',
        UserId: 0,
        RegMob1: data.RegMob1,
        Email: data.Email,
        Address: data.Address,
        UserPassword: data.UserPassword,
        // EncCompanyId: data.EncCompanyId,                 // set in useEffect.
        // UserType: data.UserType,  
        // BusinessType: data.BusinessType,
        // UserLevelSeq: data.UserLevelSeq               
        Address2: data.Address2,
        City: data.City,
        State: data.State,
        StateName: data.StateName,
        Pin: data.Pin,
        DOB: new Date(data.DOB).toLocaleDateString('en-TT'),
        DOBstr: new Date(data.DOB).toLocaleDateString('en-TT'),
        Age: data.Age,
        AgeMonth: data.AgeMonth,
        AgeDay: data.AgeDay,
        IsDOBCalculated: data.IsDOBCalculated || 'N',
        GenderDesc: data.GenderDesc,
        Gender: data.Gender,
        Country: data.Country,
        MemberId: 0,
        Aadhaar: "",
        Qualification: "",
        SpecialistId: '',
        AnniversaryDate: "",
        AnniversaryDatestr: "",
        compName: "",
        compAddress: "",
        compState: "",
        compPin: "",
        compPhone1: "",
        compPhone2: "",
        compMail: "",
        RegMob2: data.RegMob2,            // for Business type.
        GstIn: '',  
        LicenceNo: '',
        ContactPerson: '',
      })))
      setActiveTab('registration');
      setPersonalFields(true);                                               // pass OTP check at makeLoginReuest.
      setOTP({isOpen: false, recievedValue: 'null', enteredValue: '', sent: false, verified: true, read_only: false})
      setLoginError({status: false, message: ''});
    } else if (!data.UserId) {    
      return alert("Something Went wrong, We can't log you in.");
    } else {
      if (data.UserLevelSeq !== loginType.level) return alert(`You are not Registered as ${loginType.description}`);
      localStorage.setItem("userLoginData", encrypt({ phone: params.phone, password: params.password, compCode: params.EncCompanyId }));
      let userData = { ...data, UserCompList: data?.UserCompList[0] };
      dispatch(setUser(userData));
      dispatch(setLogin(true));
      dispatch(setModal({name: 'LOGIN', state: false}))
      if (task === 'sc') {
        dispatch(setModal({name: 'SAMPLE_COLLECTION', state: true, data: { sampleCollection: true }}))
      } else if (task === 'lt') {
        dispatch(setModal({name: 'SAMPLE_COLLECTION', state: true, data: { sampleCollection: false, testDate: testDate }}))
      } else if (redirectTo) {
        navigate(redirectTo);
      }

      if (data.UserLevelSeq === uType.PROVIDER.level) {
        navigate('/profile');
      }
    }
  };

  useEffect(() => {
    if (!isLoggedIn) {
      setLoginData((pre) => ({ ...pre, EncCompanyId: compCode }));
    } else {
      setLoginData((pre) => ({ ...pre, phone: user.RegMob1, password: user.UserPassword, EncCompanyId: user.EncCompanyId }));
    }
  }, [isLoggedIn, user]);

  // REGISTRATION --------------------------------------------------------

  const [otp, setOTP] = useState({isOpen: false, recievedValue: 'null', enteredValue: '', sent: false, verified: false, read_only: false});    
  const [personalFields, setPersonalFields] = useState(false);
  const [regData, setRegData] = useState<any>({ ...initReg, DOB: '', DOBstr: '', UserType: 'PATIENT', BusinessType: 'B2C' });
  const userRegTypeId = useSelector((i: RootState) => i.appData.userRegType);

  useEffect(() => {
    if (compCode === RCC_ID) {
      setOTP({isOpen: false, recievedValue: 'null', enteredValue: '', sent: true, verified: true, read_only: false})
      setPersonalFields(true);
    }
  }, [compCode])
  
  useEffect(() => {
      if (!isLoggedIn) {                                                            
          setRegData(pre => ({...pre, EncCompanyId: compCode, UserRegTypeId: userRegTypeId.CodeId, UserLevelSeq: loginType.level, UserType: loginType.title }));          
      } else {
          setRegData((pre => ({             
              ...pre,
              Name: user.Name,
              RegMob1: user.RegMob1,
              UserId: 0,
              UserType: user.UserType,
              PartyCode: user.PartyCode,
              EncCompanyId: user.EncCompanyId,
              Age: user.Age,
              AgeDay: user.AgeDay,
              AgeMonth: user.AgeMonth,
              Gender: user.Gender,
              GenderDesc: user.GenderDesc,
              MPartyCode: user.MPartyCode,
              Address: user.Address,
              Qualification: user.Qualification,
              SpecialistDesc: user.SpecialistDesc,
              State: user.State, 
              StateName: user.StateName,                         
              City: user.City,
              Pin: user.Pin,
              Address2: user.Address2,
              UHID: user.UHID,
              MemberId: user.MemberId,
              PartyId: user.PartyId,
              Salutation: user.Salutation,
      
              DOB: new Date(user.DOB).toLocaleDateString('en-TT'),
              DOBstr: new Date(user.DOB).toLocaleDateString('en-TT'),
              AnniversaryDate: new Date(user.AnniversaryDate).toLocaleDateString('en-TT'),
              AnniversaryDatestr: new Date(user.AnniversaryDate).toLocaleDateString('en-TT'),
              Aadhaar: user.Aadhaar,
              IsDOBCalculated: user.IsDOBCalculated,
      
              compName: user.compName ? user.compName : '',
              compAddress: user.compAddress ? user.compAddress : '',
              compState: user.compState ? user.compState : '',
              compPin: user.compPin ? user.compPin : '',
              compPhone1: user.compPhone1 ? user.compPhone1 : '',
              compPhone2: user.compPhone2 ? user.compPhone2 : '',
              compMail: user.compMail ? user.compMail : '',

              RegMob2: user.RegMob2,            // for Business type.
              GstIn: user.GstIn,
              LicenceNo: user.LicenceNo,
              ContactPerson: user.ContactPerson,
              BusinessType: user.BusinessType,
              UserRegTypeId: user.UserRegTypeId
          })))
          setOTP({isOpen: false, recievedValue: 'null', enteredValue: '', sent: false, verified: true, read_only: false})
          setPersonalFields(true);
      }
  }, [isLoggedIn, user, userRegTypeId.CodeId, loginType]);

  const handleRegInput = (e) => {
    const {name, value} = e.target;
    setRegData(preValue => {
      return {...preValue, [name]: value};
    });
  }

  
  useEffect(() => {
    const getSpecializations = async () => {
      dispatch(setAppLoading(true));
      const res = await axios.get(`${baseUrl}/api/Values/Get?CID=${compCode}&p1=0`, {});
      dispatch(setAppLoading(false));
      if (res.data.length > 0) {
        setSpecializations(res.data);
      } else {
        setSpecializations([]);
      }
    }
    if (loginType.level === uType.DOCTOR.level || loginType.level === uType.POLYCLINIC.level) getSpecializations()
  }, [loginType.level])

  const makeRegisterationRequest = async (params: any) => {
    // console.log(params);
    
      try {
          dispatch(setAppLoading(true));
          const res = await axios.post(`${baseUrl}/api/UserReg/Post`, params);
          dispatch(setAppLoading(false));
          if (res.data[1].length > 3) { 
              return true;
          } else {
              alert('Something Went wrong, Please try again later.');
              return false;
          }      
      } catch (err) {
          console.log(err);
          return false;
      }
  } 

  const handleRegFormSubmit = async (e) => {
    e.preventDefault();
    if (otp.verified) {
      if (regData.RegMob1.length < 10) return alert('phone number is invalid, please try again.');
      if (!regData.Salutation.length) return alert('Please select your salutation');
      if (!regData.Name.length) return alert('Please enter your Name');
      if (!regData.Gender) return alert('Please select your Gender');
      if (regData.UserPassword.length < 4) return alert('Minimum length for password is 4.');
      if (regData.Pin.length < 4) return alert('Please enter a valid Pin Code.');
      if (regData.DOBstr.length < 4) return alert('Please enter your Date of Birth.');
      // if (regData.Address.length < 4) return alert('Please enter your valid address.');
      let status = await makeRegisterationRequest({ ...regData });
      if (status) {
        makeLoginRequest({ phone: regData.RegMob1, password: regData.UserPassword, EncCompanyId: compCode });
        // let loginStatus = await refreshUserInfo(regData);
        // if (loginStatus) {
        //   dispatch(setLogin(true));
        //   dispatch(setModal({name: 'LOGIN', state: false, data: {type: uType.PATIENT}}))
        // }
      } 
    }
  } 

  // const refreshUserInfo = async (params: any) => {
  //   try {
  //       dispatch(setAppLoading(true));
  //       const body = { UserName: params.RegMob1, UserPassword: params.UserPassword, EncCompanyId: compCode };
  //       const res = await axios.post(`${baseUrl}/api/UserAuth/CheckCompLogin`, body);
  //       dispatch(setAppLoading(false));
  //       if (res.data.Remarks === 'INACTIVE') {
  //           alert('THIS USER ID IS INACTIVE')
  //           return false;
  //       } else if (res.data.UserId) {
  //           dispatch(setUser(res.data));
  //           localStorage.setItem("userLoginData", encrypt({ phone: params.RegMob1, password: params.UserPassword, compCode: compCode }));
  //           return true;
  //       } else {
  //           alert('We could not log you in, Please log in again manually.');
  //           return false;
  //       }
  //   } catch (err) {
  //       alert(err)
  //   }
  // }
  
  const handleNext = async (e) => {
      e.preventDefault();
      if (!isLoggedIn && !otp.sent) {
          if (regData.RegMob1.length < 10) return alert('please enter a valid phone number.');
          const userExist = await checkExistingUser();
          if (userExist) return;
          const receivedOtp = await makeOtpRequest();
          setOTP({...otp, isOpen: true, sent: true, recievedValue: receivedOtp});
      } else if (otp.sent) {
          if (compCode !== defaultId) {
              if (otp.recievedValue !== otp.enteredValue) return alert('Wrong OTP.');
          }
          setOTP({...otp, isOpen: false, verified: true, read_only: true});
          setPersonalFields(true);
      }
  }

  const checkExistingUser = async () => {
    if (regData.RegMob1.length > 9) {
      dispatch(setAppLoading(true));
      const res = await axios.get(`${baseUrl}/api/UserReg/Get?UN=${regData.RegMob1}`);
      dispatch(setAppLoading(false));
      if (res.data === 'Y') {
        setLoginError({status: true, message: 'This number is already registered.'});
        setLoginData(pre => ({ ...pre, phone: regData.RegMob1 }))
        setRegData(pre => ({ ...pre, RegMob1: '' }))
        setActiveTab('login');
        return true;
      } else {
        setLoginError({status: false, message: ''});
        return false;
      }
    }
  }

  const makeOtpRequest = async () => {
    dispatch(setAppLoading(true));
    const res = await axios.get(`${baseUrl}/api/UserReg/Get?Id=0&name=Subscriber&mob=${regData.RegMob1}&compId=${compCode}`);
    dispatch(setAppLoading(false));
    if (res.status === 200) {
      return res.data;
    }
    alert('An Error Occured, Try again later.');
    return '5555';
  }

  // NEW WORK --------------------------------------------------------------------------------------------------------------

  // Registration form state

  const handleDobChange = (date: any) => {
    const birthDate = dayjs(date);
    const today = dayjs();
    const years = today.diff(birthDate, "year");
    const months = today.diff(birthDate.add(years, "year"), "month");
    const days = today.diff(birthDate.add(years, "year").add(months, "month"), "day");
    setRegData(pre => ({...pre, DOB: birthDate.format("DD/MM/YYYY"), DOBstr: birthDate.format("DD/MM/YYYY"), AgeDay: days, AgeMonth: months, Age: years, IsDOBCalculated: 'N'}));
  };
  
  const handleFormClose = () => {               
    dispatch(setModal({name: 'LOGIN', state: false, data: {type: uType.PATIENT}}))               
  }

  const features = [
    {
      icon: LogIn,
      text: "Login or Register",
      bgColor: "bg-primary-100",
      textColor: "text-primary-600",
    },
    {
      icon: CalendarClock,
      text: "Book Doctor Appointment",
      bgColor: "bg-green-100",
      textColor: "text-green-600",
    },
    {
      icon: FlaskRound,
      text: "Book Lab Tests",
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-600",
    },
    {
      icon: FileText,
      text: "View Medical Records",
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
    },
    {
      icon: Users,
      text: "Add Family Members",
      bgColor: "bg-pink-100",
      textColor: "text-pink-600",
    },
    {
      icon: MoreHorizontal,
      text: "And Much More.....",
      bgColor: "bg-gray-100",
      textColor: "text-gray-600",
    },
  ];

  const handleAgeChange = (type: string, value: string) => {
    const updatedAge = { AgeDay: regData.AgeDay, AgeMonth: regData.AgeMonth, Age: regData.Age, [type]: value };
    const newDate = dayjs()
      .subtract(Number(updatedAge.Age) || 0, "year")
      .subtract(Number(updatedAge.AgeMonth) || 0, "month")
      .subtract(Number(updatedAge.AgeDay) || 0, "day");
    setRegData(pre => ({...pre, ...updatedAge, DOB: dayjs(newDate).format("DD/MM/YYYY"), DOBstr: dayjs(newDate).format("DD/MM/YYYY"), IsDOBCalculated: 'Y'}))
  };

  const backToLogin = () => {
    setActiveTab('login');
    setLoginError({status: false, message: ''});
  }

  const toggleGender = (item: string) => {
      let female = ['Ms', 'Mrs', 'Miss'];
      if (female.includes(item)) {
          setRegData(pre => ({...pre, Gender: 105, GenderDesc: 'Female'}));
      } else {
          setRegData(pre => ({...pre, Gender: 104, GenderDesc: 'Male'}));
      }
  }

  return (
    <div className="bg-white lg:rounded-lg lg:shadow-xl w-full overflow-hidden flex flex-col">
      <div className="bg-white px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-base sm:text-xl font-medium text-slate-700">Please Login or Register to continue as a <span className="font-bold">{uType[loginType.title as keyof typeof uType]?.description}</span></h2>
        <button onClick={handleFormClose} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X size={20} className="sm:w-6 sm:h-6" />
        </button>
      </div>
      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-80 bg-gray-50 p-4 sm:p-6 overflow-y-auto border-b md:border-b-0 md:border-r border-gray-200">
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index + "feature"} className="flex items-center space-x-3 lg:p-3 rounded-lg lg:bg-white lg:shadow-sm">
                <div className={`w-8 h-8 rounded-full ${feature.bgColor} flex items-center justify-center`}>
                  <feature.icon className={`w-4 h-4 ${feature.textColor}`} />
                </div>
                <span className="text-gray-700 text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={`flex-1 p-4 sm:p-6 ${isDatePickerOpen ? "overflow-hidden" : "overflow-y-auto"}`}>
          <div className="flex mb-6 text-sm sm:text-base">
            <button onClick={() => setActiveTab("login")} className={`flex-1 py-2 sm:py-3 px-4 sm:px-6 text-center font-medium rounded-l-lg transition-colors ${activeTab === "login" ? "bg-gradient-to-r to-secondary-500 from-primary-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} >
              LOGIN
            </button>
            <button onClick={() => setActiveTab("registration")} className={`flex-1 py-2 sm:py-3 px-4 sm:px-6 text-center font-medium rounded-r-lg transition-colors ${activeTab === "registration" ? "bg-gradient-to-r to-secondary-500 from-primary-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`} >
              REGISTRATION
            </button>
          </div>
          {activeTab === "forgotPassword" && (
            <ForgotPassword backToLogin ={backToLogin} />
          )}
          {activeTab === "login" && (
            <form onSubmit={handleLoginFormSubmit} className="space-y-6">
              <FormField label="Mobile Number" required>
                <input type="text" name="phone" maxLength={10} value={loginData.phone} onChange={(e) => handleNumberInputs(e, setLoginData)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500 focus:ring-1 focus:ring-secondary-500" placeholder="Enter your mobile number" required />
              </FormField>
              <FormField label="Password" required>
                <input type="password" value={loginData.password} onChange={(e) => setLoginData(pre => ({...pre, password: e.target.value}))} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500 focus:ring-1 focus:ring-secondary-500" placeholder="Enter your password" required />
              </FormField>
              {loginError.status && <div className="text-left text-rose-500 hover:text-primary-600 text-sm font-medium">{loginError.message}</div>}
              <div className="text-left">
                <button type="button" onClick={() => setActiveTab('forgotPassword')} className="text-primary-500 cursor-pointer hover:text-primary-600 text-sm font-medium transition-colors">
                  Forgot Password ?
                </button>
              </div>
              <div className="flex justify-end pt-2">
                <button onClick={handleLoginFormSubmit} type="submit" className="bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-medium py-3 px-8 rounded-lg transition-colors">
                  SUBMIT
                </button>
              </div>
            </form>
          )}
          {activeTab === "registration" && (
            <form onSubmit={handleRegFormSubmit}>
              <>
                <div className="space-y-5">
                  <FormField label="Mobile Number" required>
                    <input type="text" maxLength={10} name="RegMob1" value={regData.RegMob1} onChange={(e) => handleNumberInputs(e, setRegData)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500 focus:ring-1 focus:ring-secondary-500" placeholder="Enter your mobile number" required />
                  </FormField>  
                  {otp.isOpen && <FormField label="OTP" required>
                    <input type="text" value={otp.enteredValue} onChange={(e) => setOTP(pre => ({...pre, enteredValue: e.target.value }))} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500 focus:ring-1 focus:ring-secondary-500" placeholder="Enter your OTP" required />
                  </FormField>}
                  {!personalFields && <div className="flex pt-2">
                      {otp.isOpen || <p>We'll send you an OTP !</p>}
                      <button onClick={handleNext} type="submit" className="ml-auto bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-medium py-3 px-8 rounded-lg transition-colors">NEXT</button>
                  </div>}
                </div>
                {personalFields && <><div>
                  <div className="text-lg font-semibold text-gray-800 my-4">Personal Information</div>
                  <div className="flex flex-wrap w-full">
                    <div className="w-full md:w-[30%] py-2 px-1">
                      <FormField label="Salutation" required>
                        <Select options={salutations} value={salutations.find((opt) => opt.value === regData.Salutation) || null}
                          onChange={(selected) => {setRegData(pre => ({...pre, Salutation: selected ? selected.value : ""})); toggleGender(selected?.value ?? '')}}
                          unstyled placeholder="-Select-" className="react-select-container w-full" classNamePrefix="react-select"
                          getOptionLabel={(option) => option.title}
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              borderWidth: "1px",
                              borderRadius: "8px",
                              padding: "8px 8px",
                              borderColor: state.isFocused ? "#14b8a6" : "#d1d5db", // secondary-500 vs gray-300
                            }),
                            dropdownIndicator: (base, state) => ({
                              ...base,
                              color: state.isFocused ? "#14b8a6" : "#6b7280", // secondary-500 when focused, gray-500 otherwise
                              padding: "0 8px",
                              transition: "transform 0.2s ease",
                              transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : undefined,
                            }),
                            menu: (base, state) => ({
                              ...base,
                              zIndex: "3",
                              borderWidth: "1px",
                              borderColor: "#d1d5dc",
                            }),
                            option: (base, state) => ({
                              ...base,
                              backgroundColor: state.isSelected ? "#14b8a6" : state.isFocused ? "#ccfbf1" : "white",
                              color: state.isSelected ? "white" : "black",
                              cursor: "pointer",
                              padding: "2px 4px",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#9ca3af", 
                            }),
                          }}
                        />
                      </FormField>
                    </div>
                    <div className="w-full md:w-[70%] py-2 px-1">
                      <FormField label="Name" required>
                        <input name="Name" type="text" value={regData.Name} autoComplete="off" onChange={handleRegInput} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" required />
                      </FormField>
                    </div>
                    <div className="w-full md:w-[25%] py-2 px-1">
                      <FormField label="Gender" required>
                        <Select options={gender} value={gender.find((opt) => opt.CodeId == regData.Gender)} onChange={(selected) => setRegData(pre => ({...pre, Gender: selected?.CodeId ?? 0, GenderDesc: selected?.Description ?? '' }))}
                          unstyled placeholder="-Select-" className="react-select-container w-full" classNamePrefix="react-select"
                          getOptionLabel={(option) => option.Description}
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              borderWidth: "1px",
                              borderRadius: "8px",
                              padding: "8px 8px",
                              borderColor: state.isFocused ? "#14b8a6" : "#d1d5db",
                            }),
                            dropdownIndicator: (base, state) => ({
                              ...base,
                              color: state.isFocused ? "#14b8a6" : "#6b7280", 
                              padding: "0 8px",
                              transition: "transform 0.2s ease",
                              transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : undefined,
                            }),
                            menu: (base, state) => ({
                              ...base,
                              zIndex: "3",
                              borderWidth: "1px",
                              borderColor: "#d1d5dc",
                            }),
                            option: (base, state) => ({
                              ...base,
                              backgroundColor: state.isSelected ? "#14b8a6" : state.isFocused ? "#ccfbf1" : "white",
                              color: state.isSelected ? "white" : "black",
                              cursor: "pointer",
                              padding: "2px 4px",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#9ca3af", 
                            }),
                          }}
                        />
                      </FormField>
                    </div>
                    <div className="w-full md:w-[30%] py-2 px-1">
                      <FormField label="DOB" required>
                        <Flatpickr className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" 
                          value={regData.DOB}
                          onChange={([date]) => { handleDobChange(date); }}
                          options={{
                            dateFormat: "d/m/Y",
                            disableMobile: true,
                            onOpen: () => setIsDatePickerOpen(true),
                            onClose: () => setIsDatePickerOpen(false),
                          }}
                        />
                      </FormField>
                    </div>

                    <div className="w-full md:w-[45%] grid grid-cols-3 gap-2 py-2 px-1">
                      <FormField label="Years">
                        <input type="text" value={regData.Age} maxLength={2} onChange={(e) => handleAgeChange("Age", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" />
                      </FormField>
                      <FormField label="Months">
                        <input type="text" value={regData.AgeMonth} maxLength={2} onChange={(e) => handleAgeChange("AgeMonth", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" />
                      </FormField>
                      <FormField label="Days">
                        <input type="number" value={regData.AgeDay} maxLength={2} onChange={(e) => handleAgeChange("AgeDay", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50" />
                      </FormField>
                    </div>

                    {(loginType.level === uType.DOCTOR.level || loginType.level === uType.POLYCLINIC.level) && <div className="w-full py-2 px-1 flex gap-3">
                      <FormField label="Qualification">
                        <input type="text" name="Qualification" value={regData.Qualification} onChange={handleRegInput} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                      </FormField>
                      <FormField label="Specialization" required containerClass='flex-1'>
                        <Select options={specializations} value={specializations.find((opt: any) => opt.SubCode == regData.SpecialistId) || null} onChange={(selected: any) => setRegData(pre => ({...pre, SpecialistId: selected?.SubCode ?? '' }))}
                          unstyled placeholder="-Select-" className="react-select-container w-full" classNamePrefix="react-select"
                          getOptionLabel={(option: any) => option.Description}
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              borderWidth: "1px",
                              borderRadius: "8px",
                              padding: "8px 8px",
                              borderColor: state.isFocused ? "#14b8a6" : "#d1d5db",
                            }),
                            dropdownIndicator: (base, state) => ({
                              ...base,
                              color: state.isFocused ? "#14b8a6" : "#6b7280", 
                              padding: "0 8px",
                              transition: "transform 0.2s ease",
                              transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : undefined,
                            }),
                            menu: (base, state) => ({
                              ...base,
                              zIndex: "3",
                              borderWidth: "1px",
                              borderColor: "#d1d5dc",
                            }),
                            option: (base, state) => ({
                              ...base,
                              backgroundColor: state.isSelected ? "#14b8a6" : state.isFocused ? "#ccfbf1" : "white",
                              color: state.isSelected ? "white" : "black",
                              cursor: "pointer",
                              padding: "2px 4px",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#9ca3af", 
                            }),
                          }}
                        />
                      </FormField>
                    </div>}

                    {(loginType.level === uType.DOCTOR.level || loginType.level === uType.POLYCLINIC.level || loginType.level === uType.PROVIDER.level) && <div className="w-full py-2 px-1">
                      <FormField label="Reg. No.">
                        <input type="text" name="LicenceNo" value={regData.LicenceNo} onChange={handleRegInput} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                      </FormField>
                    </div>}
                    
                    <div className="w-full py-2 px-1">
                      <FormField label="Address">
                        <input type="text" name="Address" value={regData.Address} onChange={handleRegInput} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                      </FormField>
                    </div>

                    <div className="w-full md:w-[34%] py-2 px-1">
                      <FormField label="City">
                        <input type="text" name="City" value={regData.City} onChange={handleRegInput} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                      </FormField>
                    </div>
                    <div className="w-full md:w-[33%] py-2 px-1">
                      <FormField label="State" required>
                        <Select options={states} value={states.find((opt) => opt.CodeId == regData.State)} onChange={(selected) => setRegData(pre => ({...pre, State: selected?.CodeId ?? 0, StateName: selected?.Description ?? '' }))}
                          unstyled placeholder="-Select-" className="react-select-container w-full" classNamePrefix="react-select"
                          getOptionLabel={(option) => option.Description}
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              borderWidth: "1px",
                              borderRadius: "8px",
                              padding: "8px 8px",
                              borderColor: state.isFocused ? "#14b8a6" : "#d1d5db",
                            }),
                            dropdownIndicator: (base, state) => ({
                              ...base,
                              color: state.isFocused ? "#14b8a6" : "#6b7280", 
                              padding: "0 8px",
                              transition: "transform 0.2s ease",
                              transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : undefined,
                            }),
                            menu: (base, state) => ({
                              ...base,
                              zIndex: "3",
                              borderWidth: "1px",
                              borderColor: "#d1d5dc",
                            }),
                            option: (base, state) => ({
                              ...base,
                              backgroundColor: state.isSelected ? "#14b8a6" : state.isFocused ? "#ccfbf1" : "white",
                              color: state.isSelected ? "white" : "black",
                              cursor: "pointer",
                              padding: "2px 4px",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#9ca3af", 
                            }),
                          }}
                        />
                      </FormField>
                    </div>
                    <div className="w-full md:w-[33%] py-2 px-1">
                      <FormField label="Pin Code" required>
                        <input type="text" name="Pin" value={regData.Pin} maxLength={6} onChange={handleRegInput} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" required />
                      </FormField>
                    </div>
                    <div className="w-[50%] py-2 px-1">
                      <FormField label="Password" required>
                        <input type="password" name="UserPassword" value={regData.UserPassword} onChange={handleRegInput} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" placeholder="Enter password" required />
                      </FormField>
                    </div>
                    <div className="w-[50%]">
                      <p className="lg:mt-4 ml-4 text-sm text-orange-500">Keep your password for future logins.</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <button onClick={handleRegFormSubmit} type="submit" className="bg-secondary-500 hover:bg-secondary-600 text-white font-medium py-3 px-8 rounded-lg transition-colors">
                    SUBMIT
                  </button>
                </div></>}
              </>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;


const ForgotPassword = ({ backToLogin }: any) => {

  const [forgotPasswordModal, setForgotPasswordModal] = useState({passwordRecoveryNumber: '', msg: ''});
  const [isPasswordSent, setPasswordSent] = useState(false);
  const compCode = useSelector((i: RootState) => i.compCode);
  const dispatch = useDispatch()

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    sendPassword();
  }

  const goToLogin = () => {
    backToLogin();
    setForgotPasswordModal({passwordRecoveryNumber: '', msg: ''});
    setPasswordSent(false);
  }

  const sendPassword = async () => {
    dispatch(setAppLoading(true))
    const res = await axios.get(`${baseUrl}/api/UserAuth/Get?id=0&UN=${forgotPasswordModal.passwordRecoveryNumber}&CID=${compCode}&Type=FP`, {});
    dispatch(setAppLoading(false))
    if (res.data === 'Y') {
      setForgotPasswordModal(pre => ({...pre, passwordRecoveryNumber: '', msg: 'Your Password has been sent to your registered mobile number. please check !'}))
      setPasswordSent(true);
    } else {
      setForgotPasswordModal(pre => ({...pre, passwordRecoveryNumber: '', msg: 'This number is not Registered.'}))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormField label="Mobile Number" required>
        <input maxLength={10} name="passwordRecoveryNumber" onChange={(e) => handleNumberInputs(e, setForgotPasswordModal)} value={forgotPasswordModal.passwordRecoveryNumber} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500 focus:ring-1 focus:ring-secondary-500" placeholder="Enter your mobile number" type="text" />
      </FormField>

      {forgotPasswordModal.msg && <div className="text-left text-rose-500 hover:text-primary-600 text-sm font-medium">{forgotPasswordModal.msg}</div>}
      <div className="flex justify-between pt-2">
        <button onClick={() => goToLogin()} type="button" className="bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-medium py-3 px-8 rounded-lg transition-colors">BACK TO LOGIN</button>
        {isPasswordSent || <button type="submit" className="bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-medium py-3 px-8 rounded-lg transition-colors">GET PASSWORD</button>}
      </div>
    </form>
  )

  // return (
  //   <form onSubmit={handleForgotPasswordForm} style={{fontSize: '1.2em'}} className='d-flex justify-content-center'>
  //     <div className='w-100'>
  //       <h4 className="card-title" style={{fontSize: '1em'}}>Reset Your Password.</h4>
  //       <div className="row gx-2">
  //         <div className="col-12">
  //           <div className="form-group form-focus focused" id="forgotPassword">
  //             <label className="focus-label"><b className='text-danger'>* </b>Mobile Number</label>
  //             <input name="passwordRecoveryNumber" onChange={(e) => handleNumberInputs(e, setForgotPasswordModal)} value={forgotPasswordModal.passwordRecoveryNumber} required className="form-control floating" tabIndex={1} id="password_recovery_number" maxLength={10} />
  //           </div>
  //           <p className="text-danger" style={{display: forgotPasswordModal.msg ? 'block' : 'none'}}>{forgotPasswordModal.msg}</p>
  //           <div className='d-flex gap-3 justify-content-end'>
  //             <button onClick={() => goToLogin()} type="button" className="d-block btn btn-primary text-sm" style={{"minWidth": "9rem"}}>BACK TO LOGIN</button>
  //             {!isPasswordSent && <button type="submit" className="d-block btn btn-primary text-sm" style={{"minWidth": "9rem"}}>GET PASSWORD</button>}
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </form>
  // )
}