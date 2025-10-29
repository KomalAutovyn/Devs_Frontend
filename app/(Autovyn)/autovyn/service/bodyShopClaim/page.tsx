"use client";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState, useRef } from "react";
import DataTable from "@/components/Templates/Datatable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { EButton } from "@/components/atoms/Ebutton";
import SmallTitle from "@/components/atoms/smallTitle";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import { useReactToPrint } from "react-to-print";
import Image from "next/image";
import FileViewer from "@/components/atoms/Fileviewer";
import { FaRegFilePdf, FaTools } from "react-icons/fa";
import { useRouter, useSearchParams } from "next/navigation";
import Printpage from "./gatePassPrint";
import ATextArea from "@/components/atoms/textArea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import { FcCheckmark } from "react-icons/fc";
import XsTitle from "@/components/atoms/xsTitle";
import LottieAnimation from "@/components/atoms/LottieAnimation";
import { LuRefreshCcwDot } from "react-icons/lu";
import LottieAnimationReject from "@/components/atoms/LottieAnimationReject";
import LottieAnimationpending from "@/components/atoms/LottieAnimationpending";
import ImageAntd from "@/components/atoms/imageAntd";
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
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const UTDID = searchParams.get("UTD");
  const [tabledata, setTabledata] = useState([]);
  const [formData1, setFormData1] = useState({
    images: [],
  });

  const [formData, setFormData] = useState({
    UTD: "",
    GUID: "",
    VEHREGNO: "",
    CHASS_NO: "",
    ENG_NO: "",
    MOD_GRP: "",
    MOD_NAME: "",
    CUST_NAME: "",
    MOBILE: "",
    EMAIL: "",
    INS_COMP: null,
    EXP_DELV_DATE: null,
    SERV_ADV: "",
    MECHANIC: "",
    CLAIM_NO: "",
    CLAIM_SAN_AMT: null,
    SURV_NAME: "",
    SURV_MOB_NO: "",
    FILE_SUB_DATE: null,
    RES_DELAY: "",
    RPT_RECD_DATE: null,
    RPT_DELAY_RES: "",
    DMS_InvNo: "",
    DMS_InvDt: "",
    Est_Val: "",
    BR_InvNo: "",
    BR_InvDt: "",
    BR_INV_AMT: "",
    Job_No: "",
    Chassis_No: "",
    Ledg_Name: "",
    Cust_Id: "",
    Totl_Inv_Amt: "",
    Bal_Amt: "",
    Acnt_Remark: "",
    Time_Out: "",
    GP_No: "",
    GP_Date: "",
    INS_DO_NO: "",
    INS_REC_AMT: null,
    CUST_REC_AMT: null,
    UTR_NO: null,
    UTR_DATE: null,
    PART_EST: null,
    LAB_EST: null,
    TOT_EST: null,
    ACT_AMT_INC: null,
    GST_AMT_INC: null,
    TDS_AMT_INC: null,
    DISC_AMT_INC: null,
    PENDING_INSU: null,
    ACT_AMT_CUST: null,
    PENDING_CUST: null,
    VER_REM: "",
    MAN_APPR_REM: "",
    JOB_STATUS: "1",
    CLAIM_TYPE: "",
    JOB_CARD_NO: "",
    GP_DTL: tabledata,
    Created_by: user?.name,
    Id: user?.id,
    LOC_CODE: user?.branch,
  });
  const { toast } = useToast();

  const [insComp, setinsComp] = useState([]);
  const [ModlGrp, setModlGrp] = useState([]);
  const [ModlName, setModlName] = useState([]);
  const [windowshow, setWindowshow] = useState(false);
  const [windowshow1, setWindowshow1] = useState(false);
  const [windowshow2, setWindowshow2] = useState(false);
  const [windowshow3, setWindowshow3] = useState(false);
  const [windowshow4, setWindowshow4] = useState(false);
  const [sign, setSign] = useState("+");
  const [sign1, setSign1] = useState("+");
  const [sign2, setSign2] = useState("+");
  const [sign3, setSign3] = useState("+");
  const [sign4, setSign4] = useState("+");
  const [isClicked, setIsClicked] = useState(false);
  const [GUID, setGUID] = useState(null);
  const [MAnStat, setMAnStat] = useState(null);
  const [UTD, setUTD] = useState(null);
  const [isClicked1, setIsClicked1] = useState(false);
  const [veriFIed, setveriFIed] = useState(null);
  const [company, setCompany] = useState({});
  const [GpData, setGpData] = useState({});
  const [GpDtlData, setGpDtlData] = useState([]);
  const [BscData, setBscData] = useState({});
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [isDialogOpen4, setIsDialogOpen4] = useState(false);
  const [isDialogOpen5, setIsDialogOpen5] = useState(false);
  const [isDialogOpen6, setIsDialogOpen6] = useState(false);
  const [isDialogOpen7, setIsDialogOpen7] = useState(false);
  const [imageSrc, setImageSrc] = useState<(string | null)[]>(
    Array().fill(null)
  );
  const [imageFiles, setImageFiles] = useState<(File | null)[]>(
    Array().fill(null)
  );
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


  const columns1 = [
    { Header: "Receipt No", accessor: "rcp_no" },
    {
      Header: "Receipt Date",
      accessor: (row) => {
        const date = new Date(row.Acnt_Date);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
        const year = String(date.getFullYear()).slice(-2); // Get last 2 digits of the year

        return `${day}/${month}/${year}`;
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
    // {
    //   Header: "Clearing Date",
    //   accessor: (row) => {
    //     if (row.Bank_Date) {
    //       const date = new Date(row.Bank_Date);
    //       return date.toISOString().split("T")[0];
    //     }
    //     return "";
    //   },
    // },
  ];

  const option = [
    {
      value: "1",
      label: "Vehicle Received",
    },
    {
      value: "2",
      label: "Documents Pending",
    },
    {
      value: "3",
      label: "Claim Intimation Done",
    },
    {
      value: "4",
      label: "Survery Done",
    },
    {
      value: "16",
      label: "Surveyor Approval Pending",
    },
    {
      value: "5",
      label: "Surveyor Approval Done",
    },
    {
      value: "6",
      label: "Vehicle Under Investigation",
    },
    {
      value: "7",
      label: "Parts Ordered",
    },
    {
      value: "8",
      label: "Parts Received",
    },
    {
      value: "9",
      label: "Vehicle Dissmental",
    },
    {
      value: "10",
      label: "Vehicle Denting",
    },
    {
      value: "11",
      label: "Vehicle Painting",
    },
    {
      value: "12",
      label: "Vehicle Fitting",
    },
    {
      value: "13",
      label: "Vehicle Under Invoice",
    },
    {
      value: "14",
      label: "Vehicle Order Process",
    },
    {
      value: "15",
      label: "Vehicle Ready for Delivery",
    },
  ];
  const option1 = [
    {
      value: "Claim",
      label: "Claim",
    },
    {
      value: "Cash",
      label: "Cash",
    },
    {
      value: "NonMI",
      label: "Non MI",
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

    let requiredFiles = [
      "DrivingLiscence",
      "IDCard",
      "InsurancePolicy",
      "CarPapers",
      null,
      "EstimateDocument",
    ];
    let requiredFiles1 = [0, 1, 2, 3, 5];

    // if (formData?.CLAIM_TYPE == "Claim") {
    //   requiredFiles[5] = "EstimateDocument";
    //   requiredFiles1[4] = 5;
    // }
    // if (formData?.INS_REC_AMT !== null) {
    //   requiredFiles[6] = "InsuranceDocument";
    //   requiredFiles[8] = "AssessmentReport";
    //   requiredFiles1.push(6, 8);
    // }
    console.log(formData1?.images, "formData1?.images");
    if (formData?.CLAIM_TYPE == "Claim") {
      if (formData1?.ImgSourseArray) {
        requiredFiles1.forEach((fileName, index) => {
          if (!formData1.ImgSourseArray[fileName]) {
            if (!imageSrc[fileName]) {
              isValid = false;
              showSideAlert(`${requiredFiles[fileName]} is Mandatory`, "error");
            }
          }
        });
      } else {
        isValid = false;
        showSideAlert("Please upload the required documents.", "error");
      }
    }

    return isValid;
  };

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const formatDate = (dateString: string) => {
    if (!dateString) {
      return null; // return an empty string if the dateString is null or undefined
    }

    const date = new Date(dateString);

    // Check if the date is valid
    if (isNaN(date.getTime())) {
      return null; // return an empty string for invalid dates
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const EntryView = async (UTD: number) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopView`,
        {
          UTD: UTD,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prevFormData) => ({
        ...prevFormData,
        ...result.data.BscData[0],
        EXP_DELV_DATE: formatDate(result.data.BscData[0]?.EXP_DELV_DATE),
        FILE_SUB_DATE: formatDate(result.data.BscData[0]?.FILE_SUB_DATE),
        RPT_RECD_DATE: formatDate(result.data.BscData[0]?.RPT_RECD_DATE),
        UTR_DATE: formatDate(result.data.BscData[0]?.UTR_DATE),
        DMS_InvNo: result.data.BscData[0]?.BI_INV,
        BR_InvNo: result.data.BscData[0]?.BR_INV,
        GP_No: result.data.GpData[0]?.GP_No,
        GP_Date: result.data.GpData[0]?.GP_Date,
        Time_Out: result.data.GpData[0]?.Time_Out,
        DMS_InvDt: result.data.GpData[0]?.DMS_InvDt,
        Est_Val: result.data.GpData[0]?.Est_Val,
        BR_InvDt: result.data.GpData[0]?.BR_InvDt,
        BR_INV_AMT: result.data.GpData[0]?.BR_INV_AMT,
        Job_No: result.data.GpData[0]?.Job_No,
        Chassis_No: result.data.GpData[0]?.Chassis_No,
        Ledg_Name: result.data.GpData[0]?.Ledg_Name,
        Cust_Id: result.data.GpData[0]?.Cust_Id,
        Totl_Inv_Amt: result.data.GpData[0]?.Totl_Inv_Amt,
        Acnt_Remark: result.data.GpData[0]?.Acnt_Remark,
        Bal_Amt: result.data.GpData[0]?.Bal_Amt,
        GP_DTL: result.data?.GpDtlData,
      }));
      console.log(result.data.BscData[0], "result.data.BscData[0]");
      setUTD(result.data.BscData[0]?.UTD ? result.data.BscData[0]?.UTD : null);
      setGUID(result.data.GpData[0]?.GUID ? result.data.GpData[0]?.GUID : null);
      setMAnStat(result.data.BscData[0]?.MAN_APPR_STAT);
      setveriFIed(
        result.data.BscData[0]?.isVerified
          ? result.data.BscData[0]?.isVerified
          : null
      );
      setTabledata(result.data.GpDtlData);
      setFormData1((prevFormData) => ({
        ...prevFormData,
        images: result.data.images || [],
      }));
      console.log(result.data.GpData[0]?.GUID, "vfhjbvdkhvdjhdvjhb");
      if (result.data.GpData[0]?.GUID === null) {
        console.log("agya");
        fetchData();
      }
    } catch (error) {
      console.error("Error occurred:", error);
    }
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
    if (formData1?.images) {
      const initialImageSrc = [];
      formData1.images.forEach((image) => {
        if (image.path) {
          initialImageSrc[
            parseInt(image.SRNO) - 1
          ] = `https://erp.autovyn.com/backend/fetch?filePath=${image.path}`;
        }
      });
      console.log(initialImageSrc, "ahdjasgdajsgdjhasasjhdhj");
      setImageSrc(initialImageSrc);
    }
  }, [formData1?.images]);

  useEffect(() => {
    setFormData1((prevRow) => ({
      ...prevRow,
      ImgSourseArray: imageFiles,
    }));
  }, [imageFiles]);

  const windowbutton = () => {
    setWindowshow(!windowshow);
    if (windowshow == false) {
      setSign("-");
    } else {
      setSign("+");
    }
  };
  const windowbutton1 = () => {
    setWindowshow1(!windowshow1);
    if (windowshow1 == false) {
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
      if (!GUID) {
        FinGpSeq();
        const intervalId = setInterval(() => {
          const now = new Date();
          const hours = String(now.getHours()).padStart(2, "0");
          const minutes = String(now.getMinutes()).padStart(2, "0");
          const currentTime = `${hours}:${minutes}`;
          const year = now.getFullYear();
          const month = String(now.getMonth() + 1).padStart(2, "0");
          const day = String(now.getDate()).padStart(2, "0");
          const currentDate = `${year}-${month}-${day}`;
          setFormData((prevFormData) => ({
            ...prevFormData,
            Time_Out: currentTime,
            GP_Date: currentDate,
          }));
        }, 1000);
        return () => clearInterval(intervalId);
      }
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

  const fetchData = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Service/FindMasterBodyShop`,
      {
        LOC_CODE: formData.LOC_CODE,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
    setinsComp(response.data?.data.IncComp);
    setModlGrp(response.data?.data.ModlGrp);
  };
  const FinGpSeq = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Service/FindGpSeq`,
      {
        LOC_CODE: formData.LOC_CODE,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
    if (!GUID) {
      setFormData((prevData) => ({
        ...prevData,
        GP_No: response.data.data.GP_No,
      }));
    }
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

  const fetchModlName = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/FIndModlVar`,
        {
          MOD_GRP: formData.MOD_GRP,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setModlName(response.data?.MOD_NAME);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchModlName();
  }, [formData.MOD_GRP]);

  const handlesave = async () => {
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
                "DrivingLiscence",
                "IDCard",
                "InsurancePolicy",
                "CarPapers",
                "SurveyReport",
                "EstimateDocument",
                "InsuranceDocument",
                "CustInvoiceDocument",
                "AssessmentReport",
              ][index],
              file
            );
          }
        });
      }
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopClaimSave`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setUTD(response.data.UTD);
      EntryView(response.data.UTD);
      setIsClicked(false);
      showSideAlert("Entry Saved", "success");
    } catch (e) {
      setIsClicked(false);
      showSideAlert(e?.response.data.message, "warning");
    }
  };

  const handleUpdate = async () => {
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
                "DrivingLiscence",
                "IDCard",
                "InsurancePolicy",
                "CarPapers",
                "SurveyReport",
                "EstimateDocument",
                "InsuranceDocument",
                "CustInvoiceDocument",
                "AssessmentReport",
              ][index],
              file
            );
          }
        });
      }
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopClaimUpdate`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setIsClicked(false);
      ResetData();
      setUTD(response.data.UTD);
      EntryView(response.data.UTD);
      toast({
        title: "Data Updated..!",
        variant: "default",
      });
    } catch (e) {
      console.log(e);
    }
  };

  const handlesaveGatepPass = async () => {
    if (!validateForm()) {
      return; // Stop further execution if validation fails
    }
    try {
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopGatePassSave`,
        {
          formData,
          Rights: user?.role1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      const confirmed = await Swal.fire({
        icon: "success",
        title: "Data Saved Successfully",
        text: "Do you want to Print the GatePass ?",
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        showCancelButton: true,
      });
      if (confirmed.isConfirmed) {
        Print_api(response.data.GUID)
          .then((success) => {
            console.log("success", success);
            if (success) {
              setTimeout(() => {
                handlePrint();
              }, 1000);
            }
          })
          .catch((error) => {
            console.error("Error during print operation:", error);
          });
      }
      ResetData();
    } catch (error) {
      console.log(error);
      setIsClicked(false);
      showSideAlert(error.response.data.message, "error");
    }
  };

  const handleBillsData = async (event: any) => {
    try {
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/FindBillDataBodySHop`,
        {
          LOC_CODE: formData.LOC_CODE,
          BI_INV: formData.DMS_InvNo,
          BR_INV: formData.BR_InvNo,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const Rcpts = [
        ...(response.data.BIRcptsData[0] || []),
        ...(response.data.BRRcptsData[0] || []),
      ];
      const RcptsTotal = Rcpts.reduce((total, item) => {
        return total + (item.Post_Amt || 0);
      }, 0);
      const BalAmt = response.data.TTL_INV - RcptsTotal;
      setTabledata(Rcpts || []);
      setFormData((prevData) => ({
        ...prevData,
        BR_InvNo: response.data.BRBillsData[0]
          ? response.data.BRBillsData[0][0]?.bill_no
          : "",
        DMS_InvNo: response.data.BIBillsData[0]
          ? response.data.BIBillsData[0][0]?.bill_no
          : "",
        DMS_InvDt: response.data.BIBillsData[0]
          ? response.data.BIBillsData[0][0]?.bill_date
          : "",
        Est_Val: response.data.BIBillsData[0]
          ? response.data.BIBillsData[0][0]?.Inv_Amt
          : "",
        BR_InvDt: response.data.BRBillsData[0]
          ? response.data.BRBillsData[0][0]?.bill_date
          : "",
        BR_INV_AMT: response.data.BRBillsData[0]
          ? response.data.BRBillsData[0][0]?.Inv_Amt
          : "",
        Job_No: response.data.BRBillsData[0][0]
          ? response.data.BRBillsData[0][0].Engine
          : response.data.BIBillsData[0][0]
          ? response.data.BIBillsData[0][0].Engine
          : "",
        Chassis_No: response.data.BRBillsData[0][0]
          ? response.data.BRBillsData[0][0].Chassis
          : response.data.BIBillsData[0][0]
          ? response.data.BIBillsData[0][0].Chassis
          : "",
        Ledg_Name: response.data.BRBillsData[0][0]
          ? response.data.BRBillsData[0][0].Ledger_Name
          : response.data.BIBillsData[0][0]
          ? response.data.BIBillsData[0][0].Ledger_Name
          : "",
        Cust_Id: response.data.BRBillsData[0][0]
          ? response.data.BRBillsData[0][0].Ledger_Id
          : response.data.BIBillsData[0][0]
          ? response.data.BIBillsData[0][0].Ledger_Id
          : "",
        Totl_Inv_Amt: response.data.TTL_INV ? response.data.TTL_INV : "",
        Bal_Amt: BalAmt ? BalAmt : "",
      }));
      setIsClicked(false);
    } catch (error) {
      console.error("Error fetching bill data:", error);
      setIsClicked(false);
      showSideAlert(error.response.data.message, "error");
    }
  };
  const handlePrevData = async (event: any) => {
    if (event.key === "Tab") {
      event.preventDefault();
      try {
        setIsClicked(true);
        setIsClicked1(true);
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopViewPrev`,
          {
            multi_loc: user?.branch,
            VEHREGNO: formData.VEHREGNO,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setFormData((prevData) => ({
          ...prevData,
          VEHREGNO: response.data.BscData[0]
            ? response.data.BscData[0][0]?.GE1
            : "",
          CHASS_NO: response.data.BscData[0]
            ? response.data.BscData[0][0]?.CHASSIS_NUM
            : "",
          ENG_NO: response.data.BscData[0]
            ? response.data.BscData[0][0]?.ENGINE_NUM
            : "",
          CUST_NAME: response.data.BscData[0]
            ? response.data.BscData[0][0]?.CUST_NAME
            : "",
          SERV_ADV: response.data.BscData[0]
            ? response.data.BscData[0][0]?.EXECUTIVE
            : "",
          MOBILE: response.data.BscData[0]
            ? response.data.BscData[0][0]?.MobileNo
            : "",
          EMAIL: response.data.BscData[0]
            ? response.data.BscData[0][0]?.Email
            : "",
          MOD_GRP: response.data.BscData[0]
            ? response.data.BscData[0][0]?.ModelGroup
            : "",
          JOB_CARD_NO: response.data.BscData[0]
            ? response.data.BscData[0][0]?.JobCardNo
            : "",
          EXP_DELV_DATE: response.data.BscData[0]
            ? response.data.BscData[0][0]?.RevPromisedDt
              ? formatDate(response.data.BscData[0][0].RevPromisedDt)
              : response.data.BscData[0][0]?.PromisedDt
              ? formatDate(response.data.BscData[0][0].PromisedDt)
              : ""
            : "",
          PART_EST: response.data.BscData[0]
            ? response.data.BscData[0][0]?.RevEstPartAmt
              ? response.data.BscData[0][0].RevEstPartAmt
              : response.data.BscData[0][0]?.EstPartAmt
              ? response.data.BscData[0][0].EstPartAmt
              : ""
            : "",
          LAB_EST: response.data.BscData[0]
            ? response.data.BscData[0][0]?.RevEstLabAmt
              ? response.data.BscData[0][0].RevEstLabAmt
              : response.data.BscData[0][0]?.EstLabAmt
              ? response.data.BscData[0][0].EstLabAmt
              : ""
            : "",
        }));
        setIsClicked(false);
        setIsClicked1(false);
        showSideAlert(response.data.message, "success");
      } catch (error) {
        setIsClicked(false);
        setIsClicked1(false);
        ResetData();
        showSideAlert(error?.response.data.message, "error");
      }
    }
  };
  const handlePrevData1 = async (event: any) => {
    event.preventDefault();
    try {
      setIsClicked(true);
      setIsClicked1(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/BodyShopViewPrev`,
        {
          multi_loc: user?.branch,
          VEHREGNO: formData.VEHREGNO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prevData) => ({
        ...prevData,
        VEHREGNO: response.data.BscData[0]
          ? response.data.BscData[0][0]?.GE1
          : "",
        CHASS_NO: response.data.BscData[0]
          ? response.data.BscData[0][0]?.CHASSIS_NUM
          : "",
        ENG_NO: response.data.BscData[0]
          ? response.data.BscData[0][0]?.ENGINE_NUM
          : "",
        CUST_NAME: response.data.BscData[0]
          ? response.data.BscData[0][0]?.CUST_NAME
          : "",
        SERV_ADV: response.data.BscData[0]
          ? response.data.BscData[0][0]?.EXECUTIVE
          : "",
        MOBILE: response.data.BscData[0]
          ? response.data.BscData[0][0]?.MobileNo
          : "",
        EMAIL: response.data.BscData[0]
          ? response.data.BscData[0][0]?.Email
          : "",
        MOD_GRP: response.data.BscData[0]
          ? response.data.BscData[0][0]?.ModelGroup
          : "",
        JOB_CARD_NO: response.data.BscData[0]
          ? response.data.BscData[0][0]?.JobCardNo
          : "",
        EXP_DELV_DATE: response.data.BscData[0]
          ? response.data.BscData[0][0]?.RevPromisedDt
            ? formatDate(response.data.BscData[0][0].RevPromisedDt)
            : response.data.BscData[0][0]?.PromisedDt
            ? formatDate(response.data.BscData[0][0].PromisedDt)
            : ""
          : "",
        PART_EST: response.data.BscData[0]
          ? response.data.BscData[0][0]?.RevEstPartAmt
            ? response.data.BscData[0][0].RevEstPartAmt
            : response.data.BscData[0][0]?.EstPartAmt
            ? response.data.BscData[0][0].EstPartAmt
            : ""
          : "",
        LAB_EST: response.data.BscData[0]
          ? response.data.BscData[0][0]?.RevEstLabAmt
            ? response.data.BscData[0][0].RevEstLabAmt
            : response.data.BscData[0][0]?.EstLabAmt
            ? response.data.BscData[0][0].EstLabAmt
            : ""
          : "",
      }));
      setIsClicked(false);
      setIsClicked1(false);
      showSideAlert(response.data.message, "success");
    } catch (error) {
      setIsClicked(false);
      setIsClicked1(false);
      ResetData();
      showSideAlert(error?.response.data.message, "error");
    }
  };

  const Print_api = async (GUID: number) => {
    try {
      const responce = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/PrintGatePass`,
        {
          GUID: GUID,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setCompany(responce.data.company[0]);
      setGpData(responce.data.GpData[0]);
      setGpDtlData(responce.data.GpDtlData);
      setBscData(responce.data.BscData[0]);
      return 1;
    } catch (e) {
      showSideAlert(e, "error");
    }
  };

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      GP_DTL: tabledata,
    }));
  }, [tabledata]);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      TOT_EST:
        (formData.PART_EST ? parseInt(formData.PART_EST, 10) : 0) +
        (formData.LAB_EST ? parseInt(formData.LAB_EST, 10) : 0),
    }));
  }, [formData.PART_EST, formData.LAB_EST]);

  useEffect(() => {
    const calculatedValue =
      (formData.INS_REC_AMT ? parseInt(formData.INS_REC_AMT, 10) : 0) -
      ((formData.ACT_AMT_INC ? parseInt(formData.ACT_AMT_INC, 10) : 0) +
        (formData.GST_AMT_INC ? parseInt(formData.GST_AMT_INC, 10) : 0) +
        (formData.DISC_AMT_INC ? parseInt(formData.DISC_AMT_INC, 10) : 0) +
        (formData.TDS_AMT_INC ? parseInt(formData.TDS_AMT_INC, 10) : 0));
    setFormData((prevData) => ({
      ...prevData,
      PENDING_INSU: calculatedValue.toFixed(2),
    }));
  }, [
    formData.INS_REC_AMT,
    formData.ACT_AMT_INC,
    formData.GST_AMT_INC,
    formData.TDS_AMT_INC,
    formData.DISC_AMT_INC,
  ]);
  useEffect(() => {
    const calculatedValue =
      (formData.CUST_REC_AMT ? parseInt(formData.CUST_REC_AMT, 10) : 0) -
      (formData.ACT_AMT_CUST ? parseInt(formData.ACT_AMT_CUST, 10) : 0);
    console.log(calculatedValue, "calculatedValue");
    setFormData((prevData) => ({
      ...prevData,
      PENDING_CUST: calculatedValue.toFixed(2),
    }));
  }, [formData.CUST_REC_AMT, formData.ACT_AMT_CUST]);

  const ResetData = () => {
    setFormData({
      UTD: "",
      GUID: "",
      VEHREGNO: "",
      CHASS_NO: "",
      ENG_NO: "",
      MOD_GRP: "",
      MOD_NAME: "",
      CUST_NAME: "",
      MOBILE: "",
      EMAIL: "",
      INS_COMP: null,
      EXP_DELV_DATE: null,
      SERV_ADV: "",
      MECHANIC: "",
      CLAIM_NO: "",
      CLAIM_SAN_AMT: null,
      SURV_NAME: "",
      SURV_MOB_NO: "",
      FILE_SUB_DATE: null,
      RES_DELAY: "",
      RPT_RECD_DATE: null,
      RPT_DELAY_RES: "",
      DMS_InvNo: "",
      DMS_InvDt: "",
      Est_Val: "",
      BR_InvNo: "",
      BR_InvDt: "",
      BR_INV_AMT: "",
      Job_No: "",
      Chassis_No: "",
      Ledg_Name: "",
      Cust_Id: "",
      Totl_Inv_Amt: "",
      Bal_Amt: "",
      Acnt_Remark: "",
      Time_Out: "",
      GP_No: "",
      GP_Date: "",
      INS_DO_NO: "",
      INS_REC_AMT: null,
      CUST_REC_AMT: null,
      UTR_NO: "",
      UTR_DATE: null,
      PART_EST: null,
      LAB_EST: null,
      TOT_EST: null,
      ACT_AMT_INC: null,
      GST_AMT_INC: null,
      TDS_AMT_INC: null,
      DISC_AMT_INC: null,
      PENDING_INSU: null,
      ACT_AMT_CUST: null,
      PENDING_CUST: null,
      VER_REM: "",
      MAN_APPR_REM: "",
      JOB_STATUS: "1",
      JOB_CARD_NO: "",
      GP_DTL: tabledata,
      Created_by: user?.name,
      Id: user?.id,
      LOC_CODE: user?.branch,
    });
    setTabledata([]);
    setGUID(null);
    setUTD(null);
    setveriFIed(null);
    fetchData();
  };

  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const handlePrintButton = () => {
    Print_api(GUID)
      .then((success) => {
        if (success) {
          setTimeout(() => {
            handlePrint();
          }, 1000);
        }
      })
      .catch((error) => {
        console.error("Error during print operation:", error);
      });
  };

  const model1 = () => {
    setIsDialogOpen1(true);
  };
  const model2 = () => {
    setIsDialogOpen2(true);
  };
  const model3 = () => {
    setIsDialogOpen4(true);
  };
  const model4 = () => {
    setIsDialogOpen5(true);
  };
  const model5 = () => {
    setIsDialogOpen6(true);
  };
  const model6 = () => {
    setIsDialogOpen7(true);
  };

  const VerifyClaim = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/VerifyClaim`,
        {
          VER_REM: formData.VER_REM,
          UTD: formData.UTD,
          ACC_APPR_CODE: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      showSideAlert("Entry Verified", "success");
      EntryView(UTD);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error Verifying Entry",
        text: error,
      });
      console.error("Error fetching data:", error);
    }
  };
  const VerifyEstMan = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/VerifyEstMan`,
        {
          UTD: formData.UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      showSideAlert("Sent for Verification", "success");
      EntryView(UTD);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error Verifying Entry",
        text: error,
      });
      console.error("Error fetching data:", error);
    }
  };
  const handleBack = () => {
    history.back();
  };
  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-12">
        <div className="p-2">
          <div className="animate-pulse-2s rounded-t bg-white dark:bg-dark mb-0 px-6 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1 gap-4">
              {/* Left side: Heading */}
              <h1 className="flex items-center gap-2 uppercase text-base sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                <FaTools className="" /> {/* you can change color/size */}
                Bodyshop Claim
              </h1>

              {/* Job status + dropdown together */}
              <div className="flex items-center gap-2">
                <h6 className="text-lg sm:text-sm md:text-lg lg:text-xl mb-0">
                  Job Status -
                </h6>
                <div className="border-x-2 border-y-2 w-32 sm:w-40 md:w-48 h-10 rounded-md">
                  <Eselect
                    name={"JOB_STATUS"}
                    option={option}
                    initialValue={formData.JOB_STATUS?.toString()}
                    handleInputChange={handleInputChange}
                    h={7}
                    required={true}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap justify-center sm:justify-end gap-2 sm:gap-4 w-full sm:w-auto">
                <Button variant={"save"} onClick={handlesave} disabled={UTD}>
                  Save
                </Button>
                <Button
                  variant={"update"}
                  onClick={handleUpdate}
                  disabled={!UTD}
                >
                  Update
                </Button>
                {user?.role1.includes("3.1.2") && (
                  <Button variant={"print"} onClick={model1} disabled={!UTD}>
                    Accounts Verify
                  </Button>
                )}
                <Button variant={"print"} onClick={model3} disabled={!UTD}>
                  Bodyshop Manager Verify
                </Button>
                <Button size={"default"} variant={"print"} onClick={handleBack}>
                  back
                </Button>
              </div>
            </div>
          </div>

          <div className="col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow animate-pulse-1s">
            <div className="w-full p-2">
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-10 md:col-span-2">
                  <Ainput
                    title={"Vehicle Reg. No."}
                    type={"text"}
                    name={"VEHREGNO"}
                    value={formData.VEHREGNO}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                    required={true}
                    onKeyDown={handlePrevData}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>

                <div className="flex items-center col-span-2 md:col-span-1">
                  <div
                    disabled={!user?.role1.includes("3.1.3")}
                    className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 md:mt-6 rounded-md bg-sky-500 cursor-pointer"
                  >
                    <LuRefreshCcwDot
                      className={`h-5 w-full mt-2 ${
                        isClicked1 ? "animate-spin" : ""
                      }`}
                      onClick={handlePrevData1}
                    />
                  </div>
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Ainput
                    title={"Chassis No."}
                    type={"text"}
                    name={"CHASS_NO"}
                    value={formData.CHASS_NO}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                    required={true}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Ainput
                    title={"Engine No."}
                    type={"text"}
                    name={"ENG_NO"}
                    value={formData.ENG_NO}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                    required={true}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Eselect
                    title={"Model Group"}
                    name={"MOD_GRP"}
                    option={ModlGrp}
                    initialValue={formData.MOD_GRP?.toString()}
                    handleInputChange={handleInputChange}
                    h={9}
                    redlabel="*"
                    required={true}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Eselect
                    title={"Model Name"}
                    name={"MOD_NAME"}
                    option={ModlName}
                    initialValue={formData.MOD_NAME?.toString()}
                    handleInputChange={handleInputChange}
                    h={9}
                    redlabel="*"
                    required={true}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Ainput
                    title={"Part Estimate"}
                    type={"number"}
                    name={"PART_EST"}
                    value={formData.PART_EST}
                    handleInputChange={handleInputChange}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Ainput
                    title={"Labour Estimate"}
                    type={"number"}
                    name={"LAB_EST"}
                    value={formData.LAB_EST}
                    handleInputChange={handleInputChange}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Ainput
                    title={"Total Estimate"}
                    type={"number"}
                    name={"TOT_EST"}
                    value={formData.TOT_EST}
                    handleInputChange={handleInputChange}
                    disabled={true}
                  />
                </div>
                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Ainput
                    title={"Imported Job Card No"}
                    type={"text"}
                    name={"JOB_CARD_NO"}
                    value={formData.JOB_CARD_NO}
                    handleInputChange={handleInputChange}
                    disabled={!user?.role1.includes("3.1.3")}
                  />
                </div>
                <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                  <Eselect
                    title={"Transaction Type"}
                    name={"CLAIM_TYPE"}
                    initialValue={formData.CLAIM_TYPE?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                    option={option1}
                    required={true}
                    disabled={!user?.role1.includes("3.1.3")}
                    h={9}
                  />
                </div>
                <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6 md:mt-6 ">
                  <Button
                    variant={"outline"}
                    onClick={model2}
                    className="w-full"
                  >
                    Upload Estimate Document
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="block uppercase bg-white dark:bg-dark text-sm font-bold p-2 h-9">
              {/* <EButton variant={"save"} onClick={windowbutton} className="mr-2">
                {sign}
              </EButton>{" "} */}
              Customer Details
            </p>
            <div className="animate-pulse-1s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
              <div className="w-full p-2">
                <div className="grid grid-cols-12 gap-1">
                  <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                    <Ainput
                      title={"Customer Name"}
                      type={"text"}
                      name={"CUST_NAME"}
                      value={formData.CUST_NAME}
                      handleInputChange={handleInputChange}
                      redlabel="*"
                      required={true}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                    <Ainput
                      title={"Mobile No."}
                      type={"text"}
                      name={"MOBILE"}
                      value={formData.MOBILE}
                      handleInputChange={handleInputChange}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <Ainput
                      title={"Email-ID"}
                      type={"text"}
                      name={"EMAIL"}
                      value={formData.EMAIL}
                      handleInputChange={handleInputChange}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-6 md:col-span-3 ">
                    <Eselect
                      title={"Insurance Company"}
                      name={"INS_COMP"}
                      option={insComp}
                      h={9}
                      initialValue={formData.INS_COMP?.toString()}
                      handleInputChange={handleInputChange}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <Ainput
                      title={"Expected Delivery Date"}
                      type={"date"}
                      name={"EXP_DELV_DATE"}
                      value={formData.EXP_DELV_DATE}
                      handleInputChange={handleInputChange}
                      disabled={!user?.role1.includes("3.1.3")}
                      redlabel="*"
                      required={true}
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <Ainput
                      title={"Service Advisor"}
                      type={"text"}
                      name={"SERV_ADV"}
                      value={formData.SERV_ADV}
                      handleInputChange={handleInputChange}
                      redlabel="*"
                      required={true}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </div>
                  <div className="col-span-12 sm:col-span-6 md:col-span-3">
                    <Ainput
                      title={"Mechanic Assigned"}
                      type={"text"}
                      name={"MECHANIC"}
                      value={formData.MECHANIC}
                      handleInputChange={handleInputChange}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
            <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
              <EButton
                variant={"save"}
                onClick={windowbutton2}
                className="mr-2"
              >
                {sign2}
              </EButton>{" "}
              {""}
              Document Upload
            </p>
            {windowshow2 && (
              <div
                disabled={!user?.role1.includes("3.1.3")}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 bg-slate-300 pt-4 gap-4  animate-pulse-1s"
              >
                {[0, 1, 2, 3, 4].map((index) => (
                  <div key={index} className="justify-center">
                    <div className="flex justify-center font-extrabold">
                      {index === 0
                        ? "Driving License"
                        : index == 1
                        ? "Customer Id Proof"
                        : index == 2
                        ? "Insurance Policy"
                        : index === 3
                        ? "Car Papers"
                        : index == 4
                        ? "Survey Report"
                        : ""}{" "}
                    </div>
                    <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                      <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                        {imageSrc[index] ? (
                          <FileViewer
                            fileLink={imageSrc[index]!}
                            celldata={"File Uploaded Sucessfully"}
                          />
                        ) : (
                          // <Image
                          //   width={80}
                          //   height={80}
                          //   src={imageSrc[index]!}
                          //   alt="Uploaded Images"
                          //   className="w-full h-full object-fill rounded-lg"
                          // />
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
                                ? "Driving License"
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
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </label>
                    </div>
                  </div>
                ))}
                {/* {[3, 4].map((index) => (
                  <div key={index}>
                    <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                      <label className="flex w-full h-40 sm:h-48 md:h-56 lg:h-64 xl:h-72 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                        {imageSrc[index] ? (
                          <FileViewer
                            fileLink={imageSrc[index]}
                            celldata={"File Uploaded Successfully"}
                          />
                        ) : (
                          <span className="font-medium text-primary dark:text-primary capitalize">
                            <div className="flex justify-center pb-2">
                              <FaRegFilePdf size={30} className="text-green" />
                            </div>
                            {index === 3 ? "Car Papers": index == 4 ? "Survey Report" :""} (PDF)
                          </span>
                        )}
                        <input
                          type="file"
                          className="hidden"
                          name="images"
                          accept="application/pdf"
                          onChange={(event) => handleFileChange(event, index)}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </label>
                    </div>
                  </div>
                ))} */}
              </div>
            )}
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
            <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
              <EButton
                variant={"save"}
                onClick={windowbutton1}
                className="mr-2"
              >
                {sign1}
              </EButton>{" "}
              {""}
              Insurance Details
            </p>
            {windowshow1 && (
              <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                <div className="w-full  p-2">
                  <div className="grid grid-cols-12 md:grid-cols-12 gap-1">
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title={"Claim No."}
                          type={"text"}
                          name={"CLAIM_NO"}
                          value={formData.CLAIM_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title={"Claim Sanctioned Amount"}
                          type={"text"}
                          name={"CLAIM_SAN_AMT"}
                          value={formData.CLAIM_SAN_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title={"Surveyor Name"}
                          type={"text"}
                          name={"SURV_NAME"}
                          value={formData.SURV_NAME}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title={"Surveyor Mobile No."}
                          type={"text"}
                          name={"SURV_MOB_NO"}
                          value={formData.SURV_MOB_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title={"File Submission Date"}
                          type={"date"}
                          name={"FILE_SUB_DATE"}
                          value={formData.FILE_SUB_DATE}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6  md:col-span-9">
                      <div className="">
                        <Ainput
                          title={"File Submission Delay(If Any)"}
                          type={"text"}
                          name={"RES_DELAY"}
                          value={formData.RES_DELAY}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title={"Rpt. Recd Date"}
                          type={"date"}
                          name={"RPT_RECD_DATE"}
                          value={formData.RPT_RECD_DATE}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-9">
                      <div className="">
                        <Ainput
                          title={"Rpt. Recd Delay(If Any)"}
                          type={"text"}
                          name={"RPT_DELAY_RES"}
                          value={formData.RPT_DELAY_RES}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
            <p className="block uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold mb-1 p-1">
              <EButton
                variant={"save"}
                onClick={windowbutton4}
                className="mr-2"
              >
                {sign4}
              </EButton>{" "}
              Claim Coordinator Section
            </p>

            {windowshow4 && (
              <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                <div className="w-full  p-2">
                  <div className="grid grid-cols-12 md:grid-cols-12 gap-1">
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title="Amount To be Received from Insurance Company"
                          type="number"
                          name="INS_REC_AMT"
                          value={formData.INS_REC_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        <Ainput
                          title="Insurance DO No"
                          type="text"
                          name="INS_DO_NO"
                          value={formData.INS_DO_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="UTR No"
                          type="text"
                          name="UTR_NO"
                          value={formData.UTR_NO}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="UTR Date"
                          type="date"
                          name="UTR_DATE"
                          value={formData.UTR_DATE}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="Actual Amount Received from Insurance Company"
                          type="number"
                          name="ACT_AMT_INC"
                          value={formData.ACT_AMT_INC}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="GST (Insurance)"
                          type="number"
                          name="GST_AMT_INC"
                          value={formData.GST_AMT_INC}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="TDS (Insurance)"
                          type="number"
                          name="TDS_AMT_INC"
                          value={formData.TDS_AMT_INC}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="Discount (Insurance)"
                          type="number"
                          name="DISC_AMT_INC"
                          value={formData.DISC_AMT_INC}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="Pending Amount from Insurance Company"
                          type="number"
                          name="PENDING_INSU"
                          value={formData.PENDING_INSU}
                          handleInputChange={handleInputChange}
                          disabled={true}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6">
                      <div className="">
                        {" "}
                        <Button
                          variant={"outline"}
                          onClick={model4}
                          className="w-full"
                        >
                          Upload Insurance DO
                        </Button>
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6">
                      <div className="">
                        {" "}
                        <Button
                          variant={"outline"}
                          onClick={model6}
                          className="w-full"
                        >
                          Upload Assessment Report
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-12 md:grid-cols-12 gap-1">
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="Amount To be Received from Customer"
                          type="number"
                          name="CUST_REC_AMT"
                          value={formData.CUST_REC_AMT}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="Actual Amount Received"
                          type="number"
                          name="ACT_AMT_CUST"
                          value={formData.ACT_AMT_CUST}
                          handleInputChange={handleInputChange}
                          disabled={!user?.role1.includes("3.1.3")}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3">
                      <div className="">
                        {" "}
                        <Ainput
                          title="Pending Amount from Customer"
                          type="number"
                          name="PENDING_CUST"
                          value={formData.PENDING_CUST}
                          handleInputChange={handleInputChange}
                          disabled={true}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-3 mt-6">
                      <div className="">
                        {" "}
                        <Button variant={"outline"} onClick={model5}>
                          Upload Customer Invoice
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10">
            <p className="block uppercase rounded-lg bg-white dark:bg-dark text-xs font-bold mb-1 p-1">
              <EButton
                variant={"save"}
                onClick={windowbutton3}
                className="mr-2"
              >
                {sign3}
              </EButton>{" "}
              Billing , Payments & Gatepass
            </p>
            {windowshow3 && (
              <div className="col-span-12 mt-4">
                <div className="w-full p-2">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"Gatepass Serial No."}
                        type={"text"}
                        name={"GP_No"}
                        value={formData.GP_No}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"GP Date"}
                        type={"date"}
                        name={"GP_Date"}
                        value={formData.GP_Date}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"Out Time"}
                        type={"time"}
                        name={"Time_Out"}
                        value={formData.Time_Out}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-6 md:col-span-3">
                      <Ainput
                        title={"BI Invoice No."}
                        type={"text"}
                        name={"DMS_InvNo"}
                        value={formData.DMS_InvNo}
                        handleInputChange={handleInputChange}
                        onKeyDown={(e) => {
                          if (e.key === "Tab") {
                            handleBillsData();
                          }
                        }}
                        isHighlight={true}
                        disabled={GUID}
                      />
                    </div>
                    <div className="flex items-center col-span-6 md:col-span-1">
                      <div
                        disabled={user?.role1.includes("3.1.1")}
                        className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 md:mt-6 rounded-md bg-sky-500 cursor-pointer"
                      >
                        <LuRefreshCcwDot
                          className={`h-5 w-full mt-2 ${
                            isClicked1 ? "animate-spin" : ""
                          }`}
                          onClick={handleBillsData}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"BI Invoice Date"}
                        type={"date"}
                        name={"DMS_InvDt"}
                        value={formData.DMS_InvDt}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"BI Invoice Value"}
                        type={"text"}
                        name={"Est_Val"}
                        value={formData.Est_Val}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-6 md:col-span-3">
                      <Ainput
                        title={"BR Invoice No."}
                        type={"text"}
                        name={"BR_InvNo"}
                        value={formData.BR_InvNo}
                        handleInputChange={handleInputChange}
                        onKeyDown={(e) => {
                          if (e.key === "Tab") {
                            handleBillsData();
                          }
                        }}
                        isHighlight={true}
                        disabled={GUID}
                      />
                    </div>
                    <div className="flex items-center col-span-6 md:col-span-1">
                      <div
                        disabled={user?.role1.includes("3.1.1")}
                        className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 md:mt-6 rounded-md bg-sky-500 cursor-pointer"
                      >
                        <LuRefreshCcwDot
                          className={`h-5 w-full mt-2 ${
                            isClicked1 ? "animate-spin" : ""
                          }`}
                          onClick={handleBillsData}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"BR Invoice Date"}
                        type={"date"}
                        name={"BR_InvDt"}
                        value={formData.BR_InvDt}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"BR Invoice Value"}
                        type={"text"}
                        name={"BR_INV_AMT"}
                        value={formData.BR_INV_AMT}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                      <Ainput
                        title={"Jobcard No."}
                        type={"text"}
                        name={"Job_No"}
                        value={formData.Job_No}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                      <Ainput
                        title={"Vehicle No. on Bill"}
                        type={"text"}
                        name={"Chassis_No"}
                        value={formData.Chassis_No}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-4">
                      <Ainput
                        title={"Customer Name on Bill"}
                        type={"text"}
                        name={"Ledg_Name"}
                        value={formData.Ledg_Name}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                      <Ainput
                        title={"Customer ID on Bill"}
                        type={"text"}
                        name={"Cust_Id"}
                        value={formData.Cust_Id}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-2">
                      <Ainput
                        title={"Total Invoice Amount"}
                        type={"text"}
                        name={"Totl_Inv_Amt"}
                        value={formData.Totl_Inv_Amt}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-12">
                      <Ainput
                        title={"Accountant Remark"}
                        type={"text"}
                        name={"Acnt_Remark"}
                        value={formData.Acnt_Remark}
                        handleInputChange={handleInputChange}
                        disabled={GUID}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-4">
                      <SmallTitle text={"Balance Amount"} />
                      <Ainput
                        type={"text"}
                        name={"Bal_Amt"}
                        value={formData.Bal_Amt}
                        handleInputChange={handleInputChange}
                        disabled={true}
                      />
                    </div>

                    <div className="col-span-12 md:col-span-4 mt-10">
                      <div className="flex flex-wrap gap-4">
                        {!GUID ? (
                          <>
                            {user?.role1.includes("3.1.1") && UTD && (
                              <EButton
                                variant="save"
                                onClick={handlesaveGatepPass}
                              >
                                Save & Print Gatepass
                              </EButton>
                            )}
                          </>
                        ) : (
                          <>
                            {UTD && GUID && (
                              <EButton
                                variant="save"
                                onClick={handlePrintButton}
                              >
                                Print Gatepass
                              </EButton>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Data Table */}
                  <div className="md:col-span-12  ">
                    <DataTable
                      columns={columns1}
                      h
                      data={tabledata}
                      Title={"Account Receipts"}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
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
                    disabled={veriFIed ? true : false}
                  />
                </div>
                <div className="col-span-12 text-center">
                  {!veriFIed ? (
                    <EButton variant={"save"} onClick={VerifyClaim}>
                      Verify Claim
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
      <Dialog open={isDialogOpen4} onOpenChange={setIsDialogOpen4}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[400px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Send for Verification</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 text-lg gap-4 p-4">
                <div className="col-span-12">
                  {" "}
                  <ATextArea
                    title="Approver Remark"
                    name="MAN_APPR_REM"
                    type="text"
                    rows={"2"}
                    value={formData.MAN_APPR_REM}
                    handleInputChange={handleInputChange}
                    disabled={true}
                  />
                </div>
                <div className="col-span-12 text-center">
                  {MAnStat == 1 ? (
                    <div className="flex gap-2 justify-center">
                      <LottieAnimation />
                    </div>
                  ) : MAnStat == 5 ? (
                    <div className="flex gap-2 justify-center">
                      <LottieAnimationpending />
                    </div>
                  ) : (
                    <div className="flex gap-2 justify-center">
                      <LottieAnimationReject />
                    </div>
                  )}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
        <DialogContent
          className="w-[1200px] md:h-[650px] dark:bg-primaryop bg-off xs:h-[400px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>Upload DMS Estimation Document</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div key="5">
                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                  <label className="flex w-full h-[600px] items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    {imageSrc[5] ? (
                      <FileViewer
                        fileLink={imageSrc[5]}
                        celldata={"File Uploaded Sucessfully"}
                      />
                    ) : (
                      <span className="font-medium text-primary dark:text-primary capitalize">
                        <div className="flex justify-center pb-2">
                          <FaRegFilePdf size={30} className="text-green" />
                        </div>
                        Upload PDF
                      </span>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      name="images"
                      accept="application/pdf"
                      onChange={(event) => handleFileChange(event, 5)}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </label>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen5} onOpenChange={setIsDialogOpen5}>
        <DialogContent
          className="lg:w-[1000px] lg:h-[600px] md:w-[1300px] md:h-[650px] w-[350px] h-[450px] dark:bg-primaryop bg-off"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle className="mb-2 mt-1">Upload Insurance DO</DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div key="6">
                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                  <label className="flex w-[340px] h-[400px] lg:w-[1000px] lg:h-[550px] items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    {imageSrc[6] ? (
                      // <Image
                      //   width={80}
                      //   height={80}
                      //   src={imageSrc[6]!}
                      //   alt="Uploaded Images"
                      //   className="w-full h-full object-fill rounded-lg"
                      // />
                      <FileViewer
                        fileLink={imageSrc[6]!}
                        celldata={"File Uploaded Sucessfully"}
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
                          Insurance DO (Image)
                        </span>
                      </span>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      name="images"
                      accept="image/png, image/jpeg, image/jpg"
                      onChange={(event) => handleFileChange(event, 6)}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </label>
                </div>
              </div>
              {/* <div key="6">
                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                  <label className="flex w-full h-[600px] items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    {imageSrc[6] ? (
                      <FileViewer fileLink={imageSrc[6]} celldata={"File Uploaded Sucessfully"} />
                    ) : (
                      <span className="font-medium text-primary dark:text-primary capitalize">
                        <div className="flex justify-center pb-2">
                          <FaRegFilePdf size={30} className="text-green" />
                        </div>
                        Upload PDF
                      </span>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      name="images"
                      accept="application/pdf"
                      onChange={(event) => handleFileChange(event, 6)}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </label>
                </div>
              </div> */}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen6} onOpenChange={setIsDialogOpen6}>
        <DialogContent
          className="lg:w-[1000px] lg:h-[600px] md:w-[1300px] md:h-[650px] w-[350px] h-[450px] dark:bg-primaryop bg-off"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle className="mb-2 mt-1">
              Upload Customer Invoice
            </DialogTitle>
            <hr className="ml-2 bg-body-color" />
            <DialogDescription>
              <div key="7">
                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                  <label className="flex w-[340px] h-[400px] lg:w-[1000px] lg:h-[550px] items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    {imageSrc[7] ? (
                      // <Image
                      //   width={80}
                      //   height={80}
                      //   src={imageSrc[7]!}
                      //   alt="Uploaded Images"
                      //   className="w-full h-full object-fill rounded-lg"
                      // />
                      <FileViewer
                        fileLink={imageSrc[7]!}
                        celldata={"File Uploaded Sucessfully"}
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
                          Customer Invoice (Image)
                        </span>
                      </span>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      name="images"
                      accept="image/png, image/jpeg, image/jpg"
                      onChange={(event) => handleFileChange(event, 7)}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </label>
                </div>
              </div>
              {/* <div key="7">
                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                  <label className="flex w-full h-[600px] items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    {imageSrc[7] ? (
                      <FileViewer
                        fileLink={imageSrc[7]}
                        celldata={"File Uploaded Sucessfully"}
                      />
                    ) : (
                      <span className="font-medium text-primary dark:text-primary capitalize">
                        <div className="flex justify-center pb-2">
                          <FaRegFilePdf size={30} className="text-green" />
                        </div>
                        Upload PDF
                      </span>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      name="images"
                      accept="application/pdf"
                      onChange={(event) => handleFileChange(event, 7)}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </label>
                </div>
              </div> */}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpen7} onOpenChange={setIsDialogOpen7}>
        <DialogContent
          className="lg:w-[1000px] lg:h-[600px] md:w-[1300px] md:h-[650px] w-[350px] h-[450px] dark:bg-primaryop bg-off"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle className="mb-2 mt-1">
              Upload Assessment Report
            </DialogTitle>
            <hr className="mb-2 mt-1 bg-body-color" />
            <DialogDescription>
              <div key="8">
                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                  <label className="flex w-[340px] h-[400px] lg:w-[1000px] lg:h-[550px] items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    {imageSrc[8] ? (
                      <FileViewer
                        fileLink={imageSrc[8]!}
                        celldata={"File Uploaded Sucessfully"}
                      />
                    ) : (
                      // <Image
                      //   width={80}
                      //   height={80}
                      //   src={imageSrc[8]!}
                      //   alt="Uploaded Images"
                      //   className="w-full h-full object-fill rounded-lg"
                      // />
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
                          Customer Invoice (Image)
                        </span>
                      </span>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      name="images"
                      accept="image/png, image/jpeg, image/jpg"
                      onChange={(event) => handleFileChange(event, 8)}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </label>
                </div>
              </div>
              {/* <div key="8">
                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                  <label className="flex w-full h-[600px] items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                    {imageSrc[8] ? (
                      <FileViewer
                        fileLink={imageSrc[8]}
                        celldata={"File Uploaded Sucessfully"}
                      />
                    ) : (
                      <span className="font-medium text-primary dark:text-primary capitalize">
                        <div className="flex justify-center pb-2">
                          <FaRegFilePdf size={30} className="text-green" />
                        </div>
                        Upload PDF
                      </span>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      name="images"
                      accept="application/pdf"
                      onChange={(event) => handleFileChange(event, 8)}
                      disabled={!user?.role1.includes("3.1.3")}
                    />
                  </label>
                </div>
              </div> */}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <div className=" hidden print:block" ref={componentRef}>
        <Printpage
          company={company}
          GpData={GpData}
          GpDtlData={GpDtlData}
          BscData={BscData}
          MarutiLogo={MarutiLogo}
          compLogo={compLogo}
        ></Printpage>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </main>
  );
}
