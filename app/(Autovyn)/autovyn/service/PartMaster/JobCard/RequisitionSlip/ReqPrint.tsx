"use client";
import React, { useRef, useEffect, useState } from "react";
import { useReactToPrint } from "react-to-print";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const RequisitionPrint = ({ formData, partTableData, totals, vehicleModelOptions ,partOptions}) => {
  const printRef = useRef();
  const handlePrint = useReactToPrint({ content: () => printRef.current });

  const user = useCurrentUser();
  const [companyInfo, setCompanyInfo] = useState();
  const [companyLogo, setCompanyLogo] = useState();
  const [marutiLogo, setMarutiLogo] = useState();

  useEffect(() => {
    fetchCompany();
    fetchLogos();
  }, []);

  const fetchCompany = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/company`,
        { multi_loc: user?.branch },
        { headers: { compcode: user?.Comp_Code, name: user?.name } }
      );
      setCompanyInfo(result.data.Result);
    } catch (error) {
      console.error("Company fetch error:", error);
    }
  };

  const fetchLogos = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
        { multi_loc: user?.branch, branch: user?.branch },
        { headers: { compcode: user?.Comp_Code, name: user?.name } }
      );
      setCompanyLogo(response.data.BranchDatalogo);
      setMarutiLogo(response.data.MarutilogoImg);
    } catch (error) {
      console.error("Logo fetch error:", error);
    }
  };

  // 🔹 Utility function to map value → label
  const getLabel = (options, value) => {
    if (!value) return "";
    const found = options?.find(opt => opt.value === value);
    return found ? found.label : value;
  };

 const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);

    // Always use UTC to avoid timezone shifting
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();

    return `${day}-${month}-${year}`;
  };

  

  const numberToWords = (num) => {
    if (!num) return "";
    const a = [
      "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
      "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
      "Seventeen", "Eighteen", "Nineteen"
    ];
    const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    const inWords = (n) => {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
      if (n < 1000) return a[Math.floor(n / 100)] + " Hundred " + (n % 100 === 0 ? "" : inWords(n % 100));
      if (n < 100000) return inWords(Math.floor(n / 1000)) + " Thousand " + (n % 1000 !== 0 ? inWords(n % 1000) : "");
      if (n < 10000000) return inWords(Math.floor(n / 100000)) + " Lakh " + (n % 100000 !== 0 ? inWords(n % 100000) : "");
      return inWords(Math.floor(n / 10000000)) + " Crore " + (n % 10000000 !== 0 ? inWords(n % 10000000) : "");
    };

    return inWords(Math.floor(num)) + " Only";
  };


  return (
   
      <div ref={printRef} className="p-2" style={{ fontFamily: "Arial", margin: 0 }}>
        
        {/* HEADER */}
        <div className="grid grid-cols-12 items-center text-sm font-normal w-full m-0">
          <div className="col-span-2 flex items-center">
            <img
              src={companyLogo || "/logo.png"}
              alt="Company Logo"
              className="h-20 w-auto"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
          <div className="col-span-8 text-center px-2">
            <h1 className="text-base font-bold uppercase">
              {companyInfo?.Comp_Name}
            </h1>
            <p className="uppercase">{companyInfo?.Godw_Add2}</p>
            <p className="uppercase">{companyInfo?.Godw_Name}</p>
            <p className="uppercase">{companyInfo?.Godw_Add1}</p>
          </div>
          <div className="col-span-2 flex items-center justify-center">
            <img
              src={marutiLogo || "/maruti.png"}
              alt="Maruti Logo"
              className="h-16 w-auto"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
        </div>

        <hr className="border-black my-2" />

        {/* 🔹 Added Heading */}
        <h2 className="text-center text-lg font-bold  mb-2">
          REQUISITION SLIP
        </h2>

        {/* INFO SECTION */}
        <div className="grid grid-cols-12 text-sm mb-1 border border-black">
  {/* Top Row Full Width */}
  <div className="col-span-12 flex justify-between border-b border-black p-1">
    <div className="flex">
      <span className="w-44 font-bold">Requisition No:</span>
      <span>{formData?.ReqNo}</span>
    </div>
    <div className="flex">
      <span className="w-44 font-bold">Date:</span>
      <span>{formatDate(formData?.Req_Date)}</span>
    </div>
  </div>

  {/* Left Box */}
  <div className="col-span-6 space-y-1 border-r border-black p-1">
    <div className="flex">
      <span className="w-44 font-bold">Job Number:</span>
      <span className="flex-1">{formData?.JobNumber}</span>
    </div>
    <div className="flex">
      <span className="w-44 font-bold">Customer Name:</span>
      <span className="flex-1">{formData?.CustomberName}</span>
    </div>
    <div className="flex">
      <span className="w-44 font-bold">Address:</span>
      <span className="flex-1">{formData?.Performa_Supp_Address}</span>
    </div>
  </div>

  {/* Right Box */}
  <div className="col-span-6 space-y-1 p-1">
    <div className="flex">
      <span className="w-44 font-bold">Chassis No:</span>
      <span className="flex-1">{formData?.JobChassisNo}</span>
    </div>
    <div className="flex">
      <span className="w-44 font-bold">Registration No:</span>
      <span className="flex-1">{formData?.jobRegNo}</span>
    </div>
    <div className="flex">
      <span className="w-44 font-bold">Vehicle Model:</span>
      <span className="flex-1">{getLabel(vehicleModelOptions, formData?.JobVehicleModel)}</span>
    </div>
  </div>
</div>

        {/* PARTS TABLE */}
        <table className="w-full border border-black border-collapse text-XS mb-1">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-0">Part No</th>
              <th className="border p-0">Part Description</th>
              <th className="border p-0">D.Qty</th>
              <th className="border p-0">I.Qty</th>
              <th className="border p-0">Rtn Qty</th>
              <th className="border p-0">MRP Price</th>
              <th className="border p-0">Amount</th>
              <th className="border p-0">Part Rate</th>
            </tr>
          </thead>

          <tbody>
            {partTableData?.map((row, i) => (
              <tr key={i}>
                {/* 🔹 Show label instead of value for Part No */}
                <td className="border p-1">
                  {getLabel(partOptions, row.Part_No)}
                </td>
                <td className="border p-1">{row.Part_Description}</td>
                <td className="border p-1 text-right">{Number(row.D_Qty).toFixed(2)}</td>
                <td className="border p-0 text-right">{Number(row.I_Qty).toFixed(2)}</td>
                <td className="border p-0 text-right">{Number(row.Rtn_Qty).toFixed(2)}</td>
                <td className="border p-0 text-right">{Number(row.MRP_Price).toFixed(2)}</td>
                <td className="border p-0 text-right">{Number(row.Part_Amount).toFixed(2)}</td>
                <td className="border p-0 text-right">{Number(row.Part_Rate).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* SUMMARY BOX */}
        <div className="flex justify-end mt-1">
  <div className="w-1/3 text-sm border border-black p-1">
    <table className="w-full text-sm">
      <tbody>
        <tr><td className="font-bold pr-2">Total Demand Qty:</td><td className="text-right">{Number(totals?.DQty).toFixed(2)}</td></tr>
        <tr><td className="font-bold pr-2">Total Issue Qty:</td><td className="text-right">{Number(totals?.IQty).toFixed(2)}</td></tr>
        <tr><td className="font-bold pr-2">Total Return Qty:</td><td className="text-right">{Number(totals?.RtnQty).toFixed(2)}</td></tr>
        
      </tbody>
    </table>
  </div>
</div>
<div className="flex justify-between mt-1">
  {/* Left side - Amount in words */}
  <p className="text-xs font-bold text-left italic">
    Amount (in words): {numberToWords(Number(totals?.Amount).toFixed(2))}
  </p>

  {/* Right side - Grand Total in numbers */}
  <p className="text-base font-bold text-right">
    Grand Total: {Number(totals?.Amount).toFixed(2)}
  </p>

</div>

        {/* SIGNATURE */}
        <div className="flex justify-between mt-5">
          <div className="text-center w-1/3">
            <p>Customer Signature</p>
          </div>
          <div className="text-center w-1/3">
            <p>Prepared By</p>
          </div>
          <div className="text-center w-1/3">
            <p>Authorised Signatory</p>
          </div>
        </div>
        <hr className="border-black my-2" />
      </div>
    
  );
};


export default RequisitionPrint;
