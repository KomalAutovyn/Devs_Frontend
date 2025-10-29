





"use client";
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useReactToPrint } from "react-to-print";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useEffect, useState } from "react";

const PerformaPrint = ({ formData, stateOptions, vehicleModelOptions, serviceOptions, LabourData, PartData }) => {
 




  const printRef = useRef();
  const getLabel = (options, value) => {
    if (!value) return ""; // safeguard
    const found = options.find(
      (opt) => String(opt.value) === String(value)  // force both to string
    );
    return found ? found.label : value; // fallback to raw value
  };



  const labourEntries = [];
  const partEntries = [];

  (formData?.JobEstimateSummary || []).forEach((row) => {
    const entry = {
      category: row.Category || "",
      itemName: row.PartName || row.PartNo || row.Description,
      qty: Number(row.Qty || 0),
      rate: Number(row.Rate || 0),
      discAmt: Number(row.Disc || 0),
      taxableValue: Number(row.Taxable || 0),
      cgstPer: Number(row.CGST_PERC || 0),
      cgstAmt: Number(row.CGST_AMT || 0),
      sgstPer: Number(row.SGST_PERC || 0),
      sgstAmt: Number(row.SGST_AMT || 0),
      igstPer: Number(row.IGST_PERC || 0),
      igstAmt: Number(row.IGST_AMT || 0),

      ItemNo: row.PartNo || ""
    };

    if (row.Category === "LABR") labourEntries.push(entry);
    else if (row.Category === "TXBL") partEntries.push(entry);
  });



  // Totals for Labour
  const totalLabourTaxable = labourEntries.reduce((acc, row) => acc + row.taxableValue, 0);
  const totalLabourCGST = labourEntries.reduce((acc, row) => acc + row.cgstAmt, 0);
  const totalLabourSGST = labourEntries.reduce((acc, row) => acc + row.sgstAmt, 0);
  const totalLabourIGST = labourEntries.reduce((acc, row) => acc + row.igstAmt, 0);

  // Totals for Parts
  const totalPartsTaxable = partEntries.reduce((acc, row) => acc + row.taxableValue, 0);
  const totalPartsCGST = partEntries.reduce((acc, row) => acc + row.cgstAmt, 0);
  const totalPartsSGST = partEntries.reduce((acc, row) => acc + row.sgstAmt, 0);
  const totalPartsIGST = partEntries.reduce((acc, row) => acc + row.igstAmt, 0);



  const useIGSTForLabour = totalLabourIGST > 0;
  const useIGSTForParts = totalPartsIGST > 0;
  // Summary totals
  const totalParts = totalPartsTaxable;
  const totalLabour = totalLabourTaxable;
  const totalCGST = totalLabourCGST + totalPartsCGST;
  const totalSGST = totalLabourSGST + totalPartsSGST;
  const totalIGST = totalLabourIGST + totalPartsIGST;

  const grandTotal =
    totalParts +
    totalLabour +
    totalCGST +
    totalSGST +
    totalIGST +
    Number(formData?.Round_Off_Amt || 0);

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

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


  useEffect(() => {
    PermsMst()
  }, [])

  const [TermsData, setTermsData] = useState([])
  const PermsMst = async () => {

    try {

      const result = await axios.post(
        '${process.env.NEXT_PUBLIC_URL}/quotation/getQutTermsData',
        {
          Loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name
          },
        }
      );

      console.log(result, "getQutTermsData")

      setTermsData(result?.data?.TermsData)

    } catch (error) {
      console.error("Error", error);
    }
    finally {

    }
  };


  return (
    <div ref={printRef}>
      <div className="p-6" style={{ fontFamily: "Arial, sans-serif" }}>
        {/* Header */}
        <div className="grid grid-cols-12 items-center justify-between  text-sm font-normal w-full">
          {/* Logo */}
          <div className="col-span-2 flex items-center">
            <img
              src={companyLogo || "/logo.png"}
              alt="Company Logo"
              className="h-28 w-[350px]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>

          {/* Company Info */}
          <div className="col-span-8 text-center px-2">
            <h1 className="text-base font-bold uppercase"> {companyInfo?.Comp_Name}</h1>
            <p className="uppercase my-[2px]">{companyInfo?.Godw_Add2}</p>
            <p className="uppercase my-[2px]">{companyInfo?.Godw_Name}</p>
            <p className="uppercase my-[2px]">{companyInfo?.Godw_Add1}</p>
          </div>

          {/* Empty right space */}

          {/* <div className="col-span-2">&nbsp;</div> */}

          <div className="col-span-2 flex items-center justify-center">
            <img
              src={marutiLogo || "/maruti.png"}
              alt="Company Logo"
              className="h-20 w-auto"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
        </div>

        <hr className="border-black my-2" />

        {/* Outer Box */}
        <div className="border border-black p-1 mt-1">
          {/* Heading */}
          <h2 className="text-center text-2xl font-bold">PRE-INVOICE</h2>


          {/* Info Section */}


          <div className="col-span-12 flex justify-between border-b border-black p-1">
            <div className="flex">
              <span className="w-44 font-semibold">PI No:</span>
              <span>{formData?.Performa_Invoice_No}</span>
            </div>
            <div className="flex">
              <span className="w-44 font-semibold">Invoice Date:</span>
              <span>{formatDate(formData?.EstimateDate)}</span>
            </div>
          </div>

          {/* --- Info Section (now 2 boxes only) --- */}
          <div className="grid grid-cols-2 text-sm mb-1 border border-black">
            {/* Customer */}
            <div className="border-r border-black p-1 space-y-1">
              <div className="flex">
                <span className="w-44 font-bold">Customer Name:</span>
                <span>{formData?.JobPartyName}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Address:</span>
                <span>{formData?.JobPartyAddress}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Phone:</span>
                <span>{formData?.JobPhoneNo}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">State:</span>
                <span>{getLabel(stateOptions, formData?.JobPlaceOfSupply)}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">GST:</span>
                <span>{formData?.JobPartyGstin}</span>
              </div>
            </div>

            {/* Consignee */}
            <div className="p-1 space-y-1">
              <div className="flex">
                <span className="w-44 font-semibold">Consignee Name:</span>
                <span>{formData?.Performa_Supp_Name}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Address:</span>
                <span>{formData?.Performa_Supp_Address}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Phone No:</span>
                <span>{formData?.Contact_No}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Place of Supply:</span>
                <span>{getLabel(stateOptions, formData?.JobPlaceOfSupply)}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">PAN:</span>
                <span>{formData?.JobPartyPanNo}</span>
              </div>
            </div>
          </div>

          {/* --- Vehicle / Job Info (Service Type removed, only 2 boxes) --- */}
          <div className="grid grid-cols-2 text-xs mb-1 border border-black">
            <div className="border-r border-black p-1 space-y-1">
              <div className="flex">
                <span className="w-44 font-semibold">Reg No:</span>
                <span>{formData?.jobRegNo}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Chassis No:</span>
                <span>{formData?.JobChassisNo}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Engine No:</span>
                <span>{formData?.JobEngineNo}</span>
              </div>
            </div>
            <div className="p-1 space-y-1">
              <div className="flex">
                <span className="w-44 font-semibold">Job No:</span>
                <span>{formData?.JobNumber}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Vehicle Model:</span>
                <span>{getLabel(vehicleModelOptions, formData?.JobVehicleModel)}</span>
              </div>
              <div className="flex">
                <span className="w-44 font-semibold">Vehicle KM:</span>
                <span>{formData?.JobKmReading}</span>
              </div>
            </div>
          </div>

          {/* Labour Charges Table */}
          {labourEntries.length > 0 && (
            <>
              <h3 className="font-bold my-1">Labour Charges</h3>
              <table className="w-full border border-black border-collapse text-xs mb-1">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border p-1 w-[12%]">Item No</th>
                    <th className="border p-1 w-[55%]">Item Description</th>
                    <th className="border p-0 w-[6%]">Qty</th>
                    <th className="border p-0 w-[10%]">Rate</th>
                    <th className="border p-0 w-[10%]">Disc Amt</th>
                    <th className="border p-0 w-[10%]">Taxable</th>
                    {!useIGSTForLabour ? (
                      <>
                        <th className="border p-0 w-[7%]">CGST %</th>
                        <th className="border p-0 w-[7%]">CGST Amt</th>
                        <th className="border p-0 w-[7%]">SGST %</th>
                        <th className="border p-0 w-[7%]">SGST Amt</th>
                      </>
                    ) : (
                      <>
                        <th className="border p-0 w-[7%]">IGST %</th>
                        <th className="border p-0 w-[7%]">IGST Amt</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {labourEntries.map((row, idx) => (
                    <tr key={idx}>
                      <td className="border px-1 py-1">{row.ItemNo}</td>
                      <td className="border p-1">{row.itemName}</td>
                      <td className="border p-0">{row.qty.toFixed(2)}</td>
                      <td className="border p-0">{row.rate.toFixed(2)}</td>
                      <td className="border p-0">{row.discAmt.toFixed(2)}</td>
                      <td className="border p-0">{row.taxableValue.toFixed(2)}</td>
                      {!useIGSTForLabour ? (
                        <>
                          <td className="border p-0">{row.cgstPer.toFixed(2)}</td>
                          <td className="border p-0">{row.cgstAmt.toFixed(2)}</td>
                          <td className="border p-0">{row.sgstPer.toFixed(2)}</td>
                          <td className="border p-0">{row.sgstAmt.toFixed(2)}</td>
                        </>
                      ) : (
                        <>
                          <td className="border p-0">{row.igstPer.toFixed(2)}</td>
                          <td className="border p-0">{row.igstAmt.toFixed(2)}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
                <tfoot className="font-bold">
                  <tr>
                    <td className="border p-1 text-right" colSpan={4}>TOTAL</td>
                    <td className="border p-1">{totalLabourTaxable.toFixed(2)}</td>
                    {!useIGSTForLabour ? (
                      <>
                        <td></td>
                        <td className="border p-0">{totalLabourCGST.toFixed(2)}</td>
                        <td></td>
                        <td className="border p-0">{totalLabourSGST.toFixed(2)}</td>
                      </>
                    ) : (
                      <>
                        <td></td>
                        <td className="border p-0">{totalLabourIGST.toFixed(2)}</td>
                      </>
                    )}
                  </tr>
                </tfoot>
              </table>
            </>
          )}
          {/* ... keep your existing tables here exactly ... */}
          {partEntries.length > 0 && (
            <>
              <h3 className="font-bold my-1">Parts / Items</h3>
              <table className="w-full border border-black border-collapse text-xs mb-3">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border p-1 w-[12%]">Item No</th>
                    <th className="border p-1 w-[55%]">Item Description</th>
                    <th className="border p-0 w-[6%]">Qty</th>
                    <th className="border p-0 w-[10%]">Rate</th>
                    <th className="border p-0 w-[10%]">Disc Amt</th>
                    <th className="border p-0 w-[10%]">Taxable</th>
                    {!useIGSTForParts ? (
                      <>
                        <th className="border p-1 w-[7%]">CGST %</th>
                        <th className="border p-1 w-[7%]">CGST Amt</th>
                        <th className="border p-1 w-[7%]">SGST %</th>
                        <th className="border p-1 w-[7%]">SGST Amt</th>
                      </>
                    ) : (
                      <>
                        <th className="border p-1 w-[7%]">IGST %</th>
                        <th className="border p-1 w-[7%]">IGST Amt</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {partEntries.map((row, idx) => (
                    <tr key={idx}>
                      <td className="border px-1 py-1">{row.ItemNo}</td>
                      <td className="border p-1">{row.itemName}</td>
                      <td className="border p-0">{row.qty.toFixed(2)}</td>
                      <td className="border p-0">{row.rate.toFixed(2)}</td>
                      <td className="border p-0">{row.discAmt.toFixed(2)}</td>
                      <td className="border p-0">{row.taxableValue.toFixed(2)}</td>
                      {!useIGSTForParts ? (
                        <>
                          <td className="border p-0">{row.cgstPer.toFixed(2)}</td>
                          <td className="border p-0">{row.cgstAmt.toFixed(2)}</td>
                          <td className="border p-0">{row.sgstPer.toFixed(2)}</td>
                          <td className="border p-0">{row.sgstAmt.toFixed(2)}</td>
                        </>
                      ) : (
                        <>
                          <td className="border p-0">{row.igstPer.toFixed(2)}</td>
                          <td className="border p-0">{row.igstAmt.toFixed(2)}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
                <tfoot className="font-bold">
                  <tr>
                    <td className="border p-0 text-right" colSpan={4}>TOTAL</td>
                    <td className="border p-0">{totalPartsTaxable.toFixed(2)}</td>
                    {!useIGSTForParts ? (
                      <>
                        <td></td>
                        <td className="border p-0">{totalPartsCGST.toFixed(2)}</td>
                        <td></td>
                        <td className="border p-1">{totalPartsSGST.toFixed(2)}</td>
                      </>
                    ) : (
                      <>
                        <td></td>
                        <td className="border p-0">{totalPartsIGST.toFixed(2)}</td>
                      </>
                    )}
                  </tr>
                </tfoot>
              </table>
            </>
          )}



          <div className="flex justify-end mt-0">
            <div className="w-1/3 text-xs border border-black p-1">
              <table className="w-full text-xs">
                <tbody>
                  <tr><td className="font-bold pr-2">Item Amount:</td><td className="text-right">{totalParts.toFixed(2)}</td></tr>
                  <tr><td className="font-bold pr-2">Labour Amount:</td><td className="text-right">{totalLabour.toFixed(2)}</td></tr>
                  <tr><td className="font-bold pr-2">CGST Amount:</td><td className="text-right">{totalCGST.toFixed(2)}</td></tr>
                  <tr><td className="font-bold pr-2">SGST Amount:</td><td className="text-right">{totalSGST.toFixed(2)}</td></tr>
                  <tr><td className="font-bold pr-2">IGST Amount:</td><td className="text-right">{totalIGST.toFixed(2)}</td></tr>
                  <tr><td className="font-bold pr-2">Round Off:</td><td className="text-right">{formData?.Round_Off_Amt}</td></tr>
                </tbody>
              </table>


            </div>
          </div>
          <div className="flex justify-between mt-2">
            {/* Left side - Amount in words */}
            <p className="text-xs font-bold text-left italic">
              Amount (in words): {numberToWords(grandTotal)}
            </p>

            {/* Right side - Grand Total in numbers */}
            <p className="text-lg font-bold text-right">
              Grand Total: {grandTotal.toFixed(2)}
            </p>
          </div>


          {/* Terms */}
          <div className="text-xs mt-5">
            <ul className="list-disc pl-5 text-xs">
              {TermsData.length > 0 &&
                Object.entries(TermsData[0])
                  .filter(([key, value]) => key.startsWith("TERMS") && value?.trim())
                  .map(([key, value]) => (
                    <li key={key}>{value.trim()}</li>
                  ))}
            </ul>
          </div>

          {/* Signature Section */}
          <div className="flex justify-between mt-3">
            <div className="flex-1 text-center p-1">
              <p className="text-[10px] mt-2">Customer Signature</p>
            </div>
            <div className="flex-1 text-center mt-1">
              <hr className="w-1/5 mx-auto" />
              <p className="text-[10px]">Prepared By</p>
            </div>
            <div className="flex-1 text-center p-1">
              <p className="text-[10px] mt-1">Authorised Signatory</p>
            </div>
          </div>

          <hr className="mx-8 mt-1" />
        </div>
      </div>
    </div>
  );
};




export default PerformaPrint;



