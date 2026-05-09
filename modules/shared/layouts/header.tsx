'use client';
import { Link, useNavigate } from '@/lib/router';
import { RootState } from '@/store/store';
import { useDispatch, useSelector } from 'react-redux';
import { setModal } from '@/store/slices/slices';

import { hasAccess, logOut, uType } from '@/components/utils';
import { Activity, Menu, X, Phone, Mail, MapPin, Sun, Moon, User, Users, Calendar, ShoppingCart, LogOut, ChevronDown, Droplet, Stethoscope, Handshake, Contact } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import SecondNavbar from '@/modules/shared/layouts/secondNavbar';

export default function PatientsLayout() {

    const [userMenu, setUserMenu] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn)
    const compCode = useSelector((i: RootState) => i.compCode)
    const user = useSelector((i: RootState) => i.user)
    const compInfo = useSelector((i: RootState) => i.company.info)
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const [loginMenu, setLoginMenu] = useState(false);

    const handleMenu = () => {
      setLoginMenu(true)
      // dispatch(setModal({ name: "LOGIN", state: true, data: { type: uType.PATIENT } }));
    }

    const [hidden, setHidden] = useState(false);
    const lastY = useRef(0);

    useEffect(() => {
      const onScroll = () => {
        const y = window.scrollY;
        setHidden(y > lastY.current && y > 60);
        lastY.current = y;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const LoginMenu = ({ setActive }: { setActive: (active: boolean) => void }) => {
  
      return (
        <>
          <span className='fixed inset-0 bg-gray-100/5' onClick={() => setActive(false)}></span>
          <div className="absolute right-0 mt-2 w-fit rounded-xl bg-white shadow-lg ring-1 ring-black/5 z-[101] top-full" onClick={() => setActive(false)}>
            <ul className="py-3 text-sm text-gray-700 space-y-2 whitespace-nowrap">
              <li className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2" onClick={() => dispatch(setModal({ name: "LOGIN", state: true, data: { type: uType.PATIENT } }))}>
                <div className={`w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center`}>
                  <User className={`w-4 h-4 text-primary-600`} />
                </div>
                <span className="text-gray-700 text-xs font-medium"> As Patient</span>
              </li>
              <li className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 w-full" onClick={() => dispatch(setModal({ name: "LOGIN", state: true, data: { type: uType.DOCTOR } }))}>
                <div className={`w-8 h-8 rounded-full bg-green-100 flex items-center justify-center`}>
                  <Stethoscope className={`w-4 h-4 text-green-600`} />
                </div>
                <div className="text-gray-700 text-xs font-medium w-[80%] inline-block"> As Doctor </div>
              </li>
              <li className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 text-secondary-600 font-medium" onClick={() => dispatch(setModal({ name: "LOGIN", state: true, data: { type: uType.PROVIDER } }))}>
                <div className={`w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center`}>
                  <Handshake className={`w-4 h-4 text-purple-600`} />
                </div>
                <span className="text-gray-700 text-xs font-medium"> As Provider </span>
              </li>
              <li className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2" onClick={() => dispatch(setModal({ name: "LOGIN", state: true, data: { type: uType.MARKETBY } }))}>
                <div className={`w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center`}>
                  <Contact className={`w-4 h-4 text-rose-600`} />
                </div>
                <span className="text-gray-700 text-xs font-medium"> As Marketing Executive </span>
              </li>
            </ul>
          </div>
        </>
      )
    }
  
    const UserMenu = ({ setActive }: any) => {
  
      return (
        <>
          <span className='fixed inset-0 bg-gray-100/5' onClick={() => setActive(false)}></span>
          <div className="absolute right-0 mt-2 w-fit rounded-xl bg-white shadow-lg ring-1 ring-black/5 z-[101] top-full" onClick={() => setActive(false)}>
            <div className="flex items-center gap-3 p-4 border-b border-gray-200">
              <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center">
                <User size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">{user.UserFullName}</p>
              </div>
            </div>
            <ul className="py-2 text-sm text-gray-700 space-y-2 whitespace-nowrap">
              {user.UserLevelSeq === uType.PROVIDER.level ? null : <li>
                <Link to={'/profile?tab=profile'} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2">
                  <div className={`w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center`}>
                    <Users className={`w-4 h-4 text-primary-600`} />
                  </div>
                  <span className="text-gray-700 text-xs font-medium"> Members </span>
                </Link>
              </li>}
              <li>
                <Link to={'/profile?tab=appn'} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2 w-full">
                  <div className={`w-8 h-8 rounded-full bg-green-100 flex items-center justify-center`}>
                    <Calendar className={`w-4 h-4 text-green-600`} />
                  </div>
                  <div className="text-gray-700 text-xs font-medium w-[80%] inline-block">{user.UserLevelSeq === uType.PROVIDER.level ? 'Profile' : 'Appointments / Order Manage'}</div>
                </Link>
              </li>
              <li>
                <div onClick={() => logOut(navigate, compCode)} className="flex items-center px-4 py-1 hover:bg-gray-100 cursor-pointer gap-2">
                  <div className={`w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center`}>
                    <LogOut className={`w-4 h-4 text-primary-600`} />
                  </div>
                  <span className="text-gray-700 text-xs font-medium">Logout</span>
                </div>
              </li>
            </ul>
          </div>
        </>
      )
    }

  return (
    <div className={`sticky top-0 z-50 transition-transform duration-300 ${hidden ? '-translate-y-20' : 'translate-y-0'}`}>
    <nav className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Activity className="text-white w-5 h-5" />
            </div>
            <Link to='/' className="font-bold text-2xl tracking-tight text-slate-800">Gbooks</Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/clinics?page=Clinics" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Find Clinic</Link>
            <Link to="/doctors?page=INTDOCT" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Find Doctors</Link>
            <Link to="/investigation" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Book Lab Test</Link>
            {isLoggedIn ? <Link to="/profile" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Profile</Link> : null}
          </div>

          {/* CTA & Providers */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/agents" className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">For Providers</Link>
            {/* <Link to="/auth" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md">
              Login / Signup
            </Link> */}

            {!isLoggedIn ? (
              <div className="relative inline-block text-left">
                <button onClick={handleMenu} className="bg-gradient-to-r to-secondary-500 from-primary-600 text-black px-7 py-2.5 rounded-md text-sm font-semibold shadow-sm">
                  LOGIN
                </button>
                {loginMenu && <LoginMenu setActive={setLoginMenu} />}
              </div>
            ) : (
              <div className="relative inline-block text-left">
                <div className='flex gap-2 items-center' onClick={() => setUserMenu(true)}>
                  <Link to={"#"} className="w-11 h-11 bg-blue-900 rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-primary-800 transition">
                    <User className="h-6 w-6 text-white" />
                  </Link>
                  <div>
                    <p className="text-sm font-medium text-gray-800 whitespace-nowrap">{user.UserFullName}</p>
                    <span className="text-sm font-medium text-gray-400 whitespace-nowrap">{uType[user.UserType]?.description === 'Customer' ? 'Patient' : uType[user.UserType]?.description}</span>
                  </div>
                  <ChevronDown />
                </div>
                {userMenu && <UserMenu setActive={setUserMenu} />}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen((i) => !i)} className="text-slate-600">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white py-3 space-y-1">
            <Link to="/clinics?page=Clinics" className="block px-2 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>
              Find Clinic
            </Link>
            <Link to="/doctors?page=INTDOCT" className="block px-2 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>
              Find Doctors
            </Link>
            <Link to="/investigation" className="block px-2 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>
              Book Lab Test
            </Link>
            <Link to="/agents" className="block px-2 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>
              For Providers
            </Link>

            <div className="pt-2 border-t border-slate-200">
              {!isLoggedIn ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    dispatch(setModal({ name: 'LOGIN', state: true, data: { type: uType.PATIENT } }));
                  }}
                  className="w-full text-left px-2 py-2 text-sm font-semibold text-primary-700"
                >
                  Login
                </button>
              ) : (
                <>
                  <Link to="/profile" className="block px-2 py-2 text-sm font-medium text-slate-700" onClick={() => setMobileMenuOpen(false)}>
                    Profile
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logOut(navigate, compCode);
                    }}
                    className="w-full text-left px-2 py-2 text-sm font-medium text-slate-700"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
    <SecondNavbar />
    </div>
  );
}