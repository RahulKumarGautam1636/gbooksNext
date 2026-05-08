// @ts-nocheck
'use client';
import { baseUrl } from "@/constants";
import { setAppLoading, setMembers, setModal } from "@/store/slices/slices";
import { RootState } from "@/store/store"
import axios from "axios";
import { Check, CircleUser, Pencil, IdCard, MapPin, Phone, Plus, User, Users } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { GridLoader } from "../utils";
import { useState } from "react";
import { MyModal } from ".";

const SelectMember = ({ showSelected=true, containerClass='mb-2' }) => {
    const dispatch = useDispatch();
    const { selectedMember, membersList, status, error } = useSelector((i: RootState) => i.members)
    const { selected: selectedCompany } = useSelector((i: RootState) => i.companies)
    const compCode = useSelector((i: RootState) => i.compCode)
    const popupMode = useSelector((i: RootState) => i.modals.MEMBERS.data?.popupMode);
    const handleMemberSelection = async (item, companyCode) => {
        dispatch(setMembers({ selectedMember: item }));
        // if (!item) return;
        // try {
        //     dispatch(setAppLoading(true))
        //     const res = await axios.get(`${baseUrl}/api/member/GetMemberIsDefault?MemberId=${item.MemberId}&CID=${companyCode}`, {});
        //     dispatch(setAppLoading(false))
        //     if (!res.data.MemberId) return alert('Something went wrong. Please try again.');
        //     dispatch(setMembers({ selectedMember: res.data }))
        // } catch (error) {
        //     alert('Something went wrong please try after some time.');
        //     dispatch(setAppLoading(false))
        // }
    }
    return (
        <>
            {/* <div className="bg-slate-50 rounded-lg p-3 mb-1 border border-gray-200">
                <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="h-6 w-6 text-primary-600" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-base font-bold text-slate-900 mb-1">{selectedMember.MemberName}</h3>
                        {selectedMember.UHID && <p className="text-xs text-primary-600 mb-2">UHID: {selectedMember.UHID}</p>}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-2">
                            <div className="flex items-center gap-1">
                                <Phone className="h-3 w-3 text-slate-400" />
                                <span className="text-xs text-slate-700">Phone: +91 {selectedMember.Mobile}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <User className="h-3 w-3 text-slate-400" />
                                <span className="text-xs text-slate-700">Age: {selectedMember.Age} Years</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Users className="h-3 w-3 text-slate-400" />
                                <span className="text-xs text-slate-700">Gender: {selectedMember.GenderDesc}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-slate-400" />
                                <span className="text-xs text-slate-700">Address: {selectedMember.Address}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
            <div className={`${containerClass}`}>
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-base font-bold text-slate-900">Family Members</h3>
                    {popupMode ? null : <button onClick={() => dispatch(setModal({ name: 'ADD_MEMBER', state: true }))} className={`flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-md hover:bg-secondary-700 transition-colors text-xs font-semibold`}>
                        <Plus className="h-3 w-3" />
                        Add New
                    </button>}
                </div>

                <div className="bg-primary-50 rounded-lg border border-primary-200 overflow-auto max-h-[14rem]">
                    <div className={`grid grid-cols-4 px-3 py-2 bg-primary-100 border-b border-primary-200`}>
                        <span className="text-xs font-semibold text-slate-700">Name</span>
                        <span className="text-xs font-semibold text-slate-700 text-center">UHID</span>
                        <span className="text-xs font-semibold text-slate-700 text-right">Age</span>
                        <span className="text-xs font-semibold text-slate-700 text-end">Gender &nbsp;&nbsp;&nbsp;&nbsp;</span>
                    </div>

                    {(() => {
                        if (status === 'loading') {
                            return <GridLoader count={1} classes='h-[80px]' />
                        } else if (error) {
                            return (
                                <div className="py-4 bg-rose-100 text-center w-full">
                                    <p className="text-lg font-semibold text-rose-500">{error}</p>
                                </div>
                            )
                        } else {
                            return membersList.map((member, index) => (
                                <div key={index} className={`grid grid-cols-4 px-2 py-1 border-b border-primary-100 last:border-0 hover:bg-white transition-colors`}>
                                    <div className="flex items-center gap-2" onClick={() => handleMemberSelection(member, selectedCompany.EncCompanyId)}>
                                        <input checked={selectedMember.MemberId === member.MemberId} type="radio" name="familyMember" readOnly className="w-3 h-3 text-secondary-600 border-slate-300 focus:ring-primary-500" />
                                        <div className="">
                                            <div className="text-[0.83rem] text-slate-700 font-medium tracking-tighter">
                                                {member.MemberName}
                                            </div>
                                            <span className="text-[0.6rem] block text-slate-500">{member.Mobile}</span>
                                        </div>
                                    </div>
                                    <span className="text-[0.8rem] text-slate-600 text-center">{member.MPartyCode || '-'}</span>
                                    <span className="text-[0.83rem] text-slate-600 text-right">{member.Age}</span>     {/* {new Date(member.DOB).toLocaleDateString('en-TT')} */}
                                    <span className="text-[0.8rem] text-slate-600 text-right">{member.GenderDesc} &nbsp;&nbsp;                                         
                                        <button className="p-0.5 hover:bg-slate-100 rounded transition-colors" onClick={() => dispatch(setModal({ name: "ADD_MEMBER", state: true, data: { editId: member.MemberId } }))}>
                                            <Pencil size={12} className="text-blue-500" />
                                        </button>
                                    </span>
                                </div>
                            ))
                        }
                    })()}
                </div>
                {showSelected && <UserStatusBar user={selectedMember} />}

                {popupMode ? <div className="mt-2 ml-auto flex gap-4 items-center justify-end">
                <button onClick={() => dispatch(setModal({ name: 'ADD_MEMBER', state: true }))} className={`flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-md hover:bg-secondary-700 transition-colors text-xs font-semibold`}>
                    <Plus className="h-3 w-3" />
                    Add New
                </button>
                <button type="button" onClick={() => dispatch(setModal({ name: 'MEMBERS', state: false }))} className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r to-secondary-500 from-primary-600 text-white rounded-md hover:bg-secondary-700 transition-colors text-xs font-semibold">
                    <Check className="h-3 w-3" /> Close
                </button></div> : null}
            </div>
        </>
    )
}

export default SelectMember;



function UserStatusBar({ user }: any) {
    const compCode = useSelector((i: RootState) => i.compCode);
  return (
        <div className="mt-2">
            <h3 className="text-base font-bold text-slate-900 mb-2">Member Details</h3>
    <div className="bg-slate-50 flex gap-4 w-full p-3 items-center border border-sky-600/15 rounded-lg">
            <div className="mb-auto lg:mb-0 flex-shrink-0 w-14 h-14 rounded-lg bg-blue-100/50 flex items-center justify-center">
                <CircleUser size={30} className="text-sky-500" />
      </div>

      {/* <div className="flex-1">
        <p className="text-gray-900 font-bold text-base mb-1.5">{user.MemberName}</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          <div className="flex items-center gap-1.5 text-gray-600 text-[0.83rem]">
            <span className="whitespace-nowrap">Phone : </span>{user.Mobile}
          </div>
          <div className="flex items-center gap-1.5 text-gray-600 text-[0.83rem]">

            <span className="whitespace-nowrap">Age : </span>{user.Age}
          </div>
          <div className="flex items-center gap-1.5 text-gray-600 text-[0.83rem]">
            <span className="whitespace-nowrap">Gender : </span>{user.GenderDesc}
          </div>
          <div className="flex items-center gap-1.5 text-gray-600 text-[0.83rem]">
            <span className="whitespace-nowrap">Address : </span>{user.Address}
          </div>
        </div>
      </div> */}

      <div className="flex-1">
        <p className="text-gray-900 font-bold text-base mb-1.5">{user.MemberName}</p>
        <div className="flex flex-col lg:flex-row flex-wrap gap-x-10 gap-y-1">
            <div className="flex gap-1.5 text-gray-600 text-[0.83rem]">
                <span className="whitespace-nowrap text-black">Phone : </span>{user.Mobile}
            </div>
            <div className="flex gap-1.5 text-gray-600 text-[0.83rem]">
                <span className="whitespace-nowrap text-black">DOB : </span>{new Date(user.DOB).toLocaleDateString('en-TT')}
            </div>
            <div className="flex gap-1.5 text-gray-600 text-[0.83rem]">
                <span className="whitespace-nowrap text-black">Gender : </span>{user.GenderDesc}
            </div>
            <div className="flex gap-1.5 text-gray-600 text-[0.83rem]">
                <span className="whitespace-nowrap text-black">Address : </span>{user.Address}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}