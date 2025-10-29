import SmallTitle from "@/components/atoms/smallTitle";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import { Checkbox } from "antd";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { AiOutlineQuestionCircle } from "react-icons/ai";
//new
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import HashloaderComponent from "@/components/Templates/hashloader";
import FileViewer from "@/components/atoms/FileviewerBank";

const Page1 = ({
  onOpenDialog,
  documentData,
  setDocumentData,
  onAadharVerified,
}) => {
  const isDisabled = true; // toggle this to enable/disable
  const [panInfo, setPanInfo] = useState(null);
  const [showPanTooltip, setShowPanTooltip] = useState(false);
  const [aadhaarInfo, setAadhaarInfo] = useState(null);
  const { toast } = useToast();
  const [showAadhaarTooltip, setShowAadhaarTooltip] = useState(false);
  const [showDrivingLicenseTooltip, setShowDrivingLicenseTooltip] =
    useState(false);
  const { formData, setFormData } = useFormData();
  const [errors, setErrors] = useState({});

  const [varifiyDis, setVarifiyDis] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [MobileData, setMobileData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [disabledOtp, setdisabledOtp] = useState(true);
  const [reference_id, setreference_id] = useState(null);
  const [varifiyDis1, setVarifiyDis1] = useState(false);
  const [EmailData, setEmailData] = useState([]);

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

  const user = useCurrentUser();
  const yesno01 = [
    { value: "1", label: "YES" },
    { value: "0", label: "NO" },
  ];

  const DlvTypeOption = [
    { value: "1", label: "2-Wheeler" },
    { value: "2", label: "4-Wheeler" },
    { value: "3", label: "Heavy Vehicle" },
  ];

  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const validatePAN = (value: string) => {
    const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return regex.test(value);
  };

  const validatePassport = (value: string) => {
    const regex = /^[A-Z][0-9]{7}$/;
    return regex.test(value);
  };

  const handleInputChange = (name: string, value: string) => {
    let isValid = true;

    if (name == "MOBILE_NO") {
      if (!/^\d{0,10}$/.test(value)) return;
      value = value.replace(/\D/g, "");
    }

    if (name === "MOBILENO") {
      value = value.replace(/\D/g, ""); // remove non-digits
      if (value.length > 10) return; // limit to 10 digits

      // 🔥 Call mobile verification only when 10 digits are typed
      if (value.length === 10) {
        MobileNumberpreviousDeatils(value); // pass value directly
      }
    }

    // new code
    if (name == "CORPORATEMAILID") {
      isValid = validateEmail(value);
      const trimmedEmail = value.trim();
      if (validateEmail(trimmedEmail)) {
        EmailpreviousDeatils(trimmedEmail);
      }
    }

    if (name == "PANNO") {
      value = value.toUpperCase();
      if (value.length > 10) return;

      isValid = validatePAN(value);

      if (value.length < 10) {
        setVarifiyDis(false);
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            PAN_CARD_VER: false,
            PAN_NAME_MATCH_VER: false,
            AADHAAR_LINKED_VER: false,
          },
        }));
      }
    }

    if (name == "UID_NO") {
      if (!/^\d{0,12}$/.test(value)) return;
      value = value.replace(/\D/g, "");

      if (value.length < 12) {
        setVarifiyDis1(false);
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            photo: null,
            full_addressAadhaar: "",
            AADHAR_CARD_VER: false,
            AADHAAR_LINKED_PAN_VAR: false,
          },
        }));
      }
    }

    if (name == "PASSPORTNO") {
      value = value.toUpperCase(); // Convert to uppercase
      if (value.length > 8) return; // ✅ Prevent entering more than 8 characters
      isValid = validatePassport(value);
    }

    setFormData((prevData) => ({
      ...prevData,
      EmpMst: {
        ...prevData.EmpMst,
        [name]: value,
      },
    }));

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]:
        value && typeof value === "string"
          ? value.trim()
            ? !isValid
            : true
          : true,
    }));
  };

  const verifiyPan = async () => {
    const panNo = formData?.EmpMst?.PANNO;

    // If Digilocker linked
    if (user?.Digilocker_Linked == "1") {
      if (!formData.EmpMst?.MOBILENO) {
        toast({
          title: `Please Enter Official Mobile Number first`,
          variant: "destructive",
        });
        return;
      }
      if (!formData?.EmpMst?.PANNO) {
        toast({
          title: `Please Enter Pan Number first`,
          variant: "destructive",
        });
        return;
      }

      if (panNo) {
        const panTrimmed = panNo.toString().trim().toUpperCase();

        // PAN format: 5 letters + 4 digits + 1 letter
        const isValidPAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panTrimmed);

        if (!isValidPAN) {
          toast({
            title: `Invalid PAN Card No. Format should be ABCDE1234F`,
            variant: "destructive",
          });
          return;
        }
      }

      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/FetchData`,
          {
            panNo: formData.EmpMst?.PANNO,
            Empcode: formData.EmpMst?.EMPCODE,
          },
          {
            headers: { compcode: user?.Comp_Code, name: user?.name },
          }
        );
        setIsLoading(false);
        console.log(result, "validate");
        const res1 = result?.data?.data;

        if (result.status === 202) {
          // ✅ Show message if backend returned 202
          toast({
            title: result?.data?.message || "Please Create Employee, Then Do Verification",
            variant: "destructive",
          });
          return;
        }
        if (res1) {
          setDocumentData((prev: any) => ({ ...prev, pan: res1 }));
          onAadharVerified?.("pan");
        } else {
          onOpenDialog();
        }
      } catch (error) {
        console.error("Error", error);
        setIsLoading(false);
      }
      return;
    }

    // Else → Normal API verification flow
    if (panNo) {
      const panTrimmed = panNo.toString().trim().toUpperCase();

      const isValidPAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(panTrimmed);
      if (!isValidPAN) {
        showSideAlert(
          "Invalid PAN Card No. Format should be ABCDE1234F",
          "warning"
        );
        return;
      }
    }

    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/validate`,
        {
          value: formData.EmpMst?.PANNO,
          name_as_per_pan: formData.EmpMst?.EMPFIRSTNAME,
          date_of_birth: formData.EmpMst?.DOB,
          option: "10",
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setIsLoading(false);
      console.log(result, "validate");

      const res = result?.data?.data;
      setPanInfo(res); // store the API result

      if (res?.status == "valid") {
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            PAN_CARD_VER: true,
            PAN_NAME_MATCH_VER: res.name_as_per_pan_match,
            AADHAAR_LINKED_VER: res.aadhaar_seeding_status === "y",
          },
        }));
        showSideAlert("PAN Card Verified successfully", "success");
      } else {
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            PAN_CARD_VER: false,
            PAN_NAME_MATCH_VER: false,
            AADHAAR_LINKED_VER: false,
          },
        }));
        showSideAlert("Invalid PAN Card Number", "warning");
      }
    } catch (error) {
      console.error("Error", error);
      setIsLoading(false);
    }
  };

  const verifiyAadhaar = async () => {
    if (user?.Digilocker_Linked == "1") {
      if (!formData.EmpMst?.MOBILENO) {
        toast({
          title: `Please enter Official Mobile Number first`,
          variant: "destructive",
        });
        return;
      }

      if (!formData.EmpMst?.UID_NO) {
        toast({
          title: `Please enter Aadhaar number first`,
          variant: "destructive",
        });
        return;
      }

      if (!/^\d{12}$/.test(formData.EmpMst?.UID_NO)) {
        toast({
          title: `Aadhaar number must be exactly 12 digits`,
          variant: "destructive",
        });
        return;
      }

      try {
        setIsLoading(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/FetchData`,
          {
            AadharNo: formData.EmpMst?.UID_NO,
            Empcode: formData.EmpMst?.EMPCODE,
          },
          {
            headers: { compcode: user?.Comp_Code, name: user?.name },
          }
        );
        setIsLoading(false);
        console.log(result, "validate");
        const res1 = result?.data?.data;

        if (result.status === 202) {
          // ✅ Show message if backend returned 202
          toast({
            title: result?.data?.message || "Please Create Employee, Then Do Verification",
            variant: "destructive",
          });
          return;
        }

        if (res1) {
          setDocumentData((prev: any) => ({ ...prev, aadhaar: res1 }))
          setFormData(prev => ({
            ...prev,
            EmpMst: {
              ...prev.EmpMst,
               photo: res1.photo ? res1.photo : prev.EmpMst?.photo
            }
          }));

          onAadharVerified?.("aadhaar");
        } else {
          onOpenDialog();
        }
      } catch (error) {
        console.error("Error", error);
        setIsLoading(false);
      }
      return;
    }

    if (!formData.EmpMst?.UID_NO) {
      toast({
        title: `Please enter Aadhaar number first`,
        variant: "destructive",
      });
      return;
    }

    if (!/^\d{12}$/.test(formData.EmpMst?.UID_NO)) {
      toast({
        title: `Aadhaar number must be exactly 12 digits`,
        variant: "destructive",
      });
      return;
    }
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/validate`,
        {
          value: formData.EmpMst?.UID_NO,
          option: "8",
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      const res = result?.data?.data;
      const photo = res?.photo;
      const full_address = res?.full_address;
      setAadhaarInfo(res); // Save data for tooltip

      if (photo || full_address) {
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            photo: formData.EmpMst.profile == null ? photo : prev.EmpMst.photo,
            full_addressAadhaar: full_address,
            PERMANENTADDRESS1: full_address,
            AADHAR_CARD_VER: "true",
          },
        }));
      } else if (result?.data?.data?.message === "OTP sent successfully") {
        showSideAlert("OTP sent successfully", "success");
        setreference_id(res.reference_id?.toString());
        setdisabledOtp(false);
        setVarifiyDis1(true);
      } else {
        const errorMessage = result?.data?.data?.message;
        showSideAlert(errorMessage || "Invalid Aadhaar Card", "warning");
        setdisabledOtp(true);
      }

      console.log(res, "ViewData");
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const verifiyDl = async () => {
    if (!formData.EmpMst?.MOBILENO) {
      toast({
        title: `Please enter Official Mobile Number first`,
        variant: "destructive",
      });
      return;
    }
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/FetchData`,
        {
          DrivingLicense: formData.EmpMst?.DRIVINGLIC_ISSUEPALACE,
          Empcode: formData.EmpMst?.EMPCODE,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setIsLoading(false);
      console.log(result, "validate");
      const res1 = result?.data?.data;

      if (result.status === 202) {
        // ✅ Show message if backend returned 202
        toast({
          title: result?.data?.message || "Please Create Employee, Then Do Verification",
          variant: "destructive",
        });
        return;
      }
      
      if (res1) {
        setDocumentData((prev: any) => ({ ...prev, driving_license: res1 }));
        onAadharVerified?.("driving_license");
      } else {
        onOpenDialog();
      }
    } catch (error) {
      console.error("Error", error);
      setIsLoading(false);
    }
    return;
  };

  const OTPVerififyed = async () => {
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/validate`,
        {
          value: formData.EmpMst?.UID_NO,
          ref_id: reference_id,
          otp: formData.EmpMst?.OTP_With_Aadhaar,
          option: "9",
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      console.log(result, "OTPVerififyed");
      // console.log(result.data.data?.photo, "image")

      const res = result?.data?.data;
      const photo = res?.photo;
      const full_address = res?.full_address;
      const AADHAR_CARD_VER = res?.AADHAR_CARD_VER;
      console.log(AADHAR_CARD_VER, "AADHAR_CARD_VER");
      setAadhaarInfo(res);
      if (photo || full_address) {
        console.log("jjjj");
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            photo: formData.EmpMst.profile == null ? photo : prev.EmpMst.photo, // set profileSrc if not null, else keep existing
            full_addressAadhaar: full_address,
            AADHAR_CARD_VER: AADHAR_CARD_VER,
          },
        }));
        setIsLoading(false);
      }

      if (res?.status?.toLowerCase() === "valid") {
        console.log("kkkkkk");
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            AADHAR_CARD_VER: true,
          },
        }));
        setdisabledOtp(true);
        setVarifiyDis1(false);
        showSideAlert("OTP Verififyed  successfully", "success");
        setIsLoading(false);
      } else if (
        res.status &&
        typeof res.status === "string" &&
        res.status.toLowerCase() != "valid"
      ) {
        console.log("ttttttttttt");
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            AADHAR_CARD_VER: false,
          },
        }));
        showSideAlert("Invalid OTP NUMBER", "warning");
        setIsLoading(false);
      } else if (
        res.message &&
        typeof res.message === "string" &&
        res.message.toLowerCase() == "invalid otp"
      ) {
        console.log("ooooooooooo");
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            AADHAR_CARD_VER: false,
          },
        }));

        console.log(res, "message", res.message);
        showSideAlert("Invalid OTP NUMBER", "warning");
        setIsLoading(false);
      } else {
        console.log("pppppppppppppp");
        setFormData((prev) => ({
          ...prev,
          EmpMst: {
            ...prev.EmpMst,
            AADHAR_CARD_VER: false,
          },
        }));

        showSideAlert(`${res.message}`, "warning");
        console.log(res.message, "res.message");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error", error);
      setIsLoading(false);
    }
  };

  const LikedWithPan = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/validate`,
        {
          value1: formData.EmpMst?.PANNO,
          value2: formData.EmpMst?.UID_NO,
          option: "11",
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      // console.log(result, "LikedWithPan")

      const res = result?.data?.data;

      setFormData((prev) => ({
        ...prev,
        EmpMst: {
          ...prev.EmpMst,
          AADHAR_CARD_VER: true,
          AADHAAR_LINKED_PAN_VAR: res?.aadhaar_seeding_status == "y",
        },
      }));
    } catch (error) {
      console.error("Error", error);
    }
  };

  useEffect(() => {
    if (formData.EmpMst?.OTP_With_Aadhaar?.length === 6) {
      OTPVerififyed();
      LikedWithPan();
    }
  }, [formData.EmpMst?.OTP_With_Aadhaar]);

  const MobileNumberpreviousDeatils = async (mobile: string) => {
    try {
      // setIsLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/ExistingEmpDetailsByNo`,
        {
          MOBILENO: mobile,
          Loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log(response, "Mobileverify");

      if (response?.data?.message == "Customer Data fetched successfully") {
        setMobileData(response.data.result);
        // setIsLoading(false);
        setIsDialogOpen(true);
      } else {
        // setIsLoading(false);
        setIsDialogOpen(false);
      }
    } catch (error) {
      console.error("Error fetching customer details:", error);
      // setIsLoading(false);
      setIsDialogOpen(false);
    }
  };

  const EmailpreviousDeatils = async (email) => {
    try {
      // setIsLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/ExistingEmpDetailsByEmail`,
        {
          Email: email, // ✅ Already trimmed
          Loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response, "Mobileverify");
      if (response?.data?.message == "Customer Data fetched successfully") {
        setEmailData(response.data.result);
        // setIsLoading(false);
        setIsDialogOpen2(true);
      } else {
        // setIsLoading(false);
        setIsDialogOpen2(false);
      }

      // Handle success and show dialog if needed
    } catch (error) {
      console.error("Error fetching customer details:", error);
      // setIsLoading(false);
      setIsDialogOpen2(false);
    }
  };

  const existingAdharData = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/validate`,
      {
        value: formData.EmpMst?.UID_NO,
        option: "8",
      },
      {
        headers: { compcode: user?.Comp_Code, name: user?.name },
      }
    );

    const res = result?.data?.data;
    setAadhaarInfo(res); // Save data for tooltip
  };

  const existingPanData = async () => {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/validate`,
      {
        value: formData.EmpMst?.PANNO,
        name_as_per_pan: formData.EmpMst?.EMPFIRSTNAME,
        date_of_birth: formData.EmpMst?.DOB,
        option: "10",
      },
      {
        headers: { compcode: user?.Comp_Code, name: user?.name },
      }
    );
    const res = result?.data?.data;

    setPanInfo(res); // store the API result
  };

  useEffect(() => {
    if (
      formData.EmpMst?.UID_NO?.length == 12 &&
      formData.EmpMst?.AADHAAR_CARD_VER == "true" &&
      aadhaarInfo == true
    ) {
      existingAdharData();
    }
  }, [aadhaarInfo]);

  useEffect(() => {
    if (
      formData.EmpMst?.PANNO?.length == 10 &&
      formData.EmpMst?.PAN_CARD_VER &&
      showPanTooltip == true
    ) {
      existingPanData();
    }
  }, [showPanTooltip]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-2">
      <div className="col-span-1 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-2 lg:col-span-1">
        <div className="p-2">
          <SmallTitle text="Basic Joining Details" />
          <hr className=" text-body-color" />
          <div className="grid grid-cols-1 md:grid-cols-2  ">
            <div className="p-1">
              <Einput
                type="date"
                value={formData.EmpMst?.Interview_Date}
                title="Date of Interview"
                name="Interview_Date"
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="p-1">
              <Eselect
                title="Emp. Status"
                option={yesno01}
                name={"EMP_STATUS"}
                initialValue={formData.EmpMst?.EMP_STATUS?.toString()}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="p-1">
              <Einput
                value={
                  formData.EmpMst?.CURRENTJOINDATE
                    ? formData.EmpMst?.CURRENTJOINDATE.slice(0, 10)
                    : null
                }
                type="date"
                title="Date of Joining"
                name="CURRENTJOINDATE"
                required
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="p-1 mt-4 w-auto">
              <label
                htmlFor="Induction_Done"
                onClick={() =>
                  handleInputChange(
                    "Induction_Done",
                    formData.EmpMst?.Induction_Done ? false : true
                  )
                }
                className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                  formData.EmpMst?.Induction_Done
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
              >
                <Checkbox
                  checked={!!formData.EmpMst?.Induction_Done}
                  className="mr-2"
                  name="Induction_Done"
                  onChange={() =>
                    handleInputChange(
                      "Induction_Done",
                      formData.EmpMst?.Induction_Done ? false : true
                    )
                  }
                />
                Induction Status
              </label>
            </div>
            <div className="p-1">
              <Einput
                type="text"
                title="Prob. Period (days)"
                name="PROBATIONPERIOD"
                id="PROBATIONPERIOD"
                value={formData.EmpMst?.PROBATIONPERIOD}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="p-1">
              <Einput
                type="date"
                title="Probation Period"
                name="Prob_period"
                id="Prob_period"
                value={
                  formData.EmpMst?.Prob_period
                    ? formData.EmpMst?.Prob_period.slice(0, 10)
                    : null
                }
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="p-1">
              <Einput
                value={formData.EmpMst?.CORPORATEMAILID}
                type="text"
                title="Official Email"
                name="CORPORATEMAILID"
                id="CORPORATEMAILID"
                handleInputChange={handleInputChange}
                errorMessage={
                  errors.CORPORATEMAILID ? "Invalid Email Address" : ""
                }
              />
            </div>
            <div className="p-1">
              <Einput
                type="text"
                title="Official Mobile Number"
                name="MOBILENO"
                id="MOBILENO"
                value={formData.EmpMst?.MOBILENO}
                handleInputChange={handleInputChange}
                maxLength={10}
              />
            </div>
            <div className="p-1">
              <Einput
                type="text"
                title="Mobile Number"
                name="MOBILE_NO"
                id="MOBILE_NO"
                value={formData.EmpMst?.MOBILE_NO}
                handleInputChange={handleInputChange}
                maxLength={10}
              />
            </div>
            <div className="p-1">
              <Einput
                type="text"
                title="Skills"
                value={formData.EmpMst?.SKILLS}
                name="SKILLS"
                id="SKILLS"
                handleInputChange={handleInputChange}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="col-span-1 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-2 lg:col-span-1">
        <div className="col-span-12 p-1">
          <SmallTitle text="Employee Identity" />
        </div>
        <div className="col-span-12">
          <hr className="text-body-color" />
        </div>
        <div className="grid grid-cols-12 gap-2 p-2">
          {user?.Digilocker_Linked === "1" ? (
            <>
              <div className="col-span-12 md:col-span-6 lg:col-span-3 relative">
                <Einput
                  type="text"
                  title="PAN Card No."
                  name="PANNO"
                  value={formData.EmpMst?.PANNO}
                  handleInputChange={handleInputChange}
                  disabled={varifiyDis}
                />

                {formData.EmpMst?.PAN_CARD_VER && (
                  <AiOutlineQuestionCircle
                    size={18}
                    className="absolute right-2 top-7 text-gray-500 cursor-pointer"
                    onClick={() => setShowPanTooltip(!showPanTooltip)}
                  />
                )}

                {/* Tooltip Box */}
                {showPanTooltip && documentData?.pan && (
                  <div className="absolute top-12 left-0 w-72 bg-white border rounded shadow p-2 z-50 text-xs dark:bg-input">
                    <p>
                      <strong>Name:</strong> {documentData.pan.person_name}
                    </p>
                    <p>
                      <strong>DOB:</strong> {documentData.pan.person_dob}
                    </p>
                    <p>
                      <strong>PAN:</strong>{" "}
                      {documentData.pan.certificate_number}
                    </p>
                    <p>
                      <strong>Status:</strong>{" "}
                      {documentData.pan.certificate_status}
                    </p>
                    <p>
                      <strong>Certificate Type:</strong>{" "}
                      {documentData.pan.certificate_type}
                    </p>
                    <p>
                      <strong>PAN Verified Date:</strong>{" "}
                      {documentData.pan.pan_verified_on}
                    </p>
                    <p>
                      <strong>Category:</strong> {documentData.pan.category}
                    </p>
                  </div>
                )}
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-1 md:w-full flex items-end">
                <Button
                  variant="save"
                  onClick={verifiyPan}
                  className="w-full h-7 text-[12px]"
                  disabled={varifiyDis}
                >
                  Verify
                </Button>
              </div>

              <div className="col-span-12 md:col-span-2 mt-3">
                <label
                  htmlFor="PAN_CARD_VER"
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] 
          ${
            formData.EmpMst?.PAN_CARD_VER
              ? "text-[#1e40af] dark:bg-[#dbeafe]"
              : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
          } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium
          ${isDisabled ? "cursor-not-allowed opacity-60" : ""}`}
                >
                  <Checkbox
                    checked={!!formData.EmpMst?.PAN_CARD_VER}
                    className="mr-2"
                    name="PAN_CARD_VER"
                    onChange={() => {
                      if (!isDisabled) {
                        handleInputChange(
                          "PAN_CARD_VER",
                          formData.EmpMst?.PAN_CARD_VER ? false : true
                        );
                      }
                    }}
                    disabled={isDisabled}
                  />
                  Verified
                </label>
              </div>
            </>
          ) : (
            <>
              <div className="col-span-12 md:col-span-6 lg:col-span-3 relative">
                <Einput
                  type="text"
                  title="PAN Card No."
                  name="PANNO"
                  value={formData.EmpMst?.PANNO}
                  handleInputChange={handleInputChange}
                  disabled={varifiyDis}
                />

                <AiOutlineQuestionCircle
                  size={18}
                  className="absolute right-2 top-7 text-gray-500 cursor-pointer"
                  onClick={() => setShowPanTooltip(!showPanTooltip)}
                />

                {showPanTooltip && panInfo && (
                  <div className="absolute top-12 left-0 w-72 bg-white border rounded shadow p-2 z-50 text-xs dark:bg-input">
                    <p>
                      <strong>PAN:</strong> {panInfo.pan}
                    </p>
                    <p>
                      <strong>Status:</strong> {panInfo.status}
                    </p>
                    <p>
                      <strong>Aadhaar Seeding:</strong>{" "}
                      {panInfo.aadhaar_seeding_status}
                    </p>
                    <p>
                      <strong>Name Match:</strong>{" "}
                      {panInfo.name_as_per_pan_match ? "Yes" : "No"}
                    </p>
                    <p>
                      <strong>DOB Match:</strong>{" "}
                      {panInfo.date_of_birth_match ? "Yes" : "No"}
                    </p>
                    <p>
                      <strong>Category:</strong> {panInfo.category}
                    </p>
                  </div>
                )}
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-1 md:w-full flex items-end">
                <Button
                  variant="save"
                  onClick={verifiyPan}
                  className="w-full h-7 text-[12px]"
                  disabled={varifiyDis}
                >
                  Verify
                </Button>
              </div>

              <div className="col-span-12 md:col-span-2 mt-3">
                <label
                  htmlFor="PAN_CARD_VER"
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                    formData.EmpMst?.PAN_CARD_VER
                      ? "text-[#1e40af] dark:bg-[#dbeafe]"
                      : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium
          ${isDisabled ? "cursor-not-allowed opacity-60" : ""}`}
                >
                  <Checkbox
                    checked={!!formData.EmpMst?.PAN_CARD_VER}
                    className="mr-2"
                    name="PAN_CARD_VER"
                    onChange={() => {
                      if (!isDisabled) {
                        handleInputChange(
                          "PAN_CARD_VER",
                          formData.EmpMst?.PAN_CARD_VER ? false : true
                        );
                      }
                    }}
                    disabled={isDisabled}
                  />
                  Verified
                </label>
              </div>
            </>
          )}

          <div className="col-span-12 md:col-span-3 mt-3">
            <label
              htmlFor="AADHAAR_LINKED_VER"
              onClick={() => {
                if (!isDisabled) {
                  handleInputChange(
                    "AADHAAR_LINKED_VER",
                    formData.EmpMst?.AADHAAR_LINKED_VER ? false : true
                  );
                }
              }}
              className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                formData.EmpMst?.AADHAAR_LINKED_VER
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
              } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
            >
              <Checkbox
                checked={!!formData.EmpMst?.AADHAAR_LINKED_VER}
                className=""
                name="AADHAAR_LINKED_VER"
                onChange={() => {
                  if (!isDisabled) {
                    handleInputChange(
                      "AADHAAR_LINKED_VER",
                      formData.EmpMst?.AADHAAR_LINKED_VER ? false : true
                    );
                  }
                }}
                disabled={isDisabled}
              />
              Linked With Aadhaar
            </label>
          </div>
          <div className="col-span-12 md:col-span-3 mt-3">
            <label
              htmlFor="PAN_NAME_MATCH_VER"
              onClick={() => {
                if (!isDisabled) {
                  handleInputChange(
                    "PAN_NAME_MATCH_VER",
                    formData.EmpMst?.PAN_NAME_MATCH_VER ? false : true
                  );
                }
              }}
              className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                formData.EmpMst?.PAN_NAME_MATCH_VER
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
              } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
            >
              <Checkbox
                checked={!!formData.EmpMst?.PAN_NAME_MATCH_VER}
                className=""
                name="PAN_NAME_MATCH_VER"
                onChange={() => {
                  if (!isDisabled) {
                    handleInputChange(
                      "PAN_NAME_MATCH_VER",
                      formData.EmpMst?.PAN_NAME_MATCH_VER ? false : true
                    );
                  }
                }}
                disabled={isDisabled}
              />
              Linked With EmpName
            </label>
          </div>

          {user?.Digilocker_Linked === "1" ? (
            <>
              <div className="col-span-12 md:col-span-3 relative">
                <Einput
                  type="text"
                  title="Aadhar Card No."
                  name="UID_NO"
                  id="UID_NO"
                  value={formData.EmpMst?.UID_NO}
                  handleInputChange={handleInputChange}
                  disabled={varifiyDis1}
                />

                {/* Info Icon */}
                {formData.EmpMst?.AADHAR_CARD_VER && (
                  <AiOutlineQuestionCircle
                    size={18}
                    className="absolute right-2 top-7 text-gray-500 cursor-pointer"
                    onClick={() => setShowAadhaarTooltip(!showAadhaarTooltip)}
                  />
                )}

                {/* Tooltip content */}
                {showAadhaarTooltip && documentData?.aadhaar && (
                  <div className="absolute top-14 left-0 w-80 p-3 bg-white border shadow-lg text-xs rounded z-50 dark:bg-input">
                    <p>
                      <strong>Care Of:</strong>{" "}
                      {documentData.aadhaar.aadhaar_co}
                    </p>
                    <p>
                      <strong>Name:</strong> {documentData.aadhaar.aadhaar_name}
                    </p>
                    <p>
                      <strong>DOB:</strong> {documentData.aadhaar.aadhaar_dob}
                    </p>
                    <p>
                      <strong>Gender:</strong>{" "}
                      {documentData.aadhaar.aadhaar_gender}
                    </p>
                    <p>
                      <strong>Address:</strong>
                      {documentData.aadhaar.aadhaar_vtc},
                      {documentData.aadhaar.aadhaar_dist},
                      {documentData.aadhaar.aadhaar_state} -{" "}
                      {documentData.aadhaar.aadhaar_pc}
                    </p>
                    <p>
                      <strong>Landmark:</strong>{" "}
                      {documentData.aadhaar.aadhaar_lm}
                    </p>
                    {documentData.aadhaar.aadhaar_photo_base64 && (
                      <img
                        src={`data:image/jpeg;base64,${documentData.aadhaar.aadhaar_photo_base64}`}
                        alt="Aadhaar"
                        className="w-24 h-auto mt-2 border"
                      />
                    )}
                  </div>
                )}
              </div>

              <div className="col-span-12 md:col-span-1 w-full flex items-end md:w-full">
                <Button
                  variant="save"
                  onClick={verifiyAadhaar}
                  className="w-full h-7 text-[12px] mb-1"
                  disabled={varifiyDis1}
                >
                  Verify
                </Button>
              </div>

              <div className="col-span-12 md:col-span-3  p-1 mt-3 ">
                <label
                  htmlFor="AADHAR_CARD_VER"
                  onClick={() => {
                    if (!isDisabled) {
                      handleInputChange(
                        "AADHAR_CARD_VER",
                        formData.EmpMst?.AADHAR_CARD_VER ? false : true
                      );
                    }
                  }}
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                    formData.EmpMst?.AADHAR_CARD_VER
                      ? "text-[#1e40af] dark:bg-[#dbeafe]"
                      : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!formData.EmpMst?.AADHAR_CARD_VER}
                    className=""
                    name="AADHAR_CARD_VER"
                    onChange={() => {
                      if (!isDisabled) {
                        handleInputChange(
                          "AADHAR_CARD_VER",
                          formData.EmpMst?.AADHAR_CARD_VER ? false : true
                        );
                      }
                    }}
                    disabled={isDisabled}
                  />
                  Aadhar verified
                </label>
              </div>
            </>
          ) : (
            <>
              <div className="col-span-12 md:col-span-3 relative">
                <Einput
                  type="text"
                  title="Aadhar Card No."
                  name="UID_NO"
                  id="UID_NO"
                  value={formData.EmpMst?.UID_NO}
                  handleInputChange={handleInputChange}
                  disabled={varifiyDis1}
                />

                {aadhaarInfo && (
                  <AiOutlineQuestionCircle
                    size={18}
                    className="absolute right-2 top-7 text-gray-500 cursor-pointer"
                    onClick={() => setShowAadhaarTooltip(!showAadhaarTooltip)}
                  />
                )}

                {/* Tooltip content */}
                {showAadhaarTooltip && aadhaarInfo && (
                  <div className="absolute top-14 left-0 w-80 p-3 bg-white border shadow-lg text-xs rounded z-50 dark:bg-input">
                    <p>
                      <strong>Name:</strong> {aadhaarInfo.name}
                    </p>
                    <p>
                      <strong>DOB:</strong> {aadhaarInfo.date_of_birth}
                    </p>
                    <p>
                      <strong>Gender:</strong> {aadhaarInfo.gender}
                    </p>
                    <p>
                      <strong>Care Of:</strong> {aadhaarInfo.care_of}
                    </p>
                    <p>
                      <strong>Address:</strong> {aadhaarInfo.full_address}
                    </p>
                    {aadhaarInfo.photo && (
                      <div className="mt-2">
                        <p className="font-semibold">Photo:</p>
                        <img
                          src={`data:image/jpeg;base64,${aadhaarInfo.photo}`}
                          alt="Aadhaar"
                          className="w-24 h-auto mt-1 border"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="col-span-12 md:col-span-1 w-full flex items-end md:w-full">
                <Button
                  variant="save"
                  onClick={verifiyAadhaar}
                  className="w-full h-7 text-[12px] mb-1"
                  disabled={varifiyDis1}
                >
                  Verify
                </Button>
              </div>

              <div className="col-span-12 md:col-span-2">
                <Einput
                  type="number"
                  title="OTP With Aadhaar"
                  name="OTP_With_Aadhaar"
                  id="OTP_With_Aadhaar"
                  value={
                    formData.EmpMst?.OTP_With_Aadhaar
                      ? formData.EmpMst?.OTP_With_Aadhaar
                      : null
                  }
                  handleInputChange={handleInputChange}
                  disabled={disabledOtp}
                />
              </div>

              <div className="col-span-12 md:col-span-3  p-1 mt-3 ">
                <label
                  htmlFor="AADHAR_CARD_VER"
                  onClick={() => {
                    if (!isDisabled) {
                      handleInputChange(
                        "AADHAR_CARD_VER",
                        formData.EmpMst?.AADHAR_CARD_VER ? false : true
                      );
                    }
                  }}
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                    formData.EmpMst?.AADHAR_CARD_VER
                      ? "text-[#1e40af] dark:bg-[#dbeafe]"
                      : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!formData.EmpMst?.AADHAR_CARD_VER}
                    className=""
                    name="AADHAR_CARD_VER"
                    onChange={() => {
                      if (!isDisabled) {
                        handleInputChange(
                          "AADHAR_CARD_VER",
                          formData.EmpMst?.AADHAR_CARD_VER ? false : true
                        );
                      }
                    }}
                    disabled={isDisabled}
                  />
                  Aadhar verified
                </label>
              </div>
            </>
          )}
          <div className="col-span-12 md:col-span-3  p-1 mt-3 ">
            <label
              htmlFor="AADHAAR_LINKED_PAN_VAR"
              onClick={() => {
                if (!isDisabled) {
                  handleInputChange(
                    "AADHAAR_LINKED_PAN_VAR",
                    formData.EmpMst?.AADHAAR_LINKED_PAN_VAR ? false : true
                  );
                }
              }}
              className={`text-[13px] hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                formData.EmpMst?.AADHAAR_LINKED_PAN_VAR
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
              } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
            >
              <Checkbox
                checked={!!formData.EmpMst?.AADHAAR_LINKED_PAN_VAR}
                className=""
                name="AADHAAR_LINKED_PAN_VAR"
                onChange={() => {
                  if (!isDisabled) {
                    handleInputChange(
                      "AADHAAR_LINKED_PAN_VAR",
                      formData.EmpMst?.AADHAAR_LINKED_PAN_VAR ? false : true
                    );
                  }
                }}
                disabled={isDisabled}
              />
              Linked With Pan Card
            </label>
          </div>

          <div className="col-span-12 md:col-span-3">
            <Einput
              type="text"
              title="Passport No."
              name="PASSPORTNO"
              id="PASSPORTNO"
              value={formData.EmpMst?.PASSPORTNO}
              handleInputChange={handleInputChange}
              errorMessage={
                errors.PASSPORTNO
                  ? "Invalid Passport Number (Format: A1234567)"
                  : ""
              }
            />
          </div>
          <div className="col-span-12 md:col-span-3">
            <Einput
              type="date"
              title="Passport Expiry Date"
              name="PASSEXPIRYDATE"
              id="PASSEXPIRYDATE"
              value={
                formData.EmpMst?.PASSEXPIRYDATE
                  ? formData.EmpMst?.PASSEXPIRYDATE.slice(0, 10)
                  : null
              }
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12 md:col-span-6 mt-4 ">
            <label
              htmlFor="PASSPORT_VER"
              onClick={() =>
                handleInputChange(
                  "PASSPORT_VER",
                  formData.EmpMst?.PASSPORT_VER ? false : true
                )
              }
              className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                formData.EmpMst?.PASSPORT_VER
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
              } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
            >
              <Checkbox
                checked={!!formData.EmpMst?.PASSPORT_VER}
                className="mr-2"
                name="PASSPORT_VER"
                onChange={() =>
                  handleInputChange(
                    "PASSPORT_VER",
                    formData.EmpMst?.PASSPORT_VER ? false : true
                  )
                }
              />
              Passport Doc. Verified
            </label>
          </div>

          {user?.Digilocker_Linked === "1" ? (
            <>
              <div className={`col-span-12 relative ${documentData?.driving_license?.uploaded?.[0]?.SMBPath ? "md:col-span-3" : "md:col-span-4"}`}>
                <Einput
                  type="text"
                  title="Driving Lic. No."
                  name="DRIVINGLIC_ISSUEPALACE"
                  id="DRIVINGLIC_ISSUEPALACE"
                  value={formData.EmpMst?.DRIVINGLIC_ISSUEPALACE}
                  handleInputChange={handleInputChange}
                  className="pr-8"
                />
                {formData.EmpMst?.DRIVING_VER && (
                  <AiOutlineQuestionCircle
                    size={18}
                    className="absolute right-2 top-7 text-gray-500 cursor-pointer"
                    onClick={() =>
                      setShowDrivingLicenseTooltip(!showDrivingLicenseTooltip)
                    }
                  />
                )}

                {showDrivingLicenseTooltip && documentData?.driving_license && (
                  <div className="absolute top-14 left-0 w-80 p-3 bg-white border shadow-lg text-xs rounded z-50 dark:bg-input">
                    <p>
                      <strong>Name:</strong>{" "}
                      {documentData.driving_license.person_name}
                    </p>
                    <p>
                      <strong>DOB:</strong>{" "}
                      {documentData.driving_license.person_dob}
                    </p>
                    <p>
                      <strong>Gender:</strong>{" "}
                      {documentData.driving_license.person_gender}
                    </p>
                    <p>
                      <strong>Certificate Number:</strong>{" "}
                      {documentData.driving_license.certificate_number}
                    </p>
                    <p>
                      <strong>Certificate Status:</strong>{" "}
                      {documentData.driving_license.certificate_status}
                    </p>
                    <p>
                      <strong>Certificate Type:</strong>{" "}
                      {documentData.driving_license.certificate_type}
                    </p>
                    <p>
                      <strong>Issue Date:</strong>{" "}
                      {documentData.driving_license.issue_date}
                    </p>
                    <p>
                      <strong>Issued At:</strong>{" "}
                      {documentData.driving_license.issued_at}
                    </p>
                    <p>
                      <strong>Expiry Date:</strong>{" "}
                      {documentData.driving_license.expiry_date}
                    </p>
                  </div>
                )}
              </div>

              {documentData?.driving_license?.uploaded[0]?.SMBPath && (
                <div className="md:col-span-1 col-span-12 mt-6">
                  <FileViewer
                    fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${documentData?.driving_license?.uploaded[0]?.SMBPath}`}
                  />
                </div>
              )}
              <div className="col-span-12 md:col-span-2 w-full flex items-end md:w-full">
                <Button
                  variant="save"
                  onClick={verifiyDl}
                  className="w-full h-7 text-[12px] mb-1"
                  disabled={varifiyDis1}
                >
                  Verify
                </Button>
              </div>

              <div className="col-span-12 md:col-span-6  p-1 mt-3 ">
                <label
                  htmlFor="DRIVING_VER"
                  onClick={() => {
                    if (!isDisabled) {
                      handleInputChange(
                        "DRIVING_VER",
                        formData.EmpMst?.DRIVING_VER ? false : true
                      );
                    }
                  }}
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                    formData.EmpMst?.DRIVING_VER
                      ? "text-[#1e40af] dark:bg-[#dbeafe]"
                      : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!formData.EmpMst?.DRIVING_VER}
                    className=""
                    name="DRIVING_VER"
                    onChange={() => {
                      if (!isDisabled) {
                        handleInputChange(
                          "DRIVING_VER",
                          formData.EmpMst?.DRIVING_VER ? false : true
                        );
                      }
                    }}
                    disabled={isDisabled}
                  />
                  Driving Lic. verified
                </label>
              </div>
            </>
          ) : (
            <>
              <div className="col-span-12 md:col-span-6">
                <Einput
                  type="text"
                  title="Driving Lic. No."
                  name="DRIVINGLIC_ISSUEPALACE"
                  id="DRIVINGLIC_ISSUEPALACE"
                  value={formData.EmpMst?.DRIVINGLIC_ISSUEPALACE}
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="col-span-12 md:col-span-6 mt-4">
                <label
                  htmlFor="DRIVING_VER"
                  onClick={() =>
                    handleInputChange(
                      "DRIVING_VER",
                      formData.EmpMst?.DRIVING_VER ? false : true
                    )
                  }
                  className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${
                    formData.EmpMst?.DRIVING_VER
                      ? "text-[#1e40af] dark:bg-[#dbeafe]"
                      : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  } h-7 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
                >
                  <Checkbox
                    checked={!!formData.EmpMst?.DRIVING_VER}
                    className="mr-2"
                    name="DRIVING_VER"
                    onChange={() =>
                      handleInputChange(
                        "DRIVING_VER",
                        formData.EmpMst?.DRIVING_VER ? false : true
                      )
                    }
                  />
                  Driving Lic. verified
                </label>
              </div>
            </>
          )}

          <div className="col-span-12 md:col-span-6">
            <Eselect
              option={DlvTypeOption}
              title="Driving Lic. Type"
              name="Dlv_Type"
              initialValue={
                formData.EmpMst.Dlv_Type
                  ? formData.EmpMst.Dlv_Type.toString()
                  : null
              }
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12 md:col-span-3">
            <Einput
              type="date"
              title="Driving Lic. Issus Date"
              name="DRIVINGLIC_ISSUEDATE"
              id="DRIVINGLIC_ISSUEDATE"
              value={
                formData.EmpMst?.DRIVINGLIC_ISSUEDATE
                  ? formData.EmpMst?.DRIVINGLIC_ISSUEDATE.slice(0, 10)
                  : null
              }
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12 md:col-span-3">
            <Einput
              type="date"
              title="Driving Lic. Expiry Date"
              name="DRIVINGLIC_EXPDATE"
              id="DRIVINGLIC_EXPDATE"
              value={
                formData.EmpMst?.DRIVINGLIC_EXPDATE
                  ? formData.EmpMst?.DRIVINGLIC_EXPDATE.slice(0, 10)
                  : null
              }
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>

      {/* // new code  */}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        {/* <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}> */}
        <DialogContent className="w-8/12 items-start ">
          <DialogHeader>
            <DialogTitle className="capitalize p-1 font-serif text-yellow flex">
              Employee previous details{" "}
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4 p-4">
                <div className="overflow-y-scroll h-96 no-visible-scrollbar">
                  <table className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2">
                    <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                      <tr className="border-b border-body-color">
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Employee Code
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Full Name
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Mobile Number
                        </th>

                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Designation
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Branch
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                      {MobileData &&
                        MobileData.map((Rate, index) => (
                          <tr
                            key={index}
                            className="hover:bg-grey cursor-pointer"
                          >
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.EMPCODE}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.FULLNAME}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.MOBILENO}
                            </td>

                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.EMPLOYEEDESIGNATION}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.branch_name}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {/* Note Below Table */}
                <div className="mt-2 text-sm font-medium text-exit dark:text-exit text-center">
                  This Employee Data Already Exists in Enquiry Databases with
                  Above Details, Kindly Check Before Proceeding.
                </div>
              </div>

              {/* <HashloaderComponent isLoading={isClicked} /> */}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
        {/* <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}> */}
        <DialogContent className="w-8/12 items-start ">
          <DialogHeader>
            <DialogTitle className="capitalize p-1 font-serif text-yellow flex">
              Employee previous details{" "}
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4 p-4">
                <div className="overflow-y-scroll h-96 no-visible-scrollbar">
                  <table className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2">
                    <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                      <tr className="border-b border-body-color">
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Employee Code
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Full Name
                        </th>

                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Email
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Designation
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Branch
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                      {EmailData &&
                        EmailData.map((Rate, index) => (
                          <tr
                            key={index}
                            className="hover:bg-grey cursor-pointer"
                          >
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.EMPCODE}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.FULLNAME}
                            </td>

                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.CORPORATEMAILID}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.EMPLOYEEDESIGNATION}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.branch_name}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {/* Note Below Table */}
                <div className="mt-2 text-sm font-medium text-exit dark:text-exit text-center">
                  This Employee Data Already Exists in Enquiry Databases with
                  Above Details, Kindly Check Before Proceeding.
                </div>
              </div>

              {/* <HashloaderComponent isLoading={isClicked} /> */}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Page1;
