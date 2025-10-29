
"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";

const PrintpageSale = ({SaleDms,data1,data2,data3 ,Saleamt, companyLogo, Marutilogo }) => {
//  console.log(SaleDms,data1,data2,data3,"hhhhh")
 
 const user = useCurrentUser();
 function formatDate(dateString) {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = date.getFullYear(); // Get the full year

  return `${day}-${month}-${year}`;
}

  return (
   
    <div>
       {/* <button onClick={()=>{console.log(data2,"SaleDms")}}>asasas</button> */}
<div>
<div className="">
<div className="grid grid-cols-12   ml-8 mr-8 mt-6">
            <div className="col-span-2  flex justify-center"> <img
              src={companyLogo || "/logo.png"}
              alt="Company Logo"
              className="h-20"
              onError={(e) => (e.target.style.display = "none")}
            /></div>
            <div className="col-span-7 ml-4 ">
              <p className=" ml-28 uppercase text-base font-bold">{data1.Comp_Name}</p>
              <p className=" ml-28 uppercase text-xs font-bold mt-1">{data1.Godw_Add1}</p>
              <p className=" ml-28 uppercase text-xs font-bold -mt-1">{data1.Godw_Add2}</p>
              <p className=" ml-28 uppercase text-xs font-bold -mt-1">{data1.Godw_Add3}</p>
              <p className=" ml-28 uppercase text-xs font-bold -mt-1">{data1?.Godw_Name}</p>
            </div>

            <div className="col-span-2  flex justify-center"> <img
              src={Marutilogo || "/maruti.png"}
              alt="Company Logo"
               className="h-[50px] w-[400px]"
              onError={(e) => (e.target.style.display = "none")}
            /></div>

          </div>
          <div className="grid grid-cols-12 mt-5 justify-between ml-8 mr-8">
    <div className="col-span-3 flex align-text-bottom justify-center">
      <p className="flex  uppercase text-xs ">cin:{data1?.Right_head2}</p>
    </div>
    <div className="col-span-6 ">
      <p className="flex justify-center uppercase text-xs -mt-1">{ }</p>
    </div>
    <div className="col-span-3  justify-center">
      <p className="flex justify-center uppercase  text-xs -mt-1"> pan:-{data1.PAN_No}</p>
      <p className="flex justify-center uppercase text-xs  -mt-1 ml-2">gstin:-{data1?.GST_No}</p>
    </div>
  </div>

  <div className="uppercase text-center   text-base font-bold">TAX INVOICE</div>
  <div className="ml-8 mr-8  mx-auto  grid grid-cols-12 gap-4">
    <table className="table-auto border-2 col-span-9 ">
      <thead className="">
        <tr>
          <th className="border-r-2 text-xs">
            <div className="text-left    px-2 ">
              Party's Name & Address
            </div>
            <div className="text-left max-w-96  px-2 ">
              {SaleDms?.Ledger_Name}
            </div>
            <div className="text-left max-w-52 px-2 break-words">
            {data2?.SALE_CUST_ADD}
             </div>

          </th>
          <th className="text-xs">
            <div className="text-left px-2  flex justify-between ">
              <span >Bill No</span>
              <span >Date</span>
            </div>
            <hr className="border -mt-[1px] border-dotted w-full my-8"></hr>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="border-r-2">
            
            <div className="text-left text-xs mt-8 px-2">Place of Supply:{SaleDms?.State_Code}</div>

          </td>
          <td className="text-xs ">
            <div className="text-left px-2 text-xs  flex justify-between ">
              <span className="-mt-9">{SaleDms?.Bill_No}</span>
              <span className="-mt-9">{formatDate(SaleDms?.Bill_Date)}</span>
            </div>
            <div className="text-left px-1 -mt-4 text-xs">
              Ref.No.{data3?.Bill_Ref}
            </div>

            <hr></hr>
            <div className="text-left px-1 text-xs ">
              Party GSTIN:{SaleDms?.GST}
            </div>
            <div className="text-left px-1 text-xs ">
              Party PAN No:{SaleDms?.PAN_NO}
            </div>
            <div className="text-left px-1 text-xs ">
              HYP:{data2?.FINANCIER}
            </div>
            {/* <div className="text-left px-1">Nature of Transaction :</div> */}
          </td>
        </tr>
      </tbody>
    </table>
    <div className="col-span-3 justify-center items-center flex">
      <div className="border h-[120px] w-[160px] flex">
        <p className="justify-center items-center mt-10 ml-14">B2BQR{SaleDms?.B2C_QR}</p>
      </div>
    </div>
  </div>
  <div className="ml-8 mr-8 mt-2 ">
    <table className="table-auto w-full">
      <thead className="border">
        <tr>
          <td className="border">
            <div className="text-left text-[10px] w-2 font-semibold px-1">SrNo</div>
          </td>
          <td className="border">
            <div className="text-left text-[10px] font-semibold px-1">Item Code / Desc</div>
          </td>
          <td className="border">
            <div className="text-left text-[10px] font-semibold px-1">HSN/SAC</div>
          </td>
          <td className="border">
            <div className="text-left text-[10px] font-semibold px-1">QTY</div>
          </td>
          <td className="border">
            <div className="text-left text-[10px] font-semibold px-1">Rate</div>
          </td>
          <td className="border">
            <div className="text-left text-[10px] font-semibold px-1">Disc</div>
          </td>
          <td className="border w-auto">
            <div className="text-left text-[10px] font-semibold px-1">Taxable Value</div>
          </td>
          {SaleDms?.IGST_Perc ? (
            <td className="border">
              <div className="text-center font-semibold px-1 text-[10px]">IGST</div>
              <table className="border-t w-full h-auto">
                <thead>
                  <tr>
                    <td className="border-r font-semibold px-1 text-[10px]">Rate</td>
                    <td className="text-[10px] px-1 font-semibold">Amt</td>
                  </tr>
                </thead>
              </table>
            </td>
          ) : (
            <td className="border">
              <table className="border-t h-auto w-full">
                <thead>
                  <tr>
                    <td className="border-b font-semibold px-1 text-[10px]">CGST</td>
                    <td className="border-r font-semibold border-b text-[10px]"></td>
                    <td className="border-b font-semibold px-1 text-[10px]">SGST</td>
                    <td className="border-b font-semibold text-[10px]"></td>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-r font-semibold px-1 text-[10px]">Rate</td>
                    <td className="border-r font-semibold px-1 text-[10px]">Amt</td>
                    <td className="border-r font-semibold px-1 text-[10px]">Rate</td>
                    <td className="text-[10px] px-1 font-semibold">Amt</td>
                  </tr>
                </tbody>
              </table>
            </td>
          )}
          <td className="border">
            <div className="text-left text-[10px] font-semibold px-1">Cess</div>
          </td>
          <td className="border">
            <div className="text-left text-[10px] font-semibold px-1">Amount</div>
          </td>
        </tr>
      </thead>
      <tbody className="border ">
      {/* h-[500px] */}
        <tr>
          <td className="border">
            <div className="text-left text-[9px] -mt-10 px-1 w-2">{SaleDms?.SRNO || "1"}</div>
          </td>
          <td className="border"><div className="text-left text-nowrap text-[9px] px-1">{SaleDms?.Item_Code}</div>
            <div className="text-left text-nowrap text-[9px] ml-4 px-1">Regn No : {data2?.VEHREGNO}</div>
            <div className="text-left text-nowrap text-[9px] ml-4 px-1">Chassis No : {SaleDms?.Chassis}</div>
            <div className="text-left text-nowrap text-[9px] ml-4 px-1">Engn No : {SaleDms?.Engine}</div>
            <div className="text-left text-nowrap text-[9px] ml-4 px-1">Model : {data2?.MODEL_VARIANT}-{data2?.MODEL_VAR}</div>
            <div className="text-left text-nowrap text-[9px] ml-4 px-1">Manufacturing Year : {data2?.REG_YEAR} </div>
          </td>
          <td className="border">
            <div className="text-left text-[9px] px-1 -mt-10">{SaleDms?.HSN}21</div>
          </td>
          <td className="border">
            <div className="text-left text-[9px] px-1 -mt-10">{SaleDms?.Sup_Qty?.toFixed(2)}</div>
          </td>
          <td className="border">
            <div className="text-right text-[9px] px-1 -mt-10 w-full">{SaleDms?.Taxable?.toFixed(2)}</div>
          </td>
          <td className="border">
            <div className=" text-right text-[9px] px-1 -mt-10">{data2?.SALE_DISC ? data2?.SALE_DISC?.toFixed(2) : "0.00"}</div>
          </td>
          <td className="border">
            <div className="text-right text-[9px] px-1 -mt-10 ">{SaleDms?.Assessable_Rate?.toFixed(2)}</div>
          </td>
          {SaleDms?.IGST_Perc ? (
            <td className="border">
              <table className="w-full mt-1">
                <thead>
                  <tr className="-mt-9 flex justify-around">
                    <td className="text-[9px] px-1 ">{SaleDms?.IGST_Perc?.toFixed(2)}</td>
                    <td className="text-[9px] px-1 ">{SaleDms?.IGST?.toFixed(2)}</td>
                  </tr>
                </thead>
              </table>
            </td>
          ) : (
            <td className="">
              <table className="w-full  -mt-10">
                <thead>
                  <tr>
                    <td className="text-[9px] px-1 -mt-10">{SaleDms?.CGST_Perc?.toFixed(2)}</td>
                    <td className=" text-[9px] border-r px-1 text-right -mt-10">{SaleDms?.CGST?.toFixed(2)}</td>
                    <td className="text-[9px] px-1 -mt-10">{SaleDms?.SGST_Perc?.toFixed(2)}</td>
                    <td className="text-right text-[9px] px-1 -mt-10">{SaleDms?.SGST?.toFixed(2)}</td>
                  </tr>
                </thead>
              </table>
            </td>
          )}
          <td className="border">
            <div className="text-right text-[9px] px-1 -mt-10">{SaleDms?.Cess_Amt?.toFixed(2)}</div>
          </td>
          <td className="border">
            <div className="text-right text-[9px] px-1 -mt-10">{data2?.SALE_INV_AMT?.toFixed(2)}</div>
          </td>
        </tr>
      </tbody>
      <tbody>
        <tr>
          <td className="">
            <div className="text-left text-[9px] px-4 w-6"></div>
          </td>
          <td className="">
            <div className="text-left text-[9px] px-4"></div>
          </td>
          <td className="">
            <div className="text-left text-[9px] uppercase ">TOTAL--></div>
          </td>
          <td className="border-l">
            <div className="text-left  selection: text-[9px] px-1">{SaleDms?.Sup_Qty?.toFixed(2)}</div>
          </td>
          <td className="border-l">
            <div className="text-right  text-[9px] px-1">{SaleDms?.Taxable?.toFixed(2)}</div>
          </td>
          <td className="border-l">
            <div className="text-right  text-[9px] px-1">{data2?.SALE_DISC ? data2?.SALE_DISC?.toFixed(2) : "0.00"}</div>
          </td>
          <td className="border-l">
            <div className="text-right  text-[9px] px-1">{SaleDms?.Assessable_Rate?.toFixed(2)}</div>
          </td>
         
          <td className="border-l">
            <div className="">
              {SaleDms?.IGST_Perc ? (
                <table className="w-full">
                  <thead>
                    <tr>
                      <td className="text-[9px]">{""}</td>
                      <td className="text-right text-[9px] px-1">{SaleDms?.IGST?.toFixed(2)}</td>
                    </tr>
                  </thead>
                </table>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr>
                      <td className="text-center text-[9px]">{""}</td>
                      <td className="text-right text-[9px] px-1">{SaleDms?.CGST?.toFixed(2)}</td>
                      <td className=" border-l text-center text-[9px]">{""}</td>
                      <td className="text-right text-[9px] px-1">{SaleDms?.SGST?.toFixed(2)}</td>
                    </tr>
                  </thead>
                </table>
              )}
            </div>
          </td>
          <td className="border-l">
            <div className="text-right text-[9px] px-1">{SaleDms?.Cess_Amt?.toFixed(2)}</div>
          </td>
          <td className="border-l border-r">
            <div className=" text-[9px] text-right px-1">{data2.SALE_INV_AMT?.toFixed(2)}</div>
          </td>
        </tr>
      </tbody>
    </table>
<hr></hr>
  </div>

  <div className="grid grid-cols-12 ml-8 mr-8 mt-4">
    <div className="col-span-6 ">
      <table className="table-auto border w-full">
        <thead>
          <tr>
            <th className="border">
              <div className="text-left text-[10px] w-full font-semibold px-1">HSN</div>
            </th>
            <th className="border">
              <div className="text-left text-[10px] w-full font-semibold px-1">Taxable value</div>
            </th>
            {SaleDms?.IGST_Perc ? (
              <>
                <th className="border">
                  <div className="text-left text-[10px] w-full font-semibold px-1">IGST Rate</div>
                </th>
                <th className="border">
                  <div className="text-left text-[10px] w-full font-semibold px-1">IGST Amt</div>
                </th>
              </>
            ) : (
              <>
                <th className="border">
                  <div className="text-left text-[10px] w-full font-semibold px-1">CGST Rate</div>
                </th>
                <th className="border">
                  <div className="text-left text-[10px] w-full font-semibold px-1">Amt</div>
                </th>
                <th className="border">
                  <div className="text-left text-[10px] w-full font-semibold px-1">SGST Rate</div>
                </th>
                <th className="border">
                  <div className="text-left text-[10px] w-full font-semibold px-1">Amt</div>
                </th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-4 text-[12px]">{SaleDms?.HSN}21</td>
            <td className="border px-4 text-right text-[12px]">{data2?.TOTAL_VALUE?.toFixed(2) || "0.00"}</td>
            {SaleDms?.IGST_Perc ? (
              <>
                <td className="border px-4 text-right text-[12px]">{SaleDms?.IGST_Perc?.toFixed(2)}</td>
                <td className="border px-4 text-right text-[12px]">{SaleDms?.IGST?.toFixed(2)}</td>
              </>
            ) : (
              <>
                <td className="border px-4 text-right text-[12px]">{SaleDms?.CGST_Perc?.toFixed(2)}</td>
                <td className="border px-4 text-right text-[12px]">{SaleDms?.CGST?.toFixed(2)}</td>
                <td className="border px-4 text-right text-[12px]">{SaleDms?.SGST_Perc?.toFixed(2)}</td>
                <td className="border px-4 text-right text-[12px]">{SaleDms?.SGST?.toFixed(2)}</td>
              </>
            )}
          </tr>
        </tbody>
      </table>
  
    </div>
    <div className="col-span-2 "></div>


    <div className="col-span-4 border ">
      <div className="flex justify-between">
        <p className="text-left text-[12px] w-full font-semibold px-4">Assessable Value</p>
        <p className="px-4 text-[12px]">{data2?.TOTAL_VALUE?.toFixed(2)}</p>
      </div>
      {!SaleDms?.IGST_Perc ? (
        <>
          <div className="flex justify-between">
            <p className="text-left text-[12px] w-full font-semibold px-4">CGST Amount</p>
            <p className="px-4 text-[12px]">{SaleDms?.CGST?.toFixed(2)}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-left text-[12px] w-full font-semibold px-4">SGST Amount</p>
            <p className="px-4 text-[12px]">{SaleDms?.SGST?.toFixed(2)}</p>
          </div>
        </>
      )
          :
           <div className="flex justify-between">
            <p className="text-left text-[12px] w-full font-semibold px-4">IGST Amount</p>
            <p className="px-4 text-[12px]">{SaleDms?.IGST ?SaleDms?.IGST?.toFixed(2):""}</p>
          </div>
        
      }
      <div className="flex justify-between">
        <p className="text-left text-[12px] w-full font-semibold px-4">ROUND OFF</p>
        <p className="px-4 text-[12px]">{SaleDms?.Rnd_Off?.toFixed(2)}</p>
      </div>
    </div>
  </div>
  <hr className="ml-8 mr-8 mt-2"></hr>
  <div className="grid grid-cols-12 ml-8 mr-8">
    <div className="col-span-7 text-sm">RUPEES:-{Saleamt} only</div>
    <div className="col-span-5">
      <div className="flex justify-between">
        <p className="px-4 font-bold text-sm">TOTAL AMOUNT</p>
        <p className="px-4 font-bold text-sm">{data2?.TTL_CTC?.toFixed(2)}</p>
      </div>
    </div>
  </div>
  <div className="grid grid-cols-12 ml-8 mr-8">
    <div className="col-span-12">
      <div className="">
        <p className=" text-sm">Narration:{SaleDms?.Narration}</p>
        {/* <p className="font-semibold text-sm">Financier Name :{SaleDms?.FinName} </p> */}
      </div>
    </div>
  </div>

  <hr className="ml-8 mr-8 bottom-2"></hr>
<div className="">
<div className="ml-8 font-bold text-sm">Company Bank Details</div>
<div className="font-semibold text-xs ml-8">Account Name : <span className="uppercase">{data1?.Comp_Name}</span></div>
<div className="font-semibold text-xs ml-8">Bank Name : <span className="uppercase">{data1?.Bank_Name}</span></div>
<div className="font-semibold text-xs ml-8">Branch Name : <span className="uppercase">{data1?.Bank_Branch}</span></div>
<div className="font-semibold text-xs ml-8">Account No. : <span className="uppercase">{data1?.Bank_Ac}</span></div>
<div className="font-semibold text-xs ml-8">IFSC Code: <span className="uppercase">{data1?.Bank_IFSC}</span></div>

<div className="font-bold text-right text-sm mr-8">for {data1?.Comp_Name}</div>
</div>
<div className="grid grid-cols-12 mt-3">
  <div className="col-span-4 p-2">
    <p className="ml-14 text-[10px] mt-10">Customer Signature</p>
  </div>
  <div className="col-span-4 mt-8">
    <div>
      {/* <div className="justify-center text-xs   mr-auto w-[18%]">  {user?.name}</div> */}
      <div>
      <p className="flex text-[10px] -mb-8 justify-center">{data2?.Created_by}</p>
    </div>
      <hr className="justify-center  mt-8 ml-auto mr-auto w-[18%] "></hr>
    </div>
    <div>
      <p className="flex text-[10px] justify-center">Prepared By</p>
    </div>
  </div>
  <div className="col-span-4 flex text-[10px] justify-end mr-14 mt-10 p-2">Authorised Signatory</div>
</div>
<hr className="ml-8 mr-8"></hr>
</div>
</div>
    </div>
  );
};

export default PrintpageSale;
