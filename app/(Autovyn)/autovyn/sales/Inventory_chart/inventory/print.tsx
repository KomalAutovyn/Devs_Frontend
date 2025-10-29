"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";

const Printpage = ({
  MstData,
  DtlDataTax,
  DtlDataTab1,
  DtlData1,
  BranchData,
  heading,
  companyLogo,
  Marutilogo,
}) => {
  const user = useCurrentUser();
  return (
    <div>
      <div className="grid grid-cols-12   ml-8 mr-8 mt-6">
        <div className="col-span-2  flex justify-center">
          {" "}
          <img
            src={companyLogo || "/logo.png"}
            alt="Company Logo"
            className="h-20"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
        <div className="col-span-8 ml-4 ">
          <p className=" ml-28 uppercase text-base font-bold">
            {BranchData.Comp_Name}
          </p>
          <p className=" ml-28 uppercase text-xs font-bold mt-1">
            {BranchData.Godw_Add1}
          </p>
          <p className=" ml-28 uppercase text-xs font-bold -mt-1">
            {BranchData.Godw_Add2}
          </p>
          <p className=" ml-28 uppercase text-xs font-bold -mt-1">
            {BranchData.Godw_Add3}
          </p>
          <p className=" ml-28 uppercase text-xs font-bold -mt-1">
            {BranchData?.Godw_Name}
          </p>
        </div>

        <div className="col-span-2  flex justify-center">
          {" "}
          <img
            src={Marutilogo || "/maruti.png"}
            alt="Company Logo"
            className="h-[50px] w-[400px]"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
      </div>

      <div className="grid grid-cols-12  justify-between ml-8 mr-8 mt-1">
        <div className="col-span-3 flex align-text-bottom justify-center">
          <p className="flex  uppercase text-[10px] font-semibold -mt-1 ml-8">
            gstin:-{BranchData.GST_No}
          </p>
        </div>
        <div className="col-span-6 "></div>
        <div className="col-span-3 flex justify-center">
          <p className="flex  uppercase text-[10px] font-semibold -mt-1">
            pan:-{BranchData.PAN_No}
          </p>
        </div>
      </div>

      <div className="uppercase text-center text-base font-bold">
        TAX INVOICE
      </div>
      <div className="ml-8 mr-8 border mx-auto">
        <table className="table-auto  w-full">
          <thead>
            <tr>
              <th className=" border-r ">
                <div className="flex  -mt-6  text-[10px] ml-2 w-full text-nowrap">
                  Party's Name & Billing Address
                </div>
              </th>
              <th className=" ">
                <div className="flex -mt-6   text-[10px] ml-2  w-full text-nowrap">
                  Shipping Address
                </div>{" "}
              </th>
              <th className="border-s">
                <div className="flex justify-between">
                  <div className="text-left px-4 text-nowrap text-[10px]  ">
                    Bill No
                  </div>
                  <div className="text-left px-4 text-nowrap text-[10px] ">
                    Date
                  </div>
                </div>
                <div className="">
                  <hr className="border-dotted" />
                  <div className="flex justify-between text-[10px] ml-4 mr-4">
                    <p>{MstData.INV_NO}</p>
                    <p>{MstData.VOUCHER_DATE} </p>
                  </div>
                </div>
                <p className="flex justify-start text-[10px] px-4">
                  Ref.No.:{MstData.REF_NO}
                </p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-r relative  text-left px-2">
                <p className="-mt-12 text-[10px]">{MstData.PartyName}</p>
                <p className="font-semibold absolute  text-[9px] bottom-1 ">
                  Place of Supply:{MstData.PlaceOfSupply}
                </p>
              </td>
              <td className="border-r relative text-left px-2">
                <p className="-mt-12 text-[10px]">{MstData.DISP_ADD}.</p>
                <p className="font-semibold  text-[9px] absolute bottom-1 ">
                  Place of Supply:{MstData.PlaceOfSupply}
                </p>
              </td>

              <td className="border ">
                <div>
                  <p className="font-bold text-[9px] px-4">
                    {" "}
                    GSTIN :{MstData.SUPP_GST}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[9px] px-4">
                    PAN No:{MstData.CUST_PAN}
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="ml-8 mr-8  mt-1 ">
        <table className="table-auto  w-full ">
          <thead className="border">
            <tr>
              <td className="border">
                <div className="text-left text-[10px] w-2 text font-semibold px-1">
                  SrNo
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] text font-semibold px-1">
                  Item Code/Desc
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] text font-semibold px-1">
                  HSN/SAC
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] text font-semibold px-1">
                  QTY
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] w-4 text font-semibold px-1">
                  Rate
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] text font-semibold px-1">
                  Taxable Value
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] w-4 text font-semibold px-1">
                  Disc.
                </div>
              </td>
              {DtlData1.igstPerct && (
                <td className="border">
                  <div className="text-center font-semibold px-1 text-[10px] ">
                    IGST
                  </div>
                  <table className="border-t w-full h-auto">
                    <thead>
                      <tr>
                        <td className="border-r font-semibold px-1 text-[10px]">
                          Rate
                        </td>
                        <td className="text-[10px] px-1 font-semibold">Amt</td>
                      </tr>
                    </thead>
                  </table>
                </td>
              )}
              {!DtlData1.igstPerct && (
                <td className="border">
                  <table className="border-t  w-full   h-auto">
                    <thead>
                      <tr>
                        <td className="border-b font-semibold px-1 text-[10px]">
                          CGST
                        </td>
                        <td className="border-r font-semibold border-b text-[10px]"></td>
                        <td className="border-b font-semibold px-1 text-[10px]">
                          SGST
                        </td>
                        <td className="border-b font-semibold text-[10px]"></td>

                        <td></td>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border-r font-semibold px-1 text-[10px]">
                          Rate
                        </td>
                        <td className="border-r font-semibold px-1 text-[10px]">
                          Amt
                        </td>
                        <td className="border-r font-semibold px-1 text-[10px]">
                          Rate
                        </td>
                        <td className="text-[10px] px-1 font-semibold">Amt</td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              )}
              <td className="border">
                <div className="text-left text-[10px] font-semibold px-1">
                  Cess
                </div>
              </td>
              <td className="border">
                <div className="text-left text-[10px] font-semibold px-1">
                  Amount
                </div>
              </td>
            </tr>
          </thead>
          <tbody className="border">
            {DtlDataTab1?.map((item, index) => (
              <tr key={index}>
                <td className="border">
                  <div className="text-left text-[9px] px-1 w-2">
                    {item.SRNO}
                  </div>
                </td>
                <td className="border">
                  <div className="text-left text-nowrap text-[9px] px-1">
                    {item.DESCRIPTION}
                  </div>
                </td>
                <td className="border">
                  <div className="text-left text-[9px] px-1">
                    {item.HSN_CODE}
                  </div>
                </td>
                <td className="border">
                  <div className="text-left text-[9px] px-1">
                    {item.QUANTITY}
                  </div>
                </td>
                <td className="border">
                  <div className="text-right text-[9px] px-1">{item.RATE}</div>
                </td>
                <td className="border">
                  <div className="text-right text-[9px] px-1">
                    {item.Taxable}
                  </div>
                </td>
                <td className="border">
                  <div className="text-right text-[9px] px-1">{item.DISC_VALUE}</div>
                </td>
                <td className="border">
                  {DtlData1.igstPerct && (
                    <table className="w-full mt-1">
                      <thead>
                        <tr>
                          <td className=" text-[9px] px-1">
                            {DtlData1.igstPerct}%
                          </td>
                          <td className="text-right text-[9px] px-1">
                            {DtlData1.igst}
                          </td>
                        </tr>
                      </thead>
                    </table>
                  )}
                  {!DtlData1.igstPerct && (
                    <table className="w-full mt-1">
                      <thead>
                        <tr>
                          <td className="border- text-[9px] px-1">
                            {item.CGST_PERCT}%
                          </td>
                          <td className="border-r text-[9px] px-1 text-right">
                            {item.CGST_VALUE}
                          </td>
                          <td className="border-   text-[9px] px-1">
                            {item.SGST_PERCT}%
                          </td>
                          <td className="text-right text-[9px] px-1">
                            {item.SGST_VALUE}
                          </td>
                        </tr>
                      </thead>
                    </table>
                  )}
                </td>
                <td className="border">
                  <div className="text-right text-[9px] px-1">
                    {item.CESS_VALUE}
                  </div>
                </td>
                <td className="border">
                  <div className="text-right text-[9px] px-1">{item.TOTAL}</div>
                </td>
              </tr>
            ))}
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
                <div className="text-left text-[9px] uppercase ">TOTAL</div>
              </td>
              <td className="">
                <div className="text-left text-[9px] px-1">
                  {DtlData1.QtyTtl}
                </div>
              </td>
              <td className="">
                <div className="text-right text-[9px] px-1">
                  {DtlData1.RateTtl}
                </div>
              </td>
              <td className="">
                <div className="text-right text-[9px] px-1">
                  {DtlData1.AsseVal}
                </div>
              </td>
              <td className="">
                <div className="">
                  {DtlData1.igstPerct && (
                    <table className=" w-full">
                      <thead>
                        <tr>
                          {/* <td className="text-[9px] px-1">{DtlData1.igstPerct}</td> */}
                          <td className="text-right px-1 text-[9px]">
                            {DtlData1.igst}
                          </td>
                        </tr>
                      </thead>
                    </table>
                  )}
                  {!DtlData1.igstPerct && (
                    <table className=" w-full">
                      <thead>
                        <tr>
                          {/* <td className="text-left px-1 text-[9px]">{DtlData1.cgstPerct}</td> */}
                          <td className="text-right px-1  text-[9px]">
                            {DtlData1.cgst}
                          </td>
                          {/* <td className="text-left px-1 text-[9px]">{DtlData1.sgstPerct}</td> */}
                          <td className="text-right px-1 text-[9px]">
                            {DtlData1.sgst}
                          </td>
                        </tr>
                      </thead>
                    </table>
                  )}
                </div>
              </td>
              <td className="">
                <div className="text-right text-[9px] px-1">
                  {DtlData1.cess}
                </div>
              </td>
              <td className="">
                <div className="text-right text-[9px] px-1">
                  {DtlData1.TOTAL}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <hr className="ml-8 mr-8" />
      <div className="grid grid-cols-12 ml-8 mr-8">
        <div className="col-span-5 ">
          <table className="table-auto border-r border-l border-b  w-full">
            <thead>
              <tr>
                <td className=" border-r border-l border-b ">
                  <div className="  text-[10px] font-semibold   px-4  text-center">
                    HSN
                  </div>
                </td>
                <td className="border-r border-l border-b ">
                  <div className="  text-[10px] font-semibold   px-4  text-center">
                    Taxable Value
                  </div>
                </td>
                <td className="border-r border-l border-b   ">
                  {" "}
                  <div className="text-[10px] font-semibold text-center  ">
                    Rate
                  </div>
                </td>
                <td className="border-r border-l border-b  ">
                  {" "}
                  <div className="text-[10px] font-semibold text-center ">
                    Amt
                  </div>
                </td>
              </tr>
            </thead>
            <tbody>
              {DtlDataTax?.map((item, index) => (
                <tr key={index}>
                  <td className="border  px-4 text-[10px] font-mono ">
                    {item?.HSN_CODE}
                  </td>
                  <td className=" border  px-4 text-[10px] font-mono text-right">
                    {" "}
                    {item?.Taxable}
                  </td>
                  <td className="border  px-4 text-[10px] font-mono text-right ">
                    {item?.IGST_PERCT ? item?.IGST_PERCT : item?.SGSTCGSTPerct}%
                  </td>
                  <td className="border  px-4 text-[10px] font-mono text-right">
                    {item?.IGST_VALUE ? item?.IGST_VALUE : item?.SGSTCGSTVal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4  text-[10px]">
            Reverse Charge Applicable (Y/N) : {MstData.RevChrgsApp}
          </div>
        </div>
        <div className="col-span-2 "></div>
        <div className="col-span-5 border-r border-l ">
          <div className="flex justify-between">
            <p className="px-4 text-[10px] font-mono">Assessable Value</p>
            <p className="px-4 font-mono text-[10px]">{DtlData1.AsseVal}</p>
          </div>
          {DtlData1.igstPerct && (
            <div className="flex justify-between">
              <p className="px-4 text-[10px] font-mono">IGST Amount</p>
              <p className="px-4 text-[10px] font-mono">{DtlData1.igst}</p>
            </div>
          )}
          {!DtlData1.igstPerct && (
            <>
              <div className="flex justify-between">
                <p className="px-4 text-[10px] font-mono">CGST Amount</p>
                <p className="px-4 text-[10px] font-mono">{DtlData1.cgst}</p>
              </div>
              <div className="flex justify-between">
                <p className="px-4 text-[10px] font-mono">SGST Amount</p>
                <p className="px-4 text-[10px] font-mono">{DtlData1.sgst}</p>
              </div>
            </>
          )}
          <div className="flex justify-between">
            <p className="px-4 text-[10px] font-mono">CESS Amount</p>
            <p className="px-4 text-[10px] font-mono">{DtlData1.cess}</p>
          </div>
          <div className="flex justify-between">
            <p className="px-4 text-[10px] font-mono">ROUND OFF</p>
            <p className="px-4 text-[10px] font-mono">
              {MstData.Round_Off_Difference}
            </p>
          </div>
        </div>
      </div>
      <hr className="ml-8 mr-8"></hr>
      <div className="grid grid-cols-12 ml-8 mr-8">
        <div className="col-span-7 text-[10px]">
          {MstData.Inv_Amt_In_Words} Only
        </div>
        <div className="col-span-5 flex font-bold  text-[10px] justify-between  ml-2">
          <p className="">TOTAL AMOUNT</p>
          <p className="mr-4">{Math.round(DtlData1.TOTAL).toFixed(2)}</p>
        </div>
      </div>
      <div className="  text-[10px] ml-8">
        <p>Narration :-{MstData.NARR}</p>
      </div>
      <hr className="ml-8 mr-8 bottom-2"></hr>
      <div className="ml-8 text-[10px] font-bold flex justify-between">
        <p>Terms & Conditions</p>
        <p className="mt-9 mr-7 text-[10px] font-bold">
          For {BranchData.Comp_Name}
        </p>
      </div>
      <div className="grid grid-cols-12 mt-3">
        <div className="col-span-4 p-2">
          <p className="ml-14 text-[10px] mt-6">Receiver Signature</p>
        </div>
        <div className="col-span-4">
          <p className="flex text-[10px] justify-center">{user?.name}</p>
          <div>
            <hr className="justify-center  mt-1 ml-auto mr-auto w-[18%] "></hr>
          </div>
          <div>
            <p className="flex text-[10px] justify-center">Prepared By</p>
          </div>
        </div>
        <div className="col-span-4 flex text-[10px] justify-end mr-14 mt-6 p-2">
          Authorised Signatory
        </div>
      </div>
      <hr className="border-dotted mt-3" />
    </div>
  );
};
export default Printpage;
