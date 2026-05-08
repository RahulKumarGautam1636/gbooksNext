'use client';
import { useEffect } from 'react';
import Init from '@/components/init';
import CommonModals, { AppLoader } from '@/components/modals';
import { ModalsRoute } from '@/lib/routes';
import Authentication from '@/components/Auth';
import Footer from '@/modules/healthcare/Footer';
import { ScrollToTop, IsMobile } from '@/components/utils';
import PatientsLayout from '@/modules/shared/layouts/header';
import { ToastContainer } from 'react-toastify';
import { useSelector } from 'react-redux';
import { tailwindColors } from '@/constants';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const compCode = useSelector((i: any) => i.compCode);

  useEffect(() => {
    const companyColors: Record<string, { primary: string; secondary: string }> = {
      ["WUnfjiDjOBWdyQyZ9zb02w=="]: { primary: 'blue', secondary: 'cyan' },
      ["FFCeIi27FQMTNGpatwiktw=="]: { primary: 'blue', secondary: 'cyan' },
      ["gyQwSnG55dZ7EiB3ltS7kQ=="]: { primary: 'teal', secondary: 'teal' },
      ["WTH83Q9wfQq7ZERlttMz7Q=="]: { primary: 'emerald', secondary: 'cyan' },
      ["Za2mOwLGdnsDt9dWguvATw=="]: { primary: 'blue', secondary: 'cyan' },
      ["aifnM6dIDbX/E491PWmpGQ=="]: { primary: 'teal', secondary: 'teal' },
    };

    function setCompanyTheme(companyId: string) {
      const colors = companyColors[companyId];
      if (!colors || typeof window === 'undefined') return;
      for (let i of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
        document.documentElement.style.setProperty(`--color-primary-${i}`, (tailwindColors as any)[colors.primary][`${i}`]);
        document.documentElement.style.setProperty(`--color-secondary-${i}`, (tailwindColors as any)[colors.secondary][`${i}`]);
      }
    }
    setCompanyTheme(compCode);
  }, [compCode]);

  return (
    <div className='app-container'>
      <Init />
      <PatientsLayout />
      <CommonModals />
      <ModalsRoute />
      <AppLoader />
      <div className='app-content'>
        {children}
      </div>
      <Authentication />
      <Footer />
      <ScrollToTop />
      <IsMobile />
      <ToastContainer className="my-toast" />
    </div>
  );
}
