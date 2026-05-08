// @ts-nocheck
'use client';
import { getMembers, setAppLoading, setModal } from "@/store/slices/slices";
import { Check, UserPlus, X } from "lucide-react"
import { useDispatch, useSelector } from "react-redux";
import { AutoComplete, Card_5, FormField, getFrom, uType } from "../utils";
import Select from "react-select";
import { baseUrl, gender, initMember, salutations, states } from "@/constants";
import { RootState } from "@/store/store";
import { useEffect, useState } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/light.css"; // You can choose a different theme
import dayjs from "dayjs";
import axios from "axios";
import { Alert } from "../alerts";
import { toast } from "react-toastify";

const AddMember = () => {
    const dispatch = useDispatch()
    const user = useSelector((i: RootState) => i.user)
    const compCode = useSelector((i: RootState) => i.compCode)
    const { selectedMember, membersList } = useSelector((i: RootState) => i.members)
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
    const [memberData, setMemberData] = useState({
        ...initMember,
        EncCompanyId: user.EncCompanyId,    
        RegMob1: user.RegMob1,
        ParentUserId: user.UserId,
        UserType: 'CUSTOMER',

        // Amount: '',
        // DeptId: 0,
        // Description: '',
        // IDCardTypeDesc: '',
        // IDCardTypeId: 0,
        // IDCardTypeNo: '',
        // IsCanceled: '',
        // ItemId: 0,
        // NextAppDateStr: '',
        // OpportunityId: 0,
        // PBankId: '',

        UnderDoctId: 0,  // sales
        ReferrerId: 0,   // refBy
        ProviderId: 0,   // provider
        MarketedId: 0,   // marketing
    })

    const editId = useSelector((i: RootState) => i.modals.ADD_MEMBER.data.editId);

    const handleAgeChange = (type: string, value: string) => {
    const updatedAge = { AgeDay: memberData.AgeDay, AgeMonth: memberData.AgeMonth, Age: memberData.Age, [type]: value };
    const newDate = dayjs()
        .subtract(Number(updatedAge.Age) || 0, "year")
        .subtract(Number(updatedAge.AgeMonth) || 0, "month")
        .subtract(Number(updatedAge.AgeDay) || 0, "day");
        setMemberData(pre => ({...pre, ...updatedAge, DOB: dayjs(newDate).format("DD/MM/YYYY"), DOBstr: dayjs(newDate).format("DD/MM/YYYY"), IsDOBCalculated: 'Y'}))
    };

    const handleDobChange = (date: string) => {
        const birthDate = dayjs(date);
        const today = dayjs();
        const years = today.diff(birthDate, "year");
        const months = today.diff(birthDate.add(years, "year"), "month");
        const days = today.diff(birthDate.add(years, "year").add(months, "month"), "day");
        setMemberData(pre => ({...pre, DOB: birthDate.format("DD/MM/YYYY"), DOBstr: birthDate.format("DD/MM/YYYY"), AgeDay: days, AgeMonth: months, Age: years, IsDOBCalculated: 'N'}));
    };

    useEffect(() => {
        if (editId) {
            const item = membersList.find(i => i.MemberId === editId);
            let newItem = {
                Salutation: item.Salutation ? item.Salutation : '',
                MemberName : item.MemberName ? item.MemberName : '',
                EncCompanyId: item.EncCompanyId ? item.EncCompanyId : user.EncCompanyId,
                RegMob1: user.RegMob1,
                Gender: item.Gender ? item.Gender : '',
                GenderDesc: item.GenderDesc ? item.GenderDesc : '',
                Address: item.Address ? item.Address : '',
                Age: item.Age ? item.Age : 0,
                AgeMonth: item.AgeMonth ? item.AgeMonth : 0,
                AgeDay: item.AgeDay ? item.AgeDay : 0,

                State: item.State ? item.State : '',
                City: item.City ? item.City : '',
                Pin: item.Pin ? item.Pin : '',
                Landmark: item.Landmark ? item.Landmark : '',

                IsDefault: item.IsDefault,
                
                ParentUserId: item.ParentUserId,
                MemberId: item.MemberId,
                MemberTypeId : item.MemberTypeId ? item.MemberTypeId : '',
                UserType: item.UserType ? item.UserType : uType.CUSTOMER.title,
                UID: item.UID ? item.UID : '',
                UserId: item.UserId,
                
                DOB: new Date(item.DOB).toLocaleDateString('en-TT'),
                DOBstr: new Date(item.DOB).toLocaleDateString('en-TT'),
                IsDOBCalculated: item.IsDOBCalculated ? item.IsDOBCalculated : '',
                Aadhaar: item.Aadhaar ? item.Aadhaar : '',
                ParentAadhaar1: item.ParentAadhaar1 ? item.ParentAadhaar1 : '',
                ParentAadhaar2: item.ParentAadhaar2 ? item.ParentAadhaar2 : '',
                RelationShipWithHolder: item.RelationShipWithHolder ? item.RelationShipWithHolder : '',
                Mobile: item.Mobile ? item.Mobile : '',
                Country: 1,

                Mobile2: item.Mobile2 ? item.Mobile2 : '',
                GstIn: item.GstIn || '',
                LicenceNo: item.LicenceNo || '',
                ContactPerson: item.ContactPerson || '',
                BusinessType: item.BusinessType || '',

                // UserRegTypeId: item.UserRegTypeId
                PartyId: item.PartyId,
                LinkAutoId: item.LinkAutoId,                               // When doctor add the member.

                UnderDoctId: item.UnderDoctId,
                ReferrerId: item.ReferrerId,
                ProviderId: item.ProviderId,
                MarketedId: item.MarketedId,
            }
            setMemberData(newItem);

            setFields({
                marketing: {label: item.MarketedDesc, active: user.UserLevelSeq <= 55, roleLevel: 55},
                sales: {label: item.UnderDoctDesc, active: user.UserLevelSeq <= 56, roleLevel: 56},
                refBy: {label: item.ReferrerDesc, active: user.UserLevelSeq <= 57, roleLevel: 57},
                provider: {label: item.ProviderDesc, active: user.UserLevelSeq <= 58, roleLevel: 58},
            })

        }
    }, [editId])

    const [fields, setFields] = useState({
        marketing: { label: '', active: false, roleLevel: 55 },          // market
        sales: { label: '', active: false, roleLevel: 56 },              // sales
        refBy: { label: '', active: false, roleLevel: 57 },              // reffered
        provider: { label: '', active: false, roleLevel: 58 },           // provider
    });

    const [salesOpen, setSalesOpen, selesList, setSalesList] = useListFetch(`${baseUrl}/api/Values/Get?CID=${compCode}&type=INTDOCT&Specialist=0&prefixText=${fields.sales.label}`, compCode, fields.sales.label);
    const [refOpen, setRefOpen, refList, setRefList] = useListFetch(`${baseUrl}/api/Values/Get?CID=${compCode}&type=DOCT&Specialist=0&prefixText=${fields.refBy.label}`, compCode, fields.refBy.label);
    const [providerOpen, setProviderOpen, providerList, setProviderList] = useListFetch(`${baseUrl}/api/Values/Get?CID=${compCode}&type=Referer&Specialist=0&prefixText=${fields.provider.label}`, compCode, fields.provider.label);
    const [marketOpen, setMarketOpen, marketList, setMarketList] = useListFetch(`${baseUrl}/api/Values/Get?CID=${compCode}&type=Market&prefixText&Specialist=0&prefixText=${fields.marketing.label}`, compCode, fields.marketing.label);

    const selectItem = (i, type) => {
        if (type === 'sales') {
            setMemberData(pre => ({...pre, UnderDoctId: i.PartyCode}));
            setSalesOpen(false);
        } else if (type === 'refBy') {
            setMemberData(pre => ({...pre, ReferrerId: i.PartyCode}));
            setRefOpen(false);
        } else if (type === 'provider') {
            setMemberData(pre => ({...pre, ProviderId: i.PartyCode}));
            setProviderOpen(false);
        } else if (type === 'marketing') {
            setMemberData(pre => ({...pre, MarketedId: i.PartyCode}));
            setMarketOpen(false);
        }
        setFields(pre => ({...pre, [type]: { ...pre[type], label: i.Name }}))
    }

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFields(pre => ({...pre, [name]: { ...pre[name], label: value, active: true }}));
    }    

    const compDetail = user.UserCompList || {};
    const compUserDetail = user.UserCompList.UserDetails;

    useEffect(() => {
        if (editId) return;
        let role = {};
        if (user.UserLevelSeq === fields.marketing.roleLevel) {             // 55
            role = { 
                MarketedId: compUserDetail.SubCode, 
            }
            setFields(pre => ({
                ...pre, 
                marketing: { ...pre.marketing, label: user.UserFullName, active: true },
                sales: { ...pre.sales, label: '', active: true }, 
                refBy: { ...pre.refBy, label: '', active: true }, 
                provider: { ...pre.provider, label: '', active: true }, 
            }))

        } else if (user.UserLevelSeq === fields.sales.roleLevel) {          // 56
            role = {
                UnderDoctId: compUserDetail.SubCode,
                MarketedId: compUserDetail.MarketById,
            }
            setFields(pre => ({
                ...pre, 
                sales: { ...pre.sales, label: user.UserFullName, active: true }, 
                marketing: { ...pre.marketing, label: compUserDetail.MarketByDesc },
                refBy: { ...pre.refBy, label: '', active: true }, 
                provider: { ...pre.provider, label: '', active: true }, 
            }))
        
        } else if (user.UserLevelSeq === fields.refBy.roleLevel) {          // 57
            role = {
                ReferrerId: compUserDetail.SubCode,
                MarketedId: compUserDetail.MarketById,
            }
            setFields(pre => ({
                ...pre, 
                refBy: { ...pre.refBy, label: user.UserFullName, active: true }, 
                marketing: { ...pre.marketing, label: compUserDetail.MarketByDesc }, 
                provider: { ...pre.provider, label: '', active: true }
            }))

        } else if (user.UserLevelSeq === fields.provider.roleLevel) {       // 58
            role = {
                ProviderId: compUserDetail.SubCode,
                MarketedId: compUserDetail.MarketById,
            }
            setFields(pre => ({...pre, 
                provider: { ...pre.provider, label: user.UserFullName, active: true },
                marketing: { ...pre.marketing, label: compUserDetail.MarketByDesc },
            }))
        }
        if (Object.keys(role).length) setMemberData(pre => ({ ...pre, ...role }));
    }, [user, compUserDetail])

    const handleMemberFormSubmit = (e) => {
        e.preventDefault();
        makeAddMemberRequest(memberData);
        console.log(memberData);        
    }

    const makeAddMemberRequest = async (params) => {
        if (params.Mobile && params.Mobile.length < 10) return alert('Please enter a valid Member phone number.')
        if (!params.Age || params.Age === "0") return alert('Please select your Date of birth or enter your Age.')
        dispatch(setAppLoading(true));
        const res = await axios.post(`${baseUrl}/api/member/Post`, params);
        dispatch(setAppLoading(false));
        if (res.data[0] !== 'N') {
            // stringToast('Successfully Updated the member.', { type: 'success' });
            // getMembersList(compCode, user.UserId);
            // modalAction('MEMBER_MODAL', false);
            dispatch(getMembers(compCode, user.UserId, user.MemberId));
            // alert('Successfully Updated the member.')
            toast(<Alert variant="success" title="Updated Successfully" message="The Member has been updated successfully." />, { autoClose: 2000 })
            dispatch(setModal({ name: 'ADD_MEMBER', state: false }))
        } else {
            alert('Something went wrong, try again later.');
        }
    }

    const handleMemberInput = (e) => {
        const { name, value } = e.target;
        setMemberData(pre => ({...pre, [name]: value}));  
    }

    const toggleGender = (item: string) => {
        let female = ['Ms', 'Mrs', 'Miss'];
        if (female.includes(item)) {
            setMemberData(pre => ({...pre, Gender: 105, GenderDesc: 'Female'}));
        } else {
            setMemberData(pre => ({...pre, Gender: 104, GenderDesc: 'Male'}));
        }
    }

    // const getMembersList = async (companyCode, userId) => {
    //     if (!userId) return;
    //     try {      
    //         dispatch(setAppLoading(true));
    //         const res = await axios.get(`${baseUrl}/api/member/Get?UserId=${userId}&CID=${companyCode}`, {});
    //         if (res.data) {
    //         if (selectedMember.MemberId) {
    //             let selectedMember = res.data.AccPartyMemberMasterList.find(i => i.MemberId === selectedMember.MemberId);
    //             // userInfoAction({ MembersList: res.data, selectedMember: selectedMember });
    //             dispatch(setMembers({selectedMember: res.data}))
    //         } else {
    //             // userInfoAction({ MembersList: res.data });
    //         }
    //         }
    //     } catch (error) {
    //         alert('Something went wrong please Refresh or try after some time.');
    //     }
    //     dispatch(setAppLoading(false));
    // }

    return (
        <form className="bg-white lg:rounded-2xl lg:shadow-2xl max-h-[calc(100vh-50px)] overflow-auto" onSubmit={handleMemberFormSubmit}>
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <UserPlus className="h-6 w-6 text-secondary-600" />
              Add Family Member
            </h3>
            <button onClick={() => dispatch(setModal({ name: 'ADD_MEMBER', state: false }))} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <X className="h-5 w-5 text-slate-500" />
            </button>
          </div>

          <div className="p-4 mt-2 lg:p-6 space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">             
                <FormField label="Mobile Number" required>
                    <input name="RegMob1" maxLength={10} type="text" value={memberData.RegMob1} readOnly className="cursor-not-allowed w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" required />
                </FormField>
                <FormField label="Member Mobile Number">
                    <input name="Mobile" maxLength={10} type="text" value={memberData.Mobile} onChange={handleMemberInput} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                </FormField>
                {user.UserLevelSeq === uType.PATIENT.level && <FormField label="Relation" containerClass='col-span-2 md:col-span-1'>
                    <input name="RelationShipWithHolder" type="text" value={memberData.RelationShipWithHolder} onChange={handleMemberInput} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                </FormField>}
            </div>
            <p className="text-sm font-semibold">Personal Information</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">             
                <FormField label="Salutation" required>
                    <Select options={salutations} value={salutations.find((opt) => opt.value === memberData.Salutation) || null} required
                        onChange={(selected) => {setMemberData(pre => ({...pre, Salutation: selected ? selected.value : ""})); toggleGender(selected?.value)}}
                        unstyled placeholder="-Select-" className="react-select-container w-full" classNamePrefix="react-select"
                        getOptionLabel={(option) => option.title}
                        styles={{
                            control: (base, state) => ({
                                ...base,
                                borderWidth: "1px",
                                minHeight:"35px",
                                borderRadius: "8px",
                                padding: "0px 8px",
                                borderColor: state.isFocused ? "#14b8a6" : "#d1d5db", // secondary-500 vs gray-300
                            }),
                            dropdownIndicator: (base, state) => ({
                                ...base,
                                color: state.isFocused ? "#14b8a6" : "#6b7280", // secondary-500 when focused, gray-500 otherwise
                                padding: "0 8px",
                                transition: "transform 0.2s ease",
                                transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : null,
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
                                padding: "0px 4px",
                            }),
                            placeholder: (base) => ({
                                ...base,
                                color: "#9ca3af", 
                            }),
                        }}
                    />
                </FormField>
                <FormField label="Name" required>
                    <input name="MemberName" type="text" value={memberData.MemberName} onChange={handleMemberInput} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" required />
                </FormField>
                <FormField label="Gender" required>
                    <Select options={gender} value={gender.find((opt) => opt.CodeId == memberData.Gender)} onChange={(selected) => setMemberData(pre => ({...pre, Gender: selected?.CodeId, GenderDesc: selected?.Description }))}
                        unstyled placeholder="-Select-" className="react-select-container w-full" classNamePrefix="react-select"
                        getOptionLabel={(option) => option.Description}
                        styles={{
                            control: (base, state) => ({
                                ...base,
                                borderWidth: "1px",
                                minHeight:"35px",
                                borderRadius: "8px",
                                padding: "0px 8px",
                                borderColor: state.isFocused ? "#14b8a6" : "#d1d5db", // secondary-500 vs gray-300
                            }),
                            dropdownIndicator: (base, state) => ({
                                ...base,
                                color: state.isFocused ? "#14b8a6" : "#6b7280", // secondary-500 when focused, gray-500 otherwise
                                padding: "0 8px",
                                transition: "transform 0.2s ease",
                                transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : null,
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
                <FormField label="DOB" required>
                    <Flatpickr required className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" value={memberData.DOB}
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

            <div className="flex gap-4">
                <FormField label="Years" containerClass='flex-1'>
                    <input type="text" maxLength={2} value={memberData.Age} onChange={(e) => handleAgeChange("Age", e.target.value)} className="w-full px-4 py-1 border border-gray-300 rounded-lg bg-gray-50" />
                </FormField>
                <FormField label="Months" containerClass='flex-1'>
                    <input type="text" maxLength={2} value={memberData.AgeMonth} onChange={(e) => handleAgeChange("AgeMonth", e.target.value)} className="w-full px-4 py-1 border border-gray-300 rounded-lg bg-gray-50" />
                </FormField>
                <FormField label="Days" containerClass='flex-1'>
                    <input type="number" maxLength={2} value={memberData.AgeDay} onChange={(e) => handleAgeChange("AgeDay", e.target.value)} className="w-full px-4 py-1 border border-gray-300 rounded-lg bg-gray-50" />
                </FormField>
            </div>
            <p className="text-sm font-semibold">Address Details</p>
            <div className="flex gap-4">
                <FormField label="Address" containerClass='flex-1'>
                    <input type="text" name="Address" value={memberData.Address} onChange={handleMemberInput} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                </FormField>
           
                <FormField label="City" containerClass='flex-1'>
                    <input type="text" name="City" value={memberData.City} onChange={handleMemberInput} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                </FormField>
            </div>
            <div className="flex gap-4">
                <FormField label="State" required containerClass='flex-1'>
                    <Select options={states} value={states.find((opt) => opt.CodeId == memberData.State)} onChange={(selected) => setMemberData(pre => ({...pre, State: selected?.CodeId }))}
                        unstyled placeholder="-Select-" className="react-select-container w-full" classNamePrefix="react-select"
                        getOptionLabel={(option) => option.Description}
                        getOptionValue={(option) => `${option.CodeId}`}
                        styles={{
                            control: (base, state) => ({
                                ...base,
                                borderWidth: "1px",
                                borderRadius: "8px",
                                minHeight:"35px",
                                padding: "0px 8px",
                                borderColor: state.isFocused ? "#14b8a6" : "#d1d5db", 
                            }),
                            dropdownIndicator: (base, state) => ({
                                ...base,
                                color: state.isFocused ? "#14b8a6" : "#6b7280",
                                padding: "0 8px",
                                transition: "transform 0.2s ease",
                                transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : null,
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
          
                <FormField label="Pin Code" required containerClass='flex-1'>
                    <input type="text" maxLength={6} name="Pin" value={memberData.Pin} onChange={handleMemberInput} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" required />
                </FormField>
            </div>

            {user.UserLevelSeq !== uType.PATIENT.level ? <>
                <div className="text-sm font-semibold">Other Details</div>
                <div className="flex gap-4">
                    <FormField label={compDetail.UnderDoctCaption || 'Executive'} containerClass={`flex-1 ${fields.sales.active ? '' : 'pointer-events-none'}`}>
                        <input type="text" name="sales" value={fields.sales.label} onChange={handleInput} onBlur={() => setTimeout(() => {setSalesOpen(false)}, 1000)}  className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                        {salesOpen && <AutoComplete name='search-results' customClass="bg-white rounded-2xl shadow-1 p-1.5" list={selesList.data} isLoading={selesList.loading} setActive={setSalesOpen} cardClick={(i) => selectItem(i, 'sales')} children={<Card_5 />} keyName={''} styles={{zIndex: 1111}} variant={2} />}
                    </FormField>
            
                    <FormField label={compDetail.ReferenceByCaption || 'Partner'} containerClass={`flex-1 ${fields.refBy.active ? '' : 'pointer-events-none'}`}>
                        <input type="text" name="refBy" value={fields.refBy.label} onChange={handleInput} onBlur={() => setTimeout(() => {setRefOpen(false)}, 1000)} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                        {refOpen && <AutoComplete name='search-results' customClass="bg-white rounded-2xl shadow-1 p-1.5" list={refList.data} isLoading={refList.loading} setActive={setRefOpen} cardClick={(i) => selectItem(i, 'refBy')} children={<Card_5 />} keyName={''} styles={{zIndex: 1111}} variant={2} />}
                    </FormField>
                </div>
                <div className="flex gap-4">
                    <FormField label={'Provider'} required={fields.provider.active} containerClass={`flex-1 ${fields.provider.active ? '' : 'pointer-events-none'}`}>
                        <input type="text" name="provider" required={fields.provider.active} value={fields.provider.label} onChange={handleInput} onBlur={() => setTimeout(() => {setProviderOpen(false)}, 1000)} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                        {providerOpen && <AutoComplete name='search-results' customClass="bg-white rounded-2xl shadow-1 p-1.5" list={providerList.data} isLoading={providerList.loading} setActive={setProviderOpen} cardClick={(i) => selectItem(i, 'provider')} children={<Card_5 />} keyName={''} styles={{zIndex: 1111}} variant={2} />}
                    </FormField>
            
                    <FormField label={compDetail.MarketedByCaption || 'Business Executive'} required={fields.marketing.active} containerClass={`flex-1 ${fields.marketing.active ? '' : 'pointer-events-none'}`}>
                        <input type="text" name="marketing" required={fields.marketing.active} value={fields.marketing.label} onChange={handleInput} onBlur={() => setTimeout(() => {setMarketOpen(false)}, 1000)} className="w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary-500" />
                        {marketOpen && <AutoComplete name='search-results' customClass="bg-white rounded-2xl shadow-1 p-1.5" list={marketList.data} isLoading={marketList.loading} setActive={setMarketOpen} cardClick={(i) => selectItem(i, 'marketing')} children={<Card_5 />} keyName={''} styles={{zIndex: 1111}} variant={2} />}
                    </FormField>
                </div>
            </> : ''}
          </div>

          <div className="px-6 py-3 border-t border-slate-200 flex items-center justify-end gap-3 sticky bottom-0 left-0 bg-white">
            <button type="button" onClick={() => dispatch(setModal({ name: 'ADD_MEMBER', state: false }))} className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2">
              <Check className="h-4 w-4" />
              {editId ? 'Update' : 'Add'} Member
            </button>
          </div>
        </form>
    );
}

export default AddMember;



export const useListFetch = (url: string, compCode: string, searchQuery: string, time = 500) => {
    const [isOpen, setOpen] = useState(false); 
    const [list, setList] = useState({loading: false, data: [], err: {status: false, msg: ''}});

    useEffect(() => {
        const controller = new AbortController();
        const getList = async (compId: string, query: string) => {                      
            if (!compId) return alert('no companyCode received');     
            if (query.length < 2) return;     
            setOpen(true);                    
            const res = await getFrom(url, {}, setList);
            if (res) {                                                                   
                setList(res);
            } else {
                console.log('No data received');
            }
        }  
        const timer = setTimeout(() => {
            getList(compCode, searchQuery);                                              
        }, time);
        return () => {
            clearTimeout(timer)
            controller.abort()
        };
    }, [searchQuery, compCode])   

    return [isOpen, setOpen, list, setList];
    
}