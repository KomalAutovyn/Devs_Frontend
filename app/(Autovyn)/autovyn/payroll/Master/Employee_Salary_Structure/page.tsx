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
import { useSearchParams } from "next/navigation";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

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
export default function Home() {
  const user = useCurrentUser();

  const [profileSrc, setProfileSrc] = useState(null);
  const [profileSrc1, setProfileSrc1] = useState(null);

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
  const [EMPLOYEEDESIGNATIONoption, setEMPLOYEEDESIGNATIONoption] = useState(
    []
  );
  const [Empshiftoption, setEmpshiftoption] = useState([]);
  const [locationnoption, setlocationnoption] = useState([]);
  const [SECTIONoption, setSECTIONoption] = useState([]);
  const [STATEoption, setSTATEoption] = useState([]);
  const [MasterData, setMasterData] = useState([]);
  const [SalRegionoption, setSalRegionoption] = useState([]);

  const searchParams = useSearchParams();
  const Empcode = searchParams.get("UTD");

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
    { value: "regular", label: "Regular" },
    { value: "casual", label: "Casual" },
  ];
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

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {},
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
      setEmpcode(response.data?.data);
    };
    fetchData();
  }, []);

  const handleEmpChange = async (name: string, value: string | number) => {
    setFormData({
      Comp_Code: null,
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
        other: null,

        BONUS: null,

        // salaryDetails

        // PF_Date: null,
        // pfnumber: null,
        // UAN_No: null,
        // PFNO: null,
        // pfper: null,
        // ESI_Date: null,
        // esinumber: null,
        // ESINO: null,
        // LWFNO: null,
        // WEEKLYOFF: null,
        // BONUS: null,
        // pro_tax: null,
        // EMP_SHIFT: null,
      },
      EmpEdu: [],
      EmpLang: [],
      EmpItSkill: [],
      EmpExperience: [],
      AssetIssue: [],
      EmpFamily: [],
    });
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
    const { approver1_A, approver2_A, approver3_A } =
      response.data.data.ApprMst || {};

    setFormData((prevData) => ({
      ...response.data.data,
      EmpMst: {
        ...prevData.EmpMst,
        ...response.data.data.EmpMst,
        Cnf_BANKACCOUNTNO: response?.data.data.EmpMst?.BANKACCOUNTNO,
      },
    }));

    setFormData((prevData) => ({
      ...prevData,
      EmpMst: {
        ...prevData.EmpMst,
        Reporting_1: approver1_A,
        Reporting_2: approver2_A,
        Reporting_3: approver3_A,
        [name]: value,
      },
    }));

    setProfileSrc(response.data.data.EmpMst.profile);
    setUpdateDisable(false);
    setSaveDisable(true);
  };

  useEffect(() => {
    if (Empcode) {
      setEmpcode([{ value: Empcode, label: `Empcode: ${Empcode}` }]); // Adjust the object structure if necessary
    }
    handleEmpChange("EMPCODE", Empcode);
  }, [Empcode]);

  const handleBack = () => {
    history.back();
  };

  return (
    <div className="w-full">
      <div className={`${isLoading ? "blur-[2px]" : ""}`}>
        <div className="shadow rounded-lg w-full md:w-full dark:bg-primary dark:bg-opacity-10">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="flex">
                <FaUsers size={34} className="mt-1" title="Payroll" />
                <MediumTitle text="EMPLOYEE MASTER" />
              </div>
              <div className="flex flex-wrap">
                <Button
                  variant={"print"}
                  onClick={() => history.back()}
                  // disabled={SaveDisable}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-0  rounded-md pb-2">
            <div className="col-span-12 xl:col-span-10 flex  ">
              <div className="w-full px-2 grid grid-cols-12 gap-x-4 rounded-lg">
                {user?.role1.includes("1.1.1") && (
                  <div className="col-span-12  xl:col-span-12 md:col-span-12  flex">
                    <Eselect
                      title="Employee Code"
                      redlabel={"*"}
                      name="SrNo"
                      handleInputChange={handleEmpChange}
                      option={empcode}
                      initialValue={""}
                    />
                  </div>
                )}
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
                  <Einput
                    type="text"
                    name="EMPCODE"
                    title="EmpCode"
                    value={formData.EmpMst.EMPCODE}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    title="TITLE"
                    option={MrOptions}
                    name={"TITLE"}
                    initialValue={formData.EmpMst.TITLE?.toString()?.toLowerCase()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Einput
                    type="text"
                    name="EMPFIRSTNAME"
                    title="First Name:"
                    value={formData.EmpMst.EMPFIRSTNAME}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Einput
                    type="text"
                    name="EMPLASTNAME"
                    title="Last Name:"
                    value={formData.EmpMst.EMPLASTNAME}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    title="GENDER"
                    option={GenderOptions}
                    name={"GENDER"}
                    initialValue={formData.EmpMst.GENDER?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    title="Employee Type"
                    option={Type}
                    name={"EMPLOYEETYPE"}
                    initialValue={formData.EmpMst.EMPLOYEETYPE?.toString()?.toLowerCase()}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={SECTIONoption}
                    name="SECTION"
                    title="SECTION"
                    initialValue={formData.EmpMst.SECTION?.toString()}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={locationnoption}
                    title="Location"
                    name="LOCATION"
                    initialValue={formData.EmpMst.LOCATION?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={EMPLOYEEDESIGNATIONoption}
                    title="EMPLOYEE DESIGNATION"
                    name="EMPLOYEEDESIGNATION"
                    initialValue={formData.EmpMst.EMPLOYEEDESIGNATION?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled
                  />
                </div>

                <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2">
                  <Eselect
                    option={divisionoption}
                    title="Department"
                    name="DIVISION"
                    initialValue={formData.EmpMst.DIVISION?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel={"*"}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2">
                  <Eselect
                    option={SalRegionoption}
                    title="REGION"
                    name="Sal_Region"
                    initialValue={
                      formData.EmpMst.Sal_Region
                        ? formData.EmpMst.Sal_Region?.toString()
                        : null
                    }
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="col-span-12 xl:col-span-3 md:col-span-12 md:gap-2">
                  <Einput
                    type="text"
                    title="Emp. Punch Code"
                    name="PAY_CODE"
                    id="PAY_CODE"
                    value={formData.EmpMst.PAY_CODE}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>
              </div>
            </div>

            <div className="col-span-12 xl:col-span-2 mt-4   p-2">
              <label className="flex h-48 items-center  bg-white dark:bg-primary dark:bg-opacity-10 justify-center  rounded-lg cursor-pointer ">
                {!profileSrc ? (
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
                    src={profileSrc}
                    alt={`Uploaded`}
                    className="w-full h-full object-fill rounded-lg"
                  />
                )}
                <input
                  type="file"
                  className="hidden"
                  name="profile"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleFileChange}
                  disabled
                />
              </label>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 w-full">
        <div className="col-span-12 md:col-span-12 ">
          <EmpTabs masterData={MasterData} />
        </div>
      </div>
    </div>
  );
}
