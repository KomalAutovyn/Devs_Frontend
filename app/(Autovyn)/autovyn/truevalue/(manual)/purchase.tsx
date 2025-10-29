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
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Button } from "@/components/ui/button";


const Purchaseform = ({ PurBook, state, Evaluators }) => {
  const user = useCurrentUser();
  const [ExpLedger, setExpLedger] = useState([]);
  const [CreatedDo, setCreatedDo] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { formData, setFormData } = useFormData();
  const [errors, setErrors] = useState({});

  const VehType = [
    { value: "TV", label: "TV" },
    { value: "NTV", label: "NTV" },
    { value: "COD", label: "COD" },
  ];

  const PurchaseType = [
    { value: "0", label: "Scrap" },
    { value: "1", label: "Exchange" },
  ];

  const StockType = [
    { value: "Broker's Stock", label: "Broker's Stock" },
    { value: "Sales Team Stock", label: "Sales Team Stock" },
  ];

  const InsuranceStatus = [
    { value: "Expire", label: "Expire" },
    { value: "Running", label: "Running" },
  ];

  const OwnerStatus = [
    { value: "Owner1", label: "Owner1" },
    { value: "Owner2", label: "Owner2" },
    { value: "Owner3", label: "Owner3" },
    { value: "Owner4", label: "Owner4" },
    { value: "Owner5", label: "Owner5" },
    { value: "Owner6", label: "Owner6" },
    { value: "Owner7", label: "Owner7" },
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

  const handleinput = (name, value) => {
    const currentYear = new Date().getFullYear();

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
    } else {
      // Handle other fields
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
    }

    // Update localStorage after state is set
    localStorage.setItem("formData", JSON.stringify(formData));
  };

  const router = useRouter();
  const goToLedg = () => {
    setIsLoading(true);
    const url = `/autovyn/account/LedgMaster/LedgNew?TvIcmFlag=1`;
    router.push(url);
    setIsLoading(false);
  };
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

  const calculaterf = () => {
    let rfworkshop = parseFloat(formData.TvIcmDtl?.RF_WORKSHOP || 0);
    let rfbodyshop = parseFloat(formData.TvIcmDtl?.RF_BODYSHOP || 0);
    let rfteflon = parseFloat(formData.TvIcmDtl?.RF_TEFLON || 0);
    let rf = rfworkshop + rfbodyshop + rfteflon;

    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        RF: rf.toFixed(2),
      },
    }));
  };

  useEffect(() => {
    calculaterf();
  }, [
    formData.TvIcmDtl?.RF_WORKSHOP,
    formData.TvIcmDtl?.RF_BODYSHOP,
    formData.TvIcmDtl?.RF_TEFLON,
  ]);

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

  //totalexpanses
  useEffect(() => {
    totalexp();
  }, [
    formData.TvIcmMst?.PURCHASE_COST,
    formData.TvIcmMst?.totalexpenses,
    formData.TvIcmDtl?.RF,
    formData.TvIcmDtl?.PUR_MGA_EXP,
    formData.TvIcmDtl?.PUR_INS_EXP,
    formData.TvIcmDtl?.PUR_CARR_EXP,
    formData.TvIcmDtl?.PUR_EXCH_EXP,
    formData.TvIcmDtl?.PUR_OTHER_EXP,
    formData.TvIcmDtl?.PUR_FUEL_EXP,
    formData.TvIcmDtl?.PUR_INTEREST_EXP,
    formData.TvIcmDtl?.PUR_MNGMT_EXP,
  ]);

  const totalexp = () => {
    const PURCHASE_COST = parseFloat(formData.TvIcmMst?.PURCHASE_COST || 0);
    const PUR_MGA_EXP = parseFloat(formData.TvIcmDtl?.PUR_MGA_EXP || 0);
    const RF = parseFloat(formData.TvIcmDtl?.RF || 0);
    const PUR_INS_EXP = parseFloat(formData.TvIcmDtl?.PUR_INS_EXP || 0);
    const PUR_CARR_EXP = parseFloat(formData.TvIcmDtl?.PUR_CARR_EXP || 0);
    const PUR_EXCH_EXP = parseFloat(formData.TvIcmDtl?.PUR_EXCH_EXP || 0);
    const PUR_OTHER_EXP = parseFloat(formData.TvIcmDtl?.PUR_OTHER_EXP || 0);
    const PUR_FUEL_EXP = parseFloat(formData.TvIcmDtl?.PUR_FUEL_EXP || 0);
    const PUR_MNGMT_EXP = parseFloat(formData.TvIcmDtl?.PUR_MNGMT_EXP || 0);
    const PUR_INTEREST_EXP = parseFloat(
      formData.TvIcmDtl?.PUR_INTEREST_EXP || 0
    );

    const total =
      PURCHASE_COST +
      RF +
      PUR_MGA_EXP +
      PUR_INS_EXP +
      PUR_CARR_EXP +
      PUR_EXCH_EXP +
      PUR_OTHER_EXP +
      PUR_FUEL_EXP +
      PUR_MNGMT_EXP +
      PUR_INTEREST_EXP;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        totalexpenses: total.toFixed(2),
      },
    }));
  };

  // const PurInv = async () => {
  //   try {
  //     if (formData.TvIcmMst?.UTD == null) {
  //       const result = await axios.post(
  //         `${process.env.NEXT_PUBLIC_URL}/Tvicm/FindInvNo`,
  //         {
  //           multi_loc: user?.branch,
  //           book: formData.TvIcmMst?.PUR_BOOK,
  //         },
  //         {
  //           headers: {
  //             compcode: user?.Comp_Code,
  //             name: user?.name,
  //           },
  //         }
  //       );
  //       setFormData((prev) => ({
  //         ...prev,
  //         TvIcmMst: {
  //           ...prev.TvIcmMst,
  //           TV_PUR_INV: result.data.inv_no.bill_no,
  //         },
  //       }));
  //     }
  //   } catch (error) {
  //     console.error("Error fetching purchase invoice:", error);
  //   }
  // };

  // useEffect(() => {
  //   if (formData.TvIcmMst?.TV_PUR_INV) {
  //     PurInv();
  //   }
  // }, [formData.TvIcmMst?.TV_PUR_INV]);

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
    if (!formData.TvIcmMst?.Purchase_Type) {
      showSideAlert("Please Fill Purchase Type", "warning");
      return false;
    }
    try {
      const gstLockResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/DateCheck`,
        { location: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      const gstLockDate = gstLockResponse.data?.date;
      if (gstLockDate) {
        const purchaseDate = new Date(formData.TvIcmMst.PUR_DATE);
        const lockDate = new Date(gstLockDate);

        if (purchaseDate <= lockDate) {
          const formattedLockDate = `${lockDate
            .getDate()
            .toString()
            .padStart(2, "0")}/${(lockDate.getMonth() + 1)
            .toString()
            .padStart(2, "0")}/${lockDate.getFullYear()}`;
          showSideAlert(
            `Purchase GST Lock upto ${formattedLockDate}`,
            "warning"
          );
          return false;
        }
      }
    } catch (err) {
      console.error("Failed to fetch GST Lock Date", err);
      showSideAlert("Unable to verify GST Lock Date", "error");
      return false;
    }

    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/insertDataPur`,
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
    if (!formData.TvIcmMst?.Purchase_Type) {
      showSideAlert("Please Fill Puchase Type", "warning");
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
  const PostPurchase = async () => {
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
    if (!formData.TvIcmMst?.Purchase_Type) {
      showSideAlert("Please Fill Puchase Type", "warning");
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
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Do you want to post the Purchase ?",
      text: "This update is Irreversible..! Do you want to Continue...?",
      confirmButtonText: "Yes",
      cancelButtonText: "No",
      showCancelButton: true,
    });
    if (confirmed.isConfirmed) {
      setIsLoading(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/PostPurchase`,
          {
            formData,
            TV_SCRAP: user?.TV_SCRAP,
            TV_MODLCODE: user?.TV_MODLCODE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        if (result.status === 200) {
          showSideAlert("Purchase Posted", "success");
          refresh();
          setIsLoading(false);
        } else if (result.status === 201) {
          setIsLoading(false);
          Swal.fire({
            icon: "warning",
            title: result.data.message,
            text: "",
          });
        }
        setIsLoading(false);
      } catch (error) {
        Swal.fire({
          icon: "warning",
          title: error?.response?.data?.message,
          text: "",
        });
        console.error("Error in savepurchase:", error);
        setIsLoading(false);
        throw error;
      }
    }
  };
  const handleBillsDataDMS = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/FindDMSBillsData`,
        {
          TV_PUR_INV_DMS: formData?.TvIcmMst?.TV_PUR_INV_DMS,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prev) => ({
        ...prev,
        ...result.data,
        TvIcmMst: {
          ...result.data.TvIcmMst,
          LOC_CODE: user?.branch,
        },
      }));
      const newLedgerName =
        result.data.TvIcmMst.SELLER_NAME +
        "(" +
        result.data.TvIcmMst.VEHREGNO +
        ")";
      setIsLoading(false);
      const confirmed = await Swal.fire({
        icon: "warning",
        title: "Do you want to Create the New Ledger ?",
        text: "New Ledger for the Customer of old Car Purchase will be created..! Do you want to Continue...?",
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        showCancelButton: true,
      });
      if (confirmed.isConfirmed) {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Tvicm/CreateNewLedgerOldCar`,
          {
            Ledg_Name: newLedgerName,
            Loc_code: user?.branch,
            Created_By: user?.name,
            ENTR_USER: user?.id,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        dropdowndata();
        setFormData((prev) => ({
          ...prev,
          TvIcmMst: {
            ...prev.TvIcmMst,
            SELLER_NAME: result.data.Ledg_Code.toString(),
            LOC_CODE: user?.branch,
          },
          TvIcmDtl: {
            ...prev.TvIcmDtl,
          },
        }));
        setIsLoading(false);
        showSideAlert(result.data.message, "success");
      }
    } catch (error) {
      showSideAlert(error?.response?.data.Message, "warning");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleStock = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/handleStock`,
        {
          VEHREGNO: formData?.TvIcmMst?.VEHREGNO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      // ✅ No message shown if no content
      if (result.status === 200 && result.data?.Message) {
        showSideAlert(result.data.Message, "warning");
      }
    } catch (error) {
      if (error?.response?.status === 400) {
        showSideAlert(error?.response?.data?.Message, "warning");
      } else {
        console.error(error);
        showSideAlert("Unexpected error occurred.", "error");
      }
      throw error;
    } finally {
      setIsLoading(false);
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
        CAN_RES: null,
        CAN_RES1: null,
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
        Purchase_Type: null,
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
  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };

  const handleBillsDataDMS2 = async () => {
    setIsLoading(true);
    try {
      const gstLockResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/DateCheck`,
        { location: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      const gstLockDate = gstLockResponse.data?.date;
      if (gstLockDate) {
        const purchaseDate = new Date(formData.TvIcmMst.PUR_DATE);
        const lockDate = new Date(gstLockDate);

        if (purchaseDate <= lockDate) {
          const formattedLockDate = `${lockDate
            .getDate()
            .toString()
            .padStart(2, "0")}/${(lockDate.getMonth() + 1)
            .toString()
            .padStart(2, "0")}/${lockDate.getFullYear()}`;
          showSideAlert(
            `Purchase GST Lock upto ${formattedLockDate}`,
            "warning"
          );
          setIsLoading(false);
          return false;
        }
        setIsLoading(false);
      }
    } catch (err) {
      console.error("Failed to fetch GST Lock Date", err);
      showSideAlert("Unable to verify GST Lock Date", "error");

      return false;
    }
  };

  {console.log(formData.EditPurICMFlag,'formData.EditPurICMFlag')}
  return (
    <div className="grid grid-cols-12  gap-x-2 ">
      {/* <button onClick={()=>{console.log(formData.TvIcmMst)}}>gggg</button> */}
      {user?.Deal.includes("2.1.1") && formData.clickedonpendingpurchase && (
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <Einput
            type="text"
            title="DMS Buying ID"
            name="TV_PUR_INV_DMS"
            value={formData.TvIcmMst?.TV_PUR_INV_DMS}
            handleInputChange={handleinput}
            onKeyDown={(e) => {
              if (e.key === "Tab") {
                handleBillsDataDMS();
              }
            }}
          />
        </div>
      )}
      <div className="lg:col-span-5 md:col-span-6 col-span-12">
        <Eselect
          disabled={
            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
              ? false
              : formData?.IsPurchase
          }
          title="Purchase Book"
          name="PUR_BOOK"
          redlabel="*"
          handleInputChange={handleinput}
          option={PurBook}
          initialValue={formData.TvIcmMst?.PUR_BOOK?.toString()}
        />
      </div>
      {user?.Deal.includes("2.2.1") && (
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <Eselect
            disabled={
              formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                ? false
                : formData?.IsPurchase
            }
            title="Purchase DO"
            name="TvDo"
            redlabel="*"
            handleInputChange={handleinput}
            option={CreatedDo}
            initialValue={formData.TvIcmMst?.TvDo?.toString()}
          />
        </div>
      )}
      {formData.TvIcmMst?.TV_PUR_INV && (
        <div className="lg:col-span-2 md:col-span-6 col-span-12">
          <EUppercaseinput
            type="text"
            redlabel="*"
            title="Buying ID"
            name="TV_PUR_INV"
            value={formData.TvIcmMst?.TV_PUR_INV}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
      )}
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <label className="flex text-xs font-bold mt-1 mb-1">
          Purchase Date <span className="text-exit ml-1">*</span>
        </label>
        <DatePicker
          selected={formData.TvIcmMst?.PUR_DATE || ""}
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

              handleinput("PUR_DATE", formatted); // save date + current time
            }
          }}
          dateFormat="dd/MM/yyyy"
          wrapperClassName="w-full"
          className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
          disabled={
            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
              ? false
              : formData?.IsPurchase
          }
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              handleBillsDataDMS2();
            }
          }}
        />
      </div>
      {user?.Deal.includes("2.1.2") ? (
        <>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Einput
              type="text"
              title="Vehicle Reg. number"
              name="VEHREGNO"
              redlabel="*"
              value={formData.TvIcmMst?.VEHREGNO}
              disabled={
                formData.EditPurICMFlag ? false : formData?.disableallpurchase
              }
              handleInputChange={handleinput}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  handleStock();
                }
              }}
            />
          </div>
        </>
      ) : (
        <>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Einput
              type="text"
              title="Vehicle Reg. number"
              name="VEHREGNO"
              redlabel="*"
              value={formData.TvIcmMst?.VEHREGNO}
              disabled={
                formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                  ? false
                  : formData?.IsPurchase
              }
              handleInputChange={handleinput}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  handleStock();
                }
              }}
            />
          </div>
        </>
      )}

      <div className="lg:col-span-5 md:col-span-6 col-span-12">
        <Eselect
          disabled={
            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
              ? false
              : formData?.IsPurchase
          }
          title="Seller Name"
          name="SELLER_NAME"
          redlabel="*"
          handleInputChange={handleinput}
          option={ExpLedger}
          initialValue={formData.TvIcmMst?.SELLER_NAME?.toString()}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-6 col-span-12">
        <EButton
          className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer"
          variant={"save"}
          onClick={goToLedg}
        >
          +
        </EButton>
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
      {user?.Deal.includes("2.1.2") ? (
        <>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <EUppercaseinput
              disabled={
                formData.EditPurICMFlag ? false : formData?.disableallpurchase
              }
              type="text"
              redlabel="*"
              title="Model Name"
              name="MODEL_VARIANT"
              value={formData.TvIcmMst?.MODEL_VARIANT}
              handleInputChange={handleinput}
            />
          </div>
        </>
      ) : (
        <>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <EUppercaseinput
              disabled={
                formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
                  ? false
                  : formData?.IsPurchase
              }
              type="text"
              redlabel="*"
              title="Model Name"
              name="MODEL_VARIANT"
              value={formData.TvIcmMst?.MODEL_VARIANT}
              handleInputChange={handleinput}
            />
          </div>
        </>
      )}
      {user?.Deal.includes("2.1.2") ? (
        <>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <EUppercaseinput
              disabled={
                formData.EditPurICMFlag ? false : formData?.disableallpurchase
              }
              type="text"
              redlabel="*"
              title="Model Variant"
              name="MODEL_VAR"
              value={formData.TvIcmMst?.MODEL_VAR}
              handleInputChange={handleinput}
            />
          </div>
        </>
      ) : (
        <>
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
        </>
      )}
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="text"
          redlabel="*"
          title="Reg. Year"
          name="REG_YEAR"
          value={formData.TvIcmMst?.REG_YEAR || ""}
          handleInputChange={handleinput}
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          disabled={formData?.disableallpurchase}
          title="Vehicle Type"
          name="VEH_TYPE"
          option={VehType}
          redlabel="*"
          initialValue={formData.TvIcmMst?.VEH_TYPE?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          disabled={formData?.disableallpurchase}
          title="Purchase Type"
          name="Purchase_Type"
          option={PurchaseType}
          redlabel="*"
          initialValue={formData.TvIcmMst?.Purchase_Type?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          disabled={
            formData?.TvIcmMst?.PUR_TRAN_TYPE == 0
              ? false
              : formData?.IsPurchase
          }
          title="Seller State"
          option={state}
          redlabel="*"
          name="PUR_CUST_STATE"
          initialValue={formData.TvIcmMst?.PUR_CUST_STATE?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          disabled={formData?.disableallpurchase}
          title="Stock type"
          option={StockType}
          name="SALE_STOCK_TYPE"
          initialValue={formData.TvIcmMst?.SALE_STOCK_TYPE?.toString()}
          handleInputChange={handleinput}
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
          className=""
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
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="MGA"
          name="PUR_MGA_EXP"
          value={formData.TvIcmDtl?.PUR_MGA_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Insurance Expenses"
          name="PUR_INS_EXP"
          value={formData.TvIcmDtl?.PUR_INS_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          disabled={formData?.disableallpurchase}
          title="Insurance Status"
          option={InsuranceStatus}
          name="InsuStatus"
          initialValue={formData.TvIcmMst?.InsuStatus?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      {formData.TvIcmMst?.InsuStatus == "Running" && (
        <>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <label className="flex text-xs font-bold mt-1 mb-1">
              Running Date
            </label>
            <DatePicker
              selected={formData.TvIcmMst?.Running_Date || ""}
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

                  handleinput("Running_Date", formatted); // save date + current time
                }
              }}
              dateFormat="dd/MM/yyyy"
              wrapperClassName="w-full"
              className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              disabled={formData?.disableallpurchase}
            />
          </div>
        </>
      )}
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          disabled={formData?.disableallpurchase}
          title="Owner No"
          option={OwnerStatus}
          name="OwnerStat"
          initialValue={formData.TvIcmMst?.OwnerStat?.toString()}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="RF Workshop"
          name="RF_WORKSHOP"
          value={formData.TvIcmDtl?.RF_WORKSHOP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="RF Bodyshop"
          name="RF_BODYSHOP"
          value={formData.TvIcmDtl?.RF_BODYSHOP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Rf Teflon"
          name="RF_TEFLON"
          value={formData.TvIcmDtl?.RF_TEFLON}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Rf"
          name="RF"
          value={formData.TvIcmDtl?.RF}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="RTO Expenses "
          name="PUR_CARR_EXP"
          value={formData.TvIcmDtl?.PUR_CARR_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Exchange Expenses "
          name="PUR_EXCH_EXP"
          value={formData.TvIcmDtl?.PUR_EXCH_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Interest Expenses"
          name="PUR_INTEREST_EXP"
          value={formData.TvIcmDtl?.PUR_INTEREST_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Fuel Expenses"
          name="PUR_FUEL_EXP"
          value={formData.TvIcmDtl?.PUR_FUEL_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Management Fees"
          name="PUR_MNGMT_EXP"
          value={formData.TvIcmDtl?.PUR_MNGMT_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          type="number"
          className="text-right"
          title="Others Expenses"
          name="PUR_OTHER_EXP"
          value={formData.TvIcmDtl?.PUR_OTHER_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          title="Evaluator Name"
          name="PUR_EVAL_NAME"
          redlabel="*"
          option={Evaluators}
          disabled={formData?.disableallpurchase}
          initialValue={formData.TvIcmMst?.PUR_EVAL_NAME}
          handleInputChange={handleinput}
        />
      </div>

      <div className="lg:col-span-2 md:col-span-3 col-span-12">
        <Einput
          disabled={formData?.disableallpurchase}
          type="number"
          title="Expected Sale Price(%) "
          name="EXPECT_SALEPERCT"
          value={formData.TvIcmDtl?.EXPECT_SALEPERCT}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-1 md:col-span-3 col-span-12">
        <Einput
          disabled={formData?.disableallpurchase}
          type="number"
          className="text-right"
          title="Expected Sale Price "
          name="EXPECT_SALEVAL"
          value={formData.TvIcmDtl?.EXPECT_SALEVAL}
          handleInputChange={handleinput}
        />
      </div>

      <div className="lg:col-span-9 md:col-span-6 col-span-12">
        <Einput
          disabled={formData?.disableallpurchase}
          type="text"
          title="Remarks "
          name="REMARKS"
          redlabel="*"
          value={formData.TvIcmMst?.REMARKS}
          handleInputChange={handleinput}
        />
      </div>

      {formData.clickedonpendingpurchase && (
        <Button
          className="mt-5  lg:col-span-1 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
          variant={"save"}
          onClick={savepurchase}
        >
          save
        </Button>
      )}
      {!formData.clickedonpendingpurchase && (
        <Button
          disabled={
            formData.EditPurICMFlag ? false : formData?.disableallpurchase
          }
          className="mt-5 lg:col-span-1 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
          variant={"update"}
          onClick={updatepurchase}
        >
          update
        </Button>
      )}

      {formData.TvIcmMst.UTD &&
        !formData.TvIcmMst?.DRD_ID &&
        user?.role1?.includes("2.2.4") && (
          <Button
            disabled={formData?.disableallpurchase}
            className="mt-5 lg:col-span-1 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
            variant={"update"}
            onClick={PostPurchase}
          >
            Post
          </Button>
        )}
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Purchaseform;
