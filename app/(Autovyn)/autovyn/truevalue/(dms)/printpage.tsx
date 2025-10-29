 "use client"

import Tableforprint from "@/components/Templates/tableforprint";
import ImageA from "@/components/atoms/Image";
import { useFormData } from "./Context/FormDataContext";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import axios from "axios";

 
 const columns = [
  { Header: "Receipt No", accessor: "Bill_Ref" },
  { Header: "Date", accessor:"daaatteeee"  },
  { Header: "Payment mode", accessor: "PAYMENT_MODE" },
  { Header: "amount", accessor: "Post_Amt",align: "right" },
   
];
const PrintPage = () => {
const {formData,setFormData}=useFormData()
const [headerdata,setHeaderdata]=useState({})
const [middata,setMiddata]=useState({})
const [tabledata,setTabledata]=useState([])


const user = useCurrentUser();
 
// useEffect(()=>{
//   printdata()
// },[formData.TvIcmMst.SALE_CUST_CODE,formData.TvIcmMst.UTD])


const printdata = async () => {
  try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Tvicm/PrintData`, {
        "multi_loc":user?.branch,
        "UTD":formData.TvIcmMst?.UTD,
        "SALE_CUST_CODE":formData.TvIcmMst?.SALE_CUST_CODE
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      });
      setHeaderdata(result.data.a[0][0])
      setMiddata(result.data.b[0][0])
      setTabledata(result.data.c[0])
    }
   catch (error) {
    console.error("Error occurred:", error);
  }
};



  return (
 
    <div>
    
    <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
     <div className="col-span-2 flex justify-center"><ImageA src="/logo.png" height={100} width={100}/></div>
     <div className="col-span-8 ">
     <p className="flex justify-center uppercase text-base font-bold">{headerdata.Comp_Name}</p>
     <p className="flex justify-center uppercase text-base font-bold -mt-1">true value</p>
     <p className="flex justify-center uppercase text-base font-bold -mt-1">{headerdata.Godw_Add1}{headerdata.Godw_Add2}</p>
     <p className="flex justify-center uppercase text-base font-bold -mt-1">{headerdata.Godw_Add3}</p>

     </div>
     <div className="col-span-2 flex justify-center"><ImageA src="/maruti.png" height={100} width={100}/></div>

    </div>
    <div className="grid grid-cols-12 justify-between ml-8 mr-8 ">
     <div className="col-span-3   text-base font-semibold mt-2 ">PAN NO.:{headerdata.PAN_No}</div>
     <div className="col-span-6 flex justify-center text-2xl font-bold">Tv Cost Sheet</div>
     <div className="col-span-3   text-base font-semibold mt-2 ">GST:{headerdata.GST_No}</div>
     <div className="col-span-12 "> <hr className="mt-4"></hr></div>
    </div>
   
    <div className="grid grid-cols-12 ml-8 mr-8 mt-1">
     <div className="col-span-6">
       <div className="flex justify-center text-xl font-semibold ml-4">
         customer Information
       </div>
<p className="text-base font-semibold mt-1">NAME: {middata.Customer}</p>
<p className="text-base font-semibold">ADDRESS: {middata.SALE_CUST_ADD}</p>
<p className="text-base font-semibold">CITY: {middata.CITY}</p>
<p className="text-base font-semibold">PAN NO.: {middata.SALE_CUST_PAN}</p>
<p className="text-base font-semibold">PIN CODE: {middata.SALE_CUST_PINCD}</p>
<p className="text-base font-semibold">MOBILE NO.: {middata.SALE_CUST_MOB}</p>

     </div>
     <div className="col-span-6 text-xl font-semibold ml-4">
       <div className="flex justify-center">
         Invoice Information
       </div>
       <p className="text-base font-semibold mt-1 text-right">TV INVOICE NO.:{middata.TV_SALE_INV}</p>
<p className="text-base font-semibold text-right">CUSTOMER ID:{middata.CUST_ID}</p>
<p className="text-base font-semibold text-right">FILE NO.:{middata.FILE_NO}</p>
<p className="text-base font-semibold text-right"> DATE: pending hhh</p>

     </div>
     <div className="col-span-12 "> <hr className="opacity-10 mt-1"></hr></div>
    </div>
    <div className="grid grid-cols-12 ml-8 mr-8 mt-1">
  <div className="col-span-4 text-base font-semibold ">ENGINE NO.:{middata.ENGINE_NO}</div>
  <div className="col-span-4 text-base font-semibold ">LONE TYPE:{middata.FIN_TYPE}</div>
  <div className="col-span-4 text-base font-semibold ">VEHICLE MODEL:{middata.MODEL_VARIANT}</div>
  <div className="col-span-4 text-base font-semibold ">CHASSIS NO.:{middata.CHAS_NO}</div>
  <div className="col-span-4 text-base font-semibold "> FINANCIER:{middata.FINANCIER}</div>
  <div className="col-span-12 "> <hr className="opacity-10 mt-1"></hr></div>
    </div>
    <div className="grid grid-cols-12 ml-8 mr-8 mt-1">  
  <div className="col-span-5 ">
   <div className="text-sm font-bold ml-16">Particulars</div>
   <table className="w-full">
<tr className="border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white">
<td className="border text-sm text-left px-2 py-1.5 font-bold uppercase ">Charges Head</td>
<td className="border text-sm text-left px-2 py-1.5 font-bold uppercase">Amount</td>
</tr>
<tr className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"><td className="border  text-left px-2 text-xs font-bold uppercase py-1  ">Sale Invoice Amount</td><td className="border  text-right px-2 text-xs font-bold uppercase py-1   ">{middata.SALE_INV_AMT}</td></tr>
<tr className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"><td className="border  text-left px-2 text-xs font-bold uppercase py-1  ">R.T.O Charges</td><td className="border  text-right px-2 text-xs font-bold uppercase py-1   ">{middata.SALE_RTO}</td></tr>
<tr className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"><td className="border  text-left px-2 text-xs font-bold uppercase py-1  ">Insurance Amount</td><td className="border  text-right px-2 text-xs font-bold uppercase py-1   ">{middata.SALE_INS}</td></tr>
<tr className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"><td className="border  text-left px-2 text-xs font-bold uppercase py-1  ">Extended Warranty</td><td className="border  text-right px-2 text-xs font-bold uppercase py-1   ">{middata.SALE_EW}</td></tr>
<tr className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"><td className="border  text-left px-2 text-xs font-bold uppercase py-1  ">Other Charges</td><td className="border  text-right px-2 text-xs font-bold uppercase py-1   ">{middata.SALE_OC}</td></tr>
<tr className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"><td className="border  text-left px-2 text-xs font-bold uppercase py-1  ">Discount</td><td className="border  text-right px-2 text-xs font-bold uppercase py-1   ">{middata.SALE_DISC}</td></tr>
<tr className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg"><td className="border  text-left px-2 text-xs font-bold uppercase py-1  ">Total</td><td className="border  text-right px-2 text-xs font-bold uppercase py-1   ">{middata.TTL_CTC}</td></tr>
   </table>
  </div>
  <div className="col-span-7 text-base font-semibold ml-4 ">
   <div className="text-sm font-bold ml-40">Payment Details</div>
  <Tableforprint columns={columns} height={"150px"} data={tabledata} />
  </div>
  <div className="col-span-12 "> <hr className="opacity-10 mt-1"></hr></div>
    </div>
    <div className="grid grid-cols-12 mt-1 ml-8 mr-8">
    <div className="col-span-12 text-base font-semibold ">DSE NAME:{middata?.EXECUTIVENAME}</div>
    <div className="col-span-4 text-base font-semibold flex justify-center mt-16">Customer Signature</div>
    <div className="col-span-4 text-base font-semibold flex justify-center mt-16">SM Signature</div>
    <div className="col-span-4 text-base font-semibold flex justify-center mt-16">GM Signature</div>
   <div className="col-span-12"> <hr className="opacity-10 mt-6"></hr></div>
    </div>
    
   </div>
    
  );
};

export default PrintPage;
 
