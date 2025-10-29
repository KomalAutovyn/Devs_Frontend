"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "antd";
import axios from "axios";
import { useState, useRef, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import { useFormData } from "./Context/FormDataContext";

const Print = ({ print }) => {
  const user = useCurrentUser();

  const [BranchData, setBranchData] = useState({});
  const [DtlData1, setDtlData1] = useState([]);
  const [DtlDataTab1, setDtlDataTab1] = useState([]);
  const [DtlDataTax, setDtlDataTax] = useState({});
  const [MstData, setMstData] = useState({});
  const { formData1, setFormData1 } = useFormData();

  // useEffect(() => {
  //     if (democarfatch && Object.keys(democarfatch).length > 0 && company && Object.keys(company).length > 0) {
  //       handlePrint();
  //     }
  //   }, [democarfatch, company]);
  // useEffect(()=>{
  //   Print_api()
  // },formData1?.UTD)

  const Print_api = async () => {
    // if (formData1?.UTD)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/EntryPrint`,
        {
          UTD: 151,
          multi_loc: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
        }
      );
      console.log(result, "printdata");
      setBranchData(result.data.BranchData);
      setDtlData1(result.data.DtlData1);
      setDtlDataTab1(result.data.DtlDataTab1);
      setDtlDataTax(result.data.DtlDataTax[0]);
      setMstData(result.data.MstData);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  return (
    <div>
      <div className="" ref={componentRef}>
        {/* hidden print:block */}
        {/* company details */}
        <Button onClick={Print_api}>printdata</Button>
        <Button onClick={handlePrint}>printpage</Button>

        <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
          <div className="col-span-2 flex align-text-bottom justify-center"></div>
          <div className="col-span-8 ">
            <p className="flex justify-center uppercase text-3xl font-semibold">
              {BranchData.Comp_Name}
            </p>
            {/* <p className="flex justify-center uppercase text-base  -mt-1">hidden print:block </p> */}
            <p className="flex justify-center uppercase text-base font-semibold -mt-1">
              branch:{BranchData.Godw_Name}
            </p>
            <p className="flex justify-center uppercase text-base -mt-1">
              {BranchData.Godw_Add1}
            </p>
            <p className="flex justify-center uppercase text-base -mt-1">
              {BranchData.Godw_Add2}
            </p>
            <p className="flex justify-center uppercase text-base -mt-1">
              {BranchData.Godw_Add3}
            </p>
          </div>
          <div className="col-span-2 flex justify-center"></div>
        </div>
        <div className="grid grid-cols-12 justify-between ml-8 mr-8">
          <div className="col-span-2 flex align-text-bottom justify-center">
            <p className="flex justify-center uppercase text-base font-semibold -mt-1">
              gstin:{BranchData.GST_No}
            </p>
          </div>
          <div className="col-span-8 ">
            <p className="flex justify-center uppercase text-base -mt-1">
              ajksdasjkdajksdhasjkdhajksdhasjkd
            </p>
          </div>
          <div className="col-span-2 flex justify-center">
            <p className="flex justify-center uppercase text-base font-semibold -mt-1">
              pan:{BranchData.PAN_No}
            </p>
          </div>
        </div>

        <div className="uppercase text-center text-xl font-bold">
          PURCHASE/EXPENSE VOUCHER
        </div>
        <div className="ml-8 mr-8  mx-auto">
          <table className="table-auto w-full border-2">
            <thead className="">
              <tr>
                <th className="border-r-2">
                  <div className="text-left px-2 ">
                    Party's Name & Billing Address
                  </div>
                </th>
                <th className=" border-r-2">
                  <div className="text-left px-2">Shipping Address </div>
                </th>
                <th className="">
                  <div className="text-left px-16  flex justify-between ">
                    <span>Bill No</span>
                    <span>Date</span>
                  </div>
                  <hr class="border -mt-1 border-dotted w-full my-8"></hr>
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border-r-2">
                  <div className="text-left px-2 mb-16">jkjkhjkhjkh</div>
                  <div className="text-left px-2">
                    Place of Supply:mharastar
                  </div>
                </td>
                <td className="border-r-2">
                  <div className="text-left px-2 mb-16">a</div>
                  <div className="text-left px-2 ">
                    Place of Supply:mharastar
                  </div>
                </td>

                <td className="-mt-1">
                  <div className="text-left px-16  flex justify-between text-base font-bold">
                    <span>Bill No</span>
                    <span>Date</span>
                  </div>
                  <div className="text-left px-2 text-base font-bold">
                    Ref.No.
                  </div>

                  <hr></hr>
                  <div className="text-left px-2 text-base font-bold">
                    GSTIN:
                  </div>
                  <div className="text-left px-2 text-base font-bold">
                    PAN No:
                  </div>
                  <div className="text-left px-2">Nature of Transaction :</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="ml-8 mr-8 mt-2 mx-auto">
          <table className="table-auto w-full">
            <thead className="border-2 ">
              <tr>
                <th className="border ">
                  <div className="text-center px-2 ">SrNo </div>
                </th>
                <th className="border ">
                  <div className="text-center px-2  ">
                    Item Code / Desc
                  </div>
                </th>
                <th className="border  ">
                  {" "}
                  <div className="text-center px-2  ">HSN/SAC</div>
                </th>
                <th className="border  ">
                  {" "}
                  <div className="text-center px-2  ">QTY</div>
                </th>
                <th className="border  ">
                  {" "}
                  <div className="text-center px-2  ">Rate</div>
                </th>
                <th className="border  ">
                  {" "}
                  <div className="text-center px-2  ">TaxableValue</div>
                </th>
                <th className="border  ">

                  <div className="text-center px-2  ">IGST</div>
                  <div className="text-center">
                    <tr>
                      <th className="border">
                        <div className="text-center px-2">Percent</div>
                      </th>
                      <th className="border  w-full">
                        <div className="text-center w-full">Value</div>
                      </th>
                    </tr>
                  </div>
                </th>
                <th className="border  ">
                  {" "}
                  <div className="text-center px-2  ">Cess</div>
                </th>
                <th className="border  ">
                  {" "}
                  <div className="text-center px-2  ">Amount</div>
                </th>
              </tr>

            </thead>
            <tbody className="border-2 ">
              {DtlDataTab1?.map((item) => (
                <tr>
                  <td className="border">
                    <div className="text-left px-2 ">{item.SRNO}</div>
                  </td>
                  <td className="border">
                    <div className="text-left px-2">{item.DESCRIPTION}</div>
                  </td>
                  <td className="border">
                    <div className="text-left px-2">{item.HSN_CODE}</div>
                  </td>
                  <td className="border">
                    <div className="text-left px-2">{item.QUANTITY}</div>
                  </td>
                  <td className="border">
                    <div className="text-right px-2">{item.RATE}</div>
                  </td>
                  <td className="border">
                    <div className="text-left px-2">{item.Taxable}</div>
                  </td>
                  <td className="border">
                    <div className="text-right px-2">{item.IGST_VALUE}</div>
                  </td>
                  <td className="border">
                    <div className="text-right px-2">{item.CESS_VALUE}</div>
                  </td>
                  <td className="border">
                    <div className="text-right px-2">{item.TOTAL}</div>
                  </td>
                </tr>

              ))}
            </tbody>
            <tbody>
              {DtlData1?.map((item) => (
                <tr>
                  <td className="">
                    <div className="text-left px-4 w-6"></div>
                  </td>
                  <td className="">
                    <div className="text-left px-4"></div>
                  </td>
                  <td className="">
                    <div className="text-left px-4">TOTAL  </div>
                  </td>
                  <td className="">
                    <div className="text-left px-4">{item.QtyTtl}</div>
                  </td>
                  <td className="">
                    <div className="text-left px-4"></div>
                  </td>
                  <td className="">
                    <div className="text-left px-4">{item.AsseVal}</div>
                  </td>
                  <td className="">
                    <div className="text-left px-4">{item.igst}</div>
                  </td>
                  <td className="">
                    <div className="text-left px-4">{item.cess}</div>
                  </td>
                  <td className="">
                    <div className="text-left px-4">{item.TOTAL}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-12 ml-8 mr-8 mt-4">
          <div className="col-span-5 ">
            <table className="table-auto border  w-full">
              <thead>
                <tr>
                  <th className=" border">
                    <div className="text-right px-4 w-24 text-nowrap h-10">
                      HSN
                    </div>
                  </th>
                  <th className="border">
                    <div className="text-right px-4 w-20 text-nowrap h-10">
                      Taxable Value
                    </div>
                  </th>
                  <th className="border">
                    {" "}
                    <div className="h-10 ">Rate</div>
                  </th>
                  <th className="border">
                    {" "}
                    <div className="h-10 ">Amt</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 ">{DtlDataTax?.HSN_CODE}</td>
                  <td className=" border px-4 text-right">
                    {" "}
                    {DtlDataTax?.Taxable}
                  </td>
                  <td className="border px-4 text-right ">
                    {DtlDataTax?.IGST_PERCT
                      ? DtlDataTax?.IGST_PERCT
                      : DtlDataTax?.SGSTCGSTPerct}
                  </td>
                  <td className="border px-4 text-right">
                    {DtlDataTax?.IGST_VALUE
                      ? DtlDataTax?.IGST_VALUE
                      : DtlDataTax?.SGSTCGSTVal}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="mt-4 font-bold">
              Reverse Charge Applicable (Y/N) : N
            </div>
          </div>
          <div className="col-span-2 "></div>
          <div className="col-span-5 border">
            <div className="flex justify-between">
              <p className="px-4">Assessable Value</p>
              <p className="px-4">{DtlData1.AsseVal}</p>
            </div>
            <div className="flex justify-between">
              <p className="px-4">IGST Amount</p>
              <p className="px-4">{DtlData1.igst}</p>
            </div>
            <div className="flex justify-between">
              <p className="px-4">CESS Amount</p>
              <p className="px-4">{DtlData1.cess}</p>
            </div>
            <div className="flex justify-between">
              <p className="px-4">ROUND OFF</p>
              <p className="px-4">{MstData.Round_Off_Difference}</p>
            </div>
          </div>
        </div>

        <hr className="ml-8 mr-8 mt-2"></hr>

        <div className="grid grid-cols-12 ml-8 mr-8">
          <div className="col-span-7">RUPEES: {MstData.Inv_Amt_In_Words}</div>
          <div className="col-span-5">
            <div className="flex justify-between">
              <p className="px-4 font-bold text-xl">Assessable Value</p>
              <p className="px-4 font-bold text-xl">{DtlData1.AsseVal}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 ml-8 mr-8">
          <div className="col-span-12">
            <div className="flex">
              <p className="font-bold text-xl">Narration:</p>
              <p className="mt-1">{MstData.NARR}</p>
            </div>
          </div>
        </div>

        <hr className="ml-8 mr-8 bottom-2"></hr>
        <div className="ml-8 text-lg font-bold">Terms & Conditions</div>
        <div className="ml-8 mt-2 text-lg mr-8 font-bold text-right">
          <span>for {""}</span>
          {BranchData.Comp_Name}
        </div>
        {/* <div className="ml-8  text-base mr-8 font-semibold ">{BranchData.Comp_Name}</div> 
           <div className="ml-8  text-base mr-8 font-semibold ">{BranchData.Comp_Name}</div> */}
        <div className="flex justify-between mt-2 mr-8 ml-8">
          <p className="px-4 font-semibold text-xl">Receiver Signature</p>
          <p className="px-4 font-semibold text-xl">Authorised Signatory</p>
        </div>
      </div>
    </div>
  );
};

export default Print;
