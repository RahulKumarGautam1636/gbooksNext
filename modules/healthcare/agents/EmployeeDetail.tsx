// @ts-nocheck
'use client';
import React from 'react';
import { Link, useParams } from '@/lib/router';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  Building2,
  Stethoscope,
  BadgeCheck,
  Briefcase,
} from 'lucide-react';
import { getEmployee } from './agents';

export default function EmployeeDetail() {
  const { agentId, empId } = useParams();
  const { agent, employee } = getEmployee(agentId, empId);

  if (!agent || !employee) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">Employee not found</h1>
          <Link to="/agents" className="mt-4 inline-flex items-center text-blue-600 font-medium">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to agents
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-blue-900 to-indigo-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(96,165,250,0.35),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24">
          <Link
            to={`/agents/${agent.id}`}
            className="inline-flex items-center text-sm text-white/80 hover:text-white mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to {agent.name}
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end gap-6">
            <div className="relative">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white object-cover ring-4 ring-white/30 shadow-2xl"
              />
              <span className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg ring-2 ring-white">
                <BadgeCheck className="w-5 h-5" />
              </span>
            </div>
            <div className="flex-1 text-white">
              <Link
                to={`/agents/${agent.id}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-2.5 py-1 text-[11px] uppercase tracking-wider font-semibold ring-1 ring-white/20 hover:bg-white/25 transition"
              >
                <Building2 className="w-3.5 h-3.5" />
                {agent.name}
              </Link>
              <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
                {employee.name}
              </h1>
              <p className="mt-2 text-white/85 flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> {employee.role}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {employee.email && (
                  <a
                    href={`mailto:${employee.email}`}
                    className="inline-flex items-center gap-1.5 text-sm bg-white/10 hover:bg-white/20 ring-1 ring-white/20 backdrop-blur px-3 py-1.5 rounded-lg transition"
                  >
                    <Mail className="w-4 h-4" /> {employee.email}
                  </a>
                )}
                {employee.phone && (
                  <a
                    href={`tel:${employee.phone}`}
                    className="inline-flex items-center gap-1.5 text-sm bg-white/10 hover:bg-white/20 ring-1 ring-white/20 backdrop-blur px-3 py-1.5 rounded-lg transition"
                  >
                    <Phone className="w-4 h-4" /> {employee.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10 space-y-6 pb-12">
        <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-6 shadow-sm">
          <h2 className="font-semibold text-lg text-slate-900 mb-3">About</h2>
          <p className="text-slate-700 leading-relaxed">{employee.bio}</p>
        </section>

        <section className="bg-white rounded-2xl ring-1 ring-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-blue-600" />
              <h2 className="font-semibold text-lg text-slate-900">Clinics they onboarded</h2>
            </div>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              {employee.clinics.length}
            </span>
          </div>
          {employee.clinics.length === 0 ? (
            <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/50">
              <p className="text-slate-500 text-sm">No clinics onboarded yet.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {employee.clinics.map((clinic) => (
                <Link
                  key={clinic.id}
                  to={`/clinic/${clinic.id}`}
                  className="group flex items-center justify-between gap-3 p-4 rounded-xl ring-1 ring-slate-200 hover:ring-blue-400 hover:shadow-md hover:-translate-y-0.5 transition-all bg-white"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-linear-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center shrink-0">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-slate-900 group-hover:text-blue-700 truncate">
                        {clinic.name}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 truncate">
                        {clinic.city} · joined {formatDate(clinic.joinedOn)}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}
