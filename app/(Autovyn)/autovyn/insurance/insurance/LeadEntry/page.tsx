"use client";
import React, { useEffect, useState } from "react";
import Ainput from "../../Input";
import SelectSearch from "../../Select";
import axios from "axios";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useSearchParams } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import FileViewer from "../_FileViewer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FaShieldAlt } from "react-icons/fa";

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

const option = [
  {
    label: "Insurance Renewal -1st Year",
    value: "Insurance Renewal -1st Year",
  },
  {
    label: "Insurance Renewal -2nd Year",
    value: "Insurance Renewal -2nd Year",
  },
  { label: "Other", value: "Other" },
  4,
];

const yesno = [
  { value: "0", label: "No" },
  { value: "1", label: "Yes" },
];
const policyoption = [
  { value: "Comprehensive", label: "Comprehensive" },
  { value: "LTB", label: "LTB" },
  { value: "SAOD", label: "SAOD" },
  { value: "TP only", label: "TP only" },
];
const type = [
  { value: "0", label: "No" },
  { value: "1", label: "Yes" },
];

const Statustype = [
  { value: "0", label: "Lost" },
  { value: "1", label: "Open" },
];
const Statustype1 = [
  { value: "1", label: "Open" },
  { value: "4", label: "Close" },
];
const Statustype2 = [{ value: "5", label: "Cancelled" }];
const typeofCancellation = [
  { value: "NOT_INTERESTED", label: "NOT INTERESTED" },
  { value: "MONEY_PROBLEM", label: "MONEY PROBLEM" },
  { value: "DISCOUNTS_OFFEREDBYOTHER", label: "DISCOUNTS OFFERED BY OTHER" },
  { value: "PREMIUM_VARIATION", label: "PREMIUM VARIATION" },
  { value: "EXECUTIVE_FAILURE", label: "EXECUTIVE FAILURE" },
  { value: "CAR_STOLEN", label: "CAR STOLEN" },
  { value: "THIRD_PARTY_ONLY", label: "THIRD PARTY ONLY" },
  { value: "CAR_SOLD", label: "CAR SOLD" },
  { value: "DUPLICATE_ENTRY", label: "DUPLICATE ENTRY" },
  { value: "WRONG_NUMBER", label: "WRONG NUMBER" },
  { value: "DONE_BY_RELATIVE_FRIEND", label: "DONE BY RELATIVE/FRIEND" },
  { value: "ALREADY_INSURED", label: "ALREADY INSURED" },
  { value: "SHIFTED_OUTOF_DELHI", label: "SHIFTED OUT OF DELHI" },
  { value: "CHEQUE_BOUNCED", label: "CHEQUE BOUNCED" },
  { value: "TOTAL_LOSS", label: "TOTAL LOSS" },
  { value: "SERVICE_PROBLEM", label: "SERVICE PROBLEM" },
  { value: "OWN_AGENT", label: "OWN AGENT" },
  { value: "WRONG_ADDRESS", label: "WRONG ADDRESS" },
  { value: "NO_PHONE_NUMBER", label: "NO PHONE NUMBER" },
  { value: "LOST_TO_MI_OTHERS_DEALERS", label: "LOST TO MI OTHERS DEALERS" },
  { value: "LOST_TO_NON_MI", label: "LOST TO NON-MI" },
  {
    value: "NOT_RECOMMENDED_FOR_INSURANCE",
    label: "NOT RECOMMENDED FOR INSURANCE",
  },
  { value: "RESIDENCE_SHIFTED", label: "RESIDENCE SHIFTED" },
  { value: "OUT_OF_TOWN", label: "OUT OF TOWN" },
  { value: "TELECALLER_FAILURE", label: "TELECALLER FAILURE" },
  { value: "SOFTWARE_PROBLEM", label: "SOFTWARE PROBLEM" },
  { value: "CLAIM_PROBLEM", label: "CLAIM PROBLEM" },
  { value: "WRONG_ENTRY_BY_TELECALLER", label: "WRONG ENTRY BY TELE-CALLER" },
];

const LeadEntry = () => {
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const search = searchParams.get("a");
  const formstatus = searchParams.get("b");
  const updatestatus = searchParams.get("c");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [ModePayment, setModePayment] = useState([]);
  const [submodel, setsubmodel] = useState([]);
  const [CreName, setCreName] = useState([]);
  const [ExecutiveName, setExecutiveName] = useState([]);
  const [state1, setState1] = useState(formstatus == "1" ? true : false);
  const [state2, setState2] = useState(formstatus == "2" ? true : false);
  const [state3, setState3] = useState(formstatus == "3" ? true : false);
  const [state4, setState4] = useState(formstatus == "4" ? true : false);
  const [actualotp, setActualOtp] = useState(null);
  const [EnterOtp, setEnterOtp] = useState(null);
  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/insurance/findLead`,
          {
            SRNO: search,
            branch: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        if (result.data) {
          setformData(result.data);
        }
        if (!result.data.LeadDate) {
          setformData((prev) => ({
            ...prev,
            LeadDate: getCurrentDate(),
            Lead: result.data.Lead,
          }));
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, [search]);

  const Handleapi = async () => {
    try {
      const result = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/insurance/findallCre`,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
          params: {
            branch: user?.branch,
          },
        }
      );
      setModePayment(result.data?.result1);
      setsubmodel(result.data?.result2);
      setCreName(result.data?.result3);
      setExecutiveName(result.data?.result4);
      if (!search) {
        setformData((prev) => ({
          ...prev,
          Lead: result.data.data,
        }));
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    Handleapi();
  }, []);
  const [dates, setDates] = useState({
    Image: null,
  });

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const validatePinCode = (value) => {
    const regex = /^[1-9][0-9]{5}$/;
    return regex.test(value);
  };

  const handleInputChange = (name: string, value: string) => {
    if (name === "LeadDate" && value > new Date().toISOString()) {
      showSideAlert("Lead Date Cannot Be Greater  Then Current Date", "info");
      return;
    }
    setformData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    let isValid = true;
    if (!value.trim()) {
      isValid = true;
    } else if (name === "MobileNo") {
      isValid = validateMobile(value);
    } else if (name === "PinCode") {
      isValid = validatePinCode(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? !isValid : true,
    }));
  };
  const handleInputChange1 = (name: string, value: string) => {
    setEnterOtp(value);
  };

  interface LeadEntry {
    SRNo: string | null;
    Policy_No: string | null;
    CRE_NAME: string | null;
    Customer_Name: string | null;
    Policy_Due: string | null;
    Registration_No: string | null;
    Engine_No: string | null;
    Chassis_No: string | null;
    Year_Manufacture: string | null;
    Sub_Model: string | null;
    Address1: string | null;
    Address2: string | null;
    Address3: string | null;
    Cust_City: string | null;
    PinCode: string | null;
    Phone_No: string | null;
    MobileNo: string | null;
    Policy_Ren_Type: string | null;
    Policy_Sub_Type: string | null;
    Dealer_Code: string | null;
    TeleCaller: string | null;
    Field_Executive: string | null;
    FollowUpDate: string | null;
    FollowUpTime: string | null;
    Status: string | null;
    Lost_Remark: string | null;
    Premium: string | null;
    Discount: string | null;
    With_Policy: string | null;
    Claim_Coupon: string | null;
    Washing_Coupon: string | null;
    Policy_Issued_Date: string | null;
    Policy_Dispatch_Date: string | null;
    Direct_policy_issued: string | null;
    Format_No: string | null;
    Cheque_No: string | null;
    Cheque_Date: string | null;
    Bank_Name: string | null;
    Mode_Of_Payment: string | null;
    Favour_Of: string | null;
    Coupon_No: string | null;
    Last_Expiry_date: string | null;
    Proposal_No: string | null;
    Delivery_Executive: string | null;
    Delivery_Date: string | null;
    Delivered: string | null;
    Conveyance_Applicable: string | null;
    Cre_Code: string | null;
    Created_By: string | null;
    Due_Date: string | null;
    Act_Delivery_Date: string | null;
    Delv_Remark: string | null;
    Payment_Status: string | null;
    loc_code: string | null;
    uploaded_document: string | null;
    LeadDate: string | Date | null;
    CancleRemark: string | number | null;
    Remark: string | number | null;
    Location: string | number | null;
    LastUpdatedBy: string | number | null;
    LastUpdatedDate: string | number | null;
  }

  const initialLeadEntryState: LeadEntry = {
    SRNo: null,
    Policy_No: null,
    CRE_NAME: null,
    Customer_Name: null,
    Policy_Due: null,
    Registration_No: null,
    Engine_No: null,
    Chassis_No: null,
    Year_Manufacture: null,
    Sub_Model: null,
    Address1: null,
    Address2: null,
    Address3: null,
    Cust_City: null,
    PinCode: null,
    Phone_No: null,
    MobileNo: null,
    Policy_Ren_Type: null,
    Policy_Sub_Type: null,
    Dealer_Code: null,
    TeleCaller: null,
    Field_Executive: null,
    FollowUpDate: null,
    FollowUpTime: null,
    Status: null,
    Lost_Remark: null,
    Premium: null,
    Discount: null,
    With_Policy: null,
    Claim_Coupon: null,
    Washing_Coupon: null,
    Policy_Issued_Date: null,
    Policy_Dispatch_Date: null,
    Direct_policy_issued: null,
    Format_No: null,
    Cheque_No: null,
    Cheque_Date: null,
    Bank_Name: null,
    Mode_Of_Payment: null,
    Favour_Of: null,
    Coupon_No: null,
    Last_Expiry_date: null,
    Proposal_No: null,
    Delivery_Executive: null,
    Delivery_Date: null,
    Delivered: null,
    Conveyance_Applicable: null,
    Cre_Code: null,
    Created_By: user?.name || null,
    Due_Date: null,
    Act_Delivery_Date: null,
    Delv_Remark: null,
    Payment_Status: null,
    loc_code: null,
    uploaded_document: null,
    LeadDate: getCurrentDate(),
    CancleRemark: null,
    Remark: null,
    Location: user?.branch,
    LastUpdatedBy: user?.name,
    LastUpdatedDate: null,
  };
  const [formData, setformData] = useState<LeadEntry>(initialLeadEntryState);
  const insertdata = async () => {
    if (!formData.Policy_No) {
      showSideAlert("Please Enter the Policy No.", "info");
      return;
    }
    if (formData.Status === "0") {
      if (!formData.Lost_Remark) {
        showSideAlert("Lost Remark is mandatory", "info");
      }
      return;
    }
    if (errors.PinCode) {
      toast({
        title: "Invalid Pin Code",
        variant: "destructive",
      });
      return;
    }
    if (errors.MobileNo) {
      toast({
        title: "Invalid Mobile Number",
        variant: "destructive",
      });
      return;
    }
    if (formData.Status === "5") {
      setIsDialogOpen(true);
      await sendWhatsApp();
    } else {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/insurance/LeadEntry`,

          formData,

          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
              token: user?.email,
              name: user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: `
        Lead Number: ${result.data.Lead}
        Entry Updated successfully 
        `,
        });
        setformData(initialLeadEntryState);
        setformData((prev) => ({
          ...prev,
          Lead: result.data.nextLead,
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
        Swal.fire({
          icon: "error",
          title: "error!",
          text: error?.response?.data?.message
            ? error?.response?.data?.message
            : "Error while submitting request please try again later",
        });
      }
    }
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
      formdata1.append("SRNo", formData.SRNo);
      formdata1.append("name", user?.name);
      formdata1.append("Image", dates.Image);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/uploadeddocument`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setformData((prev) => ({
        ...prev,
        uploaded_document: result.data,
      }));
      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  const sendWhatsApp = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/sendOtp`,
        formData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
            user: user?.name,
          },
        }
      );
      showSideAlert("The Otp Has Been Send", "success");
      setActualOtp(result.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const UpdateData = async () => {
    if (formData.Status === "0" && !formData.Lost_Remark) {
      showSideAlert("Lost Remark is mandatory", "info");
      return;
    }

    if (formstatus === "2" && !formData.Payment_Status) {
      showSideAlert("Payment Status is mandatory", "info");
      return;
    }
    if (formstatus === "3" && !formData.Delivered) {
      showSideAlert("Delivery Status is mandatory", "info");
      return;
    }
    if (updatestatus != "null") {
      showSideAlert("Cannot update", "info");
      return;
    }
    if (formData.Status === "5") {
      setIsDialogOpen(true);
      await sendWhatsApp();
    } else {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/insurance/updateLeadEntry`,
          formData,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
              token: user?.email,
              name: user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: `
          Lead Number: ${result.data.SRNo}
          Entry Updated successfully 
          `,
        }).then(function () {
          setformData(initialLeadEntryState);
          window.history.back();
        });
      } catch (error) {
        showSideAlert(`${error?.response?.data?.message}`, "error");
        if (error?.response.status == 401) {
          setIsDialogOpen(true);
          await sendWhatsApp();
        }
      }
    }
  };
  const CheckOpt = async () => {
    if (EnterOtp != actualotp) {
      showSideAlert("Wrong Otp Entered", "error");
      return;
    } else {
      if (!search) {
        try {
          const result = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/insurance/LeadEntry`,

            formData,

            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
                token: user?.email,
              },
            }
          );
          Swal.fire({
            icon: "success",
            title: `
          Lead Number: ${result.data.Lead}
          Entry Updated successfully 
          `,
          });
          setformData(initialLeadEntryState);
          setformData((prev) => ({
            ...prev,
            Lead: result.data.nextLead,
          }));
        } catch (error) {
          console.error("Error fetching data:", error);
          Swal.fire({
            icon: "error",
            title: "error!",
            text: error?.response?.data?.message
              ? error?.response?.data?.message
              : "Error while submitting request please try again later",
          });
        }
      } else {
        try {
          formData.Should = true;
          const result = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/insurance/updateLeadEntry`,
            formData,
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
                token: user?.email,
                update: true,
              },
            }
          );
          Swal.fire({
            icon: "success",
            title: `
            Lead Number: ${result.data.SRNo}
            Entry Updated successfully 
            `,
          }).then(function () {
            setformData(initialLeadEntryState);
            window.history.back();
          });
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    }
  };
  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl flex items-center gap-2">
                <FaShieldAlt className="" size={22} />
                LEAD ENTRY -
                <span className="text-exit font-bold text-2xl px-2 -mt-0">
                  {" "}
                  {formData.Lead}
                </span>
                LEAD CREATED BY -
                <span className="text-exit font-bold text-2xl px-2 -mt-0">
                  {formData?.LastUpdatedBy}
                </span>
                CLOSED BY -
                <span className="text-exit font-bold text-2xl px-2">
                  {formData?.Closed_By}
                </span>
              </h1>

              {formData?.Web_Policy?.toLowerCase() === "yes" ? (
                <Button variant={"outline"}>Web Policy Data</Button>
              ) : (
                ""
              )}

              <div className="flex flex-wrap gap-x-2">
               
                {!search && (
                  <Button variant={"save"} onClick={insertdata}>
                    Save
                  </Button>
                )}
                {search && updatestatus == "null" && (
                  <Button variant={"update"} onClick={UpdateData}>
                    update
                  </Button>
                )}
                 <Button variant={"print"} onClick={() => window.history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>
          <div className="text-left">
            <MediumTitle text="Basic Information" />
            <hr className=" text-body-color m-3" />
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Policy_No}
                type={"text"}
                title="Policy No"
                name={"Policy_No"}
                redlabel="*"
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <SelectSearch
                options={CreName}
                title="CRE NAME"
                name={"CRE_NAME"}
                readOnly={search}
                selectedValue={formData.CRE_NAME}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Customer_Name}
                type={"text"}
                title="Customer Name"
                name={"Customer_Name"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Policy_Due?.slice(0, 10)}
                type={"date"}
                title="Policy Due for Renewal"
                name={"Policy_Due"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Registration_No}
                type={"text"}
                title="Registration No"
                name={"Registration_No"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Engine_No}
                type={"text"}
                title="Engine No"
                name={"Engine_No"}
              />
            </div>

            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Chassis_No}
                type={"text"}
                title="Chassis No"
                name={"Chassis_No"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Year_Manufacture}
                type={"number"}
                title="Year of Manufacture"
                name={"Year_Manufacture"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.loc_code}
                type={"text"}
                title="Branch"
                name={"loc_code"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <SelectSearch
                options={submodel}
                title="Sub Model"
                name={"Sub_Model"}
                selectedValue={formData.Sub_Model}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Address1}
                type={"text"}
                title="Address 1"
                name={"Address1"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Address2}
                type={"text"}
                title="Address 2"
                name={"Address2"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Address3}
                type={"text"}
                title="Address 3"
                name={"Address3"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_City}
                type={"text"}
                title="Customer City"
                name={"Cust_City"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.PinCode}
                type={"number"}
                title="PinCode"
                name={"PinCode"}
                errorMessage={errors.PinCode ? "Invalid PIN" : ""}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Phone_No}
                type={"number"}
                title="Phone No"
                name={"Phone_No"}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MobileNo}
                type={"number"}
                title="Mobile No"
                name={"MobileNo"}
                errorMessage={errors.MobileNo ? "Invalid Mobile No." : ""}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <SelectSearch
                options={option}
                title="Policy Renewal Type"
                name={"Policy_Ren_Type"}
                selectedValue={formData.Policy_Ren_Type}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <SelectSearch
                options={policyoption}
                title="Policy Sub Type"
                name={"Policy_Sub_Type"}
                selectedValue={formData.Policy_Sub_Type}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Remark}
                type={"text"}
                title="Remark"
                name={"Remark"}
              />
            </div>
          </div>
          <div className="" onClick={() => setState1(!state1)}>
            <MediumTitle text="CRE Remark" />
            <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          {(state1 || formstatus == "1" || formstatus == "all") && (
            <div className="mt-4">
              <div className="grid grid-cols-12 gap-2 p-2">
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={ExecutiveName}
                    name="Field_Executive"
                    title="Field Executive"
                    selectedValue={formData.Field_Executive}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="FollowUpDate"
                    title="Date"
                    value={formData.FollowUpDate}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="time"
                    name="FollowUpTime"
                    title="time"
                    value={formData.FollowUpTime}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="LeadDate"
                    title="Lead Date"
                    value={formData.LeadDate?.slice(0, 10)}
                    redlabel="***"
                    handleInputChange={handleInputChange}
                  />
                </div>
                {user?.role1.includes("13.1.1") && (
                  <div className="lg:col-span-3 md:col-span-6 col-span-12">
                    <SelectSearch
                      options={Statustype}
                      name="Status"
                      title="Status"
                      selectedValue={formData.Status?.toString()}
                      handleInputChange={handleInputChange}
                      redlabel="*"
                    />
                  </div>
                )}
                {formData.Status === "0" && (
                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      type="text"
                      name="Lost_Remark"
                      title="Lost Remark"
                      value={formData.Lost_Remark}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
          <div className="" onClick={() => setState2(!state2)}>
            <MediumTitle text="Payment Details" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          {(state2 || formstatus == "2" || formstatus == "all") && (
            <div className="mt-4">
              <div className="grid grid-cols-12 gap-2 p-2">
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={yesno}
                    name="Payment_Status"
                    title="Payment Recieved"
                    selectedValue={formData.Payment_Status}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                  />
                </div>

                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Mode_Of_Payment"
                    title="Mode Of Payment"
                    value={formData.Mode_Of_Payment}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Statustype1}
                    name="Status"
                    title="Entry Status"
                    selectedValue={formData.Status?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="Number"
                    name="Cheque_No"
                    title="Cheque No./UTR"
                    value={formData.Cheque_No}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="Date"
                    name="Cheque_Date"
                    title="Cheque Date/Transaction Date"
                    value={formData.Cheque_Date}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Bank_Name"
                    title="Bank Name"
                    value={formData.Bank_Name}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Favour_Of"
                    title="Favour of"
                    value={formData.Favour_Of}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="number"
                    name="Premium"
                    title="Premium"
                    value={formData.Premium}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="number"
                    name="Discount"
                    title="Discount"
                    value={formData.Discount}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={type}
                    name="With_Policy"
                    title="With policy?"
                    selectedValue={formData.With_Policy}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={type}
                    name="Claim_Coupon"
                    title="Claim Coupans Issued?"
                    selectedValue={formData.Claim_Coupon}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={type}
                    name="Washing_Coupon"
                    title="Washing Coupans Issued?"
                    selectedValue={formData.Washing_Coupon}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="Policy_Dispatch_Date"
                    title="Policy Dispatch Date"
                    value={formData.Policy_Dispatch_Date}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={type}
                    name="Direct_policy_issued"
                    title="Direct Policy Issued"
                    selectedValue={formData.Direct_policy_issued}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="Number"
                    name="Format_No"
                    title="Format No."
                    value={formData.Format_No}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="number"
                    name="Coupon_No"
                    title="Coupon No."
                    value={formData.Coupon_No}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <>
                  <div className="lg:col-span-3 md:col-span-6 col-span-12">
                    <label className="flex  uppercase text-xs font-bold mb-1">
                      Upload Document
                    </label>
                    <input
                      type="file"
                      title="upload Policy"
                      name="uploadDoc"
                      onChange={(event) => handleFileChange(event)}
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                    />
                  </div>
                  <div className="lg:col-span-3 md:col-span-6 col-span-12">
                    <Button
                      variant={"outline"}
                      onClick={() => updatedataimage(1)}
                      className="mx-auto text-xs mt-5 w-full"
                    >
                      Upload Policy
                    </Button>
                  </div>
                </>

                {formData?.uploaded_document && (
                  <div className="lg:col-span-3 md:col-span-6 col-span-12">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.uploaded_document}`}
                    />
                  </div>
                )}

                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="Last_Expiry_date"
                    title="Last Expiry Date"
                    value={formData.Last_Expiry_date}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="number"
                    name="Proposal_No"
                    title="Proposal No."
                    value={formData.Proposal_No}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>
            </div>
          )}
          <div className="" onClick={() => setState3(!state3)}>
            <MediumTitle text="Policy Delivery" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          {(state3 || formstatus == "3" || formstatus == "all") && (
            <div className="mt-4">
              <div className="grid grid-cols-12 gap-2 p-2">
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={ExecutiveName}
                    name="Delivery_Executive"
                    title="Delivery Executive Name"
                    selectedValue={formData.Delivery_Executive}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="Delivery_Date"
                    title="Delivery Date"
                    value={formData.Delivery_Date}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={type}
                    name="Delivered"
                    title="Delivered"
                    selectedValue={formData.Delivered?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={type}
                    name="Conveyance_Applicable"
                    title="Conveyance Applicable"
                    selectedValue={formData.Conveyance_Applicable?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Statustype1}
                    name="Status"
                    title="Entry Status"
                    selectedValue={formData.Status?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                  />
                </div>

                {/* <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-5">
                  <Button variant={"update"} onClick={sendwhatsapp} className="w-full">
                    send Whatsapp Message To Customer
                  </Button>
                </div> */}
              </div>
            </div>
          )}
          <div className="" onClick={() => setState4(!state4)}>
            <MediumTitle text="Cancellation Details" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>

          {(state4 || formstatus == "4" || formstatus == "all") && (
            <div className="mt-4">
              <div className="grid grid-cols-12 gap-2 p-2">
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Statustype2}
                    name="Status"
                    title="Entry Status"
                    selectedValue={formData.Status?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                  />
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={typeofCancellation}
                    name="CancleRemark"
                    title="Cancellation Remark"
                    selectedValue={formData.CancleRemark?.toString()}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-3 rounded">
            <div className="flex   gap-x-2 justify-end items-center text-end">
              {!search && (
                <Button variant={"save"} onClick={insertdata}>
                  Save
                </Button>
              )}
              {search && updatestatus == "null" && (
                <Button variant={"update"} onClick={UpdateData}>
                  update
                </Button>
              )}
              <Button variant={"print"} onClick={() => window.history.back()}>
                back
              </Button>
            </div>
          </div>
          <div className="col-span-12 mt-2 items-center">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
                <DialogHeader>
                  <DialogTitle>Lead Cancellation</DialogTitle>
                  <hr className="bg-body-color" />
                  <DialogDescription>
                    <div className="grid grid-cols-1 gap-4">
                      To Cancle/Update Status Lead Entry . Please Enter The Otp
                      Send To
                      <div className="col-span-12 flex gap-x-10">
                        <Ainput
                          handleInputChange={handleInputChange1}
                          value={EnterOtp}
                          type={"number"}
                          title="Enter The Otp"
                          name={"otp"}
                        />
                        <Button
                          variant={"save"}
                          className="mt-6"
                          onClick={CheckOpt}
                        >
                          Submit
                        </Button>
                      </div>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadEntry;
