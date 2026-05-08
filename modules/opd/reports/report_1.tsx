// @ts-nocheck
'use client';
import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, X, PlusCircle, MinusCircle, Check } from 'lucide-react';
import { Users, Stethoscope, TrendingUp, Star } from 'lucide-react';
import { MyModal, Loader } from '@/components/modals';
import { filterUnique, groupBy, mmDDyyyyDate, NoContent, sumByKey, useFetch, uType } from '@/components/utils';
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/light.css"; 
import { baseUrl } from '@/constants';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

type Duration = 'day' | 'week' | 'month';

type SalesJournalResponse = {
  Journal?: {
    Sales?: {
      SalesDetailsList?: Array<Record<string, unknown>>;
    };
  };
};

export default function StatsCards() {
  const [view, setView] = useState('');

  const compCode = useSelector((i: RootState) => i.compCode);
  const user = useSelector((i: RootState) => i.user);
  const [reportData, isLoading, error] = useFetch(`${baseUrl}/api/SalesInvoice/GetBusinessCount?CID=${compCode}&UserId=${user.UserId}&PartyCode=${user.PartyCode}`, compCode);
  const salesReport = Array.isArray(reportData) ? undefined : (reportData as SalesJournalResponse);
  
  const patients = salesReport?.Journal?.Sales?.SalesDetailsList;
  const totalPatients = patients?.length || 0
  const totalCases = sumByKey(patients || [], 'NosOfCase')

  const stats = [
    {
      icon: Users,
      iconBg: 'bg-purple-400',
      label: 'Patients',
      value: totalPatients,
      cardBg: 'bg-gradient-to-br from-blue-100 to-purple-100',
      view: 'patients'
    },
    {
      icon: Stethoscope,
      iconBg: 'bg-pink-400',
      label: 'Cases',
      value: totalCases,
      cardBg: 'bg-gradient-to-br from-red-100 to-pink-100',
      view: 'cases'
    },
  ];

  return (
    <div className="mb-4 lg:mb-6 flex items-center justify-center flex-wrap">
      <div className="grid grid-cols-2 gap-4 lg:gap-6 w-full">
        {stats.map((stat, index) => (
          <div key={index} onClick={() => setView(stat.view)} className={`bg-white rounded-3xl p-4 shadow-1 backdrop-blur-sm bg-opacity-60 border border-white border-opacity-40 cursor-pointer flex justify-between items-center`}>
            <div className="flex items-start gap-4">
              <div className={`${stat.iconBg} rounded-2xl p-3 shadow-md hidden lg:block`}>
                <stat.icon className="text-white" size={32} />
              </div>
              <div className="flex-1">
                <p className="text-gray-500 text-sm font-medium tracking-wider mb-1">
                  <span className='hidden lg:block'>Number of {stat.label}</span>
                  <span className='lg:hidden'>Total {stat.label}</span>
                </p>
                <p className="text-gray-800 text-3xl font-bold">{stat.value}</p>
              </div>
            </div>
            <ChevronDown size={30} />
          </div>
        ))}
      </div>
      <MyModal mobileFullScreen isActive={view} handleClose={() => setView('')} name='local-handler' classes='md:py-10 bg-white md:bg-transparent' containerClass={'w-full max-w-[55rem]'} child={<CommonParent stats={stats} view={view} setView={setView} />} />
    </div>
  );
};

const CommonParent = ({ stats, view, setView, handleClose }: any) => {

  const range: Record<Duration, number> = { day: 1, week: 7, month: 30 };
  const toMmDdYyyy = (date: string) => mmDDyyyyDate(date, '/', '/');

  const [fromDate, setFromDate] = useState(new Date().toLocaleDateString('en-TT'));
  const [toDate, setToDate] = useState(new Date(toMmDdYyyy(fromDate)).toLocaleDateString('en-TT'));
  const [duration, setDuration] = useState<Duration>('day');
  const [firstClick, setFirstClick] = useState(false);
  const [detailed, setDetailed] = useState(false);

  const handleDate = (type: 'next' | 'prev') => {
    let from = fromDate;
    let to2 = toDate;
    let preDate = toMmDdYyyy(from);
    let d = new Date(preDate);
    let a: string;

    if (firstClick) {
      if (type === 'next') {
        let to = new Date(toMmDdYyyy(from));
        setToDate(new Date(to.setDate(to.getDate() + range[duration])).toLocaleDateString('en-TT'));
      } else {
        let to = new Date(toMmDdYyyy(to2));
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

    let to = new Date(toMmDdYyyy(a));

    if (range[duration] === 1) {
      setFromDate(a);
      setToDate(a);
      return;
    }

    setFromDate(a)
    setToDate(new Date(to.setDate(to.getDate() + range[duration])).toLocaleDateString('en-TT'));
  }

  return (
    <div className="bg-white shadow-1 lg:rounded-lg w-full">
      <div className="flex items-center justify-between p-4 lg:px-6 lg:py-3 flex-wrap gap-3 border-b border-gray-200">
        <div className="flex items-center justify-between flex-1">
          <h1 className="text-lg font-semibold text-gray-800">VIEW BY {view.toUpperCase()}</h1>
          <div onClick={handleClose} className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 ml-4 cursor-pointer`}>
            <X className={`w-4 h-4 text-gray-800`} />
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4 lg:gap-6 w-full mb-5">
          {stats.map((stat, index) => (
            <div key={index} onClick={() => setView(stat.view)} className={`rounded-3xl p-3 ${stat.view === view ? stat.cardBg : "bg-slate-50"} cursor-pointer flex justify-between items-center border border-gray-200`}>
              <div className="flex items-start gap-4">
                <div className={`${stat.iconBg} rounded-2xl p-3 shadow-md hidden lg:block`}>
                  <stat.icon className="text-white" size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-xs font-medium tracking-wider">
                    <span className="hidden lg:block">Number of {stat.label}</span>
                    <span className="lg:hidden">Total {stat.label}</span>
                  </p>
                  <p className="text-gray-800 text-xl font-bold">{stat.value}</p>
                </div>
              </div>
              {stat.view === view ? <Check size={25} /> : <ChevronRight size={25} />}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap mb-5">
          <select
            defaultValue={duration}
            onChange={(e) => {
              setDuration(e.target.value);
              setFirstClick(true);
            }}
            className="px-2 py-1.5 text-sm border border-gray-300 rounded flex items-center gap-1.5 hover:bg-gray-50"
          >
            <option value="day">Day</option>
            <option value="week">Week</option>
            <option value="month">Month</option>
          </select>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex">
              <button className="px-1 py-1.5 bg-sky-500 rounded-tl-md rounded-bl-md cursor-pointer" onClick={() => handleDate("prev")}>
                <ChevronLeft size={19} className="text-white" />
              </button>
              <Flatpickr
                className="px-2 py-1.5 text-sm border border-gray-300 rounded-tr-md rounded-br-md w-[6.7rem] text-center"
                value={fromDate}
                onChange={([date]) => {
                  setFromDate(new Date(date).toLocaleDateString("en-TT"));
                }}
                options={{
                  dateFormat: "d/m/Y",
                  disableMobile: true,
                }}
              />
            </div>
            <span className="text-sm text-gray-600">To</span>
            <div className="flex">
              <Flatpickr
                className="px-2 py-1.5 text-sm border border-gray-300 rounded-tl-md rounded-bl-md w-[6.7rem] text-center"
                value={toDate}
                onChange={([date]) => {
                  setToDate(new Date(date).toLocaleDateString("en-TT"));
                }}
                options={{
                  dateFormat: "d/m/Y",
                  disableMobile: true,
                }}
              />
              <button className="p-1.5 rounded-tr-md rounded-br-md bg-sky-500" onClick={() => handleDate("next")}>
                <ChevronRight size={19} className="text-white" />
              </button>
            </div>
          </div>
          <div className="flex items-center sm:ml-auto bg-sky-100 pl-3 pr-4 py-1.5 rounded-md">
            {/* <input id="orange-checkbox" type="checkbox" checked={!detailed} onChange={() => setDetailed(!detailed)} className="w-4 h-4 text-orange-500 bg-neutral-secondary-medium border-default-medium rounded-xs" />
            <label htmlFor="orange-checkbox" className="select-none ms-2 text-sm font-medium text-gray-600 cursor-pointer">
              Summary
            </label> */}
            <label className="inline-flex items-center gap-2.5 cursor-pointer" htmlFor='summaryCheckbox'>
              <span className={`select-none font-medium tracking-wide text-sm ${detailed ? 'text-gray-400' : 'text-blue-600'}`}>Summary</span>
              <div
                role="switch"
                aria-checked="false"
                aria-label="Enabled"
                tabIndex={0}
                className={`
                      relative shrink-0 rounded-full outline-none
                      transition-colors duration-300 ease-in-out
                      focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400
                      w-12 h-6
                      ${detailed ? 'bg-purple-400' : 'bg-gray-300'}
                    `}
              >
                <input id="summaryCheckbox" className='hidden' type="checkbox" checked={!detailed} onChange={() => setDetailed(!detailed)} />
                <span
                  className={`
                      absolute rounded-full bg-white shadow-md
                      transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                      w-5 h-5 top-0.5 left-0.5
                      ${detailed ? 'translate-x-[1.5rem]' : 'translate-x-0'}`
                    }
                ></span>
              </div>
              <span className={`select-none font-medium tracking-wide text-sm ${!detailed ? 'text-gray-500' : 'text-blue-600'}`}>Details</span>
            </label>
          </div>
        </div>
        {view === "cases" ? <Cases stats={stats} view={view} setView={setView} fromDate={fromDate} toDate={toDate} detailed={detailed} /> : <Patients stats={stats} view={view} setView={setView} fromDate={fromDate} toDate={toDate} detailed={detailed} />}
      </div>
    </div>
  );
}

export function Cases({ detailed, fromDate, toDate }: any) {

  const compCode = useSelector((i: RootState) => i.compCode);
  const user = useSelector((i: RootState) => i.user);
  const isProvider = user.UserLevelSeq === uType.PROVIDER.level;
  const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
  const [reportData, isLoading, error] = useFetch(`${baseUrl}/api/SalesInvoice/GetCommissionManage?EncCompanyId=${compCode}&LocationId=${locationId}&FromDateStr=${fromDate}&ToDateStr=${toDate}&RefType=${'B2C'}&RefDateType=${'COMDATE'}&TransType=${'All'}&Category=${'0'}&PartyID=${'0'}&ProfId=${user.PartyCode}&BillStatus=${'All'}`, compCode);
  const [active, setActive] = useState(null);

  let tests = {};
  let testList = [];
  let professionalsTestList = [];
  let currentUsersItems = [];

  if (isProvider) {
    tests = groupBy(reportData?.DirectSalesCollection, 'Description');
    testList = Object.values(tests);
  } else {
    currentUsersItems = reportData.DirectSalesCollection?.filter((i: any) => i.ReferrerId === user.PartyCode) || [];
    const otherUsersItems = reportData.DirectSalesCollection?.filter((i: any) => i.ReferrerId !== user.PartyCode) || []; 
    const groupByprofessionals = groupBy(otherUsersItems, 'CommFor');
    professionalsTestList = Object.values(groupByprofessionals);    
  } 

  return (
    <>
      {(() => {
        if (isLoading) {
          return <Loader local />
        } else if (!testList.length && !professionalsTestList.length && !currentUsersItems.length) {
          return <NoContent imgClass='h-[150px]' textClass='text-gray-500 text-xl mt-8' containerClass='py-8' />
        } else if (error) {
          alert('Some Error Occured!')
          return null;
        } else {
          if (isProvider) {
            return (
              <div className="bg-white rounded-lg shadow-1 overflow-auto mb-4">
                <table className="w-full ">
                  <colgroup>
                    <col className="w-[35%]" />
                    <col className="w-[13%]" />
                    <col className="w-[17%]" />
                    {/* <col className="w-[17%]" />
                    <col className="w-[18%]" /> */}
                  </colgroup>
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-700 to-slate-600 text-white whitespace-nowrap">
                      <th className="px-3 lg:px-6 py-3 text-left text-sm font-semibold">Cases</th>
                      <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Patients</th>

                      {detailed && <>
                        <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Total Disc</th>
                        <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Total Amt</th>
                      </>}

                      <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">IP Amount</th>
                      {/* <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Paid</th> */}
                      {/* <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Balance</th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {testList?.map((dept, index) => <CaseDetails dept={dept} key={index} index={index} active={active} setActive={setActive} detailed={detailed} />)}
                  </tbody>
                </table>
              </div>
            )
          } else {
            return (
              <>
                {currentUsersItems.length ? <div>
                  <h5 className='my-3 font-bold text-gray-900'>Current User</h5>
                  <ProviderGroupByCases data={currentUsersItems} userRefId={user.PartyCode} detailed={detailed}/>
                </div> : null}
                {professionalsTestList?.map((prof) => { 
                  const groupedProfTestItems = groupBy(prof, 'ReferenceBy'); 
                  return (
                    <div>
                      <h5 className='my-3 font-bold text-gray-900'>{professionalNameAlias[prof[0]?.CommFor]}</h5>
                      {(Object.values(groupedProfTestItems)).map((item, index) => <ProviderGroupByCases key={index} data={item} userRefId={user.PartyCode} detailed={detailed}/>)}
                    </div>
                  )
                })}
              </>
            )
          }
        }
      })()}
    </>
  );
};

const ProviderGroupByCases = ({ data, userRefId, detailed }: any) => {
  const providerName = data[0].ReferenceBy;
  const providerRefId = data[0].ReferrerId;
  const isPrimaryUser = providerRefId === userRefId;
  const tests = groupBy(data, 'Description');
  const testList = Object.values(tests);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const totalIp = sumByKey(testList.flat(), 'TaxableAmount'); 

  const totalDisc = sumByKey(testList.flat(), 'InvDiscount'); 
  // const totalInvAmt= sumByKey(testList.flat(), 'invoiceAmt'); 
  // const totalInvAmt= sumByKey(testList.flat(), 'invoiceAmt'); 

  const invoices = groupBy(data, 'invoiceno');  
  const invoiceList = Object.values(invoices);  
  const uniqueInvoiceList = filterUnique(invoiceList.flat(), 'invoiceno');
  // const balance = sumByKey(uniqueInvoiceList, 'Balance');
  const totalInvAmt = sumByKey(uniqueInvoiceList, 'invoiceAmt'); 

  return (
    <>
      {/* {isPrimaryUser ? null :  */}
        <div onClick={() => setOpen(!open)} className={`${open ? 'border-orange-400 rounded-tl-3xl rounded-tr-3xl' : 'border-gray-100 border-opacity-40 rounded-3xl mb-4'} bg-slate-50 p-4 shadow-1 backdrop-blur-sm bg-opacity-60 border cursor-pointer flex justify-between items-center`}>
          <div className="flex items-start gap-4">
            <div className={`bg-purple-400 rounded-2xl p-3 shadow-md`}>
              <Users className="text-white" size={24} />
            </div>
            <div className="flex-1">
              <p className="text-gray-950 text-[1rem] font-semibold mb-1">{providerName} {isPrimaryUser && <span className='bg-green-100 text-green-700 text-[0.7rem] font-medium py-0.5 rounded-lg inline-block border border-white px-2 ml-5'>Primary user</span>}</p>
              {/* <p className="text-blue-600 text-[0.8rem] font-medium tracking-wider">Total Cases : {testList.length} <span className='ml-6 text-orange-600'>Total IP : {totalIp}</span></p> */}
              <div className='text-[0.8rem] font-semibold tracking-wide text-gray-600 flex flex-wrap gap-x-4 lg:gap-x-6 gap-y-1.5'>
                <span className='flex'>Total Patients :<span className='text-gray-950'>&nbsp;{testList.length}</span></span>
                {detailed ? <>
                <span className='flex'>Total Disc :<span className='text-gray-950'>&nbsp;{totalDisc}</span></span>
                <span className='flex'>Total Invoice :<span className='text-gray-950'>&nbsp;{totalInvAmt}</span></span></> : null}
                <span className='flex'>Total IP :<span className='text-gray-950'>&nbsp;{totalIp}</span></span>
              </div>
            </div>
          </div>
          <ChevronDown size={30} />
        </div>
      {/* } */}
      {open && <div className={`bg-white shadow-1 overflow-auto mb-4 ${open ? 'rounded-bl-3xl rounded-br-3xl' : ''}`}>
        <table className="w-full ">
          {/* <colgroup>
            <col className="w-[35%]" />
            <col className="w-[13%]" />
            <col className="w-[17%]" />
          </colgroup> */}
          <thead>
            <tr className="bg-gradient-to-r from-slate-700 to-slate-600 text-white whitespace-nowrap">
              <th className="px-3 lg:px-6 py-3 text-left text-sm font-semibold">Cases</th>
              <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Patients</th>
              {detailed && <>
                <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Total Disc</th>
                <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Total Amt</th>
              </>}

              <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">IP Amount</th>
              {/* <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Paid</th> */}
              {/* <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Balance</th> */}
            </tr>
          </thead>
        <tbody>
          {testList?.map((dept, index) => <CaseDetails dept={dept} key={index} index={index} active={active} setActive={setActive} detailed={detailed} />)}
        </tbody>
        </table>
      </div>}
    </>
  )
}

const CaseDetails = ({ dept, index, active, setActive, detailed }: any) => {

  const testName = dept[0].Description;
  const patients = groupBy(dept, 'PartyName');
  const patientsList = Object.values(patients).flat();
  const patientCount = patientsList.length;
  const ipAmount = sumByKey(dept, 'TaxableAmount');
  // const paidAmount = sumByKey(dept, 'AllocatedAmount');  
  // const balance = sumByKey(patientsList, 'Balance'); 

  const totalDiscount = sumByKey(patientsList, 'Discount'); 
  const totalAmount = sumByKey(patientsList, 'Rate');  
  
  // const invoices = groupBy(patientsList, 'invoiceno'); 
  // const invoiceList = Object.values(invoices);  
  // const uniqueInvoiceList = filterUnique(invoiceList.flat(), 'invoiceno');
  // const balance = sumByKey(uniqueInvoiceList, 'Balance');

  return (
    <React.Fragment key={index}>
      {/* Main row */}
      <tr className={`border-b transition-all duration-200 cursor-pointer ${active === index ? "bg-blue-50 border-blue-200" : "border-gray-200 hover:bg-slate-50"}`} onClick={() => setActive(active === index ? null : index)}>
        <td className={`px-3 lg:px-6 py-4 text-sm text-gray-800 font-medium ${active === index ? "border-t-2 border-l-2 border-blue-400" : ""}`}>
          <div className="flex items-center gap-3">
            {active === index ? <MinusCircle size={18} className="text-blue-600" /> : <PlusCircle size={18} className="text-gray-500" />}
            {testName}
          </div>
        </td>
        <td className={`px-3 lg:px-6 py-4 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-blue-400" : ""}`}>{patientCount}</td>
        {detailed && <>
          <td className={`px-3 lg:px-6 py-4 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-blue-400" : ""}`}>{totalDiscount}</td>
          <td className={`px-3 lg:px-6 py-4 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-blue-400" : ""}`}>{totalAmount}</td>
        </>}
        <td className={`px-3 lg:px-6 py-4 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-r-2 border-blue-400" : ""}`}>{ipAmount}</td>
        {/* <td className={`px-3 lg:px-6 py-4 text-sm text-green-700 text-right font-medium ${active === index ? "border-t-2 border-blue-400" : ""}`}>₹{paidAmount}</td> */}
        {/* <td className={`px-3 lg:px-6 py-4 text-sm text-amber-700 text-right font-medium ${active === index ? "border-t-2 border-r-2 border-blue-400" : ""}`}>₹{balance}</td> */}
      </tr>

      {/* Expanded patient details with aligned columns */}
      {active === index && (
        <>
          {/* Header row for patient details */}
          {/* <tr className="bg-gradient-to-r from-purple-500/20 to-blue-700/20">
            <td className="px-3 lg:px-6 py-3 text-sm font-semibold border-l-2 border-blue-400">Patients</td>
            <td className="px-3 lg:px-6 py-3 text-sm font-semibold text-right">-</td>
            <td className="px-3 lg:px-6 py-3 text-sm font-semibold text-right">IP Amount</td>
            <td className="px-3 lg:px-6 py-3 text-sm font-semibold text-right">Paid</td>
            <td className="px-3 lg:px-6 py-3 text-sm font-semibold text-right border-r-2 border-blue-400">Balance</td>
          </tr> */}

          {/* Patient rows */}
          {patientsList.map((item: any, itemIndex: number) => (
            <tr key={itemIndex} className={`transition-colors ${itemIndex % 2 === 0 ? "bg-white" : "bg-slate-50"} ${itemIndex === patientsList.length - 1 ? "border-b-2 border-blue-400" : "border-b border-gray-200"}`}>
              <td className="px-3 lg:px-6 py-2 text-sm text-gray-800 border-l-2 border-blue-400 font-semibold"><span>{item.PartyName} <br/><span className='text-xs text-gray-500 font-normal'>{item.PartyCode}</span></span></td>
              <td className="px-3 lg:px-6 py-2 text-sm text-gray-800 text-right">-</td>
              {detailed && <>
                <td className="px-3 lg:px-6 py-2 text-sm text-gray-800 text-right">{item.Discount}</td>
                <td className="px-3 lg:px-6 py-2 text-sm text-gray-800 text-right">{item.Rate}</td>
              </>}
              <td className="px-3 lg:px-6 py-2 text-sm text-gray-800 text-right border-r-2 border-blue-400">{item.TaxableAmount}</td>
              {/* <td className="px-3 lg:px-6 py-2 text-sm text-green-800 font-medium text-right">-</td> */}
              {/* <td className="px-3 lg:px-6 py-2 text-sm text-amber-800 font-medium text-right border-r-2 border-blue-400">-</td> */}
            </tr>
          ))}
        </>
      )}
    </React.Fragment>
  );
}

const arr = (list: any) => list.map((i: any) => ({Description: i.Description, TaxableAmount: i.TaxableAmount, AllocatedAmount: i.AllocatedAmount, Balance: i.Balance, invoiceno: i.invoiceno})) 
  
const professionalNameAlias = { Market: 'Market By', INTDOCT: 'Doctors', DOCT: 'Referrers', Referer: 'Providers', CollectedBy: 'Collected By' }

export function Patients({ detailed, fromDate, toDate }: any) {

  const compCode = useSelector((i: RootState) => i.compCode);
  const user = useSelector((i: RootState) => i.user);
  const isProvider = user.UserLevelSeq === uType.PROVIDER.level;
  const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
  const [reportData, isLoading, error] = useFetch(`${baseUrl}/api/SalesInvoice/GetCommissionManage?EncCompanyId=${compCode}&LocationId=${locationId}&FromDateStr=${fromDate}&ToDateStr=${toDate}&RefType=${'B2C'}&RefDateType=${'COMDATE'}&TransType=${'All'}&Category=${'0'}&PartyID=${'0'}&ProfId=${user.PartyCode}&BillStatus=${'All'}`, compCode);
  const [active, setActive] = useState(null);

  let tests = {};
  let testList = [];
  let professionalsTestList = [];
  let currentUsersItems = [];

  if (isProvider) {
    tests = groupBy(reportData?.DirectSalesCollection, 'PartyName');
    testList = Object.values(tests);
  } else {
    currentUsersItems = reportData.DirectSalesCollection?.filter((i: any) => i.ReferrerId === user.PartyCode) || [];
    const otherUsersItems = reportData.DirectSalesCollection?.filter((i: any) => i.ReferrerId !== user.PartyCode) || []; 
    const groupByprofessionals = groupBy(otherUsersItems, 'CommFor');
    professionalsTestList = Object.values(groupByprofessionals);    
  }

  return (
      <>
        {(() => {
          if (isLoading) {
            return <Loader local />
          } else if (!testList.length && !professionalsTestList.length && !currentUsersItems.length) {
            return <NoContent imgClass='h-[150px]' textClass='text-gray-500 text-xl mt-8' containerClass='py-8' />
          } else if (error) {
            alert('Some Error Occured!')
            return null;
          } else {
            if (isProvider) {
              return (
                <div className="bg-white rounded-lg shadow-1 overflow-auto mb-4">
                  <table className="w-full ">
                    <colgroup>
                      <col className="w-[35%]" />
                      <col className="w-[13%]" />
                      <col className="w-[17%]" />
                      <col className="w-[17%]" />
                      <col className="w-[18%]" />
                    </colgroup>
                    <thead>
                      <tr className="bg-gradient-to-r from-slate-700 to-slate-600 text-white whitespace-nowrap">
                        <th className="px-3 lg:px-6 py-3 text-left text-sm font-semibold">Patient Name</th>
                        <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Cases</th>
                        {detailed && <>
                          <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Rate</th>
                          <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Disc</th>
                          <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Inv Amt</th>
                        </>}

                        <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">IP Amount</th>
                        <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Paid</th>
                        <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Balance</th>
                      </tr>
                    </thead>
                  <tbody>
                    {testList?.map((dept, index) => <PatientDetails dept={dept} key={index} index={index} active={active} setActive={setActive} detailed={detailed}/>)}
                  </tbody>
                  </table>
                </div>
              )
            } else {             
              return (
                <>
                  {currentUsersItems.length ? <div>
                    <h5 className='my-3 font-bold text-gray-900'>Current User</h5>
                    <ProviderGroupByPatients data={currentUsersItems} userRefId={user.PartyCode} detailed={detailed}/>
                  </div> : null}
                  {professionalsTestList?.map((prof) => { 
                    const groupedProfTestItems = groupBy(prof, 'ReferenceBy'); 
                    return (
                      <div>
                        <h5 className='my-3 font-bold text-gray-900'>{professionalNameAlias[prof[0]?.CommFor]}</h5>
                        {(Object.values(groupedProfTestItems)).map((item, index) => <ProviderGroupByPatients key={index} data={item} userRefId={user.PartyCode} detailed={detailed}/>)}
                      </div>
                    )
                  })}
                </>
              )
            }
          }
        })()}
      </>
  );
};

const ProviderGroupByPatients = ({ data, userRefId, detailed }: any) => {
  const providerName = data[0].ReferenceBy;
  const providerRefId = data[0].ReferrerId;
  const isPrimaryUser = providerRefId === userRefId;
  const tests = groupBy(data, 'PartyName');
  const testList = Object.values(tests);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const totalIp = sumByKey(testList.flat(), 'TaxableAmount');  

  const totalRate= sumByKey(testList.flat(), 'Rate'); 
  const totalDisc = sumByKey(testList.flat(), 'InvDiscount'); 

    
  const invoices = groupBy(data, 'invoiceno');  
  const invoiceList = Object.values(invoices);  
  const uniqueInvoiceList = filterUnique(invoiceList.flat(), 'invoiceno');
  // const balance = sumByKey(uniqueInvoiceList, 'Balance');
  const totalInvAmt = sumByKey(uniqueInvoiceList, 'invoiceAmt'); 

  return (
    <>
      {/* {isPrimaryUser ? null :  */}
        <div onClick={() => setOpen(!open)} className={`${open ? 'border-orange-400 rounded-tl-3xl rounded-tr-3xl' : 'border-gray-100 border-opacity-40 rounded-3xl mb-4'} bg-slate-50 p-4 shadow-1 backdrop-blur-sm bg-opacity-60 border cursor-pointer flex justify-between items-center`}>
          <div className="flex items-start gap-4">
            <div className={`bg-purple-400 rounded-2xl p-3 shadow-md`}>
              <Users className="text-white" size={24} />
            </div>
            <div className="flex-1">
              <p className="text-gray-950 text-[1rem] font-semibold mb-1">{providerName} {isPrimaryUser && <span className='bg-green-100 text-green-700 text-[0.7rem] font-medium py-0.5 rounded-lg inline-block border border-white px-2 ml-5'>Primary user</span>}</p>
              {/* <p className="text-blue-600 text-[0.8rem] font-medium tracking-wider">Total Patients : {testList.length} 
                {detailed ? <><span className='ml-6'>Total Rate : {totalRate}</span>
                <span className='ml-6'>Total Disc : {totalDisc}</span>
                <span className='ml-6'>Total Inv Amt : {totalInvAmt}</span></> : null}
                <span className='ml-6'>Total IP : {totalIp}</span>
              </p> */}
              <div className='text-[0.8rem] font-semibold tracking-wide text-gray-600 flex flex-wrap gap-x-4 lg:gap-x-6 gap-y-1.5'>
                <span className='flex'>Total Patients :<span className='text-gray-950'>&nbsp;{testList.length}</span></span>
                {detailed ? <><span className='flex'>Total Rate :<span className='text-gray-950'>&nbsp;{totalRate}</span></span>
                <span className='flex'>Total Disc :<span className='text-gray-950'>&nbsp;{totalDisc}</span></span>
                <span className='flex'>Total Invoice :<span className='text-gray-950'>&nbsp;{totalInvAmt}</span></span></> : null}
                <span className='flex'>Total IP :<span className='text-gray-950'>&nbsp;{totalIp}</span></span>
              </div>
            </div>
          </div>
          <ChevronDown size={30} />
        </div>
      {/* } */}
      {open && <div className={`bg-white shadow-1 overflow-auto mb-4 ${open ? 'rounded-bl-3xl rounded-br-3xl' : ''}`}>
        <table className="w-full ">
          {/* <colgroup>
            <col className="w-[35%]" />
            <col className="w-[13%]" />
            <col className="w-[17%]" />
            <col className="w-[17%]" />
            <col className="w-[18%]" />
          </colgroup> */}
          <thead>
            <tr className="bg-gradient-to-r from-slate-700 to-slate-600 text-white whitespace-nowrap">
              <th className="px-3 lg:px-6 py-3 text-left text-sm font-semibold">Patient Name</th>
              <th className="px-3 lg:px-6 py-3 text-center text-sm font-semibold">Cases</th>

              {detailed && <>
                <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Rate</th>
                <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Disc</th>
                <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Inv Amt</th>
              </>}

              <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">IP Amount</th>
              <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Paid</th>
              <th className="px-3 lg:px-6 py-3 text-right text-sm font-semibold">Balance</th>
            </tr>
          </thead>
        <tbody>
          {testList?.map((dept, index) => <PatientDetails dept={dept} key={index} index={index} active={active} setActive={setActive} detailed={detailed}/>)}
        </tbody>
        </table>
      </div>}
    </>
  )
}

const PatientDetails = ({ dept, index, active, setActive, detailed }: any) => {
 
  const testName = dept[0].PartyName;
  const partyCode = dept[0].PartyCode;
  const patients = groupBy(dept, 'Description');
  const patientsList = Object.values(patients).flat();
  const patientCount = patientsList.length;

  const totalRate = sumByKey(dept, 'Rate');
  // const totalInvAmount = dept[0]?.invoiceAmt;  
  const totalInvDiscount = dept[0].totalInvDiscount || 0   //  totalRate - totalInvAmount;    
  
  const ipAmount = sumByKey(dept, 'TaxableAmount');
  const paidAmount = sumByKey(dept, 'AllocatedAmount'); 
  
  const invoices = groupBy(patientsList, 'invoiceno');  
  const invoiceList = Object.values(invoices);  
  const uniqueInvoiceList = filterUnique(invoiceList.flat(), 'invoiceno');
  const balance = sumByKey(uniqueInvoiceList, 'Balance');
  const totalInvAmount = sumByKey(uniqueInvoiceList, 'invoiceAmt');  

  return (
    <React.Fragment key={index}>
      <tr className={`border-b transition-all duration-200 cursor-pointer ${active === index ? "bg-blue-50 border-blue-300/80" : "border-gray-200"}`} onClick={() => setActive(active === index ? null : index)}>
        <td className={`px-3 lg:px-6 py-2 text-sm text-gray-800 font-medium ${active === index ? "border-t-2 border-l-2 border-blue-400" : ""}`}>
          <div className="flex items-center gap-3">
            {active === index ? <MinusCircle size={18} className="text-blue-600" /> : <PlusCircle size={18} className="text-gray-700" />}
            <span>{testName} <br/><span className='text-xs text-gray-500 font-normal'>{partyCode}</span></span>
          </div>
        </td>
        <td className={`px-3 lg:px-6 py-2 text-sm text-gray-700 text-center font-medium ${active === index ? "border-t-2 border-t-blue-400" : ""}`}>{patientCount}</td>

        {detailed && <>        
          <td className={`px-3 lg:px-6 py-2 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-t-blue-400" : ""}`}>{totalRate}</td>
          <td className={`px-3 lg:px-6 py-2 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-t-blue-400" : ""}`}>{totalInvDiscount}</td>
          <td className={`px-3 lg:px-6 py-2 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-t-blue-400" : ""}`}>{totalInvAmount}</td>
        </>}

        <td className={`px-3 lg:px-6 py-2 text-sm text-gray-700 text-right font-medium ${active === index ? "border-t-2 border-t-blue-400" : ""}`}>{ipAmount}</td>
        <td className={`px-3 lg:px-6 py-2 text-sm text-green-700 text-right font-medium ${active === index ? "border-t-2 border-t-blue-400" : ""}`}>₹ {paidAmount}</td>
        <td className={`px-3 lg:px-6 py-2 text-sm text-amber-700 text-right font-medium ${active === index ? "border-t-2 border-r-2 border-blue-400" : ""}`}>₹ {balance}</td>
      </tr>

      {active === index && (
        <>
          {invoiceList.map((i: any, n: number) => {
            const invoiceNo = i[0].invoiceno;
            const ipAmount = sumByKey(i, "TaxableAmount");
            const paidAmount = sumByKey(i, "AllocatedAmount");
            const balance = i[0].Balance;

            const invRate = sumByKey(i, 'Rate');
            const invAmount = i[0]?.invoiceAmt;  
            const invDiscount = i[0].InvDiscount   //  invRate - invAmount;  
            
            return (
              <React.Fragment key={n}>
                <tr className="bg-gradient-to-r from-purple-500/20 to-blue-700/20">
                  <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold border-l-2 border-blue-400">{invoiceNo}</td>
                  <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold text-center">{i.length}</td>

                  {detailed && <>
                    <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold text-right">{invRate}</td>
                    <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold text-right">{invDiscount}</td>
                    <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold text-right">{invAmount}</td>
                  </>}

                  <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold text-right">{ipAmount}</td>
                  <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold text-right">{paidAmount}</td>
                  <td className="px-3 lg:px-6 py-2.5 text-sm font-semibold text-right border-r-2 border-blue-400">₹ {balance}</td>
                </tr>

                {i.map((item: any, itemIndex: number) => (
                  <tr key={itemIndex} className={`transition-colors ${itemIndex % 2 === 0 ? "bg-white" : "bg-slate-50"} ${itemIndex === i.length - 1 && n === invoiceList.length - 1 ? "border-b-2 border-blue-400" : "border-b border-gray-200"}`}>
                    <td className={`px-3 lg:px-6 py-3 text-sm text-gray-700 border-l-2 border-blue-400`}>{item.Description}</td>
                    <td className="px-3 lg:px-6 py-3 text-sm text-gray-500 text-center">-</td>

                    {detailed && <>
                      <td className="px-3 lg:px-6 py-3 text-sm text-gray-500 text-right">{item.Rate}</td>
                      <td className="px-3 lg:px-6 py-3 text-sm text-gray-500 text-right">{item.Discount}</td>
                      <td className="px-3 lg:px-6 py-3 text-sm text-gray-500 text-right">-</td>
                    </>}

                    <td className="px-3 lg:px-6 py-3 text-sm text-gray-800 text-right">{item.TaxableAmount}</td>
                    <td className="px-3 lg:px-6 py-3 text-sm text-gray-500 text-right">-</td>
                    <td className={`px-3 lg:px-6 py-3 text-sm text-gray-500 text-right border-r-2 border-blue-400`}>-</td>
                  </tr>
                ))}
              </React.Fragment>
            );
          })}
        </>
      )}
    </React.Fragment>
  );
}