"use client";
import React, { useEffect, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import EmpTabs from "./EmpTabs";
import Einput from "@/components/atoms/Einput";
// import SelectSearch from "@/components/atoms/Select";
import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { HashLoader } from "react-spinners";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog2";
import { v4 as uuidv4 } from "uuid";
import Swal from "sweetalert2";
import { EmpcodeGenerate } from "@/action/employeemaster";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useSearchParams, useRouter } from "next/navigation";
import FileViewer from "@/components/atoms/Fileviewer";
import { FaUsers } from "react-icons/fa";
import DigiLockerVerification from "@/components/Digilocker/DigiLockerVerification";

const intialdata = {
  Comp_Code: null,
  SrNo: null,
  Created_by: "admin",
  EmpMst: {
    EMPCODE: null,
    MSPIN: null,
    TITLE: null,
    EMPFIRSTNAME: null,
    EMPLASTNAME: null,
    PERMANENTADDRESS1: null,
    PERMANENTADDRESS2: null,
    MOBILE_NO: null,
    landline_no: null,
    Father_Mob: null,
    Mother_Mob: null,
    Spouse_Mob: null,
    CNATIONALITY: null,
    PCITY: null,
    PPINCODE: null,
    PSTATE: null,
    CURRENTADDRESS1: null,
    CURRENTADDRESS2: null,
    CCITY: null,
    CPINCODE: null,
    CSTATE: null,
    LANDLINENO: null,
    MOBILENO: null,
    EMERGENCYNAME: null,
    EMERGENCYNO: null,
    PANNO: null,
    PASSPORTNO: null,
    PASSEXPIRYDATE: null,
    driving_licence: null,
    columndoc_type: null,
    BLOODGROUP: null,
    DOB: null,
    GENDER: null,
    MARITALSTATUS: null,
    DOM: null,
    SKILLS: null,
    BASICQUALIFICATION: null,
    PROFESSIONALQUALIFICATION: null,
    FATHERNAME: null,
    FATHEROCCUPATION: null,
    FATHERCONTACTNO: null,
    MOTHERNAME: null,
    MOTHERCONTACTNO: null,
    SPOUSENAME: null,
    SPOUSECONTACTNO: null,
    SPOUSEGENDER: null,
    SIBLINGNAME: null,
    SIBLINGCONTACTNO: null,
    PREVIOUSCOMPANYNAME: null,
    PRECOMPCITY: null,
    PRECOMPCONTACTNO: null,
    PREJOININGDATE: null,
    PREENDDATE: null,
    PREDESIGNATION: null,
    EMPREFERENCENAME: null,
    REFERENCEDESIGNATION: null,
    ISMEDICALATTENTION: null,
    ISSERIOUSILLNESS: null,
    ISALLERGIES: null,
    CORPORATEMAILID: null,
    Created_by: null,
    CURRENTJOINDATE: null,
    PAYMENTMODE: null,
    BANKNAME: null,
    BANKACCOUNTNO: null,
    EMPLOYEETYPE: null,
    ORGANISATIONNAME: null,
    SBU_FUNCTION: null,
    DIVISION: null,
    REGION: null,
    UNIT: null,
    SECTION: null,
    LEVEL: null,
    uidno: null,
    pfper: null,
    esiper: null,
    PFNO: null,
    ESINO: null,
    Ledger_Code: null,
    Acnt_Loc: null,
    UAN_No: null,
    EmpType: null,
    IsMSPN: null,
    MSPN_DTL: null,
    ESI_DEDUCTION: null,
    PF_DEDUCTION: null,
    pro_tax: null,
    TCS_Rate: null,
    Rec_Date: null,
    ifsc_code: null,
    pre_Exp: null,
    Interview_Date: null,
    Sal_Region: null,
    LWFNO: null,
    Emp_Ac_Name: null,
    PF_Date: null,
    ESI_Date: null,
    PASSPORT_EXPDATE: null,
    Punch_Type: null,
    PAY_CODE: null,
    Sal_Hold: null,
    InBudget: false,
    Induction_Done: false,
    ExitInterview_Done: false,
    LOCATION: null,
    ROLE: null,
    EMPLOYEEDESIGNATION: null,
    GRADE: null,
    SUPERVISORID: null,
    SUPERVISOR: null,
    ISTIMEVALIDATION: null,
    ISPAYROLL: null,
    PAYCYCLEDURATION: null,
    PROBATIONPERIOD: null,
    PROBATIONLEAVES: null,
    NOTICEPERIOD: null,
    RELCODE: null,
    Exp_Date: null,
    Export_Type: 1,
    Loc_Code: null,
    ServerId: 1,
    DRIVINGLIC_ISSUEDATE: null,
    DRIVINGLIC_ISSUEPALACE: null,
    ACCOUNT_TYPE: null,
    PFTRUST_NO: null,
    EMPHEIGHT: null,
    EMPWEIGHT: null,
    P_NATIONALITY: null,
    UID_NO: null,
    ALTERNET_MAIL: null,
    EMPDEPENDENT: null,
    CHILDREN_DETAIL: null,
    LANGUAGE_DETAIL: null,
    NOMINEE_DETAIL: null,
    EMP_SHIFT: null,
    PF: null,
    PFSALARY_LIMIT: null,
    LWF: null,
    ESI_AMOUNT: null,
    BONUS_AMOUNT: null,
    MONTHLY_CTC: null,
    ANNUAL_CTC: null,
    COMP_NAME: null,
    JOINING_TYPE: null,
    BRANCH: null,
    EMP_STATUS: null,
    USR_NAME: null,
    APPLICATION_ID: null,
    APPROVED_AUTHO: null,
    BIOMETRIC_ID: null,
    PROPOSEDRETIRE_DATE: null,
    LASTWOR_DATE: null,
    RELEVE_STATUS: null,
    ADUSER_NAME: null,
    EXT_NO: null,
    AUTOMAILER: null,
    WEEKLYOFF: null,
    RESIGN_APPR: null,
    AX_EMP_CODE: null,
    AX_BAL: null,
    Prob_period: null,
    empcode2: null,
    empcode3: null,
    empcode4: null,
    ADHARNO: null,
    pfnumber: null,
    esinumber: null,
    ein: null,
    mobile_limit: null,
    IEMI: null,
    IsRW: null,
    Reporting_1: null,
    Reporting_2: null,
    Reporting_3: null,
    App_Mispunch: null,
    App_Leave: null,
    App_Attendance: null,
    FCM_TockenId: null,
    Android_ID: null,
    multi_loc: null,
    Token: null,
    Is_Profile_Filled: null,
    mPunch: null,
    mApprove: null,
    mMispunch: null,
    mLeave: null,
    mCalender: null,
    mDeviceLog: null,
    mAttendanceLog: null,
    mLocationLog: null,
    mToDoList: null,
    mSuggestions: null,
    mUpdateIMEI: null,
    mTrackingReport: null,
    mLiveLocation: null,
    mAssetScan: null,
    mGeoFenceSetting: null,
    adhar: null,
    pan: null,
    salary: null,
    other: null,
    BONUS: null,
    MOBILE_RIGHTS: null
  },
  EmpEdu: [],
  EmpLang: [],
  EmpItSkill: [],
  EmpExperience: [],
  AssetIssue: [],
  EmpFamily: [],
  ImgSourseArray: [],
  ImgSourseArray1: [],
  imageSrc: null,
  imageSrc1: null,
};

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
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

// Example usage:

export default function Home() {
  const router = useRouter();
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [empcode, setEmpcode] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [UpdateDisable, setUpdateDisable] = useState(true);
  const [SaveDisable, setSaveDisable] = useState(false);
  const [adharSrc, setadharSrc] = useState(null);
  const [panSrc, setpanSrc] = useState(null);
  const [salarySrc, setsalarySrc] = useState(null);
  const [otherSrc, setOtherSrc] = useState(null);
  const [cityoption, setCityoption] = useState([]);
  const [divisionoption, setDivisionoption] = useState([]);
  const [empDataRefresh, setEmpDataRefresh] = useState(false);
  const [EMPLOYEEDESIGNATIONoption, setEMPLOYEEDESIGNATIONoption] = useState(
    []
  );
  const [Empshiftoption, setEmpshiftoption] = useState([]);
  const [locationnoption, setlocationnoption] = useState([]);
  const [SECTIONoption, setSECTIONoption] = useState([]);
  const [STATEoption, setSTATEoption] = useState([]);
  const [MasterData, setMasterData] = useState([]);
  const [SalRegionoption, setSalRegionoption] = useState([]);
  const [isDigiOpen, setIsDigiOpen] = useState(false);
  const [documentData, setDocumentData] = useState<any>(null);

  const searchParams = useSearchParams();
  const Empcode = searchParams.get("UTD");

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const data = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/masters`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/findallemp`,
        {
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const convertValuesToString = (array) => {
        return array.map((obj) => {
          return {
            label: obj.label,
            value: String(obj.value),
          };
        });
      };
      const masters = data.data.data;
      console.log(masters, "data");
      console.log(result.data?.data, "result.data?.data");

      setMasterData(masters);
      setCityoption(convertValuesToString(masters.CITY));
      setDivisionoption(convertValuesToString(masters.DIVISION));
      setEMPLOYEEDESIGNATIONoption(
        convertValuesToString(masters.EMPLOYEEDESIGNATION)
      );
      setEmpshiftoption(convertValuesToString(masters.EMP_SHIFT));
      setlocationnoption(convertValuesToString(masters.LOCATION));
      setSECTIONoption(convertValuesToString(masters.SECTION));
      setSTATEoption(convertValuesToString(masters.STATE));
      setSalRegionoption(convertValuesToString(masters.Sal_Region));
      setEmpcode(result.data?.data);
    };
    fetchData();
  }, [empDataRefresh]);

  const handleEmpChange = async (name: string, value: string | number) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/${value}`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response.data.data, "response.data.data");
      const { ApprMst, EmpMst, docPaths } = response.data.data;
      const { approver1_A, approver2_A, approver3_A } = ApprMst || {};

      // ✅ Start mapping from docPaths[1] onwards
      const docFieldNames = [
        "adhar", // should be docPaths[1]
        "pan", // docPaths[2]
        "salary", // docPaths[3]
        "other1", // docPaths[4]
        "other2", // docPaths[5]
        "other3", // docPaths[6]
        "other4", // docPaths[7]
      ];

      const mappedDocPaths: Record<string, string | null> = {};

      for (let i = 0; i < docFieldNames.length; i++) {
        const url = docPaths?.[i + 1] || null; // Offset by +1
        mappedDocPaths[docFieldNames[i]] = url;
      }

      console.log("Mapped Doc Fields:", mappedDocPaths);
      console.log("EmpMstEmpMst", EmpMst);

      setFormData({
        ...response.data.data,
        EmpMst: {
          ...EmpMst,
          ...mappedDocPaths,
          Reporting_1: approver1_A,
          Reporting_2: approver2_A,
          Reporting_3: approver3_A,
          Cnf_BANKACCOUNTNO: EmpMst?.BANKACCOUNTNO,
          [name]: value,
        },
      });

      setProfileSrc(response.data.data.EmpMst.profile);
      setUpdateDisable(false);
      setSaveDisable(true);
    } catch (error) {
      console.error("Error loading employee data:", error);
    }
  };

  useEffect(() => {
    if (!formData?.EmpMst?.profile && formData?.EmpMst?.photo) {
      setFormData((prev) => ({
        ...prev,
        EmpMst: {
          ...prev.EmpMst,
          photo: prev.EmpMst.photo,
        },
      }));
      console.log(formData?.EmpMst?.photo, "mmm");
    }
  }, []);

  const GenderOptions = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
    { value: "Other", label: "Other" },
  ];
  const MrOptions = [
    { value: "mr.", label: "Mr." },
    { value: "mrs.", label: "Mrs." },
    { value: "miss.", label: "Miss." },
    { value: "dr.", label: "Dr." },
    { value: "prof.", label: "Prof." },
  ];
  const Type = [
    { value: "1", label: "Regular" },
    { value: "2", label: "Casual" },
  ];

  const [Collectedata, setCollectedData] = useState({
    CollectData: "",
  });

  // image upload

  const [profileSrc, setProfileSrc] = useState(null);
  const [profileSrc1, setProfileSrc1] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();

      reader.onload = (e) => {
        setProfileSrc(e.target.result);
      };

      reader.readAsDataURL(file);
      setProfileSrc1(file ? file : formData.EmpMst.profile);
      // setFormData((prevData) => ({
      //   ...prevData,
      //   profile: file,
      // }));
    } else {
      setProfileSrc(null);
      setFormData((prevData) => ({
        ...prevData,
        profile: "",
      }));
    }
  };

  const handleInputChange = (name: string, value: string | number) => {
    console.log(name, " ", value);

    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      EmpMst: {
        ...prevData.EmpMst,
        [name]: value,
      },
    }));
  };

  const handleLocationChange = async (name: string, value: string | number) => {
    handleInputChange(name, value); // update location in formData

    if (name === "LOCATION" && value && !Empcode) {
      await Generatecodeforlocation(value);
    }
  };

  const Generatecodeforlocation = async (location) => {
    try {
      if (!location) {
        await Swal.fire({
          icon: "warning",
          title: "Please select a location before generating the code.",
        });
        return;
      }
  
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/generateCode`,
        { branch: location },
        { headers: { compcode: user?.Comp_Code } }
      );  
      if (result.status === 201) {
        await Swal.fire({
          icon: "error",
          title: result.data.message,
        });
        return;
      }
  
      const code = result?.data?.code;
  
      setFormData((prev) => ({
        ...prev,
        EmpMst: {
          ...prev.EmpMst,
          EMPCODE: code,
        },
      }));
  
      setIsGenerate(true);
    } catch (error) {
      console.error("Error generating code:", error);
  
      await Swal.fire({
        icon: "error",
        title: error?.response?.data?.message || "Failed to generate code",
      });
    }
  };
  

  const handleUpdate = async () => {
    if (dobStr && domStr) {
      const dobDate = new Date(dobStr);
      const domDate = new Date(domStr);

      if (isNaN(dobDate.getTime()) || isNaN(domDate.getTime())) {
        showSideAlert(
          "Invalid date format. Please enter valid dates.",
          "error"
        );
        return;
      }

      // Convert both to YYYY-MM-DD string for safe string comparison
      const dobFormatted = `${dobDate.getFullYear()}-${String(
        dobDate.getMonth() + 1
      ).padStart(2, "0")}-${String(dobDate.getDate()).padStart(2, "0")}`;
      const domFormatted = `${domDate.getFullYear()}-${String(
        domDate.getMonth() + 1
      ).padStart(2, "0")}-${String(domDate.getDate()).padStart(2, "0")}`;

      console.log("dobFormatted", dobFormatted);
      console.log("domFormatted", domFormatted);

      if (domFormatted < dobFormatted) {
        showSideAlert(
          "Date of Anniversary cannot be before Date of Birth",
          "warning"
        );
        return;
      }
    }

    if (interviewDateStr && preJoiningDateStr) {
      const interviewDate = new Date(interviewDateStr);
      const preJoiningDate = new Date(preJoiningDateStr);

      if (isNaN(interviewDate) || isNaN(preJoiningDate)) {
        showSideAlert(
          "Invalid date format. Please enter valid dates.",
          "error"
        );
        return;
      }

      if (preJoiningDate < interviewDate) {
        showSideAlert(
          "Joining date cannot be before interview date",
          "warning"
        );
        return;
      }
    }

    if (preJoiningDateStr && resignationDateStr) {
      const preJoiningDate = new Date(preJoiningDateStr);
      const resignationDate = new Date(resignationDateStr);

      if (isNaN(preJoiningDate.getTime()) || isNaN(resignationDate.getTime())) {
        showSideAlert(
          "Invalid date format. Please enter valid dates.",
          "error"
        );
        return;
      }

      if (preJoiningDate >= resignationDate) {
        showSideAlert(
          "Joining date must be after the resignation submission date.",
          "warning"
        );
        return;
      }
    }

    const mobileNo = formData?.EmpMst?.MOBILE_NO;

    if (mobileNo) {
      const mobileTrimmed = mobileNo.toString().trim();

      // Regex: Starts with 6-9 and followed by 9 digits
      const isValidMobile = /^[6-9][0-9]{9}$/.test(mobileTrimmed);

      if (!isValidMobile) {
        showSideAlert(
          "Invalid Mobile number. It should be 10 digits starting with 6, 7, 8, or 9.",
          "warning"
        );
        return;
      }
    }

    const panNo = formData?.EmpMst?.PANNO;

    if (panNo) {
      const panTrimmed = panNo.toString().trim().toUpperCase();

      // PAN format: 5 letters + 4 digits + 1 letter
      const isValidPAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panTrimmed);

      if (!isValidPAN) {
        showSideAlert(
          "Invalid PAN Card No. Format should be ABCDE1234F",
          "warning"
        );
        return;
      }
    }

    const adharNo = formData?.EmpMst?.UID_NO;

    // Allow if null, undefined or empty string
    if (adharNo) {
      const adharTrimmed = adharNo.toString().trim();

      // Check if it’s exactly 12 digits
      const isValidAadhar = /^\d{12}$/.test(adharTrimmed);

      if (!isValidAadhar) {
        showSideAlert("Aadhar number must be exactly 12 digits", "warning");
        return;
      }
    }

    const passportNo = formData?.EmpMst?.PASSPORTNO;

    if (passportNo) {
      const passportTrimmed = passportNo.toString().trim().toUpperCase();

      // Indian passport format: 1 letter + 7 digits
      const isValidPassport = /^[A-PR-WY][0-9]{7}$/.test(passportTrimmed);

      if (!isValidPassport) {
        showSideAlert(
          "Invalid Passport number. Format should be A1234567",
          "warning"
        );
        return;
      }
    }

    // const licenseNo = formData?.EmpMst?.DRIVINGLIC_ISSUEPALACE;

    // if (licenseNo) {
    //   const licenseTrimmed = licenseNo.toString().trim().toUpperCase();

    //   // Allow 7 or 8 digits at the end
    //   const isValidLicense =
    //     /^[A-Z]{2}[0-9]{2}[-\s]?[0-9]{4}[-\s]?[0-9]{7}$/.test(licenseTrimmed);

    //   if (!isValidLicense) {
    //     showSideAlert(
    //       "Invalid Driving License number. Format should be like DL-1420110012345 or DL14 20110012345",
    //       "warning"
    //     );
    //     return;
    //   }
    // }

    if (formData.EmpMst.Father_Mob && formData.EmpMst.Father_Mob.length < 10) {
      showSideAlert(
        "Father's Mobile Number must be at least 10 digits.",
        "error"
      );
      return; // stop save
    }

    if (email && !emailRegex.test(email)) {
      showSideAlert("Please enter a valid Email Address.", "error");
      return; // stop the save
    }

    if (
      formData.EmpMst.MOTHERCONTACTNO &&
      formData.EmpMst.MOTHERCONTACTNO.length < 10
    ) {
      showSideAlert(
        "Mother's Mobile Number must be at least 10 digits.",
        "error"
      );
      return; // stop save
    }

    if (formData.EmpMst.PPINCODE && formData.EmpMst.PPINCODE.length < 6) {
      showSideAlert("Pincode Number must be at least 6 digits.", "error");
      return; // stop save
    }
    setIsDialogOpen(true);
    setIsLoading(true);
    try {
      const formDataToSend = new FormData();
      console.log(formData, "formDataupdate");
      if (Object.keys(formData).length > 0) {
        formDataToSend.append("formData", JSON.stringify(formData));
      }
      if (profileSrc1) {
        const fileName = uuidv4();
        const fileType = profileSrc1.type.split("/")[1]; // Extract the file extension
        formDataToSend.append(
          "profile",
          profileSrc1,
          `${fileName}.${fileType}`
        );
      }

      if (formData.EmpMst.adhar instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          "adhar",
          formData.EmpMst.adhar,
          `${fileName}.${formData.EmpMst.adhar.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.pan instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `pan`,
          formData.EmpMst.pan,
          `${fileName}.${formData.EmpMst.pan.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.salary instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `salary`,
          formData.EmpMst.salary,
          `${fileName}.${formData.EmpMst.salary.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.other1 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other1`,
          formData.EmpMst.other1,
          `${fileName}.${formData.EmpMst.other1.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.other2 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other2`,
          formData.EmpMst.other2,
          `${fileName}.${formData.EmpMst.other2.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.other3 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other3`,
          formData.EmpMst.other3,
          `${fileName}.${formData.EmpMst.other3.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.other4 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other4`,
          formData.EmpMst.other4,
          `${fileName}.${formData.EmpMst.other4.type?.split("/")[1]}`
        );
      }
      console.log(formData.EmpMst.otherpdf, "formData.EmpMst.otherpdf");
      if (formData.EmpMst.otherpdf instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `otherpdf`,
          formData.EmpMst.otherpdf,
          `${fileName}.${formData.EmpMst.otherpdf.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.Separation1 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `Separation1`,
          formData.EmpMst.Separation1,
          `${fileName}.${formData.EmpMst.Separation1.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.Separation2 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `Separation2`,
          formData.EmpMst.Separation2,
          `${fileName}.${formData.EmpMst.Separation2.type?.split("/")[1]}`
        );
      }
      // const isEmptyObject = (obj: any) =>
      //   obj && typeof obj === "object" && Object.keys(obj).length === 0;

      // Check for any empty object in the arrays
      // const arrayFields = [
      //   "EmpEdu",
      //   "EmpLang",
      //   "EmpItSkill",
      //   "EmpExperience",
      //   "EmpFamily",
      // ];

      // for (const field of arrayFields) {
      //   if (Array.isArray(formData[field])) {
      //     const hasEmpty = formData[field].some((item) => isEmptyObject(item));
      //     if (hasEmpty) {
      //       showSideAlert(
      //         `Cannot update. Empty object found in "${field}" section.`,
      //         "error"
      //       );
      //       return;
      //     }
      //   }
      // }
      console.log(formData, "aaaaaaaaaaaaaaaaaaaaaaa");
      formDataToSend.append(`User`, user?.EMPCODE);
      formDataToSend.append(`LASTMODI_BY`, user?.name);

      console.log(formDataToSend, "update");

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/update/${formData.EmpMst.EMPCODE}`,
        formDataToSend,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            user_id: user?.id
          },
        }
      );

      // Assuming you want to handle the response here
      if (response.status == 200) {
        showSideAlert("DATA UPDATED SUCCESSFULLY", "success");
        setFormData({
          Created_by: user?.name,
          SrNo: "",
          EmpMst: {
            EMPCODE: " ",
            MSPIN: " ",
            TITLE: " ",
            EMPFIRSTNAME: " ",
            EMPLASTNAME: " ",
            PERMANENTADDRESS1: " ",
            PERMANENTADDRESS2: " ",
            MOBILE_NO: " ",
            landline_no: " ",
            Father_Mob: " ",
            Mother_Mob: " ",
            Spouse_Mob: " ",
            CNATIONALITY: " ",
            PCITY: null,
            PPINCODE: " ",
            PSTATE: null,
            CURRENTADDRESS1: " ",
            CURRENTADDRESS2: " ",
            CCITY: null,
            CPINCODE: " ",
            CSTATE: null,
            LANDLINENO: " ",
            MOBILENO: " ",
            EMERGENCYNAME: " ",
            EMERGENCYNO: " ",
            PANNO: " ",
            PASSPORTNO: " ",
            PASSEXPIRYDATE: " ",
            driving_licence: " ",
            columndoc_type: " ",
            BLOODGROUP: " ",
            DOB: " ",
            GENDER: " ",
            MARITALSTATUS: " ",
            DOM: " ",
            SKILLS: " ",
            BASICQUALIFICATION: " ",
            PROFESSIONALQUALIFICATION: " ",
            FATHERNAME: " ",
            FATHEROCCUPATION: null,
            FATHERCONTACTNO: " ",
            MOTHERNAME: " ",
            MOTHERCONTACTNO: " ",
            SPOUSENAME: " ",
            SPOUSECONTACTNO: " ",
            SPOUSEGENDER: " ",
            SIBLINGNAME: " ",
            SIBLINGCONTACTNO: " ",
            PREVIOUSCOMPANYNAME: " ",
            PRECOMPCITY: null,
            PRECOMPCONTACTNO: " ",
            PREJOININGDATE: " ",
            PREENDDATE: " ",
            PREDESIGNATION: " ",
            EMPREFERENCENAME: " ",
            REFERENCEDESIGNATION: " ",
            ISMEDICALATTENTION: " ",
            ISSERIOUSILLNESS: " ",
            ISALLERGIES: " ",
            CORPORATEMAILID: " ",
            Created_by: " ",
            CURRENTJOINDATE: " ",
            PAYMENTMODE: " ",
            BANKNAME: " ",
            BANKACCOUNTNO: " ",
            EMPLOYEETYPE: " ",
            ORGANISATIONNAME: " ",
            SBU_FUNCTION: " ",
            DIVISION: " ",
            REGION: null,
            UNIT: " ",
            SECTION: " ",
            LEVEL: " ",
            uidno: " ",
            pfper: null,
            esiper: null,
            PFNO: " ",
            ESINO: " ",
            Ledger_Code: null,
            Acnt_Loc: null,
            UAN_No: " ",
            EmpType: null,
            IsMSPN: null,
            MSPN_DTL: " ",
            ESI_DEDUCTION: null,
            PF_DEDUCTION: null,
            pro_tax: null,
            TCS_Rate: null,
            Rec_Date: " ",
            ifsc_code: " ",
            pre_Exp: " ",
            Interview_Date: " ",
            Sal_Region: null,
            LWFNO: null,
            Emp_Ac_Name: " ",
            PF_Date: " ",
            ESI_Date: " ",
            PASSPORT_EXPDATE: " ",
            Punch_Type: null,
            PAY_CODE: " ",
            Sal_Hold: null,
            InBudget: false,
            Induction_Done: false,
            ExitInterview_Done: false,
            LOCATION: " ",
            ROLE: " ",
            EMPLOYEEDESIGNATION: " ",
            GRADE: " ",
            SUPERVISORID: null,
            SUPERVISOR: " ",
            ISTIMEVALIDATION: " ",
            ISPAYROLL: " ",
            PAYCYCLEDURATION: " ",
            PROBATIONPERIOD: " ",
            PROBATIONLEAVES: " ",
            NOTICEPERIOD: " ",
            RELCODE: null,
            Exp_Date: " ",
            Export_Type: 1,
            Loc_Code: null,
            ServerId: 1,
            DRIVINGLIC_ISSUEDATE: " ",
            DRIVINGLIC_ISSUEPALACE: " ",
            ACCOUNT_TYPE: " ",
            PFTRUST_NO: " ",
            EMPHEIGHT: null,
            EMPWEIGHT: null,
            P_NATIONALITY: " ",
            UID_NO: " ",
            ALTERNET_MAIL: " ",
            EMPDEPENDENT: null,
            CHILDREN_DETAIL: " ",
            LANGUAGE_DETAIL: " ",
            NOMINEE_DETAIL: null,
            EMP_SHIFT: " ",
            PF: null,
            PFSALARY_LIMIT: null,
            LWF: null,
            ESI_AMOUNT: null,
            BONUS_AMOUNT: null,
            MONTHLY_CTC: null,
            ANNUAL_CTC: null,
            COMP_NAME: " ",
            JOINING_TYPE: " ",
            BRANCH: " ",
            EMP_STATUS: " ",
            USR_NAME: " ",
            APPLICATION_ID: " ",
            APPROVED_AUTHO: " ",
            BIOMETRIC_ID: " ",
            PROPOSEDRETIRE_DATE: " ",
            LASTWOR_DATE: " ",
            RELEVE_STATUS: " ",
            ADUSER_NAME: " ",
            EXT_NO: " ",
            AUTOMAILER: " ",
            WEEKLYOFF: " ",
            RESIGN_APPR: " ",
            AX_EMP_CODE: " ",
            AX_BAL: null,
            Prob_period: " ",
            empcode2: " ",
            empcode3: " ",
            empcode4: " ",
            ADHARNO: " ",
            pfnumber: " ",
            esinumber: " ",
            ein: " ",
            mobile_limit: " ",
            IEMI: " ",
            IsRW: null,
            Reporting_1: " ",
            Reporting_2: " ",
            Reporting_3: " ",
            App_Mispunch: " ",
            App_Leave: " ",
            App_Attendance: " ",
            FCM_TockenId: " ",
            Android_ID: " ",
            multi_loc: " ",
            Token: " ",
            Is_Profile_Filled: null,
            mPunch: " ",
            mApprove: " ",
            mMispunch: " ",
            mLeave: " ",
            mCalender: " ",
            mDeviceLog: " ",
            mAttendanceLog: " ",
            mLocationLog: " ",
            mToDoList: " ",
            mSuggestions: " ",
            mUpdateIMEI: " ",
            mTrackingReport: " ",
            mLiveLocation: " ",
            mAssetScan: " ",
            mGeoFenceSetting: " ",
            profile: null,
            adhar: null,
            pan: null,
            salary: null,
            other1: null,
            other2: null,
            other3: null,
            other4: null,
            otherpdf: null,
            BONUS: null,
            MOBILE_RIGHTS: null
          },
          EmpEdu: [],
          EmpLang: [],
          EmpItSkill: [],
          EmpExperience: [],
          AssetIssue: [],
          EmpFamily: [],
        });
        setProfileSrc(null);
        router.push("/autovyn/payroll/Master/Employee_Master");
        router.refresh();
      } else {
        showSideAlert("Error UPDATING DATA", "warning");
      }
    } catch (error) {
      console.error("Error updating data:", error);
      showSideAlert(`${error?.response?.data?.errors}`, "error");
    } finally {
      setIsLoading(false);
      setIsDialogOpen(false);
    }
  };

  const rawEmail =
    formData.EmpMst?.ALTERNET_MAIL || formData.EmpMst?.CORPORATEMAILID;
  const email = rawEmail?.trim(); // Trim spaces
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const interviewDateStr = formData?.EmpMst?.Interview_Date;
  const preJoiningDateStr = formData?.EmpMst?.CURRENTJOINDATE;
  const resignationDateStr = formData?.EmpMst?.RESIGNATION_SUBMISSION_DATE;

  const dobStr = formData?.EmpMst?.DOB;
  const domStr = formData?.EmpMst?.DOM;

  const handleSave = async () => {
    if (dobStr && domStr) {
      const dobDate = new Date(dobStr);
      const domDate = new Date(domStr);

      if (isNaN(dobDate.getTime()) || isNaN(domDate.getTime())) {
        showSideAlert(
          "Invalid date format. Please enter valid dates.",
          "error"
        );
        return;
      }

      // Convert both to YYYY-MM-DD string for safe string comparison
      const dobFormatted = `${dobDate.getFullYear()}-${String(
        dobDate.getMonth() + 1
      ).padStart(2, "0")}-${String(dobDate.getDate()).padStart(2, "0")}`;
      const domFormatted = `${domDate.getFullYear()}-${String(
        domDate.getMonth() + 1
      ).padStart(2, "0")}-${String(domDate.getDate()).padStart(2, "0")}`;

      console.log("dobFormatted", dobFormatted);
      console.log("domFormatted", domFormatted);

      if (domFormatted < dobFormatted) {
        showSideAlert(
          "Date of Anniversary cannot be before Date of Birth",
          "warning"
        );
        return;
      }
    }

    if (interviewDateStr && preJoiningDateStr) {
      const interviewDate = new Date(interviewDateStr);
      const preJoiningDate = new Date(preJoiningDateStr);

      if (isNaN(interviewDate) || isNaN(preJoiningDate)) {
        showSideAlert(
          "Invalid date format. Please enter valid dates.",
          "error"
        );
        return;
      }

      if (preJoiningDate < interviewDate) {
        showSideAlert(
          "Joining date cannot be before interview date",
          "warning"
        );
        return;
      }
    }

    if (preJoiningDateStr && resignationDateStr) {
      const preJoiningDate = new Date(preJoiningDateStr);
      const resignationDate = new Date(resignationDateStr);

      if (isNaN(preJoiningDate.getTime()) || isNaN(resignationDate.getTime())) {
        showSideAlert(
          "Invalid date format. Please enter valid dates.",
          "error"
        );
        return;
      }

      if (preJoiningDate >= resignationDate) {
        showSideAlert(
          "Joining date must be after the resignation submission date.",
          "warning"
        );
        return;
      }
    }

    const mobileNo = formData?.EmpMst?.MOBILE_NO;

    if (mobileNo) {
      const mobileTrimmed = mobileNo.toString().trim();

      // Regex: Starts with 6-9 and followed by 9 digits
      const isValidMobile = /^[6-9][0-9]{9}$/.test(mobileTrimmed);

      if (!isValidMobile) {
        showSideAlert(
          "Invalid Mobile number. It should be 10 digits starting with 6, 7, 8, or 9.",
          "warning"
        );
        return;
      }
    }

    const panNo = formData?.EmpMst?.PANNO;

    if (panNo) {
      const panTrimmed = panNo.toString().trim().toUpperCase();

      // PAN format: 5 letters + 4 digits + 1 letter
      const isValidPAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panTrimmed);

      if (!isValidPAN) {
        showSideAlert(
          "Invalid PAN Card No. Format should be ABCDE1234F",
          "warning"
        );
        return;
      }
    }

    const adharNo = formData?.EmpMst?.UID_NO;

    // Allow if null, undefined or empty string
    if (adharNo) {
      const adharTrimmed = adharNo.toString().trim();

      // Check if it’s exactly 12 digits
      const isValidAadhar = /^\d{12}$/.test(adharTrimmed);

      if (!isValidAadhar) {
        showSideAlert("Aadhar number must be exactly 12 digits", "warning");
        return;
      }
    }

    const passportNo = formData?.EmpMst?.PASSPORTNO;

    if (passportNo) {
      const passportTrimmed = passportNo.toString().trim().toUpperCase();

      // Indian passport format: 1 letter + 7 digits
      const isValidPassport = /^[A-PR-WY][0-9]{7}$/.test(passportTrimmed);

      if (!isValidPassport) {
        showSideAlert(
          "Invalid Passport number. Format should be A1234567",
          "warning"
        );
        return;
      }
    }

    // const licenseNo = formData?.EmpMst?.DRIVINGLIC_ISSUEPALACE;
    // if (licenseNo) {
    //   const licenseTrimmed = licenseNo.toString().trim().toUpperCase();

    //   // Allow 7 or 8 digits at the end
    //   const isValidLicense =
    //     /^[A-Z]{2}[0-9]{2}[-\s]?[0-9]{4}[-\s]?[0-9]{7}$/.test(licenseTrimmed);

    //   if (!isValidLicense) {
    //     showSideAlert(
    //       "Invalid Driving License number. Format should be like DL-1420110012345 or DL14 20110012345",
    //       "warning"
    //     );
    //     return;
    //   }
    // }

    if (!formData?.EmpMst.EMPCODE) {
      showSideAlert("Please Enter a EmpCode", "warning");
      return;
    }
    if (!formData?.EmpMst.TITLE) {
      showSideAlert("Please Select a Title", "warning");
      return;
    }
    if (!formData?.EmpMst.EMPFIRSTNAME) {
      showSideAlert("Please Enter a First Name", "warning");
      return;
    }
    if (!formData?.EmpMst.GENDER) {
      showSideAlert("Please Enter a GENDER", "warning");
      return;
    }

    if (!formData?.EmpMst.LOCATION) {
      showSideAlert("Please Select a LOCATION", "warning");
      return;
    }
    if (!formData?.EmpMst.EMPLOYEEDESIGNATION) {
      showSideAlert("Please Select a EMPLOYEEDESIGNATION", "warning");
      return;
    }
    if (!formData?.EmpMst.DIVISION) {
      showSideAlert("Please Select a Department", "warning");
      return;
    }
    if (!formData?.EmpMst.Sal_Region) {
      showSideAlert("Please Select a Region", "warning");
      return;
    }
    if (formData.EmpMst.Father_Mob && formData.EmpMst.Father_Mob.length < 10) {
      showSideAlert(
        "Father's Mobile Number must be at least 10 digits.",
        "error"
      );
      return; // stop save
    }

    if (email && !emailRegex.test(email)) {
      showSideAlert("Please enter a valid Email Address.", "error");
      return; // stop the save
    }

    if (
      formData.EmpMst.MOTHERCONTACTNO &&
      formData.EmpMst.MOTHERCONTACTNO.length < 10
    ) {
      showSideAlert(
        "Mother's Mobile Number must be at least 10 digits.",
        "error"
      );
      return; // stop save
    }

    if (formData.EmpMst.PPINCODE && formData.EmpMst.PPINCODE.length < 6) {
      showSideAlert("Pincode Number must be at least 6 digits.", "error");
      return; // stop save
    }
    // const isEmptyObject = (obj: any) =>
    // obj && typeof obj === "object" && Object.keys(obj).length === 0;

    // Check for any empty object in the arrays
    // const arrayFields = [
    //   "EmpEdu",
    //   "EmpLang",
    //   "EmpItSkill",
    //   "EmpExperience",
    //   "EmpFamily",
    // ];

    // for (const field of arrayFields) {
    //   if (Array.isArray(formData[field])) {
    //     const hasEmpty = formData[field].some((item) => isEmptyObject(item));
    //     if (hasEmpty) {
    //       showSideAlert(
    //         `Cannot update. Empty object found in "${field}" section.`,
    //         "error"
    //       );
    //       return;
    //     }
    //   }
    // }

    setIsDialogOpen(true);
    setIsLoading(true);
    try {
      console.log(formData, "formData");
      const formDataToSend = new FormData();
      if (Object.keys(formData).length > 0) {
        formDataToSend.append("formData", JSON.stringify(formData));
      }
      if (profileSrc1 instanceof Blob) {
        const fileName = uuidv4();
        const fileType = profileSrc1.type.split("/")[1]; // Extract the file extension
        formDataToSend.append(
          "profile",
          profileSrc1,
          `${fileName}.${fileType}`
        );
      }
      console.log(formData.EmpMst.adhar, "formData.EmpMst.adhar");

      if (formData.EmpMst.adhar instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `adhar`,
          formData.EmpMst.adhar,
          `${fileName}.${formData.EmpMst.adhar.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.pan instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `pan`,
          formData.EmpMst.pan,
          `${fileName}.${formData.EmpMst.pan.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.salary instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `salary`,
          formData.EmpMst.salary,
          `${fileName}.${formData.EmpMst.salary.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.other1 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other1`,
          formData.EmpMst.other1,
          `${fileName}.${formData.EmpMst.other1.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.other2 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other2`,
          formData.EmpMst.other2,
          `${fileName}.${formData.EmpMst.other2.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.other3 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other3`,
          formData.EmpMst.other3,
          `${fileName}.${formData.EmpMst.other3.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.other4 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `other4`,
          formData.EmpMst.other4,
          `${fileName}.${formData.EmpMst.other4.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.otherpdf instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `otherpdf`,
          formData.EmpMst.otherpdf,
          `${fileName}.${formData.EmpMst.otherpdf.type?.split("/")[1]}`
        );
      }

      if (formData.EmpMst.Separation1 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `Separation1`,
          formData.EmpMst.Separation1,
          `${fileName}.${formData.EmpMst.Separation1.type?.split("/")[1]}`
        );
      }
      if (formData.EmpMst.Separation2 instanceof Blob) {
        const fileName = uuidv4();
        formDataToSend.append(
          `Separation2`,
          formData.EmpMst.Separation2,
          `${fileName}.${formData.EmpMst.Separation2.type?.split("/")[1]}`
        );
      }

      console.log(formData, "formDataToSend");

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee`,
        formDataToSend,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            user_id:user?.id
          },
        }
      );
      console.log(response.data, "response.data");

      const a = response.data.finalEmpCode;
      if (response.status == 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: `Data Submit successfully and Assigned code: '${a}'`,
        });
        // const response = await axios.post(
        //   `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        //   {},
        //   {
        //     headers: {
        //       compcode: user?.Comp_Code,
        //       name: user?.name,
        //     },
        //   }
        // );

        // console.log(response, "response Api employee/all");
        setEmpDataRefresh(true);
        // setEmpcode(response.data?.data);
        setFormData({
          Created_by: user?.name,
          SrNo: null,
          EmpMst: {
            EMPCODE: null,
            MSPIN: null,
            TITLE: null,
            EMPFIRSTNAME: null,
            EMPLASTNAME: null,
            PERMANENTADDRESS1: null,
            PERMANENTADDRESS2: null,
            MOBILE_NO: null,
            landline_no: null,
            Father_Mob: null,
            Mother_Mob: null,
            Spouse_Mob: null,
            CNATIONALITY: null,
            PCITY: null,
            PPINCODE: null,
            PSTATE: null,
            CURRENTADDRESS1: null,
            CURRENTADDRESS2: null,
            CCITY: null,
            CPINCODE: null,
            CSTATE: null,
            LANDLINENO: null,
            MOBILENO: null,
            EMERGENCYNAME: null,
            EMERGENCYNO: null,
            PANNO: null,
            PASSPORTNO: null,
            PASSEXPIRYDATE: null,
            driving_licence: null,
            columndoc_type: null,
            BLOODGROUP: null,
            DOB: null,
            GENDER: null,
            MARITALSTATUS: null,
            DOM: null,
            SKILLS: null,
            BASICQUALIFICATION: null,
            PROFESSIONALQUALIFICATION: null,
            FATHERNAME: null,
            FATHEROCCUPATION: null,
            FATHERCONTACTNO: null,
            MOTHERNAME: null,
            MOTHERCONTACTNO: null,
            SPOUSENAME: null,
            SPOUSECONTACTNO: null,
            SPOUSEGENDER: null,
            SIBLINGNAME: null,
            SIBLINGCONTACTNO: null,
            PREVIOUSCOMPANYNAME: null,
            PRECOMPCITY: null,
            PRECOMPCONTACTNO: null,
            PREJOININGDATE: null,
            PREENDDATE: null,
            PREDESIGNATION: null,
            EMPREFERENCENAME: null,
            REFERENCEDESIGNATION: null,
            ISMEDICALATTENTION: null,
            ISSERIOUSILLNESS: null,
            ISALLERGIES: null,
            CORPORATEMAILID: null,
            Created_by: null,
            CURRENTJOINDATE: null,
            PAYMENTMODE: null,
            BANKNAME: null,
            BANKACCOUNTNO: null,
            EMPLOYEETYPE: null,
            ORGANISATIONNAME: null,
            SBU_FUNCTION: null,
            DIVISION: null,
            REGION: null,
            UNIT: null,
            SECTION: null,
            LEVEL: null,
            uidno: null,
            pfper: null,
            esiper: null,
            PFNO: null,
            ESINO: null,
            Ledger_Code: null,
            Acnt_Loc: null,
            UAN_No: null,
            EmpType: null,
            IsMSPN: null,
            MSPN_DTL: null,
            ESI_DEDUCTION: null,
            PF_DEDUCTION: null,
            pro_tax: null,
            TCS_Rate: null,
            Rec_Date: null,
            ifsc_code: null,
            pre_Exp: null,
            Interview_Date: null,
            Sal_Region: null,
            LWFNO: null,
            Emp_Ac_Name: null,
            PF_Date: null,
            ESI_Date: null,
            PASSPORT_EXPDATE: null,
            Punch_Type: null,
            PAY_CODE: null,
            Sal_Hold: null,
            InBudget: false,
            Induction_Done: false,
            ExitInterview_Done: false,
            LOCATION: null,
            ROLE: null,
            EMPLOYEEDESIGNATION: null,
            GRADE: null,
            SUPERVISORID: null,
            SUPERVISOR: null,
            ISTIMEVALIDATION: null,
            ISPAYROLL: null,
            PAYCYCLEDURATION: null,
            PROBATIONPERIOD: null,
            PROBATIONLEAVES: null,
            NOTICEPERIOD: null,
            RELCODE: null,
            Exp_Date: null,
            Export_Type: 1,
            Loc_Code: null,
            ServerId: 1,
            DRIVINGLIC_ISSUEDATE: null,
            DRIVINGLIC_ISSUEPALACE: null,
            ACCOUNT_TYPE: null,
            PFTRUST_NO: null,
            EMPHEIGHT: null,
            EMPWEIGHT: null,
            P_NATIONALITY: null,
            UID_NO: null,
            ALTERNET_MAIL: null,
            EMPDEPENDENT: null,
            CHILDREN_DETAIL: null,
            LANGUAGE_DETAIL: null,
            NOMINEE_DETAIL: null,
            EMP_SHIFT: null,
            PF: null,
            PFSALARY_LIMIT: null,
            LWF: null,
            ESI_AMOUNT: null,
            BONUS_AMOUNT: null,
            MONTHLY_CTC: null,
            ANNUAL_CTC: null,
            COMP_NAME: null,
            JOINING_TYPE: null,
            BRANCH: null,
            EMP_STATUS: null,
            USR_NAME: null,
            APPLICATION_ID: null,
            APPROVED_AUTHO: null,
            BIOMETRIC_ID: null,
            PROPOSEDRETIRE_DATE: null,
            LASTWOR_DATE: null,
            RELEVE_STATUS: null,
            ADUSER_NAME: null,
            EXT_NO: null,
            AUTOMAILER: null,
            WEEKLYOFF: null,
            RESIGN_APPR: null,
            AX_EMP_CODE: null,
            AX_BAL: null,
            Prob_period: null,
            empcode2: null,
            empcode3: null,
            empcode4: null,
            ADHARNO: null,
            pfnumber: null,
            esinumber: null,
            ein: null,
            mobile_limit: null,
            IEMI: null,
            IsRW: null,
            Reporting_1: null,
            Reporting_2: null,
            Reporting_3: null,
            App_Mispunch: null,
            App_Leave: null,
            App_Attendance: null,
            FCM_TockenId: null,
            Android_ID: null,
            multi_loc: null,
            Token: null,
            Is_Profile_Filled: null,
            mPunch: null,
            mApprove: null,
            mMispunch: null,
            mLeave: null,
            mCalender: null,
            mDeviceLog: null,
            mAttendanceLog: null,
            mLocationLog: null,
            mToDoList: null,
            mSuggestions: null,
            mUpdateIMEI: null,
            mTrackingReport: null,
            mLiveLocation: null,
            mAssetScan: null,
            mGeoFenceSetting: null,
            profile: null,
            adhar: null,
            pan: null,
            salary: null,
            other1: null,
            other2: null,
            other3: null,
            other4: null,
            otherpdf: null,
            BONUS: null,
            LIN_NO: null,
            DRIVINGLIC_EXPDATE: null,
            Dlv_Type: null,
            MOBILE_RIGHTS: null
          },
          EmpEdu: [],
          EmpLang: [],
          EmpItSkill: [],
          EmpExperience: [],
          AssetIssue: [],
          EmpFamily: [],
        });
        setIsLoading(false);
        setIsDialogOpen(false);
        setProfileSrc(null);
      } else if (response.status == 201) {
        setIsLoading(false);
        setIsDialogOpen(false);
        setProfileSrc(null);
        showSideAlert(a, "warning");
      } else {
        setIsLoading(false);
        setIsDialogOpen(false);
        showSideAlert("Error CREATING EMPLOYEE", "warning");
        setFormData({
          Created_by: user?.name,
          SrNo: null,
          EmpMst: {
            EMPCODE: null,
            MSPIN: null,
            TITLE: null,
            EMPFIRSTNAME: null,
            EMPLASTNAME: null,
            PERMANENTADDRESS1: null,
            PERMANENTADDRESS2: null,
            MOBILE_NO: null,
            landline_no: null,
            Father_Mob: null,
            Mother_Mob: null,
            Spouse_Mob: null,
            CNATIONALITY: null,
            PCITY: null,
            PPINCODE: null,
            PSTATE: null,
            CURRENTADDRESS1: null,
            CURRENTADDRESS2: null,
            CCITY: null,
            CPINCODE: null,
            CSTATE: null,
            LANDLINENO: null,
            MOBILENO: null,
            EMERGENCYNAME: null,
            EMERGENCYNO: null,
            PANNO: null,
            PASSPORTNO: null,
            PASSEXPIRYDATE: null,
            driving_licence: null,
            columndoc_type: null,
            BLOODGROUP: null,
            DOB: null,
            GENDER: null,
            MARITALSTATUS: null,
            DOM: null,
            SKILLS: null,
            BASICQUALIFICATION: null,
            PROFESSIONALQUALIFICATION: null,
            FATHERNAME: null,
            FATHEROCCUPATION: null,
            FATHERCONTACTNO: null,
            MOTHERNAME: null,
            MOTHERCONTACTNO: null,
            SPOUSENAME: null,
            SPOUSECONTACTNO: null,
            SPOUSEGENDER: null,
            SIBLINGNAME: null,
            SIBLINGCONTACTNO: null,
            PREVIOUSCOMPANYNAME: null,
            PRECOMPCITY: null,
            PRECOMPCONTACTNO: null,
            PREJOININGDATE: null,
            PREENDDATE: null,
            PREDESIGNATION: null,
            EMPREFERENCENAME: null,
            REFERENCEDESIGNATION: null,
            ISMEDICALATTENTION: null,
            ISSERIOUSILLNESS: null,
            ISALLERGIES: null,
            CORPORATEMAILID: null,
            Created_by: null,
            CURRENTJOINDATE: null,
            PAYMENTMODE: null,
            BANKNAME: null,
            BANKACCOUNTNO: null,
            EMPLOYEETYPE: null,
            ORGANISATIONNAME: null,
            SBU_FUNCTION: null,
            DIVISION: null,
            REGION: null,
            UNIT: null,
            SECTION: null,
            LEVEL: null,
            uidno: null,
            pfper: null,
            esiper: null,
            PFNO: null,
            ESINO: null,
            Ledger_Code: null,
            Acnt_Loc: null,
            UAN_No: null,
            EmpType: null,
            IsMSPN: null,
            MSPN_DTL: null,
            ESI_DEDUCTION: null,
            PF_DEDUCTION: null,
            pro_tax: null,
            TCS_Rate: null,
            Rec_Date: null,
            ifsc_code: null,
            pre_Exp: null,
            Interview_Date: null,
            Sal_Region: null,
            LWFNO: null,
            Emp_Ac_Name: null,
            PF_Date: null,
            ESI_Date: null,
            PASSPORT_EXPDATE: null,
            Punch_Type: null,
            PAY_CODE: null,
            Sal_Hold: null,
            InBudget: false,
            Induction_Done: false,
            ExitInterview_Done: false,
            LOCATION: null,
            ROLE: null,
            EMPLOYEEDESIGNATION: null,
            GRADE: null,
            SUPERVISORID: null,
            SUPERVISOR: null,
            ISTIMEVALIDATION: null,
            ISPAYROLL: null,
            PAYCYCLEDURATION: null,
            PROBATIONPERIOD: null,
            PROBATIONLEAVES: null,
            NOTICEPERIOD: null,
            RELCODE: null,
            Exp_Date: null,
            Export_Type: 1,
            Loc_Code: null,
            ServerId: 1,
            DRIVINGLIC_ISSUEDATE: null,
            DRIVINGLIC_ISSUEPALACE: null,
            ACCOUNT_TYPE: null,
            PFTRUST_NO: null,
            EMPHEIGHT: null,
            EMPWEIGHT: null,
            P_NATIONALITY: null,
            UID_NO: null,
            ALTERNET_MAIL: null,
            EMPDEPENDENT: null,
            CHILDREN_DETAIL: null,
            LANGUAGE_DETAIL: null,
            NOMINEE_DETAIL: null,
            EMP_SHIFT: null,
            PF: null,
            PFSALARY_LIMIT: null,
            LWF: null,
            ESI_AMOUNT: null,
            BONUS_AMOUNT: null,
            MONTHLY_CTC: null,
            ANNUAL_CTC: null,
            COMP_NAME: null,
            JOINING_TYPE: null,
            BRANCH: null,
            EMP_STATUS: null,
            USR_NAME: null,
            APPLICATION_ID: null,
            APPROVED_AUTHO: null,
            BIOMETRIC_ID: null,
            PROPOSEDRETIRE_DATE: null,
            LASTWOR_DATE: null,
            RELEVE_STATUS: null,
            ADUSER_NAME: null,
            EXT_NO: null,
            AUTOMAILER: null,
            WEEKLYOFF: null,
            RESIGN_APPR: null,
            AX_EMP_CODE: null,
            AX_BAL: null,
            Prob_period: null,
            empcode2: null,
            empcode3: null,
            empcode4: null,
            ADHARNO: null,
            pfnumber: null,
            esinumber: null,
            ein: null,
            mobile_limit: null,
            IEMI: null,
            IsRW: null,
            Reporting_1: null,
            Reporting_2: null,
            Reporting_3: null,
            App_Mispunch: null,
            App_Leave: null,
            App_Attendance: null,
            FCM_TockenId: null,
            Android_ID: null,
            multi_loc: null,
            Token: null,
            Is_Profile_Filled: null,
            mPunch: null,
            mApprove: null,
            mMispunch: null,
            mLeave: null,
            mCalender: null,
            mDeviceLog: null,
            mAttendanceLog: null,
            mLocationLog: null,
            mToDoList: null,
            mSuggestions: null,
            mUpdateIMEI: null,
            mTrackingReport: null,
            mLiveLocation: null,
            mAssetScan: null,
            mGeoFenceSetting: null,
            profile: null,
            adhar: null,
            pan: null,
            salary: null,
            other1: null,
            other2: null,
            other3: null,
            other4: null,
            otherpdf: null,
            BONUS: null,
            LIN_NO: null,
            DRIVINGLIC_EXPDATE: null,
            Dlv_Type: null,
            MOBILE_RIGHTS: null
          },
          EmpEdu: [],
          EmpLang: [],
          EmpItSkill: [],
          EmpExperience: [],
          AssetIssue: [],
          EmpFamily: [],
        });
      }
    } catch (error) {
      console.error("Error updating data:", error);
      showSideAlert(`${error?.response?.data?.message}`, "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (Empcode) {
      setEmpcode([{ value: Empcode, label: `Empcode: ${Empcode}` }]); // Adjust the object structure if necessary
    }
    handleEmpChange("EMPCODE", Empcode);
  }, [Empcode]);

  const handleReset = async () => {
    window.location.reload();
  };

  const [IsGenerate, setIsGenerate] = useState(false);
  const Generatecode = async () => {
    setFormData({
      Created_by: user?.name,
      SrNo: null,
      EmpMst: {
        EMPCODE: null,
        MSPIN: null,
        TITLE: null,
        EMPFIRSTNAME: null,
        EMPLASTNAME: null,
        PERMANENTADDRESS1: null,
        PERMANENTADDRESS2: null,
        MOBILE_NO: null,
        landline_no: null,
        Father_Mob: null,
        Mother_Mob: null,
        Spouse_Mob: null,
        CNATIONALITY: null,
        PCITY: null,
        PPINCODE: null,
        PSTATE: null,
        CURRENTADDRESS1: null,
        CURRENTADDRESS2: null,
        CCITY: null,
        CPINCODE: null,
        CSTATE: null,
        LANDLINENO: null,
        MOBILENO: null,
        EMERGENCYNAME: null,
        EMERGENCYNO: null,
        PANNO: null,
        PASSPORTNO: null,
        PASSEXPIRYDATE: null,
        driving_licence: null,
        columndoc_type: null,
        BLOODGROUP: null,
        DOB: null,
        GENDER: null,
        MARITALSTATUS: null,
        DOM: null,
        SKILLS: null,
        BASICQUALIFICATION: null,
        PROFESSIONALQUALIFICATION: null,
        FATHERNAME: null,
        FATHEROCCUPATION: null,
        FATHERCONTACTNO: null,
        MOTHERNAME: null,
        MOTHERCONTACTNO: null,
        SPOUSENAME: null,
        SPOUSECONTACTNO: null,
        SPOUSEGENDER: null,
        SIBLINGNAME: null,
        SIBLINGCONTACTNO: null,
        PREVIOUSCOMPANYNAME: null,
        PRECOMPCITY: null,
        PRECOMPCONTACTNO: null,
        PREJOININGDATE: null,
        PREENDDATE: null,
        PREDESIGNATION: null,
        EMPREFERENCENAME: null,
        REFERENCEDESIGNATION: null,
        ISMEDICALATTENTION: null,
        ISSERIOUSILLNESS: null,
        ISALLERGIES: null,
        CORPORATEMAILID: null,
        Created_by: null,
        CURRENTJOINDATE: null,
        PAYMENTMODE: null,
        BANKNAME: null,
        BANKACCOUNTNO: null,
        EMPLOYEETYPE: null,
        ORGANISATIONNAME: null,
        SBU_FUNCTION: null,
        DIVISION: null,
        REGION: null,
        UNIT: null,
        SECTION: null,
        LEVEL: null,
        uidno: null,
        pfper: null,
        esiper: null,
        PFNO: null,
        ESINO: null,
        Ledger_Code: null,
        Acnt_Loc: null,
        UAN_No: null,
        EmpType: null,
        IsMSPN: null,
        MSPN_DTL: null,
        ESI_DEDUCTION: null,
        PF_DEDUCTION: null,
        pro_tax: null,
        TCS_Rate: null,
        Rec_Date: null,
        ifsc_code: null,
        pre_Exp: null,
        Interview_Date: null,
        Sal_Region: null,
        LWFNO: null,
        Emp_Ac_Name: null,
        PF_Date: null,
        ESI_Date: null,
        PASSPORT_EXPDATE: null,
        Punch_Type: null,
        PAY_CODE: null,
        Sal_Hold: null,
        InBudget: false,
        Induction_Done: false,
        ExitInterview_Done: false,
        LOCATION: null,
        ROLE: null,
        EMPLOYEEDESIGNATION: null,
        GRADE: null,
        SUPERVISORID: null,
        SUPERVISOR: null,
        ISTIMEVALIDATION: null,
        ISPAYROLL: null,
        PAYCYCLEDURATION: null,
        PROBATIONPERIOD: null,
        PROBATIONLEAVES: null,
        NOTICEPERIOD: null,
        RELCODE: null,
        Exp_Date: null,
        Export_Type: 1,
        Loc_Code: null,
        ServerId: 1,
        DRIVINGLIC_ISSUEDATE: null,
        DRIVINGLIC_ISSUEPALACE: null,
        ACCOUNT_TYPE: null,
        PFTRUST_NO: null,
        EMPHEIGHT: null,
        EMPWEIGHT: null,
        P_NATIONALITY: null,
        UID_NO: null,
        ALTERNET_MAIL: null,
        EMPDEPENDENT: null,
        CHILDREN_DETAIL: null,
        LANGUAGE_DETAIL: null,
        NOMINEE_DETAIL: null,
        EMP_SHIFT: null,
        PF: null,
        PFSALARY_LIMIT: null,
        LWF: null,
        ESI_AMOUNT: null,
        BONUS_AMOUNT: null,
        MONTHLY_CTC: null,
        ANNUAL_CTC: null,
        COMP_NAME: null,
        JOINING_TYPE: null,
        BRANCH: null,
        EMP_STATUS: null,
        USR_NAME: null,
        APPLICATION_ID: null,
        APPROVED_AUTHO: null,
        BIOMETRIC_ID: null,
        PROPOSEDRETIRE_DATE: null,
        LASTWOR_DATE: null,
        RELEVE_STATUS: null,
        ADUSER_NAME: null,
        EXT_NO: null,
        AUTOMAILER: null,
        WEEKLYOFF: null,
        RESIGN_APPR: null,
        AX_EMP_CODE: null,
        AX_BAL: null,
        Prob_period: null,
        empcode2: null,
        empcode3: null,
        empcode4: null,
        ADHARNO: null,
        pfnumber: null,
        esinumber: null,
        ein: null,
        mobile_limit: null,
        IEMI: null,
        IsRW: null,
        Reporting_1: null,
        Reporting_2: null,
        Reporting_3: null,
        App_Mispunch: null,
        App_Leave: null,
        App_Attendance: null,
        FCM_TockenId: null,
        Android_ID: null,
        multi_loc: null,
        Token: null,
        Is_Profile_Filled: null,
        mPunch: null,
        mApprove: null,
        mMispunch: null,
        mLeave: null,
        mCalender: null,
        mDeviceLog: null,
        mAttendanceLog: null,
        mLocationLog: null,
        mToDoList: null,
        mSuggestions: null,
        mUpdateIMEI: null,
        mTrackingReport: null,
        mLiveLocation: null,
        mAssetScan: null,
        mGeoFenceSetting: null,
        profile: null,
        adhar: null,
        pan: null,
        salary: null,
        other1: null,
        other2: null,
        other3: null,
        other4: null,
        BONUS: null,
        LIN_NO: null,
        DRIVINGLIC_EXPDATE: null,
        Dlv_Type: null,
        MOBILE_RIGHTS: null
      },
      EmpEdu: [],
      EmpLang: [],
      EmpItSkill: [],
      EmpExperience: [],
      AssetIssue: [],
      EmpFamily: [],
    });
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/generateCode`,
        {
          branch: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      console.log(result, "ViewData");
      if (result.status === 201) {
        await Swal.fire({
          icon: "error",
          title: result.data.message,
          text: "",
        });
        router.back();
        return;
      }

      const code = result?.data?.code;

      setFormData((prev) => ({
        ...prev,
        EmpMst: {
          ...prev.EmpMst,
          EMPCODE: code,
        },
      }));
      setIsGenerate(true);
    } catch (error) {
      console.error("Error", error);
      // showSideAlert(`${error?.response?.data?.message}`, "error");

      Swal.fire({
        icon: "error",
        title: `${error?.response?.data?.message}`,
        text: " ...",
      });
    }
  };

  const handleBack = () => {
    history.back();
  };

  useEffect(() => {
    const isEditMode = formData?.EmpMst?.UTD || Empcode;

    if (!isEditMode) {
      Generatecode(); // Only runs when adding a new employee
    } else {
      console.log("Edit mode detected. Skipping code generation.");
    }
  }, []);

  const handleAddEmp = () => {
    const url = new URL(window.location.href);

    // Remove the 'UTD' parameter
    url.searchParams.delete("UTD");

    // Replace the URL in the browser without reloading
    window.history.replaceState({}, document.title, url.pathname + url.search);

    // Reload the page
    window.location.reload();
  };

  const handleAadharVerified = () => {
    handleInputChange("AADHAR_CARD_VER", true);
  };

  return (
    <div className="w-full">
      <div className={`${isLoading ? "blur-[2px]" : ""}`}>
        <div className="shadow rounded-lg w-full md:w-full dark:bg-primary dark:bg-opacity-10">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                <div className="flex gap-2">
                  <FaUsers size={34} title="Payroll" />
                  EMPLOYEE MASTER
                </div>
              </h1>

              <div className="flex  flex-wrap gap-x-2">
                {user?.role1.includes("1.1.2") &&
                  (!SaveDisable ? (
                    <Button variant="save" onClick={handleSave}>
                      Save
                    </Button>
                  ) : (
                    <Button variant="save" onClick={handleAddEmp}>
                      Add Employee
                    </Button>
                  ))}
                {user?.role1.includes("1.1.3") && (
                  <Button
                    variant={"update"}
                    onClick={handleUpdate}
                    disabled={UpdateDisable}
                  >
                    update
                  </Button>
                )}
                <Button variant={"print"} onClick={handleReset}>
                  Reset
                </Button>
                <Button
                  variant={"print"}
                  onClick={handleBack}
                  // disabled={SaveDisable}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-0  rounded-md pb-2">
            <div className="col-span-12 xl:col-span-10 flex  ">
              <div className="w-full px-2 grid grid-cols-12 gap-x-2 rounded-lg">
                {user?.role1.includes("1.1.1") && (
                  <div className="col-span-12  xl:col-span-12 md:col-span-12  flex">
                    <Eselect
                      title="Employee Code"
                      redlabel={"*"}
                      name="SrNo"
                      handleInputChange={handleEmpChange}
                      option={empcode}
                      disabled={SaveDisable}
                      initialValue={""}
                    />
                  </div>
                )}
                <div className="col-span-12 xl:col-span-2 md:col-span-6 md:gap-2 flex">
                  <Einput
                    type="text"
                    name="EMPCODE"
                    title="EmpCode"
                    value={formData.EmpMst?.EMPCODE}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled={IsGenerate}
                  />
                </div>
                <div className="col-span-12 md:col-span-6 xl:col-span-1 md:gap-2  mt-6">
                  <Button
                    variant="save"
                    onClick={Generatecode}
                    disabled={SaveDisable}
                    className="w-full h-7  text-[12px] mb-1"
                  >
                    Generate New Code
                  </Button>
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    title="TITLE"
                    option={MrOptions}
                    name={"TITLE"}
                    initialValue={formData.EmpMst?.TITLE?.toString()?.toLowerCase()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Einput
                    type="text"
                    name="EMPFIRSTNAME"
                    title="First Name:"
                    value={formData.EmpMst?.EMPFIRSTNAME}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    className={"uppercase"}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Einput
                    type="text"
                    name="EMPLASTNAME"
                    title="Last Name:"
                    value={formData.EmpMst?.EMPLASTNAME}
                    handleInputChange={handleInputChange}
                    className={"uppercase"}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    title="GENDER"
                    option={GenderOptions}
                    name={"GENDER"}
                    initialValue={formData.EmpMst?.GENDER?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    title="Employee Type"
                    option={Type}
                    name={"EmpType"}
                    initialValue={formData.EmpMst?.EmpType?.toString()?.toLowerCase()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={SECTIONoption}
                    name="SECTION"
                    title="SECTION"
                    initialValue={formData.EmpMst?.SECTION?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={locationnoption}
                    title="Location"
                    name="LOCATION"
                    initialValue={formData.EmpMst?.LOCATION?.toString()}
                    handleInputChange={handleLocationChange}
                    redlabel={"*"}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={EMPLOYEEDESIGNATIONoption}
                    title="EMPLOYEE DESIGNATION"
                    name="EMPLOYEEDESIGNATION"
                    initialValue={formData.EmpMst?.EMPLOYEEDESIGNATION?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                  />
                </div>

                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={divisionoption}
                    title="Department"
                    name="DIVISION"
                    initialValue={formData.EmpMst?.DIVISION?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2">
                  <Eselect
                    option={SalRegionoption}
                    title="REGION"
                    name="Sal_Region"
                    initialValue={
                      formData.EmpMst?.Sal_Region
                        ? formData.EmpMst?.Sal_Region?.toString()
                        : null
                    }
                    redlabel={"*"}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2">
                  <Einput
                    type="text"
                    title="Emp. Punch Code"
                    name="PAY_CODE"
                    id="PAY_CODE"
                    value={formData.EmpMst?.PAY_CODE}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 xl:col-span-2 mt-4   p-2">
              <label className="flex h-48 items-center  bg-white dark:bg-primary dark:bg-opacity-10 justify-center  rounded-lg cursor-pointer ">
                {!(profileSrc || formData?.EmpMst?.photo) ? (
                  <span className="text-gray-500 dark:text-gray-400">
                    <svg
                      className="w-6 h-6 flex ml-[39px] text-yellow text-gray-800 dark:text-white"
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
                    <span className=" ">Upload Image</span>
                  </span>
                ) : (
                  <Image
                    width={80}
                    height={80}
                    src={
                      profileSrc != null
                        ? profileSrc
                        : `data:image/jpeg;base64,${formData?.EmpMst?.photo}`
                    }
                    alt="Uploaded"
                    className="w-full h-full object-fill rounded-lg"
                  />
                )}
                <input
                  type="file"
                  className="hidden"
                  name="profile"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleFileChange}
                />
              </label>
              <FileViewer fileLink={profileSrc} celldata={""} />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 w-full">
          <div className="col-span-12 md:col-span-12">
            <EmpTabs
              masterData={MasterData}
              disableSalaryTab={UpdateDisable}
              onOpenDialog={() => setIsDigiOpen(true)} // function
              documentData={documentData} // prop
              setDocumentData={setDocumentData}
              onAadharVerified={(docType: string) => {
                setFormData((prev) => ({
                  ...prev,
                  EmpMst: {
                    ...prev.EmpMst,
                    ...(docType === "aadhaar" && { AADHAR_CARD_VER: true }),
                    ...(docType === "pan" && { PAN_CARD_VER: true, PAN_NAME_MATCH_VER: true }),
                    ...(docType === "driving_license" && {
                      DRIVING_VER: true,
                    }),
                  },
                }));
              }}
            />
          </div>
        </div>
      </div>
      <DigiLockerVerification
        isOpen={isDigiOpen}
        mobileNumber={formData.EmpMst?.MOBILENO}
        adhar={formData?.EmpMst?.UID_NO}
        pan={formData?.EmpMst?.PANNO}
        DrivingLicense={formData?.EmpMst?.DRIVINGLIC_ISSUEPALACE}
        Name={formData.EmpMst?.EMPFIRSTNAME}
        onVerificationComplete={({ type, data }) => {
          setDocumentData((prev: any) => ({
            ...prev,
            [type]: data,
          }));
          setIsDigiOpen(false);
        }}
        onAadharVerified={(docType: string, photo?: string) => {
          setFormData((prev) => ({
            ...prev,
            EmpMst: {
              ...prev.EmpMst,
              ...(docType === "aadhaar" && {
                AADHAR_CARD_VER: true,
                photo: prev.EmpMst?.photo == null ? photo : prev.EmpMst.photo,
              }),
              ...(docType === "pan" && { PAN_CARD_VER: true, PAN_NAME_MATCH_VER: true }),
              ...(docType === "driving_license" && { DRIVING_VER: true }),
            },
          }));
        }}
        onClose={() => setIsDigiOpen(false)} 
      />

      <HashloaderComponent isLoading={isLoading} />
      {/* <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-tansparent bg-opacity-5">
          <DialogHeader className="text-center items-center ">
            {isLoading && <HashLoader />}
          </DialogHeader>
        </DialogContent>
      </Dialog> */}
    </div>
  );
}
