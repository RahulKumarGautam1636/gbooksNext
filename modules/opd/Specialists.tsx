// @ts-nocheck
'use client';
import { useEffect, useState } from "react";
import { ChevronRight, Check, Heart, ChevronDown, Search, X } from "lucide-react";
import CalendarBar from "@/components/CalendarBar";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useDept, getDatesArray, getFrom, GridLoader, NoContent } from "@/components/utils";
import { setDepts } from "@/store/slices/slices";
import { baseUrl, defaultId, zero } from "@/constants";
import DoctorCard from "@/components/cards";
import { useParams } from "@/lib/router";

function Specialists() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const dispatch = useDispatch();
  // const isLoggedIn = useSelector((state: RootState) => state.isLoggedIn);
  // const user = useSelector((state: any) => state.user);
  // const company = useSelector((state: RootState) => state.company.info);
  // const { list, selected, status, error } = useSelector((state: RootState) => state.companies);

  const params = useParams();
  const selected = { EncCompanyId: params.id };
  // const depts = useSelector((state: RootState) => state.depts);
  const isMobile = useSelector((state: RootState) => state.isMobile);
  const compCode = useSelector((state: RootState) => state.compCode);
  const [doctors, setDoctors] = useState({ loading: true, data: { PartyMasterList: [], CompanyMasterList: [] }, err: { status: false, msg: "" } });
  const [otherDayDoctors, setOtherDayDoctors] = useState({ loading: true, data: { PartyMasterList: [], CompanyMasterList: [] }, err: { status: false, msg: "" } });
  const [filterdates, setFilterDates] = useState({ dates: getDatesArray(new Date(), 30), activeDate: new Date().toLocaleDateString("en-TT") });
  const { deptId } = useDept('OPD')[0]; 
  const [selectionActive, setSelectionActive] = useState(false);

  // DEPARTMENTS -------------------------------------------------------------------------------------------------------------

  const [departments, setDepartments] = useState({loading: true, data: { list: [], selected: {} }, err: {status: false, msg: ''}});
  const depts = departments.data;

  useEffect(() => {
    const getDepartments = async (companyCode: string) => {                      
      try {              
        const res = await getFrom(`${baseUrl}/api/Values/Get?CID=${companyCode}&P1=0`, {}, setDepartments);
        if (res) {
          const deptsData = res.data.map((i: any) => ({Description: i.Description, SubCode: i.SubCode}));   
          const selectedDept = deptsData.find((i: any) => String(i.SubCode) === String(deptId));                                         
          setDepartments({ ...res, data: { list: deptsData, selected: deptsData[0] }})
        }
      } catch (err: any) {
        alert('An error occured while getting Departments.')
      }
    }  
    getDepartments(selected.EncCompanyId);
  }, [selected.EncCompanyId]) 
  console.log(depts.selected);
  

  // DEPARTMENTS -------------------------------------------------------------------------------------------------------------
  
  useEffect(() => {
    let controller = new AbortController();
    const getDoctors = async (companyCode: string, subCode: string, activeDate: string) => {
      if (!companyCode || subCode === undefined || !activeDate) return;
      const res = await getFrom(`${baseUrl}/api/Values/Get?CID=${companyCode}&type=INTDOCT&prefixText=&Specialist=${subCode}&Sdate=${activeDate}&Area=&Pin=&LowerFeesRange=&UpperFeesRange=`, {}, setDoctors, controller.signal);
      if (res) {
        setTimeout(() => {
          setDoctors((pre) => ({ loading: false, data: { ...pre.data, PartyMasterList: res.data }, err: { status: false, msg: "" } }));
        }, 500);
      }
    };
    getDoctors(selected.EncCompanyId, depts.selected?.SubCode, filterdates.activeDate);
    return () => controller.abort();
  }, [selected.EncCompanyId, depts.selected?.SubCode,  filterdates.activeDate]);

  useEffect(() => {
    let controller = new AbortController();
    const getOtherDayDoctors = async (companyCode: string, subCode: string, catId: number) => {
      if (!companyCode || subCode === undefined || !catId) return;
      const res = await getFrom(`${baseUrl}/api/Values/GetAllDoctors?CID=${companyCode}&SID=${subCode}&CatId=${catId}`, {}, setOtherDayDoctors, controller.signal);
      if (res) {
        setTimeout(() => {
          setOtherDayDoctors((pre) => ({ loading: false, data: { ...pre.data, PartyMasterList: res.data }, err: { status: false, msg: "" } }));
        }, 500);
      }
    };
    getOtherDayDoctors(selected.EncCompanyId, depts.selected?.SubCode, deptId);
    return () => controller.abort();
  }, [selected.EncCompanyId, depts.selected?.SubCode, deptId]);


// ------------------------------------------------------------------------------
  const [isOpen, setIsOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('Doctor');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTypes = [
    'Doctor',
    // 'Clincs',
  ];

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setIsOpen(false);
  };

  const handleCloseSearch = () => {
    setFoundDoctors({loading: false, data: {PartyMasterList: [], CompanyMasterList: []}, err: {status: false, msg: ''}})
    setSearchKey({query: '', filterBy: 'INTDOCT'})
    setFoundDoctorViewActive(false);
  };


  const [searchKey, setSearchKey] = useState({query: '', filterBy: 'INTDOCT'});
  const [foundDoctors, setFoundDoctors] = useState({loading: false, data: {PartyMasterList: [], CompanyMasterList: []}, err: {status: false, msg: ''}});
  const [foundDoctorViewActive, setFoundDoctorViewActive] = useState(false);

    useEffect(() => {
        const getSearchResult = async (companyCode: string, key: string) => {                      
            if (!companyCode) return alert('no companyCode received');                  
                const res = await getFrom(`${baseUrl}/api/search/Get?CID=${companyCode}&Type=${key.filterBy}&SearchString=${key.query}`, {}, setFoundDoctors);
            if (res) {
                setFoundDoctors(res);
            } else {
                console.log('No data received');
            }
        }  
        const timer = setTimeout(() => {
            if (searchKey.query.length < 2) return;
            // if (compCode === defaultId) {
            //     getSearchResult(zero, searchKey);                 // search every company if default company compCode.
            // } else {
                getSearchResult(compCode, searchKey);             // search only the current company if not default company compCode.
            // }
            setFoundDoctorViewActive(true);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchKey, zero, compCode])

  const handleSearchInput = (e) => {
    setSearchKey(pre => ({...pre, [e.target.name]: e.target.value}));
    // setListActive(true); 
  }

  const [filterDeptText, setFilterDeptText] = useState('')
  const [filterDept, setFilterDept] = useState('')
  const filteredDepartments = depts.list.filter((i: any) => ((i.Description).toLowerCase()).includes((filterDept).toLowerCase())); 
  
  return (
    <>
      {/* <DoctorSearchBar /> */}
      <div className="min-h-screen bg-slate-100">
        <div className="lg:hidden mx-4 mt-4">
          <button onClick={() => setSelectionActive(!selectionActive)} className="px-4 py-2 bg-secondary-500 text-white rounded-lg font-medium flex gap-3 w-full">
            {depts.selected?.Description === 'All' ? <span className="flex justify-between w-full">Find By Speciality<span>All</span></span> : depts.selected?.Description} <ChevronDown className={`h-5 w-5 transition-transform ml-auto ${selectionActive ? "rotate-180" : ""}`} />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row">
          <div className={`${selectionActive ? "block" : "hidden"} lg:block lg:w-[30%] xl:w-[25%] ${selectionActive && 'fixed inset-0 max-h-screen overflow-auto z-150'}`}>
            <div className={`bg-white overflow-hidden ${isMobile ? '' : 'shadow-sm' }`}>
              <div className="px-4 pt-3 pb-1">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-gray-800">Select Department</h2>
                  {isMobile && <button onClick={() => setSelectionActive(!selectionActive)} className="text-gray-400 hover:text-gray-600 transition-colors">
                    <X className={`h-5 w-5 transition-transform ${selectionActive ? "rotate-90" : ""}`} />
                  </button>}
                </div>
                {/* <p className="text-sm text-gray-500 mt-1">Choose from {depts.list.length} specialties</p> */}
              </div>
              {/* {isExpanded && ( */}
                <div>
                  <div className="p-3">

                    <div className="relative mb-3">
                        <form className="flex border border-gray-300 rounded-lg overflow-hidden bg-white" onSubmit={(e) => {e.preventDefault(); setFilterDept(filterDeptText)}}>
                            {/* <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between gap-2 pl-3.5 pr-2 py-[0.42rem] hover:bg-gray-50 transition-colors border-r border-gray-300">
                                <span className={`text-sm ${selectedType === "Filter by type" ? "text-gray-500" : "text-gray-700"}`}>{selectedType}</span>
                                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                            </button> */}
                            <div className="flex-1 relative">
                                {filterDept && <X className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 cursor-pointer" onClick={() => {setFilterDept(''); setFilterDeptText('')}} />}
                                <input onChange={(e) => setFilterDeptText(e.target.value)} autoComplete='off' value={filterDeptText} type="text" placeholder={`Search Specialities`} className="w-full pl-4 pr-4 text-sm py-[0.52rem] focus:outline-none" />
                            </div>
                            <button className="px-3 py-[0.42rem] bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-medium hover:bg-indigo-600 transition-colors">
                                <Search className="w-5 h-5 text-white" />
                            </button>
                        </form>
                    </div>



                    {(() => {
                      if (depts.status === 'loading') {
                        return <GridLoader containerClass="gap-3 gap-md-4 flex-wrap" count={9} classes="rounded-lg h-[45px]" />
                      } else if (!filteredDepartments.length) {
                        return (
                          <div className="py-4 bg-rose-100 rounded-xl text-center w-full">
                            <p className="text-lg font-semibold text-rose-500">Not Found</p>
                          </div>
                        );
                      } else {
                        return filteredDepartments.map((specialist) => {
                          const Icon = Heart; // specialist.icon;
                          const isSelected = specialist.SubCode === depts.selected?.SubCode;
                          return (
                            <button key={specialist.SubCode} onClick={() => {setDepartments(pre => ({...pre, data: {list: pre.data.list, selected: specialist}})); setSelectionActive(false)}} className={`w-full rounded-lg transition-all duration-200 mb-1 ${isSelected ? "bg-gradient-to-r to-secondary-500 from-primary-600 text-white" : "text-gray-700"}`}>
                              <div className="flex items-center justify-between px-3 py-2.5">
                                <div className="flex items-center space-x-2 lg:space-x-3">
                                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${isSelected ? "bg-white border-white" : "bg-white border-gray-300"}`}>{isSelected && <Check className="h-3 w-3 text-rose-600" />}</div>
                                  {/* <Icon className={`h-4 w-4 lg:h-5 lg:w-5 ${isSelected ? 'text-white' : 'text-gray-500'}`} /> */}
                                  <span className="font-medium text-xs lg:text-[0.8rem] text-left line-clamp-1">{specialist.Description}</span>
                                </div>
                                <div className="flex items-center space-x-1 lg:space-x-2">
                                  {/* <span className={`text-xs px-2 py-1 rounded-full ${isSelected ? 'bg-secondary-600 text-white' : 'bg-gray-100 text-gray-600' }`}>5</span> */}
                                  <ChevronRight className={`h-3 w-3 lg:h-4 lg:w-4 ${isSelected ? "text-white" : "text-gray-400"}`} />
                                </div>
                              </div>
                            </button>
                          );
                        })
                      }
                    })()}
                  </div>
                </div>
              {/* )} */}

              <div className="px-4 lg:px-6 py-3 lg:py-4 border-t border-gray-100 bg-gray-50">
                <div className="flex gap-3">
                  <button onClick={() => setSelectionActive(!selectionActive)} className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Close
                  </button>
                  <button className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-white bg-gradient-to-r to-secondary-500 from-primary-600 rounded-lg transition-colors shadow-sm">Apply Filters</button>
                </div>
              </div>
            </div>
          </div>
          {/* <DoctorCards /> */}
          <div className="w-full lg:w-[70%] xl:w-[75%] p-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm shadow-slate-100 p-4 mb-4">
              <div className="w-full">
                <div className="w-full">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-2">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <h2 className="text-lg lg:text-[1.2rem] font-bold text-gray-700">{new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2>
                    </div>
                    <div className="relative">
                        <div className="flex border border-gray-300 rounded-lg overflow-hidden bg-white">
                            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between gap-2 pl-3.5 pr-2 py-[0.42rem] hover:bg-gray-50 transition-colors border-r border-gray-300">
                                <span className={`text-sm ${selectedType === "Filter by type" ? "text-gray-500" : "text-gray-700"}`}>{selectedType}</span>
                                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                            </button>
                            <div className="flex-1 relative">
                                {/* <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" /> */}
                                <input name='query' onChange={handleSearchInput} autoComplete='off' value={searchKey.query} type="text" placeholder={`Search ${searchKey.filterBy === 'INTDOCT' ? 'Doctor' : searchKey.filterBy}`} className="w-full pl-4 pr-4 py-[0.42rem] focus:outline-none" />
                            </div>
                            <button className="px-3 py-[0.42rem] bg-gradient-to-r to-secondary-500 from-primary-600 text-white font-medium hover:bg-indigo-600 transition-colors">
                                <Search className="w-5 h-5 text-white" />
                            </button>
                        </div>
                        {isOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                                <div className="absolute left-0 mt-2 w-[180px] bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                                    {filterTypes.map((type, index) => (
                                        <button key={index} className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => handleTypeSelect(type)}>
                                            {type}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    {/* <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Available:</span>
                            <span className="text-lg font-bold text-secondary-600">12</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Booked:</span>
                            <span className="text-lg font-bold text-orange-500">3</span>
                        </div>
                    </div> */}
                  </div>
                  <CalendarBar datesList={filterdates.dates} activeDate={filterdates.activeDate} setActiveDate={setFilterDates} />
                </div>
              </div>
            </div>
            <div>

              {foundDoctorViewActive ? <div className="bg-white rounded-xl shadow-sm border border-gray-200 md:p-4 p-4 lg:p-6 mb-6">
                <div className="mb-4 flex justify-between items-end gap-3">
                  <h3 className="text-lg lg:text-[1.2rem] font-bold text-gray-700">
                    <span className="text-blue-500">{foundDoctors.data.PartyMasterList.slice(0, 100)?.length || 0}</span>&nbsp;Doctors Found.
                  </h3>
                  <button onClick={handleCloseSearch} className="px-2 py-[0.3rem] bg-rose-50 border border-rose-400 text-rose-600 font-medium hover:bg-rose-100 cursor-pointer transition-colors flex gap-2 items-center rounded-lg">
                    <X className="w-5 h-5 text-rose-600" /> Close
                  </button>
                </div>

                {(() => {
                  if (foundDoctors.loading) {
                    return <GridLoader containerClass="gap-3 gap-md-4 flex-wrap py-3" type='grid' count={3} classes="rounded-lg h-[130px] min-w-[250px] flex-1" />;
                  } else if (doctors.err.status) {
                    return <span className="text-primary-500 text-[13px] font-PoppinsSemibold ml-auto">{foundDoctors.err.msg}</span>;
                  } else if (!foundDoctors.data.PartyMasterList.length) {
                    return (
                      <div className="py-4 bg-rose-100 rounded-xl text-center w-full">
                        <p className="text-lg font-semibold text-rose-500">Not Dcotor Found</p>
                      </div>
                    )
                  } else {
                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {foundDoctors.data.PartyMasterList.slice(0, 100).map((doctor) => (
                          <DoctorCard doctor={doctor} key={doctor.PartyCode} selectedDate={filterdates.activeDate} docCompId={selected.EncCompanyId} />
                        ))}
                      </div>
                    );
                  }
                })()}
              </div> : null}

              <div className="bg-white rounded-xl border border-slate-200 shadow-sm shadow-slate-100 p-4">
                <div className="mb-4 flex justify-between items-end gap-3">
                  <h3 className="text-lg lg:text-[1.1rem] font-bold text-gray-700">
                    Available Doctors on <span className="text-orange-600">{filterdates.activeDate}</span>
                  </h3>
                  {/* <p className="text-sm text-gray-600">{doctors.data.PartyMasterList.length} doctors found</p> */}
                  <div className="items-center gap-6 hidden lg:flex">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 font-semibold">Available :</span>
                      <span className="text-lg font-bold text-secondary-600">{doctors.data.PartyMasterList.length}</span>
                    </div>
                  </div>
                </div>

                {(() => {
                  if (doctors.loading) {
                    return <GridLoader containerClass="gap-3 gap-md-4 flex-wrap" type='grid' count={3} classes="rounded-lg h-[120px] min-w-[250px] flex-1" />;
                  } else if (doctors.err.status) {
                    return <span className="text-primary-500 text-[13px] font-PoppinsSemibold ml-auto">{doctors.err.msg}</span>;
                  } else if (!doctors.data.PartyMasterList.length) {
                    return (
                      <div className="py-4 bg-rose-100 rounded-xl text-center w-full">
                        <p className="text-lg font-semibold text-rose-500">No Doctors Found</p>
                      </div>
                    )
                  } else {
                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {doctors.data.PartyMasterList.map((doctor) => (
                          <DoctorCard doctor={doctor} key={doctor.PartyCode} selectedDate={filterdates.activeDate} docCompId={selected.EncCompanyId} />
                        ))}
                      </div>
                    );
                  }
                })()}
              </div>

              <div className="mt-4 bg-white rounded-xl border border-slate-200/80 shadow-sm shadow-slate-100 p-3">
                <div className="mb-4 flex justify-between items-end gap-3 px-1 pt-1">
                  <h3 className="text-lg lg:text-[1.1rem] font-bold text-gray-700">All Doctors available on other days</h3>
                  <p className="text-sm text-gray-600">{otherDayDoctors.data.PartyMasterList.length} doctors found</p>
                </div>
                <div className="max-h-screen overflow-auto p-1">
                  {/* <DoctorCard2 /> */}
                  {(() => {
                    if (otherDayDoctors.loading) {
                      return <GridLoader containerClass="gap-3 gap-md-4 flex-wrap" count={3} classes="rounded-lg h-[120px] min-w-[250px]" />;
                    } else if (otherDayDoctors.err.status) {
                      return <span className="text-primary-500 text-[13px] font-PoppinsSemibold ml-auto">{otherDayDoctors.err.msg}</span>;
                    } else if (!otherDayDoctors.data.PartyMasterList.length) {
                      return (
                        <div className="py-4 bg-rose-100 rounded-xl text-center w-full">
                          <p className="text-lg font-semibold text-rose-500">No Doctors Found</p>
                        </div>
                      )
                    } else {
                      return (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {otherDayDoctors.data.PartyMasterList?.slice(0, 100)?.map((doctor, index) => (
                            <DoctorCard doctor={doctor} key={index} docCompId={selected.EncCompanyId} />
                          ))}
                        </div>
                      );
                    }
                  })()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <DoctorProfile/>
      <UserProfile/> */}
    </>
  );
}

export default Specialists;
