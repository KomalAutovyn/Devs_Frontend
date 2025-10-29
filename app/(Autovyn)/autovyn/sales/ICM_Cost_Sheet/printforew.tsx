"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import Image from "next/image";
import { useEffect, useState } from "react";

const PreInvoice = ({ data1 }) => {
  console.log(data1, "dataa111");

  const user = useCurrentUser();
  const [Companycode, setCompanycode] = useState();
  const [compLogo, setCompLogo] = useState(null)
  const [MarutiLogo, setMarutiLogo] = useState(null)

  useEffect(() => {
    fetchCompLogoAndMarutiLogo();
  }, []);


  const fetchCompLogoAndMarutiLogo = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getMarutiLogoAndCompLogo`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(result, "fetchCompLogoAndMarutiLogo");
      setCompLogo(result.data.complogo)
      setMarutiLogo(result.data.MarutilogoImg)

    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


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

  const EW_CGSTAmount = parseFloat(data1?.EW_CGST);
  const EW_SGSTAmount = parseFloat(data1?.EW_SGST);
  const EW_IGSTAmount = parseFloat(data1?.EW_IGST);

  // Calculate total invoice amount
  const GST_Amount =
    EW_IGSTAmount > 0 ? EW_IGSTAmount : EW_CGSTAmount + EW_SGSTAmount;

  return (
    <div className="">
     <div className="min-w-full justify-between flex items-center gap-x-4 px-4">
        <div className="items-center justify-center">
          <Image src={compLogo || "/logo.png"} alt="logo" height={50} width={50} />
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
          <Image src={MarutiLogo || "/maruti.png"} alt="logo" height={50} width={150} />
        </div>
      </div>

      <div className=" lg:col-span-12 md:col-span-12 col-span-12">
        <hr className=" text-body-color my-3 mx-8" />
      </div>
      <div className="uppercase text-center   text-base font-semibold ">
        <span className="border p-2">
          <span className=" border-b">TAX INVOICE CUM CERTIFICATE OF EXTENDED WARRANTY REGISTRATION</span>
        </span>
      </div>
      <div className="grid grid-cols-12 mt-2 mx-8">
        <div className="col-span-6">
          <p className="flex uppercase font-semibold text-xs">
            Invoice No:{" "}
            <span className="font-normal ml-1">{data1?.DMS_INV}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Contract No.:{" "}
            <span className="font-normal ml-1">{data1?.Contract_No}</span>
          </p>

          <p className="flex uppercase font-semibold text-xs">
            Dealer Code:{" "}
            <span className="font-normal ml-1">{data1?.Dealer_Code}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Customer Address:{" "}
            <span className="font-normal ml-1">{data1?.param_Adress}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            SAC Code: <span className="font-normal ml-1">{"999799"}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Place of Supply:{" "}
            <span className="font-normal ml-1">{data1?.Place_Of_Supply}</span>
          </p>
        </div>
        <div className="col-span-6">
          <p className="flex uppercase font-semibold text-xs">
            Date:{" "}
            <span className="font-normal ml-1">
              {" "}
              {data1?.INV_DATE ? formatDate(data1.INV_DATE) : ""}
            </span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Contract Date:{" "}
            <span className="font-normal ml-1">{data1?.EW_Dated}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Customer Name:{" "}
            <span className="font-normal ml-1">{data1?.Customer_Name}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            State Name & Code:{" "}
            <span className="font-normal ml-1">{data1?.State}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Customer GSTIN / UIN:{" "}
            <span className="font-normal ml-1">{data1?.GST_No}</span>
          </p>
        </div>
      </div>

      {/* <div className="uppercase text-start ml-6 mt-3 text-base font-semibold">VENDOR DETAILS</div> */}
      <div className=" lg:col-span-12 md:col-span-12 col-span-12">
        <hr className=" text-body-color mt-2 mb-2 mx-8" />
      </div>

      <h2 className="text-center text-lg font-bold mt-4">
        The Extended Warranty Royal Platinum
      </h2>
      <p className="text-center text-sm">
        is awarded to the vehicle model with
      </p>

      <div className="grid grid-cols-12 mt-2 mx-8">
        <div className="col-span-6">
          <p className="flex uppercase font-semibold text-xs">
            VIN No: <span className="font-normal ml-1">{data1?.VIN}</span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            Engine No.:{" "}
            <span className="font-normal ml-1">{data1?.Engn_No}</span>
          </p>

          <p className="flex uppercase font-semibold text-xs">
            DSE/SA Name:{" "}
            <span className="font-normal ml-1">{data1?.DSE_NAME}</span>
          </p>
        </div>
        <div className="col-span-6">
          <p className="flex uppercase font-semibold text-xs">
            Chassis No:{" "}
            <span className="font-normal ml-1">
              {" "}
              {data1?.Chas_No ? formatDate(data1.Chas_No) : ""}
            </span>
          </p>
          <p className="flex uppercase font-semibold text-xs">
            KMS: <span className="font-normal ml-1">{data1?.EW_KMS}</span>
          </p>
        </div>
      </div>

      {/* Pricing Details */}
      <div className="mt-4 flex flex-col items-center text-center">
        <div className="flex justify-between w-1/2 text-sm">
          <span className="font-semibold">Basic Price:</span>
          <span>₹ {data1?.EW_Basic}</span>
        </div>
        <div className="flex justify-between w-1/2 text-sm">
          <span className="font-semibold">GST @18%:</span>
          <span>₹ {GST_Amount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between w-1/2 text-sm font-bold">
          <span>Total in Rupees:</span>
          <span>₹ {data1?.EW_AMT}</span>
        </div>
      </div>

      {/* Validity Section */}
      <div className="mt-6 text-sm text-center">
        <p>
          This Extended warranty royal platinum is valid upto{" "}
          <span className="font-semibold">
            {formatDate(data1?.EW_Valid_Upto) || "16-05-2028"}
          </span>{" "}
          or upto{" "}
          <span className="font-semibold">{data1?.EW_KMS} KMS.</span>
        </p>
        <p>Whichever is earlier, based on Terms & Conditions given overleaf.</p>
      </div>

      <hr className="ml-8 mr-8 bottom-2 mt-4"></hr>

      <div className="flex justify-between mt-3">
        <div className="flex-1 text-center p-2">
          <p className="text-[10px] mt-10">Customer Signature</p>
        </div>
        <div className="flex-1 text-center mt-8">
          <div>
            <p className="text-[10px] mb-2">{data1?.Created_By}</p>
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
      <hr className="ml-8 mr-8 bottom-2 mt-4"></hr>

      <div className="print-page mt-8 mx-6 p-4 break-before-page">
        <h2 className="text-lg font-bold text-red-700">
          Warranty Conditions & Coverage
        </h2>
        <p className="font-semibold italic">
          Bhatia and Company (Authorised Dealership MSIL) EXTENDED WARRANTY
          COVERAGE:
        </p>
        <p className="text-sm mt-2">
          If any defects should be found in the Maruti Suzuki vehicle within the
          extended warranty coverage period in electrical/mechanical parts,
          Maruti Suzuki’s only obligation is to repair or replace at its sole
          discretion any part shown to be defective, with a new part or the
          equivalent at no cost to the owner for parts or labor.
        </p>

        {/* Terms & Conditions */}
        <h3 className="font-bold mt-4">
          The Extended warranty is subject to the following terms & conditions:
        </h3>
        <ul className="list-disc list-inside text-sm mt-2">
          <li>
            Extended Warranty registration form & certificate of extended
            warranty registration.
          </li>
          <li>
            The Extended Warranty registration form & the certificate of
            extended warranty registration form a part of contract between
            Bhatia and Company and the owner.
          </li>
        </ul>

        {/* Limitations */}
        <h3 className="font-bold mt-4">Limitations:</h3>
        <ul className="list-disc list-inside text-sm mt-2">
          <li>
            Default in getting the vehicle serviced as per stipulated kilometers
            and time period.
          </li>
          <li>
            The vehicle must not have been used for competition or racing.
          </li>
          <li>The vehicle must not have met with an accident.</li>
          <li>
            The vehicle must not have been modified, including installation of
            performance accessories.
          </li>
          <li>
            The vehicle must not have been fitted with parts not approved by
            Maruti Suzuki.
          </li>
          <li>
            The vehicle must not have been assembled, disassembled, adjusted, or
            repaired by unauthorized service stations.
          </li>
        </ul>

        <h3 className="font-bold mt-4">List of Components not covered:</h3>
        <ul className="list-disc list-inside text-sm mt-2">
          <li>
            Clutch disc, clutch pressure plate, clutch release bearing,
            radiator, catalytic converter, muffler, Ac gas leakages and
            differential backlash under any circumstances.
          </li>
          <li>Replacement of timing belts as per recommended interval.</li>
          <li>Smartphone Linkage Display Audio (SLDA) unit.</li>
          <li>
            Any repair or replacement required as a result of accident or
            collision , misuse, abuse, theft, flooding or fire.
          </li>
        </ul>

        <p className="text-sm mt-2">
          Note: Bhatia and Company (Authorised Dealership MSIL) reserves the
          night at a discretion to change, modify, add or remove portions of
          these terms at its sole discretion at any time. Please check these
          terms periodically for changes.
        </p>

        {/* Owner’s Responsibility */}
        <h3 className="font-bold mt-4">Disclaimer of Consequential Damage:</h3>
        <p className="text-sm mt-2">
          Bhatia and Company (Authorised Dealership MSIL) assumes no
          responsibility for loss of vehicle ,loss of time , inconvenience or
          any other indirect incidental or consequential damage resulting from
          the vehicle not being available to the owner because of any defect
          covered by this extended warranty.
        </p>

        <h3 className="font-bold mt-4">How to make claim:</h3>
        <ul className="list-disc list-inside text-sm mt-2">
          <li>
            Immediately take all steps necessary m minimize the extent of less.
          </li>
          <li>
            Authorized the Bhatia and Company (Authorised Dealership MSIL) to
            establish the cause of breakdown.
          </li>
          <li>
            The service record and service bills must be made available to the
            workshop personnel.
          </li>
        </ul>

        <h3 className="font-bold mt-4">Owner’s Warranty Responsibility:</h3>
        <ul className="list-disc list-inside text-sm mt-2">
          <li>
            The vehicle should be serviced at prescribed intervals at an
            authorized Maruti Suzuki service station.
          </li>
          <li>
            The owner must retain all maintenance records as proof of timely
            servicing.
          </li>
          <li>
            In case of warranty claims, all necessary documents should be
            presented.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PreInvoice;
