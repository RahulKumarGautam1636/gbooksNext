// @ts-nocheck
'use client';
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from '@/lib/router';
import { MapPin, Star, Search, SlidersHorizontal, ArrowRight, Award, Calendar, CheckCircle2, IndianRupee, Building2 } from 'lucide-react';
import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';
import { getDatesArray, getFrom, GridLoader, NoContent, useDept } from '@/components/utils';
import { baseUrl, defaultId, zero } from '@/constants';
import DoctorCard from '@/components/cards';
import { ClinicCard } from '../Clinics';

export default function Doctors() {


  const compCode = useSelector((state: RootState) => state.compCode);
  const [searchKey, setSearchKey] = useState({query: '', filterBy: ''});   // Clinics INTDOCT
  const doctorMode: boolean = searchKey.filterBy === 'INTDOCT' ? true : false;
  const [autoCompleteList, setAutoCompleteList] = useState({loading: true, data: {PartyMasterList: [], CompanyMasterList: []}, err: {status: false, msg: ''}});

  const [searchParams, setSearchParams] = useSearchParams();
  let page = searchParams.get("page");

  useEffect(() => {
    if (page === 'INTDOCT') {
      setSearchKey({query: 'amit', filterBy: 'INTDOCT'})
    } else {
      setSearchKey({query: '', filterBy: 'Clinics'})
    }
  }, [page])

  useEffect(() => {
    const getSearchResult = async (companyCode: string, key: any) => {                      
      if (!companyCode) return alert('no companyCode received');                  
      const res = await getFrom(`${baseUrl}/api/search/Get?CID=${companyCode}&Type=${key.filterBy}&SearchString=${key.query}`, {}, setAutoCompleteList);
      if (res) {
        setAutoCompleteList(res);
      } else {
        console.log('No data received');
      }
    }  
    const timer = setTimeout(() => {
      if (doctorMode && searchKey.query.length < 2) return;
      if (compCode === defaultId) {
        getSearchResult(zero, searchKey);                 // search every company if default company compCode.
      } else {
        getSearchResult(compCode, searchKey);             // search only the current company if not default company compCode.
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchKey, zero, compCode, doctorMode])

  const handleSearchInput = (e) => { 
    setSearchKey(pre => ({...pre, [e.target.name]: e.target.value}));
  }

  const renderItems = (data: any) => {
    const count = doctorMode ? data.data.PartyMasterList.length : data.data.CompanyMasterList.length;
      if (data.loading) {
          return <GridLoader count={9} containerClass='grid grid-cols-3 overflow-hidden gap-4' classes='h-[160px] flex-1 rounded-xl' />;
      } else if (!count) {
          return <NoContent label={`No ${doctorMode ? 'Doctors' : 'Clinics'} Found`} textClass="text-rose-600" containerClass='my-12'/>
      } else {
          return (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {doctorMode ? data.data.PartyMasterList.map((doctor: any) => (<DoctorCard variant={3} doctor={doctor} key={doctor.PartyCode} docCompId={compCode} />)) : data.data.CompanyMasterList.map((clinic: any) => (<ClinicCard key={clinic.CompanyId} clinic={clinic} />))}
              </div>
          );
      }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <div className='sticky top-[-2.5rem] z-10'>
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
            {doctorMode ? <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-3">
                <Award className="w-3.5 h-3.5" />
                <span>Expert Specialists</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                Book the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">right doctor</span>
              </h1>
              <p className="text-sm text-slate-500 font-light">
                Connect with highly qualified medical professionals across our comprehensive healthcare network.
              </p>
            </div> : 
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-3">
                <Building2 className="w-3.5 h-3.5" />
                <span>Our Network</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                Find a clinic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">near you</span>
              </h1>
              <p className="text-sm text-slate-500 font-light">
                Access world-class healthcare facilities, expert doctors, and advanced diagnostics.
              </p>
            </div>}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 relative z-20 mb-6">
          <div className="bg-white rounded-xl shadow-md shadow-slate-200/50 p-1.5 flex flex-col md:flex-row gap-1.5 border border-slate-100">
            <div className="flex-1 flex items-center px-3 bg-slate-50 rounded-lg border border-transparent focus-within:border-cyan-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-500/10 transition-all">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input 
                name='query' onChange={handleSearchInput} autoComplete='off' value={searchKey.query}
                placeholder={`Search ${searchKey.filterBy === 'INTDOCT' ? 'by Doctor name..' : 'Clinics..'}`}
                type="text" 
                className="w-full bg-transparent py-2 outline-none text-slate-700 placeholder-slate-400 text-sm font-medium"
              />
            </div>
            <div className="flex-[0.4] items-center px-3 bg-slate-50 rounded-lg border border-transparent focus-within:border-cyan-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-cyan-500/10 transition-all hidden md:flex">
              <MapPin className="w-4 h-4 text-slate-400 mr-2" />
              <input 
                type="text" 
                placeholder="Location or Clinic" 
                className="w-full bg-transparent py-2 outline-none text-slate-700 placeholder-slate-400 text-sm font-medium"
              />
            </div>
            <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="md:hidden">Filters</span>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {renderItems(autoCompleteList)}
      </div>
    </div>
  );
}

