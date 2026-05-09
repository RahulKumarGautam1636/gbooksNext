import OPDPage from "@/modules/healthcare/pages/landing/opd";
import LaboratoryPage from "@/modules/healthcare/pages/landing/lab";
import PharmacyPage from "@/modules/healthcare/pages/landing/pharmacy";
import IPDPage from "@/modules/healthcare/pages/landing/ipd";
import ForClinic from "@/modules/healthcare/pages/landing/ForClinic";

export default async function Page(props) { 

  const { id } = await props.params;

  if (id === "opd") {
    return <OPDPage />
  } else if (id === "ipd") {
    return <IPDPage />
  } else if (id === "lab") {
    return <LaboratoryPage />
  } else if (id === "pharmacy") {
    return <PharmacyPage />
  } else if (id === "clinic") {
    return <ForClinic />
  }

}