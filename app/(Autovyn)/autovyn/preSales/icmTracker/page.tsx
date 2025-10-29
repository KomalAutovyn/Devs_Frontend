"use client";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { EButton } from "@/components/atoms/Ebutton";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import FileViewer from "../../insurance/insurance/_FileViewer";
import { HandleSaveEMPloyeded, FindMasters } from "@/action/EmpDed";
import { FaClipboardCheck, FaRegFileAlt, FaRegFilePdf } from "react-icons/fa";
import { useRouter, useSearchParams } from "next/navigation";
import Simpaletable from "@/components/Templates/simpaltable";
import Fselect from "@/components/atoms/Fselect";

import ATextArea from "@/components/atoms/textArea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import XsTitle from "@/components/atoms/xsTitle";
import LottieAnimation from "@/components/atoms/LottieAnimation";
import { LuRefreshCcwDot } from "react-icons/lu";
import LottieAnimationReject from "@/components/atoms/LottieAnimationReject";
import LottieAnimationpending from "@/components/atoms/LottieAnimationpending";
import StatusBar from "@/components/atoms/StatusBar";
import TableComponent from "@/components/atoms/DynamicTable";
import CaptureImages from "@/components/atoms/CaptureImages";

import ImageAntd from "@/components/atoms/imageAntd";
import Acheckbox from "@/components/atoms/Checkbox";
import DataTable from "@/components/Templates/reactTable";
function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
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
export default function Page() {
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const UTDID = searchParams.get("UTD");
  const [formData1, setFormData1] = useState({});
  const [tableData, setTableData] = useState([{}]);
  const [tabledata1, setTabledata1] = useState([]);
   const [empcode, setEmpcode] = useState([]);
   const [Empcode, setempcode] = useState([]);
   const [isBookingDataFetched, setIsBookingDataFetched] = useState(false);
   const [isChassisData, setIsChassisData] = useState(false);

  const columns1 = [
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
  const [formData, setFormData] = useState({
    UTD: "",
    BOOKING_ID: "",
    BOOKING_DATE: "",
    DSE_DATE: new Date().toISOString().split('T')[0],
    MODEL_VAR: "",
    MODEL_COL: "",
    CUST_NAME: "",
    MOD_NAME: "",
    CUST_ID: "",
    VIN: "",
    Insurance_Mobile: "",
    ALOT_CHAS: "",
    ENG_NO: "",
    ALOT_MOD_VAR: "",
    ALOT_COLOR: "",
    SALE_INV: "",
    SALE_INV_AMT: "",
    MSR_NO: "",
    MSR_AMT: "",
    EW_NO: "",
    EW_AMT: "",
    CCP_NO: "",
    CCP_AMT: "",
    FASTAG_NO: "",
    FASTAG_AMT: "",
    INS_COMP: "",
    INC_POLICY_NO: "",
    INC_POLICY_AMT: "",
    INC_POLICY_DATE: "",
    MGA_YN: "",
    MGA_12:"",
    MGA_PROM_AMT: "",
    MGA_TABLE_DATA: tableData,
    MGA_TOTAL_AMT: "",
    FIN_NAME: "",
    FIN_TYPE: "",
    FIN_AMT: "",
    GP_SEQ: "",
    OLD_CAR_CUST: "",
    OLD_CAR_REG_NO: "",
    OLD_CAR_PUR_COST: "",
    EXCH_BONUS: "",
    DSE_FLAG: "",
    RTO_DATE: "",
    RTO_AMOUNT: "",
   
    
    EDP_FLAG: "",
    TV_FLAG: "",
    INSU_FLAG: "",
    MGA_FLAG: "",
    FIN_FLAG: "",
    ACNT_FLAG: "",
    RTO_FLAG:"",
    QM_FLAG: "",
    VER_REM: "",
    EXCH_YN: "",
    EXP_DOWN_PYMT: "",
    EXP_FIN_NAME: "",
    EXP_DEL_DATE: "",
    DSE_REM: "",
    DocketVerified: "",
    EXP_FIN_AMT: "",
    Insurance_Document: "",
    MGA_Document: "",
    Deal_Document: "",
    RTO_Document: "",
    Financiar_Document: "",
    EmpCode: user?.EMPCODE,
    RtoNocCheck: false,
    BankNocCheck: false,
    CustIdCheck: false,
    OldCarInsuCheck: false,
    OldCarRcCheck: false,
    EMP_CODE: "",
    EMP_NAME: "",
    BRANCH: "",
    QCM_DATE: "",
    a: [],
    Created_by: user?.name,
    Id: user?.id,
    LOC_CODE: user?.branch,
  });
  const { toast } = useToast();
  const columnsShow = ["MGA Name", "Quantity", "Rate"];
  const columns = ["MGA_NAME", "QUANTITY", "RATE"];
  const constraints = {
    MGA_NAME: {
      type: "TEXT",
      required: true,
      disabled: user?.role1.includes("4.1.5") ? false : true,
    },
    QUANTITY: {
      type: "NUMBER",
      required: true,
      disabled: user?.role1.includes("4.1.5") ? false : true,
    },
    RATE: {
      type: "NUMBER",
      required: true,
      disabled: user?.role1.includes("4.1.5") ? false : true,
    },
  };
  const [insComp, setinsComp] = useState([]);
  const [Financiers, setFinanciers] = useState([]);
  const [Bookings, setBookings] = useState([]);
  const [OldCarSellers, setOldCarSellers] = useState([]);
  const [SliderImages, setSliderImages] = useState([]);
  const [windowshow, setWindowshow] = useState(false);
  const [windowshow1, setWindowshow1] = useState(false);
  const [windowshow2, setWindowshow2] = useState(false);
  const [windowshow3, setWindowshow3] = useState(false);
  const [windowshow4, setWindowshow4] = useState(false);
  const [windowshow5, setWindowshow5] = useState(false);
  const [windowshow6, setWindowshow6] = useState(false);
  const [windowshow7, setWindowshow7] = useState(false);
  const [windowshow8, setWindowshow8] = useState(false);
  const [isDialogOpen4, setIsDialogOpen4] = useState(false);
  const [isDialogOpen5, setIsDialogOpen5] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [sign, setSign] = useState("+");
  const [sign1, setSign1] = useState("+");
  const [sign2, setSign2] = useState("+");
  const [sign3, setSign3] = useState("+");
  const [sign4, setSign4] = useState("+");
  const [sign5, setSign5] = useState("+");
  const [sign6, setSign6] = useState("+");
  const [sign7, setSign7] = useState("+");
  const [sign8, setSign8] = useState("+");
  const [isClicked, setIsClicked] = useState(false);
  const [UTD, setUTD] = useState(null);
  const [isClicked1, setIsClicked1] = useState(false);
  const [imageSrc, setImageSrc] = useState<(string | null)[]>(
    Array().fill(null)
  );
  const [imageSrc1, setImageSrc1] = useState<(string | null)[]>(
    Array().fill(null)
  );
  const [imageFiles, setImageFiles] = useState<(File | null)[]>(
    Array().fill(null)
  );
  const windowbutton = () => {
    setWindowshow(!windowshow);
    if (windowshow == false) {
      setSign("-");
    } else {
      setSign("+");
    }
  };
  const windowbutton1 = async () => {
    setWindowshow1(!windowshow1);
    if (windowshow1 == false) {
      await data();
      setSign1("-");
    } else {
      setSign1("+");
    }
  };
  const windowbutton2 = () => {
    setWindowshow2(!windowshow2);
    if (windowshow2 == false) {
      setSign2("-");
    } else {
      setSign2("+");
    }
  };
  const windowbutton3 = () => {
    setWindowshow3(!windowshow3);
    if (windowshow3 == false) {
      setSign3("-");
    } else {
      setSign3("+");
    }
  };
  const windowbutton4 = () => {
    setWindowshow4(!windowshow4);
    if (windowshow4 == false) {
      setSign4("-");
    } else {
      setSign4("+");
    }
  };
  const windowbutton5 = async () => {
    setWindowshow5(!windowshow5);
    if (windowshow5 == false) {
      await data();
      setSign5("-");
    } else {
      setSign5("+");
    }
  };
  const windowbutton6 = () => {
    setWindowshow6(!windowshow6);
    if (windowshow6 == false) {
      setSign6("-");
    } else {
      setSign6("+");
    }
  };
  const windowbutton7 = () => {
    setWindowshow7(!windowshow7);
    if (windowshow7 == false) {
      setSign7("-");
    } else {
      setSign7("+");
    }
  };
 const windowbutton8 = () => {
    setWindowshow8(!windowshow8);
    if (windowshow8 == false) {
      setSign8("-");
    } else {
      setSign8("+");
    }
  };

  const option1 = [
    { value: "DSE_FLAG", label: "DSE" },
    { value: "EDP_FLAG", label: "EDP" },
    { value: "TV_FLAG", label: "TV" },
    { value: "INSU_FLAG", label: "Insurance" },
    { value: "MGA_FLAG", label: "MGA" },
    { value: "FIN_FLAG", label: "Finance" },
    { value: "ACNT_FLAG", label: "Accounts" },
    { value: "RTO_FLAG", label: "RTO" },
    { value: "QM_FLAG", label: "QM" },
  ];

 const rearrangedSteps = option1.sort((a, b) => {
  const flagA = formData[a.value];
  const flagB = formData[b.value];
  
  // Check if the flags are set to 1, so the sorted order reflects that
  if (flagA === 1 && flagB !== 1) return -1;
  if (flagA !== 1 && flagB === 1) return 1;

 

  return 0;
});


let currentStep = -1;
option1.forEach((option, index) => {
  if (formData[option.value] === 1 && currentStep < index) {
    currentStep = index;
  }
});



  
  const YN = [
    {
      value: "Yes",
      label: "Yes",
    },
    {
      value: "No",
      label: "No",
    },
  ];
  const FinType = [
    {
      value: "In-House",
      label: "In-House",
    },
    {
      value: "Self",
      label: "Self",
    },
    {
      value: "Cash",
      label: "Cash",
    },
  ];

  const validateForm = () => {
    let isValid = true;
    const mandatoryFields = document.querySelectorAll("input[required]");
    mandatoryFields.forEach((input) => {
      if (!input.value) {
        isValid = false;
        const fieldName = input.previousSibling.textContent.trim();
        showSideAlert(`${fieldName} is Mandatory`, "error");
      }
    });
    return isValid;
  };

  const [services, setServices] = useState([
    {
      MGA_Name: null,
      MGA_12: null,
      Quantity: null,
      Rate: null,
      Created_By: user?.name,
    },
  ]);

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (name === "CUST_ID") {
      console.log("aasas");
      // Clear the previous debounce timer
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      // Set a new debounce timer for the specific input
      debounceTimer.current = setTimeout(() => {
        FetchBookingId(value);
      }, 500);
    }
  };
  const formatDate = (dateString: string) => {
    if (dateString) {
      const date = new Date(dateString);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    } else {
      return null;
    }
  };

  const EntryView = async (UTD) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/IcmTrackerView`,
        {
          UTD,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      const bookingId = result.data.BookingId?.BOOKING_ID || null;
      const custId = result.data.BscData[0]?.CUST_ID;

      if (custId) {
        const bookingData = await FetchBookingId(custId); // Call FetchBookingId with await

        // If the fetched bookings contain the bookingId, set it in formData
        const isValidBookingId = bookingData.some(
          (booking) => booking.value === bookingId
        );

        setFormData((prevFormData) => ({
          ...prevFormData,
          ...result.data.BscData[0],
          BOOKING_ID: isValidBookingId ? bookingId : null,
          DSE_DATE:result.data.BscData[0].DSE_DATE_ONLY,
          RTO_DATE:result.data.BscData[0].RTO_DATE_ONLY,
           QCM_DATE:result.data.BscData[0].QCM_DATE_ONLY,
           INC_POLICY_DATE:result.data.BscData[0].INC_POLICY_DATE_ONLY,
        }));
      } else {
        setFormData((prevFormData) => ({
          ...prevFormData,
          ...result.data.BscData[0],
        }));
      }

      setServices(result.data.MgaDtlData);
      setUTD(result.data.BscData[0]?.UTD || null);
      setFormData1((prevFormData) => ({
        ...prevFormData,
        images: result.data.images || [],
      }));
      setSliderImages(result.data.images1 || []);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = event.target.files?.[0];
    console.log(file, "file");
    if (file) {
      const newImageFiles = [...imageFiles];
      newImageFiles[index] = file;
      setImageFiles(newImageFiles);
      console.log(newImageFiles, "newImageFiles");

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
    if (formData1?.images) {
      // Initialize arrays
      const initialImageSrc = [];
      const initialImageSrc1 = [];

      formData1.images.forEach((image) => {
        if (image.path && image.SRNO) {
          initialImageSrc[
            image.SRNO - 1
          ] = `https://erp.autovyn.com/backend/fetch?filePath=${image.path}`;
        }
      });

      // Update state only once after loop finishes
      setImageSrc(initialImageSrc);
      setImageSrc1(initialImageSrc1);
    }
  }, [formData1?.images]);

  useEffect(() => {
    setFormData1((prevRow) => ({
      ...prevRow,
      ImgSourseArray: imageFiles,
    }));
  }, [imageFiles, setFormData1]);

  const fetchData = async () => {
    setIsClicked(true);
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/icmTracker/FindMastericmTracker`,
      {
        LOC_CODE: formData.LOC_CODE,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    setIsClicked(false);
    setinsComp(response.data?.data.IncComp);
    setFinanciers(response.data?.data.Financiers);
    setOldCarSellers(response.data?.data.OldCarSellers);
  };

  const FetchBookingId = async (value) => {
    // setIsClicked(true);
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/icmTracker/FetchBookingId`,
      {
        LOC_CODE: formData.LOC_CODE,
        CUST_ID: value,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    console.log(response);
    // setIsClicked(false);

    const bookingData = response.data?.data[0].map((item) => ({
      value: item.TRANS_ID, // Set the TRANS_ID as the value
      label: item.TRANS_ID, // You can display the same as the label or customize it
    }));

    // Setting the extracted data into the state
    setBookings(bookingData);
    return bookingData;
  };

  useEffect(() => {
    fetchData();
    if (UTDID) {
      EntryView(UTDID);
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.delete("UTD");
      window.history.replaceState(null, "", `${window.location.pathname}`);
    }
  }, []);

  const handlesave = async () => {
    console.log(formData, "formData");
    if (!formData?.Deal_Document) {
      showSideAlert("Deal Document is Mandatory", "warning");
      return;
    }
    if (!validateForm()) {
      return;
    }
    try {
      const formData2 = new FormData();
      formData2.append("formData", JSON.stringify(formData));

      if (formData1?.ImgSourseArray) {
        formData1.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append(
              [
                "DealDocument",
                "InvoiceDoc",
                "MsrDoc",
                "EwDoc",
                "CcpDoc",
                "FastagDoc",
                "InsuDoc",
                "FinDoc",
                "GatePass",
                "OldCarRc",
                "OldCarInsu",
                "CustId",
                "RtoNoc",
                "BankNoc",
                "RTODocument",
              ][index],
              file
            );
          }
        });

        if (formData.a) {
          formData.a.forEach((value, key) => {
            formData2.append(key, value);
          });
        }
      }

      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/FirstSave`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setIsDisabled(true);

      ResetData();
      setUTD(response.data.UTD);
      EntryView(response.data.UTD);
      setIsClicked(false);
      showSideAlert("Entry Saved", "success");
      console.log(response);
    } catch (e) {
      setIsClicked(false);
      console.log(e);
      showSideAlert(e?.response?.data?.message, "warning");
    }
  };

  const handleUpdate = async (UserFlag) => {
    if (!validateForm()) {
      return;
    }
    if (UserFlag == "MGA_FLAG") {
      if (formData.MGA_PROM_AMT && formData.MGA_TOTAL_AMT) {
        if (formData.MGA_PROM_AMT > formData.MGA_TOTAL_AMT) {
          showSideAlert(
            "Your Total Amount is Still Less than Promised Amount",
            "success"
          );

          // Wait for 2 seconds
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }
      }
    }

    try {
      const formData2 = new FormData();
      formData2.append("formData", JSON.stringify(formData));
      formData2.append("UserFlag", UserFlag);
      formData2.append(
        "UserFlagCode",
        UserFlag == "DSE_FLAG"
          ? "DSE_CODE"
          : UserFlag == "EDP_FLAG"
          ? "EDP_CODE"
          : UserFlag == "TV_FLAG"
          ? "TV_CODE"
          : UserFlag == "INSU_FLAG"
          ? "INSU_CODE"
          : UserFlag == "TV_FLAG"
          ? "TV_CODE"
          : UserFlag == "MGA_FLAG"
          ? "MGA_CODE"
          :UserFlag == "FIN_FLAG"
          ? "FIN_CODE"
          : UserFlag == "ACNT_FLAG"
          ? "ACNT_CODE"
          : UserFlag == "RTO_FLAG"
          ? "RTO_CODE"
          : UserFlag == "QM_FLAG"
          ? "QM_CODE"
          : ""
      );
      if (formData1?.ImgSourseArray) {
        formData1.ImgSourseArray.forEach((file, index) => {
          if (file) {
            formData2.append(
              [
                "DealDocument",
                "InvoiceDoc",
                "MsrDoc",
                "EwDoc",
                "CcpDoc",
                "FastagDoc",
                "InsuDoc",
                "FinDoc",
                "GatePass",
                "OldCarRc",
                "OldCarInsu",
                "CustId",
                "RtoNoc",
                "BankNoc",
                "RTODocument"
              ][index],
              file
            );
          }
        });
        console.log(formData, "formData");
        if (formData.a) {
          formData.a.forEach((value, key) => {
            formData2.append(key, value);
          });
        }
      }
      console.log(formData.a, "formData.a");

      formData2.append("services", JSON.stringify(services));

      console.log(formData2, "wded");
      console.log(services, "formData2");
      // setIsClicked(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/DocketUpdate`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      // setIsClicked(false);
      ResetData();
      setUTD(response.data.UTD);
      EntryView(response.data.UTD);
      showSideAlert("Data Updated..!", "success");
    } catch (e) {
      setIsClicked(false);
      EntryView(e?.response.data.UTD);
      showSideAlert(e?.response?.data?.message, "warning");
    }
  };

  const handlePrevData = async () => {
    console.log(Bookings, "lakddjsj");
    try {
      setIsClicked(true);
      setIsClicked1(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/findBookingData`,
        {
          multi_loc: user?.branch,
          BOOKING_ID: formData.BOOKING_ID,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setFormData((prevData) => ({
        ...prevData,
        BOOKING_DATE: response.data.BscData[0]
          ? response.data.BscData[0][0]?.Trans_Date
          : "",
        MODEL_VAR: response.data.BscData[0]
          ? response.data.BscData[0][0]?.Modl_Name
          : "",
        MODEL_COL: response.data.BscData[0]
          ? response.data.BscData[0][0]?.Color
          : "",
        CUST_NAME: response.data.BscData[0]
          ? response.data.BscData[0][0]?.Cust_Name
          : "",
        CUST_MOB: response.data.BscData[0]
          ? response.data.BscData[0][0]?.MobileNo
          : "",
        ALOT_CHAS: response.data.BscData[0]
          ? response.data.BscData[0][0]?.ChasNo
          : "",
        ENG_NO: response.data.BscData[0]
          ? response.data.BscData[0][0]?.ENgineNo
          : "",
        ALOT_COLOR: response.data.BscData[0]
          ? response.data.BscData[0][0]?.ColourName
          : "",
        ALOT_MOD_VAR: response.data.BscData[0]
          ? response.data.BscData[0][0]?.ModelName
          : "",
      }));
      setIsClicked(false);
      setIsClicked1(false);
      setIsBookingDataFetched(true);
      showSideAlert(response.data.message, "success");
    } catch (error) {
      setIsClicked(false);
      setIsClicked1(false);
      ResetData();
      showSideAlert(error?.response.data.message, "error");
    }
  };

  const handleAllData = async () => {

    if (!formData.VIN || !formData.ALOT_CHAS) {
    showSideAlert("Please enter both VIN and Allotted Chassis", "error");
    return; // stop execution if either is missing
  }

    try {
      setIsClicked(true);
      setIsClicked1(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/FindAllDataByChassis`,
        {
          multi_loc: user?.branch,
          ALOT_CHAS: formData.ALOT_CHAS,
          VIN: formData.VIN,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response, "response");
      setFormData((prevData) => ({
        ...prevData,
        ENG_NO: response.data.DocketData[0]
          ? response.data.DocketData[0]?.ENGINE_NUM
          : "",
        ALOT_MOD_VAR: response.data.DocketData[0]
          ? response.data.DocketData[0]?.varient
          : "",
        ALOT_COLOR: response.data.DocketData[0]
          ? response.data.DocketData[0]?.clour
          : "",
        SALE_INV: response.data.DocketData[0]
          ? response.data.DocketData[0]?.VS_INV_NO
          : "",
        SALE_INV_AMT: response.data.DocketData[0]
          ? response.data.DocketData[0]?.VS_INV_AMT
          : "",
        EW_NO: response.data.DocketData[0]
          ? response.data.DocketData[0]?.EW_INV_NO
          : "",
        EW_AMT: response.data.DocketData[0]
          ? response.data.DocketData[0]?.EW_INV_AMT
          : "",
        CCP_NO: response.data.DocketData[0]
          ? response.data.DocketData[0]?.CCP_INV_NO
          : "",
        CCP_AMT: response.data.DocketData[0]
          ? response.data.DocketData[0]?.CCP_INV_AMT
          : "",
        GP_SEQ: response.data.LedgMst[0]
          ? response.data.LedgMst[0]?.GP_Seq
          : "",
      }));
      setIsClicked(false);
      setIsClicked1(false);
       setIsChassisData(true)
      showSideAlert(response.data.message, "success");
    } catch (error) {
      setIsClicked(false);
      setIsClicked1(false);
      ResetData();
      showSideAlert(error?.response.data.message, "error");
    }
  };

  const VerifyDocket = async () => {
    if (!formData.VER_REM || formData.VER_REM.trim() === "") {
    showSideAlert("Please enter a remark before verifying the docket.", "error");
    return;
  }
    try {
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/VerifyDocket`,
        {
          VER_CODE: user?.id,
          VER_REM: formData.VER_REM,
          UTD: formData.UTD,
          QM_CODE: user?.id,
          QCM_DATE: formData.QCM_DATE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsClicked(false);
      EntryView(formData?.UTD);
      showSideAlert(response.data.Message, "success");
    } catch (error) {
      setIsClicked(false);

      showSideAlert(error?.response.data.message, "error");
    }
  };

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      MGA_TABLE_DATA: tableData,
    }));
  }, [tableData]);

  const ResetData = () => {
    setFormData({
      UTD: "",
      BOOKING_ID: "",
      BOOKING_DATE: "",
      DATE: "",
      MODEL_VAR: "",
      MODEL_COL: "",
      CUST_NAME: "",
      MOD_NAME: "",
      Insurance_Mobile: "",
      CUST_MOB: "",
      CUST_ID: "",
      ALOT_CHAS: "",
      ENG_NO: "",
      ALOT_MOD_VAR: "",
      ALOT_COLOR: "",
      SALE_INV: "",
      SALE_INV_AMT: "",
      MSR_NO: "",
      MSR_AMT: "",
      EW_NO: "",
      EW_AMT: "",
      CCP_NO: "",
      CCP_AMT: "",
      FASTAG_NO: "",
      FASTAG_AMT: "",
      INS_COMP: "",
      INC_POLICY_NO: "",
      INC_POLICY_AMT: "",
      INC_POLICY_DATE: "",
      MGA_YN: "",
      MGA_12:"",
      MGA_PROM_AMT: "",
      MGA_TABLE_DATA: tableData,
      MGA_TOTAL_AMT: "",
      FIN_NAME: "",
      FIN_TYPE: "",
      FIN_AMT: "",
      GP_SEQ: "",
      OLD_CAR_CUST: "",
      OLD_CAR_REG_NO: "",
      OLD_CAR_PUR_COST: "",
      EXCH_BONUS: "",
      DSE_FLAG: "",
     
      EDP_FLAG: "",
      TV_FLAG: "",
      INSU_FLAG: "",
      MGA_FLAG: "",
      FIN_FLAG: "",
      ACNT_FLAG: "",
      RTO_FLAG: "",
      QM_FLAG: "",
      
      VER_REM: "",
      EXCH_YN: "",
      EXP_DOWN_PYMT: "",
      EXP_FIN_NAME: "",
      EXP_DEL_DATE: "",
      DSE_REM: "",
      DocketVerified: "",
      EXP_FIN_AMT: "",
      RtoNocCheck: false,
      BankNocCheck: false,
      CustIdCheck: false,
      OldCarInsuCheck: false,
      OldCarRcCheck: false,
      
      a: [],
      Created_by: user?.name,
      Id: user?.id,
      LOC_CODE: user?.branch,
    });
    setUTD(null);
    fetchData();
  };
  const model3 = () => {
    setIsDialogOpen4(true);
  };
  const model4 = async () => {
    await data();
    setIsDialogOpen5(true);
  };

  const data = async () => {
    try {
      setIsClicked(true);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/GetReceipts`,
        {
          multi_loc: user?.branch,
          BOOKING_ID: formData?.BOOKING_ID,
          SALE_INV: formData?.SALE_INV,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "uhhu");
      setTabledata1(result.data?.Receipts[0] ? result.data?.Receipts[0] : []);
      // setFormData((prevData) => ({
      //   ...prevData,
      //   GP_SEQ: result.data?.GpSeq ? result.data?.GpSeq : "",
      //   SALE_INV: result.data?.InvNo ? result.data?.InvNo : "",
      // }));
      setIsClicked(false);

      let totalAmount = 0;
      if (result.data?.Receipts?.length > 0) {
        result.data.Receipts.forEach((row) => {
          totalAmount += parseFloat(row?.Post_Amt || 0); // Ensure Post_Amt exists and is a number
        });
        console.log("Total Amount:", totalAmount);
      }
    } catch (error) {
      setIsClicked(false);

      console.error("An error occurred:", error);
    }
  };

  const calculateTotal = (updatedServices) => {
    let totalAmount = 0;

    // Sum the Rate for all rows
    updatedServices.forEach((service) => {
      const rate = parseFloat(service.Rate);
      if (!isNaN(rate)) {
        totalAmount += rate;
      }
    });

    // Update the total amount in formData
    setFormData((prevData) => ({
      ...prevData,
      MGA_TOTAL_AMT: totalAmount.toFixed(2), // Format the amount as needed
    }));
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedServices = [...services];
    updatedServices[index] = {
      ...updatedServices[index],
      [name]: value,
    };
    setServices(updatedServices);
    calculateTotal(updatedServices);
  };

  const addRow = () => {
    setServices([
      ...services,
      {
        MGA_Name: "",
        Quantity: "",
        Rate: "",
        Created_By: user?.name,
      },
    ]);
  };
  const removeRow = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setServices(newServices);
    calculateTotal(newServices);
  };

  const [dates, setDates] = useState({
    Image: null,
  });

  const handleFileChange2 = async (event, quotationNumber) => {
    const file = event.target.files[0];

    // Map quotation numbers to formData keys
    const fileKeyMap = {
      1: "Insurance_Document",
      2: "MGA_Document",
      3: "Financiar_Document",
      4: "Deal_Document",
      5: "RTO_Document",
    };

    const documentNames = {
      1: "Insurance Document",
      2: "MGA Document",
      3: "Financiar Document",
      4: "Deal Document",
      5: "RTO Document",
    };

    const fileKey = fileKeyMap[quotationNumber];

    if (!file) return;

    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", formData.BOOKING_ID);
      formdata1.append("name", user?.name);
      formdata1.append("Image", file);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/icmTracker/uploadeddocument`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      // Update the respective document field in formData
      setFormData((prevData) => ({
        ...prevData,
        [fileKey]: result.data,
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


 

  const initaldata = {
    
    EMP_NAME: null,
    
   
  };

  const [misdata, setMiscdata] = useState({
    EMP_NAME: null,
  });
   const handleMispunchData = (name, value) => {
    if (name === "EMP_NAME") {
      const selectedEmp = Empcode.find(EMP_CODE => EMP_CODE.value === value);
      if (selectedEmp) {
        setFormData((prev) => ({
          ...prev,
          EMP_NAME: value,
          EMP_CODE: selectedEmp.value,
          BRANCH: selectedEmp.branch || "", // fallback if null
        }));
      }
    }
  
    setMiscdata((prevData) => ({ ...prevData, [name]: value }));
  };
  
    useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await axios.post(
              `${process.env.NEXT_PUBLIC_URL}/users/findEmployee`,
              {
                branch: user?.branch,
              },
              {
                headers: {
                  compcode: user?.Comp_Code,name:user?.name,
                },
              }
            );
            console.log("Employee List Response:", response.data?.data); // Add this
            setempcode(response.data?.data);
            console.log(response.data?.data,"hhh")
          } catch (err) {
            console.log(err);
          }
        };
        fetchData();
      }, []);

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-12">
        <div className="p-2">
          <div className="animate-pulse-2s  rounded-t bg-white dark:bg-dark mb-0 px-6 w-full ">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="flex gap-x-2 uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                <FaClipboardCheck size={30} className="" title="Presale" />
                New Vehicle Delivery Tracker
              </h1>
              <div className="flex">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
          <div className="flex justify-between uppercase rounded-lg text-xs font-bold p-1 mt-7">
            <StatusBar
              steps={rearrangedSteps}
              currentStep={currentStep}
              showLabel={true}
            />
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton}
                  className="mr-2 mt-1"
                >
                  {sign}
                </EButton>
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  DSE Section
                  
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"save"}
                  onClick={handlesave}
                  disabled={
                    !user?.role1.includes("4.1.1") ? true : UTD ? true : false
                  }
                >
                  Save
                </Button>
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("DSE_FLAG")}
                  // disabled={!UTD}
                 disabled={!UTD || !user?.role1?.includes("4.1.1")}

                  
                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow ? "max-h-[1500px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full p-2">
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">

                <div className="col-span-12 md:col-span-3">
  <div className="p-1">
    <Ainput
      title={" DSE Date"}
      type={"date"}
      name={"DSE_DATE"}
      value={formData.DSE_DATE}
      handleInputChange={handleInputChange}
      disabled
      
    />
  </div>
</div>

                  <div className="col-span-10 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Customer Id"}
                        type={"text"}
                        name={"CUST_ID"}
                        value={formData.CUST_ID}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                        required={true}
                        onKeyDown={(e) => {
                          if (e.key === "Tab") {
                            handlePrevData();
                          }
                        }}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-10 md:col-span-2">
                    <div className="p-1">
                      {/* <Ainput
                        title={"Booking Id"}
                        type={"text"}
                        name={"BOOKING_ID"}
                        value={formData.BOOKING_ID}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                        required={true}
                        onKeyDown={(e) => {
                          if (e.key === "Tab") {
                            handlePrevData();
                          }
                        }}
                        disabled={!user?.role1.includes("4.1.1")}
                      /> */}
                      <Eselect
                        title={"Booking Id"}
                        name={"BOOKING_ID"}
                        option={Bookings}
                        h={9}
                        initialValue={formData.BOOKING_ID?.toString()}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>
                  <div className="flex items-center col-span-1">
                    <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                      <LuRefreshCcwDot
                        className={`h-5 w-full mt-2 ${
                          isClicked1 ? "animate-spin" : ""
                        }`}
                        onClick={handlePrevData}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Booking Date"}
                        type={"date"}
                        name={"BOOKING_DATE"}
                        value={formatDate(formData.BOOKING_DATE)}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")|| isBookingDataFetched}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Eselect
                        title={"Exchange(Y/N)"}
                        name={"EXCH_YN"}
                        initialValue={formData.EXCH_YN}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                        option={YN}
                        h={9}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Eselect
                        title={"Expected Financier Name"}
                        name={"EXP_FIN_NAME"}
                        option={Financiers}
                        h={9}
                        initialValue={formData.EXP_FIN_NAME?.toString()}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Model Variant"}
                        type={"text"}
                        name={"MODEL_VAR"}
                        value={formData.MODEL_VAR}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")|| isBookingDataFetched}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Model Colour"}
                        type={"text"}
                        name={"MODEL_COL"}
                        value={formData.MODEL_COL}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")|| isBookingDataFetched}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Customer Name"}
                        type={"text"}
                        name={"CUST_NAME"}
                        value={formData.CUST_NAME}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Customer Mobile No."}
                        type={"text"}
                        name={"CUST_MOB"}
                        value={formData.CUST_MOB}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")|| isBookingDataFetched}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Expected Delivery Date"}
                        type={"date"}
                        name={"EXP_DEL_DATE"}
                        redlabel="*"
                        required={true}
                        value={formatDate(formData.EXP_DEL_DATE)}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Expected Down Payment"}
                        type={"number"}
                        name={"EXP_DOWN_PYMT"}
                        value={formData.EXP_DOWN_PYMT}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Expected Finance Amount"}
                        type={"number"}
                        name={"EXP_FIN_AMT"}
                        value={formData.EXP_FIN_AMT}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>

                  {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("Deal");
                        setIsDialogOpen2(true);
                        setIndex(0);
                      }}
                    >
                      Upload Deal Document
                    </Button>
                  </div> */}

                  {/* <div className="col-span-12 md:col-span-3">
                    <div className="p-1 ">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={0}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.1")}
                        AltText="Deal Document"
                      />
                    </div>
                  </div> */}

                  <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
                    <label className="flex   capitalize text-xs font-bold mb-1">
                      Add Deal Document
                    </label>
                    <input
                      id="imageInput4"
                      type="file"
                      title="upload Document"
                      name="uploadDoc"
                      disabled={!user?.role1.includes("4.1.1")}
                      onChange={(event) => handleFileChange2(event, 4)}
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>
                  {formData?.Deal_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Deal_Document}`}
                      />
                    </div>
                  )}

                  <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
                    <label className="flex   capitalize text-xs font-bold mb-1">
                      Add Insurance Plan
                    </label>
                    <input
                      id="imageInput1"
                      type="file"
                      title="upload Document"
                      name="uploadDoc"
                      disabled={!user?.role1.includes("4.1.1")}
                      onChange={(event) => handleFileChange2(event, 1)}
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>
                  {formData?.Insurance_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Insurance_Document}`}
                      />
                    </div>
                  )}

                  <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
                    <label className="flex   capitalize text-xs font-bold mb-1">
                      Add MGA Plan
                    </label>
                    <input
                      id="imageInput2"
                      type="file"
                      title="upload Document"
                      name="uploadDoc"
                      disabled={!user?.role1.includes("4.1.1")}
                      onChange={(event) => handleFileChange2(event, 2)}
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>

                  {formData?.MGA_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.MGA_Document}`}
                      />
                    </div>
                  )}

                  <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
                    <label className="flex   capitalize text-xs font-bold mb-1">
                      Add Financiar Plan
                    </label>
                    <input
                      id="imageInput3"
                      type="file"
                      title="upload Document"
                      disabled={!user?.role1.includes("4.1.1")}
                      name="uploadDoc"
                      onChange={(event) => handleFileChange2(event, 3)}
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>

                  {formData?.Financiar_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Financiar_Document}`}
                      />
                    </div>
                  )}

                  <div className="col-span-12 md:col-span-4">
                    <div className="p-1">
                      <ATextArea
                        title={"Remark"}
                        name={"DSE_REM"}
                        value={formData.DSE_REM}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-2 mt-5">
                    <div className="p-1">
                      <Button variant={"print"} onClick={model4}>
                        Received Payment's
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton1}
                  className="mr-2 mt-1"
                >
                  {sign1}
                </EButton>{" "}
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  EDP Section
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("EDP_FLAG")}
                   disabled={!UTD || !user?.role1?.includes("4.1.2")}
                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow1 ? "max-h-[1700px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full  p-2">
                <h6 className="block uppercase text-xs sm:text-sm font-bold mb-1">
                  Allotment
                </h6>
                <hr></hr>
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                  <div className="col-span-12 md:col-span-2">
                    <div className="p-1">
                      <Ainput
                        title={"Alloted Chassis"}
                        type={"text"}
                        name={"ALOT_CHAS"}
                        value={formData.ALOT_CHAS}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.2")}
                      />
                    </div>
                  </div>
                   <div className="col-span-12 md:col-span-2">
                    <div className="p-1">
                      <Ainput
                        title={"VIN"}
                        type={"text"}
                        name={"VIN"}
                        value={formData.VIN}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.2")}
                      />
                    </div>
                  </div>
                  <div className="flex items-center col-span-1">
                    <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                      <LuRefreshCcwDot
                        className={`h-5 w-full mt-2 ${
                          isClicked1 ? "animate-spin" : ""
                        }`}
                        onClick={handleAllData}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-2">
                    <div className="p-1">
                      <Ainput
                        title={"Engine No."}
                        type={"text"}
                        name={"ENG_NO"}
                        value={formData.ENG_NO}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.2")||isChassisData}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-2">
                    <div className="p-1">
                      <Ainput
                        title={"Model Variant"}
                        type={"text"}
                        name={"ALOT_MOD_VAR"}
                        value={formData.ALOT_MOD_VAR}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.2")||isChassisData}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-2">
                    <div className="p-1">
                      <Ainput
                        title={"Alloted Colour"}
                        type={"text"}
                        name={"ALOT_COLOR"}
                        value={formData.ALOT_COLOR}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.2")||isChassisData}
                      />
                    </div>
                  </div>
                </div>
                <h6 className="block uppercase text-xs sm:text-sm font-bold mb-1 mt-2">
                  Invoice
                </h6>
                <hr></hr>
                <div className="w-full h-full">
                  <div className="grid grid-cols-12 md:grid-cols-12">
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"Sale Invoice"}
                          type={"text"}
                          name={"SALE_INV"}
                          value={formData.SALE_INV}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")||isChassisData}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"Invoice Amount"}
                          type={"text"}
                          name={"SALE_INV_AMT"}
                          value={formData.SALE_INV_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")||isChassisData}
                        />
                      </div>
                    </div>
                    {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("Invoice");
                        setIsDialogOpen2(true);
                        setIndex(1);
                      }}
                    >
                      Upload Invoice
                    </Button>

                    </div> */}
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1 ">
                        <ImageAntd
                          imageSrc={imageSrc}
                          Index={1}
                          setImageSrc={setImageSrc}
                          handleFileChange={handleFileChange}
                          disabled={!user?.role1.includes("4.1.2")}
                          AltText="Sale Invoice"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <h6 className="block uppercase text-xs sm:text-sm font-bold mb-1 mt-2">
                  MSR
                </h6>
                <hr></hr>
                <div className="w-full h-full">
                  <div className="grid grid-cols-12 md:grid-cols-12">
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"MSR No."}
                          type={"text"}
                          name={"MSR_NO"}
                          value={formData.MSR_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"MSR Amount"}
                          type={"text"}
                          name={"MSR_AMT"}
                          value={formData.MSR_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")}
                        />
                      </div>
                    </div>
                    {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("MSR");
                        setIsDialogOpen2(true);
                        setIndex(2);
                      }}
                    >
                      Upload Document
                    </Button>
                  </div> */}
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1 ">
                        <ImageAntd
                          imageSrc={imageSrc}
                          Index={2}
                          setImageSrc={setImageSrc}
                          handleFileChange={handleFileChange}
                          disabled={!user?.role1.includes("4.1.2")}
                          AltText="MSR Document"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <h6 className="block uppercase text-xs sm:text-sm font-bold mb-1 mt-2">
                  EW
                </h6>
                <hr></hr>
                <div className="w-full h-full">
                  <div className="grid grid-cols-12 md:grid-cols-12">
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"EW No."}
                          type={"text"}
                          name={"EW_NO"}
                          value={formData.EW_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")||isChassisData}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"EW Amount"}
                          type={"text"}
                          name={"EW_AMT"}
                          value={formData.EW_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")||isChassisData}
                        />
                      </div>
                    </div>
                    {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("EW");
                        setIsDialogOpen2(true);
                        setIndex(3);
                      }}
                    >
                      Upload Document
                    </Button>
                  </div> */}
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1 ">
                        <ImageAntd
                          imageSrc={imageSrc}
                          Index={3}
                          setImageSrc={setImageSrc}
                          handleFileChange={handleFileChange}
                          disabled={!user?.role1.includes("4.1.2")}
                          AltText="EW Document"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <h6 className="block uppercase text-xs sm:text-sm font-bold mb-1 mt-2">
                  CCP
                </h6>
                <hr></hr>
                <div className="w-full h-full">
                  <div className="grid grid-cols-12 md:grid-cols-12">
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"CCP No."}
                          type={"text"}
                          name={"CCP_NO"}
                          value={formData.CCP_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")||isChassisData}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"CCP Amount"}
                          type={"text"}
                          name={"CCP_AMT"}
                          value={formData.CCP_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")||isChassisData}
                        />
                      </div>
                    </div>
                    {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("CCP");
                        setIsDialogOpen2(true);
                        setIndex(4);
                      }}
                    >
                      Upload Document
                    </Button>
                  </div> */}
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1 ">
                        <ImageAntd
                          imageSrc={imageSrc}
                          Index={4}
                          setImageSrc={setImageSrc}
                          handleFileChange={handleFileChange}
                          disabled={!user?.role1.includes("4.1.2")}
                          AltText="CCP Document"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <h6 className="block uppercase text-xs sm:text-sm font-bold mb-1 mt-2">
                  Fastag
                </h6>
                <hr></hr>
                <div className="w-full h-full">
                  <div className="grid grid-cols-12 md:grid-cols-12">
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"Fastag No."}
                          type={"text"}
                          name={"FASTAG_NO"}
                          value={formData.FASTAG_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"Fastag Amount"}
                          type={"text"}
                          name={"FASTAG_AMT"}
                          value={formData.FASTAG_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("4.1.2")}
                        />
                      </div>
                    </div>
                    {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("Fastag");
                        setIsDialogOpen2(true);
                        setIndex(5);
                      }}
                    >
                      Upload Document
                    </Button>
                  </div> */}
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1 ">
                        <ImageAntd
                          imageSrc={imageSrc}
                          Index={5}
                          setImageSrc={setImageSrc}
                          handleFileChange={handleFileChange}
                          disabled={!user?.role1.includes("4.1.2")}
                          AltText="Fastag Document"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton7}
                  className="mr-2 mt-1"
                  disabled={formData.EXCH_YN == "Yes" ? false : true}
                >
                  {sign7}
                </EButton>
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  Old Car Exchange
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("TV_FLAG")}
                 disabled={
  formData.EXCH_YN !== "Yes" || !UTD || !user?.role1?.includes("4.1.3")
}

                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow7
                  ? "min-h-[220px] max-h-[1200px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full p-2">
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Eselect
                        title={"Seller Name"}
                        name={"OLD_CAR_CUST"}
                        option={OldCarSellers}
                        h={9}
                        initialValue={formData.OLD_CAR_CUST?.toString()}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Old Car Registration No."}
                        type={"text"}
                        name={"OLD_CAR_REG_NO"}
                        value={formData.OLD_CAR_REG_NO}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Purchase Cost"}
                        type={"text"}
                        name={"OLD_CAR_PUR_COST"}
                        value={formData.OLD_CAR_PUR_COST}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Exchange Offer"}
                        type={"text"}
                        name={"EXCH_BONUS"}
                        value={formData.EXCH_BONUS}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <h6 className="block uppercase text-xs sm:text-sm font-bold mb-1">
                Old Car Documents
              </h6>
              <hr></hr>
              <div className="w-full p-2 h-full">
                <div className="grid grid-cols-12 md:grid-cols-12  gap-2 lg:gap-12 h-full mb-2">
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1 ">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={9}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.3")}
                        AltText="Old Car RC"
                      />
                      <Acheckbox
                        label={"Old Car RC Verified"}
                        value={formData?.OldCarRcCheck}
                        handleInputChange={handleInputChange}
                        name={"OldCarRcCheck"}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={10}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.3")}
                        AltText="Old Car Insurance"
                      />
                      <Acheckbox
                        label={"Old Car Insurance Verified"}
                        value={formData?.OldCarInsuCheck}
                        handleInputChange={handleInputChange}
                        name={"OldCarInsuCheck"}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={11}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.3")}
                        AltText="Customer ID Proof"
                      />
                      <Acheckbox
                        label={"Customer ID Proof Verified"}
                        value={formData?.CustIdCheck}
                        handleInputChange={handleInputChange}
                        name={"CustIdCheck"}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={12}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.3")}
                        AltText="RTO NOC"
                      />

                      <Acheckbox
                        label={"RTO NOC Verified"}
                        value={formData?.RtoNocCheck}
                        handleInputChange={handleInputChange}
                        name={"RtoNocCheck"}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={13}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.3")}
                        AltText="Bank NOC"
                      />
                      <Acheckbox
                        label={"Bank NOC Verified"}
                        value={formData?.BankNocCheck}
                        handleInputChange={handleInputChange}
                        name={"BankNocCheck"}
                        disabled={!user?.role1.includes("4.1.3")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton4}
                  className="mr-2 mt-1"
                >
                  {sign4}
                </EButton>
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  Car Insurance
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("INSU_FLAG")}
                disabled={!UTD || !user?.role1?.includes("4.1.4")}
                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow4
                  ? "min-h-[200px] max-h-[1200px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full p-2">
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Eselect
                        title={"Insurance Company"}
                        name={"INS_COMP"}
                        option={insComp}
                        h={9}
                        initialValue={formData.INS_COMP?.toString()}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.4")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Mobile No."}
                        type={"number"}
                        name={"Insurance_Mobile"}
                        value={formData.Insurance_Mobile}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.4")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Insurance Policy No."}
                        type={"text"}
                        name={"INC_POLICY_NO"}
                        value={formData.INC_POLICY_NO}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.4")}
                      />
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Insurance Amount"}
                        type={"text"}
                        name={"INC_POLICY_AMT"}
                        value={formData.INC_POLICY_AMT}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.4")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Insurance Date"}
                        type={"date"}
                        name={"INC_POLICY_DATE"}
                        value={formData.INC_POLICY_DATE}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.4")}
                      />
                    </div>
                  </div>
                  {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("Insurance");
                        setIsDialogOpen2(true);
                        setIndex(6);
                      }}
                    >
                      Upload Document
                    </Button>
                  </div> */}
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1 ">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={6}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.4")}
                        AltText="Insurance Document"
                      />
                    </div>
                  </div>

                  {formData?.Insurance_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-2">
                      <label className="text-xs font-bold block">
                        Insurance Document By DSE
                      </label>
                      <div className="-mt-4">
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Insurance_Document}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1 ">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton2}
                  className="mr-2 mt-1"
                >
                  {sign2}
                </EButton>{" "}
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  MGA Manager
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("MGA_FLAG")}
                  disabled={!UTD || !user?.role1?.includes("4.1.5")}
                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12   dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow2 ? "  max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full  p-2 ">
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Eselect
                        title={"MGA(Y/N)"}
                        name={"MGA_YN"}
                        option={YN}
                        h={9}
                        initialValue={formData.MGA_YN?.toString()}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.5")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Promised Amount"}
                        type={"text"}
                        name={"MGA_PROM_AMT"}
                        value={formData.MGA_PROM_AMT}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.5")}
                      />
                    </div>
                  </div>
                  {formData?.MGA_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-2">
                      <label className="text-xs font-bold block">
                        MGA Document By DSE
                      </label>
                      <div className="-mt-4">
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.MGA_Document}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
                <hr className="w-full mt-4 " />
                <XsTitle text={"MGA Detail's"} />
                <div className="grid grid-cols-12 gap-2 ">
                  <div className="col-span-12 md:col-span-12 ">
                    <table className="text-xs shadow-signUp rounded-lg w-full ">
                      <thead className="top-0 sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white uppercase">
                        <tr>
                          <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis w-1/4">
                            MGA Name
                          </th>
                          <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis w-1/4">
                            FITTED
                          </th>
                          <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis w-1/4">
                            Quantity
                          </th>
                          <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis w-1/4">
                            Rate
                          </th>
                          <th className="py-3 border-t border-b border-body-color px-4 text-center w-1/8">
                            Add
                          </th>
                          <th className="py-3 border-t border-b border-body-color px-4 text-center w-1/8">
                            Remove
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {services.length === 0 && (
                          <tr>
                            <td colSpan="5" className="text-center m-2">
                              <Button
                                type="button"
                                onClick={addRow}
                                variant={"update"}
                              >
                                Add New Item
                              </Button>
                            </td>
                          </tr>
                        )}
                        {services.map((service, index) => (
                          <tr
                            key={index}
                            className="border-t border-b border-body-color"
                          >
                            <td className="py-2 px-1 w-1/4 ">
                              <input
                                type="text"
                                name="MGA_Name"
                                value={service.MGA_Name}
                                onChange={(e) => handleChange(index, e)}
                                disabled={!user?.role1.includes("4.1.5")}
                                className="w-full h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950"
                              />
                            </td>

                            <td className="py-2 px-1 w-1/4">
                            <Eselect
                        title={""}
                        name={"MGA_12"}
                        option={YN}
                        h={9}
                         initialValue={service.MGA_12?.toString()}
                        disabled={!user?.role1.includes("4.1.5")}
                         handleInputChange={(name, value) =>
      handleChange(index, { target: { name, value } })
    }
                        
                      />

                       
      </td>
                            <td className="py-2 px-1 w-1/4">
                              <input
                                type="text"
                                name="Quantity"
                                value={service.Quantity}
                                onChange={(e) => handleChange(index, e)}
                                disabled={!user?.role1.includes("4.1.5")}
                                className="w-full h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950"
                              />
                            </td>
                            <td className="py-2 px-1 w-1/4">
                              <input
                                type="text"
                                name="Rate"
                                value={service.Rate}
                                onChange={(e) => handleChange(index, e)}
                                disabled={!user?.role1.includes("4.1.5")}
                                className="w-full h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950"
                              />
                            </td>
                            <td className="py-2 px-1 text-center w-1/8">
                              <Button
                                type="button"
                                onClick={() => addRow(service)}
                                variant={"update"}
                                className="px-4 py-2 w-full text-sm"
                                disabled={!user?.role1.includes("4.1.5")}
                              >
                                Add
                              </Button>
                            </td>
                            <td className="py-2 px-1 text-center w-1/8">
                              <Button
                                type="button"
                                onClick={() => removeRow(index)}
                                variant={"print"}
                                className="px-4 py-2 w-full text-sm"
                                disabled={!user?.role1.includes("4.1.5")}
                              >
                                Remove
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                <div className="col-span-12 md:col-span-9">
                  <div className="p-1 justify-end">
                    {/* <Ainput
                        title={"Total Amount"}
                        type={"text"}
                        name={"MGA_TOTAL_AMT"}
                        value={formData.MGA_TOTAL_AMT}
                        handleInputChange={handleInputChange}
                      /> */}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="p-1 justify-end">
                    <Ainput
                      title={"Total Amount"}
                      type={"text"}
                      name={"MGA_TOTAL_AMT"}
                      className="font-bold"
                      value={formData.MGA_TOTAL_AMT}
                      handleInputChange={handleInputChange}
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton3}
                  className="mr-2 mt-1"
                >
                  {sign3}
                </EButton>{" "}
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  Car Finance
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("FIN_FLAG")}
                  disabled={!UTD || !user?.role1?.includes("4.1.6")}
                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow3
                  ? "min-h-[200px] max-h-[1200px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full  p-2">
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Eselect
                        title={"Financier Name"}
                        name={"FIN_NAME"}
                        option={Financiers}
                        h={9}
                        initialValue={formData.FIN_NAME?.toString()}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.6")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Eselect
                        title={"Finance type"}
                        name={"FIN_TYPE"}
                        option={FinType}
                        h={9}
                        initialValue={formData.FIN_TYPE?.toString()}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.6")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Finance Amount"}
                        type={"text"}
                        name={"FIN_AMT"}
                        value={formData.FIN_AMT}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.6")}
                      />
                    </div>
                  </div>
                  {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("Finance");
                        setIsDialogOpen2(true);
                        setIndex(7);
                      }}
                    >
                      Upload Document
                    </Button>
                  </div> */}
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1 ">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={7}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.6")}
                        AltText="Finance Document"
                      />
                    </div>
                  </div>
                  {formData?.Insurance_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-2">
                      <label className="text-xs font-bold block">
                        Finance Document By DSE
                      </label>
                      <div className="-mt-4">
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Insurance_Document}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton5}
                  className="mr-2 mt-1"
                >
                  {sign5}
                </EButton>{" "}
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  Accounts Section
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("ACNT_FLAG")}
                disabled={!UTD || !user?.role1?.includes("4.1.7")}
                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow5 ? "max-h-[1500px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full  p-2">
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Gatepass Sequence"}
                        type={"text"}
                        name={"GP_SEQ"}
                        value={formData.GP_SEQ}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.7")}
                      />
                    </div>
                  </div>
                  {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-7">
                    <Button
                      variant={"outline"}
                      onClick={() => {
                        setUploadDocumentType("Gatepass");
                        setIsDialogOpen2(true);
                        setIndex(8);
                      }}
                    >
                      Upload Gatepass
                    </Button>
                  </div> */}
                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1 ">
                      <ImageAntd
                        imageSrc={imageSrc}
                        Index={8}
                        setImageSrc={setImageSrc}
                        handleFileChange={handleFileChange}
                        disabled={!user?.role1.includes("4.1.7")}
                        AltText="Gate Pass Image"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton8}
                  className="mr-2 mt-1"
                >
                  {sign8}
                </EButton>{" "}
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  RTO Section
                </h6>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("RTO_FLAG")}
                 disabled={!UTD || !user?.role1?.includes("4.1.8")}
                >
                  Update
                </Button>
              </div>
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow8 ? " max-h-[1700px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="w-full  p-2 ">
                <div className="grid grid-cols-12 md:grid-cols-12 gap-2 ">
                  <div className="col-span-12 md:col-span-3 ">
                    <div className="p-1 ">
                    <Ainput
                                   title={"RTO DATE"}
                                   type={"date"}
                                   name={"RTO_DATE"}
                                   value={formData.RTO_DATE}
                                    disabled={!user?.role1.includes("4.1.8")}
                                    handleInputChange={handleInputChange}
                                    
                                     
                                    
                                  />

                                  
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <div className="p-1">
                    <Ainput
                        title={"RTO AMOUNT"}
                        type={"text"}
                        name={"RTO_AMOUNT"}
                        value={formData.RTO_AMOUNT}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1.includes("4.1.8")}
                        
                       
                      
                        
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
                    <label className="flex   capitalize text-xs font-bold mt-3">
                      RTO RECEIPT DOCUMENT
                    </label>
                    <input
                      id="imageInput5"
                      type="file"
                      title="upload Document"
                      name="uploadDoc"
                      disabled={!user?.role1.includes("4.1.8")}
                      onChange={(event) => handleFileChange2(event, 5)}
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>
                  {formData?.RTO_Document && (
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.RTO_Document}`}
                      />
                    </div>
                  )}

                
                  
                  
               
                </div>
              </div>
            </div>
          </div>






          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="flex justify-between uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold p-1">
              <div className="flex flex-wrap gap-4">
                <EButton
                  variant={"save"}
                  onClick={windowbutton6}
                  className="mr-2 mt-1"
                >
                  {sign6}
                </EButton>{" "}
                {""}
                <h6 className="block uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3">
                  Quality Manager
                </h6>
              </div>
              {/* <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={() => handleUpdate("QM_FLAG")}
                  disabled={!UTD}
                >
                  Update
                </Button>
              </div> */}
            </p>
            <div
              className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${
                windowshow6
                  ? " h-full md:max-h-[800px]  opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div>
                     <div className="grid grid-cols-12 md:grid-cols-12 gap-2 m-2">
                     <Ainput
                                   title={"QCM DATE"}
                                   type={"date"}
                                   name={"QCM_DATE"}
                                   value={formData.QCM_DATE}
                                       disabled={!user?.role1.includes("4.1.9")}
                                    handleInputChange={handleInputChange}
                                    
                                     
                                    
                                  />




              </div>
              <div className="grid grid-cols-12 md:grid-cols-12 gap-2 m-2">
                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <CaptureImages
                    defaultImages={SliderImages || []}
                    setFormData={setFormData}
                    isCameraEnabled={windowshow6}
                    disabled={!user?.role1.includes("4.1.9")}
                  />
                </div>
                {user?.role1?.includes("4.2.1") && (
                  <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-8 md:mt-10">
                    <Button
                      variant={"print"}
                      disabled={!user?.role1.includes("4.1.9")}
                      onClick={model3}
                      disabled={!UTD}
                    >
                      Verify Docket
                    </Button>
                  </div>
                )}
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Upload {uploadDocumentType} Document</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                  {imageSrc[Index] ? (
                    <Image
                      preview={{
                        toolbarRender: (
                          _,
                          {
                            transform: { scale },
                            actions: {
                              onActive,
                              onFlipY,
                              onFlipX,
                              onRotateLeft,
                              onRotateRight,
                              onZoomOut,
                              onZoomIn,
                              onReset,
                            },
                          }
                        ) => (
                          <Space size={12} className="toolbar-wrapper">
                            <LeftOutlined onClick={() => onActive?.(-1)} />
                            <RightOutlined onClick={() => onActive?.(1)} />
                            <DownloadOutlined onClick={onDownload} />
                            <SwapOutlined rotate={90} onClick={onFlipY} />
                            <SwapOutlined onClick={onFlipX} />
                            <RotateLeftOutlined onClick={onRotateLeft} />
                            <RotateRightOutlined onClick={onRotateRight} />
                            <ZoomOutOutlined
                              disabled={scale === 1}
                              onClick={onZoomOut}
                            />
                            <ZoomInOutlined
                              disabled={scale === 50}
                              onClick={onZoomIn}
                            />
                            <UndoOutlined onClick={onReset} />
                          </Space>
                        ),
                      }}
                      src={imageSrc[Index]!}
                      alt="Uploaded Image"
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
                      <span className="mt-2 text-b600">Upload Image</span>
                    </span>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    name="images"
                    accept="image/png, image/jpeg, image/jpg"
                    onChange={(event) => handleFileChange(event, Index)}
                  />
                </label>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog> */}
      <Dialog open={isDialogOpen4} onOpenChange={setIsDialogOpen4}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Enter Verification Remark</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 p-4">
                <div className="col-span-12">
                  {" "}
                  <ATextArea
                    title="Remark"
                    name="VER_REM"
                    type="text"
                    rows={"2"}
                    value={formData.VER_REM}
                    handleInputChange={handleInputChange}
                    disabled={formData?.DocketVerified ? true : false}
                  />
                </div>
                <div className="col-span-12 text-center">
                  {!formData?.DocketVerified ? (
                    <EButton variant={"save"} onClick={VerifyDocket}>
                      Verify Docket
                    </EButton>
                  ) : (
                    <div className="flex gap-2 justify-center">
                      <LottieAnimation />
                    </div>
                  )}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen5} onOpenChange={setIsDialogOpen5}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px] h-full"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Payment Recieved Receipt's</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 p-4">
                <div className="col-span-12">
                  {" "}
                  <Simpaletable
                    columns={columns1}
                    height={"300px"}
                    data={tabledata1}
                  />
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isClicked} />
    </main>
  );
}
