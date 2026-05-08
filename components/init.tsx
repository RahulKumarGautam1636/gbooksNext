// @ts-nocheck
'use client';
import { useDispatch, useSelector } from "react-redux";
import { getCompanies, getDepartments, getMembers, getCompanyDetails, getProducts, getCategories, addToCart, dumpCart, removeFromCart, setModal, setBusinessType, setLocation, getMenuPermissions, setMemberCard } from "../store/slices/slices";
import { useEffect, useRef } from "react";
import store, { RootState } from "../store/store";
import { defaultId, ePharmaId, TAKE_HOME_ID, XYZ_ID, srcUrl, baseUrl } from "@/constants";
import { useFetch } from "./utils";
import { Link, useSearchParams } from "@/lib/router";
import axios from "axios";
import { ShoppingCart } from "lucide-react";

const Init = () => {

    
    const user = useSelector((state: any) => state.user);
    const dispatch = useDispatch();
    const compCode = useSelector((state: RootState) => state.compCode);
    const isLoggedIn = useSelector((state: RootState) => state.isLoggedIn);
    const compInfo = useSelector((state: RootState) => state.company.info);
    const { selected } = useSelector((state: RootState) => state.companies);
    const vType = useSelector((state: RootState) => state.company.vType);
    const userRegType = useSelector((state: RootState) => state.appData.userRegType);
    const { location } = useSelector((state: RootState) => state.appData);
    const locationId = location.LocationId;
    const searchParams = useSearchParams()[0]
    const task = searchParams.get("task"); 
    const cart = useSelector((i: RootState) => i.cart);
    const cartLength = Object.values(cart).length;

    useEffect(() => {
      if (task === 'sc') {
        // navigate('/investigation')
        if (isLoggedIn) {
          dispatch(setModal({name: 'SAMPLE_COLLECTION', state: true, data: { sampleCollection: true }}))
        } else {
          dispatch(setModal({name: 'LOGIN', state: true}))
        }
      } else if (task === 'lg' && !isLoggedIn) {
        dispatch(setModal({name: 'LOGIN', state: true}))
      }
    },[isLoggedIn]) 

    useDocumentTitle(compInfo.COMPNAME);

    useEffect(() => {
        // if (!isLoggedIn) return;
        if (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT') {
          dispatch(setModal({ name: "TABLE_SELECTION", state: true }))
        }
    }, [isLoggedIn, vType])

    useEffect(() => {
        dispatch(getCompanyDetails({ compCode: compCode, locationId: locationId }))
    }, [compCode, locationId])

    useEffect(() => {
        dispatch(getCompanies({ companyCode: compCode, userId: user.UserId || 0 }));
        dispatch(getMembers(compCode, user.UserId, user.MemberId));
    }, [user.UserId, compCode])

    useEffect(() => {
        if (!selected.EncCompanyId) return;
        dispatch(getDepartments({ companyCode: selected.EncCompanyId }));
    }, [selected.EncCompanyId])

    useEffect(() => {
        if (!selected.CompanyId) return;
        dispatch(getMenuPermissions({ companyCode: selected.CompanyId }));
    }, [selected.CompanyId])

    useEffect(() => {
        dispatch(getCategories({ compCode: compCode, locationId: locationId }));
    }, [compCode, locationId])

    useEffect(() => {
        if (!vType || vType === 'ErpHospital') return;
        dispatch(getProducts({ compCode: compCode, locationId: locationId }));
    }, [compCode, locationId, vType])

    // useEffect(() => {
    //     if ((vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT') || globalData.userRegType.CodeValue === 'Retailer' || vType === 'rent' || vType === 'agro' || vType === 'garments') {
    //         globalDataAction({prescription: { required: false, patient: { docName: '', docAddress: '' }}});
    //     } else {
    //         globalDataAction({prescription: { required: true, patient: { docName: '', docAddress: '' }}});
    //     }
    // },[vType, globalData.userRegType.CodeValue, globalDataAction])

    const compBusinessTypes = useFetch(`${baseUrl}/api/Values/GetMstAllMaster?CID=${compInfo.CompanyId}&type=BUSINESSTYPE&P1=0`, compInfo.CompanyId)[0];

    useEffect(() => {
      if (vType === 'ErpPharma' || vType === 'agro' || vType === 'ErpManufacturing') {        
          let userBusinessType;
          if (userRegType.CodeValue === 'Retailer') {
              userBusinessType = compBusinessTypes.find(i => i.CodeValue === 'B2B');
          } else {
              userBusinessType = compBusinessTypes.find(i => i.CodeValue === 'B2C');
          }
          if (!userBusinessType) return;
          dispatch(setBusinessType({ Description: userBusinessType.Description, CodeId: userBusinessType.CodeId, CodeValue: userBusinessType.CodeValue }));
          dispatch(setLocation({LocationId: 0}));
      }
      // localStorage.removeItem(`userLocation_${compCode}`);
    },[compBusinessTypes, userRegType.CodeValue, vType])

    useEffect(() => {
        const getMembershipCards = async (companyId: any, userPartyCode: any) => {
            if (!companyId) return console.log('no companyCode received');
            if (!userPartyCode) return console.log('no Loc Id received');
            const res = await axios.get(`${baseUrl}/api/item/GetMemberCardDetails?CID=${companyId}&PartyCode=${userPartyCode}&ItemCode=CardCategory`);
            if (res) {
                const cardData = res.data.PartyMasterObj
                dispatch(setMemberCard(({ Name: cardData?.Name, AgreementType: cardData?.AgreementType, CableCardNo: cardData?.CableCardNo, DeActivateFromDate: cardData?.DeActivateFromDate, DeActivateToDate: cardData?.DeActivateToDate })));
            }
        }
        getMembershipCards(compCode, user.PartyCode);
    }, [compCode, user.PartyCode]);


    return (
      <>
        <UseFavicon LogoUrl={compInfo.LogoUrl} />
        {cartLength ? <Link to={'/cart'} className="ml-2 mr-4 fixed bottom-5 right-5 z-30 bg-gradient-to-r to-orange-500 from-red-600 text-white shadow-1 rounded-full p-4 hidden lg:block">
            <ShoppingCart size={28} />
            {cartLength ? <span className='absolute top-0 right-0 p-1 bg-blue-500 rounded-full h-4 w-4 flex items-center justify-center'>
            <p className='text-xs text-white'>{cartLength}</p>
            </span> : null}
        </Link> : null}
      </>

    )
}

export default Init;


export const UseFavicon = ({ LogoUrl }: any) => {
  useEffect(() => {
    const el = document.createElement('link');
    el.rel = 'icon';
    el.href = `${srcUrl}/Content/CompanyLogo/${LogoUrl}`;
    el.async = true;
    document.head.appendChild(el);
    return () => {
      document.head.removeChild(el);
    };
  }, [LogoUrl]);    
  return;
};

export const useDocumentTitle = (title: string, prevailOnUnmount = false) => {      
  const defaultTitle = useRef(typeof document !== 'undefined' ? document.title : '');

  useEffect(() => {
    document.title = title || 'Loading..';
  }, [title]);

  useEffect(() => () => {
    if (!prevailOnUnmount) {
      document.title = defaultTitle.current;
    }
  }, [prevailOnUnmount])
}


export const validRegType = (UserRegTypeId: number, warn=true) => {     // Placing this in utils file triggering redux circular reference error.
  const vType = store.getState().company.vType;
  let userRegTypeId = store.getState().appData.userRegType.CodeId; 
  if (vType && vType !== 'ErpPharma') return true;
  if (UserRegTypeId === userRegTypeId) {
    return true;
  } else {
    if (warn) alert('You are not Allowed to log in.');       
    return false; 
  }
}

export const getFallbackImg = () => {
  let { compCode } = store.getState();
  let companies = {
    [defaultId]: 'no-image.png',
    [ePharmaId]: 'ePharma-no-image.png',
    [TAKE_HOME_ID]: 'takeHome-no-image.png',
    [XYZ_ID]: 'no-image.png',
  }
  let imgUrl = companies[compCode] ? companies[compCode] : 'no-image.png';

  return `/img/pharmacy/fallback/${imgUrl}`;
}

// DUPLICATE CODE EXIST IN components/utils/pharmacy.tsx both are exactly same and safe to remove from one place.

export const add2Cart = (isAdded, data, computeWithPackSize, dispatch, count=1) => {
  if (data.Category === 24856) return alert('As Government Norms this Product is not to be sold Online - Contact with Service Provider for buying this product.');
  const state = store.getState();
  const location = state.appData.location;
  const locationId = location.LocationId;
  if (!locationId) return alert('Please choose a Location.');
  if (isAdded) return dispatch(removeFromCart(data.LocationItemId));
  dispatch(addToCart({...data, ...computeWithPackSize(), count: count})); 
  // let productToastData = { msg: 'Added to Cart', product: {name: data.Description, price: computeWithPackSize().SRate}, button: {text: 'Visit Cart', link: '/cartPage'} };
  // productToast(productToastData);
}

export const buyNow = (dispatch, data, navigate, computeWithPackSize, ) => {
  const state = store.getState();
  const locationId = state.appData.location.LocationId;
  if (!locationId) return alert('Please choose a Location.');
  dispatch(dumpCart());
  dispatch(addToCart({...data, ...computeWithPackSize(), count: 1})); 
  navigate('/checkout');
}

export const computeWithPackSize = (data, activePackSize, vType) => {      
  if (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT') return data;
  if (!activePackSize) {
      return data;     // { ItemMRP: data.ItemMRP, SRate: data.SRate, StockQty: data.StockQty, DiscountPer: data.DiscountPer, PackSizeId: data.PackSizeId };
  } else {
    if (activePackSize.MRP) {
      return { ...data, ItemMRP: activePackSize.MRP, SRate: activePackSize.SRate, StockQty: activePackSize.StockQty, DiscountPer: activePackSize.MRPDisPer, PackSizeId: activePackSize.CodeId, PTR: activePackSize.PTR };  
    } else {
      return data;     // { ItemMRP: data.ItemMRP, SRate: data.SRate, StockQty: data.StockQty, DiscountPer: data.DiscountPer, PackSizeId: data.PackSizeId };
    }
  }
} 