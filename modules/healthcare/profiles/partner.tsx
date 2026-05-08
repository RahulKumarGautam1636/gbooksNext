// @ts-nocheck
'use client';
import React, { useEffect, useState } from 'react';
import { data, Link, useParams } from '@/lib/router';
import {
  Building2,
  User,
  MapPin,
  Mail,
  Phone,
  Globe,
  CalendarDays,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Users,
  Stethoscope,
  Sparkles,
  Share2,
  BadgeCheck,
  PhoneOutgoing,
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { getAgentById } from '../agents/agents';
import InviteLinkSection from '../agents/invite';
import axios from 'axios';
import { baseUrl, srcUrl } from '@/constants';

export default function PartnerProfile() {
  const { agentId } = useParams();
  const agent = getAgentById('medibridge');

  const user = useSelector((i: RootState) => i.user);
  const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
  const [partnerCompanies, setPartnerCompanies] = useState([]); 

  const getPartnerCompanies = async () => {
    const body = { UserName: user.RegMob1, UserPassword: user.UserPassword, EncCompanyId: user.EncCompanyId };
    const res = await axios.post(`${baseUrl}/api/UserAuth/CheckCompLogin`, body);
    if (res.data[0].UserId) {
      setPartnerCompanies(res.data[0].UserCompList);
    }
  }

  useEffect(() => {
    if (!isLoggedIn || !user.UserPassword) return;
    getPartnerCompanies()
  }, [isLoggedIn, user.UserPassword])

  if (!agent && !isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Agent not found</h1>
          <p className="mt-2 text-slate-600">The agent you are looking for does not exist.</p>
          <Link to="/agents" className="mt-4 inline-flex items-center text-blue-600 font-medium">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to agents
          </Link>
        </div>
      </div>
    );
  }

  const isCompany = agent.type === 'company';
  const accent = isCompany
    ? { from: 'from-blue-600', via: 'via-indigo-600', to: 'to-violet-600', text: 'text-blue-700', chip: 'bg-blue-50 text-blue-700' }
    : { from: 'from-emerald-600', via: 'via-teal-600', to: 'to-cyan-600', text: 'text-emerald-700', chip: 'bg-emerald-50 text-emerald-700' };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className={`absolute inset-0 bg-linear-to-br ${accent.from} ${accent.via} ${accent.to}`} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.25),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.07]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-28">
          <Link
            to="/agents"
            className="inline-flex items-center text-sm text-white/80 hover:text-white mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> All agents
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end gap-6">
            <div className="relative">
              <img
                src={agent.logo}
                alt={user.Name || agent?.name}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-white object-cover ring-4 ring-white/30 shadow-2xl"
              />
              <span className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-lg ring-2 ring-white">
                <BadgeCheck className="w-5 h-5" />
              </span>
            </div>
            <div className="flex-1 text-white">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-2.5 py-1 text-[11px] uppercase tracking-wider font-semibold ring-1 ring-white/20">
                {isCompany ? <Building2 className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                {isCompany ? 'Company Agent' : 'Individual Agent'}
              </div>
              <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
                {user.Name || agent?.name}
              </h1>
              <p className="mt-2 text-white/85 max-w-2xl">{agent.tagline}</p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/85">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {user.Address || agent?.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <PhoneOutgoing className="w-4 h-4" /> {user.RegMob1 || agent?.phone}
                </span>
                {agent.website && (
                  <a
                    href={agent.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-white underline-offset-4 hover:underline"
                  >
                    <Globe className="w-4 h-4" /> Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats card overlapping hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl ring-1 ring-slate-200 p-2 sm:p-3 grid grid-cols-3 gap-2">
          <StatCard icon={Stethoscope} tone="blue" label="Clinics onboarded" value={agent.stats.clinicsOnboarded} />
          <StatCard icon={Users} tone="emerald" label="Active doctors" value={agent.stats.activeDoctors} />
          <StatCard icon={Sparkles} tone="amber" label="Years active" value={agent.stats.yearsActive} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-3 gap-8">
        {/* Left: about + work */}
        <div className="lg:col-span-2 space-y-6">
          <Section title="About">
            <p className="text-slate-700 leading-relaxed">{agent.about}</p>
          </Section>

          <Section title="What they do" icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {agent.work.map((item) => (
                <li key={item} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 ring-1 ring-slate-100 text-slate-700 text-sm">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            title="Clinics onboarded"
            icon={<Stethoscope className="w-5 h-5 text-blue-600" />}
            count={agent.clinics.length}
          >
            {agent.clinics.length === 0 ? (
              <EmptyState text="No clinics listed yet." />
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {partnerCompanies.map((clinic) => (    // agent.clinics
                  <Link
                    key={clinic.EncCompanyId}
                    to={`/clinics/${clinic.EncCompanyId}`}
                    className="group flex items-center justify-between gap-3 p-4 rounded-xl ring-1 ring-slate-200 hover:ring-blue-400 hover:shadow-md hover:-translate-y-0.5 transition-all bg-white"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center shrink-0">
                        {/* <Stethoscope className="w-5 h-5" /> */}
                        <img
                          className='h-full w-full'
                          src={`${srcUrl}/Content/CompanyLogo/${clinic.LogoUrl}`} 
                          onError={({ currentTarget }) => {
                            currentTarget.onerror = null;                                   // prevents looping
                            currentTarget.src = '/img/logo/opd2.png';
                          }}
                          alt={clinic.COMPNAME}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900 group-hover:text-blue-700 truncate">
                          {clinic.COMPNAME}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 truncate">
                          Mangaluru · joined Aug 5, 2024
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </Section>
          <InviteLinkSection partnerId={user.PartyCode} />
        </div>
            
        {/* Right: employees + contact */}
        <aside className="space-y-6">
          {isCompany && (
            <Section
              title="Team"
              icon={<Users className="w-5 h-5 text-blue-600" />}
              count={agent.employees.length}
            >
              {agent.employees.length === 0 ? (
                <EmptyState text="No team members listed." />
              ) : (
                <div className="space-y-2.5">
                  {agent.employees.map((emp) => (
                    <Link
                      key={emp.id}
                      to={`/agents/${agent.id}/employees/${emp.id}`}
                      className="group flex items-center gap-3 p-3 rounded-xl ring-1 ring-slate-200 hover:ring-blue-400 hover:shadow-sm transition-all bg-white"
                    >
                      <img
                        src={emp.avatar}
                        alt={emp.name}
                        className="w-12 h-12 rounded-full bg-slate-100 object-cover ring-2 ring-white shadow-sm"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-slate-900 group-hover:text-blue-700 truncate">
                          {emp.name}
                        </div>
                        <div className="text-xs text-slate-500 truncate">{emp.role}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                    </Link>
                  ))}
                </div>
              )}
            </Section>
          )}

          <Section title="Get in touch" icon={<Share2 className="w-5 h-5 text-blue-600" />}>
            <div className="space-y-2">
              {agent.email && (
                <ContactRow icon={Mail} label={agent.email} href={`mailto:${agent.email}`} />
              )}
              {agent.phone && (
                <ContactRow icon={Phone} label={agent.phone} href={`tel:${agent.phone}`} />
              )}
              {agent.website && (
                <ContactRow icon={Globe} label={agent.website.replace(/^https?:\/\//, '')} href={agent.website} external />
              )}
            </div>
          </Section>
        </aside>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, tone }) {
  const tones = {
    blue: 'from-blue-500 to-indigo-500',
    emerald: 'from-emerald-500 to-teal-500',
    amber: 'from-amber-500 to-orange-500',
  };
  return (
    <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl hover:bg-slate-50 transition">
      <span className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-linear-to-br ${tones[tone]} text-white flex items-center justify-center shadow-md shrink-0`}>
        <Icon className="w-5 h-5" />
      </span>
      <div className="min-w-0">
        <div className="text-xl sm:text-2xl font-bold text-slate-900 leading-none">{value}</div>
        <div className="text-xs text-slate-500 mt-1.5 truncate">{label}</div>
      </div>
    </div>
  );
}

function Section({ title, icon, count, children }) {
  return (
    <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="font-bold text-lg text-slate-900">{title}</h2>
        </div>
        {typeof count === 'number' && (
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
            {count}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function ContactRow({ icon: Icon, label, href, external }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition text-sm"
    >
      <span className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100 text-slate-600 group-hover:text-blue-700 flex items-center justify-center transition shrink-0">
        <Icon className="w-4 h-4" />
      </span>
      <span className="text-slate-700 group-hover:text-blue-700 truncate">{label}</span>
    </a>
  );
}

function EmptyState({ text }) {
  return (
    <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/50">
      <p className="text-slate-500 text-sm">{text}</p>
    </div>
  );
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}
