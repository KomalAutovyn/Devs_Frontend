import Simpaletable from "@/components/Templates/simpaltable";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Acheckbox from "@/components/atoms/Checkbox";
import { EButton } from "@/components/atoms/Ebutton";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import ImageAntd from "@/components/atoms/imageAntd";
import Image from "next/image";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";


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
  { Header: "Receipt Status", accessor: "RecieptStatus" },

];

const Offerform = () => {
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
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [TcsEnable, setTcsEnable] = useState(false);
  const [EwEnable, setEwEnable] = useState(false);
  const [EwRights, setEwRights] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisible1, setIsModalVisible1] = useState(false);
  const [imageSrc, setImageSrc] = useState(formData.images || []);
  const [formData1, setFormData1] = useState({
    images: [],
  });
  const [imageFiles, setImageFiles] = useState(formData.ImgSourseArray || []);
  const Yn = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ];
  const handleinput = (name, value) => {
    if (name === "SALE_REMARKS" || name == "SALE_DATE" || name == "DMS_DOC") {
      setFormData((prevData) => ({
        ...prevData,
        Created_by: user?.name,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          [name]: value,
        },
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          GSTINC: true,
          [name]: value,
        },
      }));
    }
    const numericValue = Number(value);
    if (numericValue <= 5000000000) {
      setFormData((prevData) => ({
        ...prevData,
        Created_by: user?.name,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          [name]: value,
        },
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          GSTINC: true,
          [name]: value,
        },
      }));
    }
    localStorage.setItem("formData", JSON.stringify(formData));
  };
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const newImageFiles = [...imageFiles];
      newImageFiles[index] = file;
      setImageFiles(newImageFiles);

      const reader = new FileReader();
      reader.onload = (e) => {
        const newImageSrc = [...imageSrc];
        newImageSrc[index] = e.target?.result as string;
        setImageSrc(newImageSrc);
      };

      if (file.type.startsWith("image/")) {
        reader.readAsDataURL(file);
      } else if (file.type === "application/pdf") {
        const newImageSrc = [...imageSrc];
        newImageSrc[index] = URL.createObjectURL(file);
        setImageSrc(newImageSrc);
      }
    }
  };

  useEffect(() => {
    if (formData?.images) {
      const initialImageSrc = Array(6).fill(null);
      formData.images.forEach((image) => {
        if (image.path) {
          initialImageSrc[
            image.SRNO - 1
          ] = `https://erp.autovyn.com/backend/fetch?filePath=${image.path}`;
        }
      });
      setImageSrc(initialImageSrc);
    }
  }, [formData?.images]);

  useEffect(() => {
    setFormData((prevRow) => ({
      ...prevRow,
      ImgSourseArray: imageFiles,
    }));
  }, [imageFiles]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.removeItem("formData");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    calculateTotal();
  }, [
    formData.TvIcmDtl?.SALE_INS,
    formData.TvIcmDtl?.SALE_RTO,
    formData.TvIcmDtl?.SALE_OC,
    formData.TvIcmDtl?.SALE_DISC,
    formData.TvIcmDtl?.SALE_EW,
    formData.TvIcmDtl?.SALE_INV_AMT,
    formData.TvIcmDtl?.MO1,
    formData.TvIcmDtl?.MO2,
    formData.TvIcmDtl?.MO4,
    formData.TvIcmDtl?.SALE_TCS,
    formData.TvIcmDtl?.SALE_MNGMNT_FEES,
  ]);

  const calculateTotal = () => {
    const SALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
    const SALE_INS = parseFloat(formData.TvIcmDtl?.SALE_INS || 0);
    const SALE_RTO = parseFloat(formData.TvIcmDtl?.SALE_RTO || 0);
    const SALE_OC = parseFloat(formData.TvIcmDtl?.SALE_OC || 0);
    const SALE_DISC = parseFloat(formData.TvIcmDtl?.SALE_DISC || 0);
    const SALE_EW = parseFloat(formData.TvIcmDtl?.SALE_EW || 0);
    const SALE_MGA = parseFloat(formData.TvIcmDtl?.MO1 || 0);
    const SALE_RF = parseFloat(formData.TvIcmDtl?.MO2 || 0);
    const SALE_FSC = parseFloat(formData.TvIcmDtl?.MO4 || 0);
    const SALE_TCS = parseFloat(formData.TvIcmDtl?.SALE_TCS || 0);
    const SALE_MNGMNT_FEES = parseFloat(formData.TvIcmDtl?.SALE_MNGMNT_FEES || 0);

    const total =
      SALE_RF +
      SALE_MGA +
      SALE_INV_AMT +
      SALE_EW +
      SALE_FSC +
      SALE_INS +
      SALE_RTO +
      SALE_TCS +
      SALE_MNGMNT_FEES +
      SALE_OC +
      -SALE_DISC;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        TTL_CTC: total.toFixed(2), // Convert total to string with 2 decimal places
      },
    }));
  };

  const data = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/GetLedgerDataManual`,
        {
          multi_loc: user?.branch,
          SALE_CUST_CODE: formData.TvIcmMst?.SALE_CUST_CODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata(result.data?.a[0]);
      let totalAmount = 0;
      result.data.a[0].forEach((row) => {
        totalAmount += parseFloat(row.Post_Amt);
      });
      setFormData((prevData) => ({
        ...prevData,
        TvIcmMst: {
          ...prevData.TvIcmMst,
          totalTableAmount: totalAmount.toFixed(2),
        },
      }));
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  useEffect(() => {
    data();
  }, [formData.TvIcmMst?.SALE_CUST_CODE]);

  const totalmargin = () => {
    const SALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
    const PurCost = parseFloat(formData.TvIcmMst?.PURCHASE_COST || 0);
    let net = SALE_INV_AMT - PurCost;
    if (isNaN(net) || net < 0) {
      net = 0;
    }
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        TOTAL_MARGIN: net.toFixed(2),
      },
    }));
  };

  // useEffect(() => {
  //   totalmargin();
  // }, [formData.TvIcmMst?.totalexpenses, formData.TvIcmDtl?.SALE_INV_AMT]);

  useEffect(() => {
    calculateMarginandtaxtablevalue();
  }, [
    formData.TvIcmDtl?.SALE_INV_AMT,
    formData.TvIcmDtl?.GST_PERCT,
    formData.TvIcmDtl?.TOTAL_MARGIN,
    formData.TvIcmDtl?.GSTINC,
  ]);

  const calculateMarginandtaxtablevalue = () => {
    if (formData.TvIcmDtl?.GSTINC == true) {
      const GST_PERCT = parseFloat(formData.TvIcmDtl?.GST_PERCT || 0);
      const totalmargin = parseFloat(formData.TvIcmDtl?.TOTAL_MARGIN || 0);
      const totalvalue = (totalmargin * 100) / (100 + GST_PERCT);
      const gstamt = totalmargin - totalvalue;
      setFormData((prevData) => ({
        ...prevData,
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          TOTAL_VALUE: totalvalue.toFixed(2),
          GST_AMT: gstamt.toFixed(2),
        },
      }));
    } else {
      const GST_PERCT = parseFloat(formData.TvIcmDtl?.GST_PERCT || 0);
      const totalmargin = parseFloat(formData.TvIcmDtl?.TOTAL_MARGIN || 0);
      const totalvalue = (totalmargin * GST_PERCT) / 100 + totalmargin;
      const gstamt = (totalmargin * GST_PERCT) / 100;
      setFormData((prevData) => ({
        ...prevData,
        TvIcmDtl: {
          ...prevData.TvIcmDtl,
          TOTAL_VALUE: totalvalue.toFixed(2),
          GST_AMT: gstamt.toFixed(2),
        },
      }));
    }
  };

  useEffect(() => {
    calculatenetprofitandloss();
  }, [formData.TvIcmMst?.totalexpenses, formData.TvIcmDtl?.SALE_INV_AMT]);

  useEffect(() => {
    if (formData.TvIcmDtl?.SALE_INV_AMT > 999999) {
      setTcsEnable(true);
    } else {
      setTcsEnable(false);
    }
  }, [formData.TvIcmDtl?.SALE_INV_AMT]);

  useEffect(() => {
    if (formData?.TvIcmMst?.SALE_CUST_TYPE == "Customer" && formData?.TvIcmMst?.VEH_TYPE == "TV") {
      setEwEnable(true);
    } else {
      setEwEnable(false);
    }
  }, [formData.TvIcmDtl?.SALE_INV_AMT]);

  useEffect(() => {
    const saleInvoiceAmount = formData.TvIcmDtl?.SALE_INV_AMT;
    const tcsPercentage = formData.TvIcmDtl?.SALE_TCS_PERCT;
    const tcsAmount = (saleInvoiceAmount * tcsPercentage) / 100;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        SALE_TCS: tcsAmount.toFixed(2),
      },
    }));
  }, [formData.TvIcmDtl?.SALE_INV_AMT, formData.TvIcmDtl?.SALE_TCS_PERCT]);

  useEffect(() => {
    if (user?.role1?.includes("2.2.3") == true) {
      setEwRights(true);
    } else {
      setEwRights(false);
    }
  }, [user]);

  const calculatenetprofitandloss = () => {
    const SALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
    const totalexpenses = parseFloat(formData.TvIcmMst?.totalexpenses || 0);
    let net = SALE_INV_AMT - totalexpenses;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        NET_PNL: net.toFixed(2),
      },
    }));
  };

  const router = useRouter();

  const goTomanualmain = () => {
    router.push("/autovyn/truevalue/manualmain");
  };

  const savesaledata = async () => {
    if (!formData.TvIcmMst?.SALE_BOOK) {
      showSideAlert("Please Select Sale Book", "warning");
      return false;
    } else if (!formData.TvIcmMst?.SALE_CUST_CODE) {
      showSideAlert("Please Select Customer Name", "warning");
      return false;
    } else if (!formData.TvIcmMst?.SALE_CUST_CODE) {
      showSideAlert("Please Select Customer Name", "warning");
      return false;
    } else if (
      !formData.TvIcmMst?.SALE_CUST_STATE ||
      formData.TvIcmMst?.SALE_CUST_STATE == 0
    ) {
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
    } else if (!formData.TvIcmMst?.SALE_REMARKS) {
      showSideAlert("Please Fill Remark", "warning");
      return false;
    } else if (
      formData.TvIcmDtl?.GST_PERCT != 0 &&
      formData.TvIcmDtl?.GST_PERCT != 18
    ) {
      showSideAlert("Please Fill GST 0 , 18", "warning");
      return false;
    } else if (
      formData.TvIcmDtl?.SALE_INV_AMT > 999999 &&
      (!formData.TvIcmDtl?.SALE_TCS || formData.TvIcmDtl?.SALE_TCS <= 0)
    ) {
      showSideAlert(
        "Please Fill TCS Amount as the Sale Invoice is greater then 10 Lakhs",
        "warning"
      );
      return false;
    } else if (EwRights && EwEnable && !formData.TvIcmDtl?.SALE_EW) {
      showSideAlert(
        "Please Fill EW Amount as the Customer Type is Retail to Customer",
        "warning"
      );
      return false;
    } else if (EwRights && EwEnable && !formData.TvIcmDtl?.MO4) {
      showSideAlert(
        "Please Fill FSC Amount as the Customer Type is Retail to Customer",
        "warning"
      );
      return false;
    }

    try {
      const gstLockResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/DateCheckSale`,
        { location: user?.branch }, // use your dynamic location
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
    
      const gstLockDate = gstLockResponse.data?.date;
      if (gstLockDate) {
        const saleDate = new Date(formData.TvIcmMst?.SALE_DATE);
        const lockDate = new Date(gstLockDate);
    
        if (saleDate <= lockDate) {
          const formattedLockDate = `${lockDate.getDate().toString().padStart(2, '0')}/${(lockDate.getMonth() + 1).toString().padStart(2, '0')}/${lockDate.getFullYear()}`;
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
      setIsLoading(false)
      return false;
    }
    
    setIsLoading(true);
    try {
      const formData2 = new FormData();
      console.log(JSON.stringify(formData), "JSON.stringify(formData)");
      formData2.append("formData", JSON.stringify(formData));
      if (formData?.ImgSourseArray) {
        formData.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append(["Rc", "Insurance", "Dl", "ss"][index], file);
          }
        });
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/insertDataSale`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Data Save Successfully",
        text: "",
      });
      refresh();
      setTabledata([]);
      goTomanualmain();
      setIsLoading(false);
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const updateSale = async () => {
    if (!formData.TvIcmMst?.SALE_BOOK) {
      showSideAlert("Please Select Sale Book", "warning");
      return false;
    } else if (
      !formData.TvIcmMst?.SALE_CUST_STATE ||
      formData.TvIcmMst?.SALE_CUST_STATE == 0
    ) {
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
    } else if (!formData.TvIcmMst?.SALE_REMARKS) {
      showSideAlert("Please Fill Remark", "warning");
      return false;
    } else if (
      formData.TvIcmDtl?.GST_PERCT != 0 &&
      formData.TvIcmDtl?.GST_PERCT != 12 &&
      formData.TvIcmDtl?.GST_PERCT != 18
    ) {
      showSideAlert("Please Fill GST 0 , 12 , 18", "warning");
      return false;
    } else if (
      formData.TvIcmDtl?.SALE_INV_AMT > 999999 &&
      (!formData.TvIcmDtl?.SALE_TCS || formData.TvIcmDtl?.SALE_TCS <= 0)
    ) {
      showSideAlert(
        "Please Fill TCS Amount as the Sale Invoice is greater then 10 Lakhs",
        "warning"
      );
      return false;
    } else if (EwRights && EwEnable && !formData.TvIcmDtl?.SALE_EW) {
      showSideAlert(
        "Please Fill EW Amount as the Customer Type is Retail to Customer",
        "warning"
      );
      return false;
    } else if (EwRights && EwEnable && !formData.TvIcmDtl?.MO4) {
      showSideAlert(
        "Please Fill FSC Amount as the Customer Type is Retail to Customer",
        "warning"
      );
      return false;
    }
    setIsLoading(true);
    try {
      const formData2 = new FormData();
      console.log(JSON.stringify(formData), "JSON.stringify(formData)");
      formData2.append("formData", JSON.stringify(formData));
      if (formData?.ImgSourseArray) {
        formData.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append(["Rc", "Insurance", "Dl", "ss"][index], file);
          }
        });
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/UpdateSale`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Data Updated Successfully",
        text: "",
      });
      refresh();
      setTabledata([]);
      goTomanualmain();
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
        MO1: null,
        MO2: null,
        MO3: null,
        MO4: null,
        SALE_TCS_PERCT: null,
        SALE_TCS: null,
      },
    });
  };

  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };

  const handletab = (e) => {
    const allowedValues = [0, 12, 18];
    if (e.key === "Tab") {
      const value = e.target.value.trim();
      if (value === "" || allowedValues.includes(parseInt(value))) {
      } else {
        e.preventDefault();
        e.stopPropagation();
        setFormData((prevData) => ({
          ...prevData,
          TvIcmDtl: {
            ...prevData.TvIcmDtl,
            GST_PERCT: "",
          },
        }));
        showSideAlert(
          "Invalid GST Value. GST value should be 0, 12, or 18.",
          "warning"
        );
      }
    }
  };
  const handleModalOk = () => {
    setIsModalVisible(false);
  };
  const handleModalOkNot = () => {
    setIsModalVisible(true);
  };
  const handleModalOk1 = () => {
    setIsModalVisible1(false);
  };
  const handleModalOkNot1 = () => {
    setIsModalVisible1(true);
  };

  const compCodePrefix = user?.Comp_Code?.split("-")[0]; // Extract 'stest'
  const isStest = compCodePrefix === "swal";



  const handleBillsDataDMS2 = async () => {
    setIsLoading(true);
   try {
const gstLockResponse = await axios.post(
  `${process.env.NEXT_PUBLIC_URL}/Tvicm/DateCheckSale`,
  { location: user?.branch }, // use your dynamic location
  {
    headers: {
      compcode: user?.Comp_Code,
    },
  }
);

const gstLockDate = gstLockResponse.data?.date;
if (gstLockDate) {
  const saleDate = new Date(formData.TvIcmMst?.SALE_DATE);
  const lockDate = new Date(gstLockDate);

  if (saleDate <= lockDate) {
    const formattedLockDate = `${lockDate.getDate().toString().padStart(2, '0')}/${(lockDate.getMonth() + 1).toString().padStart(2, '0')}/${lockDate.getFullYear()}`;
    showSideAlert(
      `Purchase GST Lock upto  ${formattedLockDate}`,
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

}}

useEffect(() => {
  if (formData.TvIcmMst?.Purchase_Type == 0) {
    calculateScrapandtaxtablevalue();
  } else {
    totalmargin();
  }
}, [formData.TvIcmMst?.Purchase_Type,
formData.TvIcmDtl?.SALE_INV_AMT,
formData.TvIcmDtl?.GST_PERCT,
formData.TvIcmDtl?.TOTAL_MARGIN,
formData.TvIcmDtl?.GSTINC,
])

const calculateScrapandtaxtablevalue = async () => {
  if (formData.TvIcmDtl?.GSTINC == true) {
    const GST_PERCT = parseFloat(formData.TvIcmDtl?.GST_PERCT || 0);
    const totalSALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
    const totalvalue = (totalSALE_INV_AMT * 100) / (100 + GST_PERCT);
    const PurCost = parseFloat(formData.TvIcmMst?.PURCHASE_COST || 0);
    const totalmargin = totalvalue - PurCost
    console.log(totalvalue, totalSALE_INV_AMT, "totalmargin truee")
    const gstamt = totalSALE_INV_AMT - totalvalue;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        TOTAL_VALUE: totalvalue.toFixed(2),
        GST_AMT: gstamt.toFixed(2),
        TOTAL_MARGIN: totalmargin.toFixed(2),
        NET_PNL: totalmargin.toFixed(2),
      },
    }));
  } else {
    const GST_PERCT = parseFloat(formData.TvIcmDtl?.GST_PERCT || 0);
    const totalSALE_INV_AMT = parseFloat(formData.TvIcmDtl?.SALE_INV_AMT || 0);
    const totalvalue = (totalSALE_INV_AMT * GST_PERCT) / 100 + totalSALE_INV_AMT;
    const PurCost = parseFloat(formData.TvIcmMst?.PURCHASE_COST || 0);
    console.log(totalvalue, totalSALE_INV_AMT, "totalmargin falsess")
    const totalmargin = totalvalue - PurCost
    const gstamt = (totalSALE_INV_AMT * GST_PERCT) / 100;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        TOTAL_VALUE: totalvalue.toFixed(2),
        GST_AMT: gstamt.toFixed(2),
        TOTAL_MARGIN: totalmargin.toFixed(2),
        NET_PNL: totalmargin.toFixed(2),
      },
    }));
  }
}

  return (
    <div className="grid grid-cols-12 gap-x-2  ">
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <label className="flex text-xs font-bold mt-1 mb-1">
        Sale Date <span className="text-exit ml-1">*</span>
                      </label>
                      <DatePicker
                        selected={formData.TvIcmMst?.SALE_DATE || ""}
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

                            handleinput("SALE_DATE", formatted); // save date + current time
                          }
                        }}
                        dateFormat="dd/MM/yyyy"
                        wrapperClassName="w-full"
                        className="h-[28px] w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        disabled={
                          formData?.clickedondelivered
                            ? true
                            : formData?.TvIcmMst?.Appr_1_Stat == null
                            ? false
                            : formData?.TvIcmMst?.Appr_1_Stat == 0
                            ? false
                            : true
                        }
                        onKeyDown={(e) => {
                            if (e.key === "Tab") {
                              handleBillsDataDMS2();
                            }
                          }}
                      />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="Number"
          redlabel="*"
          className="text-right"
          title="Sale Invoice Amount"
          name="SALE_INV_AMT"
          value={formData.TvIcmDtl?.SALE_INV_AMT}
          handleInputChange={handleinput}
          min={0}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>

      <div className="lg:col-span-1 md:col-span-6 col-span-12">
      <Einput
          type="number"
          onKeyDown={handletab}
          title="GST%"
          redlabel="*"
          name="GST_PERCT"
          value={isStest ? 18 : formData.TvIcmDtl?.GST_PERCT}
          handleInputChange={handleinput}
          disabled={
            isStest ||
            (formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true)
          }
        />
      </div>
      <div className="lg:col-span-2 lg:mt-4 md:mt-0  md:col-span-6 col-span-12 ">
        <Acheckbox
          name={"GSTINC"}
          label={"GST INCLUDED"}
          value={formData.TvIcmDtl?.GSTINC}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="GST Amount"
          name="GST_AMT"
          readOnly={true}
          value={formData.TvIcmDtl?.GST_AMT}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Taxable Value"
          name="TOTAL_VALUE"
          readOnly={true}
          value={formData.TvIcmDtl?.TOTAL_VALUE}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Total Margin"
          name="TOTAL_MARGIN"
          readOnly={true}
          value={formData.TvIcmDtl?.TOTAL_MARGIN}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="TCS %"
          name="SALE_TCS_PERCT"
          redlabel={TcsEnable ? "*" : ""}
          value={formData.TvIcmDtl?.SALE_TCS_PERCT}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="TCS Amount"
          name="SALE_TCS"
          redlabel={TcsEnable ? "*" : ""}
          value={formData.TvIcmDtl?.SALE_TCS}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="RTO Charges "
          name="SALE_RTO"
          value={formData.TvIcmDtl?.SALE_RTO}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Insurance Amount "
          name="SALE_INS"
          value={formData.TvIcmDtl?.SALE_INS}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>

      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Extended Warranty Amount"
          name="SALE_EW"
          value={formData.TvIcmDtl?.SALE_EW}
          redlabel={EwRights ? (EwEnable ? "*" : "") : ""}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="FSC Amount"
          name="MO4"
          value={formData.TvIcmDtl?.MO4}
          redlabel={EwRights ? (EwEnable ? "*" : "") : ""}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="MGA Amount"
          name="MO1"
          value={formData.TvIcmDtl?.MO1}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="RF Cost"
          name="MO2"
          value={formData.TvIcmDtl?.MO2}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Security Fees"
          name="MO3"
          value={formData.TvIcmDtl?.MO3}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Sale Management Fees"
          name="SALE_MNGMNT_FEES"
          value={formData.TvIcmDtl?.SALE_MNGMNT_FEES}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Other Charges "
          name="SALE_OC"
          value={formData.TvIcmDtl?.SALE_OC}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Discount "
          name="SALE_DISC"
          value={formData.TvIcmDtl?.SALE_DISC}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Total Cost To Customer "
          name="TTL_CTC"
          readOnly={true}
          value={formData.TvIcmDtl?.TTL_CTC}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Net Profit & Loss"
          name="NET_PNL"
          value={formData.TvIcmDtl?.NET_PNL}
          handleInputChange={handleinput}
          readOnly={true}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>

      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="text"
          title="Remark"
          name="SALE_REMARKS"
          redlabel="*"
          value={formData?.TvIcmMst?.SALE_REMARKS}
          handleInputChange={handleinput}
          disabled={
            formData?.clickedondelivered
              ? true
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Eselect
          title="Documents Updated in DMS"
          name="DMS_DOC"
          handleInputChange={handleinput}
          option={Yn}
          initialValue={formData.TvIcmMst?.DMS_DOC?.toString()}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <EButton
          className="mt-5 lg:col-span-2 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer w-full"
          variant={"outline"}
          onClick={handleModalOkNot1}
        >
          Upload SS
        </EButton>
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <EButton
          className="mt-5 lg:col-span-2 md:col-span-12 col-span-12  w-full ml-1 mr-1 hover:cursor-pointer"
          variant={"outline"}
          onClick={handleModalOkNot}
        >
          Upload Documents
        </EButton>
      </div>

      {!formData.clickedonthenondelivered && (
        <EButton
          className="mt-5 lg:col-span-2 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
          variant={"save"}
          onClick={savesaledata}
        >
          save
        </EButton>
      )}
      {formData.clickedonthenondelivered && (
        <EButton
          disabled={
            formData?.clickedondelivered
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == null
              ? false
              : formData?.TvIcmMst?.Appr_1_Stat == 0
              ? false
              : true
          }
          className="mt-5 lg:col-span-2 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
          variant={"update"}
          onClick={updateSale}
        >
          update
        </EButton>
      )}

      <div className="col-span-12 ">
        <Simpaletable columns={columns} height={"200px"} data={tabledata} />
      </div>
      <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
        <DialogContent className="w-[1600px] h-[420px] p-4">
          <DialogHeader>
            Transfer Documents
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="flex justify-between w-full">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="grid grid-cols-1 m-2 w-full">
                    <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                      <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                        {imageSrc[index] ? (
                          <Image
                            width={80}
                            height={80}
                            src={imageSrc[index]!}
                            alt="Uploaded Images"
                            className="w-full h-full object-fill rounded-lg"
                          />
                        ) : (
                          <span className="flex flex-col items-center text-gray-500 dark:text-gray-400">
                            <svg
                              className="w-9 h-9 text-gray-800 dark:text-white text-save"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                fillRule="evenodd"
                                d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="mt-2 text-b600">
                              {index === 0
                                ? "Driving Liscence"
                                : index == 1
                                ? "Customer Id Proof"
                                : index == 2
                                ? "Insurance Policy"
                                : index === 3
                                ? "Car Papers"
                                : index == 4
                                ? "Survey Report"
                                : ""}{" "}
                              (Image)
                            </span>
                          </span>
                        )}
                        <input
                          type="file"
                          className="hidden"
                          name="images"
                          accept="image/png, image/jpeg, image/jpg"
                          onChange={(event) => handleFileChange(event, index)}
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
              {formData.clickedonthenondelivered && (
                <EButton
                  disabled={
                    formData?.clickedondelivered
                      ? false
                      : formData?.TvIcmMst?.Appr_1_Stat == null
                      ? false
                      : formData?.TvIcmMst?.Appr_1_Stat == 0
                      ? false
                      : true
                  }
                  className="mt-5 lg:col-span-2 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
                  variant={"update"}
                  onClick={updateSale}
                >
                  Upload
                </EButton>
              )}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isModalVisible1} onOpenChange={handleModalOk1}>
        <DialogContent className="w-[400px] h-[420px] p-4">
          <DialogHeader>
            DMS Upload ScreenShot
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="flex justify-between w-full">
                {[3].map((index) => (
                  <div key={index} className="grid grid-cols-1 m-2 w-full">
                    <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                      <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                        {imageSrc[index] ? (
                          <Image
                            width={80}
                            height={80}
                            src={imageSrc[index]!}
                            alt="Uploaded Images"
                            className="w-full h-full object-fill rounded-lg"
                          />
                        ) : (
                          <span className="flex flex-col items-center text-gray-500 dark:text-gray-400">
                            <svg
                              className="w-9 h-9 text-gray-800 dark:text-white text-save"
                              aria-hidden="true"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                fillRule="evenodd"
                                d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="mt-2 text-b600">
                              {index === 0
                                ? "Driving Liscence"
                                : index == 1
                                ? "Customer Id Proof"
                                : index == 2
                                ? "Insurance Policy"
                                : index === 3
                                ? "Car Papers"
                                : index == 4
                                ? "Survey Report"
                                : ""}{" "}
                              (Image)
                            </span>
                          </span>
                        )}
                        <input
                          type="file"
                          className="hidden"
                          name="images"
                          accept="image/png, image/jpeg, image/jpg"
                          onChange={(event) => handleFileChange(event, index)}
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
              {formData.clickedonthenondelivered && (
                <EButton
                  disabled={
                    formData?.clickedondelivered
                      ? false
                      : formData?.TvIcmMst?.Appr_1_Stat == null
                      ? false
                      : formData?.TvIcmMst?.Appr_1_Stat == 0
                      ? false
                      : true
                  }
                  className="mt-5 lg:col-span-2 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
                  variant={"update"}
                  onClick={updateSale}
                >
                  Upload
                </EButton>
              )}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};
export default Offerform;
