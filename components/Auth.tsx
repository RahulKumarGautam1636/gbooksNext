'use client';
import { useEffect, useState } from "react";
import axios from "axios";
import qs from 'query-string';
import { decrypt, uType } from "./utils";
import { Spinner } from "./modals";
import { InactiveWarningCard } from "./cards";
import { baseUrl } from "@/constants";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { setLogin, setModal, setUser } from "@/store/slices/slices";
import { validRegType } from "./init";


const Authentication = () => {

  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const compCode = useSelector((i: RootState) => i.compCode)
//   const vType = useSelector((i: RootState) => i.company.vType)
    
  useEffect(() => {
    autoLogin(compCode);
  }, [compCode])

//   const queryString = qs.parse(window.location.search, { ignoreQueryPrefix: true, decode: false });

  function autoLogin(companyCode: string) {
    let user = {};

    // if (queryString.slugKey) {
    //   let slug = decrypt(queryString.slugKey);
    //   if (!slug) return alert('Something went wrong, unable to log you in.');
    //   localStorage.setItem('userLoginData', queryString.slugKey);
    //   user = slug
    // } else {
      user = decrypt(localStorage.getItem('userLoginData'));
    // }

    if (companyCode !== '') {
      if (user) {
        compareCompCodes(companyCode, user); 
      } else {
        console.log('Prepare Fresh Login');
        handleNewUser()
      }
    } else {
      console.log('No root compcode found');
      saveAndLoginUser(user);
    }
  }
  function compareCompCodes(currCompCode: string, user: any) {              
    if (currCompCode === user.compCode) {
      saveAndLoginUser(user);
      return;
    }
    console.log('Company code Mismatch.');
    handleNewUser();
  }

  const saveAndLoginUser = (savedData: any) => {
    if (savedData && savedData.phone) {
      console.log('Logging you in! Please wait.');   
      makeLoginRequest({ phone: savedData.phone, password: savedData.password, companyCode: savedData.compCode });   
    } else {
      handleNewUser();    
    }
  }

  const makeLoginRequest = async (params: any) => {
    const body = { UserName: params.phone, UserPassword: params.password, EncCompanyId: params.companyCode };
    console.log(body);
    let res;
    try {        
        setLoading(true);
        res = await axios.post(`${baseUrl}/api/UserAuth/CheckCompLogin`, body);
        setLoading(false);
    } catch (error) {
        setLoading(false)
        alert("Can't log you in, some error occured.");
        return;
    }
    
    const data = res.data[0];
    // let appBusinessType = globalData.businessType.CodeValue;     
    // if (res.data.BusinessType !== appBusinessType) return alert('You are not Allowed to log in.');       // BLOCK LOGIN IF MISMATCH FOUND  

    if (!validRegType(data.UserRegTypeId, false)) return;      // don't check in OPD module.

    if (data.Remarks === 'INVALID') {
      console.log('The username or password is incorrect.');
      handleNewUser();
    } else if (!validRegType(data.UserRegTypeId)) {
      return;
    } else if (data.Remarks === 'NOTINCOMPANY') {
      console.log('Not Registered in this company.')
      handleNewUser();
    } else if (data.Remarks === 'INACTIVE') {
        alert('User Not Activated.')
    //   toast(<InactiveWarningCard />, { position: "top-center", autoClose: false, closeButton: false, className: 'product-toast' });
    } else if (data.UserId) {
      let userData = { ...data, UserCompList: data?.UserCompList[0] };
      dispatch(setUser(userData));
      dispatch(setModal({name: "LOGIN", state: false, data: { type: uType.PATIENT }}))
      dispatch(setLogin(true));
    }
  }

  const handleNewUser = () => {
    dispatch(setLogin(false));
    // if (vType === 'RESTAURANT') { 
    //   history.push('/login');
    // }
  }

  if (loading) {
    return (
        <div className="fixed inset-0 z-[999999] bg-gray-700/50 flex justify-center items-center">
            <Spinner size={4} />
        </div>
    )
  }
  return null;
}
  
export default Authentication;
