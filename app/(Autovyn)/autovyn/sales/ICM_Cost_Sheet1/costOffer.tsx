"use client";
import Iinput from "@/components/atoms/Iinput";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { EButton } from "@/components/atoms/Ebutton";
import { useRouter } from "next/navigation";
import Simpaletable from "@/components/Templates/simpaltable";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import IXsTitle from "@/components/atoms/IxsTitle";
const CostOffer = ({ DropDownData }) => {
  const { formData, setFormData } = useFormData();
  const columns = [
    { Header: "Receipt No", accessor: "rcp_no" },
    {
      Header: "Receipt Date",
      accessor: (row) => {
        const date = new Date(row.Acnt_Date);
        return date.toISOString().split("T")[0];
      },
    },
    {
      Header: "Amount",
      accessor: "Post_Amt",
      Cell: ({ value }) => parseFloat(value).toFixed(2),
      align: "right",
    },
    { Header: "Instrument No.", accessor: "Chq_No" },
    {
      Header: "Inst. Date",
      accessor: (row) => {
        if (row.Chq_Date) {
          const date = new Date(row.Chq_Date);
          return date.toISOString().split("T")[0];
        }
        return "";
      },
    },
    {
      Header: "Clearing Date",
      accessor: (row) => {
        if (row.Bank_Date) {
          const date = new Date(row.Bank_Date);
          return date.toISOString().split("T")[0];
        }
        return "";
      },
    },
  ];
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisible1, setIsModalVisible1] = useState(false);
  const [tabledata, setTabledata] = useState([]);

  const user = useCurrentUser();
  const handlIinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        ...prevData.IcmMst,
        [name]: value,
      },
      IcmDtl: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      BhatiaInv: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      ExchVeh: {
        ...prevData.IcmDtl,
        [name]: value,
      },
    }));
  };

  const router = useRouter();

  return (
    <>
      <div className="grid grid-cols-12 gap-x-2 max-h-60 overflow-y-auto shadow-md">
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Ex-Showroom:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="number"
            name="MRP_Price"
            value={formData.IcmDtl?.MRP_Price}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"TCS Deduction(%):"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="number"
            name="TCS_PERC"
            value={formData.IcmDtl?.TCS_PERC}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"EW Policy Date:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="date"
            name="EW_Date"
            value={formData.IcmDtl?.EW_Date}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"RTO Type:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="drp_RTO"
            value={formData.IcmDtl?.drp_RTO}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"RTO (Permanent):"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="RTO_Pric"
            value={formData.IcmDtl?.RTO_Pric}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"TR (Temporary RTO):"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"RTO Portal Pymt Recd:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"RC/Off Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="RC_Card"
            value={formData.IcmDtl?.RC_Card}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Choice No. Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="Choice_No"
            value={formData.IcmDtl?.Choice_No}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Insurance Type:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="drpInsu"
            value={formData.IcmDtl?.drpInsu}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Insurance Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="Ins_Pric"
            value={formData.IcmDtl?.Ins_Pric}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Insurance Policy Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"EW Type:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="drpEW"
            value={formData.IcmDtl?.drpEW}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"EW Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="EW_Pric"
            value={formData.IcmDtl?.EW_Pric}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"EW Policy Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"MGA/GNA:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="drpMGA"
            value={formData.IcmDtl?.drpMGA}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"CCP Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"CCP Policy Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Nexa/Auto Card:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="Nexa_Card"
            value={formData.IcmDtl?.Nexa_Card}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"MGA Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="MGA_Pric"
            value={formData.IcmDtl?.MGA_Pric}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"MGA Bill Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Pan Card Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="PAN_Card"
            value={formData.IcmDtl?.PAN_Card}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"UT & PD Fees:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Fastag Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="FasTag"
            value={formData.IcmDtl?.FasTag}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Fastag Number:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="Fastag_Id"
            value={formData.IcmDtl?.Fastag_Id}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Credit Card Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="Card_Charges"
            value={formData.IcmDtl?.Card_Charges}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Non-MGA Others:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="NonMGA_Oth"
            value={formData.IcmDtl?.NonMGA_Oth}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Teflon Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Transportation Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"VAS Sale:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="VAS_Sale"
            value={formData.IcmDtl?.VAS_Sale}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"MGA Labour:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="MGA_Labor"
            value={formData.IcmDtl?.MGA_Labor}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Sunkool:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="Sankool"
            value={formData.IcmDtl?.Sankool}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Other Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Seva_Oth"
            value={formData.IcmDtl?.Seva_Oth}
            handleInputChange={handlIinput}
          />
        </div>
      </div>
      <div className="grid grid-cols-12 gap-x-2 mt-2 mb-2 border-[1px] pl-2 pr-2">
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            title="Consumer Offer"
            name="Cons_Disc"
            value={formData.IcmDtl?.Cons_Disc}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-1 md:col-span-6 col-span-12">
          <EButton
            className="mt-3 ml-1 mr-1 hover:cursor-pointer"
            variant={"save"}
          >
            +
          </EButton>
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            title="Exch. Offer"
            name="Exch_Disc"
            value={formData.IcmDtl?.Exch_Disc}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            title="Corporate Offer"
            name="Corp_Disc"
            value={formData.IcmDtl?.Corp_Disc}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-1 md:col-span-6 col-span-12">
          <EButton
            className="mt-3 ml-1 mr-1 hover:cursor-pointer"
            variant={"save"}
          >
            +
          </EButton>
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            title="Post Sale Disc."
            name="TV_SALE_INV"
            value={formData.IcmDtl?.TV_SALE_INV}
            handleInputChange={handlIinput}
          />
        </div>
      </div>
      <div className="col-span-12">
        <Simpaletable columns={columns} height={"200px"} data={tabledata} />
      </div>
      <Dialog open={isModalVisible} onOpenChange={setIsModalVisible}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[500px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Consumer Offer Break-Up</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-1 p-4">
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Iinput
                    type="number"
                    title="Consumer Offer"
                    name="Cons_Disc"
                    value={formData.IcmDtl?.Cons_Disc}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="date"
                    title="MI Due Date"
                    name="MI1_Date"
                    value={formData.IcmDtl?.MI1_Date}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="date"
                    title="MI Due Date"
                    name="MI2_Date"
                    value={formData.IcmDtl?.MI2_Date}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="RIPS Support - 1"
                    name="RIPS1_Disc"
                    value={formData.IcmDtl?.RIPS1_Disc}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="RIPS Support - 2"
                    name="RIPS2_Disc"
                    value={formData.IcmDtl?.RIPS2_Disc}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="RIPS Support - 3"
                    name="RIPS3_Disc"
                    value={formData.IcmDtl?.RIPS3_Disc}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="MDS Offer"
                    name="MDS_Offer"
                    value={formData.IcmDtl?.MDS_Offer}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="MGA Discount"
                    name="TV_SALE_INV"
                    value={formData.IcmDtl?.TV_SALE_INV}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="MSSF Offer"
                    name="MSSF"
                    value={formData.IcmDtl?.MSSF}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="MSIL Emp. Scheme"
                    name=""
                    value={formData.IcmDtl?.Emp_Disc_MSIL}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="Dealer Share"
                    name="Emp_Disc_DLR"
                    value={formData.IcmDtl?.Emp_Disc_DLR}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="MSIL Share"
                    name="Emp_Disc_MSIL"
                    value={formData.IcmDtl?.Emp_Disc_MSIL}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="Addition Discount"
                    name="Adnl_Disc"
                    value={formData.IcmDtl?.Adnl_Disc}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="Addition Discount Approved By"
                    name="TV_SALE_INV"
                    value={formData.IcmDtl?.TV_SALE_INV}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-12 md:col-span-12 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="Addition Discount Remark"
                    name="TV_SALE_INV"
                    value={formData.IcmDtl?.TV_SALE_INV}
                    handleInputChange={handlIinput}
                  />
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isModalVisible1} onOpenChange={setIsModalVisible1}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[200px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Corporate Offer Break-Up</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-1 p-4">
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Iinput
                    type="number"
                    title="ISLK"
                    name="ISLK"
                    value={formData.IcmDtl?.ISLK}
                    handleInputChange={handlIinput}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12 mb-2">
                  <Iinput
                    type="number"
                    title="RMK"
                    name="RMK"
                    value={formData.IcmDtl?.RMK}
                    handleInputChange={handlIinput}
                  />
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CostOffer;
