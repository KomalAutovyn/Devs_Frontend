"use client";

import Eselect from "@/components/atoms/Eselect";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import Ainput from "@/components/atoms/Input";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Swal from "sweetalert2";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import HashloaderComponent from "@/components/Templates/hashloader";
import { toast, useToast } from "@/components/ui/use-toast";

export default function General({  panDataFromParent,
  aadhaarDataFromParent,
  onOpenDialog,
  documentData,
  setDocumentData,
  onAadharVerified,
  isPanVerified,
   setIsPanVerified,
   otpVerified,
   setOtpVerified
  }) {
  const user = useCurrentUser();

  const { formData1, setFormData1 } = useFormData1();
  const { formData, setFormData } = useFormData();
  const [District, setDistrict] = useState([]);
  const [state, setState] = useState([]);
  const [Enqsourceoptions, setEnqsourceoptions] = useState([]);
  const [Cust_occ_options, setCust_occ_options] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState([]);
  const [Financier, setFinancier] = useState([]);
  const [errors, setErrors] = useState({});

  function showSideAlert(message: any, type: any) {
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

  useEffect(() => {
    Dropdown();
  }, []);

  const Dropdown = async () => {
    // setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
        {
          loc_code: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      console.log(result, "dropdown");
      setDistrict(result.data.data.district);
      setState(result.data.data.state);
      setPaymentMode(result.data.data.pymt_mode);
      setFinancier(result.data.data.financer);
      setCust_occ_options(result.data.data.cust_occ);
      setEnqsourceoptions(result.data.data.source);
    } catch (error) {
      console.error("Error", error);
    } finally {
      // setIsLoading(false);
    }
  };

  const [newEntry, setNewEntry] = useState({
    misc_code: null,
    misc_name: "",
    misc_type: null,
    Loc_code: "",
  });
  const openModel = async (type: any) => {
    setNewEntry((newEntry) => ({
      ...newEntry,
      misc_type: type,
      Loc_code: user?.branch || "",
    }));

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/maxcodeforadd`,
        {
          misc_type: type,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(response, "maxcodeforadd");
      setNewEntry((newEntry) => ({
        ...newEntry,
        misc_code: response.data.Result || null,
      }));
      setIsDialogOpen(true);
    } catch (error) {
      console.error("Error fetching generated code:", error);
      const errorMessage =
        error.response?.data?.message || "Error fetching generated code:";
      showSideAlert(errorMessage, "warning");
    }
  };

  const updatamodel = async () => {
    if (!newEntry.misc_name) {
      showSideAlert("Please Enter The Name.", "warning");
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/adddropdata`,
        {
          newEntry,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(response, "adddropdata");
      setIsDialogOpen(false);
      setNewEntry({});
      Dropdown();
    } catch (error) {
      const errorMessage =
        error.response?.data?.Message ||
        "An error occurred while fetching the code.";
      console.log(error);
      showSideAlert(errorMessage, "warning");
    } finally {
      setIsLoading(false);
    }
  };

  const validatePAN = (value: string) => {
    const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return regex.test(value);
  };

  const handleInputChange = (name: string, value: string) => {
    let updatedValue = value;

    if (name === "Pan_No") {
      updatedValue = value.toUpperCase();
      if (updatedValue.length > 10) return;
    }

    // Update form data
    setFormData1((prevData) => ({
      ...prevData,
      [name]: updatedValue,
    }));

    // Handle error
    let isValid = true;
    if (name === "Pan_No") {
      isValid = validatePAN(updatedValue);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: updatedValue && updatedValue.trim() ? !isValid : true,
    }));

    // ✅ Trigger API call on Email_Id change
    // if (name === "Email_Id") {
    //   const trimmedEmail = updatedValue.trim();
    //   if (isValidEmail(trimmedEmail)) {
    //     MobileNumberpreviousDeatils(trimmedEmail);
    //   }
    // }
  };

  const handleModalInputChange = (name: any, value: any) => {
    setNewEntry((newEntry) => ({
      ...newEntry,
      [name]: value,
    }));
  };

  const [panInfo, setPanInfo] = useState(null);
  const [showPanTooltip, setShowPanTooltip] = useState(false);
  const [aadhaarInfo, setAadhaarInfo] = useState(null);
  const [showAadhaarTooltip, setShowAadhaarTooltip] = useState(false);
  const [reference_id, setreference_id] = useState(null);
  const [MobileData, setMobileData] = useState([]);
  const { toast } = useToast();


  useEffect(() => {
    if (formData1?.IS_PAN == "1") {
      setIsPanVerified(true);

      setPanInfo(panDataFromParent);
    }
    if (formData1?.IS_AADHAR == "1") {
      setOtpVerified(true);
      setAadhaarInfo(aadhaarDataFromParent);
    }
  }, []);

  useEffect(() => {
    if (
      panDataFromParent &&
      panDataFromParent.status?.toLowerCase() === "valid"
    ) {
      setPanInfo(panDataFromParent);
      setIsPanVerified(true);
    }
  }, [panDataFromParent]);

  useEffect(() => {
    if (
      aadhaarDataFromParent &&
      aadhaarDataFromParent.status?.toLowerCase() === "valid"
    ) {
      setAadhaarInfo(aadhaarDataFromParent);
      setOtpVerified(true);

      setFormData1((prev) => ({
        ...prev,
        photo: aadhaarDataFromParent.photo,
        full_addressAadhaar: aadhaarDataFromParent.full_address,
        AADHAR_CARD_VER: "true",
      }));
    }
  }, [aadhaarDataFromParent]);

  useEffect(() => {
    const verifyPan = async () => {
      if (formData1?.IS_PAN == "1" && user?.Digilocker_Linked == "1") {
        await handlePanVerify();
      }
    };
  
    verifyPan();
  }, [formData1?.IS_PAN, isPanVerified]);

  const verifiyPan = async () => {
    const panNo = formData1.Pan_No;
    console.log(formData1, "formData1");
    // If Digilocker linked
    if (user?.Digilocker_Linked == "1") {
      if (!formData1.Ph1) {
        toast({
          title: `Please Enter Official Mobile Number first`,
          variant: "destructive",
        });
        return;
      }
      if (!formData1.Pan_No) {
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
            panNo: formData1.Pan_No,
          },
          {
            headers: { compcode: user?.Comp_Code, name: user?.name },
          }
        );
        setIsLoading(false);
        console.log(result, "validate");
        const res1 = result?.data?.data;

        if (formData1?.tran_id == null) {
          // ✅ Show message if backend returned 202
          toast({
            title: "Please Create Lead, Then Do Verification",
            variant: "destructive",
          });
          return;
        }
        if (res1) {
          setIsPanVerified(true);
          setFormData1((prev) => ({
            ...prev,
            IS_PAN: "1",
          }));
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

    if (!formData1.Pan_No) {
      toast({
        title: `Please Enter Pan Number first`,
        variant: "destructive",
      });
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
          value: formData1.Pan_No,
          name_as_per_pan: formData1?.Ledg_Name,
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
      if (res?.status?.toLowerCase() === "valid") {
        setIsPanVerified(true);
        setFormData1((prev) => ({
          ...prev,
          IS_PAN: "1",
        }));
        if (!formData?.enq_id) {
          showSideAlert("PAN Card Verified  successfully", "success");
        } else {
          showSideAlert("PAN Card Verified  successfully", "success");
        }
        await PanCardData(
          formData1.Pan_No,
          formData1?.tran_id,
          formData1?.Aadhar_No
        );
      } else {
        if (!formData?.enq_id) {
          showSideAlert("Invalid PAN Card Number", "warning");
        } else {
          showSideAlert("Invalid PAN Card Number", "warning");
        }
      }
    } catch (error) {
      console.error("Error", error);
      setIsLoading(false);
    }
  };

  const handlePanVerify = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/FetchData`,
        {
          panNo: formData1.Pan_No,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result, "validate");
      const res1 = result?.data?.data;
  
      if (formData1?.tran_id == null) {
        // ✅ Show message if backend returned 202
        toast({
          title: "Please Create Lead, Then Do Verification",
          variant: "destructive",
        });
        return;
      }
  
      if (res1) {
        setDocumentData((prev: any) => ({ ...prev, pan: res1 }));
        onAadharVerified?.("pan"); // mark PAN as verified
        setIsPanVerified(true)
      } else {
        onOpenDialog(); // maybe open DigiLocker flow if no data
      }
    } catch (error) {
      console.error("Error", error);
    }
  };

  const PanCardData = async (PAN_No, tran_id, Aadhar_No) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/updatePanNAdhar`,
        {
          Pan_No: PAN_No ? PAN_No : null,
          Tran_Id: tran_id,
          Aadhar_No: Aadhar_No ? Aadhar_No : null,
          Loc_code: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );
    } catch (error) {
      console.error("Error", error);
    }
  };
 
  useEffect(() => {
    const verifyAadhar = async () => {
      if (formData1?.IS_AADHAR == "1" && user?.Digilocker_Linked == "1") {
        await handleaadharVerify();
      }
    };
  
    verifyAadhar();
  }, [formData1?.IS_AADHAR, otpVerified]);


  const handleaadharVerify = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/FetchData`,
        {
          AadharNo: formData1.Aadhar_No,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result, "validate");
      const res1 = result?.data?.data;
  
      if (formData1?.tran_id == null) {
        // ✅ Show message if backend returned 202
        toast({
          title: "Please Create Lead, Then Do Verification",
          variant: "destructive",
        });
        return;
      }
  
      if (res1) {
        setDocumentData((prev: any) => ({ ...prev, aadhaar: res1 }));
        onAadharVerified?.("aadhaar"); // mark PAN as verified
        setOtpVerified(true);
      } else {
        onOpenDialog(); // maybe open DigiLocker flow if no data
      }
    } catch (error) {
      console.error("Error", error);
    }
  };

  const verifiyAadhaar = async () => {
    if (user?.Digilocker_Linked == "1") {
      if (!formData1?.Ph1) {
        toast({
          title: `Please enter Official Mobile Number first`,
          variant: "destructive",
        });
        return;
      }

      if (!formData1.Aadhar_No) {
        toast({
          title: `Please enter Aadhaar number first`,
          variant: "destructive",
        });
        return;
      }

      if (!/^\d{12}$/.test(formData1.Aadhar_No)) {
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
            AadharNo: formData1.Aadhar_No,
          },
          {
            headers: { compcode: user?.Comp_Code, name: user?.name },
          }
        );
        setIsLoading(false);
        console.log(result, "validate");
        const res1 = result?.data?.data;

        if (formData1?.tran_id == null) {
          // ✅ Show message if backend returned 202
          toast({
            title: "Please Create Lead, Then Do Verification",
            variant: "destructive",
          });
          return;
        }

        if (res1) {
          setOtpVerified(true);
          setDocumentData((prev: any) => ({ ...prev, aadhaar: res1 }))
          setFormData1((prev) => ({
            ...prev,
            IS_AADHAR: "1",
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

    if (!formData1.Aadhar_No) {
      toast({
        title: `Please enter Aadhaar number first`,
        variant: "destructive",
      });
      return;
    }

    if (!/^\d{12}$/.test(formData1.Aadhar_No)) {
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
          value: formData1?.Aadhar_No,
          option: "8",
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      const res = result?.data?.data;
      const photo = res?.photo;
      const full_address = res?.full_address;
      const status = res?.status?.toLowerCase();
      const message = res?.message;
      console.log("Aadhaar Info:", res);
      // ✅ Only set if Aadhaar is VALID
      if (status == "valid") {
        setAadhaarInfo(res);
        setOtpVerified(true);
        setFormData1((prev) => ({
          ...prev,
          photo: photo,
          full_addressAadhaar: full_address,
          AADHAR_CARD_VER: "true",
          IS_AADHAR: "1",
        }));

        showSideAlert("Aadhaar Card Verified successfully", "success");

        await PanCardData(
          formData1.Pan_No,
          formData1?.tran_id,
          formData1?.Aadhar_No
        );
      } else if (message === "OTP sent successfully") {
        setAadhaarInfo(res); // Optional: Set only non-sensitive info

        setFormData1((prev) => ({
          ...prev,
          IS_AADHAR: "1",
        }));
        await PanCardData(
          formData1.Pan_No,
          formData1?.tran_id,
          formData1?.Aadhar_No
        );
        setreference_id(res.reference_id?.toString());
        showSideAlert("OTP sent successfully", "success");
      } else {
        showSideAlert(`${message}`, "info");
      }
    } catch (error) {
      console.error("Error", error);
      showSideAlert("Aadhaar verification failed", "error");
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    console.log("OTP_With_Aadhaar changed:", formData1?.OTP_With_Aadhaar);
    if (formData1?.OTP_With_Aadhaar?.length === 6) {
      OTPVerififyed();
    }
  }, [formData1?.OTP_With_Aadhaar]);

 
  const OTPVerififyed = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panAndAdharApi/validate`,
        {
          value: formData1?.Aadhar_No,
          otp: formData1?.OTP_With_Aadhaar,
          ref_id: reference_id,
          option: "9",
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      console.log(result, "OTPVerififyed");

      const res = result?.data?.data;
      if (res?.status?.toLowerCase() === "valid") {
        setAadhaarInfo(res);
        showSideAlert("OTP Verififyed  successfully", "success");

        setFormData1((prev) => ({
          ...prev,
          OTP_With_Aadhaar: null,
        }));

        setOtpVerified(true);
      } else {
        showSideAlert("Invalid OTP NUMBER", "warning");
        setFormData1((prev) => ({
          ...prev,
          OTP_With_Aadhaar: null,
        }));
        setOtpVerified(false);
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false); // Always hide loader
    }
  };

  const CreateLedger = async () => {
    if (!formData1?.Ledg_Name || formData1?.Ledg_Name.trim() === "") {
      showSideAlert("Customer Name is required!", "error");
      return;
    }

    if (!formData1?.Ph1 || !/^\d{10}$/.test(formData1.Ph1)) {
      showSideAlert("Please enter a valid 10-digit Mobile No.", "warning");
      return;
    }

    if (!isPanVerified || !otpVerified) {
      showSideAlert(
        "Please verify both PAN and Aadhaar numbers first",
        "warning"
      );
      return;
    }
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/insertLedgData`,
        {
          loc_code: user?.branch,
          cust_name: formData1?.Ledg_Name,
          pan_no: formData1.Pan_No,
          Aadhar_No: formData1?.Aadhar_No,
          address: formData1?.Ledg_Add1,
          user_code: user?.id,
          phone_no: formData1?.Ph1,
          email: formData1?.Email_Id,
          Dist_Code: formData1?.Dist_Code,
          State_Code: formData1?.Stat_Code,
          Pincode: formData1.Pin_Code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result, "insertLedgData");

      if (result.data) {
        const response = result.data;
        if (response.status === true) {
          showSideAlert(
            response.message || "Ledger created successfully!",
            "success"
          );
        } else {
          showSideAlert(response.message || "Failed to create ledger", "error");
        }
      } else {
        showSideAlert("Unexpected response from server", "error");
      }

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.error("Error fetching data:", error);
      const errMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong while creating ledger.";
      showSideAlert(errMessage, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const canEditPAN = user?.role1.includes("13.2.1");
  const canEdit_Aadhaar = user?.role1.includes("13.2.2");

  return (
    <div>
      <div className="grid grid-cols-12 mt-2 gap-x-4">
        <div className="col-span-12 md:col-span-6">
          <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
            <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Address Information
            </div>
            <div className="grid grid-cols-12 p-1 gap-1 pt-4 px-2 py-2">
              <div className="lg:col-span-6 col-span-12 md:col-span-12">
                <Ainput
                  height={"7"}
                  title={"Customer Address"}
                  type={"text"}
                  name={"Ledg_Add1"}
                  value={formData1.Ledg_Add1}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
              </div>
              <div className="lg:col-span-6 sm:col-span-12 col-span-12 md:col-span-12">
                <Ainput
                  height={"7"}
                  title={"Email"}
                  type={"text"}
                  name={"Email_Id"}
                  value={formData1.Email_Id}
                  handleInputChange={handleInputChange}
                  errorMessage={errors.Email_Id ? "Invalid Email Address" : ""}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
              </div>
              <div className="lg:col-span-3 sm:col-span-12 col-span-12 md:col-span-12 ">
                <Ainput
                  height={"7"}
                  title={"Pin Code"}
                  type={"text"}
                  name={"Pin_Code"}
                  value={formData1.Pin_Code}
                  handleInputChange={handleInputChange}
                  onInput={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    e.target.value = value.slice(0, 6);
                  }}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
              </div>

              <div className="lg:col-span-3  col-span-12 md:col-span-5">
                <Eselect
                  h={"9"}
                  title={"City"}
                  option={District}
                  name={"Dist_Code"}
                  initialValue={formData1.Dist_Code}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
              </div>
              {user?.role1.includes("13.1.1") && (
                <Button
                  className="mt-6 w-full"
                  variant={"save"}
                  onClick={() => openModel(1)}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                >
                  +
                </Button>
              )}
              <div className="lg:col-span-5 col-span-12 md:col-span-5">
                <Eselect
                  h={"9"}
                  title={"State"}
                  option={state}
                  name={"Stat_Code"}
                  initialValue={formData1.Stat_Code}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
              </div>
              {/* <Button className="mt-6" disabled variant={"save"} onClick={() => openModel(3)}>+</Button> */}
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6">
          <div className="relative border border-dark dark:border-white rounded mt-2 py-1">
            <div className="absolute -mt-3 left-4 bg-[#fccb82] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Additional Information
            </div>

            <div className="grid grid-cols-12 p-1 gap-2 pt-2 px-2 py-3">
              <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
                <Eselect
                  h={"9"}
                  title={"Source of Enquiry"}
                  option={Enqsourceoptions}
                  name={"Enq_Src"}
                  initialValue={formData1.Enq_Src?.toString()}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                  // redlabel="*"
                />
                {user?.role1.includes("13.1.1") && (
                  <Button
                    className="mt-7 py-2 px-2"
                    variant={"save"}
                    onClick={() => openModel(17)}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  >
                    +
                  </Button>
                )}
              </div>
              <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
                <Eselect
                  h={"9"}
                  title={"Customer Occupation"}
                  option={Cust_occ_options}
                  name={"Cust_Ocu"}
                  initialValue={formData1.Cust_Ocu?.toString()}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
                {user?.role1.includes("13.1.1") && (
                  <Button
                    className="mt-7 py-2 px-2"
                    variant={"save"}
                    onClick={() => openModel(11)}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  >
                    +
                  </Button>
                )}
              </div>
              <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
                <Eselect
                  h={"9"}
                  title={"Payment Mode"}
                  option={paymentMode}
                  name={"Pymt_Mode"}
                  initialValue={formData1.Pymt_Mode}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
                {user?.role1.includes("13.1.1") && (
                  <Button
                    className="mt-7 py-2 px-2"
                    variant={"save"}
                    onClick={() => openModel(39)}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  >
                    +
                  </Button>
                )}
              </div>
              <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
                <Eselect
                  h={"9"}
                  title={"Preferred Financier"}
                  option={Financier}
                  name={"Fin_Code"}
                  initialValue={formData1.Fin_Code}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
                {user?.role1.includes("13.1.1") && (
                  <Button
                    className="mt-7 py-2 px-2"
                    variant={"save"}
                    onClick={() => openModel(8)}
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  >
                    +
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 mt-1">
          <div className="relative border border-dark dark:border-white rounded mt-2 py-1">
            <div className="absolute -mt-3 left-4 bg-[#fccb82] uppercase dark:bg-dark rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              statutory information
            </div>

            <div className="grid grid-cols-12 gap-2 p-2">
              {/* PAN Number Section */}
              {user?.Digilocker_Linked === "1" ? (
                <>
                  <div className="col-span-12 md:col-span-6 lg:col-span-2 relative">
                      <Ainput
                        height={"7"}
                        title={"Pan Number"}
                        type={"text"}
                        name={"Pan_No"}
                        value={formData1.Pan_No}
                        handleInputChange={handleInputChange}
                        disabled={
                          canEditPAN
                            ? formData1?.Enq_Stat === "4"
                            : formData1?.Enq_Stat === "4" ||
                              isPanVerified ||
                              formData1?.Mob_Ver === "2" ||
                              formData1?.Enq_Stat === "5" ||
                              formData1?.Enq_Stat === "7"
                        }
                        className="uppercase pr-8" // padding for icon
                        pattern="^[A-Z]{5}[0-9]{4}[A-Z]$"
                        errorMessage={
                          errors.Pan_No
                            ? "Invalid PAN Card Number (ABCDE1234F)"
                            : ""
                        }
                      />

                      <AiOutlineQuestionCircle
                        size={18}
                        className="absolute right-2  top-8 text-gray-500 cursor-pointer"
                        onClick={() => setShowPanTooltip(!showPanTooltip)}
                      />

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
                      className="w-full h-9 text-[12px]"
                      disabled={
                        canEditPAN
                          ? formData1?.Enq_Stat === "4"
                          : formData1?.Enq_Stat === "4" ||
                            isPanVerified ||
                            formData1?.Mob_Ver === "2" ||
                            formData1?.Enq_Stat === "5" ||
                            formData1?.Enq_Stat === "7"
                      }
                    >
                      Verify
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="col-span-12 md:col-span-6 lg:col-span-2 relative">
                    <Ainput
                      height={"7"}
                      title={"Pan Number"}
                      type={"text"}
                      name={"Pan_No"}
                      value={formData1.Pan_No}
                      handleInputChange={handleInputChange}
                      disabled={
                        canEditPAN
                          ? formData1?.Enq_Stat === "4"
                          : formData1?.Enq_Stat === "4" ||
                            isPanVerified ||
                            formData1?.Mob_Ver === "2" ||
                            formData1?.Enq_Stat === "5" ||
                            formData1?.Enq_Stat === "7"
                      }
                      className="uppercase"
                      pattern="^[A-Z]{5}[0-9]{4}[A-Z]$"
                      errorMessage={
                        errors.Pan_No
                          ? "Invalid PAN Card Number (ABCDE1234F)"
                          : ""
                      }
                    />
                    <AiOutlineQuestionCircle
                      size={18}
                      className="absolute right-2 top-8 text-gray-500 cursor-pointer"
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
                          <strong>Category:</strong> {panInfo.category}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="col-span-12 md:col-span-6 lg:col-span-1 md:w-full flex items-end">
                    <Button
                      variant="save"
                      onClick={verifiyPan}
                      className="w-full h-9 text-[12px]"
                      disabled={
                        canEditPAN
                          ? formData1?.Enq_Stat === "4"
                          : formData1?.Enq_Stat === "4" ||
                            isPanVerified ||
                            formData1?.Mob_Ver === "2" ||
                            formData1?.Enq_Stat === "5" ||
                            formData1?.Enq_Stat === "7"
                      }
                    >
                      Verify
                    </Button>
                  </div>
                </>
              )}

              {/* Aadhar Number Section */}


              {user?.Digilocker_Linked === "1" ? (
            <>
              <div className="col-span-12 md:col-span-6 lg:col-span-2 relative">
              <Ainput
                  height={"7"}
                  title={"Aadhar Number"}
                  type={"text"}
                  name={"Aadhar_No"}
                  value={formData1.Aadhar_No}
                  handleInputChange={handleInputChange}
                  disabled={
                    canEdit_Aadhaar
                      ? formData1?.Enq_Stat === "4"
                      : formData1?.Enq_Stat === "4" ||
                        otpVerified ||
                        formData1?.Mob_Ver === "2" ||
                        formData1?.Enq_Stat === "5" ||
                        formData1?.Enq_Stat === "7"
                  }
                  max={12}
                />

                   <AiOutlineQuestionCircle
                   size={18}
                   className="absolute right-2 top-8 text-gray-500 cursor-pointer"
                   onClick={() => setShowAadhaarTooltip(!showAadhaarTooltip)}
                 />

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

              <div className="col-span-12 md:col-span-6 lg:col-span-1 w-full flex items-end md:w-full">
              <Button
                  variant="save"
                  onClick={verifiyAadhaar}
                  className="mt-6 w-full md:w-full"
                  disabled={
                    canEdit_Aadhaar
                      ? formData1?.Enq_Stat === "4"
                      : formData1?.Enq_Stat === "4" ||
                        otpVerified ||
                        formData1?.Mob_Ver === "2" ||
                        formData1?.Enq_Stat === "5" ||
                        formData1?.Enq_Stat === "7"
                  }
                >
                  Verify
                </Button>
              </div>
            </>
          ) : (
            <>
                           <div className="lg:col-span-2 md:col-span-6 col-span-12 flex relative">
                <Ainput
                  height={"7"}
                  title={"Aadhar Number"}
                  type={"text"}
                  name={"Aadhar_No"}
                  value={formData1.Aadhar_No}
                  handleInputChange={handleInputChange}
                  disabled={
                    canEdit_Aadhaar
                      ? formData1?.Enq_Stat === "4"
                      : formData1?.Enq_Stat === "4" ||
                        otpVerified ||
                        formData1?.Mob_Ver === "2" ||
                        formData1?.Enq_Stat === "5" ||
                        formData1?.Enq_Stat === "7"
                  }
                  max={12}
                />
                {aadhaarInfo && (
                  <AiOutlineQuestionCircle
                    size={18}
                    className="absolute right-2 top-8 text-gray-500 cursor-pointer"
                    onClick={() => setShowAadhaarTooltip(!showAadhaarTooltip)}
                  />
                )}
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

              <div className="lg:col-span-1 md:col-span-6 col-span-12">
                <Button
                  variant="save"
                  onClick={verifiyAadhaar}
                  className="mt-6 w-full md:w-full"
                  disabled={
                    canEdit_Aadhaar
                      ? formData1?.Enq_Stat === "4"
                      : formData1?.Enq_Stat === "4" ||
                        otpVerified ||
                        formData1?.Mob_Ver === "2" ||
                        formData1?.Enq_Stat === "5" ||
                        formData1?.Enq_Stat === "7"
                  }
                >
                  Verify
                </Button>
              </div>

              <div className="lg:col-span-1 md:col-span-6 col-span-12">
                <Ainput
                  height={"7"}
                  title={"OTP With Aadhaar"}
                  type={"text"}
                  name={"OTP_With_Aadhaar"}
                  value={formData1.OTP_With_Aadhaar}
                  handleInputChange={handleInputChange}
                  disabled={
                    canEdit_Aadhaar
                      ? formData1?.Enq_Stat === "4"
                      : formData1?.Enq_Stat === "4" ||
                        otpVerified ||
                        formData1?.Mob_Ver === "2" ||
                        formData1?.Enq_Stat === "5" ||
                        formData1?.Enq_Stat === "7"
                  }
                />
              </div>
            </>
          )}
              {user?.role1.includes("13.2.4") && (
                <div className="lg:col-span-1 md:col-span-6 col-span-12">
                  <Button
                    variant="outline"
                    onClick={CreateLedger}
                    className="mt-6 w-full md:w-full"
                    disabled={
                      formData1?.Enq_Stat == "2" ||
                      formData1?.Enq_Stat == "5" ||
                      formData1?.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  >
                    Create Ledger
                  </Button>
                </div>
              )}
              {/* OTP Section */}
             

              {/* GST Section */}
              <div className="lg:col-span-2 md:col-span-6 col-span-12 flex">
                <Ainput
                  height={"7"}
                  title={"GST Number"}
                  type={"text"}
                  name={"GST_No"}
                  value={formData1.GST_No}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-md ">
          <DialogHeader>
            <DialogTitle className="">Enquiry</DialogTitle>
            <hr className="ml-2 bg-body-color" />
          </DialogHeader>
          <DialogDescription className=" animate-pulse-2s lg:h-[200px] md:h-[150px] h-[150px] overflow-y-scroll">
            <div className="grid grid-cols-12 gap-2 p-1">
              <div className="col-span-6">
                <Ainput
                  height={"7"}
                  title={"Code"}
                  type={"text"}
                  name={"misc_code"}
                  value={newEntry.misc_code}
                  handleInputChange={handleModalInputChange}
                  disabled
                />
              </div>
              <div className="col-span-6">
                <Ainput
                  height={"7"}
                  title={"Name"}
                  type={"text"}
                  name={"misc_name"}
                  value={newEntry.misc_name}
                  handleInputChange={handleModalInputChange}
                />
              </div>
              <div className="col-span-12 md:mt-1 mt-1">
                <Button
                  className="ml-1 mt-6"
                  variant={"update"}
                  onClick={updatamodel}
                >
                  Add
                </Button>
              </div>
            </div>
          </DialogDescription>
        </DialogContent>
      </Dialog>

      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        {/* <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}> */}
        <DialogContent className="w-8/12 items-start ">
          <DialogHeader>
            <DialogTitle className="capitalize p-1 font-serif text-yellow flex">
              Customer previous details{" "}
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4 p-4">
                <div className="overflow-y-scroll h-96 no-visible-scrollbar">
                  <table className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2">
                    <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                      <tr className="border-b border-body-color">
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Customer Name
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Mobile Number
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Email Id
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Model Variant
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Color
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Branch
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Status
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
                              {Rate.customer_name}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.phone_no}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.Email_Id}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.Allot_Modl_Code}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.color_label}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.branch_name}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.enq_stat_label}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {/* Note Below Table */}
                <div className="mt-2 text-sm font-medium text-exit dark:text-exit text-center">
                  This Customer Data Already Exists in Enquiry Databases with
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
}
