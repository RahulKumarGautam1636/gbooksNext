// @ts-nocheck
'use client';
import React, { useMemo, useState } from 'react';
import { Link } from '@/lib/router';
import {
  Building2,
  User,
  MapPin,
  ArrowRight,
  Search,
  Sparkles,
  Users,
  Stethoscope,
  Briefcase,
} from 'lucide-react';
import { agents, getAgentById } from './agents';
import { GridLoader, useFetch } from '@/components/utils';
import { baseUrl } from '@/constants';

const FILTERS = [
  { id: 'all', label: 'All', icon: Sparkles },
  { id: 'company', label: 'Companies', icon: Building2 },
  { id: 'individual', label: 'Individuals', icon: User },
];

export default function AgentsList() {

  const [partnersData, partnerLoading, partnerErr] = useFetch(`${baseUrl}/api/compmast/GetAllChildCompanies?CID=${'KuZ/n6rq%2BWwPTGNkjeF4xw=='}`, 'KuZ/n6rq%2BWwPTGNkjeF4xw==');
  const partnersList = partnersData?.CompanyMasterList || [];  

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = query.length ? partnersList.filter((i: any) => (i.COMPNAME.toLowerCase()).includes(query.toLowerCase())) : partnersList;  

  const totals = useMemo(
    () =>
      agents.reduce(
        (acc, a) => {
          acc.clinics += a.stats.clinicsOnboarded || 0;
          acc.doctors += a.stats.activeDoctors || 0;
          if (a.type === 'company') acc.companies += 1;
          else acc.individuals += 1;
          return acc;
        },
        { clinics: 0, doctors: 0, companies: 0, individuals: 0 }
      ),
    []
  );

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 via-white to-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Trusted partners powering Gbooks
          </div>
          <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Our Agents <span className="bg-linear-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">& Providers</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl text-base sm:text-lg">
            Companies and independent professionals who bring clinics, doctors, and
            labs onto the Gbooks platform.
          </p>

          {/* Quick stats */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl">
            <HeroStat icon={Building2} label="Companies" value={totals.companies} tone="blue" />
            <HeroStat icon={User} label="Individuals" value={totals.individuals} tone="emerald" />
            <HeroStat icon={Stethoscope} label="Clinics" value={totals.clinics} tone="violet" />
            <HeroStat icon={Users} label="Doctors" value={totals.doctors} tone="amber" />
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, tagline, or location"
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition"
            />
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 self-start sm:self-auto">
            {FILTERS.map((f) => {
              const Icon = f.icon;
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
        {/* <div className="mt-3 text-xs text-slate-500">
          Showing <span className="font-semibold text-slate-700">{filtered.length}</span> of {agents.length} agents
        </div> */}
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        {partnerLoading ? 
          <GridLoader count={9} containerClass='grid grid-cols-3 overflow-hidden gap-4' classes='h-[140px] flex-1 rounded-2xl' /> 
          : 
          filtered?.length === 0 ? (
            <div className="text-center py-20 bg-white border border-dashed border-slate-300 rounded-2xl">
              <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="mt-3 text-slate-600 font-medium">No agents match your search</p>
              <p className="text-sm text-slate-500">Try a different keyword or filter.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered?.map((agent, index) => (      // filtered
                <AgentCard key={index} partner={agent} index={index} />
              ))}
            </div>
          )
        }
      </div>
    </div>
  );
}



function AgentCard({ partner, index }) {
  const isCompany = index % 3; // agent.type === 'company';
  const accent = isCompany
    ? {
        ring: 'hover:ring-blue-300',
        bar: 'from-blue-500 to-indigo-500',
        chipBg: 'bg-blue-50',
        chipText: 'text-blue-700',
        icon: 'text-blue-600',
      }
    : {
        ring: 'hover:ring-emerald-300',
        bar: 'from-emerald-500 to-teal-500',
        chipBg: 'bg-emerald-50',
        chipText: 'text-emerald-700',
        icon: 'text-emerald-600',
      };
  const Icon = isCompany ? Building2 : User;

  return (
    <Link
      to={`/agents/${encodeURIComponent(partner.EncCompanyId)}`}
      className={`group relative bg-white rounded-2xl ring-1 ring-slate-200 ${accent.ring} hover:shadow-xl hover:-translate-y-0.5 transition-all overflow-hidden`}
    >
      <div className={`h-1.5 w-full bg-linear-to-r ${accent.bar}`} />
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={isCompany ? 'https://api.dicebear.com/7.x/shapes/svg?seed=medibridge&backgroundColor=2563eb' : 'https://api.dicebear.com/7.x/avataaars/svg?seed=sandeep'}
              alt={partner.COMPNAME}
              className="w-14 h-14 rounded-xl bg-slate-100 object-cover ring-1 ring-slate-200"
            />
            <span className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white ring-1 ring-slate-200 flex items-center justify-center ${accent.icon}`}>
              <Icon className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <span className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${accent.chipBg} ${accent.chipText}`}>
              {isCompany ? 'Company' : 'Individual'}
            </span>
            <h3 className="mt-1.5 font-semibold text-lg text-slate-900 group-hover:text-blue-700 truncate">
              {partner.COMPNAME}
            </h3>
            {/* <p className="text-sm text-slate-500 line-clamp-2 mt-1">{agent.tagline}</p> */}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-sm text-slate-600">
          <MapPin className="w-4 h-4 text-slate-700" />
          <span className='truncate'>{partner.ADDRESS}</span>
        </div>

        {/* <div className="mt-5 grid grid-cols-3 gap-2">
          <Stat label="Clinics" value={agent.stats?.clinicsOnboarded} />
          <Stat label="Doctors" value={agent.stats?.activeDoctors} />
          <Stat label="Years" value={agent.stats?.yearsActive} />
        </div> */}

        <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-xs text-slate-500">
            Since <span className="font-medium text-slate-700">{agent.founded}</span>
          </span>
          <span className="inline-flex items-center text-sm font-medium text-blue-600 group-hover:translate-x-0.5 transition-transform">
            View profile <ArrowRight className="w-4 h-4 ml-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

const agent = getAgentById('medibridge');

function Stat({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-lg py-2 text-center ring-1 ring-slate-100">
      <div className="text-base font-semibold text-slate-900 leading-none">{value}</div>
      <div className="text-[11px] text-slate-500 mt-1">{label}</div>
    </div>
  );
}

function HeroStat({ icon: Icon, label, value, tone }) {
  const tones = {
    blue: 'bg-blue-50 text-blue-700 ring-blue-100',
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    violet: 'bg-violet-50 text-violet-700 ring-violet-100',
    amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  };
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/80 backdrop-blur p-3 ring-1 ring-slate-200">
      <span className={`w-9 h-9 rounded-lg flex items-center justify-center ring-1 ${tones[tone]}`}>
        <Icon className="w-4.5 h-4.5" />
      </span>
      <div>
        <div className="text-lg font-bold text-slate-900 leading-none">{value}</div>
        <div className="text-xs text-slate-500 mt-1">{label}</div>
      </div>
    </div>
  );
}
