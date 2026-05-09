"use client"

import { Alert } from "@/components/alerts";
import { addToCart, dumpCart, setModal } from "@/store/slices/slices";
import { RootState } from "@/store/store";
import { CheckCircle2, Copy } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const opdPlans = [
    {
        AutoId: 26397,
        ItemId: 214646,
        LocationItemId: 26397,
        Description: "Clinic",
        DepartmentId: 8638,
        SubCategoryId: 8646,
        CostSubcodeDesc: "OPD - INVESTIGATION",
        ItemCode: "T7",
        Prcn: 0,
        SRate: 1999,
        DiscountPer: 0,
        CategoryName: "For small clinics & polyclinics",
        IGSTRATE: 0,
        count: 1,
        testDate: "09/05/2026",
        type: "INVESTIGATION",

        period: "/month",
        planDescription: "For small clinics & polyclinics with up to 3 doctors.",
        features: ["Up to 3 Doctors", "100 Patients/Day", "Smart Queue & Token", "E-Prescriptions", "Basic Billing", "Email Support"],
        cta: "Start Free Trial",
        popular: false,
    },
    {
        AutoId: 1022365,
        ItemId: 805379,
        LocationItemId: 1022365,
        Description: "Hospital OPD",
        DepartmentId: 8638,
        SubCategoryId: 8646,
        CostSubcodeDesc: "OPD - INVESTIGATION",
        ItemCode: "allergY",
        Prcn: 0,
        SRate: 4999,
        DiscountPer: 0,
        CategoryName: "For multi-specialty hospitals",
        IGSTRATE: 0,
        count: 1,
        testDate: "09/05/2026",
        type: "INVESTIGATION",

        period: "/month",
        planDescription: "For multi-specialty hospitals with high patient volumes.",
        features: ["Unlimited Doctors", "Unlimited Patients", "Multi-Room Scheduling", "Vitals & EMR Integration", "Insurance Billing", "WhatsApp Reminders", "Priority Support"],
        cta: "Start Free Trial",
        popular: true,
    },
    {
        AutoId: 1022368,
        ItemId: 805388,
        LocationItemId: 1022444,
        Description: "Enterprise",
        DepartmentId: 8638,
        SubCategoryId: 8646,
        CostSubcodeDesc: "OPD - INVESTIGATION",
        ItemCode: "allergY",
        Prcn: 0,
        SRate: 9999,
        DiscountPer: 0,
        CategoryName: "For hospital chains and multi-branch OPD networks",
        IGSTRATE: 0,
        count: 1,
        testDate: "09/05/2026",
        type: "INVESTIGATION",

        period: "/year",
        planDescription: "For hospital chains and multi-branch OPD networks.",
        features: ["Unlimited Branches", "Central Patient Registry", "Custom Workflows", "API & HIS Integration", "Analytics Dashboard", "Dedicated Account Manager", "24/7 Support"],
        cta: "Contact Sales",
        popular: false,
    }
]

export default function OPDPricing() {

    const dispatch = useDispatch();
    const lab = useSelector((i: RootState) => i.cart);
    const labTests = Object.values(lab);
    const router = useRouter();

    const params = useSearchParams();
    const selectedPlanId = params.get("product");   

    useEffect(() => {
        if (selectedPlanId) {
            const selectedPlan = opdPlans.find(plan => plan.LocationItemId.toString() === selectedPlanId);
            if (selectedPlan) {
                dispatch(dumpCart());
                dispatch(addToCart(selectedPlan));
            }
        }
    }, [selectedPlanId])

    return (
        <section className="py-24 px-6 lg:px-8 bg-slate-50 border-y border-slate-100">
            <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
                <span className="inline-block px-4 py-1.5 mb-5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest border border-teal-100">OPD Pricing</span>
                <h2 className="text-4xl font-extrabold text-slate-900 mb-3">Simple, transparent pricing</h2>
                <p className="text-slate-500">No setup fees. No per-patient charges. Cancel anytime.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 items-start">
                {opdPlans.map((plan, i) => {
                
                const isAdded = labTests.find((i: any) => i.LocationItemId === plan.LocationItemId);

                const handleAdd = () => {
                    dispatch(dumpCart())
                    dispatch(addToCart({ ...plan }));
                    toast(<Alert variant="success" title="Added Successfully" message={`Lab Test is added to your cart.`} />, { autoClose: 2000 })
                    router.push("/cart");
                };

                return (
                    <div key={plan.AutoId} className={`relative rounded-2xl pt-8 pb-5 px-8 ${plan.popular ? "bg-teal-600 text-white shadow-2xl shadow-teal-200 scale-105" : "bg-white border border-slate-200 shadow-sm"}`}>
                        {plan.popular && (
                            <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white text-teal-600 text-xs font-extrabold shadow-lg">Most Popular</span>
                        )}
                        <h3 className={`font-extrabold text-xl mb-1 ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.Description}</h3>
                        <p className={`text-xs mb-6 ${plan.popular ? "text-teal-100" : "text-slate-400"}`}>{plan.planDescription}</p>
                        <div className="flex items-baseline gap-1 mb-7">
                            <span className={`text-4xl font-extrabold ${plan.popular ? "text-white" : "text-slate-900"}`}>{plan.SRate}</span>
                            {plan.period && <span className={`text-sm ${plan.popular ? "text-teal-100" : "text-slate-400"}`}>{plan.period}</span>}
                        </div>
                        <ul className="space-y-3 mb-8">
                            {plan.features.map((f) => (
                            <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.popular ? "text-teal-50" : "text-slate-600"}`}>
                                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? "text-white" : "text-teal-500"}`} />
                                {f}
                            </li>
                            ))}
                        </ul>
                        <button onClick={handleAdd} className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all ${plan.popular ? "bg-white text-teal-600 hover:bg-teal-50" : "bg-teal-600 text-white hover:bg-teal-700"} ${isAdded && !plan.popular ? "bg-gray-500! cursor-not-allowed" : ""}`}>
                            {isAdded ? "Added To Cart" : plan.cta}
                        </button>
                        <span 
                            className={`text-sm transition-all cursor-pointer font-semibold text-center block mt-4 ${plan.popular ? "text-white" : "text-blue-600"}`}
                            onClick={() => dispatch(setModal({ name: 'LINK_SHARE_MODAL', state: true, data: { product: plan } }))}
                        >
                            <Copy className="w-4 h-4 inline-block mr-1" /> Share Product
                        </span>
                    </div>
                )
                })}
            </div>
            <p className="text-center text-slate-400 text-sm mt-8">All plans include a 14-day free trial · No credit card required</p>
            </div>
        </section>
    )
}