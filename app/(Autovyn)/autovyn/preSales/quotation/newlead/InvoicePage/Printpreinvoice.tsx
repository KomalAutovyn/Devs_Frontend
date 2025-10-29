"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import ImageA from "@/components/atoms/Image";
import axios from "axios";
import { useEffect, useState } from "react";
import Image from 'next/image';


const PreInvoice = ({ data1, data2, data3, data4, data5, data6, data7 }) => {
  // console.log(data1, "dataa111111");
  // console.log(data2, "data2222222");
  // console.log(data3, 'data3333333')
  // console.log(data4, 'data4444444')
  console.log(data5, 'data5555555')
  console.log(data6, 'data6666666')

  const user = useCurrentUser();

  const [company, setcompany] = useState([]);
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();

  useEffect(() => {
    CompayData()
  }, [])
  const CompayData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
        {
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Fetched PreData:", response.data);
      setcompany(response.data.BranchData);
      setcompanylogo(response.data.BranchDatalogo);
      setMarutilogo(response.data.MarutilogoImg);
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
      // Optionally, show an error message to the user
    }
  }


  function numberToWordsIndian(number) {
    const a = [
      '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven',
      'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen',
      'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
    ];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    if ((number = number.toString()).length > 9) return 'Overflow';

    const num = ('000000000' + number).substr(-9).match(/(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})/);
    if (!num) return;

    let str = '';
    str += (num[1] != 0) ? (a[Number(num[1])] || b[num[1][0]] + ' ' + a[num[1][1]]) + ' Crore ' : '';
    str += (num[2] != 0) ? (a[Number(num[2])] || b[num[2][0]] + ' ' + a[num[2][1]]) + ' Lakh ' : '';
    str += (num[3] != 0) ? (a[Number(num[3])] || b[num[3][0]] + ' ' + a[num[3][1]]) + ' Thousand ' : '';
    str += (num[4] != 0) ? (a[Number(num[4])] || b[num[4][0]] + ' ' + a[num[4][1]]) + ' Hundred ' : '';
    str += (num[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(num[5])] || b[num[5][0]] + ' ' + a[num[5][1]]) + ' ' : '';
    return 'Rupees ' + str.trim() + ' Only';

  }


  const [totalTax, setTotalTax] = useState(0);
  useEffect(() => {
    if (data3?.CGST_Amt || data3?.SGST_Amt || data3?.Cess_Amt) {
      const cgst = parseFloat(data3?.CGST_Amt) || 0;
      const sgst = parseFloat(data3?.SGST_Amt) || 0;
      const cess = parseFloat(data3?.Cess_Amt) || 0;

      const total = cgst + sgst + cess;
      console.log("Total Tax Amount:", total);
      setTotalTax(total);
    }
  }, [data3?.CGST_Amt, data3?.SGST_Amt, data3?.Cess_Amt]);



  const [cgstRate, setCgstRate] = useState(0);
  const [sgstRate, setSgstRate] = useState(0);

  useEffect(() => {
    if (data3?.Gst_Perc) {
      splitGST(data3.Gst_Perc);
    }
  }, [data3?.Gst_Perc]);

  function splitGST(Gst_Perc) {
    const half = Gst_Perc / 2;
    setCgstRate(half);
    setSgstRate(half);
    console.log("a (CGST):", half);
    console.log("b (SGST):", half);
  }

  const getRoundoff = (value: number | string) => {
    const num = parseFloat(value as string);
    if (isNaN(num)) return { rounded: 0, roundoff: "0.00" };

    const rounded = Math.round(num);
    const roundoff = (rounded - num).toFixed(2); // e.g. +0.29 or -0.29
    const sign = Number(roundoff) >= 0 ? "+" : ""; // add + for positive
    return {
      rounded,
      roundoff: sign + roundoff,
    };
  };
  const { rounded, roundoff } = getRoundoff(data3?.Totl_Amt);






  return (

    <div className="grid grid-cols-12 w-full" >
      <div className="col-span-12 ml-4 mr-4">
        <div className="grid grid-cols-12 items-center justify-between  text-xs font-normal w-full">
          {/* Logo */}
          <div className="col-span-2 flex items-center">
            <img
              src={companylogo}
              alt="Company Logo"
              className="h-28 w-[350px]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>

          {/* Company Info */}
          <div className="col-span-8 text-center px-2">
            <h1 className="text-base font-bold uppercase"> {company?.Comp_Name}</h1>
            <p className="uppercase my-[2px]">{company?.Godw_Add2}</p>
            <p className="uppercase my-[2px]">{company?.Godw_Name}</p>
            <p className="uppercase my-[2px]">{company?.Godw_Add1}</p>
          </div>

          {/* Empty right space */}
          {/* <div className="col-span-2">&nbsp;</div> */}

          <div className="col-span-2 flex items-center">
          <img
            src={Marutilogo}
            alt="Company Logo"
            className="h-20 w-[150px]"
            onError={(e) => (e.target.style.display = "none")}
          />
          </div>
        </div>

        {/* GST, PAN Info */}
        <div className="grid grid-cols-12 justify-between text-xs">
          <div className="col-span-5  ">
            <p className=" uppercase">CIN: {company?.GST_No}</p>
          </div>
          <div className="col-span-2 text-center">
            {/* If you want to add center info later */}
            <p className="uppercase">&nbsp;</p>
          </div>
          <div className="col-span-5 text-right">
            <p className="uppercase">PAN: {company?.PAN_No}</p>
            <p className="uppercase">GSTIN: {company?.GST_No}</p>
          </div>
        </div>






        <div className="grid grid-cols-12">
          <div className="col-span-12 flex justify-center font-bold text-[15px] uppercase">Delivery Challan invoice</div>
          {data6 &&
            <>
              <div className="col-span-9 border border-black">
                <div className="grid grid-cols-12">
                  <div className="col-span-7 border-r gap-y-2">
                    <p className="font-semibold ml-1">Party's Name & Billing Address</p>
                    <p className="ml-1">{data2?.Financiar}</p>
                    <p className="ml-1">{data3?.Stat_Code_label}</p>
                    <div className="mt-4 flex">
                      <span className="ml-1">Place of Supply:</span>
                      <span className="ml-2">{data3?.Stat_Code_label}</span>
                    </div>

                    <div className="border-t border-dotted mt-[27px]">
                      <span className="flex ml-2">Disp. Add:</span>
                      <span></span>
                    </div>
                  </div>
                  <div className="col-span-5">
                    <div className="grid grid-cols-12">
                      <div className="col-span-6 border-b border-dotted flex justify-center">
                        <p className="font-bold">Bill No:</p>
                      </div>
                      <div className="col-span-6 border-b border-dotted flex justify-center">
                        <p className="font-bold">Date:</p>
                      </div>
                      <div className="col-span-6 flex justify-center">
                        <p >{data3?.invoice_No}</p>
                      </div>

                      <div className="col-span-6 flex justify-center">
                        <p>{data3?.enquiry_date ? new Date(data3.enquiry_date).toLocaleDateString("en-GB") : ""}</p>
                      </div>
                      <div className="col-span-12 flex justify-between  mt-2 border-b">
                        <p className="ml-1 font-bold">Ref. No:</p>
                        <p className="mr-1 " >{data3?.invoice_No}</p>
                      </div>
                      <div className="col-span-12 flex justify-between">
                        <p className="ml-1 font-bold">Party GSTIN:</p>
                        <p className="mr-1 text-[14px]">{data3?.GST_No}</p>
                      </div>

                      <div className="col-span-12 flex justify-between">
                        <p className="ml-1 font-bold">Party PAN:</p>
                        <p className="mr-1" >{data3?.Pan_No}</p>
                      </div>

                      <div className="col-span-12 flex mt-2 border-t border-dotted">
                        <p className="ml-1" >Nature of Transaction:</p>
                        <p className="mr-1" ></p>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
              <div className="col-span-3">
                <div className="flex justify-center -mt-3">
                  <img
                    src={`data:image/png;base64,${data6}`}
                    alt="QRImg"
                    className="w-full h-[181px]"
                  />
                </div>
              </div>
            </>
          }


          {!data6 && <><div className="col-span-12 border border-black">
            <div className="grid grid-cols-12">
              <div className="col-span-5 border-r gap-y-2">
                <p className="font-semibold ml-1">Party's Name & Billing Address</p>
                <p className="ml-1">{data2?.Financiar}</p>
                <p className="ml-1">{data3?.Stat_Code_label}</p>
                <div className="mt-4 flex">
                  <span className="ml-1">Place of Supply:</span>
                  <span className="ml-2">{data3?.Stat_Code_label}</span>
                </div>

                <div className="border-t border-dotted mt-[27px]">
                  <span className="flex ml-2">Disp. Add:</span>
                  <span></span>
                </div>
              </div>
              <div className="col-span-7">
                <div className="grid grid-cols-12">
                  <div className="col-span-6 border-b border-dotted flex justify-center">
                    <p className="font-bold">Bill No:</p>
                  </div>
                  <div className="col-span-6 border-b border-dotted flex justify-center">
                    <p className="font-bold">Date:</p>
                  </div>
                  <div className="col-span-6 flex justify-center">
                    <p>{data3?.invoice_No}</p>
                  </div>

                  <div className="col-span-6 flex justify-center">
                    <p>{data3?.Dlv_Challan_Date ? new Date(data3.Dlv_Challan_Date).toLocaleDateString("en-GB") : ""}</p>
                  </div>
                  <div className="col-span-12 flex justify-between  mt-2 border-b">
                    <p className="ml-1 font-bold">Ref. No:</p>
                    <p className="mr-1 " >{data3?.invoice_No}</p>
                  </div>
                  <div className="col-span-12 flex justify-between">
                    <p className="ml-1 font-bold">Party GSTIN:</p>
                    <p className="mr-1 text-[14px]">{data3?.GST_No}</p>
                  </div>

                  <div className="col-span-12 flex justify-between">
                    <p className="ml-1 font-bold">Party PAN:</p>
                    <p className="mr-1" >{data3?.Pan_No}</p>
                  </div>

                  <div className="col-span-12 flex mt-2 border-t border-dotted">
                    <p className="ml-1" >Nature of Transaction:</p>
                    <p className="mr-1" ></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          </>
          }
        </div>

        {data6 && <div className="grid grid-cols-12 text-b600">
          <div className="col-span-2 ">IRN Number</div>
          <div className="col-span-1">:</div>
          <div className="col-span-9">{data3?.Irn_No}</div>

          <div className="col-span-2">ACK NO.& Date</div>
          <div className="col-span-1">:</div>
          <div className="col-span-9 flex">
            <p>{data3?.Ack_No}</p>
            <p className="ml-5"> {
              data3?.Ack_Date
                ? (() => {
                  const date = new Date(data3.Ack_Date);
                  const day = String(date.getDate()).padStart(2, "0");
                  const month = String(date.getMonth() + 1).padStart(2, "0");
                  const year = date.getFullYear();
                  const hours = String(date.getHours()).padStart(2, "0");
                  const minutes = String(date.getMinutes()).padStart(2, "0");
                  const seconds = String(date.getSeconds()).padStart(2, "0");

                  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
                })()
                : ""
            }</p>
          </div>
        </div>}



        <div className="text-xs font-normal w-full  mt-2">
          <div className="w-full border">
            <div className="grid grid-cols-12 bg-gray-200 border-b border-black font-semibold">
              <div className="col-span-5 border-r border-black p-1">Description of Goods</div>
              <div className="col-span-2 border-r border-black p-1">HSN/SAC</div>
              <div className="col-span-1 border-r border-black p-1 text-center">Quantity</div>
              <div className="col-span-2 border-r border-black p-1 text-right">Rate</div>
              <div className="col-span-2 p-1 text-right">Amount</div>
            </div>
            <div className="grid grid-cols-12 border-b border-black">
              <div className="col-span-5 border-r border-black p-1">
                <span className="font-semibold">{data3?.VIN_NO}</span><br />
                {data3?.Allot_Modl_Code} , {data3?.color_label}<br />
                Engine no- {data3?.Eng_No}<br /><br />
                {Number(data3?.CGST_Amt) > 0 && Number(data3?.SGST_Amt) > 0 ? (
                  <>
                    Output CGST {cgstRate}%<br />
                    Output SGST {sgstRate}%<br />
                  </>
                ) : Number(data3?.IGST_Amt) > 0 ? (
                  ` IGST ${data2?.Gst_Perc}%`
                ) : null} <br />

                {Number(data3?.Cess_Perc) > 0 && `Cess ${data3?.Cess_Perc}%`} <br />
                {Number(data3?.TCS_AMT) > 0 && `TCS 1%`}
              </div>
              <div className="col-span-2 border-r border-black p-1">{data2?.HSN_No}</div>
              <div className="col-span-1 border-r border-black p-1 text-center">{data2?.Qty} NOS</div>
              <div className="col-span-2 border-r border-black p-1 text-right">{data3?.totalAssesble}</div>
              <div className="col-span-2 p-1 text-right">
                {data3?.totalAssesble}<br /><br /> <br /> <br />
                {Number(data3?.CGST_Amt) > 0 && Number(data3?.SGST_Amt) > 0 ? (
                  <>
                    {data3?.CGST_Amt}<br />
                    {data3?.SGST_Amt}<br />
                  </>
                ) : Number(data3?.IGST_Amt) > 0 ? (
                  `${data3?.IGST_Amt}`
                ) : null} <br />
                {Number(data3?.Cess_Amt) > 0 && `${data3?.Cess_Amt}`} <br />
                {Number(data3?.TCS_AMT) > 0 && data3?.TCS_AMT}
              </div>
            </div>
            <div className="grid grid-cols-12 font-semibold">
              <div className="col-span-10 border-r flex justify-end gap-x-5 p-1">
                <div className="col-span-2"></div>
                <div className="col-span-2">Roundoff</div>
                <div className="col-span-2">:</div>
                <div className="col-span-2">{roundoff}</div>
                <div className="col-span-2 text-end">Total</div>
              </div>
              <div className="col-span-2 p-1 text-right">{rounded}</div>
            </div>
          </div>

          {/* Amount in Words */}
          <div className="col-span-12 p-1 flex">
            <p><strong className="text-[15px]">Amount Chargeable (in words):</strong></p>
            <p className="font-serif text-[12px] ml-1 mt-1"> {numberToWordsIndian(Math.round(data3?.Totl_Amt || "0.00"))}</p>
          </div>

          {/* Tax Table */}
          <div className="w-full border border-black">
            <div className="grid grid-cols-9 bg-gray-200 font-semibold border-b border-black">
              <div className="col-span-1 p-2 border-r border-black ml-1 text-[10px]">HSN/SAC</div>
              <div className="col-span-1 p-2 border-r border-black ml-1 text-[10px]">Taxable Value</div>

              {/* Conditional headers - show IGST instead of CGST/SGST if applicable */}
              {Number(data3?.CGST_Amt) > 0 ? (
                <>
                  <div className="col-span-1 p-2 border-r border-black ml-1 text-[10px]">CGST Rate</div>
                  <div className="col-span-1 p-2 border-r border-black ml-1 text-[10px]">CGST Amount</div>
                  <div className="col-span-1 p-2 border-r border-black ml-1 text-[10px]">SGST Rate</div>
                  <div className="col-span-1 p-2 border-r border-black ml-1 text-[10px]">SGST Amount</div>
                </>
              ) : (
                <>
                  <div className="col-span-2 p-2 border-r border-black ml-1 text-[10px]">IGST Rate</div>
                  <div className="col-span-2 p-2 border-r border-black ml-1 text-[10px]">IGST Amount</div>
                </>
              )}

 
              <div className="col-span-1 p-2 ml-1 text-[10px]">Total Tax</div>
            </div>

            <div className="grid grid-cols-9">
              <div className="col-span-1 p-2 border-r border-black text-[10px]">{data2?.HSN_No}</div>
              <div className="col-span-1 p-2 border-r border-black text-[10px] text-right">{data3?.totalAssesble}</div>

              {/* Conditional tax values */}
              {Number(data3?.CGST_Amt) > 0 ? (
                <>
                  <div className="col-span-1 p-2 border-r border-black text-[10px] text-center">{cgstRate}</div>
                  <div className="col-span-1 p-2 border-r border-black text-[10px] text-right">{data3?.CGST_Amt}</div>
                  <div className="col-span-1 p-2 border-r border-black text-[10px] text-center">{sgstRate}</div>
                  <div className="col-span-1 p-2 border-r border-black text-[10px] text-right">{data3?.SGST_Amt}</div>
                </>
              ) : (
                <>
                  <div className="col-span-2 p-2 border-r border-black text-[10px] text-center">{data2?.Gst_Perc}</div>
                  <div className="col-span-2 p-2 border-r border-black text-[10px] text-right">{data3?.IGST_Amt}</div>
                </>
              )}

      
              <div className="col-span-1 p-2 text-[10px] text-right">{totalTax.toFixed(2)}</div>
            </div>
          </div>



          <div className="p-2">
            <p><strong>Tax Amount (in words):</strong > {numberToWordsIndian(Math.round(totalTax))}</p>
          </div>

          <hr className="col-span-12 " />

          {/* Bank & Declaration */}



          <div className="grid grid-cols-12">
            <div className="col-span-9">
              <div className=" underline text-[15px] font-bold">Company Bank Details</div>
              <div className="grid grid-cols-12 gpa-y-3 mt-1">

                <div className="col-span-2  text-[13px] font-bold">Account Name</div>
                <div className="col-span-1 text-[14px] font-bold">:</div>
                <div className="col-span-9 text-[14px] font-bold">{data4?.Comp_Name}</div>

                <div className="col-span-2  text-[14px] font-bold">Bank Name</div>
                <div className="col-span-1 text-[14px] font-bold">:</div>
                <div className="col-span-9 text-[14px] font-bold">{data4?.Bank_Name}</div>

                <div className="col-span-2 text-[14px] font-bold">Branch</div>
                <div className="col-span-1 text-[14px] font-bold">:</div>
                <div className="col-span-9 text-[14px] font-bold">{data4?.Bank_Branch}</div>

                <div className="col-span-2 text-[14px] font-bold">Account No</div>
                <div className="col-span-1 text-[14px] font-bold">:</div>
                <div className="col-span-9 text-[14px] font-bold">{data4?.Bank_Ac}</div>

                <div className="col-span-2 text-[14px] font-bold">IFS Code</div>
                <div className="col-span-1 text-[14px] font-bold">:</div>
                <div className="col-span-9 text-[14px] font-bold">{data4?.Bank_IFSC}</div>
              </div>
            </div>
            <div className="col-span-3 mt-1">
              <div className="flex justify-center">
                {data7 && (
                  <img
                    src={`data:image/png;base64,${data7}`}
                    alt="QRImg"
                    className="h-[140px] w-full"
                  />
                )}
              </div>
            </div>
          </div>

          <hr className="col-span-12  mt-1" />
          <div className="p-1 col-span-12">
            <p className="">
              <strong className="underline">Terms & Condition</strong><br />
              <div className="text-xs mt-1">
                <ul className="list-disc pl-5 text-[9px]">
                  {Array.isArray(data5) && data5?.length > 0 &&
                    Object.entries(data5[0])
                      .filter(([key, value]) => key.startsWith("TERMS") && value?.trim())
                      .map(([key, value]) => (
                        <li key={key}>{value.trim()}</li>
                      ))
                  }
                </ul>
              </div>
            </p>

            <div className="text-right font-semibold mt-2">Authorised Signatory</div>
          </div>
        </div>
        <div className="text-center uppercase text-[12px]">This is a Computer Generated Invoice</div>
      </div>
    </div>
  );
};

export default PreInvoice;
