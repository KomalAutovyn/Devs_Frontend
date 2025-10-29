"use client";
import Einput from "@/components/atoms/Einput";
import React, { MouseEventHandler, useEffect, useRef, useState } from "react";
import HashloaderComponent from "@/components/Templates/hashloader";
import OtherDetails from "../otherDetails";
import axios from "axios";
import Summary from "../summary";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import { EButton } from "@/components/atoms/Ebutton";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { useTheme } from "next-themes";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import GeneralInfo from "../generalInfo";
import CostOffer from "../costOffer";
import SmallTitle from "@/components/atoms/smallTitle";
import Exchange from "../Exchange";
import FinancePayout from "../FinancePayout";
import FinancialPosting from "../financialPosting";
import EW from "../eW";
import DocUpload from "../docUpload";
import Invoice from "../invoice";
import { useSearchParams } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
const delivered = [
  {
    value: "0",
    label: "No",
  },
  {
    value: "1",
    label: "Yes",
  },
];

const Tvtabs = () => {
  const { theme, setTheme } = useTheme();

  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-${type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }
  const user = useCurrentUser();
  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }
  const { toast } = useToast();
  const { formData, setFormData } = useFormData();
  const [activeTab, setActiveTab] = useState<number>(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
  const [DropDownData, setDropDownData] = useState({});
  const searchParams = useSearchParams();
  const search = searchParams.get("UTD");
  const CUSTID = searchParams.get("CUSTID");
  const [isLoading, setIsLoading] = useState(false);
  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };
  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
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
        ...prevData.BhatiaInv,
        [name]: value,
      },
      ExchVeh: {
        ...prevData.ExchVeh,
        [name]: value,
      },
      BHATIAEW: {
        ...prevData.BHATIAEW,
        [name]: value,
      },
    }));
  };

  const dropdowndata = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/icm/FindMasters`,
      {
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
        },
      }
    );
    setDropDownData(result.data.data);
  };
  useEffect(() => {
    dropdowndata();
  }, []);

  const HandleSave = async () => {
    console.log(formData, "aalala");
    // setIsLoading(true);

    if (!formData.IcmMst.Ledg_Name) {
      toast({
        title: `Customer Name Cannot be Blank`,
        variant: "destructive",
      });
      return;
    }
    //formData.IcmMst?.Fin_Code
    if (!formData.IcmMst?.Fin_Code) {
      toast({
        title: `Financiar Name Cannot be Blank`,
        variant: "destructive",
      });
      return;
    }
    if (!formData.IcmMst?.ERP_DSE) {
      toast({
        title: `ERP Executive Name Cannot be Blank`,
        variant: "destructive",
      });
      return;
    }
    if (!formData.IcmMst?.ERP_TL) {
      toast({
        title: `ERP TL Name Cannot be Blank`,
        variant: "destructive",
      });
      return;
    }

    const consumerOffer = Number(formData.IcmDtl?.Cons_Disc || 0);
    const sumOfOffers = [
      formData.IcmDtl?.Cons_Disc1,
      formData.IcmDtl?.RIPS1_Disc,
      formData.IcmDtl?.RIPS2_Disc,
      formData.IcmDtl?.RIPS3_Disc,
      formData.IcmDtl?.MDS_Offer,
      formData.IcmDtl?.Buffer_Disc,
      formData.IcmDtl?.MSSF,
      formData.IcmDtl?.Emp_Disc,
      formData.IcmDtl?.Emp_Disc_DLR,
      formData.IcmDtl?.Emp_Disc_MSIL,
      formData.IcmDtl?.Adnl_Disc_MSIL,
      formData.IcmDtl?.Adnl_Disc,
    ].reduce((sum, value) => sum + Number(value || 0), 0);

    // Check if sum matches consumer offer
    if (sumOfOffers !== consumerOffer) {
      Swal.fire({
        icon: "info",
        title: "Validation Error",
        text: "Cumsumer Offer Break-Up must be equal to the Consumer Offer.",
      });
      return; // Stop the function execution
    }

    const ExchangeOffer = Number(formData.IcmDtl?.Exch_Disc || 0);

    const sumOfExchOffers = [
      formData.IcmDtl?.EXCHANGE,
      formData.IcmDtl?.SCRAP,
    ].reduce((sum, value) => sum + Number(value || 0), 0);

    // Check if sum matches consumer offer
    if (sumOfExchOffers !== ExchangeOffer) {
      Swal.fire({
        icon: "info",
        title: "Validation Error",
        text: "Exchange Offer Break-Up must be equal to the Exchange Offer.",
      });
      return; // Stop the function execution
    }

    const CoorporateOffer = Number(formData.IcmDtl?.Corp_Disc || 0);

    const sumOfCoorporateOffers = [
      formData.IcmDtl?.ISLK,
      formData.IcmDtl?.RMK,
    ].reduce((sum, value) => sum + Number(value || 0), 0);

    // Check if sum matches consumer offer
    if (CoorporateOffer !== sumOfCoorporateOffers) {
      Swal.fire({
        icon: "info",
        title: "Validation Error",
        text: "Corporate Offer Break-Up must be equal to the Corporate Offer.",
      });
      return; // Stop the function execution
    }

    try {
      const formData2 = new FormData();
      formData2.append("formData", JSON.stringify(formData));
      console.log(
        "Final formData before sending:",
        JSON.stringify(formData, null, 2)
      );
      if (formData?.ImgSourseArray) {
        formData.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append(
              [
                "PanCard",
                "AadharCard",
                "CorpDoc1",
                "CorpDoc2",
                "FinDelOrder",
                "SaleCoverLetter",
                "ExchDoc1",
                "ExchDoc2",
              ][index],
              file
            );
          }
        });
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/IcmSave`,
        formData2,

        {
          headers: {
            compcode: user?.Comp_Code,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "ICM Created",
        text: "",
      });

      setIsLoading(false);
    } catch (error) {
      console.error("An error occurred:", error);
      Swal.fire({
        icon: "Error",
        title: `${error.response.data.Message}`,
        text: "",
      });
    }
  };

  const HandleUpdate = async () => {
    console.log(formData.BhatiaInv, "aalala");
    // setIsLoading(true);
    const consumerOffer = Number(formData.IcmDtl?.Cons_Disc || 0);

    const sumOfOffers = [
      formData.IcmDtl?.Cons_Disc1,
      formData.IcmDtl?.RIPS1_Disc,
      formData.IcmDtl?.RIPS2_Disc,
      formData.IcmDtl?.RIPS3_Disc,
      formData.IcmDtl?.MDS_Offer,
      formData.IcmDtl?.Buffer_Disc,
      formData.IcmDtl?.MSSF,
      formData.IcmDtl?.Emp_Disc,
      formData.IcmDtl?.Emp_Disc_DLR,
      formData.IcmDtl?.Emp_Disc_MSIL,
      formData.IcmDtl?.Adnl_Disc_MSIL,
      formData.IcmDtl?.Adnl_Disc,
    ].reduce((sum, value) => sum + Number(value || 0), 0);

    // Check if sum matches consumer offer
    if (sumOfOffers !== consumerOffer) {
      Swal.fire({
        icon: "info",
        title: "Validation Error",
        text: "Cumsumer Offer Break-Up must be equal to the Consumer Offer.",
      });
      return; // Stop the function execution
    }

    const ExchangeOffer = Number(formData.IcmDtl?.Exch_Disc || 0);

    const sumOfExchOffers = [
      formData.IcmDtl?.EXCHANGE,
      formData.IcmDtl?.SCRAP,
    ].reduce((sum, value) => sum + Number(value || 0), 0);

    // Check if sum matches consumer offer
    if (sumOfExchOffers !== ExchangeOffer) {
      Swal.fire({
        icon: "info",
        title: "Validation Error",
        text: "Exchange Offer Break-Up must be equal to the Exchange Offer.",
      });
      return; // Stop the function execution
    }

    const CoorporateOffer = Number(formData.IcmDtl?.Corp_Disc || 0);

    const sumOfCoorporateOffers = [
      formData.IcmDtl?.ISLK,
      formData.IcmDtl?.RMK,
    ].reduce((sum, value) => sum + Number(value || 0), 0);

    // Check if sum matches consumer offer
    if (CoorporateOffer !== sumOfCoorporateOffers) {
      Swal.fire({
        icon: "info",
        title: "Validation Error",
        text: "Corporate Offer Break-Up must be equal to the Corporate Offer.",
      });
      return; // Stop the function execution
    }

    try {
      const formData2 = new FormData();
      formData2.append("formData", JSON.stringify(formData));
      console.log(
        "Final formData before sending:",
        JSON.stringify(formData, null, 2)
      );
      formData2.append("UTD", search || "");
      formData2.append("Created_by", user?.name || "");
      formData2.append("Loc_Code", user?.branch || "");
      if (formData?.ImgSourseArray) {
        formData.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append(
              [
                "PanCard",
                "AadharCard",
                "CorpDoc1",
                "CorpDoc2",
                "FinDelOrder",
                "SaleCoverLetter",
                "ExchDoc1",
                "ExchDoc2",
              ][index],
              file
            );
          }
        });
      }
      console.log("Final formData before sending:", formData2);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/IcmUpdate`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "ICM Updated Successfully",
        text: "",
      });

      setIsLoading(false);
    } catch (error) {
      console.error("An error occurred:", error);
      Swal.fire({
        icon: "error",
        title: `${error.response.data.Message}`,
        text: "",
      });
    }
  };

  const handleNewCarSaleData = async () => {
    try {
      setIsLoading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/FindNewCarSaleData`,
        {
          multi_loc: user?.branch,
          Customer_Id: CUSTID,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      if (!response?.data?.BscData?.length) {
        Swal.fire({
          icon: "info",
          title: "Error",
          text: "No Data Found",
        });
        setIsLoading(false);
        return;
      }

      const Data = response?.data?.BscData[0];
      const allData = response?.data;

      console.log(response?.data, "response?.data");
      setFormData((prevData) => ({
        ...prevData,

        IcmMst: {
          ...prevData.IcmMst,
          Cust_Id: Data?.Customer_id,
          DMS_Inv: Data?.Inv_No,
          INV_Date: Data?.Inv_dt,
          Book_Date: Data?.ORDER_DATE,
          Ledg_Name: Data?.Customer_Name,
          Pin_Code: Data?.Pincode,
          Ph1: Data?.Mobile2,
          Email_Id: Data?.E_mail_Id,
          GST_No: Data?.CUST_GST_NUMBER,
          Pan_No: Data?.PAN_No,
          VIN: Data?.Vin,
          Modl_Code: allData?.ChassData?.Veh_Code || null,
          Veh_Desc: allData?.ChassData?.Modl_Desc || null,
          Veh_Clr: allData?.VehColor?.MISC_NAME || null,
          Modl_Grp: allData?.VehGroup?.VehGroup || null,
          Chas_No: Data?.Chassis,
          PURCHASE_COST: Data?.MRP_Price,
          Engn_No: Data?.Engine,
          DMS_TL: Data?.Team_Lead,
          DMS_DSE: Data?.DSE,
          DMS_FINANCIER: Data?.Hypo,
          Dist_Code: Data?.Place_of_Supply,
          Village: Data?.City,
          Tehsil_Desc: Data?.Teh_Code,
          drpTitle: "Mr.",
          drpTitl: "So",
          drpCustType: "0",
          Ledg_Add2: `${Data?.ADD1 || ""} ${Data?.ADD2 || ""} ${
            Data?.ADD3 || ""
          }`.trim(),
          Del_CustId: Data?.Customer_id,
        },

        IcmDtl: {
          ...prevData.IcmDtl,
          MRP_Price: Data?.MRP_Price,
          Cons_Disc: Data?.Discount ?? 0,
          Exch_Disc: Data?.Exchange_Loyalty_Bonus_Discount ?? 0,
          Corp_Disc: Data?.Discount_for_Corp_Institutional_Customer ?? 0,
          Insu_Policy_Amt: allData?.InsuPolicyAmt,
          EW_Policy_Amount: allData?.EWPolicyAmt,
          MGA_Policy_Amt: allData?.MGAPolicyAmt,
          CCP_Policy_Amt: allData?.CCPPolicyAmt,
          EW_Policy_Date: allData?.EWPolicyDate,
        },

        ExchVeh: {
          ...prevData.ExchVeh,
          Party_Name_1: Data?.Customer_Name,
          TVCust_Id_1: Data?.Customer_id,
          TV_PAN_1: Data?.PAN_No,
        },

        // BhatiaInv: {
        //   ...prevData.BhatiaInv,
        //   Cust_Id: Data?.Customer_id,
        //   VIN_INV: Data?.Vin,
        //   Modl_Desc: allData?.ChassData?.Modl_Desc || null,
        //   Color: allData?.VehColor?.MISC_NAME || null,
        //   MODEL_INV: allData?.ChassData?.Veh_Code || null,
        //   SALE_INV_PREFIX: allData?.LedgerNames?.SALE_INV_PREFIX || null,
        //   Invoice_No: allData?.InvNo?.Next_Invoice_No || null,
        //   Cust_Catg: "0",
        // },
      }));

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      if (error?.response?.status === 404) {
        Swal.fire({
          icon: "info",
          title: "Error",
          text: `${error.response.data.Message}`,
        });
      } else {
        Swal.fire({
          icon: "info",
          title: "Error",
          text: "An unexpected error occurred",
        });
      }
    }
  };

  const Refresh = () => {
    setFormData({
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        drpTitle: null,
        Ledg_Name: null,
        drpTitl: null,
        Ledg_Add1: null,
        Ledg_Add2: null,
        Village: null,
        Dist_Code: null,
        Teh_Code: null,
        Stat_Code: null,
        Ph1: null,
        drpCustType: null,
        Email_Id: null,
        Cust_Id: null,
        MSSF_Id: null,
        Aadhar_No: null,
        Pan_No: null,
        GST_No: null,
        DMS_FINANCIER: null,
        Fin_Code: null,
        Br_Code: null,
        DO_AMT: null,
        PF_Charges: null,
        Fin_Dono: null,
        PO_No: null,
        PO_Amt: null,
        PO_Date: null,
        Modl_Grp: null,
        Modl_Code: null,
        Veh_Desc: null,
        Veh_Clr: null,
        Key_No: null,
        VIN: null,
        Chas_No: null,
        Engn_No: null,
        DMS_DSE: null,
        ERP_DSE: null,
        DMS_TL: null,
        ERP_TL: null,
        DMS_Inv: null,
        File_No: null,
        INV_Date: null,
        Book_Date: null,
        ICM_Verified: null,
        Verify_Date: null,
        Veh_Del: null,
        Delv_Date: null,
      },
      IcmDtl: {
        MRP_Price: null,
        TCS_PERC: null,
        EW_Date: null,
        drp_RTO: null,
        RTO_Pric: null,
        RC_Card: null,
        Choice_No: null,
        drpInsu: null,
        Ins_Pric: null,
        drpEW: null,
        EW_Pric: null,
        drpMGA: null,
        Nexa_Card: null,
        MGA_Pric: null,
        PAN_Card: null,
        FasTag: null,
        Fastag_Id: null,
        Card_Charges: null,
        NonMGA_Oth: null,
        VAS_Sale: null,
        MGA_Labor: null,
        Sankool: null,
        Seva_Oth: null,
        Cons_Disc: null,
        Exch_Disc: null,
        Corp_Disc: null,
        MI1_Date: null,
        MI2_Date: null,
        RIPS1_Disc: null,
        RIPS2_Disc: null,
        RIPS3_Disc: null,
        MDS_Offer: null,
        MSSF: null,
        Emp_Disc_MSIL: null,
        Emp_Disc_DLR: null,
        Adnl_Disc: null,
        ISLK: null,
        RMK: null,
      },
      // BhatiaInv: {
      //   GODW_SEQ: null,
      //   MODEL_INV: null,
      //   SALE_INV_PREFIX: null,
      //   Invoice_No: null,
      //   Modl_Desc: null,
      //   GST_PERCT: null,
      //   CESS_PERCT: null,
      //   HSN_No: null,
      //   VIN_INV: null,
      //   Ledger_Name: null,
      //   Engn_No: null,
      //   Financier: null,
      //   Color: null,
      //   Cust_Catg: null,
      //   DHI_No: null,
      //   DHI_Date: null,
      //   Taxi_Veh: null,
      //   Place_of_Supply: null,
      //   SR_NUM: null,
      //   TC_NUMBER: null,
      //   Param_Address: null,
      //   Temp_Address: null,
      //   Basic_Price: null,
      //   Cons_Disc: null,
      //   MSSF_Disc: null,
      //   Corp_Disc: null,
      //   Spl_Scheme_Disc: null,
      //   Exch_Disc: null,
      //   Tot_Disc_Inv: null,
      //   Assessable_Value: null,
      //   CGST_Amt: null,
      //   SGST_Amt: null,
      //   IGST_Amt: null,
      //   Cess_Amt: null,
      //   TCS_AMT: null,
      //   Totl_Amt: null,
      //   Veh_Class: null,
      //   Fuel_Type: null,
      //   Maker_Name: null,
      //   Cyl_Cnt: null,
      //   HP_CC: null,
      //   Seat_Cap: null,
      //   Mfg_Year: null,
      //   Unld_Wt: null,
      //   Frnt_Axle: null,
      //   Modl_GVW: null,
      //   Euro_Type: null,
      //   Body_Type: null,
      //   PI_Date: null,
      //   Pre_Inv_Dtl: null,
      //   Taxi_Vehicle: null,
      //   Print_Inov_Copy: null,
      // },
      ExchVeh: {
        OldRegno_1: null,
        OldChasNo_1: null,
        oldEngno_1: null,
        Relation_1: null,
        Exch_Type_1: null,
        Party_Name_1: null,
        TVCust_Id_1: null,
        TV_PAN_1: null,
        OldModel_1: null,
        OldMfgYr_1: null,
        OldKm_1: null,
        OldAmount_1: null,
        TV_PurcAmt_1: null,
        Loan_Paid_1: null,
        Thirdparty_InsuAmt_1: null,
        TV_NetAmt_1: null,
        TV_JV_No: null,
        TV_Pymt_Date: null,
        TV_Pymt_Recd: null,
        Refurb_Est_1: null,
        Refurb_Act_1: null,
        Notes_1: null,
        OldRegno_2: null,
        OldChasNo_2: null,
        oldEngno_2: null,
        Relation_2: null,
        Exch_Type_2: null,
        Party_Name_2: null,
        TVCust_Id_2: null,
        TV_PAN_2: null,
        OldModel_2: null,
        OldMfgYr_2: null,
        OldKm_2: null,
        OldAmount_2: null,
        TV_PurcAmt_2: null,
        Loan_Paid_2: null,
        Thirdparty_InsuAmt_2: null,
        TV_NetAmt_2: null,
        TV_JV_No2: null,
        TV_Pymt_Date2: null,
        TV_Pymt_Recd2: null,
        Refurb_Est_2: null,
        Refurb_Act_2: null,
        Notes_2: null,
        OldRegno_3: null,
        OldChasNo_3: null,
        oldEngno_3: null,
        Relation_3: null,
        Exch_Type_3: null,
        Party_Name_3: null,
        TVCust_Id_3: null,
        TV_PAN_3: null,
        OldModel_3: null,
        OldMfgYr_3: null,
        OldKm_3: null,
        OldAmount_3: null,
        TV_PurcAmt_3: null,
        Loan_Paid_3: null,
        Thirdparty_InsuAmt_3: null,
        TV_NetAmt_3: null,
        TV_JV_No3: null,
        TV_Pymt_Date3: null,
        TV_Pymt_Recd3: null,
        Refurb_Est_3: null,
        Refurb_Act_3: null,
        Notes_3: null,
      },
      ImgSourseArray: [],
    });
  };

  useEffect(() => {
    const customerId = CUSTID;
    if (customerId) {
      handleNewCarSaleData();
    }
  }, [CUSTID]);

  const SetIcmData = async () => {
    console.log("aaaaaaaaaaaaaa");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icm/SetIcmData`,
        {
          UTD: search,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log(result.data, "API Response");

      if (result.data.success) {
        const arr = [
          "PanCard",               // index 0
          "AadharCard",            // index 1
          "CorpDoc1",              // index 2
          "CorpDoc2",              // index 3
          "FinDelOrder",           // index 4
          "SaleCoverLetter",       // index 5
          "ExchDoc1",              // index 6
          "ExchDoc2",              // index 7
        ];
  
        // Initialize ImgSourseArray with null values
        const updatedImages = new Array(arr.length).fill(null);
  
        // Custom mapping for specific SRNOs to specific indexes
        const customMapping = {
          2: 0,   // PAN Card -> index 0
          3: 1,   // Aadhar Card -> index 1
          9: 2,   // Corporate Document - 1 -> index 2
          14: 3,   // Corporate Document - 2 -> index 3
          10: 4,  // Finance Delivery Order -> index 4
          11: 5,  // Sale Covering Letter -> index 5
          12: 6,  // Exchange Document - 1 -> index 6
          14: 7,  // Exchange Document - 2 -> index 7
        };
  
        // If DocData exists in the response, iterate over each document
        if (result.data.DocData) {
          result.data.DocData.forEach((doc) => {
            const srno = doc.SRNO;
            console.log(customMapping[srno], 'customMapping[srno]');
  
            // Only map if the SRNO exists in customMapping
            if (customMapping[srno] !== undefined) {
              const mappedIndex = customMapping[srno];
              console.log(mappedIndex, 'mappedIndex');
  
              // Check that mappedIndex is within bounds of the array
              if (mappedIndex >= 0 && mappedIndex < arr.length) {
                console.log(`Setting image at index ${mappedIndex} with path ${doc.path}`);
                updatedImages[mappedIndex] = { imagePath: doc.path };
              }
            }
          });
        }
  
        // Log the updated images to check before setting the state
        console.log(updatedImages, 'Updated Images Array');
  

        setFormData((prevData) => ({
          ...prevData,

          IcmMst: {
            ...prevData.IcmMst,
            ...result.data.IcmMst,
            Dist_Code:
              result.data.IcmMst?.Dist_CodeName ?? prevData.IcmMst?.Dist_Code,
            drpCustType:
              result.data.IcmMst?.drpCustTypeName ??
              prevData.IcmMst?.drpCustType,
            Pymt_Mode:
              result.data.IcmMst?.Pymt_ModeName ?? prevData.IcmMst?.Pymt_Mode,
            DO_Pymt_Recd:
              result.data.IcmMst?.DO_Pymt_RecdName ??
              prevData.IcmMst?.DO_Pymt_Recd,
            Modl_Code:
              result.data.IcmMst?.Veh_Code ?? prevData.IcmMst?.Modl_Code,
            Veh_Desc:
              result.data.IcmMst?.Modl_Desc ?? prevData.IcmMst?.Veh_Desc,
            Modl_Grp: result.data.IcmMst?.VehGroup ?? prevData.IcmMst?.Modl_Grp,
            Veh_Clr:
              result.data.IcmMst?.Veh_ClrName ?? prevData.IcmMst?.Veh_Clr,
            DMS_DSE:
              result.data.IcmMst?.DMS_DSEName ?? prevData.IcmMst?.DMS_DSE,
            DMS_TL: result.data.IcmMst?.DMS_TLName ?? prevData.IcmMst?.DMS_TL,
          },

          IcmDtl: {
            ...prevData.IcmDtl,
            ...result.data.IcmDtl,
            EW_Policy_Date:
              result.data.IcmDtl?.EWPolicyDate ??
              prevData.IcmDtl?.EW_Policy_Date,
            drpRTO: result.data.IcmDtl?.drpRTOName ?? prevData.IcmDtl?.drpRTO,
            drpInsu:
              result.data.IcmDtl?.drpInsuName ?? prevData.IcmDtl?.drpInsu,
            EW_Policy_Amount:
              result.data.IcmDtl?.EWPolicyAmt ??
              prevData.IcmDtl?.EW_Policy_Amount,
            CCP_Policy_Amt:
              result.data.IcmDtl?.CCPPolicyAmt ??
              prevData.IcmDtl?.CCP_Policy_Amt,
            MGA_Policy_Amt:
              result.data.IcmDtl?.MGAPolicyAmt ??
              prevData.IcmDtl?.MGA_Policy_Amt,
            drpEW: result.data.IcmDtl?.drpEWName ?? prevData.IcmDtl?.drpEW,
            drpMGA: result.data.IcmDtl?.drpMGAName ?? prevData.IcmDtl?.drpMGA,
          },

          BhatiaInv: {
            ...prevData.BhatiaInv,
            ...result.data.BhatiaInvoice,
          },

          ExchVeh: {
            ...prevData.ExchVeh,
            ...result.data.ExchVeh,
            Exch_Type_1:
              result.data.ExchVeh?.ExChVehName1 ??
              prevData.ExchVeh?.Exch_Type_1,
            Exch_Type_2:
              result.data.ExchVeh?.ExChVehName2 ??
              prevData.ExchVeh?.Exch_Type_2,
            Exch_Type_3:
              result.data.ExchVeh?.ExChVehName3 ??
              prevData.ExchVeh?.Exch_Type_3,
            TV_Evaluator_1:
              result.data.ExchVeh?.TVEvaluatorName1 ??
              prevData.ExchVeh?.TV_Evaluator_1,
            TV_Evaluator_2:
              result.data.ExchVeh?.TVEvaluatorName2 ??
              prevData.ExchVeh?.TV_Evaluator_2,
            TV_Evaluator_3:
              result.data.ExchVeh?.TVEvaluatorName3 ??
              prevData.ExchVeh?.TV_Evaluator_3,
          },

          Spot_Inc: {
            ...prevData.Spot_Inc,
            ...result.data.SpotInc,
          },

          BHATIAEW: {
            ...prevData.BHATIAEW,
            ...result.data.BHATIAEW,
            EW_Branch:
              result.data.BHATIAEW?.EW_BranchName ??
              prevData.BHATIAEW?.EW_Branch,
          },

          ImgSourseArray: updatedImages,
        }));
      } else {
        console.log("No Data Found");
      }
    } catch (error) {
      console.error("Error fetching ICM data:", error);
    }
  };

  useEffect(() => {
    if (search) {
      SetIcmData();
    }
  }, [search]);

  const [bgColor, setBgColor] = useState("#fff6cc");

  useEffect(() => {
    const updateBgColor = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setBgColor(isDark ? "#26325d" : "#fff6cc");
    };

    // Initial check
    updateBgColor();

    // Watch for changes in class attribute
    const observer = new MutationObserver(updateBgColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Cleanup
    return () => observer.disconnect();
  }, []);

  return (
    <div className=" ">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="pb-2">
          <div className="rounded-t bg-white dark:bg-dark ">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                ICM Cost-Sheet
              </div>
              <div className="mt-1">
                <EButton
                  className="mr-1 mb-1"
                  variant={"save"}
                  onClick={HandleSave}
                  disabled={Boolean(search || CUSTID)}
                >
                  Save
                </EButton>
                <EButton
                  className="mr-1 mb-1"
                  variant={"update"}
                  disabled={!search && !CUSTID}
                  onClick={HandleUpdate}
                >
                  Update
                </EButton>
                {/* <EButton className="mr-1 mb-1" variant={"update"}>
                  Print
                </EButton> */}
                <EButton
                  className="mr-1 mb-1"
                  variant={"update"}
                  onClick={Refresh}
                >
                  Refresh
                </EButton>
                <EButton
                  className="mr-1 mb-1"
                  variant={"print"}
                  onClick={() => window.history.back()}
                >
                  Back
                </EButton>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 ">
            <div className="lg:col-span-8 col-span-12 dark:bg-body-color dark:bg-opacity-10 shadow-signUp h-[715px]">
              <div className="relative border border-dark dark:border-white rounded mt-3 py-0.5 px-2 mx-2">
                {/* Floating label for the section */}
                <div className="absolute -mt-3 left-4 bg-[#E2E8F0] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Invoice Details
                </div>

                <div className="grid grid-cols-12 gap-x-2 p-1 pt-1">
                  <div className="lg:col-span-3 md:col-span-5 col-span-12">
                    <Einput
                      type="text"
                      title="Customer ID"
                      name="Cust_Id"
                      value={formData.IcmMst?.Cust_Id}
                      handleInputChange={handleinput}
                      onKeyDown={(e) => {
                        if (e.key === "Tab") {
                          handleNewCarSaleData();
                        }
                      }}
                      // style={{ backgroundColor: "#d8e896", opacity: 0.7 }}
                      className="bg-[#d8e896] opacity-70"
                    />
                  </div>
                  <div className="lg:col-span-3 md:col-span-4 col-span-12">
                    <Einput
                      type="text"
                      title="Invoice No"
                      name="DMS_Inv"
                      value={formData.IcmMst?.DMS_Inv}
                      handleInputChange={handleinput}
                      // style={{ backgroundColor: "#d8e896", opacity: 0.7 }}
                      className="bg-[#d8e896] opacity-70"
                    />
                  </div>
                  <div className="lg:col-span-2 md:col-span-4 col-span-12">
                    <Einput
                      type="text"
                      title="File No"
                      name="File_No"
                      value={formData.IcmMst?.File_No}
                      handleInputChange={handleinput}
                    />
                  </div>
                  <div className="lg:col-span-2 md:col-span-4 col-span-12">
                    <Einput
                      type="date"
                      title="Date"
                      name="INV_Date"
                      value={formData.IcmMst?.INV_Date}
                      handleInputChange={handleinput}
                      // style={{ backgroundColor: "#d8e896", opacity: 0.7 }}
                      className="bg-[#d8e896] opacity-70"
                    />
                  </div>
                  <div className="lg:col-span-2 md:col-span-4 col-span-12">
                    <Einput
                      type="date"
                      title="Booking Date"
                      name="Book_Date"
                      value={formData.IcmMst?.Book_Date}
                      handleInputChange={handleinput}
                      // style={{ backgroundColor: "#d8e896", opacity: 0.7 }}
                      className="bg-[#d8e896] opacity-70"
                    />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-x-2  p-2">
                <div className="col-span-12 mb-2 bg-white dark:bg-input rounded-md">
                  <Box
                    sx={{
                      maxWidth: { xs: 320, sm: 480, lg: 1140 },
                    }}
                  >
                    <Tabs
                      value={activeTab}
                      onChange={handleChange}
                      variant="scrollable"
                      scrollButtons="auto"
                      sx={{
                        minHeight: 36,
                      }}
                    >
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 0
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark"
                          >
                            General Info.
                          </span>
                        }
                        sx={{
                          minHeight: 36,
                          padding: "6px 12px",
                        }}
                      />
                      <Tab
                        // label="Cost & Offers"
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 1
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            Cost & Offers
                          </span>
                        }
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        // label="Other Info."
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 2
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            Other Info.
                          </span>
                        }
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 3
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            Exchange Vehicle
                          </span>
                        }
                        // label="Exchange Vehicle"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 4
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            Financial Posting
                          </span>
                        }
                        // label="Financial Posting"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 5
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            Finance Payout
                          </span>
                        }
                        // label="Finance Payout"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 6
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            Docs
                          </span>
                        }
                        // label="Docs"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 7
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            Invoice
                          </span>
                        }
                        // label="Invoice"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                      <Tab
                        label={
                          <span
                            style={{
                              color:
                                activeTab === 8
                                  ? theme === "dark"
                                    ? "#0000FF"
                                    : "#0000FF"
                                  : theme === "dark"
                                  ? "white"
                                  : "black",
                            }}
                            className="px-2 py-1 rounded whitespace-nowrap transition duration-300 ease-in-out transform shadow-sm shadow-trans hover:shadow-md hover:shadow-dark "
                          >
                            EW
                          </span>
                        }
                        // label="EW"
                        sx={{ minHeight: 36, padding: "6px 12px" }}
                      />
                    </Tabs>
                  </Box>
                </div>

                {/* Tab content with animation */}
                <div className="col-span-12 lg:h-[500px] h-full">
                  <SwitchTransition>
                    <CSSTransition
                      key={activeTab}
                      timeout={300}
                      classNames="slide-up"
                    >
                      <div>
                        {activeTab === 0 && (
                          <GeneralInfo DropDownData={DropDownData} />
                        )}
                        {activeTab === 1 && (
                          <CostOffer DropDownData={DropDownData} />
                        )}
                        {activeTab === 2 && (
                          <OtherDetails
                            DropDownData={DropDownData}
                            UTD={search}
                          />
                        )}
                        {activeTab === 3 && (
                          <Exchange DropDownData={DropDownData} />
                        )}
                        {activeTab === 4 && (
                          <FinancialPosting DropDownData={DropDownData} />
                        )}
                        {activeTab === 5 && (
                          <FinancePayout
                            DropDownData={DropDownData}
                            UTD={search}
                          />
                        )}
                        {activeTab === 6 && (
                          <DocUpload DropDownData={DropDownData} />
                        )}
                        {activeTab === 7 && (
                          <Invoice DropDownData={DropDownData} UTD={search} />
                        )}
                        {activeTab === 8 && (
                          <EW DropDownData={DropDownData} UTD={search} />
                        )}
                      </div>
                    </CSSTransition>
                  </SwitchTransition>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 col-span-12 shadow-signUp p-2 dark:bg-primary dark:bg-opacity-10">
              {/* Verification & Delivery Section */}
              <div className="relative border border-dark dark:border-white dark:border-gray-700 rounded mt-1">
                <div className="absolute -mt-3 left-4 bg-[#E2E8F0] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1 text-[12px] font-semibold text-gray-700 dark:text-gray-200">
                  Verification & Delivery
                </div>

                <div className="grid grid-cols-12 gap-x-2 px-3 py-1.5">
                  <div className="lg:col-span-3 md:col-span-5 col-span-12">
                    <Eselect
                      title="Verified Status"
                      option={delivered}
                      name="ICM_Verified"
                      initialValue={formData.IcmMst?.ICM_Verified?.toString()}
                      handleInputChange={handleinput}
                      style={{ backgroundColor: bgColor, opacity: 0.7 }}
                      // className="bg-[#fff6cc] opacity-70"
                    />
                  </div>
                  <div className="lg:col-span-3 md:col-span-4 col-span-12">
                    <Einput
                      type="date"
                      title="Verified Date"
                      name="Verify_Date"
                      value={formData.IcmMst?.Verify_Date}
                      handleInputChange={handleinput}
                      //  style={{ backgroundColor: "#fff6cc", opacity: 0.7 }}
                      className="bg-[#fff6cc] opacity-70"
                    />
                  </div>
                  <div className="lg:col-span-3 md:col-span-5 col-span-12">
                    <Eselect
                      title="Delivered?"
                      option={delivered}
                      name="Veh_Del"
                      initialValue={formData.IcmMst?.Veh_Del?.toString()}
                      handleInputChange={handleinput}
                      style={{ backgroundColor: bgColor, opacity: 0.7 }}
                      // className="bg-[#fff6cc] opacity-70"
                    />
                  </div>
                  <div className="lg:col-span-3 md:col-span-4 col-span-10">
                    <Einput
                      type="date"
                      title="Delivered date"
                      name="Delv_Date"
                      value={trimTimeFromIsoDate(formData.IcmMst?.Delv_Date)}
                      handleInputChange={handleinput}
                      //  style={{ backgroundColor: "#fff6cc", opacity: 0.7 }}
                      className="bg-[#fff6cc] opacity-70"
                    />
                  </div>
                </div>
              </div>

              {/* Cost Summary Section */}
              <div className="relative border dark:border-white dark:border-gray-700 rounded mt-3">
                <div className="absolute -mt-3 left-4 bg-[#E2E8F0] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Cost Summary
                </div>

                <div className="px-3 py-1.5">
                  <div className="col-span-12 max-h-[580px] overflow-y-auto">
                    <div className="grid grid-cols-12 gap-x-2">
                      <Summary />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Tvtabs;
