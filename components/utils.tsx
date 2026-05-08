// @ts-nocheck
'use client';
import { baseUrl, TAKE_HOME_ID } from "@/constants";
import { addToCart, dumpCart, removeFromCart, setMobile, setModal, setUserRegType } from "@/store/slices/slices";
import store, { RootState } from "@/store/store";
import axios, { GenericAbortSignal } from "axios";
import { Calendar, CheckCircle, ChevronLeft, ChevronRight, Circle, Minus, Plus, ShieldCheck } from "lucide-react";
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from "react-redux";
import CryptoJS from 'crypto-js';
import { Loader, Spinner } from "./modals";
import { Link, useLocation, useNavigate } from "@/lib/router";
import { add2Cart, computeWithPackSize, getFallbackImg } from "./init";
import Slider from 'react-slick';

export const getQueryParams = (param: string): string | undefined => {
  if (typeof window === 'undefined') return undefined;
  return new URLSearchParams(window.location.search).get(param) ?? undefined;
};

export const getFrom = async (queryUrl: any, params: any, setStateName: any, signal?: GenericAbortSignal) => {
  
  setStateName((preValue: any) => {
    return {...preValue, loading: true};
  })
  try {
    const res = await axios.get(queryUrl, { params: params, signal: signal });
    if (res.status === 200) {
      return {loading: false, data: res.data, err: {status: false, msg: ''}};
    } else if (res.status === 500) {
      setStateName((preValue: any) => {
        return {...preValue, loading: false, err: {status: true, msg: res.status}};
      })
      return false;
    }
  } catch (error: any) {
    console.log(error);
    if (error.code === 'ERR_CANCELED') return false;           // return early if request aborted to prevent loading: false.
    setStateName((preValue: any) => {
      return {...preValue, loading: false, err: {status: true, msg: error.message}};
    })
    return false;
  }
}


export const ListLoader = ({ classes='h-[91px]', count=4, containerClass='gap-3 mb-6' }) => {
  return (
    <div className={`flex flex-column justify-between overflow-hidden ${containerClass}`}>
      {Array.from(Array(count).keys()).map(i => (<div className={`${classes} w-full skeleton-box`} key={i}></div>))}
    </div>
  )
}

export const GridLoader = ({ classes='h-[140px]', count=6, containerClass='gap-3 mb-6', type='list' }) => {
  return (
    <div className={`flex justify-between overflow-hidden ${type === 'list' ? 'flex-col' : ''} ${containerClass}`}>
      {Array.from(Array(count).keys()).map(i => (<div className={`${type === 'list' ? '' : 'flex-1'} ${classes} skeleton-box`} key={i}></div>))}
    </div>
  )
}


export const NoContent = ({ label='No Items Found.', imgClass='h-[130]', textClass='text-gray-500', containerClass='py-3 px-6', text }: any) => {
  
  if (text) {
    return (
      <div className={`py-4 bg-rose-100 rounded-xl text-center w-full ${containerClass}`}>
        <p className={`text-lg font-semibold text-rose-500 ${textClass}`}>{text}</p>
      </div>
    )
  }
  return (
    <div className={`justify-center items-center flex-col flex ${containerClass}`}>
      <img className={`max-w-[20rem] ${imgClass}`} src={'/img/no_content.png'} />
      <p className={`font-bold mt-6 text-xl ${textClass}`}>{label}</p>
    </div>
  )
}

export const getRequiredFields = (list=[]) => {
  return list.map((i: any) => ({ 
    PTR: i.PTR,
    AutoId: i.AutoId,
    Category: i.Category, 
    CategoryName: i.CategoryName, 
    SubCategoryId: i.SubCategoryId,
    CompanyId: i.CompanyId,
    Description: i.Description, 
    DepartmentId: i.DepartmentId,
    Discount: i.Discount,
    DiscountPer: i.DiscountPer,
    EXPDate: i.EXPDate,
    ItemId: i.ItemId, 
    ItemMRP: i.ItemMRP, 
    PackSizeId: i.PackSizeId,
    ItemPackSizeList: i.ItemPackSizeList, 
    SRate: i.SRate, 
    StockQty: i.StockQty, 
    GroupName: i.GroupName, 
    Parent: i.Parent, 
    ParentDesc: i.ParentDesc, 
    Technicalname: i.Technicalname,
    sv_CostId: i.sv_CostId, 
    itemmstr: i.itemmstr, 
    LocationId: i.LocationId, 
    ManufacturBY: i.ManufacturBY,
    Unit: i.Unit,
    UnitName: i.UnitName,
    IsVisible: i.IsVisible, 
    ItemCode: i.ItemCode, 
    ItemImageURL: i.ItemImageURL,    
    CGST: i.CGST,
    SGST: i.SGST,
    IGST: i.IGST, 
    CGSTRATE: i.CGSTRATE, 
    SGSTRATE: i.SGSTRATE,
    IGSTRATE: i.IGSTRATE, 
    Specification: i.Specification || '', 

    LocationName: i.LocationName || '',
    LocationItemId: i.LocationItemId,
    count: 1,
  }));
}

export const getCategoryRequiredFieldsOnly = (list) => {

  return list.map(i => ({ 
    Parent: i.Parent,
    ParentDesc: i.ParentDesc,
    Text: i.ParentDesc,
    Value: String(i.Parent),
    ImageURL: i.ImageURL
  }));
}

export const num = (n: any) => n ? parseFloat(n.toFixed(2)) : 0;

export const createDate = (days: any, months: any, years: any) => {
  var date = new Date(); 
  date.setDate(date.getDate() - days);
  date.setMonth(date.getMonth() - months);
  date.setFullYear(date.getFullYear() - years);  
  return date.toLocaleDateString('en-TT');
  // return date.toISOString().substr(0, 10);    
}

export const getDuration = (date: any) => {

  // let [byears, bmonths, bdays] = date ? date.split('-') : new Date().toLocaleDateString('en-CA').split('-');
  // let [years, months, days] = new Date().toLocaleDateString('en-CA').split('-');
  let [bdays, bmonths, byears] = date ? date.split('/') : new Date().toLocaleDateString('en-TT').split('/');
  let [days, months, years] = new Date().toLocaleDateString('en-TT').split('/');
  
  var by = Number.parseFloat(byears),
      bm = Number.parseFloat(bmonths),
      bd = Number.parseFloat(bdays),
      ty = Number.parseFloat(years),
      tm = Number.parseFloat(months),
      td = Number.parseFloat(days);

  if (td < bd) {
    days = (td - bd + 30);
    tm = tm - 1;
  } else {
    days = (td - bd);
  }

  if (tm < bm) {
    months = (tm - bm + 12);
    ty = ty - 1;
  } else {
    months = (tm - bm)
  }
  years = (ty - by);
  return { 
    years: years ? years : 0,
    months: months ? months : 0,
    days: days ? days : 0 
  }
}

export const formatted = (date: string) => {
  if (!date) return;
  let formattedDate = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long'
  }).format(new Date(date));
  return formattedDate;
}

// export const add2Cart = (isAdded, data, computeWithPackSize, dispatch, count=1) => {
//   if (data.Category === 24856) return alert('As Government Norms this Product is not to be sold Online - Contact with Service Provider for buying this product.');
//   const state = store.getState();
//   const locationId = state.appData.location.LocationId;
//   if (!locationId) return alert('Please choose a Location.');
//   if (isAdded) return dispatch(removeFromCart(data.LocationItemId));
//   dispatch(addToCart({...data, ...computeWithPackSize(), count: count})); 
//   // let productToastData = { msg: 'Added to Cart', product: {name: data.Description, price: computeWithPackSize().SRate}, button: {text: 'Visit Cart', link: '/cartPage'} };
//   // productToast(productToastData);
// }

// export const buyNow = (dispatch, data, router, computeWithPackSize, ) => {
//   const state = store.getState();
//   const locationId = state.appData.location.LocationId;
//   if (!locationId) return alert('Please choose a Location.');
//   dispatch(dumpCart());
//   dispatch(addToCart({...data, ...computeWithPackSize(), count: 1})); 
//   router.push('/checkout');
// }

// export const computeWithPackSize = (data, activePackSize, vType) => {      
//   if (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT') return data;
//   if (!activePackSize) {
//       return data;     // { ItemMRP: data.ItemMRP, SRate: data.SRate, StockQty: data.StockQty, DiscountPer: data.DiscountPer, PackSizeId: data.PackSizeId };
//   } else {
//     if (activePackSize.MRP) {
//       return { ItemMRP: activePackSize.MRP, SRate: activePackSize.SRate, StockQty: activePackSize.StockQty, DiscountPer: activePackSize.MRPDisPer, PackSizeId: activePackSize.CodeId, PTR: activePackSize.PTR };  
//     } else {
//       return data;     // { ItemMRP: data.ItemMRP, SRate: data.SRate, StockQty: data.StockQty, DiscountPer: data.DiscountPer, PackSizeId: data.PackSizeId };
//     }
//   }
// } 


// export const ProductCard = ({ data, width='100%', type='grid', parent='' }) => {

//   // const compCode = useSelector((i: RootState) => i.compCode);
//   // const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
//   const { vType } = useSelector((i: RootState) => i.company);
//   const isAdded = useSelector((i: RootState) => Object.values(i.cart).some((x : any) => x.LocationItemId === data.LocationItemId));
//   // const isAdded = Object.values(cart).find((i: any) => i.LocationItemId === data.LocationItemId)

//   const [activePackSize, setPackSize] = useState('');
//   const router = useRouter();
//   const dispatch = useDispatch();

//   // console.log(`Product card --------------------------- ${parent}`);

//   useEffect(() => {
// 		const packSizeList = data.ItemPackSizeList;
// 		if (packSizeList && packSizeList?.length) {
// 			const firstSizeId = packSizeList[0];
// 			setPackSize(firstSizeId);
// 		} else {
// 			setPackSize('');
// 		}
// 	},[data])

//   const handlePackSize = (i) => {
// 		if (i.CodeId === packSize().PackSizeId) return;
// 		setPackSize(i);
// 	}

//   const packSize = () => {      
//     return computeWithPackSize(data, activePackSize, vType);
//   }

//   const packSizeList = data.ItemPackSizeList?.map(i => (
//     <TouchableOpacity onPress={() => handlePackSize(i)} key={i.CodeId} className={`px-3 py-[0.4rem] shadow-sm rounded-xl mt-2 ${i.CodeId === packSize().PackSizeId ? 'bg-primary-50' : 'bg-slate-100'}`} >
//       <Text className={`text-[0.8rem] ${i.CodeId === packSize().PackSizeId ? 'text-primary-600' : 'text-gray-700'}`}>{i.Description}</Text>
//     </TouchableOpacity>
//   ));

//   const handleAdd = (e) => {
//     e.stopPropagation();
//     add2Cart(isAdded, data, packSize, dispatch);
//   }

//   // const handleBuyNow = () => {
//   //   buyNow(data, packSize, dispatch, router);
//   // }

//   if (type === 'grid') {
//     return (
//       <TouchableOpacity onPress={() => router.push(`/shop/product/${data.ItemId}`)} style={{width: width }}>
//         <View className={`items-start bg-white p-4 border border-gray-100 w-full`}>
//           <View className='items-center justify-center w-full p-4 rounded-xl bg-gray-100 border border-gray-100'>
//             <Image className='shadow-sm' resizeMode='contain' source={{uri: data.ItemImageURL}} style={{ width: '100%', height: 140 }} />
//           </View>
//           <View className='flex-1 items-start mt-3'>
//             <Text className="text-[1rem] font-semibold text-gray-900 mb-2">{data.Description.slice(0, 20)}</Text>
//             <View className='flex-row gap-4'>
//               <Text className="text-[0.92rem] font-semibold text-sky-600">₹ {packSize().SRate}</Text>
//               <Text className="text-[0.75rem] mt-[2px] font-medium text-rose-500 mb-2 line-through">₹ {packSize().ItemMRP}</Text>
//             </View>
//             {/* <Text className="text-[0.8rem] font-medium text-rose-500 mb-2">In Stock</Text> */}
//             {packSize().StockQty ? 
//             <Text className="text-[0.85rem] font-semibold text-green-700 mb-1">In Stock</Text>
//             :
//             <Text className="text-[0.85rem] font-semibold text-orange-500 mb-1">Out of Stock</Text>}
//             <View className='justify-between flex-row items-center w-full'>
//               {packSizeList}
//               <TouchableOpacity onPress={handleAdd}>
//                 <Ionicons name={`cart${isAdded ? '' : '-outline'}`} className='mt-2' size={22} color='#0ea5e9' />
//               </TouchableOpacity>
//             </View>
//             {data.Category === 24856 ? <Text className="text-[0.75rem] font-semibold text-rose-700 mt-2">FOR SALE OVER COUNTER ONLY</Text> : null}
//           </View>
//         </View>
//       </TouchableOpacity>
//     )
//   } else {
//     return (
//       <TouchableOpacity onPress={() => router.push(`/shop/product/${data.ItemId}`)} style={{width: width }}>
//         <View className={`flex-row items-start bg-white p-4 border border-gray-100 w-full gap-4`}>
//           <View className='items-center justify-center p-3 rounded-xl bg-gray-100 border border-gray-100'>
//             <Image className='shadow-sm' resizeMode='contain' source={{uri: data.ItemImageURL}} style={{ width: 90, height: 90 }} />
//           </View>
//           <View className='flex-1 items-start gap-[2px]'>
//             <Text className="text-[1rem] font-semibold text-gray-900 mb-2">{data.Description.slice(0, 20)}</Text>
//             <View className='flex-row gap-4'>
//               <Text className="text-[0.92rem] font-semibold text-sky-600">₹ {packSize().SRate}</Text>
//               <Text className="text-[0.75rem] mt-[2px] font-medium text-rose-500 mb-2 line-through">₹ {packSize().ItemMRP}</Text>
//             </View>
//             {packSize().StockQty ? 
//             <Text className="text-[0.92rem] font-semibold text-green-700 mb-1">In Stock</Text>
//             :
//             <Text className="text-[0.92rem] font-semibold text-orange-500 mb-1">Out of Stock</Text>}
//             {/* <Text className="text-[0.8rem] font-medium text-rose-500 mb-2">In Stock</Text> */}
//             <View className='justify-between flex-row items-center w-full'>
//               {packSizeList}
//               <TouchableOpacity onPress={handleAdd}>
//                 <Ionicons name={`cart${isAdded ? '' : '-outline'}`} className='mt-2' size={22} color='#0ea5e9' />
//               </TouchableOpacity>
//             </View>
//             {data.Category === 24856 ? <Text className="text-[0.75rem] font-semibold text-rose-700 mt-2">FOR SALE OVER COUNTER ONLY</Text> : null}
//           </View>
//         </View>
//       </TouchableOpacity>
//     )
//   }
// }

export const escape = (str: string) => ({ swap: str.replace('&', '-'), unswap: str.replace('-', '&') });      // swap and unswap the & char with - to escape the url interference due to & character.

// export const CatCard = ({ data, classes, styles }: any) => {
//   return (
//     // <Link href={`/shop/filters/?brands=Abbott India Limited,Alcon Laboratories(India) Pvt. Ltd.&catVal=23485,23501&head=Pharmacy&hideOutStock=Y&page=1&query=tab&sortBy=NameASC&subCatVal=`}>
//     <Link href={`/shop/filters/?head=${escape(data.ParentDesc).swap}&catVal=${data.Parent}&page=1`} className={classes} style={styles}>
//       <View className={`items-center bg-white rounded-xl shadow-sm border-b border-gray-200 overflow-hidden w-full h-full`}>
//         <Image className='' source={{uri: data.ImageURL}} style={{ width: 135, height: 100 }} />
//         <Text className="text-sm text-gray-600 border-t w-full text-center border-gray-100 py-2">{data.ParentDesc}</Text>
//       </View>
//     </Link>
//   )
// }

// export const CartCard = ({ data }: any) => {
//   const dispatch = useDispatch();
//   const activeItem = data.ItemPackSizeList.find((i: any) => i.CodeId === data.PackSizeId);
//   const activePackSize = activeItem ? activeItem.Description : 'N/A';
//   return (
//     <View key={data.LocationItemId} className="flex-row items-center bg-white rounded-3xl p-4 shadow-sm border-b border-gray-200">
//       <Image source={{ uri: data.ItemImageURL }} className="w-[5.5rem] h-[5.9rem] rounded-2xl border border-gray-100 mr-4" resizeMode="cover" />
//       <View className="flex-1">
//           <View className='justify-between flex-row mb-2'>
//               <Text className="text-base font-medium text-sky-800 flex-1">{data.Description}</Text>
//               <TouchableOpacity onPress={() => dispatch(removeFromCart(data.LocationItemId))} className="">
//                   <Ionicons name="trash-outline" size={20} color={colors.rose[500]} />
//               </TouchableOpacity>
//           </View>
        
//         <View className="flex-row items-center mb-3">
//           {/* <ColorIndicator color={data.color} /> */}
//           <Text className="text-sm text-gray-600 mr-3">₹ {data.SRate}</Text>
//           {/* {data.size && (
//             <> */}
//               <View className="w-1 h-1 bg-gray-400 rounded-full mr-3" />
//               <Text className="text-sm text-gray-600">Pack : {activePackSize}</Text>
//             {/* </>
//           )} */}
//         </View>
        
//         <View className="flex-row items-center justify-between">
//           <Text className="text-lg font-semibold text-gray-700">₹ {(data.count * data.SRate).toFixed(2)}</Text>
          
//           <View className="flex-row items-center bg-gray-100 rounded-2xl">
//             <TouchableOpacity onPress={() => {if (data.count !== 1) dispatch(addToCart({...data, count: data.count - 1}))}} className="w-9 h-9 items-center justify-center">
//               <Ionicons name="remove" size={16} color="#666" />
//             </TouchableOpacity>
            
//             <Text className="mx-2 text-base font-medium text-black">{data.count}</Text>
            
//             <TouchableOpacity onPress={() => dispatch(addToCart({...data, count: data.count + 1}))} className="w-9 h-9 items-center justify-center">
//               <Ionicons name="add" size={16} color="#666" />
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </View>
//   )
// }

// export const OrderItemCard = ({ data }: any) => {
//   return (
//     <View key={data.LocationItemId} className="flex-row items-center bg-white rounded-3xl p-4 shadow-sm border-b border-gray-200">
//       <Image source={{ uri: data.ItemImageURL }} className="w-[5.5rem] h-[5.9rem] rounded-2xl border border-gray-100 mr-4" resizeMode="cover" />
//       <View className="flex-1">
//           <View className='justify-between flex-row mb-2'>
//               <Text className="text-base font-medium text-sky-800 flex-1">{data.Description}</Text>
//               {/* <TouchableOpacity className="">
//                   <Ionicons name="trash-outline" size={20} color={colors.rose[500]} />
//               </TouchableOpacity> */}
//           </View>
        
//         <View className="flex-row items-center mb-3">
//           {/* <ColorIndicator color={data.color} /> */}
//           <Text className="text-sm text-gray-600 mr-3">₹ {num(data.Amount/data.BillQty)}</Text>
//           {/* {data.size && (
//             <> */}
//               <View className="w-1 h-1 bg-gray-400 rounded-full mr-3" />
//               <Text className="text-sm text-gray-600">Pack : {data.PackSizeId ? data.PackSizeDesc : 'No pack size'}</Text>
//             {/* </>
//           )} */}
//         </View>
        
//         <View className="flex-row items-center justify-between">
//           <Text className="text-lg font-semibold text-gray-700">₹ {num(data.Amount)}</Text>
          
//           <View className="flex-row items-center bg-gray-100 rounded-2xl py-1">
//             {/* <TouchableOpacity className="w-9 h-9 items-center justify-center">
//               <Ionicons name="remove" size={16} color="#666" />
//             </TouchableOpacity> */}
            
//             <Text className="mx-2 text-sm font-medium text-black">QTY :</Text>
//             <Text className="mx-2 text-base font-medium text-black">{data.BillQty}</Text>
            
//             {/* <TouchableOpacity className="w-9 h-9 items-center justify-center">
//               <Ionicons name="add" size={16} color="#666" />
//             </TouchableOpacity> */}
//           </View>
//         </View>
//       </View>
//     </View>
//   )
// }

// export const OrderCard = ({ data, tab }: any) => {

//   return (
//     <Link href={`/shop/orderDetails/${data.BillId}?pane=${tab}`} className="w-full">
//       <View className="bg-white w-full rounded-2xl p-4 shadow-sm border-b border-gray-200">
//         {/* Header with airline info and price */}
//         <View className="flex-row justify-between items-center pb-4">
//           <View className="flex-row items-center gap-3">
//             <Feather name="gift" size={21} color={colors.purple[100]} className='bg-gray-600 p-[0.7rem] rounded-full' />
//             <View>
//               <Text className="text-gray-500 text-sm">ORDER ID</Text>
//               <Text className="font-semibold text-[1.05rem] text-gray-800 mt-1">{data.VchNo}</Text>
//             </View>
//           </View>
//           <Feather name="arrow-right" size={24} color={colors.slate[600]} />
//         </View>
//         <View className="flex-row items-center justify-between mb-4 py-4 px-5 bg-slate-100 rounded-2xl">
//           <View className="items-center">
//             <Text className="text-gray-500 font-medium text-[0.95rem]">Order Value</Text>
//             <Text className="text-[1.1rem] font-semibold text-sky-700 mt-4">₹ {parseFloat(data.Amount).toFixed(2)}</Text>
//           </View>
//           {/* <Text className="font-semibold text-pink-600 mb-auto my-auto">{} Items</Text> */}
//           <View className="items-center">
//             <Text className="text-gray-500 font-medium text-[0.95rem]">Order Date</Text>
//             <Text className="text-[1.05rem] font-semibold text-sky-700 mt-4">{data.VchDate.slice(0, 10).split('-').reverse().join('-')}</Text>
//           </View>
//         </View>
//         <View className="flex-row items-center gap-2 py-1">
//           <Text className={`text-gray-600 text-[14px] font-semibold`}>Status : </Text>
//           <View className={`px-3 py-[4px] rounded-xl shadow-sm shadow-gray-600 mr-auto ${data.ApprovalStatus === 'Y' ? 'bg-green-50' : 'bg-sky-50'}`}>
//               <Text className={`text-[13px] font-medium ${data.ApprovalStatus === 'Y' ? 'text-green-600' : 'text-sky-600'}`}>{data.ApprovalStatus === 'Y' ? 'Processed' : 'Order Placed'}</Text>
//           </View>

//           <Text className="text-gray-600 text-[14px] font-semibold">Service : </Text>
//           <View className={`px-3 py-[4px] rounded-xl shadow-sm shadow-gray-600 ${data.BillStatus === 'PENDING' ? 'bg-green-50' : 'bg-yellow-50'}`}>
//               <Text className={`text-[13px] font-medium ${data.BillStatus === 'PENDING' ? 'text-green-600' : 'text-yellow-600'}`}>{data.BillStatus === 'PENDING' ? 'Closed' : 'Done'}</Text>
//           </View>
//         </View>
//       </View>
//     </Link>
//   );
// };

// export const AddToCartBtn = ({ type, product, useAuth, qty, addCart, buyNow, classes, styles }: any) => {

//   const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
//   const vType = useSelector((i: RootState) => i.company.vType);
//   const cart = useSelector((i: RootState) => i.cart);
//   const inCart = Object.values(cart).find(i => i.LocationItemId === product.LocationItemId);
//   const isAdded = inCart?.LocationItemId;
//   const dispatch = useDispatch();

//   let isValid;    
//   if (useAuth) isValid = !locationId || qty;
//   else isValid = true;
//   const isRestaurant = (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT');

//   if (type === 'productCard1') {
//       return (
//           <>
//               {isAdded ? 
//                   <View className={`btn btn-outline-primary`}> 
//                       <TouchableOpacity onPress={() => {if (inCart.count !== 1) dispatch(addToCart({...inCart, count: inCart.count - 1}))}} className='bx bx-minus align-middle'>-</TouchableOpacity>
//                       <Text>{inCart.count} &nbsp;</Text>
//                       <TouchableOpacity className='bx bx-plus align-middle' onPress={() => dispatch(addToCart({...inCart, count: inCart.count + 1}))}></TouchableOpacity>
//                   </View> :
//                   <TouchableOpacity onPress={addCart} className={`btn btn-outline-primary ${isValid ? '' : 'opacity-50 pe-none'}`}>{isAdded ? 'Remove' : 'Add to cart'}</TouchableOpacity> 
//               }
//               {isRestaurant || <TouchableOpacity onPress={buyNow} className={`btn btn-outline-primary ${isValid ? '' : 'opacity-50 pe-none'}`}>Buy now</TouchableOpacity>}    
//           </>
//       )
//   } else if (type === 'type_1') {
//     return (
//       <ButtonPrimary title={isAdded ? 'REMOVE FROM CART' : 'ADD TO CART'} onPress={addCart} isLoading={false} active={true} classes={`flex-1 bg-purple-500 border-r border-gray-200 !rounded-none ${isValid ? '' : 'opacity-50 pointer-events-none'}`} />
//     )
//   }

// }

// export const  sliceBaseStr = async (str: string) => {
//   if (!str) return '';
//   let target;
//   if (Platform.OS !== 'web') { 
//     target = await convertFileToBase64(str);
//     return target;
//   } else {
//     target = str.indexOf('base64,');
//     return str.slice(target + 7);
//   }
// }


export const useFetch = (url: string, isValid: string) => {          // isValid is taken to ensure correct params for API calls.

  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [data, setData] = useState([]);

  const fetchData = useCallback(async (signal: GenericAbortSignal) => {
    if (isValid) {
      try {
        setLoading(true);
        const res = await fetch(url, { signal: signal });
        setLoading(false);
        if (res.status === 500) {            // Status 500 called internal server error is not an error it's a responce.
          setError(true);                    // hence it can't be catched by try catch statement hence handling it mannually.
          return;
        }
        const json = await res.json();
        setData(json);          
      } catch (err: any) {
        if (err === 'AbortError') {
          console.log('Fetch request was aborted');
        } else {
          setError(err);
          console.error('Fetch error:', err);
        }
      }
    }

  }, [url, isValid]);

  useEffect(() => {
    let controller = new AbortController();
    // setTimeout(() => {                        // turn on Timeout to test Skeleton loading.
      fetchData(controller.signal);
    // }, 5000);
    return () => controller.abort('AbortError');
  }, [fetchData]);

  return [data, isLoading, error]
}

export const wait = async (time: number) => await new Promise((resolve) => setTimeout(resolve, time));


export const DayBtn = ({ data, activeDate, handleActive }: any) => {
  let day = data.dateStr.split(' ')[0]
  let date = data.dateStr.split(' ')[2];
  let active = data.date === activeDate;
  return (
      <div onClick={() => handleActive((pre: any) => ({...pre, activeDate: data.date}))} className='gap-3 flex-1 text-center items-center'>
          <span className={`font-PoppinsMedium pt-4 text-[12px] ${active ? 'text-gray-600' : 'text-gray-400'}`}>{day}</span>
          <div className={`items-center justify-center h-11 w-12 rounded-lg shadow-sm shadow-gray-400 ${active ? 'bg-primary-500' : 'bg-white'}`}>
              <span className={`font-PoppinsMedium text-gray-600 text-[13px] leading-5 ${active ? 'text-white' : ''}`}>{date}</span>
          </div>
      </div>
  )
} 

export const mmDDyyyyDate = (date: string, currSeperator: string, requiredSeperator: string): string => {                 // Convert dd/mm/yyyy to mm/dd/yyyy format because dd/mm/yyyy is not taken as Date() object to create new date.
  if (!date.includes(currSeperator)) return date;
  const [dd, mm, yyyy] = date.split(currSeperator);
  return mm + requiredSeperator + dd + requiredSeperator + yyyy;                  
}

export const getDateDifference = (date: string) => {
  let x = mmDDyyyyDate(date, '/', '/');
  let appnDate = new Date(x).getDate();
  const currDate = new Date().getDate();
  if (appnDate > currDate) {
    return 'upcoming';    
  } else if (appnDate < currDate) {     
    return 'previous';    
  } else {
    return 'today';      
  }
}  

export const getDatesArray = function(start: Date, end: number) {
  const endDate = new Date(new Date().setDate(start.getDate() + end));
  for(var arr=[],dt=new Date(start); dt<=new Date(endDate); dt.setDate(dt.getDate()+1)) {
    let dateStr = new Date(dt).toDateString();
    let day = dateStr.split(' ')[0]
    let month = dateStr.split(' ')[1]
    let dayNum = dateStr.split(' ')[2]
    arr.push({day, month, dayNum , date: new Date(dt).toLocaleDateString('en-TT')});
  }
  return arr;
};

export const Timer = ({ initialTime = 30, handleTask }) => {
  const [timer, setTimer] = useState(initialTime);

  useEffect(() => {
    let interval = null;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  const handleResend = () => {
    // 👉 Here you’d trigger your resend OTP API
    handleTask()
    console.log('OTP resent!');
    setTimer(initialTime);
  };

  return (
    <div>
      <button onClick={handleResend} disabled={timer > 0} className="mark text-sm px-3" >
        {timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP'}
      </button>
    </div>
  );
};

export default Timer;

export function filterUnique(list, fieldName) {
  const seen = new Set();
  return list.filter(item => {
    if (!seen.has(item[fieldName])) {
      seen.add(item[fieldName]);
      return true;
    }
    return false;
  });
}

export function groupBy(list = [], key: string) {         // group items by keyname.
  if (!Array.isArray(list) || !key) return {};

  const map = new Map();

  list.forEach(item => {
    const groupKey = item?.[key];
    if (groupKey === undefined || groupKey === null) return;

    if (!map.has(groupKey)) {
      map.set(groupKey, []);
    }

    map.get(groupKey).push(item);
  });

  return Object.fromEntries(map);
}

// get sum of a specific key's value in an arry of objects.
export const sumByKey = (arr: any, key: string) => arr.reduce((sum: any, item: string) => sum + (Number(item?.[key]) || 0), 0);

// export const userLevel = { MARKETBY: 55, SALESPOINT: 56, DOCTOR: 57, PROVIDER: 58, PATIENT: 60, CUSTOMER: 60 }; 
export const uType = { 
  MARKETBY: { title: 'MARKETBY', level: 55, description: 'Marketing Executive'}, 
  SALESPOINT: { title: 'SALESPOINT', level: 56, description: 'Sales Executive'},
  DOCTOR: { title: 'DOCTOR', level: 57, description: 'Doctor'}, 
  PROVIDER: { title: 'PROVIDER', level: 58, description: 'Provider'}, 
  REFERER: { title: 'PROVIDER', level: 58, description: 'Provider'},            // Not a mistake. REFERER is also a provider.
  COLLECTOR: { title: 'COLLECTOR', level: 59, description: 'Collector'},
  POLYCLINIC: { title: 'POLYCLINIC', level: 465464, description: 'Polyclinic'}, 
  
  PATIENT: { title: 'PATIENT', level: 60, description: 'Patient'}, 
  RETAILER: { title: 'RETAILER', level: 60, description: 'Retailer'},
  CUSTOMER: { title: 'CUSTOMER', level: 60, description: 'Customer'},
};


export const NoItems = ({ title }: any) => {
  return (
    <div className="p-6 bg-slate-100 rounded-xl text-center w-full">
        <Calendar className="h-8 w-8 text-slate-400 mx-auto mb-2" />
        <p className="text-sm text-slate-600">{title}</p>
    </div>
  )
}

export const logOut = async (navigate, compCode) => {
  localStorage.removeItem('userLoginData');
  // localStorage.removeItem('epharmaItemsList');
  navigate(`/?CID=${compCode}`);
  // if (vType === 'ErpPharma') {
  //   store.dispatch(modalAction('ALERT_MODAL', true, 'logout'));
  // } else {
  //   stringToast("You successfully logged out, Please wait.", { type: 'error', autoClose: 5000 });
  // }
  await wait(500);
  window.location.reload()
}

export const useRegType = (type: string) => {
  const compInfo = useSelector((i: RootState) => i.company.info)
  const dispatch = useDispatch();
  const regTypes = useFetch(`${baseUrl}/api/Values/GetMstAllMaster?CID=${compInfo.CompanyId}&type=RegistrationType&P1=0`, compInfo.CompanyId)[0];
  useEffect(() => {
    if (!regTypes.length) return;
    let regType = regTypes.find(i => i.CodeValue === type);
    if (!regType) {
      alert('Something went wrong. Please try later. Invalid RegType.');
      dispatch(setModal({name: 'LOGIN', state: false, data: {type: uType.PATIENT}}));
      return;
    }
    console.log(regType)
    dispatch(setUserRegType({ CodeId: regType.CodeId, Description: regType.Description, CodeValue: regType.CodeValue }));
  },[regTypes, type])
  return null;
}

// export const validRegType = (UserRegTypeId: number, warn=true) => {
//   const vType = store.getState().company.vType;
//   let userRegTypeId = store.getState().appData.userRegType.CodeId;
//   if (vType && vType !== 'ErpPharma') return true;
//   if (UserRegTypeId === userRegTypeId) {
//     return true;
//   } else {
//     if (warn) alert('You are not Allowed to log in.');       
//     return false; 
//   }
// }

export const encrypt = (data) => CryptoJS.AES.encrypt(JSON.stringify(data), process.env.NEXT_PUBLIC_SECRET_KEY).toString();

export const decrypt = (data) => {
  if (!data) return false;
  if (data.length > 200) return false;
  var bytes  = CryptoJS.AES.decrypt(data, process.env.NEXT_PUBLIC_SECRET_KEY);
  var decryptedData;
  try {
    decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  } catch (error) {
    console.error("Invalid Data. Unable to derypt.", error)
    decryptedData = false;
  }
  return decryptedData;
}

export const FormField = ({ label, required, children, containerClass }: any) => {
  return (
    <div className={`relative ${containerClass}`}>
      <label className={`absolute -top-2.5 left-2 px-2 bg-white block text-xs text-gray-600 mb-1 z-2`}>
        {required && <span className="text-red-500">*</span>} {label}
      </label>
      <div className="z-1">{children}</div>
    </div>
  );
};

export const AutoComplete = ({ name, list, setActive=()=>{}, query='', historySearch=()=>{}, customClass='', styles, ulClasses, children, loader, keyName, itemName='Items', message='', isLoading=false, closeIcon=true, isHistory=false, cardClick=()=>{}, variant=1, noContentMsg }) => {
  const listRef = useRef();
  let savedQueries = isHistory ? JSON.parse(localStorage.getItem('search_history')) : isHistory;
  let [searchHistory, setSearchHistory] = useState(savedQueries || { isEnbled: isHistory, list: []});

  useEffect(() => {
    const onBodyClick = (event) => {                                                                                        // no need to use useRef because we wish to remove searchList on any clicks including clicks on the searchList itself.
      if (listRef.current && listRef.current.contains(event.target)) return;    
      if (!closeIcon) return;            
      setActive(false);
    }                                                                                                                        
    document.body.addEventListener('click', onBodyClick, { capture: true });                                               
    return () => document.body.removeEventListener('click', onBodyClick, { capture: true });                               
  }, [])

  useEffect(() => {
    if (!searchHistory.isEnbled) return;
    if (!query) return;
    const timer = setTimeout(() => {
      let isDuplicate = searchHistory.list.find(i => i.trim() === query.trim());
      if (isDuplicate) return;
      setSearchHistory(pre => {
        pre.list = pre.list.slice(0, 8);
        return {...pre, list: [ query, ...pre.list ]};
      });
    }, 1500);
    return () => clearTimeout(timer);
  },[query])

  useEffect(() => {
    localStorage.setItem("search_history", JSON.stringify(searchHistory));
  },[JSON.stringify(searchHistory)])

  if (variant === 2) {
    return (
      <div className={`search-results-1 overflow-hidden z-[1111] w-full ${customClass}`} ref={listRef} style={styles}>
          <ul className={`mb-0 max-h-[24em] overflow-auto ${ulClasses}`}>
            {isLoading ? 
              <GridLoader containerClass="flex-col gap-[1px]" classes="min-h-[45px]" count={3} /> : 
              list.map((i, n) => <li key={keyName ? i[keyName] : n} onClick={() => cardClick(i)}>{React.cloneElement(children, { data: i, handleActive: setActive })}</li>)
            }
          </ul>
      </div>
    )
  } else {

    return (
      <div className={`search-results absolute top-full left-0 p-4 w-full bg-sky-50 z-50 shadow-sm ${customClass}`} ref={listRef} style={styles}>
          {searchHistory.isEnbled && searchHistory.list.length ? <div className='history'>
              <div className="search-details flex justify-between mb-3 pt-0">
                  <h5>Search History</h5>
                  {searchHistory.list.length ? 
                  <div className='d-flex gap-3'>
                    {searchHistory.isEnbled ? <h5 onClick={() => setSearchHistory({isEnbled: false, list: searchHistory.list})} role='button'><i className='bx bx-notepad' title='Disable Search History'></i></h5> : ''}
                    <h5 onClick={() => setSearchHistory(pre => ({...pre, list: []}))} role='button'><i className='bx bx-x-circle'></i> Clear</h5>
                  </div> : ''}
              </div>
              <ul className='list-inline' style={{paddingBottom: '0.9em'}}>
                {searchHistory.list.map(i => (<li key={i}><span onClick={() => historySearch(i)}>{i}</span> <i className='bx bx-x' onClick={() => setSearchHistory(pre => ({...pre, list: pre.list.filter(x => x !== i)}))}></i></li>))}
              </ul>
          </div> : ''}
          {isLoading ? 
          (loader ? loader : <Loader size={4} local />) :
          <div className="search-content">
              <div className="search-details flex justify-between mb-3">
                  <h5 className="text-xs font-medium text-blue-700">We found <span>{list.length}</span> {itemName}</h5>
                  {closeIcon ? 
                  <div className='d-flex gap-3'>
                    {isHistory && !searchHistory.isEnbled ? <h5 onClick={() => setSearchHistory({isEnbled: true, list: savedQueries.list.length ? savedQueries.list : (query.trim() ? [query] : [])})} role='button'><i className='bx bx-notepad' title='Enable Search History'></i></h5> : ''}
                    <h5 className="text-xs font-medium text-orange-600" onClick={() => setActive(false)} role='button'><i className='bx bx-x-circle'></i> Close</h5>
                  </div> : ''}
              </div>
              <div className="max-h-[31rem] overflow-auto p-1">
                  {list.length ? <ul className={`flex flex-col gap-2 ${ulClasses}`}>
                      {list.map((i, n) => <li key={keyName ? i[keyName] : n} onClick={() => cardClick(i)}>{React.cloneElement(children, { data: i, handleActive: setActive })}</li>)}
                    </ul> : 
                  <NoContent styles={{fontSize: '0.45em'}} textClass='text-rose-600 mb-0' head={noContentMsg} />}
              </div>
              {message ? <p className='text-red-500 text-sm font-medium mt-2'><i className='bx bx-info-circle'></i> {message}</p> : ''}
          </div>}
      </div>
    )
  }
}

export const removeNullFields = (obj: any) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== null)
  );
}

export const getConfirmation = (query: string) => {
  if (window.confirm(query) === true) {
    return true;
  } else {
    return false;
  }
}

export const useTimer = (delayResend=30, start=false): [number, number, React.Dispatch<React.SetStateAction<number>>] => {
  const [delay, setDelay] = useState(+delayResend);
  const minutes = Math.floor(delay / 60);
  const seconds = Math.floor(delay % 60);
  useEffect(() => {
    
    const timer = setInterval(() => {
      setDelay(delay - 1);
    }, 1000);

    if (delay === 0 || !start) {
      clearInterval(timer);
    }

    return () => clearInterval(timer);
  }, [start, delay]);


  return [seconds, minutes, setDelay]
};

export const handleNumberInputs = (e, setStateName) => {
  const {name, value} = e.target;
  const re = /^[0-9\b]+$/;
  if (value === '' || re.test(value)) {
    setStateName(preValue => {
       return {...preValue, [name]: value};
    });
  }
}

export const invalidDate = '0001-01-01T00:00:00'

export const NotFound = () => {
  const navigate = useNavigate()
  return (
    <div className='not-found'>
      <img src="img/err-404.jpg" alt="not found"/>
      <h3 className='mt-4'>The page you are looking for couldn't be found.</h3>
      <Link onClick={() => navigate(-1)} to='#' className='add_an_item_btn'>Go Back</Link>
    </div>
  )
}


export const AddToCartBtn = ({ parent, useAuth, locationId, qty, addCart, buyNow, inCart, isAdded, cartAction, classes, styles }: any) => {
  const vType = useSelector((i: RootState) => i.company.vType);
  const dispatch = useDispatch();
  let isValid;    
  if (useAuth) isValid = !locationId || qty;
  else isValid = true;
  const isRestaurant = (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT');

  if (parent === 'productCard1') {
      return (
          <>
              {isAdded ? 
                  <div className={`btn btn-outline-primary`}>
                      <i onClick={() => {if (inCart.count !== 1) cartAction('ADD_ITEM', {...inCart, count: inCart.count - 1}, 'pharmacy')}} className='bx bx-minus align-middle'></i>
                      &nbsp; {inCart.count} &nbsp;
                      <i className='bx bx-plus align-middle' onClick={() => cartAction('ADD_ITEM', {...inCart, count: inCart.count + 1}, 'pharmacy')}></i>
                  </div> :
                  <button onClick={addCart} type="button" className={`btn btn-outline-primary ${isValid ? '' : 'opacity-50 pe-none'}`}>{isAdded ? 'Remove' : 'Add to cart'}</button> 
              }
              {isRestaurant || <button onClick={buyNow} type="button" className={`btn btn-outline-primary ${isValid ? '' : 'opacity-50 pe-none'}`}>Buy now</button>}    
          </>
      )
  } else if (parent === 'search_list_card') {
      return (
          isAdded ? 
          <div className={`controlled-btn ms-auto`}>
              <i onClick={() => {if (inCart.count !== 1) cartAction('ADD_ITEM', {...inCart, count: inCart.count - 1}, 'pharmacy')}} className='bx bx-minus align-middle text-primary fw-bold'></i>
              &nbsp; {inCart.count} &nbsp;
              <i className='bx bx-plus align-middle text-primary fw-bold' onClick={() => cartAction('ADD_ITEM', {...inCart, count: inCart.count + 1}, 'pharmacy')}></i>
          </div> :
          <button onClick={addCart} type="button" className={`controlled-btn ms-auto ${isValid ? '' : 'opacity-50 pe-none'}`}>{isAdded ? 'Remove' : 'Add to cart'}</button>      
      )
  } else if (parent === 'productCard') {
      return (
          <div className="btn-box-2">
              {isAdded ? 
                  <div className={`btn btn-main btn-round-full`}>
                      <span style={{transform: 'scale(1.2)'}}>
                          <i onClick={() => {if (inCart.count !== 1) cartAction('ADD_ITEM', {...inCart, count: inCart.count - 1}, 'pharmacy')}} className='bx bx-minus align-middle fw-bold'></i>
                          &nbsp; {inCart.count} &nbsp;
                          <i className='bx bx-plus align-middle fw-bold' onClick={() => cartAction('ADD_ITEM', {...inCart, count: inCart.count + 1}, 'pharmacy')}></i>
                      </span>
                  </div> :
                  <button onClick={addCart} type="button" className={`btn btn-main btn-round-full ${isValid ? '' : 'opacity-50 pe-none'}`}>{isAdded ? 'Remove' : 'ADD TO CART'}</button> 
              }
              <button onClick={buyNow} type="button" className={`btn btn-main btn-round-full add-wishlist-btn ${isValid ? '' : 'opacity-50 pe-none'}`}>BUY NOW</button>
          </div>
      )
  } else if (parent === 'productCardM') {
      return (
          <>
              {isAdded ? 
                  <div className={`controlled-btn`} style={{borderBottomLeftRadius: '0.45em'}}>
                      <span style={{transform: 'scale(1.4)'}} className='d-block text-center'>
                          <i onClick={() => {if (inCart.count !== 1) cartAction('ADD_ITEM', {...inCart, count: inCart.count - 1}, 'pharmacy')}} className='bx bx-minus align-middle fw-bold text-primary'></i>
                          &nbsp; {inCart.count} &nbsp;
                          <i className='bx bx-plus align-middle fw-bold text-primary' onClick={() => cartAction('ADD_ITEM', {...inCart, count: inCart.count + 1}, 'pharmacy')}></i>
                      </span>
                  </div> : 
                  <button className={`controlled-btn ${isValid ? '' : 'opacity-50 pe-none'}`} onClick={addCart} type="button" style={{borderBottomLeftRadius: '0.45em'}}>{isAdded ? 'Remove' : 'Add To Cart'}</button>
              }               
              {isRestaurant || <button className={`controlled-btn ${isValid ? '' : 'opacity-50 pe-none'}`} onClick={buyNow} type="button" style={{borderBottomRightRadius: '0.45em'}}>Buy Now</button>}
          </>
      )
  } else if (parent === 'card_6') {
      return (
          <div className="flex-shrink-0">
              {isAdded ? (
                  <div className="flex items-center gap-1 bg-white !rounded-lg p-0.5 border-2 border-orange-300">
                      <button onClick={() => {if (inCart.count !== 1) dispatch(addToCart({...inCart, count: inCart.count - 1}))}} className="w-6 h-6 rounded bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600" ><Minus className="w-3 h-3" /></button>
                      <span className="font-bold text-xs px-1">{inCart.count}</span>
                      <button onClick={() => dispatch(addToCart({...inCart, count: inCart.count + 1}))} className="w-6 h-6 rounded bg-green-50 hover:bg-green-100 flex items-center justify-center text-green-600"><Plus className="w-3 h-3" /></button>
                  </div>
              ) : (
                  <button onClick={addCart} type="button" className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold !rounded-lg shadow-md hover:shadow-lg">Add</button>
              )}
          </div>
      )
  } else {
      return <button type='button' className={`${classes} ${isValid ? '' : 'opacity-50 pe-none'}`} style={{...styles}} onClick={addCart} >{isAdded ? 'Remove' : 'Add To Cart'}</button>
  }
}

export const SearchListCard = ({ data, handleActive=() => {}, className='', type }: any) => {
    const cart = useSelector((i: RootState) => i.cart);
    const compCode = useSelector((i: RootState) => i.compCode);
    const vType = useSelector((i: RootState) => i.company.vType);
    const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
    const isRestaurant = (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT');
    const existInCart = Object.values(cart).find(i => i.LocationItemId === data.LocationItemId);
    const isAdded = existInCart?.LocationItemId;
    const dispatch = useDispatch();
    const [activePackSize, setPackSize] = useState('');
    useEffect(() => {
    const packSizeList = data.ItemPackSizeList;
    if (packSizeList && packSizeList?.length) {
      const firstSizeId = packSizeList[0];
      setPackSize(firstSizeId);
    } else {
      setPackSize('');
    }
  },[data])

    const packSize = () => {      
        return computeWithPackSize(data, activePackSize, vType);
    }

    const handlePackSize = (i) => {
    if (i.CodeId === packSize().PackSizeId) return;
    setPackSize(i);
        // if (isAdded) return cartAction('REMOVE_ITEM', data.LocationItemId, 'pharmacy');
        // wishlistAction('REMOVE_WISH_ITEM', data.LocationItemId, 'pharmacy');
  }

    const packSizeList = data.ItemPackSizeList.map(i => <span className={i.CodeId === packSize().PackSizeId ? 'current' : ''} key={i.CodeId} onClick={() => handlePackSize(i)} role='button'>{i.Description}</span>);
    const handleAdd = () => {
        add2Cart(isAdded, data, packSize, dispatch);
    }

    if (isRestaurant) {
        return (
            <div className="bg-white hover:bg-orange-50 border border-gray-200 hover:border-orange-300 !rounded-lg p-2.5 transition-all shadow-sm">
                <div className="flex items-center gap-2.5">
                    <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 !rounded-lg flex items-center justify-center flex-shrink-0 border border-gray-300">
                        <span className="text-xl">🍽️</span>
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-1.5 mb-1">
                            <h4 className="font-bold text-xs text-gray-800 line-clamp-1">{data.Description}</h4>
                            <span className="flex-shrink-0 px-1.5 py-0.5 bg-orange-100 text-orange-700 text-[9px] font-bold rounded">{data.CategoryName}</span>
                        </div>
                        
                        <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-sm font-bold text-orange-600">₹{packSize().SRate}</span>
                            <span className="text-[10px] text-gray-400 line-through">₹{packSize().ItemMRP}</span>
                            <span className="px-1 py-0.5 bg-green-100 text-green-700 text-[8px] font-bold rounded">Save ₹10</span>
                        </div>

                        <p className="text-[10px] text-gray-500">
                            <span className="inline-flex items-center gap-0.5">
                            <span className="w-1 h-1 bg-green-500 !rounded-full"></span>
                                Available
                            </span>
                        </p>
                    </div>
                    <AddToCartBtn parent='card_6' useAuth={false} locationId={locationId} qty={packSize().StockQty} addCart={handleAdd} inCart={existInCart} isAdded={isAdded} />
                </div>
            </div>
        )
    }

    return (
        <div className={`card-1 ${className}`}>
            <div>
                <img src={data.ItemImageURL ? data.ItemImageURL : getFallbackImg()} alt=""/>
                <div>
                    <Link to={`/productPage/${data.ItemId}`} onClick={() => {handleActive(false)}} className={isRestaurant && 'pe-none'}>
                        <h5>{data.Description}</h5>
                        <h6>{data.CategoryName}</h6>
                        <p className='price'>₹{packSize().SRate} <span className="text-decoration-line-through">₹{packSize().ItemMRP}</span></p>
                    </Link>
                    {packSizeList.length ? <p className='packSize'>{packSizeList}</p> : ''}
                    {isRestaurant ? '' : 
                        (locationId && !packSize().StockQty ? <p className='stock-label mt-0'><i className='bx bxs-message-x text-danger'></i> Out of Stock</p> : '')
                    }
                </div>
            </div>

            <div className='d-flex flex-column ms-auto'>
                {/* <div className='d-flex justify-content-between' style={{color: '#898989'}}>
                    <i className='bx bx-minus-circle' onClick={() => {if (addCount !== 1) setAddCount(addCount - 1)}} style={{fontSize: '1.2em', verticalAlign: 'middle'}}></i>
                        <span className='text-dark'>{addCount}</span>
                    <i className='bx bx-plus-circle' onClick={() => setAddCount(addCount + 1)} style={{fontSize: '1.2em', verticalAlign: 'middle'}}></i> 
                </div> */}
                {(() => {
                    if (compCode === TAKE_HOME_ID) {
                        return (
                            data.Category !== 24856 ? 
                            // <button onClick={handleAdd} className={`controlled-btn ms-auto ${packSize().StockQty ? '' : 'opacity-50 pe-none'}`} type="button">{isAdded === 1 ? 'Remove' : 'Add to cart'}</button> : 
                            <AddToCartBtn parent='search_list_card' useAuth={true} locationId={locationId} qty={packSize().StockQty} addCart={handleAdd} inCart={existInCart} isAdded={isAdded} /> : 
                            <button className="controlled-btn ms-auto" onClick={() => noticeToast({title: 'Over Counter Sales only..', msg: 'As Government Norms this Product is not to be sold Online - Contact with Service Provider for buying this product.'}, { position: "top-center", autoClose: 5000 })} type="button">Counter sale only</button>
                        )
                    } else {
                        return (
                            // <button onClick={handleAdd} className={`controlled-btn ms-auto ${packSize().StockQty ? '' : ''}`} type="button">{isAdded === 1 ? 'Remove' : 'Add to cart'}</button>
                            <AddToCartBtn parent='search_list_card' useAuth={false} locationId={locationId} qty={packSize().StockQty} addCart={handleAdd} inCart={existInCart} isAdded={isAdded} />
                        )
                    }
                })()}
            </div>
        </div>
    )
}

export const useScrollPosition = () => {
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  
  const handleScroll = () => {
    const position = { top: window.pageYOffset, left: window.pageXOffset };
    setCoords(position);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return coords;
}

export const MODULES = {
  'FFCeIi27FQMTNGpatwiktw==': ['OPD', 'LAB_TEST'],
  'TcbqtUi5nB%2BX6FL5ySfFyg==': ['PHARMACY'],
  '4K%2Bip4H91KicEh1TMAw9Rw==': ['OPD'],
  '4Op9Y17TOeDj0pSHB/sotw==': ['OPD', 'LAB_TEST'],
  '909NTpLAcY/Uq023SuQt2g==': ['OPD'], 
  'MjLxadrssyExUU7EojuDtw==': ['OPD', 'LAB_TEST'],
  'r7GrVAPQzw/kllPyQ5rxCA==': ['OPD'],
  'Za2mOwLGdnsDt9dWguvATw==': ['OPD'],
  'qHz3Nkhia89KjStqSPartg==': ['OPD', 'LAB_TEST'],
  'KHLqDFK8CUUxe1p1EotU3g==': ['PHARMACY'],
  'ji4C/%2BQbn%2BBofLeoFG9clw==': ['OPD'],
  'WTH83Q9wfQq7ZERlttMz7Q==': ['OPD'],
  'aifnM6dIDbX/E491PWmpGQ==': ['OPD'],
  'gyQwSnG55dZ7EiB3ltS7kQ==': ['LAB_TEST']
}


// export const permissions = {
//   appointments: [BC_ROY, defaultId],
//   labtest: [defaultId],
//   shop: [TAKEHOME_PHARMA, TAKEHOME_AGRO, TAKEHOME_ELECTRONICS, TAKEHOME_GARMENTS],
// };

export const hasAccess = (module: string, compCode: string) => {
  if (!MODULES[compCode]?.length) return true;
  return MODULES[compCode]?.includes(module);
};

export const IsMobile = () => {                                             // Determines if device is mobile or desktop.
  const dispatch = useDispatch();
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 500px)');
    dispatch(setMobile(mediaQuery.matches))
    const handleMediaQueryChange = (e) => {
      dispatch(setMobile(e.matches))
    }
    mediaQuery.addEventListener('change', handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange);
    }
  }, [])
  return null;
}

export const updateParam = (key: string, value: string, searchParams: any, setSearchParams: any, replace=false) => {
  const params = new URLSearchParams(searchParams);
  params.set(key, value);
  setSearchParams(params, { replace: replace });
};

export const isEmpty = (obj) => {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
}


// export const Arrow = ({ customClass, onClick, el }) => <span className={customClass} onClick={onClick}><i className={`bx bxs-chevrons-${el}`}></i></span>;
export const Arrow = ({ customClass, onClick, el }) => (
  <button onClick={onClick} className={`${el === 'left' ? 'left-0 -translate-x-9' : 'right-0 translate-x-9'} absolute top-1/2 -translate-y-1/2 z-10 text-teal-500 hover:text-teal-600`}>
    {el === 'left' ?
      <ChevronLeft size={40} strokeWidth={3} /> :
      <ChevronRight size={40} strokeWidth={3} />
    }
  </button>
);
export const MySlider = ({ name, dataList, responsive=[], customSettings={} }) => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 1500,
    slidesToScroll: 1,
    swipeToSlide: true,
    variableWidth: true,
    className: 'product-slider',
    prevArrow: <Arrow customClass='slick-prev slick-arrow' el={'left'}/>,
    nextArrow: <Arrow customClass='slick-next slick-arrow' el={'right'}/>,
    arrows: true,
    ...customSettings         // to override above defined settings.
  };
  return <Slider {...settings} className={name} responsive={responsive}>{dataList}</Slider>;
}

export const responsive_4 = [
  { breakpoint: 2000, settings: { slidesToShow: 4 } },
  { breakpoint: 1200, settings: { slidesToShow: 3 } },
  { breakpoint: 1000, settings: { slidesToShow: 2 } },
  { breakpoint: 700, settings: { slidesToShow: 1 } }
]

export const VenoImage = ({ children, href, clasees }: any) => {
  useEffect(() => {										   
    window.renderVenoBox();
  },[href])

  return <a className={`venobox ${clasees}`} data-gall="gallery01" href={href}>{children}</a>;
}

export function ScrollToTop() {
    const { pathname } = useLocation();
    
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export const getBase64 = (file: any) => new Promise(function (resolve, reject) {
  let reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => resolve(reader.result)
  reader.onerror = (error) => reject('Error: ', error);
})  

export const getBase64String = async (source: any) => {
  if (source) {
      const formData = new FormData();
      const file = await fetch(source).then(r => r.blob());
      formData.append('file', file);
      let parsedFile = await getBase64(formData.get('file'));
      let target = parsedFile.indexOf('base64,');
      parsedFile = parsedFile.slice(target + 7);                                
      return parsedFile;       
  } 
}

// export const useDeptId = (key: string) => {
//   const categories = useSelector((state: RootState) => state.menu.departments);
//   const targetDept: any = categories.find((i: any) => (i.DeptCategory.toLowerCase()).trim() === key.toLowerCase());
//   const deptId = targetDept?.DeptId || 0  
//   return [deptId];
// }

export const useDept = (key: string) => {
  const categories = useSelector((state: RootState) => state.menu.departments);
  const targetDept: any = categories.find((i: any) => (i.DeptCategory.toLowerCase()).trim() === key?.toLowerCase());
  const dept = { deptId: targetDept?.DeptId, deptCategory: targetDept?.DeptCategory }  
  return [dept];
}

export const Card_5 = ({ data, className }: any) => (
  <button
    onClick={() => {}}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 ease-out text-left text-gray-600 hover:bg-gray-100 hover:text-gray-900 ${className}`}
  >
    <span className={`flex-shrink-0 transition-colors duration-150 text-gray-400`}>
      <Circle size={12} />
    </span>
    <span className="font-medium text-xs tracking-tight">{data.Name}</span>
  </button>
)

export const UserMembershipCard = ({ userMemberCard }: any) => {
  // const user = useSelector((i: RootState) => i.user);
  const membersCount = useSelector((i: RootState) => (i.members.membersList).length);
  // const userMemberCard = useSelector((i: RootState) => i.appData.memberCard);
  const readableCardNumber = userMemberCard?.CableCardNo?.match(/.{1,4}/g)?.join('-');
  return (
    <div className="bg-gradient-to-br from-[#0F4C75] via-[#0F4C75] to-[#007E85] rounded-2xl p-4 sm:p-5 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-black opacity-10 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2" />

      {/* Header */}
      <div className="flex justify-between items-center relative z-10 mb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck size={28} className="text-teal-300" />
          <div>
            <h3 className="text-2xl font-bold tracking-wider uppercase leading-tight">{userMemberCard?.AgreementType}</h3>
            {/* <p className="text-[11px] text-blue-200 tracking-widest uppercase">UIHA Family Shield Premium</p> */}
          </div>
        </div>
        <span className="bg-emerald-400/20 border border-emerald-400/50 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 backdrop-blur-sm">
          <CheckCircle size={10} /> Active
        </span>
      </div>

      {/* Card Number */}
      <div className="relative z-10 mb-4">
        <p className="text-[11px] text-blue-200 mb-0.5 uppercase tracking-wider">Card Number</p>
        <p className="text-lg sm:text-xl font-mono tracking-widest drop-shadow-md">
          {readableCardNumber}
        </p>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end relative z-10 gap-3">
        <div>
          <p className="text-[11px] text-blue-200 uppercase tracking-wider mb-0.5">Cardholder</p>
          <p className="text-sm font-bold tracking-wide">{userMemberCard?.Name}</p>
        </div>
        <div>
          <p className="text-[11px] text-blue-200 uppercase tracking-wider mb-0.5">Dependents</p>
          <p className="text-sm font-bold tracking-wide">{membersCount} Members</p>
        </div>
        <div>
          <p className="text-[11px] text-blue-200 uppercase tracking-wider mb-0.5">Valid Upto</p>
          <p className="text-sm font-bold tracking-wide">
            {(new Date(userMemberCard?.DeActivateToDate).toDateString()).slice(4)}
          </p>
        </div>
      </div>
    </div>
  );
};


let razorpayPromise = null;

export const loadRazorpayScript = () => {
    if (razorpayPromise) return razorpayPromise;

    razorpayPromise = new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement('script');
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;

        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);

        document.body.appendChild(script);
    });

    return razorpayPromise;
};

const isTodayBetween = (start: string, end: string) => {    // currently only used by verifyMembershipCard
  const today = new Date();
  const startDate = new Date(start);
  const endDate = new Date(end);
  return today >= startDate && today <= endDate;
};

export const verifyMembershipCard = (card: any) => {
  if (!card.CableCardNo) {
    return false;
  } else if (isTodayBetween(card.DeActivateFromDate, card.DeActivateToDate)) {
    return true;
  } else {
    return false;
  }
}
