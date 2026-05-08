// @ts-nocheck
'use client';
import { MyModal } from "@/components/modals";
import { filterUnique, GridLoader, groupBy, useFetch } from "@/components/utils";
import { baseUrl } from "@/constants";
import { useState, useCallback } from "react";

const PRODUCTS = 
// [
  {
    id: "clinic",
    label: "Clinic",
    description: "General healthcare clinics & private practices",
    token: "CLINIC",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    selectedBorder: "border-blue-500",
    selectedBg: "bg-blue-50/40",
    checkBg: "bg-blue-500",
    badgeBg: "bg-blue-50",
    badgeText: "text-blue-700",
    badgeDot: "bg-blue-400",
  }
  // ,
  // {
  //   id: "diagnostic",
  //   label: "Diagnostic",
  //   description: "Labs, imaging & diagnostic centers",
  //   token: "DIAGNOSTIC",
  //   icon: (
  //     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  //       <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
  //     </svg>
  //   ),
  //   iconBg: "bg-emerald-50",
  //   iconColor: "text-emerald-600",
  //   selectedBorder: "border-emerald-500",
  //   selectedBg: "bg-emerald-50/40",
  //   checkBg: "bg-emerald-500",
  //   badgeBg: "bg-emerald-50",
  //   badgeText: "text-emerald-700",
  //   badgeDot: "bg-emerald-400",
  // },
  // {
  //   id: "polyclinic",
  //   label: "Polyclinic",
  //   description: "Multi-specialty polyclinic facilities",
  //   token: "POLYCLINIC",
  //   icon: (
  //     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  //       <rect x="2" y="7" width="20" height="14" rx="2" />
  //       <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
  //       <line x1="12" y1="12" x2="12" y2="16" />
  //       <line x1="10" y1="14" x2="14" y2="14" />
  //     </svg>
  //   ),
  //   iconBg: "bg-violet-50",
  //   iconColor: "text-violet-600",
  //   selectedBorder: "border-violet-500",
  //   selectedBg: "bg-violet-50/40",
  //   checkBg: "bg-violet-500",
  //   badgeBg: "bg-violet-50",
  //   badgeText: "text-violet-700",
  //   badgeDot: "bg-violet-400",
  // },
// ];

const EXPIRY_OPTIONS = [
  { label: "7 days", value: "7d" },
  { label: "14 days", value: "14d" },
  { label: "30 days", value: "30d" },
  { label: "No expiry", value: "never" },
];

function generateToken() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

function CheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2 6 5 9 10 3" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function InviteModal({ product, onClose, partnerId }: any) {
  const [copied, setCopied] = useState(false);
  const [expiry, setExpiry] = useState("7d");
  const [link] = useState(() => `http://192.168.0.127:3001/#/for-clinics/?PID=${partnerId}&product=${product.Description}&type=reg`);
  // const [link] = useState(() => `http://192.168.0.127:3001/#/clinic/login/?PID=${partnerId}&verticle=${product.ItemGroup}&type=reg`);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(link).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [link]);

  const handleWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`You're invited to join our ${product.ItemGroup} network:\n\n${link}`)}`);
  };

  const handleEmail = () => {
    window.open(`mailto:?subject=Invitation to join our ${product.ItemGroup} network&body=${encodeURIComponent(`Hi,\n\nYou're invited to join our healthcare network as a ${product.ItemGroup}.\n\nUse this link to register:\n${link}\n\nThis invitation is valid for ${expiry === "never" ? "an unlimited time" : expiry}.\n\nLooking forward to having you on board!`)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Invite link ready</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              Share with {product.ItemGroup.toLowerCase()} owners to join your network
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100 -mt-0.5"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-6 pb-6 space-y-5">
          {/* Product badge */}
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${PRODUCTS.badgeBg} ${PRODUCTS.badgeText}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${PRODUCTS.badgeDot}`} />
            {product.ItemGroup}
          </div>

          {/* Link box */}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Invite link</p>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
              <span className="flex-1 text-xs font-mono text-gray-700 truncate">{link}</span>
              <button
                onClick={handleCopy}
                className={`cursor-pointer flex-shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-150 ${
                  copied
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {copied ? (
                  <>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="2 6 5 9 10 3" />
                    </svg>
                    Copied
                  </>
                ) : (
                  <>
                    <CopyIcon />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Expiry selector */}
          {/* <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Link expiry</p>
            <div className="grid grid-cols-4 gap-1.5">
              {EXPIRY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setExpiry(opt.value)}
                  className={`py-2 text-xs font-medium rounded-lg border transition-all duration-150 ${
                    expiry === opt.value
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {opt.ItemGroup}
                </button>
              ))}
            </div>
          </div> */}

          {/* Divider */}
          <div className="border-t border-gray-100" />

          {/* Share buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleWhatsApp}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-150"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </button>
            <button
              onClick={handleEmail}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-150"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Email
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center">
            Owners who open this link will register directly under your partner account.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function InviteLinkSection({ partnerId }: any) {
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [productList, productsLoading, productsError] = useFetch(`${baseUrl}/api/item/Get_AllLinkItemsPagination?CID=${'KuZ/n6rq%2BWwPTGNkjeF4xw=='}&ItemGroupId=0&ItemId=0&DeptId=0&SubCatId=0&TPAId=0&PartyCode=0&PageNo=1&PageSize=21&SearchStr=`, 'KuZ/n6rq%2BWwPTGNkjeF4xw==');

  const productsList = productList?.ItemSupplierLinkList || []; 
  const products = filterUnique(productsList, 'ItemGroup') 

  const handleSelect = (item) => {
    setSelected(item)
    setModalOpen(true);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      {/* Section header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="font-bold text-lg text-slate-900">Invite clinic owners</h2>
          <p className="text-sm text-gray-500 mt-1 max-w-sm">Choose a product type and generate a personalized invite link to share.</p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-500 text-xs font-medium px-2.5 py-1 rounded-full">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
          </svg>
          Partner referral
        </span>
      </div>

      {/* Product type label */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Select product type</p>

      {productsLoading ? <GridLoader count={6} containerClass='grid grid-cols-3 overflow-hidden gap-4 mb-4' classes='h-[140px] flex-1 rounded-2xl' /> :
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        {products.map((product) => {
          const isSelected = selected?.AutoId === product.AutoId;
          return (
            <button key={product.AutoId} onClick={() => handleSelect(product)} className={`cursor-pointer relative text-left p-4 rounded-xl border-2 transition-all duration-150 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isSelected ? `${PRODUCTS.selectedBorder} ${PRODUCTS.selectedBg}` : "border-gray-100 hover:border-gray-200 hover:bg-gray-50/60"}`}>
              <div className={`absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-150 ${isSelected ? `${PRODUCTS.checkBg} scale-100 opacity-100` : "scale-50 opacity-0"}`}>
                <CheckIcon />
              </div>
              <div className={`w-10 h-10 rounded-xl ${PRODUCTS.iconBg} ${PRODUCTS.iconColor} flex items-center justify-center mb-3`}>{PRODUCTS.icon}</div>
              <p className="text-sm font-semibold text-gray-800 mb-0.5">{product.ItemGroup}</p>
              {/* <p className="text-xs text-gray-500 leading-relaxed">{product.Description}</p> */}
            </button>
          );
        })}
      </div>}

      {/* <button onClick={handleGenerate} disabled={!selected} className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 ${selected ? "bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.99]" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
        </svg>
        {selected ? `Generate ${selected.ItemGroup} invite link` : "Select a product to continue"}
      </button> */}
      {/* {<ProductModal partnerId={partnerId} product={modalProduct} productsList={productsList} onClose={() => setModalOpen(false)} />} */}
      <MyModal handleClose={setModalOpen} isActive={modalOpen} name='local-modal' classes='lg:py-10' containerClass={'w-full max-w-[55rem]'} child={<ProductModal partnerId={partnerId} product={selected} productsList={productsList} onClose={() => setModalOpen(false)} />} />
    </div>
  );
}


const ProductModal = ({ partnerId, product, productsList }: any) => {

  const [modalOpen, setModalOpen] = useState(false);
  const products = productsList.filter((i: any) => i.ItemGroup === product?.ItemGroup)
  const [selected, setSelected] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleGenerate = () => {
    if (!selected) return;
    setSelectedProduct(selected);
    setModalOpen(true);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      {/* Section header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="font-bold text-lg text-slate-900">Invite clinic owners</h2>
          <p className="text-sm text-gray-500 mt-1 max-w-sm">Choose a product type and generate a personalized invite link to share.</p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 bg-gray-50 border border-gray-200 text-gray-500 text-xs font-medium px-2.5 py-1 rounded-full">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
          </svg>
          Partner referral
        </span>
      </div>

      {/* Product type label */}
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Select product type</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5 max-h-[23.5rem] overflow-auto">
        {products.map((product) => {
          const isSelected = selected?.AutoId === product.AutoId;
          return (
            <button key={product.AutoId} onClick={() => setSelected(product)} className={`cursor-pointer relative text-left p-4 rounded-xl border-2 transition-all duration-150 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${isSelected ? `${PRODUCTS.selectedBorder} ${PRODUCTS.selectedBg}` : "border-gray-100 hover:border-gray-200 hover:bg-gray-50/60"}`}>
              <div className={`absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-150 ${isSelected ? `${PRODUCTS.checkBg} scale-100 opacity-100` : "scale-50 opacity-0"}`}>
                <CheckIcon />
              </div>
              <div className={`w-10 h-10 rounded-xl ${PRODUCTS.iconBg} ${PRODUCTS.iconColor} flex items-center justify-center mb-3`}>{PRODUCTS.icon}</div>
              <p className="text-sm font-semibold text-gray-800 mb-0.5">{product.Description}</p>
              {/* <p className="text-xs text-gray-500 leading-relaxed">{product.Description}</p> */}
            </button>
          );
        })}
      </div>

      <button onClick={handleGenerate} disabled={!selected} className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 ${selected ? "bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.99]" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
        </svg>
        {selected ? `Generate ${selected.ItemGroup} invite link` : "Select a product to continue"}
      </button>

      {modalOpen && product && <InviteModal partnerId={partnerId} product={selectedProduct} onClose={() => setModalOpen(false)} />}
    </div>
  )
}