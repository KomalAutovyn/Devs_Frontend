"use client";
import Einput from "@/components/atoms/Einput";
import React, { MouseEventHandler, useEffect, useRef, useState } from "react";
import HashloaderComponent from "@/components/Templates/hashloader";
import Purchaseform from "../purchase";
import Customerform from "../customer";
import Offerform from "../offer";
import axios from "axios";
import Purchasesummary from "../purchasesummary";
import Salesummary from "../salesummary";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import Eselect from "@/components/atoms/Eselect";
import { EButton } from "@/components/atoms/Ebutton";
import { FcCheckmark, FcOk } from "react-icons/fc";
import { ImCross } from "react-icons/im";
import Printgetpasspurchase from "../printgetpassPurchase";
import PrintgetpassSale from "../printgetpassSale";
import PrintPagePurchase from "../printpagePurchase";
import PrintpageSale from "../printsalepageSale";
import ATextArea from "@/components/atoms/textArea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PurchaseRequistionform from "../puchaseRequistion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { useToast } from "@/components/ui/use-toast";
import { FaBalanceScale } from "react-icons/fa";
import { Button } from "@/components/ui/button";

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

  const { formData, setFormData } = useFormData();

  const [activeTab, setActiveTab] = useState<number>(1);
  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
    if (tabNumber === 1) {
      SetPurchase(true);
      SetSale(false);
      SetRequistion(false);
    } else if (tabNumber === 2) {
      SetPurchase(false);
      SetSale(false);
      SetRequistion(true);
    } else {
      SetPurchase(false);
      SetSale(true);
      SetRequistion(false);
    }
  };

  const [purchase, SetPurchase] = useState(true);
  const [sale, SetSale] = useState(false);
  const [Requistion, SetRequistion] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [SaleBook, setSaleBook] = useState([]);
  const [PurBook, setPurBook] = useState([]);
  const [state, setState] = useState([]);
  const [ExpLedger, setExpLedger] = useState([]);
  const [Approvers, setApprovers] = useState();
  const [Approversmob, setApproversmob] = useState();
  const [data1, setData1] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
  const [PurchaseDms, setPurchaseDmss] = useState({});
  const [SaleDms, setSaleDms] = useState([]);
  const [Evaluators, setEvaluators] = useState([]);
  const [Dse, setDse] = useState([]);
  const [PurAmtInWords, setPurAmtInWords] = useState();
  const [Saleamt, setSaleamt] = useState();
  const [companyLogo, setcompanyLogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const { toast } = useToast();
  const printdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PrintData`,
        {
          multi_loc: user?.branch,
          UTD: formData?.TvIcmMst?.UTD,
          SALE_CUST_CODE: formData?.TvIcmMst?.SALE_CUST_CODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "printdaat");
      setData1(result.data.a[0][0]);
      setData2(result.data.b[0][0]);
      setData3(result.data.c[0][0]);
      setPurchaseDmss(result.data.PurChaseDms[0][0]);
      setPurAmtInWords(result.data.PurAmtInWords);
      setSaleDms(result.data.SaleDms[0][0]);
      setSaleamt(result.data.SaleAmtInWords);
      setcompanyLogo(result.data.complogo)
      setMarutilogo(result.data.MarutilogoImg)
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  useEffect(() => {
    if (formData?.clickedondelivered) {
      printdata();
    } else if (!formData?.printvaluepur) {
      printdata();
    }
  }, []);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        ICM_SAVE_DATE: getCurrentDate(),
        LOC_CODE: user?.branch,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        GSTINC: true,
      },
    }));
  }, []);

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        ICM_SAVE_DATE: getCurrentDate(),
        LOC_CODE: user?.branch,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        GSTINC: true,
        [name]: value,
      },
    }));
    localStorage.setItem("formData", JSON.stringify(formData));
  };

  const purchas = () => {
    SetPurchase(true);
    SetSale(false);
  };

  const sales = () => {
    SetPurchase(false);
    SetSale(true);
  };

  const router = useRouter();

  const goTotable5 = () => {
    router.push("/autovyn/truevalue/pending");
  };
  const goTotable88 = () => {
    router.push("/autovyn/truevalue/unPostedPurchase");
  };

  const goTotable6 = () => {
    router.push("/autovyn/truevalue/nonDeliveredm");
  };
  const goTotable7 = () => {
    router.push("/autovyn/truevalue/deliveredm");
  };

  //for purchase bill print
  const componentRefBILLPUR = useRef();
  const handlePrintBILLPUR = useReactToPrint({
    content: () => componentRefBILLPUR.current,
  });

  const handlePrintBILLPURCHASE = () => {
    handlePrintBILLPUR();
    // localStorage.removeItem("formData");
    // refresh();
  };

  //for getpass purchase
  const componentRefGPPUR = useRef();
  const handlePrintGPPUR = useReactToPrint({
    content: () => componentRefGPPUR.current,
  });

  const handlePrintGPPURCHASE = () => {
    handlePrintGPPUR();
    // localStorage.removeItem("formData");
    // refresh();
  };

  //for sale bill print
  const componentRefBILLSALE = useRef();
  const handlePrintBILLSALE = useReactToPrint({
    content: () => componentRefBILLSALE.current,
  });

  const handlePrintBILLSALE1 = () => {
    handlePrintBILLSALE();
    // localStorage.removeItem("formData");
    // refresh();
  };

  //for getpass purchase
  const componentRefGPSALE = useRef();
  const handlePrintGPSALE = useReactToPrint({
    content: () => componentRefGPSALE.current,
  });

  const handlePrintGPSALE1 = () => {
    handlePrintGPSALE();
    // localStorage.removeItem("formData");
    // refresh();
  };

  const dropdowndata = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Tvicm/findMasters`,
      {
        multi_loc: user?.branch,
        DMSMode: user?.Deal.includes("2.1.2") ? true : false,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
    // console.log(result,"findmaster")
    setSaleBook(result.data.data.SaleBook[0]);
    setPurBook(result.data.data.PurcBook[0]);
    setState(result.data.data.SALE_CUST_STATE);
    setExpLedger(result.data.data.ExpLedger[0]);
    setApprovers(result.data.data.ApprCount);
    setApproversmob(result.data.data.ApproverContact[0][0]);
    setEvaluators(result.data.data.Evaluators[0]);
    setDse(result.data.data.Dse[0]);
  };

  useEffect(() => {
    dropdowndata();
  }, []);

  // const SaleInv = async () => {
  //   try {
  //     const result = await axios.post(
  //       `${process.env.NEXT_PUBLIC_URL}/Accounts/FindInvNo`,
  //       {
  //         multi_loc: user?.branch,
  //         book: formData.TvIcmMst?.SALE_BOOK,
  //       },
  //       {
  //         headers: {
  //           compcode: user?.Comp_Code,name:user?.name,
  //         },
  //       }
  //     );
  //     setFormData((prev) => ({
  //       ...prev,
  //       TvIcmMst: {
  //         ...prev.TvIcmMst,
  //         TV_SALE_INV: result.data.inv_no.bill_no,
  //       },
  //     }));
  //   } catch (error) {
  //     console.error("Error fetching sale invoice:", error);
  //   }
  // };

  // useEffect(() => {
  //   if (!formData.Salebutton) {
  //     SaleInv();
  //   }
  // }, [formData.TvIcmMst?.SALE_BOOK]);

  const refresh = () => {
    setActiveTab(1);
    localStorage.removeItem("formData");
    setFormData({
      Comp_Code: null,
      Created_by: null,
      valueforsave: false,
      valueforupdate: true,
      printvalue: true,
      printvaluepur: true,
      gstinc: true,
      TYPE: 1,
      IsPurchase: false,
      clickedonthenondelivered: false,
      clickedonpendingpurchase: true,
      disableallpurchase: false,
      Salebutton: true,
      PurchaseReqbutton: true,
      TvIcmMst: {
        SALE_REMARKS: null,
        CAN_RES: null,
        CAN_RES1: null,
        UTD: null,
        LOC_CODE: null,
        TV_PUR_INV: null,
        TV_SALE_INV: null,
        CUST_ID: null,
        FILE_NO: null,
        ICM_SAVE_DATE: null,
        VEHREGNO: null,
        CHAS_NO: null,
        ENGINE_NO: null,
        SELLER_NAME: null,
        MODEL_VARIANT: null,
        MODEL_VAR: null,
        REG_YEAR: null,
        VEH_TYPE: null,
        PURCHASE_COST: null,
        PUR_EVAL_NAME: null,
        SALE_CUST_TYPE: null,
        SALE_CUST_CODE: null,
        SALE_CUST_MOB: null,
        SALE_CUST_ADD: null,
        SALE_CUST_PINCD: null,
        SALE_CUST_PAN: null,
        SALE_CUST_CITY: null,
        SALE_CUST_STATE: null,
        SALE_CUST_GST: null,
        SALE_FINANCIER: null,
        SALE_FIN_TYPE: null,
        SALE_FIN_DONO: null,
        SALE_EXEC_DESG: null,
        SALE_EXEC_NAME: null,
        DELV_STAT: null,
        DELV_DATE: null,
        REMARKS: null,
        SALE_DATE: null,
        SALE_BOOK: null,
        PUR_BOOK: null,
        PUR_DATE: null,
        PUR_CUST_STATE: null,
        totalTableAmount: null,
        pendingamtafterfinace: null,
        short: null,
        totalexpenses: null,
        DRD_ID_SALE: null,
      },
      TvIcmDtl: {
        GSTINC: null,
        SRNO: null,
        PURCHASE_COST: null,
        RF_BODYSHOP: null,
        RF_WORKSHOP: null,
        RF_TEFLON: null,
        RF: null,
        PUR_MGA_EXP: null,
        PUR_INS_EXP: null,
        PUR_WARR_EXP: null,
        PUR_MNGMT_EXP: null,
        PUR_EXCH_EXP: null,
        PUR_FUEL_EXP: null,
        PUR_INTEREST_EXP: null,
        PUR_OTHER_EXP: null,
        PUR_TOPUP_EXP: null,
        PUR_CARLOAN_EXP: null,
        EXPECT_SALEPERCT: null,
        EXPECT_SALEVAL: null,
        FIN_DO_AMT: null,
        FIN_PF_CHRG: null,
        NET_FIN_AMT: null,
        SALE_INV_AMT: null,
        GST_PERCT: null,
        GST_AMT: null,
        TOTAL_MARGIN: null,
        TOTAL_VALUE: null,
        SALE_RTO: null,
        SALE_INS: null,
        SALE_EW: null,
        SALE_OC: null,
        SALE_PUC: null,
        SALE_DISC: null,
        TTL_CTC: null,
        NET_PNL: null,
      },
    });
  };

  const Dateupdate = async () => {
    console.log(formData, "dddddd");
    // var start = Date.now();
    try {
      if (
        formData.TvIcmMst?.DELV_STAT == null &&
        formData.TvIcmMst?.DELV_DATE == null
      ) {
        Swal.fire({
          icon: "warning",
          title: "Please Fill Delivered Status & Delivered Date ",
          text: "",
        });
      } else if (
        formData.TvIcmMst?.DELV_STAT == 1 &&
        formData.TvIcmMst?.DELV_DATE == null
      ) {
        Swal.fire({
          icon: "warning",
          title: "Please Fill Delivered Date",
          text: "",
        });
      } else if (
        formData.TvIcmMst?.DELV_STAT == 0 &&
        formData.TvIcmMst?.DELV_DATE != null
      ) {
        Swal.fire({
          icon: "warning",
          title: "Please Check Delivered status",
          text: "",
        });
      } else if (
        formData.TvIcmMst?.DELV_STAT == null &&
        formData.TvIcmMst?.DELV_DATE != null
      ) {
        Swal.fire({
          icon: "warning",
          title: "Please Check Delivered status",
          text: "",
        });
      } else if (
        formData.TvIcmMst?.DELV_STAT == 1 &&
        formData.TvIcmMst?.DELV_DATE
      ) {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/DelvrUpdate`,
          {
            UTD: formData?.TvIcmMst?.UTD,
            DELV_DATE: formData?.TvIcmMst?.DELV_DATE,
            Created_by: user?.name,
            TV_SCRAP: user?.TV_SCRAP,
            TV_MODLCODE: user?.TV_MODLCODE,
            formData: formData,
            DmsMode: user?.Deal?.includes("2.1.2") ? true : false,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: "Vehicle Delivered",
          text: "",
        });
        refresh();
      }
      // var end = Date.now();
      // alert(end - start);
    } catch (error) {
      Swal.fire({
        icon: "warning",
        title: error?.response?.data?.message,
        text: "",
      });
      console.error("Error in savepurchase:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const verifieddate = async () => {
    if (formData.clickedonthenondelivered) {
      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/VerificationReq`,
          {
            UTD: formData?.TvIcmMst?.UTD,
            multi_loc: user?.branch,
            user_code: user?.id,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setIsLoading(false);
        Swal.fire({
          icon: "success",
          title: "Sent For Verification",
          text: `Your Request Will be Verified by - Mr./Mrs./Miss. ${result.data.User_Name}, Contact No. - ${result.data.User_mob}`,
        });
        refresh();
      } catch (error) {
        console.error("Error occurred:", error);
      }
    }
  };

  const reverifieddate = async () => {
    console.log(formData, "revare");
    if (formData.clickedonthenondelivered) {
      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/ReVerificationReq`,
          {
            UTD: formData?.TvIcmMst?.UTD,
            multi_loc: user?.branch,
            user_code: user?.id,
            formdata: formData,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setIsLoading(false);
        Swal.fire({
          icon: "success",
          title: "Sent For Verification",
          text: `Your Request Will be Verified by - Mr./Mrs./Miss. ${result.data.User_Name}, Contact No. - ${result.data.User_mob}`,
        });
        refresh();
      } catch (error) {
        console.error("Error occurred:", error);
      }
    }
  };

  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };

  const model1 = () => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        CAN_RES: "",
      },
    }));
    setIsDialogOpen1(true);
  };
  const model2 = () => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        CAN_RES1: "",
      },
    }));
    setIsDialogOpen2(true);
  };

  const TurnOnFlag = () => {
    console.log("aya");
    setFormData((prevData) => ({
      ...prevData,
      EditPurICMFlag: true,
    }));
  };

  const CancelData = async () => {
    if (!formData.TvIcmMst.CAN_RES) {
      toast({
        title: "Please Enter Cancel Reason",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/CancelSale`,
        {
          UTD: formData.TvIcmMst.UTD,
          CAN_RES: formData.TvIcmMst.CAN_RES,
          User_Code: user?.id,
          User_Name: user?.name,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      refresh();
      setIsLoading(false);
      if (result.data.Cancelled == 1) {
        showSideAlert("Entry Cancelled", "success");
        setIsDialogOpen1(false)
      } else if (result.data.Cancelled == 0) {
        showSideAlert("IRN Generated...! Can't Cancel this Entry", "warning");
        setIsDialogOpen1(false)
      } else if (result.data.Cancelled == 3) {
        showSideAlert(
          "Bill Date is Before the Gst Lock Date...! Can't Cancel this Entry",
          "warning"
        );
        setIsDialogOpen1(false)
      }
    } catch (error) {
      setIsLoading(false);
      Swal.fire({
        icon: "error",
        title: "Error Cancelling Entry",
        text: "",
      });
      console.error("Error fetching data:", error);
    }
  };

  const CancelDataForPurchase = async () => {
    if (!formData.TvIcmMst.CAN_RES1) {
      toast({
        title: "Please Enter Cancel Reason",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/CancelPurchase`,
        {
          UTD: formData.TvIcmMst.UTD,
          CAN_RES1: formData.TvIcmMst.CAN_RES1,
          User_Code: user?.id,
          User_Name: user?.name,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      refresh();
      setIsLoading(false);
      if (result.data.Cancelled == 1) {
        showSideAlert("Entry Cancelled", "success");
        setIsDialogOpen2(false)
      } else if (result.data.Cancelled == 3) {
        showSideAlert(
          "Bill Date is Before the Gst Lock Date...! Can't Cancel this Entry",
          "warning"
        );
        setIsDialogOpen2(false)
      }
    } catch (error) {
      setIsLoading(false)
      toast({
        title: `${error?.response?.data?.Message}`,
        variant: "destructive",
      });
      setIsDialogOpen2(false)
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className=" ">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="pb-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                TV COST SHEEt manual
              </div>
              <div className="">
                <Button
                  className="mr-1 mb-1"
                  variant={"update"}
                  onClick={handlePrintBILLPURCHASE}
                  disabled={formData?.printvaluepur}
                >
                  Purchase Bill
                </Button>
                <Button
                  className="mr-1 mb-1"
                  variant={"update"}
                  onClick={handlePrintGPPURCHASE}
                  disabled={formData?.printvaluepur}
                >
                  Purchase GatePass
                </Button>
                {user?.Comp_Code?.split("-")[0]?.toUpperCase() != "VAPL" && (
                  <>
                    <Button
                      className="mr-1 mb-1"
                      variant={"update"}
                      onClick={handlePrintBILLSALE1}
                      disabled={formData?.printvalue}
                    >
                      Sale Bill
                    </Button>
                  </>
                )}
                <Button
                  className="mr-1 mb-1"
                  variant={"update"}
                  onClick={handlePrintGPSALE1}
                  disabled={formData?.printvalue}
                >
                  Sale GatePass
                </Button>
                 {user?.role1.includes("2.2.2") && (
                  <Button
                    className="mr-1 mb-1"
                    variant={"print"}
                    onClick={TurnOnFlag}
                    disabled={
                      formData?.clickedonthenondelivered
                        ? false
                        : formData?.clickedondelivered
                        ? false
                        : true
                    }
                  >
                    Edit Purchase ICM
                  </Button>
                )}
                {user?.role1.includes("2.2.5") && (
                  <Button
                    className="mr-1 mb-1"
                    variant={"print"}
                    onClick={model2}
                    disabled={
                      !(
                        formData?.TvIcmMst?.UTD &&
                        formData?.TvIcmMst?.DRD_ID &&
                        !formData?.TvIcmMst?.DRD_ID_SALE &&
                        !formData?.TvIcmMst?.TV_SALE_INV &&
                        !formData?.TvIcmMst?.SALE_BOOK
                      )
                    }
                  >
                    Cancel Purchase
                  </Button>
                )}
                {user?.role1.includes("2.2.1") && (
                  <Button
                    className="mr-1 mb-1"
                    variant={"print"}
                    onClick={model1}
                    disabled={!formData?.clickedondelivered}
                  >
                    Cancel Sale
                  </Button>
                )}
                <button
                  className={`px-2 mb-1 mr-1 py-1 text-sm rounded border shadow-xl font-bold `}
                  onClick={goTotable88}
                >
                  Unpost
                </button>
                <button
                  className={`px-2 mb-1 mr-1 py-1 text-sm rounded border shadow-xl font-bold `}
                  onClick={goTotable5}
                >
                  Stock TV Car
                </button>
                <button
                  className={`px-2 mb-1 mr-1 py-1 text-sm rounded   border shadow-xl font-bold `}
                  onClick={goTotable6}
                >
                  Non-Delivered
                </button>
                <button
                  className={`px-2 mb-1 mr-1 py-1 text-sm rounded  border shadow-xl font-bold`}
                  onClick={goTotable7}
                >
                  Delivered
                </button>

                <button
                  className={`px-2 mb-1 ml-1 mr-1 py-1 text-sm rounded   border shadow-xl font-bold `}
                  onClick={refresh}
                >
                  Reset
                </button>
                <Button
                    className="mr-1 mb-1"
                    variant={"print"}
                    onClick={()=>history.back()}
                  >
                    Back
                  </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 ">
            <div className="lg:col-span-8 col-span-12 dark:bg-primary dark:bg-opacity-10">
              <div className="grid grid-cols-12 gap-x-2   shadow-signUp p-2">
                <div className="mt-0  lg:col-span-3   md:col-span-3 col-span-3 ">
                  <p className="text-center text-lg font-semibold uppercase">
                    {" "}
                    Purchase
                  </p>
                  <hr className="ml-2 mb-0 mr-2" />
                </div>
                <div className="mt-0  lg:col-span-3   md:col-span-3 col-span-3 ">
                  <p className="text-center text-lg font-semibold uppercase">
                    {" "}
                    Purchase Requisition
                  </p>
                  <hr className="ml-2 mb-0 mr-2" />
                </div>

                <div className="mt-0  lg:col-span-6   md:col-span-6 col-span-6 ">
                  <p className="text-center text-lg font-semibold uppercase">
                    {" "}
                    Sale
                  </p>
                  <hr className="ml-2 mr-2" />
                </div>
                {/* tab */}

                {/* Button Tabs Positioned Under Headers */}
                <div className="col-span-12 grid grid-cols-12 gap-x-2 mt-2">
                  {/* Purchase Button - aligns under Purchase header */}
                  <div className="col-span-3 flex justify-center">
                    <button
                      className={`px-2 py-2 text-sm border shadow-xl font-bold uppercase ${
                        activeTab === 1 ? "text-primary underline" : ""
                      }`}
                      data-tab-number="1"
                      onClick={handleTabClick}
                    >
                      Purchase
                    </button>
                  </div>

                  {/* Purchase Requisition Button - aligns under Purchase Requisition header */}
                  <div className="col-span-3 flex justify-center">
                    <button
                      className={`px-2 py-2 text-sm border shadow-xl font-bold uppercase ${
                        activeTab === 4 ? "text-primary underline" : ""
                      }`}
                      data-tab-number="4"
                      onClick={handleTabClick}
                      disabled={
                        !formData?.TvIcmMst?.UTD
                          ? true
                          : formData.PurchaseReqbutton
                      }
                    >
                      Purchase Requisition
                    </button>
                  </div>

                  {/* Customer & Vehicle Information and Cost & Offers - evenly spaced under Sale */}
                  <div className="col-span-6 flex justify-around">
                    <button
                      className={`px-4 py-2 text-sm border shadow-xl font-bold uppercase ${
                        activeTab === 2 ? "text-primary underline" : ""
                      }`}
                      data-tab-number="2"
                      onClick={handleTabClick}
                      disabled={
                        !formData?.TvIcmMst?.UTD ||
                        formData?.Salebutton ||
                        (formData?.TvIcmMst?.UTD && !formData?.TvIcmMst?.DRD_ID)
                      }
                    >
                      Customer & Vehicle Information
                    </button>
                    <button
                      className={`px-4 py-2 text-sm border shadow-xl font-bold uppercase ${
                        activeTab === 3 ? "text-primary underline" : ""
                      }`}
                      data-tab-number="3"
                      onClick={handleTabClick}
                      disabled={
                        !formData?.TvIcmMst?.UTD ||
                        formData?.Salebutton ||
                        (formData?.TvIcmMst?.UTD && !formData?.TvIcmMst?.DRD_ID)
                      }
                    >
                      Cost & Offers
                    </button>
                  </div>
                </div>

                {/* on tab click change pages */}
                <div className="col-span-12 lg:h-[620px]   h-full">
                  {activeTab === 1 && (
                    <div className="">
                      <Purchaseform
                        PurBook={PurBook}
                        state={state}
                        ExpLedger={ExpLedger}
                        Evaluators={Evaluators}
                      />
                    </div>
                  )}
                  {activeTab === 4 && (
                    <div className="">
                      <PurchaseRequistionform />
                    </div>
                  )}
                  {activeTab === 2 && <Customerform Dse={Dse} />}
                  {activeTab === 3 && <Offerform />}
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 col-span-12 shadow-signUp p-2 dark:bg-primary dark:bg-opacity-10">
              <div className="grid grid-cols-12 gap-x-2 ">
                {Approvers != 0 && (
                  <>
                    {" "}
                    <div className="lg:col-span-5  md:col-span-5 col-span-12 ">
                      <Eselect
                        disabled={true}
                        title="Verified Status"
                        option={delivered}
                        name="Fin_Appr"
                        initialValue={formData.TvIcmMst?.Fin_Appr?.toString()}
                        handleInputChange={handleinput}
                      />
                    </div>
                    <div className="lg:col-span-4   md:col-span-4 col-span-12  ">
                      <label className="flex text-xs font-bold mt-1 mb-1">
                        Verified Date
                      </label>
                      <DatePicker
                        selected={formData.TvIcmMst?.VERF_DATE || ""}
                        onChange={(selectedDate) => {
                          if (selectedDate) {
                            const now = new Date(); // get current time
                            // apply current time to selected date
                            selectedDate.setHours(
                              now.getHours(),
                              now.getMinutes(),
                              now.getSeconds()
                            );

                            const pad = (n) => (n < 10 ? "0" + n : n);
                            const formatted = `${selectedDate.getFullYear()}-${pad(
                              selectedDate.getMonth() + 1
                            )}-${pad(selectedDate.getDate())} ${pad(
                              selectedDate.getHours()
                            )}:${pad(selectedDate.getMinutes())}:${pad(
                              selectedDate.getSeconds()
                            )}`;

                            handleinput("VERF_DATE", formatted); // save date + current time
                          }
                        }}
                        dateFormat="dd/MM/yyyy"
                        wrapperClassName="w-full"
                        className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        disabled={true}
                      />
                    </div>
                    {formData?.TvIcmMst?.Appr_1_Stat == null &&
                    Approvers !== 0 ? (
                      <div className="mt-4 mb-1 lg:col-span-3 md:col-span-3 col-span-12">
                        <EButton
                          disabled={!formData.clickedonthenondelivered}
                          variant={"save"}
                          onClick={verifieddate}
                        >
                          Verify
                        </EButton>
                      </div>
                    ) : formData?.TvIcmMst?.Appr_1_Stat == 0 &&
                      Approvers !== 0 ? (
                      <div className="mt-5 mb-1 lg:col-span-3 md:col-span-3 col-span-12">
                        <EButton
                          disabled={!formData.clickedonthenondelivered}
                          variant={"save"}
                          onClick={reverifieddate}
                        >
                          Reverify
                        </EButton>
                      </div>
                    ) : (
                      <>
                        {(formData?.TvIcmMst?.Appr_1_Stat === 1 ||
                          formData?.TvIcmMst?.Appr_1_Stat === 3) &&
                          Approvers === 1 && (
                            <div className="flex lg:col-span-3 mt-3 justify-evenly md:col-span-3 col-span-12 h-10 w-10 items-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear">
                              {formData?.TvIcmMst?.Appr_1_Stat === 1 ? (
                                <FcCheckmark
                                  title={Approversmob?.Approver_1A_Mob}
                                  style={{
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                  }}
                                />
                              ) : (
                                <ImCross
                                  className=""
                                  style={{ color: "red" }}
                                  title={Approversmob?.Approver_1A_Mob}
                                />
                              )}
                            </div>
                          )}
                        {(formData?.TvIcmMst?.Appr_1_Stat === 1 ||
                          formData?.TvIcmMst?.Appr_1_Stat === 3) &&
                          Approvers === 2 && (
                            <div className="flex lg:col-span-3 mt-5 justify-evenly md:col-span-3 col-span-12">
                              {formData?.TvIcmMst?.Appr_1_Stat === 1 ? (
                                <FcCheckmark
                                  title={Approversmob?.Approver_1A_Mob}
                                  style={{
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                  }}
                                />
                              ) : (
                                <ImCross
                                  className="mt-2"
                                  style={{ color: "red" }}
                                  title={Approversmob?.Approver_1A_Mob}
                                />
                              )}
                              {formData?.TvIcmMst?.Appr_2_Stat === 1 ? (
                                <FcCheckmark
                                  title={Approversmob?.Approver_2A_Mob}
                                  style={{
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                  }}
                                />
                              ) : (
                                <ImCross
                                  className="mt-2"
                                  style={{ color: "red" }}
                                  title={Approversmob?.Approver_2A_Mob}
                                />
                              )}
                            </div>
                          )}
                        {(formData?.TvIcmMst?.Appr_1_Stat === 1 ||
                          formData?.TvIcmMst?.Appr_1_Stat === 3) &&
                          Approvers === 3 && (
                            <div className="flex lg:col-span-3 mt-5 justify-evenly md:col-span-3 col-span-12">
                              {formData?.TvIcmMst?.Appr_1_Stat === 1 ? (
                                <FcCheckmark
                                  title={Approversmob?.Approver_1A_Mob}
                                  style={{
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                  }}
                                />
                              ) : (
                                <ImCross
                                  className="mt-2"
                                  style={{ color: "red" }}
                                  title={Approversmob?.Approver_1A_Mob}
                                />
                              )}
                              {formData?.TvIcmMst?.Appr_2_Stat === 1 ? (
                                <FcCheckmark
                                  title={Approversmob?.Approver_2A_Mob}
                                  style={{
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                  }}
                                />
                              ) : (
                                <ImCross
                                  className="mt-2"
                                  style={{ color: "red" }}
                                  title={Approversmob?.Approver_2A_Mob}
                                />
                              )}
                              {formData?.TvIcmMst?.Appr_3_Stat === 1 ? (
                                <FcCheckmark
                                  title={Approversmob?.Approver_3A_Mob}
                                  style={{
                                    fontSize: "28px",
                                    fontWeight: "bold",
                                  }}
                                />
                              ) : (
                                <ImCross
                                  className="mt-2"
                                  style={{ color: "red" }}
                                  title={Approversmob?.Approver_3A_Mob}
                                />
                              )}
                            </div>
                          )}
                      </>
                    )}
                  </>
                )}
                <div className="lg:col-span-5   md:col-span-5 col-span-12 ">
                  <Eselect
                    title="Delivered?"
                    option={delivered}
                    name="DELV_STAT"
                    initialValue={formData.TvIcmMst?.DELV_STAT?.toString()}
                    handleInputChange={handleinput}
                    disabled={
                      formData?.clickedondelivered
                        ? true
                        : formData?.TvIcmMst?.Fin_Appr
                        ? false
                        : Approvers === 0 && formData?.clickedonthenondelivered
                        ? false
                        : true
                    }
                  />
                </div>
                <div className="lg:col-span-4   md:col-span-4 col-span-10  ">
                  <label className="flex text-xs font-bold mt-1 mb-1">
                    Delivered Date
                  </label>
                  <DatePicker
                    selected={formData.TvIcmMst?.DELV_DATE || ""}
                    onChange={(selectedDate) => {
                      if (selectedDate) {
                        const now = new Date(); // get current time
                        // apply current time to selected date
                        selectedDate.setHours(
                          now.getHours(),
                          now.getMinutes(),
                          now.getSeconds()
                        );

                        const pad = (n) => (n < 10 ? "0" + n : n);
                        const formatted = `${selectedDate.getFullYear()}-${pad(
                          selectedDate.getMonth() + 1
                        )}-${pad(selectedDate.getDate())} ${pad(
                          selectedDate.getHours()
                        )}:${pad(selectedDate.getMinutes())}:${pad(
                          selectedDate.getSeconds()
                        )}`;

                        handleinput("DELV_DATE", formatted); // save date + current time
                      }
                    }}
                    dateFormat="dd/MM/yyyy"
                    wrapperClassName="w-full"
                    className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    disabled={
                      formData?.clickedondelivered
                        ? true
                        : formData?.TvIcmMst?.Fin_Appr
                        ? false
                        : Approvers === 0 && formData?.clickedonthenondelivered
                        ? false
                        : true
                    }
                  />
                </div>
                {!formData?.clickedondelivered && (
                  <div className="mt-5 lg:col-span-3 md:col-span-3 col-span-12">
                    <EButton
                      disabled={
                        formData?.clickedondelivered
                          ? true
                          : formData?.TvIcmMst?.Fin_Appr
                          ? false
                          : Approvers === 0 &&
                            formData?.clickedonthenondelivered
                          ? false
                          : true
                      }
                      variant={"save"}
                      onClick={Dateupdate}
                    >
                      Delivered
                    </EButton>
                  </div>
                )}
                {formData?.clickedondelivered && (
                  <div className="mt-5 flex justify-center lg:col-span-3 md:col-span-3 col-span-12">
                    {" "}
                    <FcCheckmark
                      className=""
                      style={{ fontSize: "28px", fontWeight: "bold" }}
                    />{" "}
                  </div>
                )}

                <div className="lg:col-span-6 lg:mt-2 md:mt-2 mt-2    md:col-span-6 col-span-6 ">
                  <button
                    className={`px-2 py-2 text-sm   border shadow-xl mb-2 font-bold uppercase ${
                      purchase == true ? "text-primary underline" : ""
                    }`}
                    onClick={purchas}
                  >
                    PUR. SUMMARY
                  </button>
                </div>
                <div className="lg:col-span-6 lg:mt-2 md:mt-2 mt-2   md:col-span-6 col-span-6  ">
                  <button
                    className={`px-2 py-2 text-sm  border shadow-xl mb-2 font-bold uppercase ${
                      sale == true ? "text-primary underline" : ""
                    }`}
                    onClick={sales}
                  >
                    SALE SUMMARY
                  </button>
                </div>

                <div className="col-span-12   ">
                  <div className="grid grid-cols-12  gap-x-2  ">
                    {purchase && (
                      <>
                        <Purchasesummary />
                      </>
                    )}
                    {sale && (
                      <>
                        <Salesummary />
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Enter Cancel Reason</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 p-4">
                <div className="col-span-12">
                  {" "}
                  <ATextArea
                    title="Cancel Reason"
                    name="CAN_RES"
                    type="text"
                    rows={"2"}
                    value={formData.TvIcmMst.CAN_RES}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="col-span-12 text-center">
                  <EButton variant={"save"} onClick={CancelData}>
                    Cancel
                  </EButton>{" "}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Enter Cancel Reason</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 p-4">
                <div className="col-span-12">
                  {" "}
                  <ATextArea
                    title="Cancel Reason"
                    name="CAN_RES1"
                    type="text"
                    rows={"2"}
                    value={formData.TvIcmMst.CAN_RES1}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="col-span-12 text-center">
                  <EButton variant={"save"} onClick={CancelDataForPurchase}>
                    Cancel
                  </EButton>{" "}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <div className="hidden print:block" ref={componentRefGPPUR}>
        <Printgetpasspurchase
          data1={data1}
          data2={data2}
          data3={data3}
          companyLogo = {companyLogo}
          Marutilogo = {Marutilogo}
        ></Printgetpasspurchase>
      </div>

      <div className="hidden print:block" ref={componentRefGPSALE}>
        <PrintgetpassSale
          data1={data1}
          data2={data2}
          data3={data3}
          companyLogo = {companyLogo}
          Marutilogo = {Marutilogo}
        ></PrintgetpassSale>
      </div>

      <div className="hidden print:block" ref={componentRefBILLPUR}>
        <PrintPagePurchase
          data1={data1}
          data2={data2}
          data3={data3}
          PurchaseDms={PurchaseDms}
          PurAmtInWords={PurAmtInWords}
          companyLogo = {companyLogo}
          Marutilogo = {Marutilogo}
        />
      </div>

      <div className="hidden print:block" ref={componentRefBILLSALE}>
        <PrintpageSale
          data1={data1}
          data2={data2}
          data3={data3}
          SaleDms={SaleDms}
          Saleamt={Saleamt}
          companyLogo = {companyLogo}
          Marutilogo = {Marutilogo}
        />
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Tvtabs;
