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
import Iselect from "@/components/atoms/Iselect";
import Eselect from "@/components/atoms/Eselect";
import Einput from "@/components/atoms/Einput";
import { Checkbox } from "antd";
import SelectSearch from "@/components/atoms/Select";
const CostOffer = ({ DropDownData }) => {
  const { formData, setFormData } = useFormData();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisible1, setIsModalVisible1] = useState(false);
  const [showOffers, setShowOffers] = useState(false);
  const [showConsumerOffers, setshowConsumerOffers] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [showConsumerOffer, setShowConsumerOffer] = useState(false);
  const [showExchangeOffer, setShowExchangeOffer] = useState(false);
  const [showCorporateOffer, setShowCorporateOffer] = useState(false);

  const user = useCurrentUser();
  const handlIinput = (name, value) => {
    // Convert value to number
    const newValue = Number(value) || 0;

    setFormData((prevData) => {
      // Extract existing values from formData.IcmDtl and formData.TvIcmDtl
      const {
        MRP_Price = 0, Ins_Pric = 0, EW_Pric = 0, PPC_Chrgs = 0, RTO_Pric = 0,
        MGA_Pric = 0, NonMGA_Oth = 0, Nexa_Card = 0, FasTag = 0, TCS_PERC = 0,
        HPN_Chrgs = 0, Parking_Tax = 0, RC_Card = 0, Choice_No = 0, PAN_Card = 0,
        MCP_Chrgs = 0, Meter_Patti = 0, Cons_Disc, Exch_Disc, Corp_Disc, Adnl_Disc
      } = prevData.IcmDtl || {};

      const { PUR_INS_EXP = 0 } = prevData.TvIcmDtl || {};

      // Recalculate total cost
      const totalCost =
        (name === "MRP_Price" ? newValue : MRP_Price) +
        (name === "Ins_Pric" ? newValue : Ins_Pric) +
        (name === "EW_Pric" ? newValue : EW_Pric) +
        (name === "PPC_Chrgs" ? newValue : PPC_Chrgs) +
        (name === "RTO_Pric" ? newValue : RTO_Pric) +
        (name === "PUR_INS_EXP" ? newValue : PUR_INS_EXP) +
        (name === "MGA_Pric" ? newValue : MGA_Pric) +
        (name === "NonMGA_Oth" ? newValue : NonMGA_Oth) +
        (name === "Nexa_Card" ? newValue : Nexa_Card) +
        (name === "FasTag" ? newValue : FasTag) +
        (name === "TCS_PERC" ? newValue : TCS_PERC) +
        (name === "HPN_Chrgs" ? newValue : HPN_Chrgs) +
        (name === "Parking_Tax" ? newValue : Parking_Tax) +
        (name === "RC_Card" ? newValue : RC_Card) +
        (name === "Choice_No" ? newValue : Choice_No) +
        (name === "PAN_Card" ? newValue : PAN_Card) +
        (name === "MCP_Chrgs" ? newValue : MCP_Chrgs) +
        (name === "Meter_Patti" ? newValue : Meter_Patti);


      const totalDiscount =
        (name === "Cons_Disc" ? newValue : Cons_Disc) +
        (name === "Exch_Disc" ? newValue : Exch_Disc) +
        (name === "Corp_Disc" ? newValue : Corp_Disc) +
        (name === "Adnl_Disc" ? newValue : Adnl_Disc);

      const effectiveMRP = name === "MRP_Price" ? newValue : MRP_Price;

      console.log(effectiveMRP, 'effectiveMRP')
      console.log(totalDiscount, 'effectiveMRP')
      // Calculate On-Road Price and Net Invoice Amount
      const OnRoad_Price = totalCost - totalDiscount;
      const NetInvAmt = effectiveMRP - totalDiscount;
      return {
        ...prevData,
        Created_by: user?.name,
        User_Id: user?.id,
        Loc_Code: user?.branch,
        IcmDtl: {
          ...prevData.IcmDtl,
          [name]: newValue, // Update the changed value
          Seva_Oth: NetInvAmt,
        },
        IcmMst: {
          ...prevData.IcmMst,
          Veh_Cost: totalCost, // Update Cost of Vehicle
          Totl_Disc: totalDiscount,
          OnRoad_Price: OnRoad_Price,
        },
        BhatiaInv: {
          ...prevData.BhatiaInv,
          [name]: newValue,
        },
        ExchVeh: {
          ...prevData.ExchVeh,
          [name]: newValue,
          OldAmount_1: name === "Exch_Disc" ? newValue : prevData.ExchVeh?.OldAmount_1,
          OldAmount_2: name === "Exch_Disc" ? newValue : prevData.ExchVeh?.OldAmount_2,
          OldAmount_3: name === "Exch_Disc" ? newValue : prevData.ExchVeh?.OldAmount_3,
        },
        BHATIAEW: {
          ...prevData.BHATIAEW,
          [name]: newValue,
        },
      };
    });
  };


  const columns = [
    { Header: "Receipt No", accessor: "rcp_no" },
    {
      Header: "Receipt Date",
      accessor: "Acnt_Date",
      width: 10,
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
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
      accessor: "Chq_Date",
      width: 10,
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    {
      Header: "Clearing Date",
      accessor: "Bank_Date",
      width: 10,
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
  ];

  const toggleConsumerOffer = () => {
    setShowConsumerOffer((prev) => !prev);
    setShowExchangeOffer(false);
    setShowCorporateOffer(false);
  };

  // Function to toggle Exchange Offer
  const toggleExchangeOffer = () => {
    setShowExchangeOffer((prev) => !prev);
    setShowConsumerOffer(false);
    setShowCorporateOffer(false);
  };

  // Function to toggle Corporate Offer
  const toggleCorporateOffer = () => {
    setShowCorporateOffer((prev) => !prev);
    setShowConsumerOffer(false);
    setShowExchangeOffer(false);
  };

  const MGA = [
    { value: "0", label: "MGA" },
    { value: "1", label: "GNA" },
    { value: "2", label: "NONE" },
  ];

  const NexaAutovcard = [
    { value: "YES", label: "YES" },
    { value: "NO", label: "NO" },
  ];

  const AprTypes = [
    { value: "Director", label: "Director" },
    { value: "CEO", label: "CEO" },
    { value: "GM", label: "GM" },
    { value: "SM", label: "SM" },
    { value: "Other", label: "Other" },
  ];

  const data = async () => {
    console.log(formData, "akaaka");

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/GetReceipts`,
        {
          multi_loc: user?.branch,
          Cust_Id: formData?.IcmMst?.Cust_Id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log(result, "uhhu");

      if (result?.data?.Receipts) {
        const receipts = result.data.Receipts;

        // Calculate the total Post_Amt sum
        const totalPostAmt = receipts.reduce((sum, receipt) => sum + (receipt.Post_Amt || 0), 0);

        // Set the table data and update the formData state
        setTabledata(receipts);
        setFormData((prevData) => ({
          ...prevData,
          IcmMst: {
            ...prevData.IcmMst,
            Rect_Tot: totalPostAmt, // Set the sum in the input field
          },
        }));
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };


  useEffect(() => {
    data();
  }, []);
  const router = useRouter();

  const formatNumber = (value: any) => {
    return value !== undefined && value !== null && !isNaN(Number(value))
      ? Number(value).toFixed(2)
      : "";
  };



  return (
    <>
      {/* <div className="grid grid-cols-12 gap-x-2 max-h-72 overflow-y-auto shadow-md">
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
            name="EW_Policy_Date"
            value={formData.IcmDtl?.EW_Policy_Date}
            handleInputChange={handlIinput}
            disabled
            className="font-bold"
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"RTO Type:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iselect
            name="drpRTO"
            initialValue={formData.IcmDtl?.drpRTO}
            handleInputChange={handlIinput}
            option={DropDownData?.RTO_TYPE}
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
            name="RTO_Pric2"
            value={formData.IcmDtl?.RTO_Pric2}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"RTO Portal Pymt Recd:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="RTO_FIN_PYMT_REF"
            value={formData.IcmDtl?.RTO_FIN_PYMT_REF}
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
          <Iselect
            name="drpInsu"
            initialValue={formData.IcmDtl?.drpInsu}
            handleInputChange={handlIinput}
            option={DropDownData?.INSU_TYPE}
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
            name="Insu_Policy_Amt"
            value={formData.IcmDtl?.Insu_Policy_Amt}
            handleInputChange={handlIinput}
            disabled
            className="font-bold"
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"EW Type:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iselect
            name="drpEW"
            initialValue={formData.IcmDtl?.drpEW}
            handleInputChange={handlIinput}
            option={DropDownData?.EW_TYPE}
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
            name="EW_Policy_Amount"
            value={formData.IcmDtl?.EW_Policy_Amount}
            handleInputChange={handlIinput}
            disabled
            className="font-bold"
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"MGA/GNA:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iselect
            name="drpMGA"
            initialValue={formData.IcmDtl?.drpMGA}
            handleInputChange={handlIinput}
            option={MGA}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"CCP Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12  ">
          <Iinput
            type="text"
            name="PPC_Chrgs"
            value={formData.IcmDtl?.PPC_Chrgs}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"CCP Policy Amount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="CCP_Policy_Amt"
            value={formData.IcmDtl?.CCP_Policy_Amt}
            handleInputChange={handlIinput}
            disabled
            className="font-bold"
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Nexa/Auto Card:"} />
        </div>
        <div className="lg:col-span-1 md:col-span-6 col-span-12">
          <Iselect
            name="Nexa_Card"
            initialValue={formData.IcmDtl?.Nexa_Card}
            handleInputChange={handlIinput}
            option={NexaAutovcard}
          />
        </div>
        <div className="lg:col-span-1 md:col-span-6 col-span-12">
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
            name="MGA_Policy_Amt"
            value={formData.IcmDtl?.MGA_Policy_Amt}
            handleInputChange={handlIinput}
            disabled
            className="font-bold"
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
            name="Parking_Tax"
            value={formData.IcmDtl?.Parking_Tax}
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
            name="NonMGA_Chrgs"
            value={formData.IcmDtl?.NonMGA_Chrgs}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Transportation Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Iinput
            type="text"
            name="HPN_Chrgs"
            value={formData.IcmDtl?.HPN_Chrgs}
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

        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"DIMS Charges:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="MCP_Chrgs"
            value={formData.IcmDtl?.MCP_Chrgs}
            handleInputChange={handlIinput}
          />
        </div>

        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Meter/Patti:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Meter_Patti"
            value={formData.IcmDtl?.Meter_Patti}
            handleInputChange={handlIinput}
          />
        </div>

        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Cost Of Vehicle:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Veh_Cost"
            value={formData.IcmMst?.Veh_Cost}
            handleInputChange={handlIinput}
          />
        </div>

        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Total Discount:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Totl_Disc"
            value={formData.IcmMst?.Totl_Disc}
            handleInputChange={handlIinput}
          />
        </div>

        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Net Invoice Amt:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Seva_Oth"
            value={formData.IcmDtl?.Seva_Oth}
            handleInputChange={handlIinput}
          />
        </div>

        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"On Road Price:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="OnRoad_Price"
            value={formData.IcmMst?.OnRoad_Price}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"DMS Receipt:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Rect_Tot"
            value={formData.IcmMst?.Rect_Tot}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Non DMS Receipt:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Bank_Rcpt"
            value={formData.IcmMst?.Bank_Rcpt}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"True Value JV:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="TV_AMT"
            value={formData.IcmMst?.TV_AMT}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Do Amt:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="DO_AMT"
            value={formData.IcmMst?.DO_AMT}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"PO Amt:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="PO_Amt"
            value={formData.IcmMst?.PO_Amt}
            handleInputChange={handlIinput}
          />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <IXsTitle text={"Net Balance:"} />
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
          <Iinput
            type="text"
            name="Net_Bal"
            value={formData.IcmMst?.Net_Bal}
            handleInputChange={handlIinput}
          />
        </div>
      </div> */}


      <div className="max-h-[290px] overflow-y-auto">
        <div className="grid grid-cols-12 gap-x-2 ">
          <div className="col-span-12 md:col-span-12">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4  bg-front dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                Pricing Breakdown
              </div>
              {/* Base Pricing Section */}
              <div className="grid grid-cols-12 gap-x-2 py-2 px-3">
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="number"
                    title="Ex-Showroom"
                    name="MRP_Price"
                    value={formData.IcmDtl?.MRP_Price}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="number"
                    title="TCS Deduction(%)"
                    name="TCS_PERC"
                    value={formData.IcmDtl?.TCS_PERC}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-2 ">
          {/* RTO Section */}
          <div className="col-span-12 mt-2 mb-1">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4  bg-front dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                RTO Details
              </div>

              <div className="grid grid-cols-12 gap-x-2 py-2 px-3">
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  {/* <Eselect
                    title="RTO Type"
                    name="drpRTO"
                    initialValue={formData.IcmDtl?.drpRTO}
                    handleInputChange={handlIinput}
                    option={DropDownData?.RTO_TYPE}
                  /> */}
                  <SelectSearch
                    title="RTO Type"
                    name="drpRTO"
                    selectedValue={formData.IcmDtl?.drpRTO?.toString()}
                    handleInputChange={handlIinput}
                    options={DropDownData?.RTO_TYPE}
                    className="h-8 -mt-4"
                    style={{ backgroundColor: "#f5f5f5" }}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="RTO (Permanent)"
                    name="RTO_Pric"
                    value={formData.IcmDtl?.RTO_Pric}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="TR (Temporary RTO)"
                    name="RTO_Pric2"
                    value={formData.IcmDtl?.RTO_Pric2}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="RTO Portal Pymt Recd"
                    name="RTO_FIN_PYMT_REF"
                    value={formData.IcmDtl?.RTO_FIN_PYMT_REF}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="RC/Off Charges"
                    name="RC_Card"
                    value={formData.IcmDtl?.RC_Card}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Choice No. Charges"
                    name="Choice_No"
                    value={formData.IcmDtl?.Choice_No}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="grid grid-cols-12 gap-x-3 ">

          {/* Insurance Section */}
          <div className="col-span-12 md:col-span-6 mt-2 mb-1">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4  bg-front shadow-signUp dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                Insurance Details
              </div>

              <div className="grid grid-cols-12 gap-x-2 py-2 px-3">

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  {/* <Eselect
                    title="Insurance Type"
                    name="drpInsu"
                    initialValue={formData.IcmDtl?.drpInsu}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    option={DropDownData?.INSU_TYPE}
                  /> */}
                  <SelectSearch
                    title="Insurance Type"
                    name="drpInsu"
                    selectedValue={formData.IcmDtl?.drpInsu?.toString()}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    options={DropDownData?.INSU_TYPE}
                    className="h-8 -mt-4"
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Insurance Amount"
                    name="Ins_Pric"
                    value={formData.IcmDtl?.Ins_Pric}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-12 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Insurance Policy Amount"
                    name="Insu_Policy_Amt"
                    value={formData.IcmDtl?.Insu_Policy_Amt}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    disabled
                  />
                </div>
              </div>
            </div>
          </div>

          {/* EW Section */}
          <div className="col-span-12 md:col-span-6 mt-2 mb-1">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4  bg-front shadow-signUp dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                Extended Warranty
              </div>

              <div className="grid grid-cols-12 gap-x-2 py-2 px-3">

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  {/* <Eselect
                    title="EW Type"
                    name="drpEW"
                    initialValue={formData.IcmDtl?.drpEW}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    option={DropDownData?.EW_TYPE}
                  /> */}
                  <SelectSearch
                    title="EW Type"
                    name="drpEW"
                    selectedValue={formData.IcmDtl?.drpEW?.toString()}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    options={DropDownData?.EW_TYPE}
                    className="h-8 -mt-4"
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="EW Amount"
                    name="EW_Pric"
                    value={formData.IcmDtl?.EW_Pric}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    type="date"
                    title="EW Policy Date"
                    name="EW_Policy_Date"
                    value={formData.IcmDtl?.EW_Policy_Date}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    disabled
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="EW Policy Amount"
                    name="EW_Policy_Amount"
                    value={formData.IcmDtl?.EW_Policy_Amount}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    disabled
                  />
                </div>
              </div>
            </div>
          </div>

        </div>



        <div className="grid grid-cols-12 gap-x-2  ">

          {/* MGA Section */}
          <div className="col-span-12 mt-2 mb-1">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4  bg-front shadow-signUp dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                MGA/GNA Details
              </div>

              <div className="grid grid-cols-12 gap-x-2 py-2 px-3">

                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  {/* <Eselect
                    title="MGA/GNA"
                    name="drpMGA"
                    initialValue={formData.IcmDtl?.drpMGA}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    option={MGA}
                  /> */}
                  <SelectSearch
                    title="MGA/GNA"
                    name="drpMGA"
                    selectedValue={formData.IcmDtl?.drpMGA?.toString()}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    options={MGA}
                    className="h-7 -mt-3"
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="MGA Amount"
                    name="MGA_Pric"
                    value={formData.IcmDtl?.MGA_Pric}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="MGA Bill Amount"
                    name="MGA_Policy_Amt"
                    value={formData.IcmDtl?.MGA_Policy_Amt}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    disabled
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-2 ">

          {/* Additional Charges Section */}
          <div className="col-span-12 mt-2 mb-1">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4  bg-front shadow-signUp dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                Additional Charges
              </div>

              <div className="grid grid-cols-12 gap-x-2 py-2 px-3">

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="CCP Charges"
                    name="PPC_Chrgs"
                    value={formData.IcmDtl?.PPC_Chrgs}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="CCP Policy Amount"
                    name="CCP_Policy_Amt"
                    value={formData.IcmDtl?.CCP_Policy_Amt}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    disabled
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  {/* <Eselect
                    title="Nexa/Auto Card"
                    name="Nexa_Card"
                    initialValue={formData.IcmDtl?.Nexa_Card?.toString()}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    option={NexaAutovcard}
                  /> */}
                  <SelectSearch
                    title="Nexa/Auto Card"
                    name="Nexa_Card"
                    selectedValue={formData.IcmDtl?.Nexa_Card?.toString()}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                    options={NexaAutovcard}
                    className="h-8 -mt-4"
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Pan Card Charges"
                    name="PAN_Card"
                    value={formData.IcmDtl?.PAN_Card}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="UT & PD Fees"
                    name="Parking_Tax"
                    value={formData.IcmDtl?.Parking_Tax}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Fastag Charges"
                    name="FasTag"
                    value={formData.IcmDtl?.FasTag}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Fastag Number"
                    name="Fastag_Id"
                    value={formData.IcmDtl?.Fastag_Id}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Credit Card Charges"
                    name="Card_Charges"
                    value={formData.IcmDtl?.Card_Charges}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Non-MGA Others"
                    name="NonMGA_Oth"
                    value={formData.IcmDtl?.NonMGA_Oth}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Teflon Charges"
                    name="NonMGA_Chrgs"
                    value={formData.IcmDtl?.NonMGA_Chrgs}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Transportation Charges"
                    name="HPN_Chrgs"
                    value={formData.IcmDtl?.HPN_Chrgs}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="VAS Sale"
                    name="VAS_Sale"
                    value={formData.IcmDtl?.VAS_Sale}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="MGA Labour"
                    name="MGA_Labor"
                    value={formData.IcmDtl?.MGA_Labor}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Sunkool"
                    name="Sankool"
                    value={formData.IcmDtl?.Sankool}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Other Charges"
                    name="Seva_Oth"
                    value={formData.IcmDtl?.Seva_Oth}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="DIMS Charges"
                    name="MCP_Chrgs"
                    value={formData.IcmDtl?.MCP_Chrgs}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Meter/Patti"
                    name="Meter_Patti"
                    value={formData.IcmDtl?.Meter_Patti}
                    handleInputChange={handlIinput}
                    style={{ backgroundColor: "" }}

                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-2 ">

          {/* Additional Charges Section */}

          {/* Summary Section */}
          <div className="col-span-12 mt-2 mb-1">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4  bg-front shadow-signUp dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                Summary
              </div>

              <div className="grid grid-cols-12 gap-x-2 py-2 px-3">

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Cost Of Vehicle"
                    name="Veh_Cost"
                    value={formData.IcmMst?.Veh_Cost}
                    handleInputChange={handlIinput}
                    // style={{ backgroundColor: "#fffae6" }}
                    className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Total Discount"
                    name="Totl_Disc"
                    value={formData.IcmMst?.Totl_Disc}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Net Invoice Amt"
                    name="Seva_Oth"
                    value={formData.IcmDtl?.Seva_Oth}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="On Road Price"
                    name="OnRoad_Price"
                    value={formData.IcmMst?.OnRoad_Price}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="DMS Receipt"
                    name="Rect_Tot"
                    value={formData.IcmMst?.Rect_Tot}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Non DMS Receipt"
                    name="Bank_Rcpt"
                    value={formData.IcmMst?.Bank_Rcpt}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="True Value JV"
                    name="TV_AMT"
                    value={formData.IcmMst?.TV_AMT}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Do Amt"
                    name="DO_AMT"
                    value={formData.IcmMst?.DO_AMT}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="PO Amt"
                    name="PO_Amt"
                    value={formData.IcmMst?.PO_Amt}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    type="text"
                    title="Net Balance"
                    name="Net_Bal"
                    value={formatNumber(formData.IcmMst?.Net_Bal)}
                    handleInputChange={handlIinput}
                     className="bg-[#fffae6]"

                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-x-2 mt-2 mb-2 border-[2px] border-b600 pl-2 pr-2 shadow-current">
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Einput
            type="number"
            title="Consumer Offer"
            name="Cons_Disc"
            value={formData.IcmDtl?.Cons_Disc}
            handleInputChange={handlIinput}
            // style={{ backgroundColor: "#c6ffb3" }}
            className="bg-[#c6ffb3]"

          />
        </div>
        <div className="lg:col-span-1 md:col-span-6 col-span-12 flex mt-3">
          <EButton
            className="mt-3 ml-1 mr-1 hover:cursor-pointer "
            variant={"save"}
            onClick={toggleConsumerOffer}
          >
            {showConsumerOffer ? "-" : "+"}
          </EButton>
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
          <Einput
            type="number"
            title="Exch. Offer"
            name="Exch_Disc"
            value={formData.IcmDtl?.Exch_Disc}
            handleInputChange={handlIinput}
            className="bg-[#c6ffb3]"
          />
        </div>
        <div className="lg:col-span-1 md:col-span-6 col-span-12 flex mt-3">
          <EButton
            className="mt-3 ml-1 mr-1 hover:cursor-pointer"
            variant={"save"}
            onClick={toggleExchangeOffer}
          >
            {showExchangeOffer ? "-" : "+"}
          </EButton>
        </div>
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Einput
            type="number"
            title="Corporate Offer"
            name="Corp_Disc"
            value={formData.IcmDtl?.Corp_Disc}
            handleInputChange={handlIinput}
            className="bg-[#c6ffb3]"
          />
        </div>
        <div className="lg:col-span-1 md:col-span-6 col-span-12 flex mt-3">
          <EButton
            className="mt-3 ml-1 mr-1 hover:cursor-pointer"
            variant={"save"}
            onClick={toggleCorporateOffer}
          >
            {showCorporateOffer ? "-" : "+"}
          </EButton>
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12 mb-2">
          <Einput
            type="text"
            title="Post Sale Disc."
            name="Adnl_Disc"
            value={formData.IcmDtl?.Adnl_Disc}
            handleInputChange={handlIinput}
            className="bg-[#c6ffb3]"

          />
        </div>
      </div>

      {
        showConsumerOffer && (
          <div className="grid grid-cols-12 text-lg gap-1 p-3 -mt-2">
            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <Iinput
                type="number"
                title="Consumer Offer"
                name="Cons_Disc1"
                value={formData.IcmDtl?.Cons_Disc1}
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
                name="Buffer_Disc"
                value={formData.IcmDtl?.Buffer_Disc}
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
                name="Emp_Disc"
                value={formData.IcmDtl?.Emp_Disc}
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
                title="Addition Discount(MSIL)"
                name="Adnl_Disc_MSIL"
                value={formData.IcmDtl?.Adnl_Disc_MSIL}
                handleInputChange={handlIinput}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
              <Iinput
                type="number"
                title="Addition Discount(DLR)"
                name="Adnl_Disc"
                value={formData.IcmDtl?.Adnl_Disc}
                handleInputChange={handlIinput}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
              <Iinput
                type="text"
                title="MGA Kit"
                name="TV_SALE_INV"
                value={formData.IcmDtl?.TV_SALE_INV}
                handleInputChange={handlIinput}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12 mb-2">
              <Iselect
                name="Nexa_Card"
                title={"Addition Discount Approved By"}
                initialValue={formData.IcmDtl?.Nexa_Card}
                handleInputChange={handlIinput}
                option={AprTypes}
              />
            </div>
            <div className="lg:col-span-12 md:col-span-12 col-span-12 mb-2">
              <Iinput
                type="text"
                title="Addition Discount Remark"
                name="AdnlDisc_Remark"
                value={formData.IcmDtl?.AdnlDisc_Remark}
                handleInputChange={handlIinput}
              />
            </div>
          </div>
        )
      }

      {
        showExchangeOffer && (
          <div className="grid grid-cols-12 gap-x-2 p-3">
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Iinput
                type="number"
                title="Exchange"
                name="EXCHANGE"
                value={formData.IcmDtl?.EXCHANGE}
                handleInputChange={handlIinput}
              />
            </div>

            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <Iinput
                type="number"
                title="Scrap"
                name="SCRAP"
                value={formData.IcmDtl?.SCRAP}
                handleInputChange={handlIinput}
              />
            </div>
          </div>
        )
      }

      {
        showCorporateOffer && (
          <div className="grid grid-cols-12 text-lg gap-1 p-4">
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Iinput
                type="text"
                title="ISLK"
                name="ISLK"
                value={formData.IcmDtl?.ISLK}
                handleInputChange={handlIinput}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12 mb-2">
              <Iinput
                type="text"
                title="RMK"
                name="RMK"
                value={formData.IcmDtl?.RMK}
                handleInputChange={handlIinput}
              />
            </div>
          </div>
        )
      }

      {/* Show Table if none of the offers are expanded */}
      {
        !showConsumerOffer && !showExchangeOffer && !showCorporateOffer && (
          <div className="col-span-12">
            <Simpaletable columns={columns} height={"200px"} data={tabledata} />
          </div>
        )
      }

      {/* <Dialog open={isModalVisible} onOpenChange={setIsModalVisible}>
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
      </Dialog> */}
    </>
  );
};

export default CostOffer;
