"use client";
import Einput from "@/components/atoms/Einput";
import React, { useEffect, useRef, useState } from "react";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import { EButton } from "@/components/atoms/Ebutton";
import { toast, useToast } from "@/components/ui/use-toast";
import EUppercaseinput from "@/components/atoms/EUppercaseinput";
import { useRouter } from "next/navigation";
import Printout from "../do";
import { useReactToPrint } from "react-to-print";
import FileViewer from "../../../insurance/insurance/_FileViewer";
import Ainput from "@/components/atoms/Input";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { FaBalanceScale } from "react-icons/fa";

const Tvtabs = () => {
  const YesNo = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];
  const VehStat = [
    { value: "Accidental", label: "Accidental" },
    { value: "Non_Accidental", label: "Non-Accidental" },
  ];
  const BuyType = [
    { value: "Direct Buying", label: "Direct Buying" },
    { value: "Exchange", label: "Exchange" },
  ];
  const FuelType = [
    { value: "Petrol", label: "Petrol" },
    { value: "Diesel", label: "Diesel" },
    { value: "CNG", label: "CNG" },
    { value: "Electric", label: "Electric" },
    { value: "Gasoline", label: "Gasoline" },
  ];
  const OwnerCount = [
    { value: "1", label: "1st Owner" },
    { value: "2", label: "2nd Owner" },
    { value: "3", label: "3rd Owner" },
    { value: "4", label: "4th Owner" },
    { value: "5", label: "5th Owner" },
    { value: "6", label: "6th Owner" },
  ];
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
    const { toast } = useToast();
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

  const [isLoading, setIsLoading] = useState(false);
  const [Financiers, setFinanciers] = useState([]);
  const [Branches, setBranches] = useState([]);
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


  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        LOC_CODE: user?.branch,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
      },
    }));
  }, []);

  const [dates, setDates] = useState({
    Image: null,
  });

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        LOC_CODE: user?.branch,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        [name]: value,
      },
    }));
    localStorage.setItem("formData", JSON.stringify(formData));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };

  const updatedataimage = async () => {
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", formData.TvIcmMst.DoNo);
      formdata1.append("name", user?.name);
      formdata1.append("Image", dates.Image);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/uploadeddocument`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "lalala");

      setFormData((prevData) => ({
        ...prevData,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          uploaded_document: result.data, // Set `result.data` in `uploaded_document`
        },
      }));

      if (dates.Image) {
        Swal.fire({
          icon: "success",
          title: "Document Uploaded Successfully",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.Message}`,
      });
      console.error("Error fetching data:", error);
    }
  };

  const savepurchase = async () => {
    if (!formData.TvIcmMst?.VEHREGNO) {
      showSideAlert("Please Fill Vehicle Reg. Number", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.CHAS_NO) {
      showSideAlert("Please Fill Chassis Number", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.ENGINE_NO) {
      showSideAlert("Please Fill Vehicle Engine No", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.MODEL_VARIANT) {
      showSideAlert("Please Fill Model Name", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.MODEL_VAR) {
      showSideAlert("Please Fill Model Variant", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.REG_YEAR) {
      showSideAlert("Please Fill Reg. Year", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PURCHASE_COST) {
      showSideAlert("Please Fill Purchase Cost", "warning");
      return false;
    }

    console.log(formData, "formData");
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PurEnqSave`,
        {
          formData,
          TV_MODLCODE: user?.TV_MODLCODE,
          TV_SCRAP: user?.TV_SCRAP
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Data Save Successfully",
          text: "",
        });
        setDates({
          Image: null,
        });
        document.getElementById("imageInput").value = "";
        setIsLoading(false);
        refresh();
      } else if (result.status === 201) {
        Swal.fire({
          icon: "warning",
          title: result.data.message,
          text: "",
        });
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error in savepurchase:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  const updatepurchase = async () => {
    if (!formData.TvIcmMst?.VEHREGNO) {
      showSideAlert("Please Fill Vehicle Reg. Number", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.CHAS_NO) {
      showSideAlert("Please Fill Chassis Number", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.ENGINE_NO) {
      showSideAlert("Please Fill Vehicle Engine No", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.MODEL_VARIANT) {
      showSideAlert("Please Fill Model Name", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.MODEL_VAR) {
      showSideAlert("Please Fill Model Variant", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.REG_YEAR) {
      showSideAlert("Please Fill Reg. Year", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PURCHASE_COST) {
      showSideAlert("Please Fill Purchase Cost", "warning");
      return false;
    }
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PurEnqUpdate`,
        {
          formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Data Updated Successfully",
          text: "",
        });
        refresh();
        setIsLoading(false);
      } else if (result.status === 201) {
        Swal.fire({
          icon: "warning",
          title: result.data.message,
          text: "",
        });
        setIsLoading(false);
      }
      // refresh();
      setIsLoading(false);
    } catch (error) {
      console.error("Error in savepurchase:", error);
      throw error;
    }
  };
  const handleVeirfication = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/sendVerification`,
        {
          formData,
          User_Code: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Data Updated Successfully",
          text: "",
        });
        refresh();
        setIsLoading(false);
      } else if (result.status === 201) {
        Swal.fire({
          icon: "warning",
          title: result.data.message,
          text: "",
        });
        setIsLoading(false);
      }
      // refresh();
      setIsLoading(false);
    } catch (error) {
      console.error("Error in savepurchase:", error);
      throw error;
    }
  };
  const refresh = () => {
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
      TvIcmMst: {
        SALE_REMARKS: null,
        CAN_RES: null,
        UTD: null,
        LOC_CODE: null,
        TV_PUR_INV: null,
        TV_SALE_INV: null,
        CUST_ID: null,
        FILE_NO: null,
        ICM_SAVE_DATE: null,
        VEHREGNO: null,
        uploaded_document: null,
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
    dropdowndata();
  };
  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };
  const router = useRouter();

  const gotoPurchaseForm = () => {
    router.push("/autovyn/truevalue/manualmain");
  };
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  const dropdowndata = async () => {
    try {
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
      setFinanciers(result?.data?.data?.SALE_FINANCIER);
      setBranches(result?.data?.data?.Branches[0]);
      setFormData((prevData) => ({
        ...prevData,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          DoNo: prevData.TvIcmMst.UTD
            ? prevData.TvIcmMst.UTD
            : result.data.data.DoNo,
        },
      }));
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    }
  };

  useEffect(() => {
    dropdowndata();
  }, []);

  useEffect(() => {
    if (!formData?.DoView) {
      dropdowndata();
    }
    const handleBeforeUnload = () => {
      localStorage.removeItem("formData");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);
  useEffect(() => {
    let a1 = parseFloat(formData?.TvIcmMst?.PURCHASE_COST) || 0;
    let a2 = parseFloat(formData?.TvIcmMst?.LOAN_AMT) || 0;
    let a3 = parseFloat(formData?.TvIcmMst?.CHALLAN_AMT) || 0;
    let a4 = parseFloat(formData?.TvIcmMst?.DOC_TRF_CHRGS) || 0;
    let finalAmount = a1 - (a2 + a3 + a4);
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        FIN_AMT: finalAmount || 0,
      },
    }));
  }, [
    formData?.TvIcmMst?.PURCHASE_COST,
    formData?.TvIcmMst?.LOAN_AMT,
    formData?.TvIcmMst?.CHALLAN_AMT,
    formData?.TvIcmMst?.DOC_TRF_CHRGS,
  ]);

  const handleBack = () => {
    history.back();
  };

  return (
    <div className=" ">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="pb-2">
          <div className="rounded-t bg-white dark:bg-dark   px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                TV Purchase Enquiry
              </div>
              <div className="">
                <Button
                  className="mr-1 mb-1"
                  variant={"save"}
                  onClick={savepurchase}
                  disabled={formData?.TvIcmMst?.UTD ? true : false}
                >
                  Save
                </Button>
                <Button
                  className="mr-1 mb-1"
                  variant={"update"}
                  onClick={updatepurchase}
                  disabled={
                    formData?.TvIcmMst?.UTD &&
                    (formData?.TvIcmMst?.APPR_21_STAT == null ||
                      formData?.TvIcmMst?.APPR_21_STAT == "")
                      ? false
                      : true
                  }
                >
                  Update
                </Button>
                <Button
                  className="mr-1 mb-1"
                  variant={"update"}
                  onClick={handleVeirfication}
                  disabled={
                    (formData?.TvIcmMst?.APPR_21_STAT == null ||
                      formData?.TvIcmMst?.APPR_21_STAT == "") &&
                    formData?.TvIcmMst?.UTD
                      ? false
                      : true
                  }
                >
                  Send for Verification
                </Button>
                <Button
                  className="mr-1 mb-1"
                  variant={"print"}
                  onClick={handlePrint}
                  disabled={formData?.TvIcmMst?.FIN_APPR_2 == 1 ? false : true}
                >
                  Print DO
                </Button>
                <Button
                  className="mr-1 mb-1"
                  variant={"print"}
                  onClick={refresh}
                >
                  Reset
                </Button>
                <Button
                  className="mr-1 mb-1"
                  variant={"print"}
                  onClick={handleBack}
                >
                  back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 ">
            <div className="lg:col-span-12 col-span-12 dark:bg-primary dark:bg-opacity-10">
              <div className="grid grid-cols-12 gap-x-2   shadow-signUp p-2">
                <div className="col-span-12 lg:h-[550px]   h-full">
                  <div className="">
                    <div className="grid grid-cols-12  gap-x-2 ">
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <EUppercaseinput
                          disabled={true}
                          type="number"
                          title="DO No."
                          name="DoNo"
                          value={formData.TvIcmMst?.DoNo}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Location"
                          name="LOC_CODE"
                          redlabel="*"
                          initialValue={formData.TvIcmMst?.LOC_CODE?.toString()}
                          handleInputChange={handleinput}
                          option={Branches}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <EUppercaseinput
                          disabled={
                            formData.EditPurICMFlag
                              ? false
                              : formData?.disableallpurchase
                          }
                          type="text"
                          redlabel="*"
                          title="Model Name"
                          name="MODEL_VARIANT"
                          value={formData.TvIcmMst?.MODEL_VARIANT}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <EUppercaseinput
                          disabled={
                            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                              ? false
                              : formData?.IsPurchase
                          }
                          type="text"
                          redlabel="*"
                          title="Model Variant"
                          name="MODEL_VAR"
                          value={formData.TvIcmMst?.MODEL_VAR}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <EUppercaseinput
                          disabled={
                            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                              ? false
                              : formData?.IsPurchase
                          }
                          type="text"
                          redlabel="*"
                          title="Vehicle Reg. number"
                          name="VEHREGNO"
                          value={formData.TvIcmMst?.VEHREGNO}
                          handleInputChange={handleinput}
                          maxLength={15}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <EUppercaseinput
                          disabled={
                            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                              ? false
                              : formData?.IsPurchase
                          }
                          type="text"
                          redlabel="*"
                          title="Chassis number"
                          name="CHAS_NO"
                          value={formData.TvIcmMst?.CHAS_NO}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <EUppercaseinput
                          disabled={
                            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                              ? false
                              : formData?.IsPurchase
                          }
                          type="text"
                          redlabel="*"
                          title="Vehicle Engine No"
                          name="ENGINE_NO"
                          value={formData.TvIcmMst?.ENGINE_NO}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <label className="flex text-xs font-bold mt-1 mb-1">
                          Reg. Date <span className="text-exit ml-1">*</span>
                        </label>
                        <DatePicker
                          selected={formData.TvIcmMst?.REG_DATE || ""}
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

                              handleinput("REG_DATE", formatted); // save date + current time
                            }
                          }}
                          dateFormat="dd/MM/yyyy"
                          wrapperClassName="w-full"
                          className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={
                            formData.EditPurICMFlag
                              ? false
                              : formData?.disableallpurchase
                          }
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Einput
                          type="text"
                          redlabel="*"
                          title="Model year"
                          name="REG_YEAR"
                          value={formData.TvIcmMst?.REG_YEAR || ""}
                          handleInputChange={handleinput}
                          disabled={
                            formData.EditPurICMFlag
                              ? false
                              : formData?.disableallpurchase
                          }
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <label className="flex text-xs font-bold mt-1 mb-1">
                          Insurance Valid Upto{" "}
                          <span className="text-exit ml-1">*</span>
                        </label>
                        <DatePicker
                          selected={formData.TvIcmMst?.INSU_VAL_UPTO || ""}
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

                              handleinput("INSU_VAL_UPTO", formatted); // save date + current time
                            }
                          }}
                          dateFormat="dd/MM/yyyy"
                          wrapperClassName="w-full"
                          className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={
                            formData.EditPurICMFlag
                              ? false
                              : formData?.disableallpurchase
                          }
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <label className="flex text-xs font-bold mt-1 mb-1">
                          RC Valid Upto{" "}
                          <span className="text-exit ml-1">*</span>
                        </label>
                        <DatePicker
                          selected={formData.TvIcmMst?.RC_VAL_UPTO || ""}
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

                              handleinput("RC_VAL_UPTO", formatted); // save date + current time
                            }
                          }}
                          dateFormat="dd/MM/yyyy"
                          wrapperClassName="w-full"
                          className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={
                            formData.EditPurICMFlag
                              ? false
                              : formData?.disableallpurchase
                          }
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Buying Type"
                          name="BUY_TYPE"
                          initialValue={formData.TvIcmMst?.BUY_TYPE?.toString()}
                          handleInputChange={handleinput}
                          option={BuyType}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Vehicle Status"
                          name="VEH_STAT"
                          redlabel="*"
                          initialValue={formData.TvIcmMst?.VEH_STAT?.toString()}
                          handleInputChange={handleinput}
                          option={VehStat}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Owner Count"
                          name="OWNER_COUNT"
                          redlabel="*"
                          initialValue={formData.TvIcmMst?.OWNER_COUNT?.toString()}
                          handleInputChange={handleinput}
                          option={OwnerCount}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Fuel Type"
                          name="FUEL_TYPE"
                          redlabel="*"
                          initialValue={formData.TvIcmMst?.FUEL_TYPE?.toString()}
                          handleInputChange={handleinput}
                          option={FuelType}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Einput
                          disabled={
                            formData?.KM == false
                              ? false
                              : formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                              ? false
                              : formData?.IsPurchase
                          }
                          type="number"
                          redlabel="*"
                          title="Km's Driven"
                          name="KM_DRIVEN"
                          value={formData.TvIcmMst?.KM_DRIVEN}
                          handleInputChange={handleinput}
                          min={0}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="number"
                          className="text-right"
                          redlabel="*"
                          title="Purchase Cost"
                          name="PURCHASE_COST"
                          value={formData.TvIcmMst?.PURCHASE_COST}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="number"
                          className="text-right"
                          title="Loan Clousre Amount"
                          name="LOAN_AMT"
                          value={formData.TvIcmMst?.LOAN_AMT}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Financier"
                          name="FINANCIER_DO"
                          redlabel="*"
                          initialValue={formData.TvIcmMst?.FINANCIER_DO?.toString()}
                          handleInputChange={handleinput}
                          option={Financiers}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="number"
                          className="text-right"
                          title="Unpaid Challan Amount"
                          name="CHALLAN_AMT"
                          value={formData.TvIcmMst?.CHALLAN_AMT}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <label className="flex text-xs font-bold mt-1 mb-1">
                          Challan Date
                        </label>
                        <DatePicker
                          selected={formData.TvIcmMst?.CHALLAN_DATE || ""}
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

                              handleinput("CHALLAN_DATE", formatted); // save date + current time
                            }
                          }}
                          dateFormat="dd/MM/yyyy"
                          wrapperClassName="w-full"
                          className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={formData?.IsPurchase}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="number"
                          className="text-right"
                          title="Documents Transfer Charges"
                          name="DOC_TRF_CHRGS"
                          value={formData.TvIcmMst?.DOC_TRF_CHRGS}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-6 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="number"
                          className="text-right"
                          title="Amount to be given to Customer"
                          name="FIN_AMT"
                          value={formData.TvIcmMst?.FIN_AMT}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-1 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Re-Painted"
                          name="RE_PAINT_STAT"
                          initialValue={formData.TvIcmMst?.RE_PAINT_STAT?.toString()}
                          handleInputChange={handleinput}
                          option={YesNo}
                        />
                      </div>
                      <div className="lg:col-span-5 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="text"
                          title="Re Paint Remark"
                          name="RE_PAINT_RMRK"
                          value={formData.TvIcmMst?.RE_PAINT_RMRK}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-1 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Parts Changed?"
                          name="PARTS_STAT"
                          initialValue={formData.TvIcmMst?.PARTS_STAT?.toString()}
                          handleInputChange={handleinput}
                          option={YesNo}
                        />
                      </div>
                      <div className="lg:col-span-5 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="text"
                          title="Parts Remark"
                          name="PARTS_RMRK"
                          value={formData.TvIcmMst?.PARTS_RMRK}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-1 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Repair"
                          name="REPAIR_STAT"
                          initialValue={formData.TvIcmMst?.REPAIR_STAT?.toString()}
                          handleInputChange={handleinput}
                          option={YesNo}
                        />
                      </div>
                      <div className="lg:col-span-5 md:col-span-6 col-span-12">
                        <Einput
                          disabled={formData?.IsPurchase}
                          type="text"
                          title="Repair Remark"
                          name="REPAIR_RMRK"
                          value={formData.TvIcmMst?.REPAIR_RMRK}
                          handleInputChange={handleinput}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Stereo"
                          name="STEREO_STAT"
                          initialValue={formData.TvIcmMst?.STEREO_STAT?.toString()}
                          handleInputChange={handleinput}
                          option={YesNo}
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Eselect
                          disabled={formData?.disableallpurchase}
                          title="Stepheny"
                          name="REPAIR_STAT"
                          initialValue={formData.TvIcmMst?.REPAIR_STAT?.toString()}
                          handleInputChange={handleinput}
                          option={YesNo}
                        />
                      </div>

                      <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                        <label className="flex   capitalize text-xs font-bold mb-1">
                          Add Document
                        </label>
                        <input
                          id="imageInput"
                          type="file"
                          title="upload Document"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event)}
                          className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                      <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-5">
                        <Button
                          variant={"outline"}
                          onClick={() => updatedataimage(1)}
                          className="mx-auto text-xs w-full"
                        >
                          Upload Document
                        </Button>
                      </div>

                      {formData?.TvIcmMst.uploaded_document && (
                        <div className="lg:col-span-3 md:col-span-6 col-span-12">
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.TvIcmMst.uploaded_document}`}
                          />
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        color:
                          formData.TvIcmMst?.FIN_APPR_2 == 1 ? "green" : "red",
                        fontWeight: "bold",
                      }}
                      className="mt-6"
                    >
                      {formData.TvIcmMst?.APPR_21_STAT == 5
                        ? "❌--Pending at Approval Level 1--❌"
                        : formData.TvIcmMst?.APPR_21_STAT == 1 &&
                          formData.TvIcmMst?.APPR_22_STAT == null &&
                          formData.TvIcmMst?.FIN_APPR_2 == null
                        ? "❌--Pending at Approval Level 2--❌"
                        : formData.TvIcmMst?.APPR_21_STAT == 1 &&
                          formData.TvIcmMst?.APPR_22_STAT == 1 &&
                          formData.TvIcmMst?.APPR_23_STAT == null &&
                          formData.TvIcmMst?.FIN_APPR_2 == null
                        ? "❌--Pending at Approval Level 3--❌"
                        : formData.TvIcmMst?.FIN_APPR_2 == 1
                        ? "✅--Approved--✅"
                        : ""}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden print:block" ref={componentRef}>
        <Printout Financiers={Financiers} MarutiLogo={MarutiLogo} compLogo={compLogo}/>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Tvtabs;
