'use client';
/**
 * Route components that conditionally render based on company type.
 * Migrated from routes2.tsx to work with Next.js App Router.
 */
import { useSelector } from 'react-redux';
import { lazy } from 'react';
import { useNavigate } from '@/lib/router';
import { BCROY_ID, bhsId, BNH_ID, BSN_ID, CITIZEN_ID, defaultId, GIRI_ID, HAYATT_ID, RCC_ID, REVIVAL_ID, SUPREME_ID, URJA } from '@/constants';
import DoctorProfile from '@/modules/opd/Doctor';
import PatientProfile from '@/modules/opd/profiles/Patient';
import LabTestPage from '@/modules/opd/LabTestPage';
import LabTestCart from '@/modules/opd/LabTestCart';
import Prescription from '@/modules/opd/reports/prescription';
import Invoices from '@/modules/opd/invoices';
import Reports from '@/modules/opd/reports';
import { NotFound, uType } from '@/components/utils';
import HealthcareHomepage from '@/modules/opd/home';
// import Footer from '@/modules/opd/Footer';
// import Navbar from '@/modules/opd/headers';
// import SupremeHeader from '@/modules/opd/headers/supreme';
// import SupremeFooter from '@/modules/opd/footer/supreme';
// import BSNHeader from '@/modules/opd/headers/bsn';
// import BSNFooter from '@/modules/opd/footer/bsn';
import Modals from '@/modules/opd/modals';
// import GiriDiagnosticFooter from '@/modules/opd/footer/giriDiagnostic';
// import GiriDiagnosticHeader from '@/modules/opd/headers/giriDiagnostic';
// import BCRoyFooter from '@/modules/opd/footer/bcroy';
// import UrjaHeader from '@/modules/opd/headers/urja';
// import UrjaFooter from '@/modules/opd/footer/urja';
import { setModal } from '@/store/slices/slices';
// import RevivalHeader from '@/modules/opd/headers/revival';
// import RevivalFooter from '@/modules/opd/footer/revival';
import Profile from '@/modules/healthcare/profiles';
import { useDispatch } from 'react-redux';
import { RootState } from '@/store/store';

const BCRoyHome = lazy(() => import('@/src-pages/bcroy/home'));
const BCRoyAboutPage = lazy(() => import('@/src-pages/bcroy/bcroyhomeabout'));
const BCRoyPrivacyPolicy = lazy(() => import('@/src-pages/bcroy/privacyPoicy'));
const Specialists = lazy(() => import('@/modules/opd/Specialists'));

// Custom hook to get Redux state
const useAppState = () => {
  const compCode = useSelector((i: RootState) => i.compCode);
  const vType = useSelector((i: RootState) => i.company.vType);
  const appData = useSelector((i: RootState) => i.appData);
  const userInfo = useSelector((i: RootState) => i.user);
  const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
  const b2bMode = appData?.userRegType?.CodeValue === 'Retailer';

  return { compCode, vType, b2bMode, userInfo, isLoggedIn };
};

export const HeaderRoute = () => {
  const { compCode, vType } = useAppState();
  if (vType === 'ErpHospital') {
    if (compCode === BSN_ID || compCode === bhsId || compCode === BNH_ID) {
      // return <BSNHeader />;
    } else if (compCode === SUPREME_ID) {
      // return <SupremeHeader />;
    } else if (compCode === HAYATT_ID) {
      return null;
    } else if (compCode === GIRI_ID) {
      // return <GiriDiagnosticHeader />;
    } else if (compCode === URJA) {
      // return <UrjaHeader />;
    } else if (compCode === REVIVAL_ID) {
      // return <RevivalHeader />;
    } else {
      // return <Navbar />;
    }
  }
  return null;
};

export const FooterRoute = () => {
  const { compCode, vType } = useAppState();

  if (vType === 'ErpHospital') {
    if (compCode === BSN_ID || compCode === bhsId || compCode === BNH_ID) {
      // return <BSNFooter />;
    } else if (compCode === SUPREME_ID) {
      // return <SupremeFooter />;
    } else if (compCode === HAYATT_ID) {
      return null;
    } else if (compCode === GIRI_ID) {
      // return <GiriDiagnosticFooter />;
    } else if (compCode === BCROY_ID) {
      // return <BCRoyFooter />;
    } else if (compCode === URJA) {
      // return <UrjaFooter />;
    } else if (compCode === REVIVAL_ID) {
      // return <RevivalFooter />;
    } else {
      // return <Footer />;
    }
  }
  return null;
};

export const ModalsRoute = () => {
  const { vType } = useAppState();

  if (vType === 'ErpHospital') {
    return <Modals />;
  } else if (vType === 'RESTAURANT' || vType === 'HOTEL' || vType === 'RESORT') {
    return <Modals />;
  }
  return null;
};

export const SpecialistsRoute = () => {
  const { vType } = useAppState();
  if (vType === 'ErpHospital') {
    return <Specialists />;
  }
  return null;
};

export const LabTestPageRoute = () => {
  const { vType } = useAppState();
  if (vType === 'ErpHospital') {
    return <LabTestPage />;
  }
  return null;
};

export const DoctorRoute = () => {
  const { vType } = useAppState();
  if (vType === 'ErpHospital') {
    return <DoctorProfile />;
  }
  return null;
};

export const PrescriptionRoute = () => {
  const { vType } = useAppState();
  if (vType === 'ErpHospital') {
    return <Prescription />;
  }
  return null;
};

export const CartRoute = () => {
  const { vType, isLoggedIn, compCode } = useAppState();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  if (compCode === URJA) {
    if (!isLoggedIn) {
      dispatch(setModal({ name: 'LOGIN', state: true, data: { type: uType.PATIENT, redirect: '/Cart' } }));
      navigate('/investigation');
      return null;
    }
  }
  if (vType === 'ErpHospital') {
    return <LabTestCart />;
  }
  return null;
};

export const DashboradsRoute = () => {
  const { vType } = useAppState();
  if (vType === 'ErpHospital') {
    return <Profile />;
  }
  return null;
};

export const AboutUsRoute = () => {
  const { compCode, vType } = useAppState();
  if (vType === 'ErpHospital') {
    if (compCode === BCROY_ID) {
      return <BCRoyAboutPage />;
    }
  }
  return <NotFound />;
};

export const PrivacyPolicyRoute = () => {
  const { compCode, vType } = useAppState();
  if (vType === 'ErpHospital') {
    if (compCode === BCROY_ID) return <BCRoyPrivacyPolicy />;
    return <NotFound />;
  }
  return <NotFound />;
};

export const InvoicePrintRoute = () => {
  const { vType } = useAppState();
  if (vType === 'ErpHospital') {
    return <Invoices />;
  }
  return null;
};

export const ReportRoute = () => {
  const { vType } = useAppState();
  if (vType === 'ErpHospital') {
    return <Reports />;
  }
  return null;
};
