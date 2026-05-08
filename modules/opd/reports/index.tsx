'use client';
import { useSearchParams } from "@/lib/router";
import Investigation from "./labReport";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";


const Reports = () => {
  const compCode = useSelector((i: RootState) => i.compCode);  
  const params = useSearchParams()[0];
  let type = params.get("type");
  let id = params.get("id");
  return navigateToReport(type, id, compCode);
}

export default Reports;


const navigateToReport = (type: string | null, id: string | null, compCode: string) => {

  switch(type) {
    case 'INVESTIGATION':
      return <Investigation id={id} compCode={compCode} type={type} />;          
    default:                              
      return <h2>Not Found</h2>;
  }
}









// if (Model.Journal.Sales.Gender != null && Model.Journal.Sales.Gender != "") {
//     if (Model.Journal.Sales.Age > 10)
//     {
//         if (Model.Journal.Sales.Gender.ToUpper() == "MALE")
//         {
//             lRange = Pobj.Male_LwrPange;
//             URange = Pobj.Male_UprRange;
//         }
//         else if (Model.Journal.Sales.Gender.ToUpper() == "FEMALE")
//         {
//             lRange = Pobj.Female_LwrRange;
//             URange = Pobj.Female_UprRange;
//         }
//     }
//     else
//     {
//         lRange = Pobj.Child_LwrRange;
//         URange = Pobj.Child_UprRange;
//     }
// }
// let value = Pobj.Result;
// let result;
// let IsString = "Y";
// if (decimal.TryParse(value, out result)) {
//     IsString = "N";
// }
// if (IsString != "Y") {

//     if (Convert.ToDouble(string.IsNullOrEmpty(Pobj.Result) ? "0" : Pobj.Result) >= lRange && Convert.ToDouble(string.IsNullOrEmpty(Pobj.Result) ? "0" : Pobj.Result) <= URange)
//     {
//         fontw = "normal";
//     }
//     else if (lRange == 0 && URange == 0)
//     {
//         fontw = "normal";
//     }
//     else if (Pobj.TestStandard == null || Pobj.TestStandard.Trim() == "")
//     {
//         fontw = "normal";
//     }
//     else
//     {
//         fontw = "bold";
//     }
// } else {
//     fontw = "normal";
// }
