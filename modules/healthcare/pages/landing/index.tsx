'use client';
import { useSearchParams } from "@/lib/router";
import LaboratoryPage from "./lab";
import ForClinic from "./ForClinic";
import PharmacyPage from "./pharmacy";
import IPDPage from "./ipd";
import OPDPage from "./opd";

export default function ProductLanding() {

  const searchParams = useSearchParams()[0];
  let product = searchParams.get("product");

  if (product === 'GBooks Diagnostic Software') {
    return <LaboratoryPage />
  } else if (product === 'GBOOKS HEALTHCARE MANAGEMENT MODULE') {
    return <OPDPage />
  } else if (product === 'GBOOKS PHARMACY SOFTWARE') {
    return <PharmacyPage />
  } else if (product === 'GBOOKS Hospital Management Software') {
    return <IPDPage />
  } else {
    return <ForClinic />
  }

}