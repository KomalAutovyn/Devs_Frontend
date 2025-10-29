"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

const CustomerInvoice = ({ data1, data2 }) => {
  console.log(data1, "dataa111");
  console.log(data2, "data2");

  const user = useCurrentUser();
  const [Companycode, setCompanycode] = useState();

  const company = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/company`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log(result.data.Result, "result");
      setCompanycode(result.data.Result);
      console.log(Companycode, "Company");
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    company();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Get day and pad with '0' if single digit
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Get month (0-based) and pad
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const netAmount = parseFloat(data2?.Net_Amt || 0);
  const roundOffAmount = parseFloat(data2?.Rnd_Amt || 0);

  // Calculate total invoice amount
  const totalInvoiceAmount =
    roundOffAmount >= 0
      ? netAmount + roundOffAmount
      : netAmount - Math.abs(roundOffAmount);

      console.log(totalInvoiceAmount,'totalInvoiceAmount')
  return (
    <div className="">
      <div className="min-w-full justify-between flex items-center gap-x-4 px-4">
        <div className="items-center justify-center">
          <Image src={"/logo.png"} alt="logo" height={50} width={50} />
        </div>
        <div className="capitalize text-xs items-center justify-center text-center mt-3">
          <span className="font-bold text-lg">{Companycode?.Comp_Name}</span>{" "}
          <br />
          {Companycode?.Godw_Add1}
          <br />
          {Companycode?.Godw_Add2}
          <br />
          {Companycode?.Godw_Add3}
          <br />
          {Companycode?.Godw_Name}
          <br />
        </div>
        <div>
          <Image src={"/maruti.png"} alt="logo" height={50} width={150} />
        </div>
      </div>

      <div className=" lg:col-span-12 md:col-span-12 col-span-12">
        <hr className=" text-body-color my-3 mx-8" />
      </div>
      <div className="uppercase text-center   text-base font-semibold ">
        <span className="border p-2">
          <span className=" border-b">PRE INVOICE</span>
        </span>
      </div>
      <div className="grid grid-cols-12 mt-2 mx-8">
        <div className="col-span-6">
          <p className="flex uppercase font-semibold text-xs">
            Invoice No:{" "}
            <span className="font-normal ml-1">{data1?.DMS_Inv}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Sold To:{" "}
            <span className="font-normal ml-1">{data1?.ledg_Name}</span>
          </p>

          <p className="flex uppercase font-semibold text-xs">
            Address:{" "}
            <span className="font-normal ml-1">{data1?.param_Adress}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Mobile No.: <span className="font-normal ml-1">{data1?.Ph1}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Customer Id:{" "}
            <span className="font-normal ml-1">{data1?.Cust_Id}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Cust GST No.:{" "}
            <span className="font-normal ml-1">{data1?.GST_No}</span>
          </p>
        </div>
        <div className="col-span-6">
          <p className="flex uppercase font-semibold text-xs">
            Invoice Date:{" "}
            <span className="font-normal ml-1">
              {" "}
              {data2?.PI_DATE ? formatDate(data1.INV_Date) : ""}
            </span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Son/Wife/Daughter of:{" "}
            <span className="font-normal ml-1">{data1?.Ledg_Add1}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Place Of Supply:{" "}
            <span className="font-normal ml-1">{data1?.Place_of_supply}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Financed By:{" "}
            <span className="font-normal ml-1">{data1?.DMS_FINANCIER}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            PAN No.: <span className="font-normal ml-1">{data1?.Pan_No}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Aadhar No.:{" "}
            <span className="font-normal ml-1">{data1?.Aadhar_No}</span>
          </p>
        </div>
      </div>

      {/* <div className="uppercase text-start ml-6 mt-3 text-base font-semibold">VENDOR DETAILS</div> */}
      <div className=" lg:col-span-12 md:col-span-12 col-span-12">
        <hr className=" text-body-color mt-2 mb-2 mx-8" />
      </div>

      <div className="ml-8 mr-8 mt-4">
        <table className="table-auto w-full border border-black">
          {/* Table Header */}
          <thead>
            <tr className="border-b border-black bg-gray-100">
              <th className="border border-black px-2 text-left text-xs font-bold">
                Price
              </th>
              <th className="border border-black px-2 text-left text-xs font-bold">
                Dr. Amount
              </th>
              <th className="border border-black px-2 text-left text-xs font-bold">
                Cr. Amount
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="text-xs">
            {/* Main Item Row */}
            <tr className="border-b border-black font-semibold">
              <td className="border px-2 py-1">
                <div> {data1?.Veh_Code} </div>
                <div className="text-xs font-normal"> {data1?.Modl_Desc} </div>
              </td>
              <td className="border px-2 py-1 text-right">
                {data2?.Basic_Price}
              </td>
              <td className="border px-2 py-1 text-right"></td>
            </tr>

            {/* Vehicle Details Row */}
            <tr className="border-b border-dashed border-gray-400 text-xs font-bold">
              <td className="border px-2 py-1">CHASSIS No.</td>
              <td className="border px-2 py-1">ENGINE No.</td>
              <td className="border px-2 py-1">COLOR</td>
              <td className="border px-2 py-1">HSN</td>
              <td className="border px-2 py-1">EMISSION NORM</td>
            </tr>
            <tr className="border-b border-black">
              <td className="border px-2 py-1">{data2?.VIN_INV}</td>
              <td className="border px-2 py-1">{data2?.ENGINE}</td>
              <td className="border px-2 py-1">{data1?.Modl_Clr}</td>
              <td className="border px-2 py-1">{"87032291"}</td>
              <td className="border px-2 py-1">{"BHARAT STAGE 6"}</td>
            </tr>

            {/* Discounts & Taxes */}
            {[
              { label: "Discount", dr: "0.00", cr: `${data2?.Cons_Disc}` },
              {
                label: "MSSF Special Offer",
                dr: "0.00",
                cr: `${data2?.MSSF_Disc}`,
              },
              {
                label: "Additional Discount 2",
                dr: "0.00",
                cr: `${data2?.Corp_Disc}`,
              },
              {
                label: "Special Schemes Discount",
                dr: "0.00",
                cr: `${data2?.Spl_Scheme_Disc}`,
              },
              {
                label: "Exchange / Loyalty Bonus Discount",
                dr: `${data2?.Exch_Disc}`,
                cr: "0.00",
              },
              {
                label: "Assessable Value",
                dr: `${data2?.Assessable_Value}`,
                cr: "",
              },
              { label: "CGST @ 14%", dr: `${data2?.CGST_Amt}`, cr: "" },
              { label: "SGST @ 14%", dr: `${data2?.SGST_Amt}`, cr: "" },
              { label: "CESS @ 17%", dr: `${data2?.Cess_Amt}`, cr: "" },
              { label: "TCS @ 1%", dr: "", cr: "" },
            ].map((item, index) => (
              <tr
                key={index}
                className="border-b border-dashed border-gray-400"
              >
                <td className="border px-2 py-1">{item.label}</td>
                <td className="border px-2 py-1 text-right">{item.dr}</td>
                <td className="border px-2 py-1 text-right">{item.cr}</td>
              </tr>
            ))}

            {/* Sub Total */}
            <tr className="border-t border-black text-sm font-bold">
              <td className="px-2 py-2 text-left">
                Sub Total Amount (Assessable Value + Tax)
              </td>
              <td className="px-2 py-2 text-right" colSpan="2">
                {data2?.Net_Amt}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-12 mt-2 mx-8">
        <div className="col-span-12">
          <p className="flex uppercase font-semibold text-xs">
            Round off Amount:{" "}
            <span className="font-normal ml-1">{data2?.Rnd_Amt}</span>
          </p>
        </div>
        <div className="col-span-12">
          <p className="flex uppercase font-semibold text-xs">
            Total Invoice Amount:{" "}
            <span className="font-normal ml-1">{totalInvoiceAmount.toFixed(2)}</span>
          </p>
        </div>
        <div className="col-span-12">
          <p className="flex uppercase font-semibold text-xs">
            (RUPEES ELEVEN LAKHS NINETY-ONE THOUSAND TWO HUNDRED NINETY-FIVE
            ONLY)
          </p>
        </div>
      </div>
      <hr className="ml-8 mr-8 bottom-2 mt-4"></hr>

      <div className="flex justify-between mt-3">
        <div className="flex-1 text-center p-2">
          <p className="text-[10px] mt-10">Customer Signature</p>
        </div>
        <div className="flex-1 text-center mt-8">
          <div>
            <p className="text-[10px] mb-2">{data1?.Created_by}</p>
            <hr className="mt-2 w-[18%] mx-auto"></hr>
          </div>
          <div>
            <p className="text-[10px]">Checked By</p>
          </div>
        </div>
        <div className="flex-1 text-center p-2">
          <p className="text-[10px] mt-10">Authorised Signatory</p>
        </div>
      </div>

      <hr className="ml-8 mr-8"></hr>
    </div>
  );
};

export default CustomerInvoice;
