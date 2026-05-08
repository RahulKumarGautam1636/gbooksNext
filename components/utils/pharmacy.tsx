'use client';
import { addToCart, dumpCart, removeFromCart } from "@/store/slices/slices";
import store, { RootState } from "@/store/store";
import { Check, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "@/lib/router";
import { getFallbackImg } from "../init";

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


export const ProductCard = ({ data, width='100%', type='grid', parent='', customClass='' }) => {

  // const compCode = useSelector((i: RootState) => i.compCode);
  const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
  const vType = useSelector((i: RootState) => i.company.vType);
  const isAdded = useSelector((i: RootState) => Object.values(i.cart).some((x : any) => x.LocationItemId === data.LocationItemId));

  const [activePackSize, setPackSize] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // console.log(`Product card --------------------------- ${parent}`);  

  useEffect(() => {
		const packSizeList = data.ItemPackSizeList;
		if (packSizeList && packSizeList?.length) {
			const firstSizeId = packSizeList[0];
			setPackSize(firstSizeId);
		} else {
			setPackSize('');
		}
	},[data])

  const handlePackSize = (i) => {
		if (i.CodeId === packSize().PackSizeId) return;
		setPackSize(i);
	}

  const packSize = () => {      
    return computeWithPackSize(data, activePackSize, vType);
  }

  const packSizeList = data.ItemPackSizeList?.map((i: any) => (
    <div onClick={() => handlePackSize(i)} key={i.CodeId} className={`px-2 pt-[0.0.85rem] pb-[0.12rem] border rounded-xl ${i.CodeId === packSize().PackSizeId ? 'bg-blue-50 border-blue-100' : 'bg-slate-100 border-gray-200'}`} >
      <span className={`text-[0.75rem] font-medium ${i.CodeId === packSize().PackSizeId ? 'text-blue-600' : 'text-gray-700'}`}>{i.Description}</span>
    </div>
  ));

  const handleAdd = (e: any) => {
    e.stopPropagation();
    add2Cart(isAdded, data, packSize, dispatch);
  }

  // const handleBuyNow = () => {
  //   buyNow(data, packSize, dispatch, router);
  // }

  if (type === 'list') {
    return (
      <div className={`bg-white rounded-lg shadow-1 p-4 ${customClass}`}>
        <div className="flex gap-4">
          <Link to={`/product/${data.ItemId}`} className="flex-shrink-0">
            <img src={data.ItemImageURL.trim() ? data.ItemImageURL : getFallbackImg()} className="w-20 h-20 object-contain rounded" />
          </Link>
          <Link to={`/product/${data.ItemId}`} className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">{data.Description}</h3>
            <p className="text-xs text-gray-500 mb-2">{data.CategoryName}</p>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-bold text-red-600">₹{packSize().SRate}</span>
              <span className="text-xs text-gray-400 line-through">{packSize().ItemMRP}</span>
            </div>
            {/* <div className="inline-block">
              <span className="px-2 py-1 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded">{product.quantity}</span>
            </div> */}

            {packSizeList.length ? <div className='flex gap-1'>{packSizeList}</div> : ''}
          </Link>

          {locationId && !packSize().StockQty ? 
          <div className="flex-shrink-0">
            <button onClick={handleAdd} className="px-4 py-2 text-xs font-medium text-cyan-600 bg-cyan-100 rounded hover:bg-cyan-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isAdded ? 'Added' : 'Add to cart'}
            </button>
          </div> : 
          <div className="flex items-center gap-1 mt-2">
            <X className="w-3 h-3 text-red-600" />
            <span className="text-xs font-medium text-red-600">Out of Stock</span>
          </div>}
        </div>
      </div>
    )
  } else {
    return (
        <div className={`bg-white rounded-lg shadow-1 overflow-hidden border border-gray-200 ${customClass}`}>
            <div className="relative p-4 border-b border-gray-200">
                <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  12%<br />OFF
                </div>
                <Link to={`/product/${data.ItemId}`} className="flex items-center justify-center h-36">
                    <img src={data.ItemImageURL.trim() ? data.ItemImageURL : getFallbackImg()} alt="Muci Bael Micro-Granules" className="max-h-full max-w-full object-contain" />
                </Link>
                <div className="absolute bottom-3 left-3">{packSizeList}</div>
            </div>

            <div className="p-3 bg-gray-100">
                <Link to={`/product/${data.ItemId}`}>
                  <h3 className="text-gray-800 font-medium text-sm mb-1.5 truncate">{data.Description.slice(0, 20)}</h3>
                  <div className="flex items-center gap-4 mb-2">
                      <span className="text-gray-900 font-bold">₹ {packSize().SRate}</span>
                      <span className="text-gray-400 line-through text-xs">₹ {packSize().ItemMRP}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-3">
                      {packSize().StockQty ? <>
                          <Check className="w-4 h-4 text-green-600" />
                          <span className="text-green-600 text-xs font-medium">Available in Stock</span>
                      </> : <span className="text-rose-600 text-xs font-medium">Out of Stock</span>}
                  </div>
                </Link>
              <div className="flex gap-2">
                <button onClick={handleAdd} className="flex-1 border border-blue-500 text-blue-600 py-2 rounded font-medium text-sm hover:bg-blue-50 transition-colors">{isAdded ? 'Added' : 'Add to cart'}</button>
                <button className="flex-1 bg-blue-500 text-white py-2 rounded font-medium text-sm hover:bg-blue-600 transition-colors">Buy now</button>
                {/* <button className="border border-gray-300 p-2 rounded hover:bg-gray-50 transition-colors">
                    <Heart className="w-5 h-5 text-gray-600" />
                </button> */}
              </div>
            </div>
        </div>
    )
  }
}


export const AddToCartBtn = ({ type, product, useAuth, qty, addCart, buyNow, classes, styles }: any) => {

  const locationId = useSelector((i: RootState) => i.appData.location.LocationId);
  const vType = useSelector((i: RootState) => i.company.vType);
  const cart = useSelector((i: RootState) => i.cart);
  const inCart = Object.values(cart).find(i => i.LocationItemId === product.LocationItemId);
  const isAdded = inCart?.LocationItemId;
  const dispatch = useDispatch();

  let isValid;    
  if (useAuth) isValid = !locationId || qty;
  else isValid = true;
  const isRestaurant = (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT');

  if (type === 'productCard1') {
      return (
          <>
              {isAdded ? 
                  <div className={`btn btn-outline-primary`}> 
                      <button onClick={() => {if (inCart.count !== 1) dispatch(addToCart({...inCart, count: inCart.count - 1}))}} className='bx bx-minus align-middle'>-</button>
                      <p>{inCart.count} &nbsp;</p>
                      <button className='bx bx-plus align-middle' onClick={() => dispatch(addToCart({...inCart, count: inCart.count + 1}))}></button>
                  </div> :
                  <button onClick={addCart} className={`btn btn-outline-primary ${isValid ? '' : 'opacity-50 pe-none'}`}>{isAdded ? 'Remove' : 'Add to cart'}</button> 
              }
              {isRestaurant || <button onClick={buyNow} className={`btn btn-outline-primary ${isValid ? '' : 'opacity-50 pe-none'}`}>Buy now</button>}    
          </>
      )
  } else if (type === 'productPage') {
    return (
      <button onClick={addCart} className={`flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 flex items-center justify-center gap-2 rounded-tr-lg rounded-br-lg ${isValid ? '' : 'opacity-50 pointer-events-none'}`} style={{height: '-webkit-fill-available'}}>
          <ShoppingCart size={20} /> {isAdded ? 'REMOVE' : 'ADD TO CART'}
      </button>
    )
    // return (
    //   <button onClick={addCart} className={`flex-1 bg-purple-500 border-r border-gray-200 !rounded-none ${isValid ? '' : 'opacity-50 pointer-events-none'}`}>{isAdded ? 'REMOVE' : 'ADD TO CART'}</button>
    // )
  }

}
