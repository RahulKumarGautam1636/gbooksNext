// @ts-nocheck
'use client';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/themes/light.css'; 
import { Plus, Minus, X, Calendar, Search, ShoppingCart, CheckCircle, AlertCircle, Trash2, ChevronRight, Clock, Tag, Package, FileText, ArrowRight, Info, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, setModal } from '@/store/slices/slices';
import { getFrom, GridLoader, num, UserMembershipCard, uType, verifyMembershipCard } from '@/components/utils';
import { baseUrl, URJA } from '@/constants';
import { getItemRequiredFields } from './LabTestPage';
// import SelectMember from '@/components/modals/memberSelect';

export const LabCard = ({ data, index }: any) => {

    const dispatch = useDispatch()

    const ItemImage = ({ className }: any) => {
        return (
            <div className={`relative flex-shrink-0 self-start ${className}`}>
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-slate-100 rounded-lg flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-300">
                    <div className="text-center">
                        <FileText className="h-4 w-4 sm:h-6 sm:w-6 text-slate-300 mx-auto mb-0.5" />
                        <div className="text-[6px] sm:text-[8px] font-medium text-slate-400">NO IMAGE</div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div key={data.ItemId} className="bg-white rounded-lg sm:rounded-xl shadow-md overflow-hidden border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    {/* Compact Test Image */}
                    <ItemImage className='hidden md:block'/>
                    {/* Compact Test Details */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1 justify-between">
                        <div className="flex justify-between items-start md:mb-2 gap-3">
                            <ItemImage className='md:hidden' />
                            <div className="flex-1 pr-2">
                                <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1.5 lg:mb-3 line-clamp-2">{data.Description}</h3>
                                <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                                    <span className="px-1.5 sm:px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                                        {data.CategoryName}
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => dispatch(removeFromCart(data.LocationItemId))} className="p-1.5 bg-red-50 rounded-lg cursor-pointer hover:bg-red-100 transition-colors lg:hidden" >
                                <Trash2 className="h-4 w-4 text-red-500" />
                            </button>
                        </div>
                        {/* Compact Price and Quantity Section */}
                        <div className="flex flex-col sm:flex-row sm:items-center">
                            <div className="md:ml-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 md:gap-6 p-3 bg-slate-50 rounded-lg">
                                {/* Quantity Controls */}

                                {/* Compact Price Info */}
                                <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6">
                                    <div className="flex flex-col lg:flex-row lg:items-center gap-2 sm:gap-3">
                                        {/* <span className="text-xs font-semibold text-slate-600 hidden lg:block">Qty</span> */}
                                        <div className="flex items-center bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                                            <button
                                                onClick={() => {if (data.count !== 1) dispatch(addToCart({...data, count: data.count - 1}))}}
                                                className="p-1.5 hover:bg-slate-100 transition-colors"
                                            >
                                                <Minus className="h-3 w-3 text-slate-600" />
                                            </button>
                                            <span className="px-2 sm:px-3 py-1.5 font-bold text-slate-900 text-sm bg-slate-50 border-x border-slate-200">{data.count}</span>
                                            <button
                                                onClick={() => dispatch(addToCart({...data, count: data.count + 1}))}
                                                className="p-1.5 hover:bg-slate-100 transition-colors"
                                            >
                                                <Plus className="h-3 w-3 text-slate-600" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-slate-500">MRP</p>
                                        <p className="font-bold text-slate-700 text-sm">₹{data.SRate}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs text-slate-500">Discount</p>
                                        <p className="font-bold text-orange-600 text-sm">{data.DiscountPer || 0}%</p>
                                    </div>
                                    <div className="text-center px-2 sm:px-3 py-1.5 bg-secondary-100 rounded-lg">
                                        <p className="text-xs text-secondary-600">Total</p>
                                        <p className="text-sm font-bold text-secondary-700">₹{(Number(data.SRate) * Number(data.count)).toFixed(2)}</p>
                                    </div>
                                    <button onClick={() => dispatch(removeFromCart(data.LocationItemId))} className="p-1.5 bg-red-100 rounded-lg cursor-pointer hover:bg-red-100 transition-colors hidden lg:block" >
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const LabTestCart = () => {
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn)
    const cart = useSelector((i: RootState) => i.cart)
    const compCode = useSelector((i: RootState) => i.compCode)
    const dispatch = useDispatch()
    
    // const [sampleCollection, setSampleCollection] = useState(false);
    const [testDate, setTestDate] = useState(new Date().toLocaleDateString('en-TT'));
    const cartArray = Object.values(cart);
    const labTests = cartArray.filter((i: any) => (i.type === 'INVESTIGATION' || i.type === 'IPD'));

    // FIX: Safely calculate Totals for ALL items in cart (Lab Tests + Membership)
    let cartTotal = num(cartArray.reduce((total: number, item: any) => {
        const rate = parseFloat(item.SRate) || 0;
        const count = parseInt(item.count) || 1;
        return total + (rate * count);
    }, 0));

    let processingFees = 0;
    let totalAmount = cartTotal;

    if (compCode === URJA) {
        processingFees = cartTotal * (8/100);
        totalAmount = cartTotal + processingFees;
    }

    useEffect(() => {
        let testingDate = labTests.length ? labTests[0].testDate : '';
        if (testingDate) {
            setTestDate(testingDate);
        }
    }, [])                                                                

    const handleCheckout = () => {
        if (!isLoggedIn) return dispatch(setModal({name: 'LOGIN', state: true, data: {type: uType.PATIENT, openLabForm: true, testDate: testDate}}))
        
        if (compCode === URJA) {
            if (!verifyMembershipCard(userMemberCard) && !selectedMembershipCard.AutoId) return alert('Please select a Membership card to continue..');
        }
        dispatch(setModal({name: 'SAMPLE_COLLECTION', state: true, data: { sampleCollection: false, testDate: testDate, memberCard: userMemberCard }}));
    }

    const handleDate = (date) => {      
        setTestDate(date);
    }  
    
    // NEW CARD WORK START ===============================================================================================================================

    const [cards, setCards] = useState({ loading: false, data: { ItemSupplierLinkList: [], PartyMasterObj: {} }, err: { status: false, msg: "" } });
    const user = useSelector((i: RootState) => i.user);
    const selectedMember = useSelector((i: RootState) => i.members.selectedMember);
    const selectedMembershipCard = cartArray.find((i: any) => i.type === 'Membership') || {};
    const itestItemType = labTests[0]?.DepartmentId || null;
    // const userMemberCard = useSelector((i: RootState) => i.appData.memberCard);
    // const cardDetails = useFetch(`${baseUrl}/api/item/GetMemberCardDetails?CID=${compCode}&PartyCode=${selectedMember.PartyCode}`, selectedMember.PartyCode)[0];
    const userMemberCard = cards.data.PartyMasterObj // cardDetails?.PartyMasterObj || { CableCardNo: '', DeActivateFromDate: '', DeActivateToDate: '', AgreementType: '' };
    console.log(userMemberCard);
    

    useEffect(() => {
        const controller = new AbortController();
        const getMembershipCards = async (companyId: any, userPartyCode: any, signal: AbortSignal) => {
            if (!companyId) return console.log('no companyCode received');
            // if (!userPartyCode) return console.log('no Loc Id received');
            const res = await getFrom(`${baseUrl}/api/item/GetMemberCardDetails?CID=${companyId}&PartyCode=${userPartyCode}`, {}, setCards, signal);
            if (res) {
                const a = getItemRequiredFields(res.data.ItemSupplierLinkList);
                const deptMembershipCards = a.filter((i: any) => i.DepartmentId === itestItemType);
                const cardData = res.data.PartyMasterObj;
                setCards(pre => ({ 
                    ...pre, 
                    loading: false, 
                    data: { 
                        ItemSupplierLinkList: deptMembershipCards,
                        PartyMasterObj: { Name: cardData.Name, AgreementType: cardData.AgreementType, CableCardNo: cardData.CableCardNo, DeActivateFromDate: cardData.DeActivateFromDate, DeActivateToDate: cardData.DeActivateToDate}
                    } 
                }));
            }
        }
        getMembershipCards(compCode, selectedMember.PartyCode, controller.signal);
        return () => controller.abort();
    }, [compCode, selectedMember.PartyCode]);

    useEffect(() => {
        if (compCode !== URJA) return;
        if (verifyMembershipCard(userMemberCard)) {
            const selectedCard = cartArray.find(i => i.type === 'Membership');
            if (selectedCard?.LocationItemId) dispatch(removeFromCart(selectedCard.LocationItemId));
        }
        if (!verifyMembershipCard(userMemberCard) && !selectedMembershipCard.AutoId) {
            dispatch(setModal({ name: 'SAMPLE_COLLECTION', state: false }));
        }
    },[userMemberCard.CableCardNo])

    // NEW CARD WORK ENDS ===============================================================================================================================

    let disableCheckout = cartArray.length === 0;
    if (compCode === URJA) {
        const onlyInvItems = cartArray.filter((i: any) => i.type !== 'Membership');
        if (!onlyInvItems.length) {
            disableCheckout = true;
        } else if (verifyMembershipCard(userMemberCard)) {
            disableCheckout = false;
        } else if (!selectedMembershipCard.AutoId) {
            disableCheckout = true;
        }
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-6">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
                    {/* Enhanced Left Section */}
                    <div className="xl:col-span-2 space-y-4 sm:space-y-4">
                        {compCode === URJA ? 
                            <>
                                {/* <SelectMember showSelected={false} containerClass='' /> */}
                                {(() => {
                                    if (isLoggedIn) {
                                        if (verifyMembershipCard(userMemberCard)) {
                                            return <UserMembershipCard userMemberCard={userMemberCard} />
                                        }
                                    }

                                    if (cards.loading) {
                                        return <GridLoader count={1} classes="rounded-lg h-[175px]" />
                                    } else if (cards.err.status) {
                                        return <p className='text-center text-xl'>{cards.err.msg}</p>
                                    } else if (!cards.data.ItemSupplierLinkList.length) {
                                        return (
                                            <div className="py-4 bg-rose-100 rounded-xl text-center w-full">
                                                <p className="font-semibold text-rose-500 text-lg md:text-xl">No Membership Cards Found.</p>
                                            </div>
                                        )
                                    } else {
                                        return cards.data.ItemSupplierLinkList.map((i: any) => (<MembershipCard data={i} selectedCard={selectedMembershipCard} />))
                                    }
                                })()}
                            </>
                         : null}                        
                        <div className="bg-white rounded-lg sm:rounded-xl shadow-lg overflow-hidden border border-slate-100">
                            <div className="bg-slate-700 text-white px-4 sm:px-6 py-3 sm:py-4">
                                <div className="flex items-center justify-between flex-wrap gap-y-6">
                                    <div className="flex items-center gap-2 sm:gap-3">
                                        <div className="p-1.5 bg-white/10 rounded-lg backdrop-blur-sm">
                                            <Package className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-base sm:text-lg font-bold">CART OVERVIEW</h2>    {/* LAB TESTS */}
                                            <p className="text-slate-300 text-xs">{labTests.length || 'No'} Products selected</p>     {/* Tests */}
                                        </div>
                                    </div>

                                    {/* <div className="flex flex-row flex-wrap sm:items-center gap-3">
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-white" />
                                            <span className="font-semibold text-white">Test Date</span>
                                        </div>
                                        <div className="relative sm:w-auto">
                                            <Flatpickr
                                                value={testDate}
                                                className="px-3 py-1.5 pr-10 bg-white text-gray-600 border border-slate-300 rounded-lg text-sm font-medium focus:outline-none focus:border-secondary-500 transition-all shadow-sm md:max-w-40 cursor-pointer"
                                                onChange={([date]) => handleDate((date).toLocaleDateString('en-TT'))}
                                                options={{ dateFormat: "d/m/Y", disableMobile: true }}
                                            />
                                        </div>
                                    </div> */}

                                </div>
                            </div>
                            {/* <div className="px-4 sm:px-6 py-2 sm:py-4 bg-slate-50 border-t border-slate-200">
                                <div className="flex flex-row flex-wrap sm:items-center justify-between gap-2 sm:gap-0">
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-slate-600" />
                                        <span className="font-semibold text-slate-700">Test Date</span>
                                    </div>
                                    <div className="relative sm:w-auto">
                                        <Flatpickr
                                            value={testDate}
                                            className="px-3 py-1.5 pr-10 bg-white border border-slate-300 rounded-lg text-sm font-medium focus:outline-none focus:border-secondary-500 transition-all shadow-sm md:max-w-40 cursor-pointer"
                                            onChange={([date]) => handleDate((date).toLocaleDateString('en-TT'))}
                                            options={{ dateFormat: "d/m/Y", disableMobile: true }}
                                        />
                                    </div>
                                </div>
                            </div> */}
                        </div>
                        <div className="space-y-2 sm:space-y-3">
                            {labTests.map((item, index) => <LabCard key={item.ItemId} data={item} index={index} />)}
                            {labTests.length === 0 && (
                                <div className="text-center py-8 text-slate-500 bg-white rounded-xl border border-slate-100">
                                    No Lab Tests selected.
                                </div>
                            )}
                        </div>
                        <div className="bg-primary-900 text-white rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-md">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-white/20 rounded-lg flex-shrink-0">
                                    <Info className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-bold text-sm sm:text-base">Please Note !</p>
                                    <p className="text-primary-200 text-xs mt-0.5">The Tests will be conducted on specified Test Date.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="xl:col-span-1 order-last xl:order-last">
                        <div className="bg-white rounded-lg sm:rounded-xl shadow-lg overflow-hidden sticky top-4 border border-slate-100">
                            <div className="bg-slate-700 text-white px-4 sm:px-5 py-3 sm:py-4">
                                <h3 className="text-base sm:text-lg font-bold">Order Summary</h3>
                            </div>
                            {/* <div className='px-4'>
                                <SelectMember showSelected={false} />
                            </div> */}
                            <div className="p-3 sm:p-5 space-y-2 sm:space-y-3 max-h-64 overflow-y-auto">
                                {/* <h3 className="text-base font-bold text-slate-900">Cart Items</h3> */}
                                {cartArray.length === 0 && (
                                    <p className="text-center text-sm text-slate-400 py-4">Your cart is empty</p>
                                )}
                                
                                {labTests.map((item: any, index: number) => (<ItemSummary key={index} data={item} />))}
                                {selectedMembershipCard?.AutoId ? <ItemSummary data={selectedMembershipCard} /> : null}
                            </div>
                            <div className="px-3 sm:px-5 space-y-2 sm:space-y-2.5">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-800">Cart Total</span>
                                    <span className="font-bold text-slate-800">{cartTotal}</span>
                                </div>
                                {processingFees ? <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-800">Processing Fees</span>
                                    <span className="font-bold text-slate-800">{processingFees}</span>
                                </div> : null}
                                {/* {selectedMembershipCard?.AutoId ?
                                    <div className="flex justify-between items-center text-emerald-600">
                                        <span className="text-sm font-medium flex items-center gap-1"><Sparkles size={14}/> Member Discount Applied</span>
                                        <span className="font-bold">-₹0</span>
                                    </div>
                                : null} */}
                                <div className="h-px bg-slate-300 my-3"></div>
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-slate-900">Total Amount</span>
                                    <span className="text-lg sm:text-xl font-bold text-secondary-600">₹ {totalAmount}</span>
                                </div>
                            </div>
                            <div className="p-3 sm:p-5 space-y-2 sm:space-y-2.5 bg-white">
                                <button 
                                    onClick={handleCheckout} 
                                    disabled={disableCheckout}
                                    className={`w-full py-2.5 sm:py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl ${disableCheckout ? 'bg-slate-300 text-slate-500 cursor-not-allowed' : 'bg-teal-600 text-white hover:bg-teal-700'}`}
                                >
                                    PROCEED TO CHECKOUT
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                                {compCode === URJA && <span className='text-rose-500 text-xs font-semibold mt-1' style={{display: disableCheckout ? '' : 'none'}}>Please add a Membership plan to place orders.</span>}
                            </div>
                            <div className="px-3 sm:px-5 py-2 bg-slate-100 border-t border-slate-200">
                                <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1">
                                    <ShieldCheck size={12}/> Secure and encrypted checkout
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LabTestCart;


const MembershipCard = ({ data, selectedCard }: any) => {
    const isAdded = data.AutoId === selectedCard?.AutoId;
    const dispatch = useDispatch();
    const handleCardSelect = () => {
        if (isAdded) return dispatch(removeFromCart(data.LocationItemId));
        dispatch(addToCart({ ...data, type: 'Membership' }));
    }
    return (
        <div className={`relative overflow-hidden rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 lg:p-6 shadow-lg transition-all duration-300 border-2 ${isAdded ? 'border-emerald-400 bg-gradient-to-br from-[#005c5c] via-[#007E85] to-[#0ba3a3]' : 'border-transparent bg-gradient-to-br from-[#0F4C75] via-[#0F4C75] to-[#1a6b9e]'}`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black opacity-20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
            <div className="flex flex-col md:flex-row md:items-start justify-between relative z-10 gap-6">
                <div className="text-white flex-1">
                    <div className="flex items-center gap-2 sm:gap-3 mb-4">
                        <ShieldCheck size={36} className={isAdded ? "text-emerald-200" : "text-blue-200"} />
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold tracking-wider uppercase drop-shadow-sm">{data.Description}</h3>
                            <p className="text-xs text-white/80 tracking-widest uppercase font-medium">{data.CostSubcodeDesc}</p>
                        </div>
                    </div>
                    {/* <ul className="space-y-2 mb-6">
                        {data.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm sm:text-base text-white/90">
                                <CheckCircle size={16} className={isAdded ? "text-emerald-300" : "text-blue-300"} /> {benefit}
                            </li>
                        ))}
                    </ul> */}
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex flex-col items-center justify-center min-w-[200px] shrink-0">
                    <span className="bg-white text-slate-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2 flex items-center gap-1" title={data.CostSubcodeDesc}>
                        <Sparkles size={12} className="text-amber-500" /> Limited Offer
                    </span>
                    <div className="flex items-end gap-2 mb-4 text-white">
                        <span className="text-3xl font-bold">₹{data.SRate}</span>
                        <span className="text-sm line-through text-white/60 mb-1">₹{Number(data.SRate) + 149}</span>
                    </div>
                    <button 
                        style={{animation: 'blink 2.7s ease-in-out infinite'}}
                        onClick={handleCardSelect}
                        className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                            isAdded 
                            ? 'bg-red-500/20 text-white border border-red-400 hover:bg-red-500/40' 
                            : 'bg-white text-[#0F4C75] hover:bg-slate-100 hover:scale-105'
                        }`}
                    >
                        {isAdded ? (
                            <> <X size={18} /> Remove Plan </>
                        ) : (
                            <> <ShoppingCart size={18} /> Add to Cart </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}

const ItemSummary = ({ data }: any) => {  
    return  (
        <div key={data.LocationItemId} className={`flex justify-between items-start p-2 sm:p-2.5 rounded-lg ${data.type === 'Membership' ? 'bg-blue-50 border border-blue-100' : 'bg-slate-100'}`}>
            <div className="flex-1 min-w-0">
                <p className={`text-xs font-semibold mb-1.5 truncate pr-2 ${data.type === 'Membership' ? 'text-blue-800' : 'text-slate-800'}`}>
                    {data.type === 'Membership' ? '⭐ ' : ''}{data.Description}
                </p>
                <div className={`flex items-center gap-1 sm:gap-1.5 text-xs ${data.type === 'Membership' ? 'text-blue-600' : 'text-slate-600'}`}>
                    <span>Qty: {data.count}</span>
                    <span className='px-2'> X </span>
                    <span>₹ {data.SRate}</span>
                </div>
            </div>
            <span className={`font-semibold text-xs sm:text-sm flex-shrink-0 ${data.type === 'Membership' ? 'text-blue-700' : 'text-slate-600'}`}>
                ₹{(Number(data.SRate) * Number(data.count)).toFixed(2)}
            </span>
        </div>
    )
}