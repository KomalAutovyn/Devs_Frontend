"use client";
import Einput from "@/components/atoms/Einput";
import React, { MouseEventHandler, useEffect, useRef, useState } from "react";
import Purchaseform from "../purchase";
import Customerform from "../customer";
import Offerform from "../offer";
import axios from "axios";
import Purchasesummary from "../purchasesummary";
import Salesummary from "../salesummary";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import Eselect from "@/components/atoms/Eselect";
import { EButton } from "@/components/atoms/Ebutton";
import { FcCheckmark } from "react-icons/fc";
import { ImCross } from "react-icons/im";
import PrintgetpassSale from "../../(manual)/printgetpassSale";
import { FaBalanceScale } from "react-icons/fa";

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

  const { formData, setFormData } = useFormData();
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
  const todayOneMonthBackDate = getCurrentDate(1);

  const [activeTab, setActiveTab] = useState<number>(1);
  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
    if (tabNumber == 3) {
      SetPurchase(false);
      SetSale(true);
    } else {
      SetPurchase(true);
      SetSale(false);
    }
  };
  const [purchase, SetPurchase] = useState(true);
  const [sale, SetSale] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [Approvers, setApprovers] = useState();
  const [Approversmob, setApproversmob] = useState();
  const [data1, setData1] = useState([]);
  const [data2, setData2] = useState([]);
  const [data3, setData3] = useState([]);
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
      setData1(result.data.a[0][0]);
      setData2(result.data.b[0][0]);
      setData3(result.data.c[0][0]);
      console.log(result.data, "printdata");
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  useEffect(() => {
    if (formData?.clickedondelivered || formData?.clickedonthenondelivered) {
      printdata();
    }
  }, []);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        ICM_SAVE_DATE: getCurrentDate(),
      },
    }));
  }, []);

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        [name]: value,
      },
    }));
  };

  const Dateupdate = async () => {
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
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/DelvrUpdate`,
          {
            UTD: formData?.TvIcmMst?.UTD,
            DELV_DATE: formData?.TvIcmMst?.DELV_DATE,
            Created_by: user?.name,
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
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const verifieddate = async () => {
    if (formData.clickedonthenondelivered) {
      try {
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

  const purchas = () => {
    SetPurchase(true);
    SetSale(false);
  };

  const sales = () => {
    SetPurchase(false);
    SetSale(true);
  };

  const save = async () => {
    if (formData.clickedonPurchase) {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/insertData`,
          {
            Created_by: user?.name,
            formData: formData,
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
          title: "Data saved Successfully",
          text: "",
        });
        setActiveTab(1);
        refresh();
        setIsLoading(false);
        return;
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    } else {
      if (!formData.TvIcmMst?.SALE_CUST_CODE) {
        showSideAlert("Please Select Customer Name", "warning");
        return false;
      } else if (!formData.TvIcmMst?.SALE_CUST_STATE) {
        showSideAlert("Please Select State", "warning");
        return false;
      } else if (!formData.TvIcmMst?.SALE_EXEC_NAME) {
        showSideAlert("Please Select DSE Name", "warning");
        return false;
      } else if (!formData.TvIcmDtl?.SALE_INV_AMT) {
        showSideAlert("Please Fill Sale Invoice Amount", "warning");
        return false;
      } else if (!formData.TvIcmDtl?.GST_PERCT) {
        showSideAlert("Please Fill GST %", "warning");
        return false;
      } else if (!formData.TvIcmMst?.SALE_DATE) {
        showSideAlert("Please Select Sale Date", "warning");
        return false;
      } else if (
        formData.TvIcmDtl?.GST_PERCT != 0 &&
        formData.TvIcmDtl?.GST_PERCT != 18
      ) {
        showSideAlert("Please Fill GST 0 , 18", "warning");
        return false;
      } else if (!formData.TvIcmMst?.SALE_REMARKS) {
        showSideAlert("Please Fill Remark", "warning");
        return false;
      }
    }
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/insertData`,
        {
          Created_by: user?.name,
          formData: formData,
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
        title: "Data saved Successfully",
        text: "",
      });
      setActiveTab(1);
      refresh();
      setIsLoading(false);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const dropdowndata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/findMasters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setApprovers(result.data.data.ApprCount);
      setApproversmob(result.data.data.ApproverContact[0][0]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    dropdowndata();
  }, []);

  const updateFunction = async () => {
    try {
      // if (!formData.TvIcmMst?.SALE_CUST_CODE) {
      //   showSideAlert("Please Select Customer Name", "warning");
      //   return false;
      // } else if (!formData.TvIcmMst?.SALE_CUST_STATE) {
      //   showSideAlert("Please Select State", "warning");
      //   return false;
      // } else if (!formData.TvIcmMst?.SALE_EXEC_NAME) {
      //   showSideAlert("Please Select DSE Name", "warning");
      //   return false;
      // }else if (!formData.TvIcmMst?.SALE_DATE) {
      //   showSideAlert("Please Select Sale Date", "warning");
      //   return false;
      // } else if (!formData.TvIcmDtl?.SALE_INV_AMT) {
      //   showSideAlert("Please Fill Sale Invoice Amount", "warning");
      //   return false;
      // } else if (!formData.TvIcmDtl?.GST_PERCT) {
      //   showSideAlert("Please Fill GST %", "warning");
      //   return false;
      // } else if (
      //   formData.TvIcmDtl?.GST_PERCT != 0 &&
      //   formData.TvIcmDtl?.GST_PERCT != 12 &&
      //   formData.TvIcmDtl?.GST_PERCT != 18
      // ) {
      //   showSideAlert("Please Fill GST 0, 12, 18", "warning");
      //   return false;
      // } else if (!formData.TvIcmMst?.SALE_REMARKS) {
      //   showSideAlert("Please Fill Remark", "warning");
      //   return false;
      // }
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/UpdateData`,
        {
          Created_by: user?.name,
          formData,
          PURCHASE_COST: formData.TvIcmDtl.PURCHASE_COST,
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
        title: "Data Updated Successfully",
        text: "",
      });
      setActiveTab(1);
      refresh();
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Error updating data:", error);
      showSideAlert("Error updating data. Please try again later.", "error");
    }
  };

  const router = useRouter();
  const goTotable1 = () => {
    router.push("/autovyn/truevalue/pendingPurchase");
  };
  const goTotable2 = () => {
    router.push("/autovyn/truevalue/pendingSale");
  };
  const goTotable3 = () => {
    router.push("/autovyn/truevalue/nonDelivered");
  };
  const goTotable4 = () => {
    router.push("/autovyn/truevalue/delivered");
  };

  const refresh = () => {
    setFormData({
      Comp_Code: null,
      Created_by: null,
      valueforsave: true,
      valueforupdate: true,
      printvalue: true,
      gstinc: true,
      clickedonthenondelivered: false,
      clickedondelivered: false,
      clickedonPurchase: true,
      clickedonSale: true,
      TvIcmMst: {
        TV_PUR_INV: null,
        TV_SALE_INV: null,
        CUST_ID: null,
        FILE_NO: null,
        ICM_SAVE_DATE: getCurrentDate(),
        VEHREGNO: null,
        CHAS_NO: null,
        ENGINE_NO: null,
        SELLER_NAME: null,
        MODEL_VARIANT: null,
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
        totalTableAmount: null,
        pendingamtafterfinace: null,
        short: null,
        totalexpenses: null,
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

  //for getpass sale
  const componentRefGPSALE = useRef();
  const handlePrintGPSALE = useReactToPrint({
    content: () => componentRefGPSALE.current,
  });

  const handlePrintGPSALE1 = () => {
    handlePrintGPSALE();
    localStorage.removeItem("formData");
    refresh();
  };

  return (
    <div className=" ">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="pb-2">
          <div className="rounded-t bg-white dark:bg-dark   px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                TV COST SHEET dms
              </div>
              <div className="">
                <Button
                  className="mr-1"
                  variant={"update"}
                  onClick={handlePrintGPSALE1}
                  disabled={formData?.clickedondelivered ? false : true}
                >
                  Sale GatePass
                </Button>
                <button
                  className={`px-2  mr-1 py-1 pt-1 text-sm rounded    border shadow-xl font-bold `}
                  onClick={goTotable1}
                >
                  Pending Purchase
                </button>
                <button
                  className={`px-2  mr-1 py-1 pt-1 text-sm rounded     border shadow-xl font-bold `}
                  onClick={goTotable2}
                >
                  Pending Sale
                </button>
                <button
                  className={`px-2  mr-1 py-1 pt-1 text-sm rounded    border shadow-xl font-bold `}
                  onClick={goTotable3}
                >
                  Non-Delivered
                </button>
                <button
                  className={`px-2  mr-1 py-1 pt-1 text-sm rounded     border shadow-xl font-bold`}
                  onClick={goTotable4}
                >
                  Delivered
                </button>
                <button
                  className={`px-2  mr-1 py-1 pt-1 text-sm rounded     border shadow-xl font-bold`}
                  onClick={refresh}
                >
                  Reset
                </button>
                <Button
                  size={"default"}
                  className="ml-1"
                  variant={"save"}
                  onClick={save}
                  disabled={formData?.valueforsave}
                >
                  save
                </Button>
                <Button
                  size={"default"}
                  className="ml-1"
                  variant={"update"}
                  onClick={updateFunction}
                  disabled={
                    formData?.TvIcmMst?.Appr_1_Stat != null
                      ? true
                      : formData?.valueforupdate
                  }
                >
                  update
                </Button>
                <Button
                  size={"default"}
                  className="ml-1"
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
                <div className="lg:col-span-3   md:col-span-6 col-span-12  ">
                  <Einput
                    type="text"
                    title="TV Invoice No"
                    name="TV_SALE_INV"
                    value={formData.TvIcmMst?.TV_SALE_INV}
                    handleInputChange={handleinput}
                    disabled={
                      formData?.clickedondelivered
                        ? true
                        : formData?.TvIcmMst?.Appr_1_Stat != null
                        ? true
                        : false
                    }
                  />
                </div>
                <div className="lg:col-span-3   md:col-span-6 col-span-12  ">
                  <Einput
                    type="text"
                    title="Customer ID"
                    name="CUST_ID"
                    value={formData.TvIcmMst?.CUST_ID}
                    handleInputChange={handleinput}
                    disabled={
                      formData?.clickedondelivered
                        ? true
                        : formData?.TvIcmMst?.Appr_1_Stat != null
                        ? true
                        : false
                    }
                  />
                </div>
                <div className="lg:col-span-3   md:col-span-6 col-span-12 ">
                  <Einput
                    type="text"
                    title="File No"
                    name="FILE_NO"
                    value={formData.TvIcmMst?.FILE_NO}
                    handleInputChange={handleinput}
                    disabled={
                      formData?.clickedondelivered
                        ? true
                        : formData?.TvIcmMst?.Appr_1_Stat != null
                        ? true
                        : false
                    }
                  />
                </div>
                <div className="lg:col-span-3   md:col-span-6 col-span-12 ">
                  <Einput
                    type="date"
                    title="Date"
                    name="ICM_SAVE_DATE"
                    value={formData.TvIcmMst?.ICM_SAVE_DATE}
                    handleInputChange={handleinput}
                    disabled={
                      formData?.clickedondelivered
                        ? true
                        : formData?.TvIcmMst?.Appr_1_Stat != null
                        ? true
                        : false
                    }
                  />
                </div>
                {/* tab */}
                <div className="col-span-12">
                  <div className="flex  justify-between">
                    <div className="flex relative">
                      <button
                        className={`px-4 py-2 text-sm mt-2 border shadow-xl  mb-2 font-bold uppercase ${
                          activeTab === 1 ? "text-primary underline" : ""
                        }`}
                        data-tab-number="1"
                        onClick={handleTabClick}
                      >
                        Purchase
                      </button>
                    </div>
                    <button
                      className={`px-4 py-2 text-sm mt-2 border shadow-xl mb-2 font-bold uppercase ${
                        activeTab === 2 ? "text-primary underline" : ""
                      }`}
                      data-tab-number="2"
                      onClick={handleTabClick}
                    >
                      Customer & vehicle Information
                    </button>
                    <button
                      className={`px-4 py-2 text-sm mt-2 border shadow-xl mb-2 font-bold uppercase ${
                        activeTab === 3 ? "text-primary underline" : ""
                      }`}
                      data-tab-number="3"
                      onClick={handleTabClick}
                    >
                      Cost & Offers
                    </button>
                  </div>
                </div>
                <div className="col-span-12 lg:h-[390px]  mt-4">
                  {activeTab === 1 && (
                    <div className="">
                      <Purchaseform />
                    </div>
                  )}
                  {activeTab === 2 && <Customerform />}
                  {activeTab === 3 && <Offerform />}
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 col-span-12 shadow-signUp p-2 dark:bg-primary dark:bg-opacity-10">
              <div className="grid grid-cols-12   gap-x-2 ">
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
                      <Einput
                        disabled={true}
                        type="date"
                        title="Verified Date"
                        name="VERF_DATE"
                        value={formData.TvIcmMst?.VERF_DATE}
                        handleInputChange={handleinput}
                      />
                    </div>
                    {formData?.TvIcmMst?.Appr_1_Stat == null &&
                    Approvers != 0 ? (
                      <div className="mt-4 mb-1 lg:col-span-3 md:col-span-3 col-span-12">
                        <EButton
                          disabled={!formData.verify}
                          variant={"save"}
                          onClick={verifieddate}
                        >
                          Verify
                        </EButton>
                      </div>
                    ) : (
                      <>
                        {(formData?.TvIcmMst?.Appr_1_Stat === 1 ||
                          formData?.TvIcmMst?.Appr_1_Stat === 3) &&
                          Approvers === 1 && (
                            <div className="flex lg:col-span-3 mt-5 justify-evenly md:col-span-3 col-span-12 h-10 w-10 items-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear">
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
                  <Einput
                    type="date"
                    title="Delivered date"
                    name="DELV_DATE"
                    value={trimTimeFromIsoDate(formData.TvIcmMst?.DELV_DATE)}
                    handleInputChange={handleinput}
                    disabled={
                      formData?.clickedondelivered
                        ? true
                        : formData?.TvIcmMst?.Fin_Appr
                        ? false
                        : Approvers == 0 && formData?.clickedonthenondelivered
                        ? false
                        : true
                    }
                  />
                </div>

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

                <div className="col-span-12 ">
                  <div className="grid grid-cols-12 h-[350px] overflow-y-scroll  gap-x-2  ">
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
      <div className="hidden print:block" ref={componentRefGPSALE}>
        <PrintgetpassSale
          data1={data1}
          data2={data2}
          data3={data3}
          Marutilogo={MarutiLogo}
          companyLogo={compLogo}
        ></PrintgetpassSale>
      </div>
    </div>
  );
};

export default Tvtabs;
