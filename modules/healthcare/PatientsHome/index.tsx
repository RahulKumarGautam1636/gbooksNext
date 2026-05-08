'use client';
import Hero from "./Hero";
import MainOfferings from "./MainOfferings";
import TopSpecialties from "./Specialties";


export default function PatientsHome() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Hero />
      <MainOfferings />
      <TopSpecialties />
    </div>
  );
}