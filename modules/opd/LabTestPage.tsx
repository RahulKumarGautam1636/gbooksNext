// @ts-nocheck
'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search, Calendar, CheckCircle, Activity, Clock, CheckSquare, Square, Loader2, X, Heart, Check, ChevronDown, ChevronsRight, ChevronsLeft, SearchIcon, Star, Beaker, Home, Plus } from 'lucide-react';
import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';
import { getFrom, getRequiredFields, GridLoader, NoContent } from '@/components/utils';
import { baseUrl } from '@/constants';
import axios from 'axios';
import { addToCart, dumpCart, removeFromCart, setModal } from '@/store/slices/slices';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/themes/light.css';
import { useLocation, useParams, useSearchParams } from '@/lib/router';
import { Alert } from '@/components/alerts';
import { toast } from 'react-toastify';

const Card = ({ data, testDate, type }: any) => {
    const dispatch = useDispatch();
    const lab = useSelector((i: RootState) => i.cart);
    const labTests = Object.values(lab);
    const isAdded = labTests.find((i: any) => i.LocationItemId === data.LocationItemId);
    const diffTypeItem = labTests.find((i: any) => i.type !== type);
    const handleAdd = () => {
        // if (type === 'IPD') return alert('Currently not available.');
        if (isAdded) {
            dispatch(removeFromCart(data.LocationItemId));
        } else {
            if (diffTypeItem) dispatch(dumpCart());
            dispatch(addToCart({ ...data, testDate: testDate, type: type }));
            toast(<Alert variant="success" title="Added Successfully" message={`Lab Test is added to your cart.`} />, { autoClose: 2000 })
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-100/50 hover:border-cyan-200/80">
            {/* Header row */}
            <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                <p className="text-[0.8rem] font-bold text-slate-900">{data.Description}</p>
                <p className="text-[0.75rem] text-cyan-600 font-semibold mt-0.5">{data.CategoryName}</p>
                </div>
                {/* {test.popular && (
                <span className="flex items-center gap-1 text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-200/60 rounded-full px-1.5 py-0.5 flex-shrink-0" >
                    <Star size={18} className='text-orange-500' /> Popular
                </span>
                )} */}
            </div>

            {/* Info chips */}
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 mt-1">
                <span className="flex items-center gap-1 bg-slate-50 border border-slate-100 rounded-md px-2 py-0.5 font-medium" >
                <Beaker size={18} className='text-gray-500' /> {test.params} {test.params === 1 ? "Param" : "Params"}
                </span>
                <span className="flex items-center gap-1 bg-slate-50 border border-slate-100 rounded-md px-2 py-0.5 font-medium" >
                <Clock size={18} className='text-gray-500' /> Reports in {test.reportHrs}hrs
                </span>
                {/* {test.homeCollection && (
                <span className="flex items-center gap-1 bg-emerald-50 border border-emerald-100 rounded-md px-2 py-0.5 font-medium text-emerald-600" >
                    <Home size={18} className='text-teal-500' /> Home Collection
                </span>
                )} */}
            </div>

            {/* Price + CTA */}
            <div className="flex items-center justify-between pt-2.5 mt-auto border-t border-slate-100">
                <div className="flex items-baseline gap-1.5">
                <span className="text-base font-extrabold text-slate-900">₹{data.SRate}</span>
                {/* <span className="text-[10px] text-slate-400 line-through">₹{test.mrp}</span>
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 rounded-full px-1.5 py-0.5" >
                    {discount}% off
                </span> */}
                </div>
                <button onClick={handleAdd} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all active:scale-95 border-2" style={isAdded ? { background: "#ecfdf5", color: "#059669", borderColor: "#a7f3d0" } : { background: "#fff", color: "#0891b2", borderColor: "#06b6d4" }}>
                {isAdded ? (
                    <>
                    <Check size={18} className='text-sky-600' /> Added
                    </>
                ) : (
                    <>
                    <Plus size={18} className='text-teal-600' /> Add
                    </>
                )}
                </button>
            </div>
        </div>
    );
};

const test = { id: 1,  name: "Complete Blood Count (CBC)",      cat: "Full Body Checkup",    price: 350,  mrp: 500,  params: 24, reportHrs: 6,  popular: true,  homeCollection: true  };

const LabTestPage = () => {
    const dispatch = useDispatch();
    let { list: companyList, selected: selectedCompany } = useSelector((state: RootState) => state.companies);

    const params = useParams();
    if (params.id) {
        selectedCompany = { EncCompanyId: params.id };
    }
    
    const [searchItem, setSearchItem] = useState({ name: '' });
    const isMobile = useSelector((state: RootState) => state.isMobile);
    const depts = useSelector((state: RootState) => state.depts);
    const [filterDeptText, setFilterDeptText] = useState('')
    const [filterDept, setFilterDept] = useState('')

    const [testItems, setTestItems] = useState({ loading: true, data: { ItemSupplierLinkList: [] }, err: { status: false, msg: "" } });
    const [invDepartments, setInvDepartments] = useState({ loading: true, data: { LinkSubCategoryList: [] }, err: { status: false, msg: "" } });
    const [selectedDept, setSelectedDept] = useState({});
    const filteredDepartments = invDepartments.data.LinkSubCategoryList.filter((i: any) => ((i.CategoryDesc).toLowerCase()).includes((filterDept).toLowerCase()));
    const [selectionActive, setSelectionActive] = useState(false);
    const allDepartments = useSelector((i: RootState) => i.menu.departments);
    const [query, setQuery] = useState({ name: '' });
    const [page, setPage] = useState(1);
    const pageSize = 21;

    let pathName = ((useLocation().pathname).split('/')[1]);
    pathName = (!pathName || pathName === 'labTests') ? 'investigation' : pathName;        // to compensate for the /labTest route.
    
    const department = allDepartments.find((i: any) => i.DeptCategory === pathName.toUpperCase());    

    const searchParams = useSearchParams()[0]
    const cat = searchParams.get("cat"); 

    useEffect(() => {
        if (cat && invDepartments.data.LinkSubCategoryList.length) {
            let item = invDepartments.data.LinkSubCategoryList.find((i: any) => String(i.CategoryId) === String(cat))
            if (item?.CategoryId) {
                setSelectedDept(item);
            } else {
                alert('No department found.')
            }
        }
    },[cat, invDepartments.loading]) 

    const cart = useSelector((i: RootState) => i.cart)
    const cartArray = Object.values(cart);
    // const labTests = cartArray.filter((i: any) => i.type === 'LABTEST');
    const labTests = cartArray.filter((i: any) => (i.type === 'INVESTIGATION' || i.type === 'IPD'));


    useEffect(() => {
        const controller = new AbortController();
        const getLabData = async (company: any, deptId: any, categoryId: any, searchQuery: string, currPage: number, signal: AbortSignal) => {
            if (!company.EncCompanyId) return console.log('no companyCode received');
            if (!categoryId) return console.log('no DeptId received');
            window.scrollTo(0, 0)
            const res = await getFrom(`${baseUrl}/api/item/Get_AllLinkItemsPagination?CID=${company.EncCompanyId}&ItemGroupId=0&ItemId=0&DeptId=${deptId}&SubCatId=${categoryId}&TPAId=0&PartyCode=0&PageNo=${currPage}&PageSize=${pageSize}&SearchStr=${searchQuery}`, {}, setTestItems, signal);
            if (res) {
                const tests = getItemRequiredFields(res.data.ItemSupplierLinkList.slice(0, 200))
                setTestItems(pre => ({ ...pre, loading: false, data: { ...res.data, ItemSupplierLinkList: tests } }));
            }
        }
        getLabData(selectedCompany, department?.DeptId, selectedDept.CategoryId, query.name, page, controller.signal);
        // setSearchItem({ name: '' });
        return () => controller.abort();
    }, [selectedCompany.EncCompanyId, department?.DeptId, selectedDept.CategoryId, query.name, page]);

    const renderItems = (data: any) => {
        if (data.loading) {
            return <GridLoader count={9} containerClass='grid grid-cols-3 overflow-hidden gap-4' classes='h-[140px] flex-1 rounded-2xl' />;
        } else if (data.data.ItemSupplierLinkList.length === 0) {
            return <NoContent label={"No Lab Tests Found"} textClass="text-rose-600" containerClass='my-12'/>
        } else {
            return (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                    {data.data.ItemSupplierLinkList.map((i: any) => (
                        <Card key={i.LocationItemId} data={i} testDate={selectedDate} type={department?.DeptCategory} />
                    ))}
                </div>
            );
        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            setQuery({ name: searchItem.name });
            setPage(1)
        }, 800);
        return () => {
            clearTimeout(timer)
        };
    }, [searchItem.name]);

    const [currentSlide, setCurrentSlide] = useState(0);
    const [selectedDate, setSelectedDate] = useState((new Date()).toLocaleDateString('en-TT'));

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    useEffect(() => {
        let controller = new AbortController();
        const getInvDepartments = async (companyCode: string, parentId: string) => {
        if (!parentId) return;
        const res = await getFrom(`${baseUrl}/api/Pharma/GetCatSubCat?CID=${companyCode}&LOCID=0&CategoryId=0&ParentId=${parentId}`, {}, setInvDepartments, controller.signal);
            if (res) {
                setTimeout(() => {
                    setInvDepartments(res);
                    if (res.data.LinkSubCategoryList.length) setSelectedDept((res.data.LinkSubCategoryList[0]))
                }, 500);
            }
        };
        getInvDepartments(selectedCompany.EncCompanyId, department?.DeptId);
        return () => controller.abort();
    }, [selectedCompany.EncCompanyId, department?.DeptId]);

    const onPageClick = (page: any) => {
        console.log(page);
    }

    return (
        <div className="min-h-screen bg-slate-100">
            <div className="pb-10 flex flex-col lg:flex-row">
                <div className='lg:hidden px-4 pt-4'>
                    <h4 className="mb-4 text-xl font-bold">Select Department</h4>
                    <button onClick={() => setSelectionActive(!selectionActive)} className="px-4 py-2 bg-secondary-500 text-white rounded-lg font-medium flex gap-3 w-full">
                        {selectedDept.CategoryDesc} <ChevronDown className={`h-5 w-5 transition-transform ml-auto ${selectionActive ? "rotate-180" : ""}`} />
                    </button>
                </div>
                <div className={`${selectionActive ? "block" : "hidden"} lg:block lg:w-[30%] xl:w-[22%] ${selectionActive && 'fixed inset-0 max-h-screen overflow-auto z-150'}`}>
                    <div className={`bg-white overflow-hidden ${isMobile ? '' : 'shadow-sm sticky top-0'}`}>
                        <div className="px-4 pt-3 pb-1">
                            <div className="flex items-center justify-between">
                                <h2 className="font-bold text-gray-800">Select Department</h2>
                                {isMobile && <button onClick={() => setSelectionActive(!selectionActive)} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <X className={`h-5 w-5 transition-transform ${selectionActive ? "rotate-90" : ""}`} />
                                </button>}
                            </div>
                        </div>
                        <div>
                            <div className="px-4 py-3">
                                <div className="relative mb-4">
                                    <form className="flex border border-gray-300 rounded-lg overflow-hidden bg-white" onSubmit={(e) => {e.preventDefault(); setFilterDept(filterDeptText)}}>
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
                                    if (invDepartments.loading) {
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
                                        const isSelected = specialist.CategoryId === selectedDept?.CategoryId;
                                        return (
                                        <button key={specialist.CategoryId} onClick={() => {setSelectedDept(specialist); setSelectionActive(false); setPage(1)}} className={`w-full mb-1 rounded-lg transition-all duration-200 ${isSelected ? "bg-gradient-to-r to-secondary-500 from-primary-600 text-white" : "text-gray-700"}`}>
                                            <div className="flex items-center justify-between px-3 py-2.5">
                                            <div className="flex items-center space-x-2 lg:space-x-3">
                                                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${isSelected ? "bg-white border-white" : "bg-white border-gray-300"}`}>{isSelected && <Check className="h-3 w-3 text-rose-600" />}</div>
                                                {/* <Icon className={`h-4 w-4 lg:h-5 lg:w-5 ${isSelected ? 'text-white' : 'text-gray-500'}`} /> */}
                                                <span className="font-medium text-xs lg:text-[0.8rem] text-left line-clamp-1">{specialist.CategoryDesc}</span>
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
                        <div className="px-4 lg:px-6 py-3 lg:py-4 border-t border-gray-100 bg-gray-50">
                        <div className="flex gap-3">
                            <button onClick={() => setSelectionActive(false)} className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-white bg-gradient-to-r to-secondary-500 from-primary-600 rounded-lg transition-colors shadow-sm">Close</button>
                            <button onClick={() => { setFilterDept(''); setFilterDeptText('')}} className="flex-1 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                Clear Filters
                            </button>
                        </div>
                        </div>
                    </div>
                </div>

                <div className="w-full lg:w-3/4 xl:w-4/5 p-4 lg:p-6">
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm shadow-slate-100 mb-4 lg:mb-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
                            {[
                            { key: "tests",    label: "Individual Tests" },
                            { key: "packages", label: "Health Packages" },
                            ].map(v => (
                            <button
                                key={v.key}
                                onClick={() => {}}
                                style={'tests' === v.key
                                ? { background: "linear-gradient(to right,#06b6d4,#2563eb)", color: "#fff" }
                                : {}}
                                className={`px-5 py-2 rounded-lg text-xs font-bold transition-all tracking-wide
                                            ${'tests' === v.key
                                            ? "shadow-md shadow-cyan-200/40"
                                            : "text-slate-500 hover:text-slate-700"}`}
                            >
                                {v.label}
                            </button>
                            ))}
                        </div>


                        <div className="flex items-center flex-wrap gap-3">

                            <div className={`relative flex-1 ${labTests.length ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                    <Calendar className="h-5 w-5 text-secondary-500" />
                                </div>
                                <Flatpickr
                                    defaultValue={selectedDate}
                                    className={`${labTests.length ? 'pointer-events-none' : ''} w-full text-sm bg-slate-100 hover:bg-gray-100 text-gray-800 font-medium px-12 py-2.5 rounded-xl cursor-pointer transition-colors border-none focus:ring-2 focus:ring-secondary-500/20 outline-none`}
                                    onChange={([date]) => {
                                        setSelectedDate((date).toLocaleDateString('en-TT'));
                                        dispatch(setModal({ name: 'BOOK_TEST', state: false, data: { testDate: (date).toLocaleDateString('en-TT') } }))
                                    }}
                                    options={{ dateFormat: "d/m/Y", disableMobile: true }}
                                />
                            </div>

                            <div className='flex flex-1'>
                                <input
                                    placeholder="Search for tests, packages..."
                                    value={searchItem.name}
                                    onChange={(e) => setSearchItem({ name: e.target.value })}
                                    className="border border-slate-200 rounded-tl-xl rounded-bl-xl px-3 py-2.5 text-xs outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all w-48 placeholder:text-slate-400 flex-1"
                                />
                                <button className="w-10 h-10 flex items-center justify-center rounded-tr-xl rounded-br-xl text-white flex-shrink-0 shadow-md shadow-blue-200/40 transition-all bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg active:scale-95">
                                    <SearchIcon size={18} color="#fff" />
                                </button>
                            </div>
                        </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm shadow-slate-100">
                        <div className="flex justify-between items-center mb-5">
                            <div className="flex items-center gap-3">
                            <Star size={20} className='text-orange-500' />
                            <p className="text-base font-bold text-slate-900">{selectedDept.CategoryDesc}</p>
                            </div>
                        </div>
                        {/* <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}></div> */}
                        {renderItems(testItems)}
                    </div>

                    {/* <div className="mb-10">
                        <div className="flex items-center mb-6">
                            <h2 className="text-xl md:text-2xl font-bold text-[#0F4C75]">{selectedDept.CategoryDesc}</h2>
                            <div className="ml-4 flex-grow h-px bg-gray-200"></div>
                        </div>
                        {renderItems(testItems)}
                    </div> */}
                    <div className='flex relative mt-4'>
                        {/* <hr className='border border-gray-300 w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' /> */}
                        {page === 1 ? null : <button onClick={() => setPage(pre => pre - 1)} className={`bg-gradient-to-r to-orange-500 from-red-600 text-white px-10 py-2.5 rounded-md font-semibold shadow-sm z-10 flex gap-2.5 items-center cursor-pointer mr-auto`}><ChevronsLeft className='text-white' size={20} /> PREVIOUS</button>}
                        {testItems.data.ItemSupplierLinkList.length < pageSize ? null : <button onClick={() => setPage(pre => pre + 1)} className={`bg-gradient-to-r to-orange-500 from-red-600 text-white px-10 py-2.5 rounded-md font-semibold shadow-sm z-10 flex gap-2.5 items-center cursor-pointer ml-auto`}>NEXT <ChevronsRight className='text-white' size={20} /></button>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LabTestPage;

export const getItemRequiredFields = (list: any) => {
    return list.map((i: any) => ({ 
        AutoId: i.AutoId, 
        ItemId: i.ItemId,
        LocationItemId: i.AutoId,       // using AutoId as key to handle it inside the cart becuase ItemId is same in all the membership card items used in cartpage.     
        Description: i.Description,
        DepartmentId: i.CostSubcode, 
        SubCategoryId: i.SubCategoryId,
        CostSubcodeDesc: i.CostSubcodeDesc,
        SRate: i.Rate, 
        DiscountPer: i.DiscPer,
        CategoryName: i.ItemGroup,
        IGSTRATE: i.IGSTRATE,
        count: 1
    }));
}

const slides = [
    {
        id: 1,
        title: "Diagnostic DEAL DAYS",
        subtitle: "Full Body Checkup",
        description: "It's easier to stay well than to get well.",
        buttonText: "Book Now",
        bgColor: "from-secondary-500 to-cyan-600",
        image: "👨‍⚕️🔬"
    },
    {
        id: 2,
        title: "Health Package Offer",
        subtitle: "Complete Screening",
        description: "Prevention is always better than cure.",
        buttonText: "Explore Packages",
        bgColor: "from-primary-500 to-indigo-600",
        image: "🏥💊"
    },
    {
        id: 3,
        title: "Senior Citizen Special",
        subtitle: "Comprehensive Care",
        description: "Special discounts for 60+ years.",
        buttonText: "View Details",
        bgColor: "from-purple-500 to-pink-600",
        image: "👴👵"
    }
];