// @ts-nocheck
'use client';
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "@/lib/router";
import axios from "axios";
import SEnDc from "@/components/utils/encrypt";
import { setAppLoading, setModal } from "@/store/slices/slices";
import { baseUrl } from "@/constants";
import { User, Mail, MapPin, Phone, ShoppingBag, Hash, ChevronDown, CreditCard, Wallet, Smartphone, Building2, Lock, CheckCircle2, ArrowRight, Shield, Package, Sparkles } from "lucide-react";
import { RootState } from "@/store/store";
import { loadRazorpayScript, num, useDept, wait } from "@/components/utils";


const PaymentEntry = ({ paymentData }: any) => {

    const { orderId, onSuccess, onClose, deptCategory, deptId  } = paymentData;
    const params = { orderId: orderId, billType: SEnDc.Encode("ENQ") };  // urja
    // const params = { orderId: 3719530, billType: SEnDc.Encode("ENQ") };   // xyz
    console.log(orderId, deptCategory);

    const [paymentGateways, setPpaymentGateways] = useState({AccPartyMasterList: [], DirectSales: {}, PGList: []});
    const compCode = useSelector((state: RootState) => state.compCode);
    const company = useSelector((state: RootState) => state.company.info);
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.user);
    const navigate = useNavigate();
    const [success, setSuccess] = useState(false);
    const [selectedPGateway, setSelectedPGateway] = useState({ CodeId: '', CodeValue: '', Description: '', KeyId: '', KeySecret: '' });
    // const [consent, setConsent] = useState(false);               

    useEffect(() => {
        if (!user.PartyCode || !params.orderId || !params.billType) return;
        const getPaymentGateways = async () => {
            try {
                dispatch(setAppLoading(true));                      
                let res = await axios.get(`${baseUrl}/api/PGPayment/Get?ProvBillId=${params.orderId}&PartyCode=${user.PartyCode}&CID=${compCode}&LOCID=${company.LocationId}&FID=&BillType=${params.billType}`);
                if (res.status === 200) {
                    if (!res.data) return;
                    setPpaymentGateways(res.data);
                    if (res.data.PGList?.length) setSelectedPGateway(res.data.PGList[0]);
                } else {
                    alert('Error while loading payment methods. please try again later.')
                }               
                dispatch(setAppLoading(false));
            } catch (error) {
                dispatch(setAppLoading(false));
                alert('Error while loading payment methods. please try again later.')
                console.error(error)
            }
        }
        getPaymentGateways();
    }, [compCode, dispatch, user, params.orderId, params.billType])            // using params object as dependency causes infinite loop. look for use-deep-compare-effect on npm.

    const handleSelect = (item: any) => {
        // if (id === 'select') return setSelectedPGateway({ CodeId: '', CodeValue: '', Description: '', KeyId: '', KeySecret: '' });          // reset
        // let selected = paymentGateways.PGList.find(i => i.CodeValue === id);
        setSelectedPGateway({ CodeId: item.CodeId, CodeValue: item.CodeValue, Description: item.Description, KeyId: item.KeyId, KeySecret: item.KeySecret });
    }

    const initPayment = async () => { 

        const isLoaded = await loadRazorpayScript();
        if (!isLoaded) return alert("Failed to load payment gateway. Please try again.");
        // if (!consent) return alert('Please agree with the declaration.');    
        if (!selectedPGateway.KeyId) return alert('Please choose a Payment Gateway to continue..');
        if (!paymentGateways.DirectSales.BillId) return alert('Error, No Bill ID received.');
        if (!user.PartyCode || !user.UserId) return alert('Invalid User.');
        if (!compCode) return alert('Invalid Company ID.');
        if (!deptCategory) return alert('An error occured. Invalid Department category.');
        const paymentData = {
            EncCompanyId: compCode,
            LocationId: company.LocationId,
            FinYear: paymentGateways.FinYear,
            PartyCode: user.PartyCode,
            UserId: user.UserId,
            DeptId: deptId,     // user.DeptId,
            ProvBillId: paymentGateways.DirectSales.BillId,
            Category: deptCategory,
            AdmissionId: 0,
            ScheduleOrService: params.billType,
            PGPayments: { 
                BankCode: selectedPGateway.CodeId,
                PGateWayMID: selectedPGateway.CodeValue,
                PGateWayKeyId: selectedPGateway.KeyId,
                PGateWayKeySecret: selectedPGateway.KeySecret,
                PaymentMode: 'PG'
            }
        }

        const status = await getPaymentOptions(paymentData);
        if (status) {
            const options = { 
                RazorPayAPIKey: status.PGPayments.PGateWayKeyId,
                RazorPaySecret: status.PGPayments.PGateWayKeySecret,
                Amount: status.Amount,                                      
                Currency: status.Currency,
                Name: status.Name,
                RemarksDescription: status.RemarksDescription,
                OrderId: status.OrderId,
                Email: status.Email,
                Mobile: status.Mobile,
                RegNo: status.RegNo,
                Trackid: status.Trackid,
                PartyCode: status.PartyCode,
                LocationId: status.LocationId,
                FinYear: status.FinYear,                                           // hardcode FinYear, replace with status.FinYear
                EncCompanyId: status.EncCompanyId,
                UserId: status.UserId,
                BillType: status.ScheduleOrService
            };
            console.log(options);
            makePaymentRequest(options);
        }   
    }

    const getPaymentOptions = async (params) => {
        if (!params.PartyCode) return alert('Error, no Party code found.');
        try {
            dispatch(setAppLoading(true));
            const res = await axios.post(`${baseUrl}/api/PGPayment/post`, params);
            dispatch(setAppLoading(false));
            console.log(res);
            if (res.status === 200) {
                return res.data;
            }      
        } catch (err) {
            dispatch(setAppLoading(false));
            alert(err.message);
            return false;
        }
    } 
    
    const makePaymentRequest = (i) => {
        if (!i.Amount || isNaN(i.Amount)) return alert('Invalid amount, cannot proceed to payment.');
        var options = {
            key: i.RazorPayAPIKey,
            amount: i.Amount,
            currency: i.Currency,
            name: i.Name,
            description: i.RemarksDescription,
            order_id: i.OrderId,
            handler: function(response) { 
                handleSuccess({ ...response, ...i });
            },
            prefill: {
                "name": i.Name,
                "email": i.Email,
                "contact": i.Mobile                                       
            },
            notes: {
                "regno": i.RegNo,
                "name": i.Name,
                "base_amount": i.Amount,
                "TrackId": i.Trackid
            },
            theme: { "color" : "#0677bc" },
            modal: {
                ondismiss: function () {
                    // onCancel?.(orderData);       // USER CLOSED
                    onClose()
                }
            }
        };      

        const razor = new window.Razorpay(options);

        razor.on('payment.failed', function (response) {       // FAILURE HANDLER
            // onFailure?.(response.error, orderData);
            alert('Payment failed.');
            console.log(response);            
        });

        razor.open(); 
    }

    async function handleSuccess(res) {
        console.log(res);
        try {
          dispatch(setAppLoading(true));
          // await wait(3000);     
          // const isValid = {status: 200}
          console.log(`${baseUrl}/api/PGPayment/Get?paymentId=${res.razorpay_payment_id}&orderId=${res.razorpay_order_id}&trackId=${res.Trackid}&CompId=${res.EncCompanyId}&PartyCode=${res.PartyCode}&StudentAxisKeyId=${res.RazorPayAPIKey}&StudentAxisKeySecret=${res.RazorPaySecret}&LID=${res.LocationId}&FID=${res.FinYear}&UID=${res.UserId}&BillType=${res.BillType}`);          
          const isValid = await axios.get(`${baseUrl}/api/PGPayment/Get?paymentId=${res.razorpay_payment_id}&orderId=${res.razorpay_order_id}&trackId=${res.Trackid}&CompId=${res.EncCompanyId}&PartyCode=${res.PartyCode}&StudentAxisKeyId=${res.RazorPayAPIKey}&StudentAxisKeySecret=${res.RazorPaySecret}&LID=${res.LocationId}&FID=${res.FinYear}&UID=${res.UserId}&BillType=${res.BillType}`);
          console.log(isValid);
          if (isValid.status === 200) {
              if (isValid.data === 'Y') {
                  handleRedirect()
              } else {
                  alert('An Error Occured while saving your payment.');
              }
          } else {
            alert('An Error Occured while saving your payment.');
          }  
          dispatch(setAppLoading(false));       
        } catch (error) {
          dispatch(setAppLoading(false));       
          console.error(error)
          alert('An Error Occured while saving your payment.');
        }
    }

    const handleRedirect = () => {
        setSuccess(true);
        setTimeout(() => {
          onSuccess()
        }, 3000);
    }

    const isAppLoading = useSelector((state: RootState) => state.isAppLoading); 

    return (
        <>
        <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&family=Nunito:wght@400;500;600;700&display=swap');

            * { box-sizing: border-box; }
            body { font-family: 'Nunito', sans-serif; margin: 0; }
            .font-display { font-family: 'Playfair Display', serif; }

            @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes fadeLeft {
            from { opacity: 0; transform: translateX(-20px); }
            to   { opacity: 1; transform: translateX(0); }
            }
            @keyframes fadeRight {
            from { opacity: 0; transform: translateX(20px); }
            to   { opacity: 1; transform: translateX(0); }
            }
            @keyframes fadeDown {
            from { opacity: 0; transform: translateY(-8px); }
            to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes spin    { to { transform: rotate(360deg); } }
            @keyframes popIn {
            from { opacity: 0; transform: scale(.9); }
            to   { opacity: 1; transform: scale(1); }
            }
            @keyframes shimmer {
            0%   { background-position: -200% center; }
            100% { background-position: 200% center; }
            }

            .anim-left  { animation: fadeLeft  .6s cubic-bezier(.22,1,.36,1) both; }
            .anim-right { animation: fadeRight .6s cubic-bezier(.22,1,.36,1) .1s both; }
            .anim-up    { animation: fadeUp    .55s cubic-bezier(.22,1,.36,1) both; }
            .anim-down  { animation: fadeDown  .2s ease both; }
            .anim-pop   { animation: popIn     .5s cubic-bezier(.34,1.56,.64,1) both; }
            .spinner    { animation: spin .75s linear infinite; }

            .s1 { animation-delay:.05s } .s2 { animation-delay:.10s }
            .s3 { animation-delay:.15s } .s4 { animation-delay:.20s }
            .s5 { animation-delay:.25s } .s6 { animation-delay:.30s }

            .shimmer-text {
            background: linear-gradient(90deg, #7c3aed 0%, #a855f7 40%, #6366f1 70%, #7c3aed 100%);
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: shimmer 3s linear infinite;
            }

            .field-card {
            transition: transform .18s ease, box-shadow .18s ease;
            }
            .field-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0,0,0,.07);
            }
        `}</style>

        <div className="w-full bg-gradient-to-br from-slate-50 via-white to-violet-50 flex items-center justify-center px-4 py-5">

            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-violet-200 opacity-25 blur-3xl" />
                <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-sky-200 opacity-20 blur-3xl" />
                <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-rose-100 opacity-20 blur-3xl" />
            </div>

            {success ? (
            <div className="anim-pop w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-violet-100 border border-slate-100 p-10 text-center">
                <div className="mx-auto mb-5 w-24 h-24 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
                <CheckCircle2 size={44} className="text-emerald-500" strokeWidth={1.6} />
                </div>
                <h2 className="text-4xl text-slate-800 mb-3">Payment Done!</h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
                Your order is confirmed. A receipt has been sent to{" "}
                <span className="text-slate-600 font-semibold">example@gmamil.com</span>
                </p>
                <div className="mt-8 py-6 px-8 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100">
                <p className="text-5xl text-violet-600">{num(paymentGateways.DirectSales?.Amount)}</p>
                {/* <p className="text-xs text-slate-400 mt-2 font-bold tracking-widest uppercase">{params.orderId}</p> */}
                </div>
                <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <Shield size={11} /> 256-bit SSL secured transaction
                </p>
            </div>
            ) : (
            <div className="w-full">
                <div className="block text-center mb-5 anim-up">
                <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-600 text-xs font-bold tracking-widest uppercase rounded-full px-4 py-1.5 mb-4">
                    <Lock size={11} /> Secure Checkout
                </div>
                <h1 className="text-2xl text-slate-800 font-bold">
                    Complete Your <span className="shimmer-text">Payment</span>
                </h1>
                {/* <p className="text-slate-400 mt-2 text-sm font-medium">Review your order details and choose how you'd like to pay.</p> */}
                </div>

                <div className="anim-right bg-white rounded-3xl shadow-1 shadow-slate-200/50 border border-slate-100 overflow-hidden mx-auto max-w-[30rem]">

                <div className="block h-2 bg-gradient-to-r from-indigo-500 to-violet-500" />

                <div className="p-6 lg:p-7">
                    <div className="flex items-center gap-4 mb-5">
                        <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                            <Sparkles size={14} />
                        </div>
                        <p className="text-sm font-bold tracking-widest text-slate-500 uppercase">Select a Payment Method</p>
                    </div>
                    {/* <p className="text-slate-400 text-xs mb-6 ml-10">Choose how you'd like to complete this payment.</p> */}

                    <div className="flex flex-col gap-2.5 mb-6">
                        {paymentGateways.PGList.map((m: any) => {
                            const active = selectedPGateway.CodeValue === m.CodeValue;
                            return (
                                <button
                                    key={m.CodeValue}
                                    onClick={() => handleSelect(m)}
                                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 text-left transition-all duration-200 font-semibold text-sm
                                    ${active
                                        ? "border-violet-400 bg-violet-50 text-violet-700 shadow-md shadow-violet-100"
                                        : "border-slate-100 bg-slate-50 text-slate-600 hover:border-violet-200 hover:bg-violet-50/40"
                                    }`}
                                >
                                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200
                                    ${active ? "bg-violet-100 text-violet-600" : "bg-white border border-slate-200 text-slate-400"}`}>
                                    <CreditCard size={15} />
                                    </span>
                                    <span className="flex-1">{m.Description}</span>
                                    <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200
                                    ${active ? "border-violet-500 bg-violet-500" : "border-slate-300 bg-white"}`}>
                                    {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                      <div className="flex-1 h-px bg-slate-200" />
                      <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">Summary</span>
                      <div className="flex-1 h-px bg-slate-200" />
                    </div>

                    <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-violet-50/50 border border-slate-200 px-5 py-4 mb-5">
                      <div className="flex justify-between items-center text-sm text-slate-600 mb-2">
                          <span className="font-semibold">Order ID</span>
                          <span className="font-bold text-slate-600 tracking-wide text-sm">{params.orderId}</span>
                      </div>
                      <div className="flex justify-between items-center">
                          <span className="font-semibold text-slate-600 text-sm">Total Payable</span>
                          <span className="text-2xl text-violet-600 font-bold">{num(paymentGateways.DirectSales?.Amount)}</span>
                      </div>
                      {selectedPGateway.CodeValue && (
                          <div className="mt-3 pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-400 font-semibold">
                          <CreditCard size={12} className="text-violet-400" />
                          Paying via {selectedPGateway.Description}
                          </div>
                      )}
                    </div>

                    <button
                    onClick={initPayment}
                    // onClick={handleSuccess}
                    disabled={!selectedPGateway.CodeValue}
                    className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 to-indigo-500 hover:from-violet-700 hover:to-indigo-600 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-2xl py-4 transition-all duration-200 shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:-translate-y-0.5 active:translate-y-0 disabled:shadow-none"
                    >
                    {isAppLoading ? (
                        <>
                        <span className="spinner w-4 h-4 rounded-full border-2 border-white/30 border-t-white" />
                        Processing…
                        </>
                    ) : (
                        <>
                        MAKE &nbsp; PAYMENT <ArrowRight size={16} />
                        </>
                    )}
                    </button>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      {["SSL Encrypted", "100% Secure", "Instant Confirm"].map((t) => (
                        <span key={t} className="flex items-center gap-1 text-xs text-slate-400 font-semibold bg-slate-100 border border-slate-100 rounded-full px-3 py-1">
                          <Shield size={10} className="text-emerald-500" /> {t}
                        </span>
                      ))}
                    </div>
                    {/* <p className="mt-4 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5"> <Shield size={11} /> 256-bit SSL encrypted · Your data is safe </p> */}
                </div>
                </div>

            </div>
            )}
        </div>
        </>
    );

    // return (
    //     <section className="payment_entry">
    //         {/* <div className="table-wrapper">    
    //             <table className='basic_table list-table'>
    //                 <thead>
    //                     <tr>
    //                         <th colSpan={2} className="table-heading">
    //                             PAYMENT DETAILS
    //                         </th>
    //                     </tr>
    //                 </thead>
    //                 <tbody>
    //                     <tr className="info personal-info">
    //                         <td colSpan={2}>
    //                             <div className="d-flex align-items-start flex-column flex-lg-row gap-0 gap-lg-4">
    //                                 <table className="basic_table list-table w-100">
    //                                     <tbody>
    //                                         <tr className="info">
    //                                             <td>
    //                                                 <p>Course:</p>
    //                                             </td>
    //                                             <td>
    //                                                 <h5>Electronics &amp; Communication Engineering</h5>
    //                                             </td>
    //                                         </tr>
    //                                         <tr className="info">
    //                                             <td>
    //                                                 <p>Name</p>
    //                                             </td>
    //                                             <td>
    //                                                 <h5>{paymentGateways.AccPartyMasterList[0]?.Name}</h5>
    //                                             </td>
    //                                         </tr>
    //                                         <tr className="info">
    //                                             <td>
    //                                                 <p>Email ID:</p>
    //                                             </td>
    //                                             <td>
    //                                                 <h5>{paymentGateways.AccPartyMasterList[0]?.Email}</h5>
    //                                             </td>
    //                                         </tr>
    //                                         <tr className="info">
    //                                             <td>
    //                                                 <p>Zip/Pin code:</p>
    //                                             </td>
    //                                             <td>
    //                                                 <h5>{paymentGateways.AccPartyMasterList[0]?.Pin}</h5>
    //                                             </td>
    //                                         </tr>
    //                                         <tr className="info">
    //                                             <td className="mobileNo border-0">
    //                                                 <p>Mobile No:</p>
    //                                             </td>
    //                                             <td className="mobileNo border-0">
    //                                                 <h5>{paymentGateways.AccPartyMasterList[0]?.RegMob1}</h5>
    //                                             </td>
    //                                         </tr>
    //                                     </tbody>
    //                                 </table>

    //                                 <table className="basic_table list-table w-100">
    //                                     <tbody>
    //                                         <tr className="info">
    //                                             <td>
    //                                                 <p>Department Details:</p>
    //                                             </td>
    //                                             <td>
    //                                                 <h5>{paymentGateways.AccPartyMasterList[0]?.DoctName}, {paymentGateways.AccPartyMasterList[0]?.DepartmentName}</h5>
    //                                             </td>
    //                                         </tr>
    //                                         <tr className="info">
    //                                             <td>
    //                                                 <p>Sem / Year:</p>
    //                                             </td>
    //                                             <td>
    //                                                 <h5>{paymentGateways.AccPartyMasterList[0]?.BedInfo}</h5>
    //                                             </td>
    //                                         </tr>
    //                                         <tr className="info">
    //                                             <td className="border-0">
    //                                                 <p>Admission Date:</p>
    //                                             </td>
    //                                             <td className="border-0">
    //                                                 <h5>{paymentGateways.AccPartyMasterList[0]?.AdmissionDate.substr(0, 10).split('-').reverse().join('/')}</h5>
    //                                             </td>
    //                                         </tr>
    //                                     </tbody>
    //                                 </table>
    //                             </div>
    //                         </td>
    //                     </tr>
    //                     <tr className="fees-row">
    //                         <td className="fees">
    //                             <h5>Fees Description</h5>
    //                         </td>
    //                         <td className="fees text-end">
    //                             <h5 className="fw-bold">Fees Amount(INR)</h5>
    //                         </td>
    //                     </tr>
    //                     <tr className="info">
    //                         <td colSpan={2} style={{fontSize: '1.05em'}}>
    //                             <table className="w-100 basic_table list-table">
    //                                 <thead onClick={() => {}}>
    //                                     <tr>
    //                                         <th>SL No.</th>
    //                                         <th>Fees Description</th>
    //                                         <th className="text-end">Amount</th>
    //                                     </tr>
    //                                 </thead>
    //                                 <tbody>
    //                                     {paymentGateways.DirectSales?.SalesDetails?.map((i, n) => (
    //                                         <tr className="info" key={i.AutoId}>
    //                                             <td>
    //                                                 <p>{n+1}</p>
    //                                             </td>
    //                                             <td>
    //                                                 <h5>{i.Description}</h5>
    //                                             </td>
    //                                             <td className="text-end">
    //                                                 <p>{parseFloat(i.Amount).toFixed(2)}</p>
    //                                             </td>
    //                                         </tr>
    //                                     ))}
    //                                     <tr className="fees-row">
    //                                         <td className="fees" colSpan={2}>
    //                                             <p>Total</p>
    //                                         </td>
    //                                         <td className="fees text-end">
    //                                             <h5 className="fw-bold">{parseFloat(paymentGateways.DirectSales.Amount).toFixed(2)}</h5>
    //                                         </td>
    //                                     </tr>
    //                                     <tr className="fees-row">
    //                                         <td className="fees text-wrap border-0" colSpan={2}>Amount in Words</td>
    //                                         <td className="fees text-end border-0">
    //                                             <h5 className="fw-bold"> {paymentGateways.AmountInWords}</h5>
    //                                         </td>
    //                                     </tr>
    //                                 </tbody>
    //                             </table>
    //                         </td>
    //                     </tr>
    //                     <tr>
    //                         <td colSpan={2}>
    //                             <div className="paymentMode">
    //                                 <div className="d-flex gap-4 align-items-center">
    //                                     <p>Payment Mode:</p>
    //                                     <h5>
    //                                         <select name="">
    //                                             <option value="PG">ONLINE</option>
    //                                         </select>
    //                                     </h5>
    //                                 </div>
    //                                 <div className="d-flex gap-4 align-items-center">
    //                                     <p>Payment Gateway:</p>
    //                                     <h5>
    //                                         <select name="selectedPGateway" onChange={(e) => handleSelect(e.target.value)}>
    //                                             <option value="select">-Select-</option>
    //                                             {paymentGateways.PGList.map(i => (<option key={i.CodeValue} value={i.CodeValue}>{i.Description}</option>))}
    //                                         </select>
    //                                     </h5>
    //                                 </div>
    //                             </div>
    //                         </td>
    //                     </tr>
    //                     <tr>
    //                         <td colSpan={2}>
    //                             <div className="d-flex gap-5 align-items-start text-row">
    //                                 <input type="checkbox" onChange={() => setConsent(!consent)} style={{marginTop: '0.5em'}}/>
    //                                 <p>
    //                                     I declare that to the best of my knowledge and belief the
    //                                     information given above are the correct and complete in all respect.
    //                                     In the event of being found otherwise, I shall abide by the decison
    //                                     of the institute to summarily reject my application. I also
    //                                     undertake to make the payment, which is non-refundable and agree to
    //                                     abide by the rules and regulations framed by the council applicable
    //                                     to the student admitted.
    //                                 </p>
    //                             </div>
    //                         </td>
    //                     </tr>
    //                     <tr>
    //                         <td colSpan={2} className="py-3">
    //                             <button onClick={initPayment} className="btn-1" style={{fontSize: '1.1em'}}>SAVE</button>
    //                         </td>
    //                     </tr>
    //                 </tbody>
    //                 <tfoot />
    //             </table>
    //         </div> */}
    //         {/* <CustomModal isActive={success} name={'local-handler'} handleClose={handleRedirect} customClass={'order-success-modal'}>
    //             <OrderSuccess />
    //         </CustomModal> */}
    //         {/* <MyModal name='local-modal' classes='lg:py-10' containerClass={'w-full max-w-[55rem]'} child={<PaymentModal />} /> */}
    //     </section>
    // )
}

export default PaymentEntry;

const PaymentModal = () => {
    const [selected, setSelected] = useState("");
    const [open, setOpen]         = useState(false);
    const [paid, setPaid]         = useState(false);
    const [loading, setLoading]   = useState(false);

    const chosen = paymentMethods.find((m) => m.value === selected);

    const handlePay = () => {
        if (!selected) return;
        setLoading(true);
        setTimeout(() => { setLoading(false); setPaid(true); }, 1800);
    };
    return (
        <>
        <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&family=Nunito:wght@400;500;600;700&display=swap');

            * { box-sizing: border-box; }
            body { font-family: 'Nunito', sans-serif; margin: 0; }
            .font-display { font-family: 'Playfair Display', serif; }

            @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes fadeLeft {
            from { opacity: 0; transform: translateX(-20px); }
            to   { opacity: 1; transform: translateX(0); }
            }
            @keyframes fadeRight {
            from { opacity: 0; transform: translateX(20px); }
            to   { opacity: 1; transform: translateX(0); }
            }
            @keyframes fadeDown {
            from { opacity: 0; transform: translateY(-8px); }
            to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes spin    { to { transform: rotate(360deg); } }
            @keyframes popIn {
            from { opacity: 0; transform: scale(.9); }
            to   { opacity: 1; transform: scale(1); }
            }
            @keyframes shimmer {
            0%   { background-position: -200% center; }
            100% { background-position: 200% center; }
            }

            .anim-left  { animation: fadeLeft  .6s cubic-bezier(.22,1,.36,1) both; }
            .anim-right { animation: fadeRight .6s cubic-bezier(.22,1,.36,1) .1s both; }
            .anim-up    { animation: fadeUp    .55s cubic-bezier(.22,1,.36,1) both; }
            .anim-down  { animation: fadeDown  .2s ease both; }
            .anim-pop   { animation: popIn     .5s cubic-bezier(.34,1.56,.64,1) both; }
            .spinner    { animation: spin .75s linear infinite; }

            .s1 { animation-delay:.05s } .s2 { animation-delay:.10s }
            .s3 { animation-delay:.15s } .s4 { animation-delay:.20s }
            .s5 { animation-delay:.25s } .s6 { animation-delay:.30s }

            .shimmer-text {
            background: linear-gradient(90deg, #7c3aed 0%, #a855f7 40%, #6366f1 70%, #7c3aed 100%);
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: shimmer 3s linear infinite;
            }

            .field-card {
            transition: transform .18s ease, box-shadow .18s ease;
            }
            .field-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0,0,0,.07);
            }
        `}</style>

        <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-violet-50 flex items-center justify-center px-4 py-10 lg:py-16">

            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
            <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-violet-200 opacity-25 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-sky-200 opacity-20 blur-3xl" />
            <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-rose-100 opacity-20 blur-3xl" />
            </div>

            {paid ? (
            <div className="anim-pop w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-violet-100 border border-slate-100 p-10 text-center">
                <div className="mx-auto mb-5 w-24 h-24 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
                <CheckCircle2 size={44} className="text-emerald-500" strokeWidth={1.6} />
                </div>
                <h2 className="font-display text-4xl text-slate-800 mb-3">Payment Done!</h2>
                <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
                Your order is confirmed. A receipt has been sent to{" "}
                <span className="text-slate-600 font-semibold">{order.email}</span>
                </p>
                <div className="mt-8 py-6 px-8 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100">
                <p className="font-display text-5xl text-violet-600">{order.amount}</p>
                <p className="text-xs text-slate-400 mt-2 font-bold tracking-widest uppercase">{order.orderId}</p>
                </div>
                <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <Shield size={11} /> 256-bit SSL secured transaction
                </p>
            </div>
            ) : (
            <div className="w-full max-w-5xl">
                <div className="hidden lg:block text-center mb-10 anim-up">
                <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-600 text-xs font-bold tracking-widest uppercase rounded-full px-4 py-1.5 mb-4">
                    <Lock size={11} /> Secure Checkout
                </div>
                <h1 className="text-3xl text-slate-800 font-bold">
                    Complete Your <span className="shimmer-text">Payment</span>
                </h1>
                <p className="text-slate-400 mt-2 text-sm font-medium">Review your order details and choose how you'd like to pay.</p>
                </div>

                <div className="anim-right bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">

                <div className="hidden lg:block h-2 bg-gradient-to-r from-indigo-500 to-violet-500" />

                <div className="p-6 lg:p-7">
                    <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                        <Sparkles size={14} />
                    </div>
                    <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">Payment Method</p>
                    </div>
                    <p className="text-slate-400 text-xs mb-6 ml-10">Choose how you'd like to complete this payment.</p>

                    <div className="flex flex-col gap-2.5 mb-6">
                    {paymentMethods.map((m) => {
                        const active = selected === m.value;
                        return (
                        <button
                            key={m.value}
                            onClick={() => setSelected(m.value)}
                            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 text-left transition-all duration-200 font-semibold text-sm
                            ${active
                                ? "border-violet-400 bg-violet-50 text-violet-700 shadow-md shadow-violet-100"
                                : "border-slate-100 bg-slate-50 text-slate-600 hover:border-violet-200 hover:bg-violet-50/40"
                            }`}
                        >
                            <span className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200
                            ${active ? "bg-violet-100 text-violet-600" : "bg-white border border-slate-200 text-slate-400"}`}>
                            <m.icon size={15} />
                            </span>
                            <span className="flex-1">{m.label}</span>
                            <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200
                            ${active ? "border-violet-500 bg-violet-500" : "border-slate-300 bg-white"}`}>
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                        </button>
                        );
                    })}
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1 h-px bg-slate-100" />
                    <span className="text-xs font-bold text-slate-300 tracking-widest uppercase">Summary</span>
                    <div className="flex-1 h-px bg-slate-100" />
                    </div>

                    <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-violet-50/50 border border-slate-100 px-5 py-4 mb-5">
                    <div className="flex justify-between items-center text-sm text-slate-500 mb-2">
                        <span className="font-semibold">Order ID</span>
                        <span className="font-bold text-slate-600 tracking-wide text-sm">{order.orderId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-slate-500 text-sm">Total Payable</span>
                        <span className="text-2xl text-violet-600 font-bold">{order.amount}</span>
                    </div>
                    {chosen && (
                        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400 font-semibold">
                        <chosen.icon size={12} className="text-violet-400" />
                        Paying via {chosen.label}
                        </div>
                    )}
                    </div>

                    <button
                    onClick={handlePay}
                    disabled={!selected || loading}
                    className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 to-indigo-500 hover:from-violet-700 hover:to-indigo-600 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-2xl py-4 transition-all duration-200 shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:-translate-y-0.5 active:translate-y-0 disabled:shadow-none"
                    >
                    {loading ? (
                        <>
                        <span className="spinner w-4 h-4 rounded-full border-2 border-white/30 border-t-white" />
                        Processing…
                        </>
                    ) : (
                        <>
                        Pay {order.amount}
                        <ArrowRight size={16} />
                        </>
                    )}
                    </button>

                    <p className="mt-4 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
                    <Shield size={11} />
                    256-bit SSL encrypted · Your data is safe
                    </p>
                </div>
                </div>

            </div>
            )}
        </div>
        </>
    );
}



const paymentMethods = [
  { value: "credit_card", label: "Credit Card",  icon: CreditCard  },
  { value: "debit_card",  label: "Debit Card",   icon: CreditCard  },
//   { value: "upi",         label: "UPI",          icon: Smartphone  },
//   { value: "net_banking", label: "Net Banking",  icon: Building2   },
//   { value: "wallet",      label: "Wallet",       icon: Wallet      },
];

const order = {
  name:    "Arjun Mehta",
  email:   "arjun.mehta@gmail.com",
  zip:     "700 001",
  mobile:  "+91 98765 43210",
  amount:  "₹4,299.00",
  orderId: "ORD-2026-84712",
};

const fields = [
  { icon: User,        label: "Full Name",      value: order.name,    accent: "bg-violet-100 text-violet-600",   border: "border-violet-100"  },
  { icon: Mail,        label: "Email ID",       value: order.email,   accent: "bg-sky-100 text-sky-600",         border: "border-sky-100"     },
  { icon: MapPin,      label: "Zip / Pin Code", value: order.zip,     accent: "bg-emerald-100 text-emerald-600", border: "border-emerald-100" },
  { icon: Phone,       label: "Mobile No.",     value: order.mobile,  accent: "bg-amber-100 text-amber-600",     border: "border-amber-100"   },
  { icon: ShoppingBag, label: "Total Amount",   value: order.amount,  accent: "bg-rose-100 text-rose-500",       border: "border-rose-100", highlight: true },
  { icon: Hash,        label: "Order ID",       value: order.orderId, accent: "bg-indigo-100 text-indigo-600",   border: "border-indigo-100"  },
];

export function PaymentPage() {
  const [selected, setSelected] = useState("");
  const [open, setOpen]         = useState(false);
  const [paid, setPaid]         = useState(false);
  const [loading, setLoading]   = useState(false);

  const chosen = paymentMethods.find((m) => m.value === selected);

  const handlePay = () => {
    if (!selected) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setPaid(true); }, 1800);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&family=Nunito:wght@400;500;600;700&display=swap');

        * { box-sizing: border-box; }
        body { font-family: 'Nunito', sans-serif; margin: 0; }
        .font-display { font-family: 'Playfair Display', serif; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeRight {
          from { opacity: 0; transform: translateX(20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes popIn {
          from { opacity: 0; transform: scale(.9); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .anim-left  { animation: fadeLeft  .6s cubic-bezier(.22,1,.36,1) both; }
        .anim-right { animation: fadeRight .6s cubic-bezier(.22,1,.36,1) .1s both; }
        .anim-up    { animation: fadeUp    .55s cubic-bezier(.22,1,.36,1) both; }
        .anim-down  { animation: fadeDown  .2s ease both; }
        .anim-pop   { animation: popIn     .5s cubic-bezier(.34,1.56,.64,1) both; }
        .spinner    { animation: spin .75s linear infinite; }

        .s1 { animation-delay:.05s } .s2 { animation-delay:.10s }
        .s3 { animation-delay:.15s } .s4 { animation-delay:.20s }
        .s5 { animation-delay:.25s } .s6 { animation-delay:.30s }

        .shimmer-text {
          background: linear-gradient(90deg, #7c3aed 0%, #a855f7 40%, #6366f1 70%, #7c3aed 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }

        .field-card {
          transition: transform .18s ease, box-shadow .18s ease;
        }
        .field-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0,0,0,.07);
        }
      `}</style>

      <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-violet-50 flex items-center justify-center px-4 py-10 lg:py-16">

        {/* Background blobs */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-violet-200 opacity-25 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-sky-200 opacity-20 blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-rose-100 opacity-20 blur-3xl" />
        </div>

        {paid ? (
          /* ── SUCCESS ── */
          <div className="anim-pop w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-violet-100 border border-slate-100 p-10 text-center">
            <div className="mx-auto mb-5 w-24 h-24 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
              <CheckCircle2 size={44} className="text-emerald-500" strokeWidth={1.6} />
            </div>
            <h2 className="font-display text-4xl text-slate-800 mb-3">Payment Done!</h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
              Your order is confirmed. A receipt has been sent to{" "}
              <span className="text-slate-600 font-semibold">{order.email}</span>
            </p>
            <div className="mt-8 py-6 px-8 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100">
              <p className="font-display text-5xl text-violet-600">{order.amount}</p>
              <p className="text-xs text-slate-400 mt-2 font-bold tracking-widest uppercase">{order.orderId}</p>
            </div>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <Shield size={11} /> 256-bit SSL secured transaction
            </p>
          </div>
        ) : (
          /* ── MAIN LAYOUT ── */
          <div className="w-full max-w-5xl">

            {/* Page title — visible on desktop above cards */}
            <div className="hidden lg:block text-center mb-10 anim-up">
              <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-600 text-xs font-bold tracking-widest uppercase rounded-full px-4 py-1.5 mb-4">
                <Lock size={11} /> Secure Checkout
              </div>
              <h1 className="text-3xl text-slate-800 font-bold">
                Complete Your <span className="shimmer-text">Payment</span>
              </h1>
              <p className="text-slate-400 mt-2 text-sm font-medium">Review your order details and choose how you'd like to pay.</p>
            </div>

            {/* Two-column grid on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">

              {/* ── LEFT: Order Details ── */}
              <div className="anim-left bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">

                {/* Left header — only on mobile (desktop has page title above) */}
                <div className="lg:hidden bg-gradient-to-r from-violet-600 to-indigo-500 px-6 pt-6 pb-8">
                  <div className="inline-flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1 mb-3">
                    <Lock size={10} className="text-white/80" />
                    <span className="text-white/80 text-xs font-bold tracking-widest uppercase">Secure Checkout</span>
                  </div>
                  <h1 className="font-display text-white text-3xl leading-tight">
                    Complete Your<br /><em>Payment</em>
                  </h1>
                </div>

                {/* Left panel top accent bar on desktop */}
                <div className="hidden lg:block h-2 bg-gradient-to-r from-violet-500 to-indigo-500" />

                <div className="p-6 lg:p-7">
                  {/* Panel heading */}
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-8 h-8 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center">
                      <Package size={15} />
                    </div>
                    <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">Order Summary</p>
                  </div>

                  {/* Fields grid: 2-col on desktop left panel, 1-col on mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                    {fields.map(({ icon: Icon, label, value, accent, border, highlight }, i) => (
                      <div
                        key={label}
                        className={`field-card anim-up s${i + 1} rounded-2xl border px-4 py-3 cursor-default select-none
                          ${highlight
                            ? "border-violet-200 bg-gradient-to-br from-violet-50 to-indigo-50 sm:col-span-2 lg:col-span-1 xl:col-span-2"
                            : `${border} bg-slate-50/80`
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${accent}`}>
                            <Icon size={15} strokeWidth={2} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider leading-none mb-0.5">{label}</p>
                            <p className={`font-semibold leading-snug truncate
                              ${highlight
                                ? "text-violet-700 font-display text-lg"
                                : "text-slate-700 text-sm"
                              }`}>{value}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Trust badges */}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {["SSL Encrypted", "100% Secure", "Instant Confirm"].map((t) => (
                      <span key={t} className="flex items-center gap-1 text-xs text-slate-400 font-semibold bg-slate-50 border border-slate-100 rounded-full px-3 py-1">
                        <Shield size={10} className="text-emerald-500" /> {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── RIGHT: Payment Method ── */}
              <div className="anim-right bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">

                <div className="hidden lg:block h-2 bg-gradient-to-r from-indigo-500 to-violet-500" />

                <div className="p-6 lg:p-7">
                  {/* Panel heading */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                      <Sparkles size={14} />
                    </div>
                    <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">Payment Method</p>
                  </div>
                  <p className="text-slate-400 text-xs mb-6 ml-10">Choose how you'd like to complete this payment.</p>

                  {/* Method cards (radio-style) */}
                  <div className="flex flex-col gap-2.5 mb-6">
                    {paymentMethods.map((m) => {
                      const active = selected === m.value;
                      return (
                        <button
                          key={m.value}
                          onClick={() => setSelected(m.value)}
                          className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl border-2 text-left transition-all duration-200 font-semibold text-sm
                            ${active
                              ? "border-violet-400 bg-violet-50 text-violet-700 shadow-md shadow-violet-100"
                              : "border-slate-100 bg-slate-50 text-slate-600 hover:border-violet-200 hover:bg-violet-50/40"
                            }`}
                        >
                          <span className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200
                            ${active ? "bg-violet-100 text-violet-600" : "bg-white border border-slate-200 text-slate-400"}`}>
                            <m.icon size={15} />
                          </span>
                          <span className="flex-1">{m.label}</span>
                          {/* Radio indicator */}
                          <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200
                            ${active ? "border-violet-500 bg-violet-500" : "border-slate-300 bg-white"}`}>
                            {active && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Divider */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1 h-px bg-slate-100" />
                    <span className="text-xs font-bold text-slate-300 tracking-widest uppercase">Summary</span>
                    <div className="flex-1 h-px bg-slate-100" />
                  </div>

                  {/* Order total mini-recap */}
                  <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-violet-50/50 border border-slate-100 px-5 py-4 mb-5">
                    <div className="flex justify-between items-center text-sm text-slate-500 mb-2">
                      <span className="font-semibold">Order ID</span>
                      <span className="font-bold text-slate-600 tracking-wide text-sm">{order.orderId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-slate-500 text-sm">Total Payable</span>
                      <span className="font-display text-2xl text-violet-600">{order.amount}</span>
                    </div>
                    {chosen && (
                      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400 font-semibold">
                        <chosen.icon size={12} className="text-violet-400" />
                        Paying via {chosen.label}
                      </div>
                    )}
                  </div>

                  {/* Pay button */}
                  <button
                    onClick={handlePay}
                    disabled={!selected || loading}
                    className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 to-indigo-500 hover:from-violet-700 hover:to-indigo-600 disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-2xl py-4 transition-all duration-200 shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:-translate-y-0.5 active:translate-y-0 disabled:shadow-none"
                  >
                    {loading ? (
                      <>
                        <span className="spinner w-4 h-4 rounded-full border-2 border-white/30 border-t-white" />
                        Processing…
                      </>
                    ) : (
                      <>
                        Pay {order.amount}
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
                    <Shield size={11} />
                    256-bit SSL encrypted · Your data is safe
                  </p>
                </div>
              </div>

            </div>{/* end grid */}
          </div>
        )}
      </div>
    </>
  );
}