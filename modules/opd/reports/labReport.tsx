'use client';
import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { MyModal, Loader } from "@/components/modals";
import { getFrom, handleNumberInputs, invalidDate, useTimer } from "@/components/utils";
import { baseUrl, HEXAGON_ID, srcUrl } from "@/constants";
import { Clock, Eye, ShieldCheck } from "lucide-react";
import { AppDispatch, RootState } from "@/store/store";
import { setAppLoading } from "@/store/slices/slices";

const Investigation = ({ id, compCode, type }: any) => {
    // http://localhost:3000/?CID=4K%2Bip4H91KicEh1TMAw9Rw==#/reports?type=INVESTIGATION&id=1622065

    // http://localhost:3000/#/reports?type=INVESTIGATION&id=2008830

    const styles = `
        p {
            font-size: 0.93em;
            margin-bottom: 0em;
            font-weight: 600;
        } 
        table {
            width: 100%;
        }
        thead {
            background: white;
        }
        .cell-borders td, .cell-borders th {
            border: 1px solid #cdcdcd;
        }
        .overview td, .overview th {
            padding: 0px 4px;
            font-weight: 400;
        }
        h4 {
            font-size: 1.35em;
            font-weight: 600;
        }
        h5, h6 {
            font-size: 1.05em;
            font-weight: 600;
            color: black;
        }
        .h6 {
            font-size: 0.95em;
        }
        .challan td {
            padding: 0 0 0 7px;
        }
        .challan h6 {
            font-weight: 600;
            font-size: 0.93em;
        }
        .items-table th {
            background: #29a9bf;
            font-weight: 600;
            border: 1px solid #127687;
            line-height: 2em;
            color: white;
        }
        .table-head p {
            line-height: 1.4em;
        }

        .app-container > *:not(.app-content) {				
            display: none;
        }
    `

    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
    const [isVerified, setVerified] = useState(isLoggedIn ? false : true);       // open close state of verification modal.
    const [openReport, setOpenReport] = useState({ state: false, billId: '', autoId: '' });

    // Copied from invoices/default ----------------------------------------------------------------------------------------------------------------------------

    const [data, setData] = useState<any>({loading: true, data: { SalesObj: {CompanyMaster: {}, SalesDetailsList: [], VoucherList: [], CpartyCode: ''} }, err: {status: false, msg: ''}});
    
    useEffect(() => {
        getData(id)
    }, [id])

    const getData = async (query: string | number | undefined) => {
        if (query) {
            const res = await getFrom(`${baseUrl}/api/Appointment/GetBill?BilId=${query}&CID=${compCode}&type=${type}`, {}, setData);
            if (res) {
            setTimeout(() => {
                setData(res);            
            }, 400)
            }
        }
    }

    const renderData = (data: any) => {
        if (data.loading) {
            return <Loader />;
        } else if (data.err.status) {
            return <h2 className="text-danger mark">An error occured, please try again later. Error code: <span className="text-dark d-inline">{data.err.msg}</span></h2>;
        } else if (!data.data.SalesObj) {
            return <h2 className="text-danger py-2">No Data Received !</h2>;
        } else {
            return prescriptionPage(data.data.SalesObj);
        }
    }

    const prescriptionPage = (i: any) => {
        
        if (!openReport.state) {
            return (
                <div className="p-6 bg-gray-200 min-h-screen">
                    <div className="max-w-2xl mx-auto bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
                        {/* Header Section */}
                        <div className="bg-cyan-50 border-b border-gray-300 p-4">
                        <div className="flex items-center gap-6">
                            <img className="hidden md:block rounded-2xl shadow-sm" style={{maxHeight: '6.5em'}} src={`${srcUrl}/Content/CompanyLogo/${i.CompanyMaster.LogoUrl}`} alt="logo" />
                            <div className="flex-1">
                            <h1 className="text-xl font-bold text-gray-800 !mb-1">{i.CompanyMaster.COMPNAME}</h1>
                            <p className="text-sm text-cyan-600 font-medium !mb-1">{i.CompanyMaster.CATCHLINE}</p>
                            <p className="text-xs text-gray-600 !mb-1">{i.CompanyMaster.ADDRESS}</p>
                            <p className="text-xs text-gray-600">PH: {i.CompanyMaster.CONTACT1} {i.CompanyMaster.CONTACT2 && ` / ` + i.CompanyMaster.CONTACT2}</p>
                            </div>
                        </div>
                        </div>
    
                        {/* Patient Information Section */}
                        <div className="border-b border-gray-300">
                        <table className="w-full">
                            <tbody>
                            <tr className="border-b border-gray-200">
                                <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
                                UHID / MRD / Reg. Nos.
                                </td>
                                <td className="px-4 py-2 text-sm text-gray-800">{i.CpartyCode}</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                                <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
                                Patient
                                </td>
                                <td className="px-4 py-2 text-sm text-gray-800">{i.PartyName}</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                                <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
                                Age
                                </td>
                                <td className="px-4 py-2 text-sm text-gray-800">{i.Age} Years, <span className="ml-8">Sex: {i.Gender}</span></td>
                            </tr>
                            <tr className="border-b border-gray-200">
                                <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
                                Ref. Doctor
                                </td>
                                <td className="px-4 py-2 text-sm text-gray-800">{i.ReferenceBy1}</td>
                            </tr>
                            <tr>
                                <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">Invoice#</td>
                                <td className="px-4 py-2 text-sm text-gray-800">{i.VchNo}&nbsp; 
                                    {i.VchDate === invalidDate || <span className="ml-8">Date: {new Date(i.VchDate).toLocaleDateString('en-TT')}</span>}
                                </td>
                            </tr>
                            </tbody>
                        </table>
                        </div>
    
                        {/* Test Results Section */}
                        <div>
                            {i.IsProvisionalInv === "1" ? 
                                <p className="!p-10 mb-0 bg-rose-50 text-rose-600 text-center !text-lg uppercase">This is a provisional bill and shall not be treated as the final invoice.</p>    
                                :
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-cyan-500 text-white">
                                            <th className="px-4 py-3 text-left text-sm font-medium">Test Name</th>
                                            <th className="px-4 py-3 text-center text-sm font-medium">Report Date</th>
                                            <th className="px-4 py-3 text-center text-sm font-medium">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {i.SalesDetailsList.map((x: any) => {
                                            if (i.Department === "IPD- In Patient Services" && x.ReportGenerated !== 'Y') return;
                                            else return (
                                            <tr className="border-b border-gray-200">
                                                <td className="px-4 py-3 text-sm text-gray-800">{x.Description}</td>
                                                <td className="px-4 py-3 text-sm text-gray-800 text-center border-x border-gray-200">{x.ReportDate === invalidDate || new Date(x.ReportDate).toLocaleDateString('en-TT')}</td>
                                                <td className="pl-4 md:pl-8 pr-4 py-3 text-center">
                                                    {x.ReportGenerated === 'Y' ? 
                                                        <span className="flex items-center gap-2 md:gap-3 text-primary-600 text-sm cursor-pointer" onClick={() => setOpenReport({ state: true, billId: x.BillId, autoId: x.LabRecId })}><Eye /> View</span> : 
                                                        <span className="flex items-center gap-2 md:gap-3 text-slate-600 text-sm"><Clock className="h-5 w-5" /> Pending</span>
                                                    }
                                                </td>
                                            </tr>
                                        )})}
                                    </tbody>
                                </table>
                            }
                        </div>
                    </div>
                </div>
            )
        }
    }

    // Copied from invoices/default ends ----------------------------------------------------------------------------------------------------------------------------

    return (
        <>
            <style>{styles}</style>
            {!isVerified && renderData(data)}
            {/* {isVerified && <MyModal name='local-modal' handleClose={setVerified} isStatic={true} child={<Verification compCode={compCode} handleClose={setVerified} UHID={data.data.SalesObj?.CpartyCode} />} width="31em" closeIcon={false}/>} */}
            <MyModal name='local-modal' isStatic={true} handleClose={setVerified} isActive={isVerified} classes='py-10' containerClass={'w-full max-w-[55rem]'} child={<Verification compCode={compCode} handleClose={setVerified} UHID={data.data.SalesObj?.CpartyCode} />} />
            {openReport.state && <ReportPad compInfo={data.data.SalesObj.CompanyMaster} compCode={compCode} handleClose={setOpenReport} billId={openReport.billId} autoId={openReport.autoId} />}
        </>
    )
}
  
export default Investigation;


const Verification = ({ compCode, handleClose, UHID }: any) => {

    const [data, setData] = useState({ phone: '', inputOtp: '', password: '' });
    const [otp, setOtp] = useState({ recievedOtp: '', fieldOpen: false, sent: false, verified: false });
    const [seconds, minutes, setTimer] = useTimer(30, otp.fieldOpen);
    const dispatch = useDispatch<AppDispatch>();

    const handleInputs = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData(pre => ({ ...pre, [name]: value }));
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!otp.sent) {
            if (data.phone.length < 10) return alert('please enter a valid phone number.');
            const receivedOtp = await makeOtpRequest(data);
            setOtp(pre => ({...pre, fieldOpen: true, sent: true, recievedOtp: receivedOtp}));
        } else if (otp.sent) {
            // if (compCode !== XYZ_ID) {
                if (String(otp.recievedOtp) !== String(data.inputOtp)) return alert('Wrong OTP.');
            // }    
            console.log('otp matched');
            setOtp({...otp, fieldOpen: false, verified: true});
            handleClose(false);
        }
    }

    const makeOtpRequest = async (params: any) => {
        dispatch(setAppLoading(true));
        const res = await axios.get(`${baseUrl}/api/UserReg/Get?Id=0&name=Subscriber&mob=${params.phone}&compId=${compCode}`);
        dispatch(setAppLoading(false));
        if (res.status === 200) {
          return res.data;
        }
        alert('An Error Occured, Try again later.');
        // return 1;
    }

    const resendOTP = async () => {
        if (data.phone.length < 10) return alert('please enter a valid phone number.');
        const receivedOtp = await makeOtpRequest(data);
        setOtp(pre => ({...pre, recievedOtp: receivedOtp}));
        setTimer(30);
    }

    // const handlePassword = (e) => {
    //     e.preventDefault();
    //     makeLoginRequest()
    // }

    // const makeLoginRequest = async () => {
    //     // loaderAction(true);
    //     const res = await axios.get(`${baseUrl}/api/UserAuth/Get?UN=${data.phone}&UP=${encodeURIComponent(data.password)}&CID=${compCode}`);
    //     // loaderAction(false);

    //     if (res.data.Remarks === 'INVALID') {
    //         alert('Username or password in incorrect.')
    //     } else if (res.data.Remarks === 'NOTINCOMPANY') {
    //         alert('Not registered in this company.')
    //     } else if (res.data.Remarks === 'INACTIVE') {
    //         alert('Not Active.')
    //     } else if (!res.data.UserId) {
    //         return alert("Something Went wrong, We can't log you in.");
    //     } else {
    //         handleClose(false);
    //     }
    // }  
    
    const [uhid, setUhid] = useState('');

    const checkUHID = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        if (UHID == uhid) {
            setOtp({...otp, fieldOpen: false, verified: true});
            handleClose(false);
        } else {
            alert('Wrong UHID / MRD Number.')
        }
    }

    return (
      <div className="flex min-h-full flex-col justify-center px-6 pt-6 pb-12 lg:px-8 bg-white rounded-2xl mx-4">
        <ShieldCheck className="text-lg h-20 w-20 mb-5 mx-auto p-3 bg-fuchsia-100 rounded-2xl shadow-sm text-fuchsia-600" />
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="phone" className="block text-sm/6 font-medium text-gray-900">Enter Phone Number</label>
                    <div className="mt-2">
                    <input type="text" name="phone" value={data.phone} onChange={(e) => handleNumberInputs(e, setData)} required className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" tabIndex={1} maxLength={10} />
                    </div>
                </div>
                {otp.fieldOpen && <div className="mt-5">
                    <label htmlFor="inputOtp" className="block text-sm/6 font-medium text-gray-900">Enter Your OTP</label>
                    <div className="mt-2">
                    <input type="text" name="inputOtp" value={data.inputOtp} onChange={handleInputs} required className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" tabIndex={1} />
                    </div>
                </div>}
                <div className="mt-5 gap-8 flex ">
                    {otp.fieldOpen && <button type="button" onClick={resendOTP} className={`${seconds ? 'opacity-50 pointer-events-none' : ''} flex w-full justify-center rounded-md bg-slate-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600`}>RESEND OTP</button>}
                    <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">{otp.fieldOpen ? 'SUBMIT OTP' : 'GENERATE OTP'}</button>
                </div>
                {(otp.fieldOpen && seconds) ? <p className="!text-sm font-semibold text-indigo-600 hover:text-indigo-500 mt-4">Resend OTP in {seconds} Seconds</p> : ''}
                </form>

                {otp.sent && <form onSubmit={handleSubmit} className="mt-10 pt-6 border-t border-gray-200">
                <div>
                    <label htmlFor="uhid" className="block text-sm/6 font-medium text-rose-600">Unable to Recieve OTP ? Enter UHID/MRD Number.</label>
                    <div className="mt-2">
                        <input type="text" name="uhid" placeholder="UHID / MRD Number" value={uhid} onChange={(e) => setUhid(e.target.value)} className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" tabIndex={1} maxLength={10}/>
                    </div>
                </div>
                <button onClick={checkUHID} type="button" className="mt-5 flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">SUBMIT</button>
            </form>}
        </div>
      </div>
    );
}

const ReportPad = ({ handleClose, billId, autoId, compCode, compInfo }: any) => {

    const [data, setData] = useState<any>({loading: true, data: { Journal: { Sales: {} } }, err: {status: false, msg: ''}});
    // const history = useHistory();
    
    useEffect(() => {
        getData(billId)
    }, [billId])

    const getData = async (query: string | number | undefined) => {
        if (query) {
            const res = await getFrom(`${baseUrl}/api/TestReportGen/Get?CID=${compCode}&BillId=${billId}&TestId=${autoId}`, {}, setData);
            if (res) {
                setTimeout(() => {
                    setData(res);            
                }, 400)
            }
        }
    }

    const renderData = (data: any) => {
        if (data.loading) {
            return <Loader />;
        } else if (data.err.status) {
            return <h2 className="text-danger mark">An error occured, please try again later. Error code: <span className="text-dark d-inline">{data.err.msg}</span></h2>;
        } else if (!data.data.Journal.Sales.BillId) {
            return <h2 className="text-danger py-2">No Data Received !</h2>;
        } else {
            return prescriptionPage(data.data.Journal.Sales);
        }
    }

    let hasBG = compCode === HEXAGON_ID;

    const prescriptionPage = (i: any) => {

        let itemOne = i?.SalesDetails[0];
        let sigRight = i.TravellerList.find((x: any) => x.Sigposition === 'Right') || '';
        let sigLeft = i.TravellerList.find((x: any) => x.Sigposition === 'Left') || '';
        let sigCenterRight = i.TravellerList.find((x: any) => x.Sigposition === 'CenterRight') || '';
        let sigCenterLeft = i.TravellerList.find((x: any) => x.Sigposition === 'CenterLeft') || '';
        
        return (
            <div className="">
                <style>{hasBG && `
                    body, p {
                        color: black;
                    }
                    thead {
                        background: transparent;
                    }
                    p {
                        line-height: 1.5;
                        font-size: 1em;
                        font-weight: normal;
                    }
                    @page {
                        margin: 0;
                    }
                `}</style>
                <div className="mTable card A4page p-3" style={{background: hasBG ? 'transparent' : 'white' }}>
                    <table className="table-1" id="invoice" style={{color:"black"}}>
                        <thead>
                            <tr style={{backgroundColor:"#fff"}}>
                                <td>
                                    {(() => {
                                        if (compCode === HEXAGON_ID) {
                                            return (
                                                <>
                                                    <img src={`${srcUrl}/Content/images/Header861.png`} className="w-full" alt="header"></img>
                                                    <img src={`${srcUrl}/Content/images/WaterMark861.png`} style={{ width: '80%', height: 'auto', position: 'fixed', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: '-1', opacity: '0.5' }} className="img-fluid" alt="header"></img>
                                                </>
                                            )
                                        } else {
                                            return (
                                                <div style={{ textAlign: 'center', borderBottom: '1px solid' }}>
                                                    <div style={{ paddingRight: '3px', position: 'relative',backgroundColor:"#fff" }}>
                                                        <div style={{
                                                            position: 'absolute',
                                                            left: 0,
                                                            bottom: 0,
                                                            top: 0,
                                                            display: 'flex',
                                                            alignItems: 'center',

                                                        }}>
                                                            <img style={{ maxWidth: '100%', padding: '0px 11px', height: '100%' }} src={`${srcUrl}/Content/CompanyLogo/${compInfo.LogoUrl}`} alt="logo" />
                                                        </div>
                                                        <h2 style={{ fontSize: '20px',fontWeight:"bold" }}>{compInfo.COMPNAME}</h2>
                                                        <h3 style={{ fontSize: '20px',fontWeight:"400" }}>{compInfo.CATCHLINE}</h3>
                                                        <p style={{ fontSize: '16px' }}>{compInfo.ADDRESS}</p>
                                                        <h4>Phone: <span>{compInfo.CONTACT1} {compInfo.CONTACT2 && ` / ` + compInfo.CONTACT2}</span></h4>
                                                        <h4>Email: <span>{compInfo.MAILID}</span></h4>
                                                    </div>
                                                </div>
                                            )
                                        }
                                    })()}
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={4} className="p-2" style={{borderBottom: '1px solid #000'}}>
                                    {/* <table style={{ width: '100%' }}>
                                        <tbody>
                                            <tr>
                                                <th style={{ textAlign: 'right', lineHeight: 0 }}>
                                                    <img src="" alt="" style={{ height: 'auto', width: '100px', marginTop: '-90px', transform: 'translateY(100px)' }} />
                                                </th>
                                            </tr>
                                        </tbody>
                                    </table> */}
                                    <table style={{ width: '85%', fontSize: '15px' ,lineHeight:"1.15" }} cellSpacing="1" cellPadding="0" className="table-2">
                                        <tbody>
                                            <tr>
                                                <td style={{ width: '60%' }}>
                                                    <table style={{ width: '100%' }}>
                                                        <tbody>
                                                            <tr>
                                                                <td style={{ width: '30%' }}><b>VID</b></td>
                                                                <td style={{ width: '70%' }}>: {itemOne.VisitNo}</td>
                                                            </tr>
                                                            <tr>
                                                                <td><b>MRD</b></td>
                                                                <td>: {i.MpartyCode}</td>
                                                            </tr>
                                                            <tr>
                                                                <td><b>Patient Name</b></td>
                                                                <td>: {i.PartyName}</td>
                                                            </tr>
                                                            <tr>
                                                                <td><b>Age / Sex</b></td>
                                                                <td>
                                                                    : {i.Age} Yrs. &nbsp;&nbsp; {i.Gender}
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td><b>Referred By</b></td>
                                                                <td><span>: {i.ReferenceBy}</span></td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td style={{ width: '40%', verticalAlign: 'top' }}>
                                                    <table style={{ width: '100%' }}>
                                                        <tbody>
                                                            <tr>
                                                                <td><b>Bill Date</b></td>
                                                                <td className="whitespace-nowrap">: {new Date(i.Billtime).toLocaleDateString('en-TT')}&nbsp; {new Date(i.Billtime).toTimeString().substring(0, 5)}</td>
                                                            </tr>
                                                            {compCode === HEXAGON_ID ? <tr><td></td></tr> : <>
                                                                <tr>
                                                                    <td><b>Collection Date</b></td>
                                                                    <td>: {itemOne.SampleDate === invalidDate || new Date(itemOne.SampleDate).toLocaleDateString('en-TT')}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="whitespace-nowrap"><b>Lab Received Date</b></td>
                                                                    <td>: {itemOne.LabReceivedDate === invalidDate || new Date(itemOne.LabReceivedDate).toLocaleDateString('en-TT')}</td>
                                                                </tr>
                                                            </>}
                                                            <tr>
                                                                <td><b>Report Date</b></td>
                                                                <td className="whitespace-nowrap">: {new Date(itemOne.ReportDate).toLocaleDateString('en-TT')}&nbsp; {new Date(itemOne.ReportDate).toTimeString().substring(0, 5)}</td>
                                                            </tr>
                                                            <tr>
                                                                <td><b>Sample Source</b></td>
                                                                <td>
                                                                    : {itemOne.SampleSource || 'LAB'}
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div>
                                        <table className="report-content" style={{ width: '100%'}}>
                                            <tbody> 
                                                {i.SalesDetails[0]?.ItemQCList?.length === 0 ? 
                                                    <>
                                                        <tr>
                                                            <td className="pt-3" dangerouslySetInnerHTML={{ __html: i.SalesDetails[0]?.QC_NB }}></td>
                                                        </tr>
                                                        <tr>
                                                            <td dangerouslySetInnerHTML={{ __html: i.SalesDetails[0]?.QC_Remarks }}></td>
                                                        </tr>
                                                        <tr>
                                                            <td dangerouslySetInnerHTML={{ __html: i.SalesDetails[0]?.NB }}></td>
                                                        </tr>
                                                    </> 
                                                    :
                                                    <>
                                                        {i.SalesDetails.map((sale: any) => (
                                                            <tr key={sale.AutoId}>
                                                                <td colSpan={4}>
                                                                    <div style={{ width: '100%' }}>
                                                                        <div style={{ width: '100%', textAlign: 'center', fontWeight: 'bold' }}>
                                                                            <table align="center" style={{ width: '100%' }}>
                                                                                <tbody>
                                                                                    <tr>
                                                                                        <td align="center"><u>DEPARTMENT OF {sale.ItemGroup1}</u></td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td align="center" style={{ fontFamily: 'Times New Roman' }}>
                                                                                            <u>{sale.ItemGroup}</u>
                                                                                        </td>
                                                                                    </tr>
                                                                                    <tr>
                                                                                        <td align="center" style={{border: '1px solid #060505'}}>
                                                                                            <table style={{ width: '70%' }} align="center" cellPadding="0" cellSpacing="0">
                                                                                                <tbody>
                                                                                                    <tr>
                                                                                                        <td
                                                                                                            style={{ fontSize: '14px', fontFamily: 'Times New Roman', textAlign: 'center' }} >
                                                                                                            <b>{sale.Description}</b>
                                                                                                        </td>
                                                                                                    </tr>
                                                                                                </tbody>
                                                                                            </table>
                                                                                        </td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            </table>
                                                                        </div>
                                                                        <table id="ResultTable1" className="ResultTbl mb-3 w-full" style={{ fontSize: '15px' }} cellPadding="0" cellSpacing="0">
                                                                            <tbody>
                                                                                <tr style={{ verticalAlign: 'top', height: '32px' }}>
                                                                                    <th style={{ width: '34%' }}><u>Test Name</u></th>
                                                                                    <th className="Result1" style={{ width: '15%' }}><u>Result</u></th>
                                                                                    <th className="TestUnit1 text-center" style={{ width: '15%' }}><u>UNIT</u></th>
                                                                                    <th className="Normalrange1 text-center" style={{ width: '36%' }}><u>Reference Range</u></th>
                                                                                </tr>
                                                                                {sale.ItemQCList.map((test: any) => {

                                                                                    let lRange, uRange, fontWt;

                                                                                    if (!i.Gender) return null;

                                                                                    if (i.Age > 10) {
                                                                                        if (i.Gender.toUpperCase() === 'MALE') {
                                                                                            lRange = test.Male_LwrPange;
                                                                                            uRange = test.Male_UprRange;
                                                                                        } else if (i.Gender.toUpperCase() === 'FEMALE') {
                                                                                            lRange = test.Female_LwrRange;
                                                                                            uRange = test.Female_UprRange;
                                                                                        }
                                                                                    } else {
                                                                                        lRange = test.Child_LwrRange;
                                                                                        uRange = test.Child_UprRange;
                                                                                    }

                                                                                    if (isNaN(test.Result)) {
                                                                                        fontWt = 'normal';
                                                                                    } else {
                                                                                        let result = test.Result || 0;
                                                                                        if (result >= lRange && result <= uRange) {
                                                                                            fontWt = 'normal';
                                                                                        } else if (lRange === 0 && uRange === 0) {
                                                                                            fontWt = 'normal';
                                                                                        } else if (!(test.TestStandard.trim())) {
                                                                                            fontWt = 'normal';
                                                                                        } else {
                                                                                            fontWt = 900;
                                                                                        }
                                                                                    }

                                                                                    return (
                                                                                        (test.Result.trim() || test.Comments.trim()) ? <tr key={test.AutoId} style={{ verticalAlign: 'top' }}>
                                                                                            <td className={`${test.QCRoot ? 'text-semibold underline' : 'ps-3'}`} style={{ verticalAlign: 'top' }}>
                                                                                                {test.TestDesc}
                                                                                                {(test.Result.trim() && test.Method.trim()) ? <span className="text-[0.85rem] block"> Method: {test.Method}</span> : ''}
                                                                                            </td>
                                                                                                <td style={{ verticalAlign: 'top', fontWeight: fontWt }}>
                                                                                                    {test.Result}
                                                                                                    {test.Comments.trim() && <span className="block">{test.Comments}</span>}
                                                                                                </td>
                                                                                                <td style={{ verticalAlign: 'top' }} className="TestUnit1 text-center">{test.UnitDesc}</td>
                                                                                                <td style={{ verticalAlign: 'top' }} className="Normalrange1 text-center" dangerouslySetInnerHTML={{ __html: test.TestStandard }}></td>
                                                                                        </tr> : ''
                                                                                    )
                                                                                })}
                                                                            </tbody>
                                                                        </table>
                                                                        <table className="ResultTbl" style={{ width: '100%', fontSize: '13px', padding: '15px 20px' }} align="left">
                                                                            <tbody>
                                                                                {sale.InstrmntUsed?.trim() && <tr>
                                                                                    <th className="whitespace-nowrap" style={{ width: '15%' }}>Instrument Used : </th>
                                                                                    <td style={{ width: '85%' }}>{sale.InstrmntUsed}</td>
                                                                                </tr> }  
                                                                                {sale.Method?.trim() && <tr>
                                                                                    <th className="whitespace-nowrap">Method : </th>
                                                                                    <td className="ps-2">{sale.Method}</td>
                                                                                </tr>}
                                                                                {sale.QC_Remarks?.trim() && <tr>
                                                                                    <th className="whitespace-nowrap" style={{ verticalAlign: 'top' }}>Special Remarks : </th>
                                                                                    <td className="ps-2" dangerouslySetInnerHTML={{ __html: sale.QC_Remarks }}></td>
                                                                                </tr>}
                                                                                {sale.NB?.trim() && <tr>
                                                                                    <th className="whitespace-nowrap" style={{ verticalAlign: 'top' }}>NB : </th>
                                                                                    <td className="ps-2" dangerouslySetInnerHTML={{ __html: sale.NB }}></td>
                                                                                </tr>}
                                                                                {sale.Remarks?.trim() && <tr>
                                                                                    <th className="whitespace-nowrap" style={{ verticalAlign: 'top' }}>Remarks : </th>
                                                                                    <td className="ps-2" dangerouslySetInnerHTML={{ __html: sale.Remarks }}></td>
                                                                                </tr>}
                                                                            </tbody>
                                                                        </table>
                                                                        <table className="w-full">
                                                                            <tbody>
                                                                                <tr>
                                                                                    <td className="pt-3" align="center" style={{ verticalAlign: 'middle' }}>***** End Of Report ***** </td>
                                                                                </tr>
                                                                            </tbody>
                                                                        </table>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                }
                                            </tbody>
                                            <tfoot>
                                                <tr>
                                                    <td style={{height: 180}}>&nbsp;</td>
                                                </tr>
                                            </tfoot>
                                            <tfoot className="w-full table fixed bottom-0 left-0 right-0">
                                                <tr>
                                                    <td colSpan={4}>
                                                        <div style={{ width: '100%' }} className="div-1">
                                                            <table align="center" style={{ width: '100%', textAlign: 'center', fontFamily: 'verdana, arial', fontSize: '13px', borderCollapse: 'collapse', paddingLeft: '88px', paddingRight: '25px' }} >
                                                                <tbody>
                                                                    <tr>
                                                                        <td style={{ width: '25%', verticalAlign: 'bottom' }} id="S1">
                                                                            {sigLeft && <img src={`${srcUrl}/Content/images/${sigLeft.PartyCode}.png`} style={{ width: '80px', height: '40px' }} alt="Doctor Signature" />}
                                                                        </td>
                                                                        <td style={{ width: '25%', verticalAlign: 'bottom' }}>
                                                                            {sigCenterLeft && <img src={`${srcUrl}/Content/images/${sigCenterLeft.PartyCode}.png`} style={{ width: '80px', height: '40px' }} alt="Doctor Signature" />}
                                                                        </td>
                                                                        <td style={{ width: '25%', verticalAlign: 'bottom' }}>
                                                                            {sigCenterRight && <img src={`${srcUrl}/Content/images/${sigCenterRight.PartyCode}.png`} style={{ width: '80px', height: '40px' }} alt="Doctor Signature" />}
                                                                        </td>
                                                                        <td style={{ width: '25%', verticalAlign: 'bottom' }} id="S2" align="left">
                                                                            {sigRight && <img src={`${srcUrl}/Content/images/${sigRight.PartyCode}.png`} style={{ width: '80px', height: '40px' }} alt="Doctor Signature" />}
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        <td style={{ width: '25%', paddingLeft: '1%' }}>{sigLeft.Name}</td>
                                                                        <td style={{ width: '25%' }}>{sigCenterLeft.Name}</td>
                                                                        <td style={{ width: '25%' }}>{sigCenterRight.Name}</td>
                                                                        <td style={{ width: '25%' }} className="font-semibold" align="left">{sigRight.Name}</td>
                                                                    </tr>
                                                                    <tr style={{fontSize: '0.9em'}}>
                                                                        <td style={{ width: '25%', paddingLeft: '1%' }}>
                                                                            {sigLeft.Qualification}
                                                                            <br /><span>{sigLeft && 'Reg. No:- ' + sigLeft.LicenceNo}</span>
                                                                            <br /><span>{sigLeft.SpecialistDesc}</span>
                                                                            <br /><span>{sigLeft.AttachedWith}</span>
                                                                        </td>
                                                                        <td style={{ width: '25%' }}>
                                                                             {sigCenterLeft.Qualification}
                                                                            <br /><span>{sigCenterLeft && 'Reg. No:- ' + sigCenterLeft.LicenceNo}</span>
                                                                            <br /><span>{sigCenterLeft.SpecialistDesc}</span>
                                                                            <br /><span>{sigCenterLeft.AttachedWith}</span>
                                                                        </td>
                                                                        <td style={{ width: '25%' }}>
                                                                             {sigCenterRight.Qualification}
                                                                            <br /><span>{sigCenterRight && 'Reg. No:- ' + sigCenterRight.LicenceNo}</span>
                                                                            <br /><span>{sigCenterRight.SpecialistDesc}</span>
                                                                            <br /><span>{sigCenterRight.AttachedWith}</span>
                                                                        </td>
                                                                        <td style={{ width: '25%' }} align="left">
                                                                            {sigRight.Qualification}
                                                                            <br /><span>{sigRight && 'Reg. No:- ' + sigRight.LicenceNo}</span>
                                                                            <br /><span>{sigRight.SpecialistDesc}</span>
                                                                            <br /><span>{sigRight.AttachedWith}</span>
                                                                        </td>
                                                                    </tr>
                                                                    <tr>
                                                                        {/* <td width="25%" className="text-decoration-underline" style={{ fontSize: '11px' }} >
                                                                            Print By:
                                                                        </td> */}
                                                                        <td colSpan={4} style={{ fontSize: 'smaller'}}>
                                                                            Comments: Please correlate with clinical condition
                                                                        </td>
                                                                        {/* <td width="25%" className="text-decoration-underline" style={{ fontSize: '11px' }} >
                                                                            Checked By:
                                                                        </td> */}
                                                                    </tr>
                                                                    <tr>
                                                                        <td colSpan={4}>
                                                                            {(() => {
                                                                                if (compCode === HEXAGON_ID) {
                                                                                    return (
                                                                                        <img src={`${srcUrl}/Content/images/Footer861.png`} className="w-full" alt="foot-bg"/>
                                                                                    )
                                                                                } else {
                                                                                    return;
                                                                                }
                                                                            })()}
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tfoot>
                                        </table>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }

    return (
        <div>
            <style>
                {`        
                    .table-1 {
                        width: 100%;
                        padding: 0rem 1rem 0rem 1rem;
                    }

                    .name {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                    }

                    .name img {
                        height: 5rem;
                    }

                    .name div {
                        display: flex;
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 0.2em;
                        font-size: 1rem;
                        font-size: 1.3rem;
                    }

                    .mTable h3 {
                        font-size: 1.3rem;
                    /* font-weight: 600; */
                    /* color: #585353f2; */
                    }

                    .mTable hr {
                        margin-top: 0.5rem;
                    }

                    .contact {
                        display: flex;
                        justify-content: center;
                        align-items: end;
                        flex-direction: column;
                        gap: 0.4rem;
                        padding-bottom: 0.2rem;
                    }

                    .contact img {
                        height: 5rem;
                    }

                    .mTable h4 {
                        font-weight: bold;
                        font-size: 16px;
                    }

                    .mTable span {
                        font-weight: 400;
                    }

                    .table-2 {
                        width: 100%;
                        text-align: start;
                        line-height: 1.3rem;
                    }

                    .barcode {
                        position: absolute;
                        transform: translate(-4rem, 0.7rem);
                    }

                    .barcode img {
                        height: 6rem;
                    }

                    .td-1 {
                        font-weight: bold;
                    }

                    .table-3 {
                        width: 100%;
                        text-align: left;
                        border: 1px solid;
                    }

                    .mTable h5 {
                        font-size: 1.1rem;
                        font-weight: bold;
                    }

                    .div-1 {
                        display: flex;
                        justify-content: space-around;
                        align-items: end;
                    }

                    .div-1-1 {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                    }

                    .div-2 {
                        text-align: center;
                        color: black;

                    }

                    .mTable .bx {
                        color: black;
                        font-size: 1.5rem;
                    }

                    .content-header td {
                        width: 25%;
                    }
                        
                `}
            </style>
            <div className="flex justify-center">
                <div className="flex justify-center w-full">
                    <div className="flex justify-between gap-4 items-center max-w-[250mm] flex-1 print-btn-box">
                        <button onClick={() => handleClose({ state: false, billId: '', autoId: '' })} className="px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-white bg-rose-600 rounded-lg shadow-sm">CLOSE</button>
                        <button onClick={() => window.print()} className="px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-white bg-primary-600 rounded-lg shadow-sm">SAVE</button>
                    </div>
                </div>
            </div>
            {renderData(data)}
        </div>
    )
}


// const LabReport = () => {
//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-gray-50">
//       <div className="bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
//         {/* Header Section */}
//         <div className="bg-cyan-50 border-b border-gray-300 p-4">
//           <div className="flex items-center gap-4">
//             <div className="flex-shrink-0">
//               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border-2 border-red-500">
//                 <div className="text-red-500 font-bold text-xl">+</div>
//               </div>
//             </div>
//             <div className="flex-1">
//               <h1 className="text-xl font-bold text-gray-800 mb-1">XYZ Multispeciality Hospital</h1>
//               <p className="text-sm text-cyan-600 font-medium mb-1">Your Health, Our Mission</p>
//               <p className="text-xs text-gray-600">HAZRA ROAD</p>
//               <p className="text-xs text-gray-600">PH: 9123884846 / 8584057149</p>
//             </div>
//           </div>
//         </div>

//         {/* Patient Information Section */}
//         <div className="border-b border-gray-300">
//           <table className="w-full">
//             <tbody>
//               <tr className="border-b border-gray-200">
//                 <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
//                   UHID / MRD / Reg. Nos.
//                 </td>
//                 <td className="px-4 py-2 text-sm text-gray-800">101097</td>
//               </tr>
//               <tr className="border-b border-gray-200">
//                 <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
//                   Patient
//                 </td>
//                 <td className="px-4 py-2 text-sm text-gray-800">Mr. KARAN SEN</td>
//               </tr>
//               <tr className="border-b border-gray-200">
//                 <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
//                   Age
//                 </td>
//                 <td className="px-4 py-2 text-sm text-gray-800">52 Years, <span className="ml-8">Sex: Male</span></td>
//               </tr>
//               <tr className="border-b border-gray-200">
//                 <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
//                   Ref. Doctor
//                 </td>
//                 <td className="px-4 py-2 text-sm text-gray-800">TANMAY SINGH</td>
//               </tr>
//               <tr>
//                 <td className="bg-gray-100 px-4 py-2 font-medium text-sm text-gray-700 border-r border-gray-200">
//                   Invoice#
//                 </td>
//                 <td className="px-4 py-2 text-sm text-gray-800">SB000000642 <span className="ml-8">Date: 01/08/2025</span></td>
//               </tr>
//             </tbody>
//           </table>
//         </div>

//         {/* Test Results Section */}
//         <div>
//           <table className="w-full">
//             <thead>
//               <tr className="bg-cyan-500 text-white">
//                 <th className="px-4 py-3 text-left text-sm font-medium">Test Name</th>
//                 <th className="px-4 py-3 text-center text-sm font-medium">Report Date</th>
//                 <th className="px-4 py-3 text-center text-sm font-medium">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr className="border-b border-gray-200">
//                 <td className="px-4 py-3 text-sm text-gray-800">T3 T4 TSH test</td>
//                 <td className="px-4 py-3 text-sm text-gray-800 text-center">01/01/1</td>
//                 <td className="px-4 py-3 text-center">
//                   <span className="inline-flex items-center gap-1 text-primary-600 text-sm">
//                     Done
//                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
//                       <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
//                     </svg>
//                   </span>
//                 </td>
//               </tr>
//               <tr className="border-b border-gray-200">
//                 <td className="px-4 py-3 text-sm text-gray-800">LIPID PROFILE</td>
//                 <td className="px-4 py-3 text-sm text-gray-800 text-center">01/08/2025</td>
//                 <td className="px-4 py-3 text-center">
//                   <span className="inline-flex items-center gap-1 text-primary-600 text-sm">
//                     Done
//                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
//                       <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
//                     </svg>
//                   </span>
//                 </td>
//               </tr>
//               <tr>
//                 <td className="px-4 py-3 text-sm text-gray-800">LIVER FUNCTION TEST</td>
//                 <td className="px-4 py-3 text-sm text-gray-800 text-center">01/01/1</td>
//                 <td className="px-4 py-3 text-center">
//                   <span className="inline-flex items-center gap-1 text-primary-600 text-sm">
//                     Done
//                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
//                       <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
//                     </svg>
//                   </span>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LabReport;