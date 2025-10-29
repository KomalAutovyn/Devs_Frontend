"use client";

import ImageA from "@/components/atoms/Image";

import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import axios from "axios";

const columns = [
  { Header: "Receipt No", accessor: "Bill_Ref" },
  { Header: "Date", accessor: "daaatteeee" },
  { Header: "Payment mode", accessor: "PAYMENT_MODE" },
  { Header: "amount", accessor: "Post_Amt", align: "right" },
];
const PrintPage = () => {
  const [headerdata, setHeaderdata] = useState({});
  const [middata, setMiddata] = useState({});
  const [tabledata, setTabledata] = useState([]);

  const user = useCurrentUser();

  useEffect(() => {
    //   printdata()
  }, []);

  const printdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PrintData`,
        {
          multi_loc: user?.branch,
          UTD: formData.TvIcmMst?.UTD,
          SALE_CUST_CODE: formData.TvIcmMst?.SALE_CUST_CODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setHeaderdata(result.data.a[0][0]);
      setMiddata(result.data.b[0][0]);
      setTabledata(result.data.c[0]);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
        <div className="col-span-2 flex justify-center">
          <ImageA src="/logo.png" height={100} width={100} />
        </div>
        <div className="col-span-8 ">
          <p className="flex justify-center uppercase text-base font-bold">
            {headerdata.Comp_Name}
          </p>
          <p className="flex justify-center uppercase text-base font-bold -mt-1">
            true value
          </p>
          <p className="flex justify-center uppercase text-base font-bold -mt-1">
            {headerdata.Godw_Add1}
            {headerdata.Godw_Add2}
          </p>
          <p className="flex justify-center uppercase text-base font-bold -mt-1">
            {headerdata.Godw_Add3}
          </p>
        </div>
        <div className="col-span-2 flex justify-center">
          <ImageA src="/maruti.png" height={100} width={100} />
        </div>
      </div>
      <div className="grid grid-cols-12 justify-between ml-8 mr-8 ">
        <div className="col-span-3   text-base font-semibold mt-2 ">
          PAN NO.:{headerdata.PAN_No}
        </div>
        <div className="col-span-6 flex justify-center text-2xl font-bold">
          Fuel Slip
        </div>
        <div className="col-span-3   text-base font-semibold mt-2 ">
          GST:{headerdata.GST_No}
        </div>
        <div className="col-span-12 ">
          {" "}
          <hr className="mt-4"></hr>
        </div>
      </div>
      <div className="grid grid-cols-12 ml-8 mr-8 mt-1">
        <div className="col-span-6">
          <p className="text-base font-semibold mt-1">
            Slip No.: {middata.Customer}
          </p>
          <p className="text-base font-semibold">
            DMS Invoice No.: {middata.SALE_CUST_ADD}
          </p>
          <p className="text-base font-semibold">
            Gatepass No.: {middata.CITY}
          </p>
          <p className="text-base font-semibold">
            Gatepass Date: {middata.SALE_CUST_PAN}
          </p>
          <p className="text-base font-semibold">
            Location: {middata.SALE_CUST_PINCD}
          </p>
          <p className="text-base font-semibold">
            Model Name: {middata.SALE_CUST_MOB}
          </p>
        </div>
        <div className="col-span-6 text-xl font-semibold ml-4">
          <p className="text-base font-semibold mt-1 text-right">
            Customer Name:{middata.TV_SALE_INV}
          </p>
          <p className="text-base font-semibold text-right">
            {" "}
            Delivery Date:{middata.CUST_ID}
          </p>
          <p className="text-base font-semibold text-right">
            {" "}
            Slip Given To:{middata.FILE_NO}
          </p>
          <p className="text-base font-semibold text-right">
            DSE Name: pending hhh
          </p>
        </div>
        <div className="col-span-12 ">
          {" "}
          <hr className="opacity-10 mt-1"></hr>
        </div>
      </div>

      <div className="grid grid-cols-12 justify-between ml-8 mr-8 mt-6">
        <div className="col-span-2 flex justify-center">
          <ImageA src="/logo.png" height={100} width={100} />
        </div>
        <div className="col-span-8 ">
          <p className="flex justify-center uppercase text-base font-bold">
            {headerdata.Comp_Name}
          </p>
          <p className="flex justify-center uppercase text-base font-bold -mt-1">
            true value
          </p>
          <p className="flex justify-center uppercase text-base font-bold -mt-1">
            {headerdata.Godw_Add1}
            {headerdata.Godw_Add2}
          </p>
          <p className="flex justify-center uppercase text-base font-bold -mt-1">
            {headerdata.Godw_Add3}
          </p>
        </div>
        <div className="col-span-2 flex justify-center">
          <ImageA src="/maruti.png" height={100} width={100} />
        </div>
      </div>
      <div className="grid grid-cols-12 justify-between ml-8 mr-8 ">
        <div className="col-span-3   text-base font-semibold mt-2 ">
          PAN NO.:{headerdata.PAN_No}
        </div>
        <div className="col-span-6 flex justify-center text-2xl font-bold">
          Fuel Slip
        </div>
        <div className="col-span-3   text-base font-semibold mt-2 ">
          GST:{headerdata.GST_No}
        </div>
        <div className="col-span-12 ">
          {" "}
          <hr className="mt-4"></hr>
        </div>
      </div>
      <div className="grid grid-cols-12 ml-8 mr-8 mt-1">
        <div className="col-span-6">
          <p className="text-base font-semibold mt-1">
            Slip No.: {middata.Customer}
          </p>
          <p className="text-base font-semibold">
            DMS Invoice No.: {middata.SALE_CUST_ADD}
          </p>
          <p className="text-base font-semibold">
            Gatepass No.: {middata.CITY}
          </p>
          <p className="text-base font-semibold">
            Gatepass Date: {middata.SALE_CUST_PAN}
          </p>
          <p className="text-base font-semibold">
            Location: {middata.SALE_CUST_PINCD}
          </p>
          <p className="text-base font-semibold">
            Model Name: {middata.SALE_CUST_MOB}
          </p>
        </div>
        <div className="col-span-6 text-xl font-semibold ml-4">
          <p className="text-base font-semibold mt-1 text-right">
            Customer Name:{middata.TV_SALE_INV}
          </p>
          <p className="text-base font-semibold text-right">
            {" "}
            Delivery Date:{middata.CUST_ID}
          </p>
          <p className="text-base font-semibold text-right">
            {" "}
            Slip Given To:{middata.FILE_NO}
          </p>
          <p className="text-base font-semibold text-right">
            DSE Name: pending hhh
          </p>
        </div>
        <div className="col-span-12 ">
          {" "}
          <hr className="opacity-10 mt-1"></hr>
        </div>
      </div>
    </div>
  );
};

export default PrintPage;
