"use client";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import Eselect from "@/components/atoms/Eselect";
import { useRouter } from "next/navigation";
import { EButton } from "@/components/atoms/Ebutton";
import Swal from "sweetalert2";
import EUppercaseinput from "@/components/atoms/EUppercaseinput";
import HashloaderComponent from "@/components/Templates/hashloader";
import FileViewer from "@/components/atoms/FileviewerBank";

const PurchaseRequistionform = () => {
  const user = useCurrentUser();
  const [ExpLedger, setExpLedger] = useState([]);
  const [CreatedDo, setCreatedDo] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { formData, setFormData } = useFormData();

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

  const handleinput = (name, value) => {
    const currentYear = new Date().getFullYear();

    const numeric = (val) => parseFloat(val || 0);
    const deductionFields = [
      "FORECLOSE_AMT",
      "HP_CANCEL",
      "NOC_DEPOSIT",
      "RC_DEPOSIT",
      "BACKLOG",
      "TAX_ERROR",
      "CHALLAN_REQ",
      "CNG_RETESTING",
      "CNG_ENTRY_CHRG",
    ];

    if (name === "REG_YEAR") {
      if (value <= currentYear) {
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
      } else {
        showSideAlert(
          "Please enter a year less than the current year",
          "warning"
        );
      }
    } else if (name === "EXCH_BONUS") {
      const purchaseCost = numeric(formData.TvIcmMst?.PURCHASE_COST);
      const exchBonus = numeric(value);
      const vehiclePrice = purchaseCost + exchBonus;

      setFormData((prevData) => ({
        ...prevData,
        Created_by: user?.name,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          LOC_CODE: user?.branch,
          [name]: value,
          VEHICLE_PRICE: vehiclePrice.toFixed(2),
        },
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          [name]: value,
        },
      }));
    } else {
      setFormData((prevData) => {
        const updatedTvIcmMst = {
          ...prevData.TvIcmMst,
          LOC_CODE: user?.branch,
          [name]: value,
        };

        // Recalculate total deductions
        const totalDeductions = deductionFields.reduce((sum, field) => {
          const fieldValue =
            field === name
              ? numeric(value)
              : numeric(prevData.TvIcmMst?.[field]);
          return sum + fieldValue;
        }, 0);

        const purchaseCost = numeric(prevData.TvIcmMst?.PURCHASE_COST);
        const remainingAmount = purchaseCost - totalDeductions;
        const TransferInMAmt = purchaseCost - totalDeductions;

        return {
          ...prevData,
          Created_by: user?.name,
          TvIcmMst: {
            ...updatedTvIcmMst,
            Remaining_Amt: remainingAmount.toFixed(2),
            TRNSFER_NEW_CAR: TransferInMAmt.toFixed(2),
          },
          TvIcmDtl: {
            ...prevData.TvIcmDtl,
            [name]: value,
          },
        };
      });
    }

    // Update localStorage after state is set
    localStorage.setItem("formData", JSON.stringify(formData));
  };

  const router = useRouter();

  const goToPending = () => {
    setIsLoading(true);
    const url = `/autovyn/truevalue/pending`;
    router.push(url);
    setIsLoading(false);
  };

  useEffect(() => {
    const savedFormData = localStorage.getItem("formData");
    if (savedFormData) {
      setFormData(JSON.parse(savedFormData));
      dropdowndata();
    }
  }, []);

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
      setExpLedger(result.data.data.ExpLedger[0]);
      setCreatedDo(result.data.data.CreatedDo[0]);
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    }
  };

  useEffect(() => {
    dropdowndata();
    const handleBeforeUnload = () => {
      localStorage.removeItem("formData");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  const saleprice = () => {
    let purchasecost = parseFloat(formData.TvIcmMst?.PURCHASE_COST);
    let salep = parseFloat(formData.TvIcmDtl?.EXPECT_SALEPERCT);
    let saleamount = (purchasecost * salep) / 100 + purchasecost || 0;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        EXPECT_SALEVAL: saleamount.toFixed(2),
      },
    }));
  };

  useEffect(() => {
    saleprice();
  }, [
    formData.TvIcmDtl?.EXPECT_SALEPERCT,
    formData.TvIcmDtl?.EXPECT_SALEVAL,
    formData.TvIcmMst?.PURCHASE_COST,
  ]);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        RF: formData.TvIcmDtl?.RF,
      },
    }));
  }, []);

  const savepurchase = async () => {
    if (!formData.TvIcmMst?.PUR_BOOK) {
      showSideAlert("Please Select Purchase Book", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PUR_DATE) {
      showSideAlert("Please Fill Purchase Date", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.VEHREGNO) {
      showSideAlert("Please Fill Vehicle Reg. Number", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.SELLER_NAME) {
      showSideAlert("Please Select Seller Name", "warning");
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
    if (!formData.TvIcmMst?.PUR_CUST_STATE) {
      showSideAlert("Please Select Seller State", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PURCHASE_COST) {
      showSideAlert("Please Fill Purchase Cost", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PUR_EVAL_NAME) {
      showSideAlert("Please Fill Evaluator Name", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.REMARKS) {
      showSideAlert("Please Fill Remarks", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.TvDo && user?.Deal.includes("2.2.2")) {
      showSideAlert("Please Create or Update an Valid DO", "warning");
      return false;
    }
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/insertDataPur`,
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
          title: "Data Save Successfully",
          text: "",
        });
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
    if (!formData.TvIcmMst?.PUR_BOOK) {
      showSideAlert("Please Select Purchase Book", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PUR_DATE) {
      showSideAlert("Please Fill Purchase Date", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.VEHREGNO) {
      showSideAlert("Please Fill Vehicle Reg. Number", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.SELLER_NAME) {
      showSideAlert("Please Select Seller Name", "warning");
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
    if (!formData.TvIcmMst?.PUR_CUST_STATE) {
      showSideAlert("Please Select Seller State", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PURCHASE_COST) {
      showSideAlert("Please Fill Purchase Cost", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.PUR_EVAL_NAME) {
      showSideAlert("Please Fill Evaluator Name", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.REMARKS) {
      showSideAlert("Please Fill Remarks", "warning");
      return false;
    }
    if (!formData.TvIcmMst?.TvDo && user?.Deal.includes("2.2.2")) {
      showSideAlert("Please Create or Update an Valid DO", "warning");
      return false;
    }
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/UpdatePur`,
        {
          formData,
          PurGstDate: user?.AutoVynRights,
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
        goToPending();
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
        UTD: null,
        LOC_CODE: null,
        TV_PUR_INV: null,
        CAN_RES: null,
        CAN_RES1: null,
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
        KM_DRIVEN: null,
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
        VEH_TYPE: null,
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

  const handleFileChange2 = async (event, quotationNumber) => {
    const file = event.target.files[0];

    // Map quotation numbers to formData keys
    const fileKeyMap = {
      1: "TRNSFER_NEW_CAR_DOC",
      2: "NOC_DEPOSIT_DOC",
      3: "RC_DEPOSIT_DOC",
      4: "FORCLOSE_AMT_DOC",
    };

    const documentNames = {
      1: "Transfer New Car Document",
      2: "NOC Deposit Document",
      3: "RC Deposit Document",
      4: "Foreclose Amount Document",
    };

    const fileKey = fileKeyMap[quotationNumber];

    if (!file) return;

    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", formData?.TvIcmMst?.UTD);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Image", file);
      formdata1.append("srno", quotationNumber);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/uploadeddocument2`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "result.data");
      // Update the respective document field in formData
      setFormData((prevData) => ({
        ...prevData,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          [fileKey]: result.data,
        },
      }));

      Swal.fire({
        icon: "success",
        title: `${documentNames[quotationNumber]} Uploaded Successfully`,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.Message || "Failed to upload document"}`,
      });
      console.error("Error uploading document:", error);
    }
  };

  return (
    <>
      <div className="h-[600px] overflow-y-auto">
        <div className="grid grid-cols-12 mt-2">
          <div className="col-span-12 md:col-span-12">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4 bg-[#E2E8F0] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                Purchase Details
              </div>
              <div className="grid grid-cols-12 gap-x-2  py-3 px-3">
                {/* <div className="mt-8 lg:col-span-12   md:col-span-12 col-span-12 ">
                  <p className="text-center text-lg font-semibold uppercase">
                    {" "}
                    PURCHASE DETAILS
                  </p>
                  <hr className="ml-2 mb-0 mr-2" />
                </div> */}

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    disabled
                    title="Net Purchase Price"
                    type="text"
                    name="PURCHASE_COST"
                    value={formData.TvIcmMst?.PURCHASE_COST}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-12 md:col-span-12 col-span-12"></div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Exchange Bonus"
                    type="text"
                    name="EXCH_BONUS"
                    value={formData.TvIcmMst?.EXCH_BONUS}
                    handleInputChange={handleinput}
                  />
                </div>

                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="Exchange Bonus Remark"
                    type="text"
                    name="EXCH_BONUS_REMARK"
                    value={formData.TvIcmMst?.EXCH_BONUS_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Vehicle Price"
                    type="text"
                    name="VEHICLE_PRICE"
                    disabled
                    value={formData.TvIcmMst?.VEHICLE_PRICE}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="Vehicle Price Remark"
                    type="text"
                    name="VEHICLE_PRICE_REMARK"
                    value={formData.TvIcmMst?.VEHICLE_PRICE_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Forclose Amount"
                    type="text"
                    name="FORECLOSE_AMT"
                    value={formData.TvIcmMst?.FORECLOSE_AMT}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="Forclose Amount Remark"
                    type="text"
                    name="FORECLOSE_AMT_REMARK"
                    value={formData.TvIcmMst?.FORECLOSE_AMT_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="HP Cancel"
                    type="text"
                    name="HP_CANCEL"
                    value={formData.TvIcmMst?.HP_CANCEL}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="HP Cancel Remark"
                    type="text"
                    name="HP_CANCEL_REMARK"
                    value={formData.TvIcmMst?.HP_CANCEL_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="NOC Deposit"
                    type="text"
                    name="NOC_DEPOSIT"
                    value={formData.TvIcmMst?.NOC_DEPOSIT}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="NOC Deposit Remark"
                    type="text"
                    name="NOC_DEPOSIT_REMARK"
                    value={formData.TvIcmMst?.NOC_DEPOSIT_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="RC Deposit"
                    type="text"
                    name="RC_DEPOSIT"
                    value={formData.TvIcmMst?.RC_DEPOSIT}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="RC Deposit Remark"
                    type="text"
                    name="RC_DEPOSIT_REMARK"
                    value={formData.TvIcmMst?.RC_DEPOSIT_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Backlog"
                    type="text"
                    name="BACKLOG"
                    value={formData.TvIcmMst?.BACKLOG}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="Backlog Remark"
                    type="text"
                    name="BACKLOG_REMARK"
                    value={formData.TvIcmMst?.BACKLOG_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Tax Error"
                    type="text"
                    name="TAX_ERROR"
                    value={formData.TvIcmMst?.TAX_ERROR}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="Tax Error Remark"
                    type="text"
                    name="TAX_ERROR_REMARK"
                    value={formData.TvIcmMst?.TAX_ERROR_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Challan"
                    type="text"
                    name="CHALLAN_REQ"
                    value={formData.TvIcmMst?.CHALLAN_REQ}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="Challan Remark"
                    type="text"
                    name="CHALLAN_REQ_REMARK"
                    value={formData.TvIcmMst?.CHALLAN_REQ_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="CNG Retesting"
                    type="text"
                    name="CNG_RETESTING"
                    value={formData.TvIcmMst?.CNG_RETESTING}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="CNG Retesting Remark"
                    type="text"
                    name="CNG_RETESTING_REMARK"
                    value={formData.TvIcmMst?.CNG_RETESTING_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="CNG Entry Charg."
                    type="text"
                    name="CNG_ENTRY_CHRG"
                    value={formData.TvIcmMst?.CNG_ENTRY_CHRG}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Einput
                    title="CNG Entry Charg. Remark"
                    type="text"
                    name="CNG_ENTRY_CHRG_REMARK"
                    value={formData.TvIcmMst?.CNG_ENTRY_CHRG_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Remaining Amount"
                    type="text"
                    disabled
                    name="Remaining_Amt"
                    value={formData.TvIcmMst?.Remaining_Amt}
                    handleInputChange={handleinput}
                  />
                </div>

                {/* {formData.TvIcmMst.UTD && !formData.TvIcmMst?.DRD_ID && (
                  <EButton
                    disabled={formData?.disableallpurchase}
                    className="mt-5 lg:col-span-1 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
                    variant={"update"}
                    onClick={PostPurchase}
                  >
                    Post
                  </EButton>
                )} */}
                <HashloaderComponent isLoading={isLoading} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 mt-2">
          <div className="col-span-12 md:col-span-12">
            <div className="relative border border-dark dark:border-white rounded mt-2">
              <div className="absolute -mt-3 left-4 bg-[#E2E8F0] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                Final Purchase Refund Amount
              </div>
              <div className="grid grid-cols-12 gap-x-2  py-3 px-3">
                {/* <div className="mt-8 lg:col-span-12   md:col-span-12 col-span-12 ">
                  <p className="text-center text-lg font-semibold uppercase">
                    {" "}
                    PURCHASE DETAILS
                  </p>
                  <hr className="ml-2 mb-0 mr-2" />
                </div> */}

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="Transfer In New Car"
                    type="text"
                    name="TRNSFER_NEW_CAR"
                    disabled
                    value={formData.TvIcmMst?.TRNSFER_NEW_CAR}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title="Transfer In New Car Remark"
                    type="text"
                    name="TRNSFER_NEW_CAR_REMARK"
                    value={formData.TvIcmMst?.TRNSFER_NEW_CAR_REMARK}
                    handleInputChange={handleinput}
                  />
                </div>
                {/* <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Einput
                    title="Transfer In New Car Document"
                    type="text"
                    name="TRNSFER_NEW_CAR_DOC"
                    value={formData.TvIcmMst?.TRNSFER_NEW_CAR_DOC}
                    handleInputChange={handleinput}
                  />
                </div> */}
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <label className="flex   capitalize text-xs font-bold mt-1">
                    Transfer In New Car Document
                  </label>
                  <input
                    id="imageInput2"
                    type="file"
                    title="upload Document"
                    name="uploadDoc"
                    onChange={(event) => handleFileChange2(event, 1)}
                    className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 mt-1  text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </div>

                {formData.TvIcmMst?.TRNSFER_NEW_CAR_DOC ? (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData.TvIcmMst.TRNSFER_NEW_CAR_DOC}`}
                    />
                  </div>
                ) : (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6"></div>
                )}

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="NOC Deposit"
                    type="text"
                    name="NOC_DEPOSIT_REFUND"
                    value={formData.TvIcmMst?.NOC_DEPOSIT_REFUND}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title="NOC Deposit Remark"
                    type="text"
                    name="NOC_DEPOSIT_REMARK_REFUND"
                    value={formData.TvIcmMst?.NOC_DEPOSIT_REMARK_REFUND}
                    handleInputChange={handleinput}
                  />
                </div>
                {/* <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Einput
                    title="NOC Deposit Document"
                    type="text"
                    name="NOC_DEPOSIT_DOC"
                    value={formData.TvIcmMst?.NOC_DEPOSIT_DOC}
                    handleInputChange={handleinput}
                  />
                </div> */}
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <label className="flex   capitalize text-xs font-bold mt-1">
                    NOC Deposit Document
                  </label>
                  <input
                    id="imageInput2"
                    type="file"
                    title="upload Document"
                    name="uploadDoc"
                    onChange={(event) => handleFileChange2(event, 2)}
                    className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 mt-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </div>

                {formData.TvIcmMst?.NOC_DEPOSIT_DOC ? (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData.TvIcmMst.NOC_DEPOSIT_DOC}`}
                    />
                  </div>
                ) : (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6"></div>
                )}

                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="RC Deposit"
                    type="text"
                    name="RC_DEPOSIT_REFUND"
                    value={formData.TvIcmMst?.RC_DEPOSIT_REFUND}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title="RC Deposit Remark"
                    type="text"
                    name="RC_DEPOSIT_REMARK_REFUND"
                    value={formData.TvIcmMst?.RC_DEPOSIT_REMARK_REFUND}
                    handleInputChange={handleinput}
                  />
                </div>
                {/* <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Einput
                    title="RC Deposit Document"
                    type="text"
                    name="RC_DEPOSIT_DOC"
                    value={formData.TvIcmMst?.RC_DEPOSIT_DOC}
                    handleInputChange={handleinput}
                  />
                </div> */}
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <label className="flex   capitalize text-xs font-bold mt-1">
                    RC Deposit Document
                  </label>
                  <input
                    id="imageInput2"
                    type="file"
                    title="upload Document"
                    name="uploadDoc"
                    onChange={(event) => handleFileChange2(event, 3)}
                    className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 mt-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </div>

                {formData.TvIcmMst?.RC_DEPOSIT_DOC ? (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData.TvIcmMst.RC_DEPOSIT_DOC}`}
                    />
                  </div>
                ) : (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6"></div>
                )}
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Einput
                    title="ForeClose Amount"
                    type="text"
                    name="FORECLOSE_AMT_REFUND"
                    value={formData.TvIcmMst?.FORECLOSE_AMT_REFUND}
                    handleInputChange={handleinput}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Einput
                    title="ForeClose Amount Remark"
                    type="text"
                    name="FORECLOSE_AMT_REMARK_REFUND"
                    value={formData.TvIcmMst?.FORECLOSE_AMT_REMARK_REFUND}
                    handleInputChange={handleinput}
                  />
                </div>
                {/* <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Einput
                    title="ForeClose Amount Document"
                    type="text"
                    name="FORCLOSE_AMT_DOC"
                    value={formData.TvIcmMst?.FORCLOSE_AMT_DOC}
                    handleInputChange={handleinput}
                  />
                </div> */}
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <label className="flex   capitalize text-xs font-bold mt-1">
                    ForeClose Amount Document
                  </label>
                  <input
                    id="imageInput2"
                    type="file"
                    title="upload Document"
                    name="uploadDoc"
                    onChange={(event) => handleFileChange2(event, 4)}
                    className="flex h-7 w-full  rounded-md dark:bg-input bg-white px-3 py-1 mt-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </div>

                {formData.TvIcmMst?.FORCLOSE_AMT_DOC ? (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData.TvIcmMst.FORCLOSE_AMT_DOC}`}
                    />
                  </div>
                ) : (
                  <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6"></div>
                )}

                {!formData.clickedonpendingpurchase && (
                  <EButton
                    disabled={
                      formData.EditPurICMFlag
                        ? false
                        : formData?.disableallpurchase
                    }
                    className="mt-5 lg:col-span-1 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
                    variant={"update"}
                    onClick={updatepurchase}
                  >
                    update
                  </EButton>
                )}

                <HashloaderComponent isLoading={isLoading} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PurchaseRequistionform;
