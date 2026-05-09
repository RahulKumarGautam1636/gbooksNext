"use client";

import React from "react";
import ProductPageTemplate, { ProductConfig } from "./ProductPageTemplate"
import {
  Heart, Users, Calendar, ClipboardList, Pill, FlaskConical,
  CreditCard, BarChart3, Shield, Bell,
  Stethoscope, BedDouble, Microscope,
} from "lucide-react";

// ── Dashboard Visual ──────────────────────────────────────────────────────────
const HospitalDashboard = () => (
  <div className="space-y-4">
    {/* Header */}
    <div className="flex items-center justify-between pb-3 border-b border-white/20">
      <div>
        <p className="text-xs text-white/50 font-medium">OPD Dashboard</p>
        <p className="text-white font-bold text-lg">Dr. Meera Kapoor</p>
      </div>
      <div className="flex items-center gap-2 px-3 py-1.5 bg-green-400/20 rounded-full">
        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
        <span className="text-green-300 text-xs font-bold">OPD ACTIVE</span>
      </div>
    </div>

    {/* Stats row */}
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: "Today's Patients", value: "48", color: "text-teal-300" },
        { label: "In Queue", value: "12", color: "text-amber-300" },
        { label: "Completed", value: "36", color: "text-green-300" },
      ].map((s) => (
        <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center">
          <p className={`text-xl font-extrabold ${s.color}`}>{s.value}</p>
          <p className="text-white/50 text-[10px] mt-0.5">{s.label}</p>
        </div>
      ))}
    </div>

    {/* Patient queue */}
    <div className="space-y-2">
      {[
        { name: "Ravi Kumar", time: "10:30 AM", status: "In Progress", statusColor: "bg-blue-400/20 text-blue-300" },
        { name: "Sunita Patel", time: "10:45 AM", status: "Waiting", statusColor: "bg-amber-400/20 text-amber-300" },
        { name: "Arjun Singh", time: "11:00 AM", status: "Scheduled", statusColor: "bg-white/10 text-white/50" },
      ].map((p) => (
        <div key={p.name} className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white">
              {p.name[0]}
            </div>
            <div>
              <p className="text-white text-xs font-semibold">{p.name}</p>
              <p className="text-white/40 text-[10px]">{p.time}</p>
            </div>
          </div>
          <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${p.statusColor}`}>{p.status}</span>
        </div>
      ))}
    </div>
  </div>
);

// ── Config ────────────────────────────────────────────────────────────────────
const config: ProductConfig = {
  name: "Hospital Management",
  tagline: "Next-Gen Healthcare Operations",
  description:
    "A unified digital ecosystem for modern hospitals. Manage OPD, IPD, EMR, pharmacy, laboratory and billing in one seamless, cloud-based platform.",
  heroHeadline: (
    <>
      Next-Gen <br />
      <span className="text-teal-200">Hospital Ops.</span>
    </>
  ),
  heroBadge: "Healthcare Edition",
  heroStats: [
    { value: "500+", label: "Hospitals" },
    { value: "40%", label: "Reduced Wait Time" },
    { value: "99.9%", label: "Uptime" },
  ],
  accentColor: "teal",
  textAccent: "text-teal-600",
  bgAccent: "bg-teal-600",
  bgAccentLight: "bg-teal-50",
  gradientFrom: "from-teal-600",
  gradientTo: "to-cyan-700",
  heroBg: "bg-linear-to-br from-teal-600 via-teal-700 to-cyan-800",
  dashboardContent: <HospitalDashboard />,
  hidePricing: true,

  // coreServices: [
  //   {
  //     title: "OPD / Polyclinic",
  //     subtitle: "Outpatient Department Management",
  //     description:
  //       "End-to-end outpatient workflow — from patient registration and triage to doctor consultation, prescription and follow-up scheduling. Reduce wait times by up to 40% with smart queuing and real-time token display.",
  //     icon: <Stethoscope className="w-6 h-6" />,
  //     highlights: [
  //       "Walk-in & online appointment booking",
  //       "Smart queue & token management",
  //       "Digital consultation notes & e-prescriptions",
  //       "Automated SMS/WhatsApp reminders",
  //       "Multi-doctor, multi-room scheduling",
  //       "Integrated billing at checkout",
  //     ],
  //     knowMoreHref: "/HospitalManagementSystem/OPD",
  //     cartItem: {
  //       id: "hospital-opd",
  //       productName: "Hospital Management",
  //       planName: "OPD / Polyclinic",
  //       price: "₹4,999",
  //       period: "monthly",
  //       iconBg: "bg-teal-50 text-teal-600",
  //       color: "teal",
  //     },
  //     plans: [
  //       {
  //         name: "Starter",
  //         price: "₹9,000",
  //         period: "/mo",
  //         description: "For small clinics & solo practitioners.",
  //         features: ["Up to 3 Doctors", "Online Appointments", "Digital Prescriptions", "Basic Billing"],
  //         cartItem: { id: "opd-clinic", productName: "OPD / Polyclinic", planName: "Clinic", price: "₹1,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Growth",
  //         price: "₹12,500",
  //         period: "/mo",
  //         description: "For multi-doctor hospitals & polyclinics.",
  //         features: ["Unlimited Doctors", "Smart Queue & Token", "WhatsApp Reminders", "Integrated Billing", "Analytics Dashboard"],
  //         popular: true,
  //         cartItem: { id: "opd-hospital", productName: "OPD / Polyclinic", planName: "Hospital OPD", price: "₹4,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Max",
  //         price: "₹19,500",
  //         period: "/mo",
  //         description: "For multi-doctor hospitals & polyclinics.",
  //         features: ["Unlimited Doctors", "Smart Queue & Token", "WhatsApp Reminders", "Integrated Billing", "Analytics Dashboard"],
  //         cartItem: { id: "opd-hospital", productName: "OPD / Polyclinic", planName: "Hospital OPD", price: "₹4,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Enterprise",
  //         price: "Custom",
  //         period: "",
  //         description: "For large hospital chains & networks.",
  //         features: ["Multi-Branch", "Custom Workflows", "API Access", "Dedicated Support", "SLA Guarantee"],
  //         cartItem: { id: "opd-enterprise", productName: "OPD / Polyclinic", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //     ],
  //   },
  //   {
  //     title: "Hospital / IPD",
  //     subtitle: "Inpatient Department & Ward Management",
  //     description:
  //       "Complete inpatient management — admissions, bed allocation, ward rounds, diet orders, nursing notes and discharge summaries, all in one connected system that keeps every care team in sync.",
  //     icon: <BedDouble className="w-6 h-6" />,
  //     highlights: [
  //       "Real-time bed availability & allocation",
  //       "Admission, transfer & discharge workflows",
  //       "Ward round notes & nursing charting",
  //       "Diet & physio order management",
  //       "Surgeon & anaesthetist scheduling",
  //       "Insurance pre-authorisation & TPA billing",
  //     ],
  //     knowMoreHref: "/HospitalManagementSystem/IPD",
  //     cartItem: {
  //       id: "hospital-ipd",
  //       productName: "Hospital Management",
  //       planName: "Hospital / IPD",
  //       price: "₹7,999",
  //       period: "monthly",
  //       iconBg: "bg-teal-50 text-teal-600",
  //       color: "teal",
  //     },
  //     plans: [
  //       {
  //         name: "Nursing Home",
  //         price: "₹3,999",
  //         period: "/mo",
  //         description: "For small nursing homes up to 30 beds.",
  //         features: ["Up to 30 Beds", "Admission & Discharge", "Basic Nursing Notes", "Ward Billing"],
  //         cartItem: { id: "ipd-nursing", productName: "Hospital / IPD", planName: "Nursing Home", price: "₹3,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Hospital",
  //         price: "₹9,999",
  //         period: "/mo",
  //         description: "For mid-size hospitals with multiple wards.",
  //         features: ["Unlimited Beds", "Ward Round Notes", "Diet & Physio Orders", "Insurance & TPA Billing", "Surgeon Scheduling"],
  //         popular: true,
  //         cartItem: { id: "ipd-hospital", productName: "Hospital / IPD", planName: "Hospital", price: "₹9,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Enterprise",
  //         price: "Custom",
  //         period: "",
  //         description: "For large hospital groups & chains.",
  //         features: ["Multi-Branch & Multi-Floor", "HL7/FHIR Integration", "Custom Discharge Summaries", "Dedicated Support", "SLA Guarantee"],
  //         cartItem: { id: "ipd-enterprise", productName: "Hospital / IPD", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //     ],
  //   },
  //   {
  //     title: "Pharmacy",
  //     subtitle: "Smart Pharmacy & Drug Dispensing",
  //     description:
  //       "Fully integrated pharmacy module — from prescription receipt and stock check to dispensing, billing and reorder. Eliminate dispensing errors with barcode scanning and drug-interaction alerts.",
  //     icon: <Pill className="w-6 h-6" />,
  //     highlights: [
  //       "Prescription-linked dispensing workflow",
  //       "Barcode & batch tracking",
  //       "Expiry & low-stock alerts",
  //       "Drug interaction & allergy checks",
  //       "Supplier purchase orders & GRN",
  //       "GST-compliant pharmacy billing",
  //     ],
  //     knowMoreHref: "/HospitalManagementSystem/Pharmacy",
  //     cartItem: {
  //       id: "hospital-pharmacy",
  //       productName: "Hospital Management",
  //       planName: "Pharmacy",
  //       price: "₹2,999",
  //       period: "monthly",
  //       iconBg: "bg-teal-50 text-teal-600",
  //       color: "teal",
  //     },
  //     plans: [
  //       {
  //         name: "Starter",
  //         price: "₹9,000",
  //         period: "/mo",
  //         description: "For independent pharmacies & medical stores.",
  //         features: ["Inventory Management", "Barcode Scanning", "Expiry Alerts", "GST Billing"],
  //         cartItem: { id: "pharmacy-standalone", productName: "Pharmacy", planName: "Standalone", price: "₹1,499", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Growth",
  //         price: "₹14,800",
  //         period: "/mo",
  //         description: "Integrated with OPD/IPD prescriptions.",
  //         features: ["Prescription-Linked Dispensing", "Drug Interaction Alerts", "Supplier Purchase Orders", "Multi-Counter Support", "Batch & Lot Tracking"],
  //         popular: true,
  //         cartItem: { id: "pharmacy-hospital", productName: "Pharmacy", planName: "Hospital Pharmacy", price: "₹3,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Max",
  //         price: "₹24,500",
  //         period: "/mo",
  //         description: "Integrated with OPD/IPD prescriptions.",
  //         features: ["Prescription-Linked Dispensing", "Drug Interaction Alerts", "Supplier Purchase Orders", "Multi-Counter Support", "Batch & Lot Tracking"],
  //         cartItem: { id: "pharmacy-hospital", productName: "Pharmacy", planName: "Hospital Pharmacy", price: "₹3,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Enterprise",
  //         price: "Custom",
  //         period: "",
  //         description: "For pharmacy chains & multi-branch hospitals.",
  //         features: ["Multi-Branch Inventory", "Central Procurement", "Custom Formulary", "API Integration", "Dedicated Support"],
  //         cartItem: { id: "pharmacy-enterprise", productName: "Pharmacy", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //     ],
  //   },
  //   {
  //     title: "Lab",
  //     subtitle: "Laboratory & Diagnostic Management",
  //     description:
  //       "Digital lab order management with automated sample collection, tracking and NABL-compliant report generation. Patients receive reports on WhatsApp the moment they are validated — no counter visit needed.",
  //     icon: <Microscope className="w-6 h-6" />,
  //     highlights: [
  //       "Test order from OPD/IPD prescription",
  //       "Sample collection & barcode tracking",
  //       "Automated result entry & validation",
  //       "Reference range flags & critical alerts",
  //       "WhatsApp & SMS report delivery",
  //       "NABL-compliant audit trail",
  //     ],
  //     knowMoreHref: "/HospitalManagementSystem/Laboratory",
  //     cartItem: {
  //       id: "hospital-lab",
  //       productName: "Hospital Management",
  //       planName: "Lab",
  //       price: "₹2,499",
  //       period: "monthly",
  //       iconBg: "bg-teal-50 text-teal-600",
  //       color: "teal",
  //     },
  //     plans: [
  //       {
  //         name: "Starter",
  //         price: "₹10,500",
  //         period: "/mo",
  //         description: "For standalone labs & diagnostic centres.",
  //         features: ["Test Order Management", "Sample Barcode Tracking", "Report Generation", "WhatsApp Report Delivery"],
  //         cartItem: { id: "lab-diagnostic", productName: "Lab", planName: "Diagnostic Centre", price: "₹1,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Growth",
  //         price: "₹14,800",
  //         period: "/mo",
  //         description: "Fully integrated with OPD/IPD workflows.",
  //         features: ["OPD/IPD Prescription Linking", "Auto Result Entry & Validation", "Critical Value Alerts", "NABL Audit Trail", "Reference Range Flags"],
  //         popular: true,
  //         cartItem: { id: "lab-hospital", productName: "Lab", planName: "Hospital Lab", price: "₹4,499", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Max",
  //         price: "₹24,500",
  //         period: "/mo",
  //         description: "Fully integrated with OPD/IPD workflows.",
  //         features: ["OPD/IPD Prescription Linking", "Auto Result Entry & Validation", "Critical Value Alerts", "NABL Audit Trail", "Reference Range Flags"],
  //         cartItem: { id: "lab-hospital", productName: "Lab", planName: "Hospital Lab", price: "₹4,499", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //       {
  //         name: "Enterprise",
  //         price: "Custom",
  //         period: "",
  //         description: "For lab chains & multi-branch hospitals.",
  //         features: ["Multi-Branch Lab Network", "LIS Integration", "Custom Report Templates", "API Access", "Dedicated Support"],
  //         cartItem: { id: "lab-enterprise", productName: "Lab", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
  //       },
  //     ],
  //   },
  // ],

  coreServices: [
    {
      title: "OPD / Polyclinic",
      subtitle: "Outpatient Department Management",
      description:
        "End-to-end outpatient workflow — from patient registration and triage to doctor consultation, prescription and follow-up scheduling. Reduce wait times by up to 40% with smart queuing and real-time token display.",
      icon: <Stethoscope className="w-6 h-6" />,
      highlights: [
        "Walk-in & online appointment booking",
        "Smart queue & token management",
        "Digital consultation notes & e-prescriptions",
        "Automated SMS/WhatsApp reminders",
        "Multi-doctor, multi-room scheduling",
        "Integrated billing at checkout",
      ],
      knowMoreHref: "/landing/opd",
      cartItem: {
        id: "hospital-opd",
        productName: "Hospital Management",
        planName: "OPD / Polyclinic",
        price: "₹4,999",
        period: "monthly",
        iconBg: "bg-teal-50 text-teal-600",
        color: "teal",
      },
      plans: [
        {
          name: "Starter",
          price: "₹9,000",
          period: "/mo",
          description: "For small clinics & solo practitioners.",
          features: ["Up to 3 Doctors", "Online Appointments", "Digital Prescriptions", "Basic Billing"],
          cartItem: { id: "opd-clinic", productName: "OPD / Polyclinic", planName: "Clinic", price: "₹1,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Growth",
          price: "₹12,500",
          period: "/mo",
          description: "For multi-doctor clinics scaling their operations.",
          features: ["Everything in Starter, plus:", "Up to 10 Doctors", "Smart Queue & Token", "WhatsApp Reminders", "Integrated Billing", "Patient Portal"],
          popular: true,
          cartItem: { id: "opd-hospital", productName: "OPD / Polyclinic", planName: "Hospital OPD", price: "₹4,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Max",
          price: "₹19,500",
          period: "/mo",
          description: "For large polyclinics & premium care centers.",
          features: ["Everything in Growth, plus:", "Unlimited Doctors", "Telemedicine Integration", "Full EMR History Tracking", "Advanced Analytics Dashboard", "Multi-room Scheduling"],
          cartItem: { id: "opd-hospital-max", productName: "OPD / Polyclinic", planName: "Hospital OPD Max", price: "₹4,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Enterprise",
          price: "Custom",
          period: "",
          description: "For large hospital chains & networks.",
          features: ["Everything in Max, plus:", "Multi-Branch", "Custom Workflows", "API Access", "Dedicated Support", "SLA Guarantee"],
          cartItem: { id: "opd-enterprise", productName: "OPD / Polyclinic", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
      ],
    },
    {
      title: "Hospital / IPD",
      subtitle: "Inpatient Department & Ward Management",
      description:
        "Complete inpatient management — admissions, bed allocation, ward rounds, diet orders, nursing notes and discharge summaries, all in one connected system that keeps every care team in sync.",
      icon: <BedDouble className="w-6 h-6" />,
      highlights: [
        "Real-time bed availability & allocation",
        "Admission, transfer & discharge workflows",
        "Ward round notes & nursing charting",
        "Diet & physio order management",
        "Surgeon & anaesthetist scheduling",
        "Insurance pre-authorisation & TPA billing",
      ],
      knowMoreHref: "/landing/ipd",
      cartItem: {
        id: "hospital-ipd",
        productName: "Hospital Management",
        planName: "Hospital / IPD",
        price: "₹7,999",
        period: "monthly",
        iconBg: "bg-teal-50 text-teal-600",
        color: "teal",
      },
      plans: [
        {
          name: "Nursing Home",
          price: "₹3,999",
          period: "/mo",
          description: "For small nursing homes up to 30 beds.",
          features: ["Up to 30 Beds", "Admission & Discharge", "Basic Nursing Notes", "Ward Billing"],
          cartItem: { id: "ipd-nursing", productName: "Hospital / IPD", planName: "Nursing Home", price: "₹3,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Hospital",
          price: "₹9,999",
          period: "/mo",
          description: "For mid-size hospitals with multiple wards.",
          features: ["Everything in Nursing Home, plus:", "Unlimited Beds", "Ward Round Notes", "Diet & Physio Orders", "Insurance & TPA Billing", "Surgeon Scheduling"],
          popular: true,
          cartItem: { id: "ipd-hospital", productName: "Hospital / IPD", planName: "Hospital", price: "₹9,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Enterprise",
          price: "Custom",
          period: "",
          description: "For large hospital groups & chains.",
          features: ["Everything in Hospital, plus:", "Multi-Branch & Multi-Floor", "HL7/FHIR Integration", "Custom Discharge Summaries", "Dedicated Support", "SLA Guarantee"],
          cartItem: { id: "ipd-enterprise", productName: "Hospital / IPD", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
      ],
    },
    {
      title: "Pharmacy",
      subtitle: "Smart Pharmacy & Drug Dispensing",
      description:
        "Fully integrated pharmacy module — from prescription receipt and stock check to dispensing, billing and reorder. Eliminate dispensing errors with barcode scanning and drug-interaction alerts.",
      icon: <Pill className="w-6 h-6" />,
      highlights: [
        "Prescription-linked dispensing workflow",
        "Barcode & batch tracking",
        "Expiry & low-stock alerts",
        "Drug interaction & allergy checks",
        "Supplier purchase orders & GRN",
        "GST-compliant pharmacy billing",
      ],
      knowMoreHref: "/landing/pharmacy",
      cartItem: {
        id: "hospital-pharmacy",
        productName: "Hospital Management",
        planName: "Pharmacy",
        price: "₹2,999",
        period: "monthly",
        iconBg: "bg-teal-50 text-teal-600",
        color: "teal",
      },
      plans: [
        {
          name: "Starter",
          price: "₹9,000",
          period: "/mo",
          description: "For independent pharmacies & medical stores.",
          features: ["Inventory Management", "Barcode Scanning", "Expiry Alerts", "GST Billing"],
          cartItem: { id: "pharmacy-standalone", productName: "Pharmacy", planName: "Standalone", price: "₹1,499", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Growth",
          price: "₹14,800",
          period: "/mo",
          description: "Integrated pharmacy handling high footfall.",
          features: ["Everything in Starter, plus:", "Prescription-Linked Dispensing", "Supplier Purchase Orders", "Multi-Counter Support", "Basic Reporting"],
          popular: true,
          cartItem: { id: "pharmacy-hospital", productName: "Pharmacy", planName: "Hospital Pharmacy", price: "₹3,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Max",
          price: "₹24,500",
          period: "/mo",
          description: "For advanced clinical pharmacy operations.",
          features: ["Everything in Growth, plus:", "Drug Interaction Alerts", "Batch & Lot Tracking", "Automated Reorder Workflows", "Profitability Analytics"],
          cartItem: { id: "pharmacy-hospital-max", productName: "Pharmacy", planName: "Hospital Pharmacy Max", price: "₹3,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Enterprise",
          price: "Custom",
          period: "",
          description: "For pharmacy chains & multi-branch hospitals.",
          features: ["Everything in Max, plus:", "Multi-Branch Inventory", "Central Procurement", "Custom Formulary", "API Integration", "Dedicated Support"],
          cartItem: { id: "pharmacy-enterprise", productName: "Pharmacy", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
      ],
    },
    {
      title: "Lab",
      subtitle: "Laboratory & Diagnostic Management",
      description:
        "Digital lab order management with automated sample collection, tracking and NABL-compliant report generation. Patients receive reports on WhatsApp the moment they are validated — no counter visit needed.",
      icon: <Microscope className="w-6 h-6" />,
      highlights: [
        "Test order from OPD/IPD prescription",
        "Sample collection & barcode tracking",
        "Automated result entry & validation",
        "Reference range flags & critical alerts",
        "WhatsApp & SMS report delivery",
        "NABL-compliant audit trail",
      ],
      knowMoreHref: "/landing/lab",
      cartItem: {
        id: "hospital-lab",
        productName: "Hospital Management",
        planName: "Lab",
        price: "₹2,499",
        period: "monthly",
        iconBg: "bg-teal-50 text-teal-600",
        color: "teal",
      },
      plans: [
        {
          name: "Starter",
          price: "₹10,500",
          period: "/mo",
          description: "For standalone labs & diagnostic centres.",
          features: ["Test Order Management", "Sample Barcode Tracking", "Report Generation", "WhatsApp Report Delivery"],
          cartItem: { id: "lab-diagnostic", productName: "Lab", planName: "Diagnostic Centre", price: "₹1,999", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Growth",
          price: "₹14,800",
          period: "/mo",
          description: "Integrated labs streamlining internal hospital orders.",
          features: ["Everything in Starter, plus:", "OPD/IPD Prescription Linking", "Auto Result Entry", "Reference Range Flags", "Basic MIS Reports"],
          popular: true,
          cartItem: { id: "lab-hospital", productName: "Lab", planName: "Hospital Lab", price: "₹4,499", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Max",
          price: "₹24,500",
          period: "/mo",
          description: "For high-volume labs requiring clinical safety checks.",
          features: ["Everything in Growth, plus:", "Critical Value Alerts", "NABL Audit Trail", "Third-Party Machine Interfacing (Basic)", "Doctor Commission Tracking"],
          cartItem: { id: "lab-hospital-max", productName: "Lab", planName: "Hospital Lab Max", price: "₹4,499", period: "monthly", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
        {
          name: "Enterprise",
          price: "Custom",
          period: "",
          description: "For lab chains & multi-branch hospitals.",
          features: ["Everything in Max, plus:", "Multi-Branch Lab Network", "HL7 LIS Integration", "Custom Report Templates", "API Access", "Dedicated Support"],
          cartItem: { id: "lab-enterprise", productName: "Lab", planName: "Enterprise", price: "Custom", period: "", iconBg: "bg-teal-50 text-teal-600", color: "teal" },
        },
      ],
    },
  ],

  features: [
    {
      title: "OPD Management",
      description: "Streamline outpatient workflows — registration, triage, doctor queues, consultations and follow-ups in one intelligent system.",
      icon: <Calendar className="w-6 h-6" />,
      size: "wide",
    },
    {
      title: "IPD & Ward Management",
      description: "Manage admissions, bed allocation, ward rounds and discharge planning with full visibility.",
      icon: <Users className="w-6 h-6" />,
    },
    {
      title: "Electronic Medical Records",
      description: "Complete digital patient history, diagnostic reports, prescriptions and clinical notes — always at your fingertips.",
      icon: <ClipboardList className="w-6 h-6" />,
    },
    {
      title: "Smart Pharmacy",
      description: "Automated inventory, drug dispensing, expiry alerts and integration with prescriptions for zero-error dispensing.",
      icon: <Pill className="w-6 h-6" />,
    },
    {
      title: "Laboratory & Diagnostics",
      description: "Digital sample tracking, automated report generation and NABL-compliant quality controls.",
      icon: <FlaskConical className="w-6 h-6" />,
    },
    {
      title: "Billing & Insurance",
      description: "Single-click bills, cashless insurance claims, payment reconciliation and GST-compliant invoicing.",
      icon: <CreditCard className="w-6 h-6" />,
    },
    {
      title: "Analytics & Reporting",
      description: "Real-time dashboards for revenue, patient flow, bed occupancy and department-wise performance.",
      icon: <BarChart3 className="w-6 h-6" />,
    },
    {
      title: "Appointment Scheduling",
      description: "Online and offline appointment booking with SMS/WhatsApp reminders and no-show management.",
      icon: <Bell className="w-6 h-6" />,
    },
    {
      title: "Compliance & Audit",
      description: "NABH-ready audit trails, HIPAA-aligned data security and role-based access controls.",
      icon: <Shield className="w-6 h-6" />,
    },
  ],

  steps: [
    {
      number: "01",
      title: "Onboard in Minutes",
      description: "Import your existing patient data, configure departments and set up doctor schedules — our team handles migration end-to-end.",
    },
    {
      number: "02",
      title: "Connect Every Department",
      description: "OPD, pharmacy, lab and billing share live data so every department works in sync with zero manual handoffs.",
    },
    {
      number: "03",
      title: "Go Live & Scale",
      description: "From day one, your staff gets a clean intuitive interface. Add new facilities and departments as you grow.",
    },
  ],

  testimonials: [
    {
      quote: "Patient wait times dropped 40% in the first month. The OPD queue system is simply brilliant.",
      name: "Dr. Arun Sharma",
      role: "CEO, LifeCare Hospitals",
      avatar: "AS",
    },
    {
      quote: "Pharmacy errors went to near-zero after implementing the smart dispensing module. Remarkable.",
      name: "Rekha Iyer",
      role: "Pharmacy Head, Apollo Chain",
      avatar: "RI",
    },
    {
      quote: "Insurance claim processing that used to take 7 days now takes 24 hours. Outstanding.",
      name: "Mohan Das",
      role: "CFO, Sunrise Medical Centre",
      avatar: "MD",
    },
  ],

  pricingTiers: [
    {
      name: "Clinic",
      price: "₹4,999",
      period: "/month",
      description: "For small clinics & diagnostic centres.",
      features: ["OPD Management", "Basic EMR", "Appointment Scheduling", "Billing", "Up to 5 Doctors"],
      cta: "Start Free Trial",
    },
    {
      name: "Hospital",
      price: "₹14,999",
      period: "/month",
      description: "For mid-size hospitals & nursing homes.",
      features: ["Full OPD + IPD", "Advanced EMR", "Pharmacy & Lab", "Insurance Claims", "Unlimited Doctors", "Analytics Dashboard"],
      cta: "Get Started",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large hospital groups & chains.",
      features: ["All Modules", "Multi-Branch", "NABH Compliance", "HL7/FHIR Integration", "Dedicated Support", "Custom Workflows"],
      cta: "Contact Sales",
    },
  ],
};

export default function HospitalManagementPage() {
  return <ProductPageTemplate config={config} />;
}
