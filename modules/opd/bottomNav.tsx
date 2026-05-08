'use client';
import React, { useState } from 'react';
import { Stethoscope, FlaskConical, Calendar, Users, ShoppingCart, Home, Activity } from 'lucide-react';
import { Link } from '@/lib/router';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { BCROY_ID, BSN_ID, SUPREME_ID } from '@/constants';
import { hasAccess } from '@/components/utils';

export default function BottomNavBar() {
    const [activeTab, setActiveTab] = useState('OPD');
    const compCode = useSelector((i: RootState) => i.compCode);
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
    const cart = useSelector((i: RootState) => i.cart);
    const cartLength = Object.values(cart).length;
    const departments = useSelector((i: RootState) => i.menu.departments);
    const hasOpd = departments.find((i: any) => i.DeptCategory === 'OPD')
    const hasInvestigation = departments.find((i: any) => i.DeptCategory === 'INVESTIGATION')
    const hasIpd = departments.find((i: any) => i.DeptCategory === 'IPD')

    let navItems: any[] = [];

    if (compCode === BCROY_ID) {
        navItems = [
            { id: 1, label: 'Home', icon: Stethoscope, to: '/', show: true },
            { id: 2, label: 'About Us', icon: FlaskConical, to: '/aboutUs', show: true },
        ]
    } else if (compCode === BSN_ID) {
        navItems = [
            { id: 3, label: 'Home', icon: Home, to: 'https://next.bankurasevaniketan.com/', show: true, out: true },
        ]
    } else if (compCode === SUPREME_ID) {
        navItems = [
            { id: 4, label: 'Home', icon: Home, to: 'https://supremehealthcare.online/', show: true, out: true },
        ]
    }

    navItems = [
        ...navItems,
        { id: 5, label: 'OPD', icon: Stethoscope, to: '/opd', show: hasOpd},        // hasAccess('OPD', compCode)
        { id: 6, label: 'Lab', icon: FlaskConical, to: '/investigation', show: hasInvestigation},       // hasAccess('LAB_TEST', compCode)
        { id: 7, label: 'IPD', icon: Activity, to: '/ipd', show: hasIpd},       
        { id: 8, label: 'Manage', icon: Calendar, to: '/profile?tab=appn', show: isLoggedIn },
        { id: 9, label: 'Members', icon: Users, to: `/profile?tab=profile`, show: isLoggedIn },
        { id: 10, label: 'Cart', icon: ShoppingCart, to: '/cart', show: hasInvestigation},       // hasAccess('LAB_TEST', compCode)
    ];

    return (
        <nav className="bg-[#0891b2] overflow-hidden sticky bottom-0 left-0 right-0 z-[100] lg:hidden">
            <div className="flex">
                {navItems.flatMap((item) => {
                    if (!item.show) return [];
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;  
                    if (item.out) {
                        return (
                             <a href={item.to} key={item.id} onClick={() => setActiveTab(item.id)} className={`flex-1 flex flex-col items-center justify-center py-2 transition-colors ${isActive ? 'bg-[#0e7490]' : 'hover:bg-[#0e7490]/50'}`}>
                                <div className='relative flex justify-center items-center flex-col'>
                                    <Icon className="w-4 h-4 text-white mb-1" strokeWidth={2} />
                                    <span className="text-white text-xs font-medium">{item.label}</span>
                                    {(item.label === 'Cart' && cartLength) ? <span className='absolute top-[-6px] right-[-17px] p-1 bg-white rounded-full h-4 w-4 flex items-center justify-center'><p className='text-xs'>{cartLength}</p></span> : null}
                                </div>
                            </a>
                        )
                    }              
                    return (
                        <Link to={item.to} key={item.id} onClick={() => setActiveTab(item.id)} className={`flex-1 flex flex-col items-center justify-center py-2 transition-colors ${isActive ? 'bg-[#0e7490]' : 'hover:bg-[#0e7490]/50'}`}>
                            <div className='relative flex justify-center items-center flex-col'>
                                <Icon className="w-4 h-4 text-white mb-1" strokeWidth={2} />
                                <span className="text-white text-xs font-medium">{item.label}</span>
                                {(item.label === 'Cart' && cartLength) ? <span className='absolute top-[-6px] right-[-17px] p-1 bg-white rounded-full h-4 w-4 flex items-center justify-center'><p className='text-xs'>{cartLength}</p></span> : null}
                            </div>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}