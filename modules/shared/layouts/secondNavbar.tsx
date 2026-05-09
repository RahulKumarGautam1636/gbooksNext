'use client';

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { setModal } from '@/store/slices/slices';
import { uType } from '@/components/utils';
import { RootState } from '@/store/store';
import { Menu, X, Activity, User, Copy, CopyIcon } from 'lucide-react';
import { MyModal } from '@/components/modals';

const TABS = [
  { label: 'Healthcare',    href: '/landing/clinic' },
  { label: 'Overview',  href: '/landing' },
  { label: 'OPD',       href: '/landing/opd' },
  { label: 'Hospital',  href: '/landing/ipd' },
  { label: 'Pharmacy',  href: '/landing/pharmacy' },
  { label: 'Lab',       href: '/landing/lab' }
];



const SecondNavbar = () => {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="w-full bg-white border-b-2 border-teal-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">

            {/* ── Brand ── */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <div className="h-8 w-8 rounded-lg flex items-center justify-center text-white bg-teal-600">
                <Activity className="w-4 h-4" />
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Gbooks</span>
                <span className="text-sm font-bold text-teal-600">Healthcare</span>
              </div>
            </Link>

            {/* ── Desktop Tabs ── */}
            <nav className="hidden lg:flex items-center gap-1">
              {TABS.map((tab) => {
                const isActive =
                  pathname === tab.href ||
                  (typeof window !== 'undefined' && pathname + window.location.search === tab.href);
                return (
                  <Link
                    key={tab.label}
                    href={tab.href}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'text-teal-600 bg-teal-50 font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
              <span 
                className={`ml-10 px-4 py-1.5 rounded-lg text-sm transition-all cursor-pointer text-blue-600 bg-blue-50 font-semibold`}
                onClick={() => dispatch(setModal({ name: 'LINK_SHARE_MODAL', state: true }))}
              >
                <Copy className="w-4 h-4 inline-block mr-1" /> Share
              </span>
            </nav>

            {/* ── Desktop Actions ── */}
            <div className="hidden lg:flex items-center gap-3">
              {isLoggedIn ? (
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:opacity-80 transition-opacity"
                >
                  <User className="w-4 h-4" />
                  Profile
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => dispatch(setModal({ name: 'LOGIN', state: true, data: { type: uType.PATIENT } }))}
                    className="text-sm font-semibold text-teal-600 hover:opacity-80 transition-opacity"
                  >
                    Sign In
                  </button>
                  <Link
                    href="/for-clinics"
                    className="px-4 py-2 rounded-lg text-white text-sm font-bold bg-teal-600 hover:opacity-90 transition-all shadow-sm"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* ── Mobile Trigger ── */}
            <button
              onClick={() => setIsMobileOpen((s) => !s)}
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {isMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* ── Mobile Dropdown ── */}
        {isMobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg z-50">
            <div className="px-4 py-4 space-y-1">
              {TABS.map((tab) => (
                <Link
                  key={tab.label}
                  href={tab.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-xl text-sm font-medium ${
                    pathname === tab.href ? 'text-teal-600 bg-teal-50' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </Link>
              ))}
              {!isLoggedIn && (
                <div className="pt-3 border-t border-slate-100">
                  <Link
                    href="/for-clinics"
                    onClick={() => setIsMobileOpen(false)}
                    className="block w-full text-center py-2.5 rounded-xl text-white font-bold text-sm bg-teal-600"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <MyModal name='LINK_SHARE_MODAL' child={<InviteModal />} />
    </>
  );
};

export default SecondNavbar;


function InviteModal({ handleClose }: any) {

  const partnerId = useSelector((i: RootState) => i.user.PartyCode) || '';
  const modalData = useSelector((i: RootState) => i.modals.LINK_SHARE_MODAL?.data);
  const product = modalData?.product || { Description: '', ItemGroup: '', LocationItemId: '' };

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  params.set("ref", partnerId);
  params.set("product", product.LocationItemId);
                                                    
  const shareUrl = `${`http://192.168.0.127:3000`}${pathname}?${params.toString()}`;       // window.location.origin
  const [link] = useState(() => shareUrl);
  
  const [copied, setCopied] = useState(false);
  const [expiry, setExpiry] = useState("7d");
  // const [link] = useState(() => `http://192.168.0.127:3000/#/for-clinics/?PID=${partnerId}&product=${product.Description}&type=reg`);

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
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Invite link ready</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              Share with {product.ItemGroup?.toLowerCase()} owners to join your network
            </p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100 -mt-0.5"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="px-6 pb-6 space-y-5">
          {/* Product badge */}
          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700`}>
            <span className={`w-1.5 h-1.5 rounded-full bg-blue-400`} />
            {product.ItemGroup}
          </div>

          {/* Link box */}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Invite link</p>
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
              <span className="flex-1 text-xs font-mono text-gray-700 truncate">{link}</span>
              <button
                onClick={handleCopy}
                className={`cursor-pointer shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all duration-150 ${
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
