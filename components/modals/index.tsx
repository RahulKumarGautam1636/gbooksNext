'use client';
import { RootState } from "@/store/store";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useDispatch, useSelector } from "react-redux";
import { wait } from "../utils";
import BookOPD from "@/modules/opd/BookAppn";
import { setModal } from "@/store/slices/slices";
import AddMember from "./addMember";
import BookTest from "@/modules/opd/BookTest";
import PrescriptionUpload from "./presc";
import SelectMember from "./memberSelect";
// import TableStatus from "@/modules/hospitality/tables";
import { X } from "lucide-react";

const CommonModals = () => {
  return (
    <>
      <MyModal name='BOOK_OPD' classes='lg:py-10' containerClass={'w-full max-w-[41rem]'} child={<BookOPD />} />
      <MyModal name='BOOK_TEST' classes='lg:py-10' containerClass={'w-full max-w-[41rem]'} child={<BookTest />} />
      <MyModal name='MEMBERS' classes='lg:py-10' containerClass={'w-full max-w-[40rem] bg-white p-4 lg:rounded-xl'} child={<SelectMember />} closeIcon closeIconClass='top-6 right-6' />
      <MyModal name='ADD_MEMBER' classes='lg:py-10' containerClass={'w-full max-w-[55rem]'} child={<AddMember />} />
      <MyModal name='PRESC' classes='lg:py-10' containerClass={'w-full max-w-[60rem]'} child={<PrescriptionUpload />} />
      {/* <MyModal name='TABLE_SELECTION' classes='lg:py-10' containerClass={'w-full max-w-[60rem]'} child={<TableStatus />} /> */}
    </>
  )
}

export default CommonModals;


export const MyModal = ({ handleClose, name, classes, fullScreen, mobileFullScreen, child, isStatic, width='', closeIcon=false, interval=null, styles, containerClass, isActive, closeIconClass='top-4 right-4' }: any) => {
  const modalState = useSelector((i: RootState) => i.modals[name]?.state);
  const isOpen = isActive || modalState;
  const dispatch = useDispatch();
  const handleHide = () => {
    if (name === 'local-modal') {               // for local state controlled modals.
      handleClose(false);                        
    } else if (name === 'local-handler') {      // for local/redux state controlled modals with addional line of code to run with modal hide.
      handleClose();                              
    } else {                                    // default for redux state controlled modals.
      dispatch(setModal({ name: name, state: false}));       
    }
  }

  const handleBGClick = () => {
    if (!isStatic) return handleHide();
  }

  useEffect(() => {
    const autoClose = async () => {
      if (interval) {
        await wait(interval); 
        handleHide();
      }
    }
    autoClose();
  },[interval, handleHide])

  if (!isOpen) return null;

  return (
    createPortal(
      <section className={`fixed inset-0 z-100 flex justify-center items-start overflow-auto ${classes}`}>
        {fullScreen ? null : <div className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-30 opacity-50 ${mobileFullScreen && 'hidden md:block'}`} onClick={handleBGClick}></div>}
        <div className={`z-30 relative ${containerClass}`} style={{...styles, maxWidth: width}}>
          {closeIcon && <span onClick={handleHide} className={`absolute cursor-pointer ${closeIconClass}`}><X size={24} /></span>}
          {React.cloneElement(child, { handleClose: handleHide })}
        </div>
      </section>,
      document.body
    )
  )
}

export const AppLoader = () => {
  const isAppLoading = useSelector((i: RootState) => i.isAppLoading)
  if (!isAppLoading) return null;
  return (
    <div className="fixed inset-0 z-[999999] bg-gray-700/50 flex justify-center items-center">
      <Spinner size={4} />
    </div>
  )
}

export const Loader = ({ classes, size, local }: any) => {
  return (
    <div className={`absolute inset-0 flex justify-center items-center ${classes} ${local && 'min-h-[200px] !relative'}`}>
      <Spinner size={size} />
    </div>
  )
}

export const Spinner = ({ size=4 }: any) => {
  return (
    <>
      <style>{`
        .loader-size {
          height: ${size}rem;
          width: ${size}rem;
        }
      `}</style>
      <div role="status">
          <svg aria-hidden="true" className="loader-size inline text-gray-200 animate-spin dark:text-gray-400 fill-primary-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
              <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
          </svg>
          <span className="sr-only">Loading...</span>
      </div>
    </>
  )
}