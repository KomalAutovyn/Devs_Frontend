"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

const SaleInvoice = ({ data1, data2 }) => {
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
    <div className="p-8">
      {/* Header with Logos and Company Details */}
      <div className="min-w-full justify-between flex items-center gap-x-4 px-4">
        <div className="items-center justify-center">
          <Image src={"/logo.png"} alt="logo" height={50} width={50} />
        </div>
        <div className="capitalize text-xs items-center justify-center text-center mt-3">
          <span className="font-bold text-lg">{Companycode?.Comp_Name}</span>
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

      <div className="lg:col-span-12 md:col-span-12 col-span-12">
        <hr className="text-body-color my-3 mx-8" />
      </div>
      
      {/* Title */}
      <div className="uppercase text-center text-base font-semibold">
        <span className="border p-2">
          <span className="border-b">SALE-CERTIFICATE</span>
        </span>
      </div>

      <p className="text-xs mt-2 text-center font-semibold">FORM - 21</p>
      <p className="text-center text-xs">[ See Rule 47 [a] and [d] ]</p>

      <p className="text-xs mt-2">
        (To be issued by manufacturer or registered E-rickshaw or E-cart Association in case of
        E-rickshaw or E-cart) or officer of defense department (in case of military auctioned
        vehicles) for presentation along with the application for registration of a motor vehicle
      </p>

      <div className="text-xs font-bold text-center border-t border-b py-1">
        Part-1 In case of application for registration of fully built motor vehicle made by owner
      </div>
      <p className="text-xs mt-2">Certified that ................................................ has been delivered by us to : ................................................ on ................................................</p>

      <div className="text-xs font-bold text-center border-t border-b py-1 mt-2">
        Part-1 In case of application for registration of fully built motor vehicle made by dealer
      </div>
      <p className="text-xs mt-2">Certified that {data1?.Modl_Desc} has been delivered by us to : {data1?.ledg_Name} on {data1?.INV_Date} and the vehicle will be delivered by us to {data1?.ledg_Name} only after the registration mark assigned by the registering authority under section 41(6) is displayed on the motor vehicle as per the provision to sub-section (6) of section 41.</p>

      <div className="text-xs font-bold text-center border-t border-b py-1 mt-2">
        Part-III In case of purchase of chassis.
      </div>
      <p className="text-xs mt-2">Certified that ................................................ has been temporarily delivered by us on ................................ to ................................</p>

      <div className="text-xs font-bold text-center border-t border-b py-1 mt-2">
        Part-IV - Applicable in case of Part-1, Part-II and Part-III.
      </div>

      {/* Buyer Details */}
      <div className="mt-4">
        <p className="text-xs font-bold">Name of the buyer: {data1?.ledg_Name}</p>
        <p className="text-xs">Mobile Number: {data1?.Ph1}</p>
        <p className="text-xs">Son/wife/daughter of: {data1?.Ledg_Add1}</p>
        <p className="text-xs">Address: {data1?.param_Adress}</p>
      </div>

      <p className="text-xs mt-2">The vehicle is held under agreement of hire/purchase/lease/hypothication with {data1?.DMS_FINANCIER}</p>
      {/* Vehicle Details Table */}
      <table className="w-full text-xs border border-black mt-4">
        <tbody>
          <tr><td className="border px-2 py-1">Class Of Vehicle</td><td className="border px-2 py-1">{data2?.Veh_Class}</td></tr>
          <tr><td className="border px-2 py-1">Maker's Name</td><td className="border px-2 py-1">{"MARUTI SUZUKI INDIA LIMITED"}</td></tr>
          <tr><td className="border px-2 py-1">Chassis Number</td><td className="border px-2 py-1">{data2?.VIN_INV}</td></tr>
          <tr><td className="border px-2 py-1">Engine Number</td><td className="border px-2 py-1">{data2?.ENGINE}</td></tr>
          <tr><td className="border px-2 py-1">Horse Power/ Cubic Capacity</td><td className="border px-2 py-1">{data2?.HP_CC}</td></tr>
          <tr><td className="border px-2 py-1">Fuel Used</td><td className="border px-2 py-1">{data2?.Fuel_Type}</td></tr>
          <tr><td className="border px-2 py-1">No. Of Cylinders</td><td className="border px-2 py-1">{data2?.Cyl_Cnt}</td></tr>
          <tr><td className="border px-2 py-1">Month & Year Of Mnufacture</td><td className="border px-2 py-1">{data2?.fuel}</td></tr>
          <tr><td className="border px-2 py-1">Seating Capacity</td><td className="border px-2 py-1">{data2?.Seat_Cap}</td></tr>
          <tr><td className="border px-2 py-1">Unladen Weight</td><td className="border px-2 py-1">{data2?.Unld_Wt}</td></tr>
          <tr><td className="border px-2 py-1"> Gross Vehicle Weight</td><td className="border px-2 py-1">{data2?.Modl_GVW}</td></tr>
          <tr><td className="border px-2 py-1">Color</td><td className="border px-2 py-1">{data2?.Modl_Clr}</td></tr>
          <tr><td className="border px-2 py-1">Type of Body</td><td className="border px-2 py-1">{data2?.Body_Type}</td></tr>
          <tr><td className="border px-2 py-1">Maximum Axle Weight</td><td className="border px-2 py-1">{data2?.Frnt_Axle}</td></tr>
        </tbody>
      </table>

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


    </div>
  );
};

export default SaleInvoice;
