"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import Image from "next/image";

const Printpage = ({ company, GpData, GpDtlData, BscData, compLogo, MarutiLogo  }) => {
  const user = useCurrentUser();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 print:block">
      <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
        <div className="col-span-3 flex justify-center">
          <Image
            src={compLogo || "/logo.png"}
            alt="company logo"
            className="object-contain"
            width={80} // Increased the width
            height={60} // Increased the height
          />
        </div>
        <div className="col-span-6 ">
          <p className="flex justify-center uppercase text-base font-bold text-center ">
            {company?.Comp_Name}
          </p>
          <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">
            {company?.Godw_Name}
          </p>
          <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">
            {company?.Godw_Add1}
          </p>
          {/* <p className="flex justify-center uppercase text-base font-bold text-center -mt-1">{company.Godw_Add2}</p> */}
        </div>
        <div className="col-span-3 flex justify-center">
          <Image
            src={MarutiLogo || "/maruti.png"}
            alt="company logo"
            className="object-contain"
            width={180} // Increased the width
            height={120} // Increased the height
          />
        </div>
      </div>
      <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-3">
        <div className="col-span-12   font-bold uppercase mt-1">
          <p className="flex justify-center items-center">
            {" "}
            Manual Gate Pass (Autovyn)
          </p>
          <p className="flex justify-center items-center">
            (To be replace with DMS Gate Pass within next day only)
          </p>
        </div>
        <div className="col-span-12">
          <hr className="mt-4"></hr>
        </div>
      </div>
      <div className="grid grid-cols-12 justify-center ml-8 mr-8 gap-y-2 gap-x-8">
        <div className="col-span-5 flex justify-between ">
          <p className="font-semibold">Gatepass Seq No. </p>
          <p>{GpData?.GP_No}</p>
        </div>
        <div className="col-span-3 flex justify-between">
          <p className="font-semibold">Date</p>
          <p>{GpData?.GP_Date}</p>
        </div>
        <div className="col-span-4 flex justify-between">
          <p className="font-semibold">Time Out</p>
          <p>{GpData?.Time_Out}</p>
        </div>
        <div className="col-span-5 flex justify-between">
          <p className="font-semibold">BI Invoice No </p>
          <p>{GpData?.DMS_InvNo}</p>
        </div>
        <div className="col-span-3 flex justify-between">
          <p className="font-semibold">Inv Date</p>
          <p>{GpData?.DMS_InvDt}</p>
        </div>
        <div className="col-span-4 flex justify-between">
          <p className="font-semibold">BI Inv Amt</p>
          <p>{GpData?.Est_Val?.toFixed(2)}</p>
        </div>

        <div className="col-span-5 flex justify-between">
          <p className="font-semibold">BR Invoice No</p>
          <p>{GpData?.BR_InvNo}</p>
        </div>
        <div className="col-span-3 flex justify-between">
          <p className="font-semibold">Inv Date</p>
          <p>{GpData?.BR_InvDt}</p>
        </div>
        <div className="col-span-4 flex justify-between">
          <p className="font-semibold">BR Inv Amt</p>
          <p>{GpData.BR_INV_AMT?.toFixed(2)}</p>
        </div>
        <div className="col-span-5 flex justify-between">
          <p className="font-semibold">Vehicle No</p>
          <p>{GpData?.Chassis_No}</p>
        </div>
        <div className="col-span-3 flex justify-between"> </div>
        <div className="col-span-4 flex justify-between">
          <p className="font-bold">Total Inv Amt</p>
          <p className="font-semibold">{GpData?.Totl_Inv_Amt?.toFixed(2)}</p>
        </div>

        <div className="col-span-5 flex justify-between">
          <p className="font-semibold">Jobcard No.</p>
          <p>{GpData?.Job_No}</p>
        </div>
        <div className="col-span-3 flex ">
          <p className="font-semibold">Cust.Id</p>
          <p className="ml-7">{GpData?.Cust_Id}</p>
        </div>
        <div className="col-span-4 flex justify-between">
          <p className="font-semibold">Claim No.</p>
          <p>{BscData?.CLAIM_NO}</p>
        </div>

        <div className="col-span-6 flex ">
          <p className="font-semibold">Surveyor Name</p>
          <p className="ml-6">{BscData?.SURV_NAME}</p>
        </div>

        <div className="col-span-6 flex ">
          <p className="font-semibold">Reason</p>
          <p className="ml-4">{BscData?.RPT_DELAY_RES}</p>
        </div>
        <div className="col-span-12 flex ">
          <p className="font-semibold">Customer Name</p>
          <p className="ml-6">{BscData?.CUST_NAME}</p>
        </div>
      </div>

      <div className="grid grid-cols-12  ml-8 mr-8 mt-4">
        <div className="col-span-12">
          <table className="w-full ">
            <thead className="dark:bg-primary bg-white dark:bg-opacity-10 shadow border-b border-t">
              <tr>
                <th className=" text-xs p-2">Receipt No. </th>
                <th className=" text-xs p-2">Date </th>
                <th className=" text-xs p-2">Rcpt Amount</th>
                {/* <th className=" text-xs p-2">Pymt Mode</th> */}
                <th className=" text-xs p-2">Instrument No.</th>
                <th className=" text-xs p-2">Date </th>
              </tr>
            </thead>
            <tbody>
              {GpDtlData?.map((item, index) => (
                <tr key={index}>
                  <td className="mt-1 text-[14px] text-center px-1">
                    {item?.rcp_no}
                  </td>
                  <td className=" text-[14px] text-center px-1 mt-1">
                    {item?.Acnt_Date}
                  </td>
                  <td className=" text-[14px] px-1 mt-1 text-right">
                    {item?.Post_Amt?.toFixed(2)}
                  </td>
                  <td className=" text-[14px] text-center px-1 mt-1">
                    {item?.Chq_No}
                  </td>
                  <td className=" text-[14px] text-center px-1 mt-1">
                    {item?.Chq_Date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-span-12 flex gap-4 justify-around mt-60">
          <div className="flex gap-6 ml-32">
            <p className="font-bold">Receipt's Total : </p>
            <p className="font-semibold">
              {GpDtlData?.reduce(
                (acc, item) => acc + (item.Post_Amt || 0),
                0
              ).toFixed(2)}
            </p>
          </div>
          <div className=" flex gap-6">
            <p className="font-bold">Balance Amt : </p>
            <p className="font-semibold">{GpData?.Bal_Amt?.toFixed(2)}</p>
          </div>
        </div>
        <div className="col-span-12">
          <hr className="mt-6"></hr>
        </div>
        <div className="col-span-12 mt-1">
          <div>Accountant </div>
          <div>Remark:- {GpData?.Acnt_Remark}</div>
        </div>
        <div className="col-span-12">
          <hr className="mt-14"></hr>
        </div>
        <div className="col-span-3 mt-10  justify-center">
          <p>Signature of</p>
          <p>Deptt. Head</p>
        </div>
        <div className="col-span-3 mt-10 justify-center">
          <p>Signature of</p>
          <p>GM/WM </p>
        </div>
        <div className="col-span-3 mt-10 justify-center">
          <p>Signature of</p>
          <p>Cashier</p>
        </div>
        <div className="col-span-3 mt-10 justify-center ml-6">
          <p>Signature of</p>
          <p>Security</p>
        </div>
      </div>
    </div>
  );
};
export default Printpage;
