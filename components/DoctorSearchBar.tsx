// @ts-nocheck
'use client';
import { useEffect, useState } from 'react';
import { Search, Filter, RotateCcw, ChevronDown, MapPin, X } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { srcUrl } from '@/constants';

const DoctorSearchBar = () => {
    const [doctorDropdownOpen, setDoctorDropdownOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Doctors');
    const [searchValue, setSearchValue] = useState('');
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [Clinics, setClinics] = useState([]);

    const getClinics = async () => {
        try {
            const mockData = [
                {
                    EncCompanyId: "FFCeIi27FQMTNGpatwiktw==",
                    COMPNAME: "XYZ Hospitality Solutions",
                    ADDRESS: "HAZRA ROAD, Kolkata - 700019",
                    LogoUrl: null
                },
                {
                    EncCompanyId: "abc123",
                    COMPNAME: "HORIZON LIFE LINE PVT. LTD",
                    ADDRESS: "P- 34, C.I.T. Road, Near Moulali, Kolkata",
                    LogoUrl: null
                },
                {
                    EncCompanyId: "def456",
                    COMPNAME: "E Pharma",
                    ADDRESS: "203, Webal IT Park, DH Block(Newtown)",
                    LogoUrl: null
                },
                {
                    EncCompanyId: "ghi789",
                    COMPNAME: "SHIBARATI EYE CARE",
                    ADDRESS: "Ramnagar Kalikata Road, Ranaghat, Nadia",
                    LogoUrl: null
                },
                {
                    EncCompanyId: "jkl012",
                    COMPNAME: "RAINBOW HOSPITAL",
                    ADDRESS: "Gangarampur, South Dinajpur",
                    LogoUrl: null
                }
            ];
            setClinics(mockData);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getClinics();
    }, []);

    const Company = "FFCeIi27FQMTNGpatwiktw==";

    const clinicStyles = [
        { color: "bg-primary-50 border-primary-200", border: "bg-primary-100 border-2 border-primary-500" },
        { color: "bg-orange-50 border-orange-200", border: "bg-orange-100 border-2 border-orange-500" },
        { color: "bg-green-50 border-green-200", border: "bg-green-100 border-2 border-green-500" },
        { color: "bg-purple-50 border-purple-200", border: "bg-purple-100 border-2 border-purple-500" },
        { color: "bg-gray-50 border-gray-200", border: "bg-gray-100 border-2 border-gray-500" }
    ];

    const searchOptions = [ 'Doctors', 'Hospitals', 'Specialities', 'Treatments', 'Clinics' ];

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
        setDoctorDropdownOpen(false);
    };

    const handleSearch = () => {
        console.log('Searching for:', searchValue, 'in category:', selectedOption);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // NEW WORK ---------------------------------------------------------------------------------------------------------------------------

    const { list, selected, status, error } = useSelector((state: RootState) => state.companies);

    return (
        <div className="w-full bg-gray-50">
            <div className="w-full">
                <div className="bg-white shadow-md border border-gray-200 rounded-lg p-2 sm:p-3 md:p-4">
                    <div className="sm:hidden">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="relative">
                                <button onClick={() => setDoctorDropdownOpen(!doctorDropdownOpen)} className="flex items-center justify-between bg-white hover:bg-gray-50 text-secondary-600 font-medium px-3 py-2 rounded-full border-2 border-secondary-500 transition-all duration-200 min-w-[100px] text-sm" >
                                    <span className="truncate">{selectedOption}</span>
                                    <ChevronDown className="h-3 w-3 ml-1 flex-shrink-0" />
                                </button>

                                {doctorDropdownOpen && (
                                    <div className="absolute top-full left-0 mt-2 w-40 bg-white rounded-lg shadow-xl z-50 border border-gray-200 overflow-hidden">
                                        {searchOptions.map((option) => (
                                            <button key={option} onClick={() => handleOptionSelect(option)} className={`w-full text-left px-3 py-2 text-xs hover:bg-secondary-50 hover:text-secondary-600 transition-colors ${ selectedOption === option ? 'bg-secondary-50 text-secondary-600 font-medium' : 'text-gray-700' }`} >
                                                {option}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="flex-1">
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={searchValue}
                                        onChange={(e) => setSearchValue(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        className="w-full px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none rounded-full border-2 border-secondary-500"
                                    />
                                    <button onClick={handleSearch} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" >
                                        <Search className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => setShowMobileFilters(true)} className="flex-1 flex items-center justify-center gap-1 bg-secondary-500 hover:bg-secondary-600 text-white px-3 py-2 rounded-full transition-all duration-200 shadow-sm text-xs" >
                                <Filter className="h-3 w-3" />
                                <span className="font-medium">Filters</span>
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-1 bg-secondary-500 hover:bg-secondary-600 text-white px-3 py-2 rounded-full transition-all duration-200 shadow-sm text-xs">
                                <RotateCcw className="h-3 w-3" />
                                <span className="font-medium">Reset</span>
                            </button>
                        </div>
                    </div>

                    <div className="hidden sm:flex sm:flex-wrap md:flex-nowrap items-center gap-2 md:gap-3">
                        <div className="relative">
                            <button onClick={() => setDoctorDropdownOpen(!doctorDropdownOpen)} className="flex items-center space-x-2 bg-white hover:bg-gray-50 text-secondary-600 font-medium px-4 md:px-6 py-2.5 md:py-3 rounded-full border-2 border-secondary-500 transition-all duration-200" >
                                <span className="text-sm md:text-base">{selectedOption}</span>
                                <ChevronDown className="h-4 w-4" />
                            </button>

                            {doctorDropdownOpen && (
                                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50 border border-gray-200 overflow-hidden">
                                    {searchOptions.map((option) => (
                                        <button key={option} onClick={() => handleOptionSelect(option)} className={`w-full text-left px-4 py-3 text-sm hover:bg-secondary-50 hover:text-secondary-600 transition-colors ${ selectedOption === option ? 'bg-secondary-50 text-secondary-600 font-medium' : 'text-gray-700' }`} >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex-1 w-full sm:w-auto">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search Doctor"
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-full px-4 py-2.5 md:py-3 text-sm md:text-base text-gray-700 placeholder-gray-400 focus:outline-none rounded-full border-2 border-secondary-500"
                                />
                                <button onClick={handleSearch} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" >
                                    <Search className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <button className="flex items-center space-x-2 bg-secondary-500 hover:bg-secondary-600 text-white px-4 md:px-5 py-2.5 md:py-3 rounded-full transition-all duration-200 shadow-sm">
                                <Filter className="h-4 w-4" />
                                <span className="text-sm font-medium hidden lg:inline">Advance Filters</span>
                                <span className="text-sm font-medium lg:hidden">Filters</span>
                            </button>
                            <button className="flex items-center space-x-2 bg-secondary-500 hover:bg-secondary-600 text-white px-4 md:px-5 py-2.5 md:py-3 rounded-full transition-all duration-200 shadow-sm">
                                <RotateCcw className="h-4 w-4" />
                                <span className="text-sm font-medium">Reset</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {showMobileFilters && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 sm:hidden">
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-4 max-h-[70vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">Advanced Filters</h3>
                            <button onClick={() => setShowMobileFilters(false)} className="p-2 hover:bg-gray-100 rounded-full" >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Location</label>
                                <input type="text" className="w-full px-3 py-2 border rounded-lg" placeholder="Enter location" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Speciality</label>
                                <select className="w-full px-3 py-2 border rounded-lg">
                                    <option>All Specialities</option>
                                    <option>Cardiology</option>
                                    <option>Neurology</option>
                                </select>
                            </div>
                            <button className="w-full bg-secondary-500 text-white py-3 rounded-lg font-medium">
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {list.length > 0 && (
                <>
                    <div className="flex items-center space-x-2 px-3 sm:px-4 md:px-6 lg:px-4 py-2">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 bg-secondary-100 rounded flex items-center justify-center">
                            <div className="w-2 h-2 bg-secondary-600 rounded"></div>
                        </div>
                        <span className="text-sm sm:text-base font-semibold text-gray-800">All Clinics</span>
                    </div>

                    <div className="px-3 sm:px-4 md:px-6 lg:px-4">
                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                            {list.map((clinic, index) => (
                                <div key={clinic.EncCompanyId} className={`${clinic.EncCompanyId === Company ? clinicStyles[index % clinicStyles.length].border : clinicStyles[index % clinicStyles.length].color} border rounded-lg p-3 hover:shadow-md transition-all duration-200 cursor-pointer group flex-shrink-0 w-64 sm:w-72 md:w-80`} >
                                    <div className="flex items-center space-x-2">
                                        <div className="w-11 h-11 bg-white rounded-md shadow-sm flex items-center justify-center flex-shrink-0">
                                            {/* <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded flex items-center justify-center"> */}
                                                {clinic.LogoUrl ? (
                                                    <img
                                                        src={`${srcUrl}/Content/CompanyLogo/${clinic.LogoUrl}`} alt='logo' className="w-full h-full object-cover rounded"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                            e.target.nextSibling.style.display = 'flex';
                                                        }}
                                                    />
                                                ) : null}
                                            {/* </div> */}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="mb-3 font-semibold text-gray-800 group-hover:text-primary-600 transition-colors text-xs sm:text-sm truncate">
                                                {clinic.COMPNAME}
                                            </h3>
                                            <div className="flex items-start space-x-2">
                                                <MapPin className="w-3 h-3 text-gray-400 mt-0.5 flex-shrink-0" />
                                                <p className="text-xs text-gray-600 line-clamp-2">
                                                    {clinic.ADDRESS}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default DoctorSearchBar;