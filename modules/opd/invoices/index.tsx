'use client';
import { useParams, useSearchParams } from "@/lib/router";
import InvoiceDefault from "./invoice";

const Invoices = () => {

    const { id } = useParams()    
    const params = useSearchParams()[0];
    let type = params.get("type") || "";
    console.log(type);
    
    if (!id) return;
    return navigateToPrint(id as string, type);

}

export default Invoices;





const navigateToPrint = (id: string, type: string) => {
    // switch(type) {
    //   case '':
    //     return;
    //   default:                                        
        return <InvoiceDefault id={id} type={type} />;
    // }
}