// @ts-nocheck
'use client';
import React, { useEffect, useMemo, useState } from "react";
import { Home, ChevronRight, User, Users, Phone, MapPin, Edit2, Plus, Camera, Mail, Calendar, Shield, ChevronDown, X, Check, Trash2, UserPlus, Heart, CreditCard, Clock, FileText, Settings, LogOut, Bell, Star, Activity, Building, Globe, SquarePen, Eye, CalendarDays, FlaskConical, Files, ReceiptIndianRupee, CircleX, Contact, Search, PlusCircle, MinusCircle, ChevronLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { getFrom, GridLoader, groupBy, hasAccess, mmDDyyyyDate, NoContent, sumByKey, updateParam, uType, VenoImage } from "@/components/utils";
import { baseUrl, BCROY_ID, BSN_ID, defaultId } from "@/constants";
import { Link, useNavigate, useSearchParams } from "@/lib/router";
import { setMembers, setModal } from "@/store/slices/slices";
import { MyModal } from "@/components/modals";
import StatsCards from "../reports/report_1";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/light.css"; // You can choose a different theme

const PatientProfile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeTab, setActiveTab] = useState("profile");

  //   NEW WORK ------------------------------------------------------------------------------------------------------------------
  const user = useSelector((i: RootState) => i.user as Record<string, any>);
  const compCode = useSelector((i: RootState) => i.compCode);
  const { selectedMember, membersList, status: memberStatus, error } = useSelector((i: RootState) => i.members as any);
  const { selected: selectedCompany, list: companiesList } = useSelector((i: RootState) => i.companies as any);
  const [showEditModal, setShowEditModal] = useState(false); 
  const [appnStatusTab, setAppnStatusTab] = useState("pending"); 
  const [labTestStatusTab, setLabTestStatusTab] = useState("pending"); 

  const [appnDayTab, setAppnDayTab] = useState("today");
  const [testDayTab, setTestDayTab] = useState("today");
  const [appnData, setAppnData] = useState({ loading: false, data: { PartyFollowupList: [] }, err: { status: false, msg: "" } });
  const [labData, setLabData] = useState({ loading: false, data: { PartyFollowupList: [] }, err: { status: false, msg: "" } });
  const [sampleCollectionData, setSampleCollectionData] = useState({ loading: false, data: { PartyFollowupList: [] }, err: { status: false, msg: "" } });

  const [searchParams, setSearchParams] = useSearchParams();
  const defaultStatusTab = compCode === BSN_ID ? 'confirmed' : 'pending'

  let tab = searchParams.get("tab") ?? 'profile';
  let day = searchParams.get("day") ?? 'today';
  let status = searchParams.get("status") || defaultStatusTab; 

  const tabs = { appn: "appointments", lab: "labTests", profile: 'profile', sampleCollection: 'sampleCollection', prescriptions: 'prescriptions', payments: 'payments', health: 'health', settings: 'settings' };
  const days: Record<'today' | 'upcoming' | 'previous', { name: string; apiParam: string }> = { today: { name: "today", apiParam: "ENQ" }, upcoming: { name: "upcoming", apiParam: "UENQ" }, previous: { name: "previous", apiParam: "PENQ" } };
  const isPatient = user.UserLevelSeq === uType.PATIENT.level;
  const isMarketBy = false // (user.UserLevelSeq === uType.MARKETBY.level) || (user.UserLevelSeq === uType.PROVIDER.level);

  // useEffect(() => {
  //   if (!selectedCompany.EncCompanyId) return;
  //   let controller = new AbortController();
  //   let currDay = days[day];
  //   if (currDay) {
  //     getAppnData(currDay.apiParam, controller.signal);
  //     getLabData(currDay.apiParam, controller.signal);
  //   } else {
  //     getAppnData("ENQ", controller.signal);
  //     getLabData("ENQ", controller.signal);
  //   }
  //   return () => controller.abort();
  // }, [user.UserId, selectedCompany.EncCompanyId, day]);

  useEffect(() => {
    let currDay = days[day as keyof typeof days];
    if (currDay) {
      setAppnDayTab(currDay.name);
      setTestDayTab(currDay.name);
    } else {
      setAppnDayTab('today');
      setTestDayTab('today');
    }
  }, [day]);

  useEffect(() => {
    let currTab = tabs[tab as keyof typeof tabs];
    if (currTab) setActiveTab(currTab);
  }, [tab]);
  
  useEffect(() => {
    setSampleCollectionData(pre => ({...pre, loading: labData.loading }));
  }, [labData]);

  useEffect(() => {
    if (status) {
      setLabTestStatusTab(status)
      setAppnStatusTab(status)
    }
  }, [status]);

  const sidebarItems = [
    { id: "profile", label: "Profile", icon: User, active: true, to: 'profile' }, // '/profile?tab=profile'
    // { id: "appointments", label: "Appointments", icon: Calendar, to: 'appn' }, // `/profile?tab=appn&day=${days[day].name}`
    // { id: "labTests", label: "Lab Tests", icon: FlaskConical, to: 'lab' }, // `/profile?tab=lab&day=${days[day].name}`
    // { id: "sampleCollection", label: "Sample Collection", icon: FileText, to: 'sampleCollection' }, // '/profile?tab=sampleCollection'
    // { id: "prescriptions", label: "Prescriptions", icon: FileText, to: 'prescriptions' }, // '/profile?tab=prescriptions'
    // { id: "payments", label: "Payment History", icon: CreditCard, to: 'payments' }, // '/profile?tab=payments'
    // { id: "health", label: "Health Records", icon: Heart, to: 'health' }, // '/profile?tab=health'
    // { id: "settings", label: "Settings", icon: Settings, to: 'settings' }, // '/profile?tab=settings'
  ];

  const splitData = (data: any[]): Record<'pending' | 'confirmed' | 'completed' | 'cancelled', any[]> => {
    return {
      'pending': data.filter((i: any) => (i.IsAppConfirmed !== "Y" && i.Status !== "Y" && i.IsCanceled !== "Y")),
      'confirmed': data.filter((i: any) => (i.IsAppConfirmed === "Y" && i.Status !== 'Y')),
      'completed': data.filter((i: any) => i.Status === "Y"),
      'cancelled': data.filter((i: any) => i.IsCanceled === "Y"),
    }
  }

  const AppointmentSection = ({ data }: any) => {
    if (data.loading) {
      return <GridLoader count={1} />;
    } else if (data.err.status) {
      return <h4>An Error Occured.</h4>;
    } else {
      if (!stageItems.length) return <NoContent head={"No Appointments Found"} textClass="text-rose-600 mb-3" />;
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {stageItems.map((item: any) => (
            <AppointmentCard key={item.AutoId} data={item} appnStatus={'pending'} />
          ))}
        </div>
      );
    }
  };

  const LabSection = ({ data, sampleCollection }: any) => {

    let nData = data.data.PartyFollowupList;

    // if (sampleCollection) {
    //   nData = nData.filter((i: any) => i.EnqType === 'Sample Collection');
    // } else {
    //   nData = nData.filter((i: any) => i.EnqType !== 'Sample Collection');
    // }

    if (data.loading) {
      return <GridLoader count={1} />;
    } else if (data.err.status) {
      return <h4>An Error Occured.</h4>;
    } else {
      let items = [];
      let appnStatus = '';
      if (labTestStatusTab === "pending") {
        items = splitData(nData)['pending']
        appnStatus = 'pending'
      } else if (labTestStatusTab === "confirmed") {
        items = splitData(nData)['confirmed']
        appnStatus = 'confirmed'
      } else if (labTestStatusTab === "completed") {
        items = splitData(nData)['completed']
        appnStatus = 'completed'
      } else if (labTestStatusTab === "cancelled") {
        items = splitData(nData)['cancelled']
        appnStatus = 'cancelled'
      }
      if (!items.length) return <NoContent head={"No Lab Tests Found"} textClass="text-rose-600 mb-3" />;
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item, index) => (
            <LabTestCard key={item.LocationItemId} data={item} appnStatus={appnStatus} />
          ))}
        </div>
      );
    }
  };

  const MarketByAppnView = ({ appnData, item }: any) => {
    console.log(appnData);
    
    const [open, setOpen] = useState(false);
    return (
      <div className="p-4 bg-amber-50/70 border border-sky-200/70 rounded-xl cursor-pointer">
        <div className={`flex gap-3 items-center ${open && 'pb-4'}`} onClick={() => setOpen(!open)}>
          {open ? <MinusCircle size={22} /> : <PlusCircle size={22} />}
          <h4 className="text-base font-semibold text-slate-700 text-left">{item}</h4>
        </div>
        {/* <div className="text-center w-full">
            <Calendar className="h-8 w-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm text-slate-600">No Entries</p>
        </div> */}
        {open ? <AppointmentSection data={appnData} emptyLabel={"No Appointments Found."} /> : null}
      </div>
    )
  }

  // Member grouping work.
  const primaryUser = membersList.find((i: any) => i.MemberId === user.MemberId);
  const allMembers = membersList.filter((i: any) => i.MemberId !== selectedMember.MemberId);  

  const groupedMembers = groupMembers(allMembers) || {};
  const members = Object.values(groupedMembers); 

  const providers = ["Anurag Singh", "Vishwas Rao", "Krishanu Maity", "Anubhav Sinha", "Anup Soni", "Raghav Juyal", "Nimesha Gupta", "Nirmal Parekh", "Jayanta Bhandari"];
  const [providersList, setProvidersList] = useState(providers);
  const [activeProvider, setActiveProvider] = useState('All')
  const [searchProvider, setSearchProvider] = useState('');


  // NEW DASHBOARD IMPLEMENTAION

  const [department, setDepartment] = useState({ loading: false, data: { PatientRegList: [], tabs: [] }, err: { status: false, msg: "" } });
  const [selectedDepartment, setSelectedDepartment] = useState<any>({});
  const [selectedStage, setSelectedStage] = useState<any>({});
  const [appointments, setAppointments] = useState({ loading: false, data: { PartyMasterList: [] }, err: { status: false, msg: "" } });

  const [fromDate, setFromDate] = useState(new Date().toLocaleDateString('en-TT'));
  const [toDate, setToDate] = useState(new Date(mmDDyyyyDate(fromDate, '/', '/')).toLocaleDateString('en-TT'));
  const range: Record<'day' | 'week' | 'month', number> = { day: 1, week: 7, month: 30 }
  const [duration, setDuration] = useState<'day' | 'week' | 'month'>('day');
  const [firstClick, setFirstClick] = useState(false);

  useEffect(() => {
    if (!selectedCompany.EncCompanyId) return;
    let controller = new AbortController();
    getDepartments(controller.signal, user, selectedCompany);
    return () => controller.abort();
  }, [user.UserId, selectedCompany.EncCompanyId]);

  const getDepartments = async (signal: AbortSignal, user: Record<string, any>, company: Record<string, any>) => {
    if (user.UserId > 1) {
      const res = await getFrom(`${baseUrl}/api/DashBoard/Get?UserId=${user.UserId}&CID=${company.CompanyId}&Location=${company.LocationId}&RoleId=${user.UserRoleLevelCode}&dtfrStr=01/03/2026&dttoStr=05/03/2026`, {}, setDepartment, signal);
      if (res) {
        // let onlyOPD = res.data.PatientRegList.filter((i: any) => i.Department.includes('OPD'));
        let uniqueItems = groupBy(res.data.PatientRegList, 'Department');
        const firstStage = res.data.PatientRegList[0]?.LinkStageList[0]
        setSelectedDepartment(res.data.PatientRegList[0]);
        setSelectedStage(firstStage);
        setDepartment({...res, data: {PatientRegList: res.data.PatientRegList, tabs: uniqueItems}});
        // setDepartment(res);
      }
    }
  };

  useEffect(() => {
    if (!selectedDepartment.DeptCategory) return;
    let controller = new AbortController();
    getAppointments(selectedDepartment, user.UserId, selectedCompany, fromDate, toDate, controller.signal);
    return () => controller.abort();
  }, [user.UserId, selectedCompany.CompanyId, selectedDepartment.DeptCategory, fromDate, toDate]);

  const getAppointments = async (dept: Record<string, any>, userId: string | number, company: Record<string, any>, from: string, to: string, signal: AbortSignal) => {
    if (user.UserId > 1) {
      const res = await getFrom(`${baseUrl}/api/Appointment/GetFollowUpDetails?Category=${dept.DeptCategory}&ProcedureId=${dept.DeptId}&CID=${company.CompanyId}&LOCID=${company.LocationId}&FromDateStr=${from}&ToDateStr=${to}&UserId=${userId}&RootId=0&LevelNo=0&SearchString=${''}&ReportType=${'CURRENTSTATUS'}&SrcUserId=0`, {}, setAppointments, signal);
      if (res) {
        setAppointments(res);
      }
    }
  };


  let stageItems = appointments.data.PartyMasterList.filter(((i: any) => i.OpportunityId === selectedStage?.AutoId));

  console.log(department, stageItems);

  const handleDate = (type: 'next' | 'prev') => {
    let from = fromDate;
    let to2 = toDate;
    let preDate = mmDDyyyyDate(from, '/', '/');
    let d = new Date(preDate);
    let a: string; 

    if (firstClick && range[duration] !== 1) {
      if (type === 'next') {
        let to = new Date(mmDDyyyyDate(from, '/', '/'));
        setToDate(new Date(to.setDate(to.getDate() + range[duration])).toLocaleDateString('en-TT'));
      } else {
        let to = new Date(mmDDyyyyDate(to2, '/', '/'));
        setFromDate(new Date(to.setDate(to.getDate() - range[duration])).toLocaleDateString('en-TT'));
      }
      setFirstClick(false);
      return;
    }

    if (type === 'next') {
      a = new Date(d.setDate(d.getDate() + range[duration])).toLocaleDateString('en-TT');  
    } else {
      a = new Date(d.setDate(d.getDate() - range[duration])).toLocaleDateString('en-TT');
    }

    let to = new Date(mmDDyyyyDate(a, '/', '/'));

    if (range[duration] === 1) {
      setFromDate(a);
      setToDate(a);
      return;
    }

    setFromDate(a)
    setToDate(new Date(to.setDate(to.getDate() + range[duration])).toLocaleDateString('en-TT'));
  }

  console.log(fromDate, toDate);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-9xl mx-auto p-3 sm:px-6 lg:px-8 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 mb-4 lg:mb-6">
              <div className="text-center">

                <div className="flex lg:block gap-4">
                  <div className="w-12 h-12 lg:w-20 lg:h-20 bg-primary-600 rounded-full flex items-center justify-center lg:mb-4 lg:mx-auto">
                    <User className="h-6 lg:h-12 w-6 lg:w-12 text-white" />
                  </div>
                  <div>
                    <h2 className="lg:text-xl font-bold text-slate-900 mb-1 text-left lg:text-center">{user.Name}</h2>
                    <p className="text-xs lg:text-sm text-slate-600 mb-2 text-left lg:text-center">
                      {user.GenderDesc}, {user.Age} Years
                    </p>
                    <div className="flex items-center lg:justify-center gap-1 text-primary-600">
                      <Phone className="h-3 w-3" />
                      <span className="text-xs lg:text-sm font-medium">{user.RegMob1}</span>
                    </div>
                  </div>
                </div>

                {user.Address && <div className="flex gap-3 text-slate-500 text-xs mt-3">
                  <MapPin className="h-4 w-4" />
                  <span>{user.Address}</span>
                </div>}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 grid grid-cols-2 lg:grid-cols-1">
              {sidebarItems.map((item) => (
                <button key={item.id} onClick={() => updateParam('tab', item.to, searchParams, setSearchParams)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${activeTab === item.id ? "bg-primary-100 text-primary-700" : "hover:bg-slate-50 text-slate-600"}`}>
                  <item.icon className="h-5 w-5" />
                  <span className="text-[0.8rem] lg:text-sm font-medium">{item.label}</span>
                </button>
              ))}
              {Object.values(department.data.tabs).map((item: any, index: number) => {

                let count = sumByKey(item, 'RegCount');
                item = item[0];

                return (                                                                                                                                                  
                  // <button key={item} onClick={() => updateParam('tab', item, searchParams, setSearchParams)} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${activeTab === item ? "bg-primary-100 text-primary-700" : "hover:bg-slate-50 text-slate-600"}`}>
                  //   <Calendar className="h-5 w-5" />
                  //   <span className="text-[0.8rem] lg:text-sm font-medium">{item}</span> 
                  // </button>
                  <button key={item.DeptId} onClick={() => {
                    // updateParam('tab', item.Department, searchParams, setSearchParams);
                    setSelectedDepartment(item);
                    setSelectedStage(item?.LinkStageList[0])
                  }} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${selectedDepartment.DeptId === item.DeptId ? "bg-primary-100 text-primary-700" : "hover:bg-slate-50 text-slate-600"}`}>
                    <Calendar className="h-5 w-5" />
                    <span className="text-[0.8rem] lg:text-sm font-medium">{item.Department}</span>
                    {count ? <span className="text-rose-600 text-[0.8rem] ml-auto">{count}</span> : null}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="lg:col-span-3">
              
            {user.UserLevelSeq === uType.PATIENT.level ? null : <StatsCards />}
            {/* {isMarketBy ? <StatsCards /> : null} */}
            {isMarketBy ? <div className="bg-white rounded-tl-2xl rounded-tr-2xl shadow-sm border-x border-t border-slate-200 p-4 lg:px-6">
              <div className="flex justify-between flex-col md:flex-row gap-3">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Contact className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600" /> Professionals
                </h3>
                <div className="relative">
                    <form className="flex border border-gray-300 rounded-lg overflow-hidden bg-white" onSubmit={(e) => {
                          e.preventDefault()
                          const filtered = providers.filter((i: any) => (i.toLowerCase()).includes(searchProvider));
                          setProvidersList(filtered);
                          setActiveProvider(filtered[0])
                        }}
                    >
                        <div className="flex-1 relative">
                            {searchProvider && <X className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 cursor-pointer" onClick={() => {setSearchProvider(''); setProvidersList(providers)}} />}
                            <input onChange={(e) => setSearchProvider(e.target.value)} autoComplete='off' value={searchProvider} type="text" placeholder={`Search Professionals`} className="w-full pl-4 pr-4 py-[0.42rem] focus:outline-none" />
                        </div>
                        <button type='submit' className="px-3 py-[0.42rem] bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-medium hover:bg-indigo-600 transition-colors">
                            <Search className="w-5 h-5 text-white" />
                        </button>
                    </form>
                </div>
              </div>
              {/* <div className="flex gap-1 sm:gap-2 overflow-x-hidden mt-5">
                {providersList.map((item) => (
                  <button key={item} onClick={() => setActiveProvider(item)} className={`px-2 py-2 rounded-md text-xs sm:text-sm font-medium transition-all capitalize whitespace-nowrap ${item === 'All' && 'px-6'} ${activeProvider === item ? "bg-primary-600 text-white" : "text-slate-600 hover:text-slate-900 bg-gray-200/80"}`}>
                    {item}
                  </button>
                ))}
                {providersList.length ? null : <button className="px-2 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium text-rose-600 hover:text-rose-900 bg-rose-100">Not Found</button>}
              </div> */}
            </div> : null}

            {activeTab === "profile" && (
              <>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 lg:p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <User className="h-6 w-6 text-primary-600" />
                      Personal Information
                    </h3>
                    {/* <button onClick={() => setShowEditModal(true)} className="flex items-center gap-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
                      <Edit2 className="h-4 w-4" /> Edit Profile
                    </button> */}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex gap-4 items-center">
                        <label className="w-[8rem] text-xs text-slate-500 uppercase tracking-wider">Full Name :</label>
                        <p className="text-sm font-semibold text-slate-900">{user.Name}</p>
                      </div>
                      {user.UHID && <div className="flex gap-4 items-center">
                        <label className="w-[8rem] text-xs text-slate-500 uppercase tracking-wider">UHID :</label>
                        <p className="text-sm font-semibold text-primary-600">{user.UHID}</p>
                      </div>}
                      <div className="flex gap-4 items-center">
                        <label className="w-[8rem] text-xs text-slate-500 uppercase tracking-wider">Age :</label>
                        <p className="text-sm font-semibold text-slate-900">{user.Age} Years</p>
                      </div>
                      <div className="flex gap-4 items-center">
                        <label className="w-[8rem] text-xs text-slate-500 uppercase tracking-wider">Gender :</label>
                        <p className="text-sm font-semibold text-slate-900">{user.GenderDesc}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex gap-4 items-center">
                        <label className="w-[8rem] text-xs text-slate-500 uppercase tracking-wider">Phone Number :</label>
                        <p className="text-sm font-semibold text-slate-900">+91 {user.RegMob1}</p>
                      </div>
                      <div className="flex gap-4 items-center">
                        <label className="w-[8rem] text-xs text-slate-500 uppercase tracking-wider">Emergency Contact :</label>
                        <p className="text-sm font-semibold text-slate-900">{user.RegMob1}</p>
                      </div>
                      <div className="flex gap-4 items-center">
                        <label className="w-[8rem] text-xs text-slate-500 uppercase tracking-wider">Email :</label>
                        <p className="text-sm font-semibold text-slate-900">{user.Email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-200 flex gap-4 items-center">
                    <label className="text-xs text-slate-500 uppercase tracking-wider whitespace-nowrap">Address :</label>
                    <p className="text-sm font-semibold text-slate-900">{user.Address}</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 lg:p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <Users className="h-6 w-6 text-primary-600" />
                        {isPatient && 'Family'} Members
                      </h3>
                      {isPatient && <p className="text-sm text-slate-500 mt-1">Manage your family members for easy appointment booking</p>}
                    </div>
                    <button onClick={() => dispatch(setModal({ name: "ADD_MEMBER", state: true }))} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">
                      <UserPlus className="h-4 w-4" /> Add New Member
                    </button>
                  </div>

                  {(() => {
                    if (memberStatus === 'loading') {
                      return <GridLoader type="grid" count={3} classes='h-[90px]' containerClass='gap-3' />
                    } else if (error) {
                      return (
                        <div className="py-4 bg-rose-100 text-center w-full">
                            <p className="text-lg font-semibold text-rose-500">{error}</p>
                        </div>
                      )
                    } else {
                      return isPatient ? 
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {membersList.map((i: any) => <MemberCard key={i.MemberId} member={i} compCode={compCode} />)}
                        </div>
                        :
                        <>
                          {primaryUser?.MemberId && (
                            <>
                              <div className='bg-gray-200 py-2 px-3 mb-2 flex gap-2'>
                                  <Check strokeWidth={2.25} className="h-5 w-5 text-orange-600"/>
                                  <p className='text-orange-600 mb-0 text-[0.8rem] md:text-sm font-medium'>
                                      Primary User
                                  </p>
                              </div>
                              <MemberCard key={primaryUser?.MemberId} member={primaryUser} compCode={compCode} />
                            </>
                          )}
                          {members.flatMap((i: any) => {
                              return (
                                  <>
                                      <div className='bg-gray-200 py-2 px-3 my-2'>
                                          <p className='text-gray-800 mb-0 text-[0.8rem] md:text-sm'>
                                              {user.MemberId == i.MemberId ? 'Primary User' : `CE: ${i.UnderDoctDesc}, PE: ${i.ProviderDesc}, RE: ${i.ReferrerDesc}, ME: ${i.MarketedDesc}`}
                                          </p>
                                      </div>
                                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {i.items.map((item: any) => <MemberCard key={item.MemberId} member={item} compCode={compCode} />)}
                                      </div>
                                  </>
                              )
                          })}
                        </>
                    }
                  })()}
                </div>
              </>
            )}

            {activeTab === "appointments" && (
              <div className={`bg-white ${isMarketBy ? 'rounded-bl-2xl rounded-br-2xl' : 'rounded-2xl'} shadow-sm border border-slate-200 p-4 sm:p-6`}>
                <div className="flex justify-between mb-4 sm:mb-6 flex-wrap gap-4">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-primary-600" /> Appointments
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap">
                      <select defaultValue={duration} onChange={(e) => {setDuration(e.target.value as 'day' | 'week' | 'month'); setFirstClick(true)}} className="px-2 py-1.5 text-sm border border-gray-300 rounded flex items-center gap-1.5 hover:bg-gray-50">
                          <option value="day">Day</option>
                          <option value="week">Week</option>
                          <option value="month">Month</option>    
                      </select>
                      <div className='flex flex-wrap items-center gap-2'>
                          <div className='flex'>
                              <button className="px-1 py-1.5 bg-sky-500 rounded-tl-md rounded-bl-md cursor-pointer" onClick={() => handleDate('prev')}>
                                  <ChevronLeft size={19} className="text-white" />
                              </button>

                              <Flatpickr className="px-2 py-1.5 text-sm border border-gray-300 rounded-tr-md rounded-br-md w-[6.7rem] text-center" value={fromDate}
                                  onChange={([date]) => { setFromDate(new Date(date).toLocaleDateString('en-TT')) }}
                                  options={{
                                      dateFormat: "d/m/Y",
                                      disableMobile: true,
                                      // onOpen: () => setIsDatePickerOpen(true),
                                      // onClose: () => setIsDatePickerOpen(false),
                                  }}
                              />
                          </div>
                          <span className="text-sm text-gray-600">To</span>
                          <div className='flex'>
                              <Flatpickr className="px-2 py-1.5 text-sm border border-gray-300 rounded-tl-md rounded-bl-md w-[6.7rem] text-center" value={toDate}
                                  onChange={([date]) => { setToDate(new Date(date).toLocaleDateString('en-TT')) }}
                                  options={{
                                      dateFormat: "d/m/Y",
                                      disableMobile: true,
                                      // onOpen: () => setIsDatePickerOpen(true),
                                      // onClose: () => setIsDatePickerOpen(false),
                                  }}
                              />

                              <button className="p-1.5 rounded-tr-md rounded-br-md bg-sky-500" onClick={() => handleDate('next')}>
                                  <ChevronRight size={19} className="text-white" />
                              </button>
                          </div>
                      </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 justify-between mb-5">
                  {/* <div className="flex gap-1 sm:gap-2 p-1 bg-slate-100 rounded-full">
                    {["previous", "today", "upcoming"].map((item) => (
                      <button key={item} onClick={() => {}}
                        className={`flex-1 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all capitalize ${appnDayTab === item ? "bg-white text-primary-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                        {item}
                      </button>
                    ))}
                  </div> */}
                  <div className="flex gap-1 bg-slate-200 rounded-md overflow-x-auto justify-between">
                    {selectedDepartment?.LinkStageList?.map((item: any, index: number) => (                                                                                                                                            // appnStatusTab === item
                      <button key={item} onClick={() => {
                        // updateParam('status', item.CodeValue, searchParams, setSearchParams)
                        setSelectedStage(item);
                      }} className={`py-2 px-2 lg:px-3 text-xs sm:text-sm font-medium transition-all capitalize whitespace-nowrap ${selectedStage.AutoId === item.AutoId ? "bg-primary-500 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                        <span className="relative">{item.LinkDescription} {item.OpportunityCnt ? <span className="absolute -top-2 -right-3 text-rose-600">{item.OpportunityCnt}</span> : null}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  {isMarketBy ? 
                    <div className="space-y-2">
                      {providersList.map((item) => <MarketByAppnView appnData={appnData} item={item} />)}
                    </div> 
                    : 
                    <AppointmentSection data={appointments} emptyLabel={"No Appointments Found."} />  
                  }              

                  <Link to={'/opd'} className="mt-6 block px-4 sm:px-6 py-2 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-semibold w-full sm:w-auto">Book New Appointment</Link>
                </div>
              </div>
            )}

            {/* Lab Tests Tab */}
            {activeTab === "labTests" && (
              <div className={`bg-white ${isMarketBy ? 'rounded-bl-2xl rounded-br-2xl' : 'rounded-2xl'} shadow-sm border border-slate-200 p-4 lg:p-6`}>
                {isMarketBy ? null : <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Activity className="h-6 w-6 text-primary-600" /> Lab Tests
                </h3>}

                <div className="flex gap-1 sm:gap-2 mb-2 p-1 bg-slate-100 rounded-full">
                  {["previous", "today", "upcoming"].map((item) => (
                    <button key={item}
                      onClick={() => {updateParam('day', item, searchParams, setSearchParams)}}
                      className={`flex-1 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all capitalize ${testDayTab === item ? "bg-white text-primary-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                      {item}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 mb-4 p-1 bg-slate-100 rounded-lg">
                  {["pending", "confirmed", "completed", "cancelled"].map((item) => (
                    <button key={item} onClick={() => updateParam('status', item, searchParams, setSearchParams)} className={`flex-1 min-w-0 py-2 rounded-md text-xs sm:text-sm font-medium transition-all capitalize ${labTestStatusTab === item ? "bg-white text-primary-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                      <span className="relative">{item} {splitData(labData.data.PartyFollowupList)[item as keyof ReturnType<typeof splitData>]?.length ? <span className="absolute -top-2 -right-3 text-rose-600">{splitData(labData.data.PartyFollowupList)[item as keyof ReturnType<typeof splitData>]?.length}</span> : null}</span> 
                    </button>
                  ))}
                </div>

                <div className="text-center">
                  <LabSection data={labData} emptyLabel={"No Tests Found."} />
                  <button className="mt-6 px-6 w-full py-2 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">Book Lab Test</button>
                </div>
              </div>
            )}

            {activeTab === "sampleCollection" && (
              <div className={`bg-white ${isMarketBy ? 'rounded-bl-2xl rounded-br-2xl' : 'rounded-2xl'} shadow-sm border border-slate-200 p-4 lg:p-6`}>
                {isMarketBy ? null : <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Activity className="h-6 w-6 text-primary-600" /> Sample Collection
                </h3>}

                <div className="flex gap-1 sm:gap-2 mb-2 p-1 bg-slate-100 rounded-full">
                  {["previous", "today", "upcoming"].map((item) => (
                    <button key={item}
                      onClick={() => {updateParam('day', item, searchParams, setSearchParams)}}
                      className={`flex-1 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all capitalize ${testDayTab === item ? "bg-white text-primary-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                      {item}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 mb-4 p-1 bg-slate-100 rounded-lg">
                  {["pending", "confirmed", "completed", "cancelled"].map((item) => (
                    <button key={item} onClick={() => updateParam('status', item, searchParams, setSearchParams)} className={`flex-1 min-w-0 py-2 rounded-md text-xs sm:text-sm font-medium transition-all capitalize ${labTestStatusTab === item ? "bg-white text-primary-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                      <span className="relative">{item} {splitData(sampleCollectionData.data.PartyFollowupList)[item as keyof ReturnType<typeof splitData>]?.length ? <span className="absolute -top-2 -right-3 text-rose-600">{splitData(sampleCollectionData.data.PartyFollowupList)[item as keyof ReturnType<typeof splitData>]?.length}</span> : null}</span> 
                    </button>
                  ))}
                </div>

                <div className="text-center">
                  <LabSection data={sampleCollectionData} sampleCollection={true} emptyLabel={"No Tests Found."} />
                  <button className="mt-6 px-6 w-full py-2 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">Book Lab Test</button>
                </div>
              </div>
            )}

            {/* Pharmacy Tab */}
            {/* {activeTab === "pharmacy" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Plus className="h-6 w-6 text-primary-600" />
                  Pharmacy
                </h3>
                <div className="flex gap-2 mb-6 p-1 bg-slate-100 rounded-lg">
                  {["pending", "confirmed", "completed", "cancelled"].map((status) => (
                    <button key={status} onClick={() => setPharmacyStatusTab(status)} className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all capitalize ${pharmacyStatusTab === status ? "bg-white text-primary-600 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                      {status}
                    </button>
                  ))}
                </div>

                <div className="text-center py-12">
                  <Plus className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No pharmacy orders found</p>
                  <button className="mt-4 px-6 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold">Order Medicine</button>
                </div>
              </div>
            )} */}

            {/* Prescriptions Tab */}
            {activeTab === "prescriptions" && (
              <div className={`bg-white ${isMarketBy ? 'rounded-bl-2xl rounded-br-2xl' : 'rounded-2xl'} shadow-sm border border-slate-200 p-6`}>
                {isMarketBy ? null : <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <FileText className="h-6 w-6 text-primary-600" />
                  Prescriptions
                </h3>}
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No prescriptions available</p>
                </div>
              </div>
            )}

            {/* Payment History Tab */}
            {activeTab === "payments" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <CreditCard className="h-6 w-6 text-primary-600" />
                  Payment History
                </h3>
                <div className="text-center py-12">
                  <CreditCard className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No payment history</p>
                </div>
              </div>
            )}

            {/* Health Records Tab */}
            {activeTab === "health" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Heart className="h-6 w-6 text-primary-600" />
                  Health Records
                </h3>
                <div className="text-center py-12">
                  <Heart className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No health records available</p>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Settings className="h-6 w-6 text-primary-600" />
                  Settings
                </h3>
                <div className="text-center py-12">
                  <Settings className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">Settings coming soon</p>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
      
    
      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Edit2 className="h-6 w-6 text-primary-600" />
                Edit Profile
              </h3>
              <button onClick={() => setShowEditModal(false)} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Full Name</label>
                <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Age</label>
                  <input type="number" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Gender</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Phone Number</label>
                <input type="tel" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500" />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500" />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Address</label>
                <textarea className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500 resize-none" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Blood Group</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500">
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700 mb-2 block">Emergency Contact</label>
                  <input type="tel" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-500" />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button onClick={() => setShowEditModal(false)} className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
                <Check className="h-4 w-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientProfile;

const AppointmentCard = ({ data, appnStatus }: any) => {
  const billId = appnStatus === 'completed' ? data.RefId : data.BillId;
  return (
    <>
    {/* <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col gap-3 text-start">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary-600" />
          <p className="text-sm font-semibold text-slate-900">
            {new Date(data.NextAppDate).toLocaleDateString("en-TT")} • {data.NextAppTime}
          </p>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${data.IsAppConfirmed === "Y" ? "bg-secondary-100 text-secondary-700" : data.status === "Completed" ? "bg-slate-100 text-slate-700" : "bg-amber-100 text-amber-700"}`}>{data.IsAppConfirmed === "Y" ? "Confirmed" : "Booked"}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="text-sm">
          <p className="text-slate-500">Doctor</p>
          <p className="font-semibold text-slate-900">{data.AppointmentTo}</p>
          <p className="text-xs text-slate-500">{data.DocSpecialistDesc}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Patient</p>
          <p className="font-semibold text-slate-900">{data.PartyName}</p>
          <p className="text-xs text-slate-500">UHID: {data.UHID}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Appointment Status</p>
          <p className="font-semibold text-slate-900">{data.IsAppConfirmed === "Y" ? "Confirmed" : "Booked"}</p>
        </div>
        <div className="text-sm">
          <p className="text-slate-500">Service Status</p>
          <p className="font-semibold text-slate-900">{data.Status === "Y" ? "Done" : "Pending"}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 pt-1 justify-end">
        <Link to={`/prescription/${data.PrescriptionId}`} className={`px-3 py-2 text-sm rounded-lg bg-sky-600 text-white ${!data.PrescriptionId && `opacity-40 pointer-events-none`}`}>Prescription</Link>
        <Link to={`/invoices/${billId}?type=OPD`} className={`px-3 py-2 text-sm rounded-lg bg-slate-600 text-white ${!billId ? `opacity-40 pointer-events-none` : ''}`}>Bill</Link>
        {data.IsAppConfirmed !== 'Y' && <button className={`px-3 py-2 text-sm rounded-lg bg-rose-600 text-white`}>Cancel</button>}
      </div>
    </div> */}
    <div className="bg-gradient-to-br from-blue-50 via-gray-100 to-purple-50 rounded-xl relative shadow-1 transition-all duration-300">
      <div className="px-4 pt-4 pb-2.5">
          {data.TokenNo && <p className="text-red-600 text-[0.72rem] font-medium absolute top-[0.3rem] right-[0.6rem]">
            {/* REF : {data.TranNo} */}
            Token : {data.TokenNo}
          </p>}
          <div className="flex items-center justify-between">
              {/* <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                <User className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div> */}
            <div className="flex flex-col text-left gap-2 flex-1">
              <h3 className="text-sky-700 font-bold tracking-tight">
                {/* {data.PartyName} */}
                {data.Name}
              </h3>
              <p className="text-blue-600 text-xs font-semibold uppercase tracking-wide">
                {/* {data.AppointmentTo} */}
                {data.DoctName}
              </p>
              <p className="text-gray-600 text-[0.73rem] font-medium flex justify-between">
                MRD : {data.UHID || 'N/A'}
                {data.TranNo && <span>REF : {data.TranNo}</span>}
              </p>
              <p className="text-gray-500 text-xs flex items-center font-medium mt-1">
                <Calendar className="h-4 w-4 text-primary-600 mr-2" />
                {new Date(data.NextAppDate).toLocaleDateString("en-TT")}   
                {data.NextAppTime && <><Clock className="h-4 w-4 text-primary-600 ml-4 mr-2" /> {data.NextAppTime}</>}
              </p>
            </div>  
            <div className="mt-[1.8rem] relative hover-parent">
              {/* <ChevronRight className="w-8 h-8 text-gray-700 flex-shrink-0" /> */}
              <div className="hover-child">
                {/* <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 flex flex-col z-50 gap-1 absolute top-full right-0">
                    <Link to={`/prescription/${data.PrescriptionId}`} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap bg-sky-100 text-sky-700 cursor-pointer ${!data.PrescriptionId && `opacity-40 pointer-events-none`}`}>
                      <span className="text-[0.8rem] lg:text-sm font-medium">Prescription</span>
                    </Link>
                    <Link to={`/invoices/${billId}?type=OPD`} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap bg-sky-100 text-sky-700 cursor-pointer ${!billId ? `opacity-40 pointer-events-none` : ''}`}>
                      <span className="text-[0.8rem] lg:text-sm font-medium">Bill</span>
                    </Link>
                    <button className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap bg-sky-100 text-sky-700 cursor-pointer`}>
                      <span className="text-[0.8rem] lg:text-sm font-medium">Cancel</span>
                    </button>
                </div> */}

                <div className="absolute top-full right-0 w-fit rounded-xl bg-white shadow-lg ring-1 ring-black/5 z-20">
                  <ul className="py-3 text-sm text-gray-700 space-y-2 whitespace-nowrap">
                    {/* <li className={`${!data.PrescriptionId && `opacity-40 pointer-events-none cursor-not-allowed`}`}>
                      <Link to={`/prescription/${data.PrescriptionId}`} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 w-full">
                        <div className={`w-8 h-8 rounded-full bg-green-100 flex items-center justify-center`}>
                          <Files className={`w-4 h-4 text-green-600`} />
                        </div>
                        <div className="text-gray-700 text-sm font-medium inline-block"> Prescription </div>
                      </Link>
                    </li>
                    <li className={`${!billId && `opacity-40 pointer-events-none cursor-not-allowed`}`}>
                      <Link to={`/invoices/${billId}?type=OPD`} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 text-primary-600 font-medium">
                        <div className={`w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center`}>
                          <ReceiptIndianRupee className={`w-4 h-4 text-purple-600`} />
                        </div>
                        <span className="text-gray-700 text-sm font-medium"> Bill </span>
                      </Link>
                    </li> */}
                    {/* <li>
                      <Link to={"/investigation"} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2">
                        <div className={`w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center`}>
                          <CircleX className={`w-4 h-4 text-rose-600`} />
                        </div>
                        <span className="text-gray-700 text-sm font-medium"> Cancel </span>
                      </Link>
                    </li> */}
                  </ul>
                </div>
              </div>
            </div>
        </div>
        <p className="text-gray-500 text-xs flex items-center justify-between font-medium flex-1 mt-4">
          {appnStatus === 'cancelled' ?
            <span>Status : <span className={`text-xs text-rose-700`}> Cancelled</span></span>
          : 
          <>
            <span>Status : <span className={`text-xs ${data.IsAppConfirmed === "Y" ? "text-sky-700" : "text-amber-700"}`}> {data.IsAppConfirmed === "Y" ? "Confirmed" : "Booked"}</span></span>
            <span>Service : <span className={`text-xs ${data.Status === "Y" ? "text-emerald-700" : "text-purple-700"}`}> {data.Status === "Y" ? "Done" : "Pending"}</span></span>
          </>}
        </p>
      </div>
      <div className="flex gap-2 justify-end py-2 border-t border-gray-300 px-3.5">
        <Link className={`px-2 sm:px-4 py-1 rounded-lg text-xs font-medium bg-sky-500 text-white shadow-sm ${!data.PrescriptionId && `opacity-40 pointer-events-none cursor-not-allowed`}`} to={`/prescription/${data.PrescriptionId}`}>Prescription</Link>
        <Link className={`px-2 sm:px-4 py-1 rounded-lg text-xs font-medium bg-orange-500 text-white shadow-sm ${!billId && `opacity-40 pointer-events-none cursor-not-allowed`}`} to={`/invoices/${billId}?type=OPD`}>Bill</Link>
        {/* <button className="px-2 sm:px-4 py-1 rounded-full text-xs font-medium bg-rose-500 text-white shadow-sm">Cancel</button> */}
      </div>
    </div>
    </>
  );
}

const LabTestCard = ({ data, appnStatus }: any) => {
  const [preview, setPreview] = useState(false);
  const billId = appnStatus === 'completed' ? data.RefId : data.BillId;

  let firstPresc = data.EnclosedDocList[0];
  let filePath = firstPresc?.FilePath;
  let fileName = firstPresc?.FileName;
  let imgUrl = fileName ? `${filePath}/${fileName}` : 'no_presc';

  let sampleCollection = data.EnqType === "Sample Collection";

  return (
    // <div className="border border-slate-200 rounded-xl p-4 bg-white flex flex-col gap-3 text-start">
    //   <div className="flex items-center justify-between">
    //     <div className="flex items-center gap-2">
    //       <Calendar className="h-5 w-5 text-primary-600" />
    //       <p className="text-sm font-semibold text-slate-900">
    //         Reference No • {data.TranNo}
    //       </p>
    //     </div>
    //     <span className={`text-xs px-2 py-1 rounded-full font-semibold ${data.IsAppConfirmed === "Y" ? "bg-secondary-100 text-secondary-700" : data.status === "Completed" ? "bg-slate-100 text-slate-700" : "bg-amber-100 text-amber-700"}`}>{data.IsAppConfirmed === "Y" ? "Confirmed" : "Booked"}</span>
    //   </div>
    //   <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
    //     <div className="text-sm">
    //       <p className="text-slate-500">Appointment Date</p>
    //       <p className="font-semibold text-slate-900">{new Date(data.NextAppDate).toLocaleDateString("en-TT")} {data.NextAppTime}</p>
    //     </div>
    //     <div className="text-sm">
    //       <p className="text-slate-500">Patient</p>
    //       <p className="font-semibold text-slate-900">{data.PartyName}</p>
    //       <p className="text-xs text-slate-500">UHID: {data.UHID}</p>
    //     </div>
    //     <div className="text-sm">
    //       <p className="text-slate-500">Appointment Status</p>
    //       <p className="font-semibold text-slate-900">{data.IsAppConfirmed === "Y" ? "Confirmed" : "Booked"}</p>
    //     </div>
    //     <div className="text-sm">
    //       <p className="text-slate-500">Service Status</p>
    //       <p className="font-semibold text-slate-900">{data.Status === "Y" ? "Done" : "Pending"}</p>
    //     </div>
    //   </div>
    //   <div className="flex flex-wrap gap-3 pt-1 justify-end">
    //     <button onClick={() => setPreview(true)} className={`px-3 py-2 text-sm rounded-lg bg-slate-600 text-white`}>View Details</button>
    //     <Link to={`/invoices/${billId}?type=INVESTIGATION`} className={`px-8 py-2 text-sm rounded-lg bg-sky-600 text-white ${!billId ? `opacity-40 pointer-events-none` : ''}`}>Bill</Link>
    //     {data.IsAppConfirmed !== 'Y' && <Link to={`#`} className={`px-3 py-2 text-sm rounded-lg bg-rose-600 text-white`}>Cancel</Link>}
    //     {billId ? <Link to={`/reports?type=INVESTIGATION&id=${billId}`} className={`px-3 py-2 text-sm rounded-lg bg-slate-600 text-white`}>Report</Link> : ''}
    //   </div>
    //   <MyModal isActive={preview} handleClose={setPreview} name='local-modal' classes='py-10' containerClass={'w-full max-w-[55rem]'} child={<ItemDetails RefId={data.RefId} handleClose={setPreview} />} />
    // </div>

    <div className="bg-gradient-to-br from-blue-50 via-gray-100 to-purple-50 rounded-xl relative shadow-1 transition-all duration-300">


      <div className="p-4">
        {data.TranNo && <p className="text-red-600 text-[0.72rem] font-medium absolute top-[0.3rem] right-[0.6rem]">
          REF : {data.TranNo}
        </p>}
        <div className="flex items-center justify-between">
            {/* <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
              <User className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div> */}
          <div className="flex flex-col text-left gap-2 flex-1">
            <h3 className="text-sky-700 font-bold tracking-tight">
              {data.PartyName}
            </h3>
            <p className="text-gray-700 text-[0.73rem] flex justify-between">
              <span className="text-gray-800 text-xs font-semibold uppercase tracking-wide">
                {data.RefTo}
              </span>
              {imgUrl === 'no_presc' ? null : <VenoImage href={imgUrl}><span className="flex text-blue-600"><Eye size={16} /> &nbsp; Prescription</span></VenoImage>}
            </p>
            <p className="text-gray-500 text-xs flex items-center font-medium mt-1">
              <Calendar className="h-4 w-4 text-primary-600 mr-2" />
              {new Date(data.NextAppDate).toLocaleDateString("en-TT")} 
              <span className="ml-auto">MRD : {data.UHID || 'N/A'}</span>  
            </p>
          </div>  
          <div className="mt-[1.8rem] relative hover-parent">
            {/* <ChevronRight className="w-8 h-8 text-gray-700 flex-shrink-0" /> */}
            <div className="hover-child">
              {/* <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 flex flex-col z-50 gap-1 absolute top-full right-0">
                  <Link to={`/prescription/${data.PrescriptionId}`} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap bg-sky-100 text-sky-700 cursor-pointer ${!data.PrescriptionId && `opacity-40 pointer-events-none`}`}>
                    <span className="text-[0.8rem] lg:text-sm font-medium">Prescription</span>
                  </Link>
                  <Link to={`/invoices/${billId}?type=OPD`} className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap bg-sky-100 text-sky-700 cursor-pointer ${!billId ? `opacity-40 pointer-events-none` : ''}`}>
                    <span className="text-[0.8rem] lg:text-sm font-medium">Bill</span>
                  </Link>
                  <button className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap bg-sky-100 text-sky-700 cursor-pointer`}>
                    <span className="text-[0.8rem] lg:text-sm font-medium">Cancel</span>
                  </button>
              </div> */}

              <div className="absolute top-full right-0 w-fit rounded-xl bg-white shadow-lg ring-1 ring-black/5 z-20">
                <ul className="py-3 text-sm text-gray-700 space-y-2 whitespace-nowrap">
                  <li>
                    <button onClick={() => setPreview(true)} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 w-full">
                      <div className={`w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center`}>
                        <Eye className={`w-4 h-4 text-orange-600`} />
                      </div>
                      <div className="text-gray-700 text-sm font-medium inline-block"> View Details </div>
                    </button>
                  </li>
                  <li className={`${!billId ? `opacity-40 pointer-events-none` : ''}`}>
                    <Link to={`/invoices/${billId}?type=INVESTIGATION`} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 w-full">
                      <div className={`w-8 h-8 rounded-full bg-green-100 flex items-center justify-center`}>
                        <Files className={`w-4 h-4 text-green-600`} />
                      </div>
                      <div className="text-gray-700 text-sm font-medium inline-block"> Bill </div>
                    </Link>
                  </li>
                  <li className={`${!billId && `opacity-40 pointer-events-none cursor-not-allowed`}`}>
                    <Link to={`/reports?type=INVESTIGATION&id=${billId}`} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 text-primary-600 font-medium">
                      <div className={`w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center`}>
                        <ReceiptIndianRupee className={`w-4 h-4 text-purple-600`} />
                      </div>
                      <span className="text-gray-700 text-sm font-medium"> Report </span>
                    </Link>
                  </li>
                  {data.IsAppConfirmed !== 'Y' && <li>
                    <Link to={"/investigation"} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2">
                      <div className={`w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center`}>
                        <CircleX className={`w-4 h-4 text-rose-600`} />
                      </div>
                      <span className="text-gray-700 text-sm font-medium"> Cancel </span>
                    </Link>
                  </li>}
                </ul>
              </div>
            </div>
          </div>
      </div>
      <p className="text-gray-500 text-xs flex items-center justify-between font-medium flex-1 mt-3">
        <span>Status : <span className={`text-xs ${data.IsAppConfirmed === "Y" ? "text-sky-600" : "text-amber-700"}`}> {data.IsAppConfirmed === "Y" ? "Confirmed" : "Booked"}</span></span>
        <span>Service : <span className={`text-xs ${data.Status === "Y" ? "text-emerald-700" : "text-purple-700"}`}> {data.Status === "Y" ? "Done" : "Pending"}</span></span>
      </p>
      </div>
      <div className="flex gap-2 justify-end py-2 border-t border-gray-300 px-3.5">
        <div className="rounded-lg overflow-hidden shadow-sm">
          <button className={`px-2 sm:px-3 py-1 text-xs font-medium bg-sky-500 text-white cursor-pointer`} onClick={() => setPreview(true)}>View Details</button>
          <Link className={`px-2 sm:px-3 py-1 text-xs font-medium bg-orange-500 text-white ${!billId && `opacity-30 pointer-events-none`}`} to={`/invoices/${billId}?type=INVESTIGATION`}>Bill</Link>
          <Link className={`px-2 sm:px-3 py-1 text-xs font-medium bg-green-500 text-white ${!billId && `opacity-30 pointer-events-none`}`} to={`/reports?type=INVESTIGATION&id=${billId}`}>Report</Link>
          {/* <button className="px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-rose-500 text-white shadow-sm">Cancel</button> */}
        </div>
      </div>
      <MyModal isActive={preview} handleClose={setPreview} name='local-modal' classes='py-10' containerClass={'w-full max-w-[55rem]'} child={<ItemDetails RefId={data.RefId} handleClose={setPreview} />} />
    </div>
  )
};

const ItemDetails = ({ RefId, handleClose }: any) => {
  const compCode = useSelector((i: RootState) => i.compCode);
  const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
  const [tests, setTests] = useState({loading: true, data: {enqObj: []}, err: {status: false, msg: ''}});

  const getLabData = async (query: any, companyId: any, locId: any) => {
      const res = await getFrom(`${baseUrl}/api/Appointment/Get?EnqId=${query}&CID=${companyId}&LOCID=${locId}`, {}, setTests);
      if (res) {
          setTimeout(() => {
            setTests(res);            
          }, 400)
      }
  }

  useEffect(() => {
    getLabData(RefId, compCode, locationId);
  },[RefId, compCode, locationId])

  const renderData = (data: any) => {    
    if (data.loading) {
      return <tr><td colSpan={5}><GridLoader containerClass="mb-0" count={1} /></td></tr>
    } else if (!data.data.enqObj.EnquiryDetailsList.length) {
      return <h3 className="font-semibold text-sky-600 px-6 py-4 text-lg">No Tests found..</h3> 
    } else {
      return data.data.enqObj.EnquiryDetailsList.map((i: any) => (
        <tr key={i.LocationItemId} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
            <th scope="row" className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                {i.ItemDesc}
            </th>
            <td className="px-6 py-4">
                ₹ {(i.BillQty * i.Rate).toFixed(2)}
            </td>
            <td className="px-6 py-4">
                {new Date(i.TranDate).toLocaleDateString('en-TT')}
            </td>
            <td className="px-6 py-4">
                <span className={`px-2 text-sm rounded-lg py-1 text-white ${i.Status === 'Y' ? 'bg-green-600' : 'bg-orange-500'}`}>{ i.Status === 'Y' ? 'Done' : 'Pending' }</span>
            </td>
            <td className="px-6 py-4 text-right">
                <a href="#" className="font-medium text-primary-600 dark:text-primary-500 hover:underline" title="Delete">Delete</a>
            </td>
        </tr>
      ))
    }
  }

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg bg-white">
      <p className="font-semibold text-sky-600 px-6 py-4 text-lg">TESTS INCLUDED</p>
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">Test Name</th>
                <th scope="col" className="px-6 py-3">Amount</th>
                <th scope="col" className="px-6 py-3">Test Date</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3">Action</th>
              </tr>
          </thead>
          <tbody>
            {renderData(tests)}
          </tbody>
      </table>
      <button onClick={() => handleClose(false)} className={`block ml-auto my-4 mr-6 w-24 py-2 text-sm rounded-lg bg-slate-600 text-white`}>Close</button>
    </div>
  )
}

const groupMembers = (obj: any[]) => obj.reduce((acc: Record<string, any>, curr: any) => {
  const key = [
    curr.UnderDoctDesc.trim().toLowerCase(),
    curr.ProviderDesc.trim().toLowerCase(),
    curr.ReferrerDesc.trim().toLowerCase(),
    curr.MarketedDesc.trim().toLowerCase()
  ].join('|');                                                      // make a unique key

  if (!acc[key]) {
    acc[key] = {
      UnderDoctDesc: curr.UnderDoctDesc,
      ProviderDesc: curr.ProviderDesc,
      ReferrerDesc: curr.ReferrerDesc,
      MarketedDesc: curr.MarketedDesc,
      items: []                                                     // store all duplicates here
    };
  }

  acc[key].items.push(curr);
  return acc;
}, {});

const MemberCard = ({ member, compCode }: any) => {

  const [actions, setActions] = useState(false);
  const [expandedMember, setExpandedMember] = useState(null);
  const dispatch = useDispatch<AppDispatch>();

  const Actions = ({ setActive, member, compCode }: any) => {
    const departments = useSelector((i: RootState) => i.menu.departments);
    const hasOpd = departments.find((i: any) => i.DeptCategory === 'OPD')
    const hasInvestigation = departments.find((i: any) => i.DeptCategory === 'INVESTIGATION')
    return (
      <>
        <span className="fixed inset-0 bg-gray-100/5" onClick={() => setActive(false)}></span>
        <div className="absolute left-0 mt-2 w-fit rounded-xl bg-white shadow-lg ring-1 ring-black/5 z-20 bottom-full" onClick={() => setActive(false)}>
          <ul className="py-3 text-sm text-gray-700 space-y-2 whitespace-nowrap">
            <li>
              <div className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 w-full">
                <div className={`w-8 h-8 rounded-full bg-green-100 flex items-center justify-center`}>
                  <Eye className={`w-4 h-4 text-green-600`} />
                </div>
                <div className="text-gray-700 text-xs font-medium inline-block"> View Bookings </div>
              </div>
            </li>
            {hasOpd && <li onClick={() => dispatch(setMembers({ selectedMember: member }))}>
              <Link to={"/opd"} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 text-primary-600 font-medium">
                <div className={`w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center`}>
                  <CalendarDays className={`w-4 h-4 text-purple-600`} />
                </div>
                <span className="text-gray-700 text-xs font-medium"> {compCode === BCROY_ID ? "Doctor's Schedule" : "Book Appointment"} </span>
              </Link>
            </li>}
            {hasInvestigation && <li onClick={() => dispatch(setMembers({ selectedMember: member }))}>
              <Link to={"/investigation"} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2">
                <div className={`w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center`}>
                  <FlaskConical className={`w-4 h-4 text-rose-600`} />
                </div>
                <span className="text-gray-700 text-xs font-medium"> Book Lab Tests </span>
              </Link>
            </li>}
          </ul>
        </div>
      </>
    );
  };

  return (
    <div key={member.MemberId} className={`bg-slate-50 rounded-xl border border-slate-200 transition-all ${expandedMember === member.MemberId ? "md:col-span-2 lg:col-span-3" : ""}`}>
      {/* Card Header - Always Visible */}
      <div className="p-4 hover:bg-slate-100 cursor-pointer transition-colors" onClick={() => setExpandedMember(expandedMember === member.MemberId ? null : member.MemberId)}>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="h-6 w-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-semibold text-slate-900">{member.MemberName}</h4>
                {/* <span className="px-2 py-0.5 bg-secondary-100 text-primary-700 text-xs font-semibold rounded-full">{member.RelationShipWithHolder === "Self" ? 'Self' : member.RelationShipWithHolder}</span> */}
              </div>
              {member.UHID && <p className="text-xs text-primary-600 mt-1">UHID: {member.UHID}</p>}
              <p className="text-xs text-slate-600">{member.RelationShipWithHolder === "Self" ? 'Self' : member.RelationShipWithHolder}</p>
            </div>
          </div>
          <button className="p-1 bg-white shadow-sm rounded-lg transition-colors">
            <ChevronRight className={`h-4 w-4 text-slate-400 transition-transform ${expandedMember === member.MemberId ? "rotate-90" : ""}`} />
          </button>
        </div>
      </div>

      {/* Expandable Details */}
      {expandedMember === member.MemberId && (
        <div className="px-4 pb-4 border-t border-slate-200 bg-white">
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Gender */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Gender</p>
                <p className="text-sm font-semibold text-slate-900">{member.GenderDesc}</p>
              </div>
            </div>

            {/* DOB */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">DOB</p>
                <p className="text-sm font-semibold text-slate-900">{new Date(member.DOB).toLocaleDateString("es-CL")}</p>
              </div>
            </div>

            {/* Mobile */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                <Phone className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Mobile</p>
                <p className="text-sm font-semibold text-slate-900">{member.Mobile}</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg sm:col-span-2">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg mt-0.5">
                <MapPin className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500">Address</p>
                <p className="text-sm font-semibold text-slate-900">{member.Address}</p>
              </div>
            </div>

            {/* City & Country */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
                <Building className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">City</p>
                <p className="text-sm font-semibold text-slate-900">
                  {member.City}, {member.CountryDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-slate-100 relative">
            <button onClick={() => setActions(true)} className="flex-1 px-2 py-2.5 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors text-sm font-semibold flex items-center justify-center gap-2">
              <Calendar className="h-4 w-4" />
              BOOK SERVICES
            </button>
            {actions && <Actions setActive={setActions} member={member} compCode={compCode} />}
            <button onClick={() => dispatch(setModal({ name: "ADD_MEMBER", state: true, data: { editId: member.MemberId } }))} className="px-4 py-2.5 bg-white border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors flex items-center gap-2 text-sm font-medium text-primary-600">
              <SquarePen className="h-4 w-4" />
              Edit
            </button>
            {/* <button className="px-4 py-2.5 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-2 text-sm font-medium text-red-600">
              <Trash2 className="h-4 w-4" />
              Delete
            </button> */}
          </div>
        </div>
      )}
    </div>
  )
}
