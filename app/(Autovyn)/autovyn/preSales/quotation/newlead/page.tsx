"use client";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import Eselectforlead from "@/components/atoms/Eselectforlead";
import { use, useEffect, useRef, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useReactToPrint } from "react-to-print";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { MouseEventHandler } from "react";
import FollowUp from "./followup";
import Booking from "./Booking";
import CostOffers from "./CostOffers";
import Docupload from "./DocUpload";
import LastSale from "./LastSale";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import Allotment from "./Allotment";
import Ainput from "@/components/atoms/Input";
import General from "./General";
import Einput from "@/components/atoms/Einput";
import ATextArea from "@/components/textArea";
import { AiOutlineCheck, AiOutlineClose } from "react-icons/ai";
import { FiRefreshCcw } from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import ImageA from "@/components/atoms/Image";
import { IoMdPerson } from "react-icons/io";
import Image from "next/image";
import { FaClipboardCheck } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import FinancialPostingTable from "./financialPosting";
import Sidebar from "@/components/Templates/sidebar";
import DigiLockerVerification from "@/components/Digilocker/DigiLockerVerification";

export default function enquiryDetails() {
  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };
  const [activeTab, setActiveTab] = useState<number>(1);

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

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month: string | number = today.getMonth() + 1;
    let day: string | number = today.getDate();

    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${year}-${month}-${day}`; // ✅ format: YYYY-MM-DD
  }

  useEffect(() => {
    const currentDate = getCurrentDate();

    setFormData1((prev) => ({
      ...prev,
      INV_Date: prev?.INV_Date || currentDate,
    }));
  }, []);

  const [dateTime, setDateTime] = useState("");
  useEffect(() => {
    const now = new Date();
    const options = { year: "numeric", month: "long", day: "numeric" };
    const formattedDate = new Intl.DateTimeFormat("en-US", options).format(now);
    setDateTime(formattedDate);
  }, []);

  const quantity = Array.from({ length: 9 }, (_, i) => ({
    value: (i + 1).toString(),
    label: (i + 1).toString(),
  }));

  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const { formData1, setFormData1 } = useFormData1();
  const [isLoading, setIsLoading] = useState(false);
  const [company, setCompany] = useState({});
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const [Tehsil, setTehsil] = useState();
  const [District, setDistrict] = useState([]);
  const [state, setState] = useState([]);
  const [paymentMode, setPaymentMode] = useState([]);
  const [Financier, setFinancier] = useState([]);
  const [modelGroup, setModelGroup] = useState([]);
  const [Variant, setVariant] = useState([]);
  const [Color, setColor] = useState([]);
  const [CreatedOpstion, setCreatedOpstion] = useState([]);
  const [TlData, setTlData] = useState([]);
  const [Enqsourceoptions, setEnqsourceoptions] = useState([]);
  const [Cust_occ_options, setCust_occ_options] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [alotReferese, setAlotReferese] = useState(false);
  const [AllTypes, setAllTypes] = useState([]);
  const [varientValue, setvarientValue] = useState();
  const [ExshowroomPrise, setExshowroomPrise] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [disableBookingFields, setDisableBookingFields] = useState(false);
  const [panData, setPanData] = useState(null);
  const [aadhaarData, setAadhaarData] = useState(null);
  const [showApproverTooltip, setShowApproverTooltip] = useState(false);
  const [approverInfo, setApproverInfo] = useState("");
  const [isDigiOpen, setIsDigiOpen] = useState(false);
  const [documentData, setDocumentData] = useState<any>(null);
  const [isPanVerified, setIsPanVerified] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);


  const StatusOption = [
    { value: "0", label: "Open Enquiry" },
    { value: "3", label: "Open Enquiry" },
    { value: "4", label: "Allotted Enquiry" },
    { value: "1", label: "Delivered Enquiry" },
    { value: "2", label: "Lost Enquiry" },
    { value: "5", label: "Cancelled Enquiry" },
    { value: "6", label: "Booked Enquiry" },
    { value: "7", label: "Invoiced Enquiry" },
  ];

  const StatusOptionType = [
    { value: "0", label: "Hot" },
    { value: "1", label: "Warm" },
    { value: "2", label: "Cold" },
  ];

  const CustomerType = [
    { value: "1", label: "Individual" },
    { value: "2", label: "Corporate/Company" },
  ];

  useEffect(() => {
    printapi();
    maxenquirynoapi();
  }, []);

  useEffect(() => {
    printapi();
  }, []);
  const printapi = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
        {
          multi_loc: user?.branch,
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "/Dealsheet/PreData");
      setCompany(response.data.BranchData);
      setcompanylogo(response.data.BranchDatalogo);
      setMarutilogo(response.data.MarutilogoImg);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const maxenquirynoapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/maxenquiryno`,
        { loc_code: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.Result.tran_id, "result.data.Result.tran_id");
      setFormData1((prevData) => ({
        ...prevData,
        Enq_No: result.data.Result.tran_id,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


  const [PriceModelGroup, setPriceModelGroup] = useState([]);
  const [pricelistvariants, setPricelistvariant] = useState([]);
  useEffect(() => {
    Dropdown();
  }, []);

  const Dropdown = async () => {
    setIsLoading(true);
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
      setModelGroup(result.data.data.model_group);
      setCreatedOpstion(result.data.data.dse);
      setTlData(result.data.data.TlData);
      setTehsil(result.data.data.Teh_Code);
      setCust_occ_options(result.data.data.cust_occ);
      setEnqsourceoptions(result.data.data.source);
      setColor(result.data.data.color);
      setAllTypes(result.data.data.CostTypes);

      const formattedData = result?.data?.data?.costAndOfferModlGrp?.map(
        (item) => ({
          label: item.modl_grp,
          value: item.modl_grp,
        })
      ) || [];

      setPriceModelGroup(formattedData);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };




  useEffect(() => {
    if (formData1?.PriceModelGroup) {
      console.log(formData1?.PriceModelGroup, "formData1?.PriceModelGroup");
      Modelvariant1();
    }
  }, [formData1?.PriceModelGroup]);

  const Modelvariant1 = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getModlVarForCostAndOffer`,
        {
          modl_grp: `${formData1.PriceModelGroup}`,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "getModlVarForCostAndOffer  var2");
      const PricesData = result?.data?.Result?.map((item) => ({
        label: item.Modl_Variant,
        value: item.Modl_Variant,
      })) || [];
      setPricelistvariant(PricesData);


    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };




  const getExShowroomPriceInCostAndOffer = async (variant: string) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getExShowroomPriceInCostAndOffer`,
        {
          loc_code: user?.branch,
          modl_grp: formData1?.PriceModelGroup,
          modl_var: variant || formData1?.pricelistvariant,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result, "getExShowroomPriceInCostAndOffer result jjjjjjjj");
      const price = result.data?.Result?.[0]?.Price;

      // Set default value to "0.00" if price is null/undefined
      const displayPrice = price ? price.toString() : "0.00";
      setFormData1((prev) => ({
        ...prev,
        Veh_Amt: displayPrice,
      }));

    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };







  useEffect(() => {
    if (formData1?.Modl_Code) {
      Modelvariant();
    }
  }, [formData1?.Modl_Code]);

  const Modelvariant = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/varient`,
        {
          ModelGroup: `${formData1.Modl_Code}`,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "varient");
      setVariant(result.data.Result);
      const item = result.data.Result[0];
      setExshowroomPrise(item?.MRP_Price || "");
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const [fieldLabels, setFieldLabels] = useState({
    Modl_Var: "",
    Allot_Modl_Code: "",
  });

  useEffect(() => {
    const selectedVariant = Variant.find(
      (v) => v.value === formData1?.Modl_Var
    );
    setFieldLabels({
      Modl_Var: selectedVariant?.value || "", // Keep the value (e.g., "4978")
      Allot_Modl_Code: selectedVariant?.label || "", // Set the label (e.g., "Model XYZ")
    });
  }, [formData1?.Modl_Var]);

  // useEffect(() => {
  //   if (formData?.enq_id) {
  //     return;
  //   }
  //   if (formData1?.Ph1?.length === 10) {
  //     MobileNumberpreviousDeatils();
  //   }
  // }, [formData1?.Ph1]);

  const [MobileData, setMobileData] = useState([]);

  // const MobileNumberpreviousDeatils = async () => {
  //   try {
  //     setIsLoading(true);
  //     const response = await axios.post(
  //       `${process.env.NEXT_PUBLIC_URL}/quotation/ExistingCustDetailsByNo`,
  //       {
  //         Ph1: formData1?.Ph1,
  //         Loc_code:user?.branch
  //       },
  //       {
  //         headers: {
  //           compcode: user?.Comp_Code,
  //           name: user?.name,
  //         },
  //       }
  //     );

  //     console.log(response, "Mobileverify");

  //     if (response?.data?.message == "Customer Data fetched successfully") {
  //       setMobileData(response.data.result);
  //       setIsLoading(false);
  //       setIsDialogOpen(true);
  //     } else {
  //       setIsLoading(false);
  //       setIsDialogOpen(false);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching customer details:", error);
  //     setIsLoading(false);
  //     setIsDialogOpen(false);
  //   }
  // };

  const isValidExpDelDate = (dateStr: string | undefined | null) => {
    if (!dateStr) return false;

    const inputDate = new Date(dateStr);
    if (isNaN(inputDate.getTime())) return false; // invalid date

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    inputDate.setHours(0, 0, 0, 0);

    return inputDate >= today;
  };

  const validatePAN = (value: string) => {
    const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return regex.test(value);
  };

  const savedata = async () => {
    const data = {
      formdata1: {
        ...formData1,
        Loc_Code: user?.branch,
        DSE_Reg: user?.EMPCODE,
        Branch: user?.branchName,
        ...fieldLabels,
      },
    };

    console.log(data, "dataSave");
    console.log(formData1.Modl_Code, formData1.PriceModelGroup,
      formData1.Modl_Var, formData1.pricelistvariant, ";;;;;;;")

    try {
      if (!formData1.INV_Date) {
        showSideAlert("Please fill it out the Lead Date.", "warning");
        return;
      } else if (!formData1.Ledg_Name) {
        showSideAlert("Please fill out the Customer Name.", "warning");
        return;
      } else if (!formData1.Ph1) {
        showSideAlert("Please fill out the Mobile No.", "warning");
        return;
      } else if (!formData1.Modl_Code && !formData1.PriceModelGroup) {
        showSideAlert("Please fill out the Model Group.", "warning");
        return;
      } else if (!formData1?.Modl_Var && !formData1.pricelistvariant) {
        showSideAlert("Please fill out the Model Variant.", "warning");
        return;

      } else if (!formData1?.Color) {
        showSideAlert("Please fill out the Model Color.", "warning");
        return;
      } else if (!formData1.DSE_Gen) {
        showSideAlert("Please fill out the followup By (DSE).", "warning");
        return;
      } else if (!formData1.DSE_TL) {
        showSideAlert("Please fill out the Team Leader.", "warning");
        return;
      } else if (!formData1.Qty) {
        showSideAlert("Please fill out the Quantity.", "warning");
        return;
      }

      if (formData1?.Pan_No && !validatePAN(formData1.Pan_No)) {
        showSideAlert(
          "Please enter a valid PAN Number. Format: ABCDE1234F",
          "warning"
        );
        setIsLoading(false);
        return;
      }
      const isValidMobile = validateMobile(formData1.Ph1);
      if (!isValidMobile) {
        showSideAlert("Invalid Mobile Number", "info");
        console.log("Invalid mobile number");
        return;
      }
      if (
        formData1?.Email_Id &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData1?.Email_Id)
      ) {
        showSideAlert("Please enter a valid Email Address", "warning");
        return false;
      }

      if (formData1.Aadhar_No && !/^\d{12}$/.test(formData1.Aadhar_No)) {
        showSideAlert("Please enter a valid 12-digit Aadhar No", "warning");
        return;
      }

      if (formData1.Pin_Code && !/^\d{6}$/.test(formData1.Pin_Code)) {
        showSideAlert("Please enter a valid 6-digit PIN Code.", "warning");
        return;
      }

      if (formData1?.GST_No) {
        const gstRegex =
          /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
        if (!gstRegex.test(formData1.GST_No.toUpperCase())) {
          showSideAlert("Please enter a valid GST Number.", "warning");
          setIsLoading(false);
          return;
        }
      }
      setIsLoading(true);
      const { isConfirmed } = await Swal.fire({
        icon: "info",
        title: "Info!",
        text: `Customer's mobile number ${formData1.Ph1} has been sent for verification.`,
        showCancelButton: true,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
      });

      console.log(formData1, "aaaaaaaaaaaaaaaaaa");
      console.log(formData1.Status, "AAAAAAAAAAAAA");
      if (isConfirmed) {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/quotation/insertenquiry`,
          data,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
              id: user?.id,
            },
          }
        );

        console.log(result, "resultSave");
        console.log(result.data?.Enq_id, "resultSave");

        // showSideAlert("data saved successfully.", "success");
        // setFormData((prevData) => ({
        //     ...prevData,
        //     enquiry_no: formData1.Enq_No,
        //     enq_id: formData1?.Enq_id,
        //     ENQNO: true,
        //     // flag: true,
        // }));

        showSideAlert("data saved successfully.", "success");
        setIsLoading(false);
        setFormData({
          enq_id: result.data.Enq_id, // Make sure backend returns tran_id here
          flag: true,
          enq_status: formData1.Enq_Stat || "0", // Set to default Open Enquiry
        });
        console.log(result.data.Tran_id, "result.data.Tran_id");
      }
    } catch (error) {
      console.error("Error saving data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const [constoffersupdate, setconstoffersupdate] = useState(false);

  const updateen = async () => {
    setIsLoading(true);
    console.log("Current fieldLabels:", fieldLabels); // Debug
    const data = {
      formdata1: {
        ...formData1,
        Loc_Code: user?.branch,
        DSE_Reg: user?.EMPCODE,
        Branch: user?.branchName,
        Modl_Var: formData1?.Modl_Var, // Use current value from formData1
        Allot_Modl_Code:
          fieldLabels.Allot_Modl_Code ||
          Variant.find((v) => v.value === formData1?.Modl_Var)?.label ||
          "",
      },
    };
    console.log(data, "dataUpdate");
    console.log(fieldLabels, "fieldLabels,update");

    try {
      if (!formData1.Enq_id && !formData1.tran_id) {
        showSideAlert("Missing enquiry ID. Cannot update.", "error");
        return;
      }
      if (!formData1.Enq_No) {
        showSideAlert("Please fill it out the Lead Number.", "warning");
        return;
      } else if (!formData1.INV_Date) {
        showSideAlert("Please fill it out the Lead Date.", "warning");
        return;
      } else if (!formData1.Ledg_Name) {
        showSideAlert("Please fill out the Customer Name.", "warning");
        return;
      } else if (!formData1.Ph1) {
        showSideAlert("Please fill out the Mobile No.", "warning");
        return;
      } else if (!formData1.Modl_Code && !formData1.PriceModelGroup) {
        showSideAlert("Please fill out the Model Group.", "warning");
        return;
      } else if (!formData1?.Modl_Var && !formData1.pricelistvariant) {
        showSideAlert("Please fill out the Model Variant.", "warning");
        return;
      } else if (!formData1?.Color) {
        showSideAlert("Please fill out the Model Color.", "warning");
        return;
      } else if (!formData1.DSE_Gen) {
        showSideAlert("Please fill out the followup By (DSE).", "warning");
        return;
      } else if (!formData1.Qty) {
        showSideAlert("Please fill out the Quantity.", "warning");
        return;
      } else if (!formData1.DSE_TL) {
        showSideAlert("Please fill out the Team Leader.", "warning");
        return;
      }
      if (
        formData1?.Enq_Stat == "4" ||
        formData1?.Enq_Stat == "1" ||
        formData1?.Enq_Stat == "2" ||
        formData1?.Enq_Stat == "5" ||
        formData1?.Enq_Stat == "6"
      ) {
        if (!isValidExpDelDate(formData1.Exp_Del_Date)) {
          showSideAlert(
            "Please select today's date or a future date. in (Exp.Delv. Date)",
            "warning"
          );
          setIsLoading(false);
          return;
        }
      }

      if (formData1?.Reason && !formData1?.Lost_Date) {
        showSideAlert("Please fill out the Lost Date", "warning");
        return;
      }

      if (formData1?.Pan_No && !validatePAN(formData1.Pan_No)) {
        showSideAlert(
          "Please enter a valid PAN Number. Format: ABCDE1234F",
          "warning"
        );
        setIsLoading(false);
        return;
      }
      const isValidMobile = validateMobile(formData1.Ph1);
      if (!isValidMobile) {
        showSideAlert("Invalid Mobile Number", "info");
        console.log("Invalid mobile number");
        return;
      }
      if (
        formData1?.Email_Id &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData1?.Email_Id)
      ) {
        showSideAlert("Please enter a valid Email Address", "warning");
        return false;
      }

      if (formData1.Aadhar_No && !/^\d{12}$/.test(formData1.Aadhar_No)) {
        showSideAlert("Please enter a valid 12-digit Aadhar No", "warning");
        return;
      }

      if (formData1.Pin_Code && !/^\d{6}$/.test(formData1.Pin_Code)) {
        showSideAlert("Please enter a valid 6-digit PIN Code.", "warning");
        return;
      }

      if (formData1?.GST_No) {
        const gstRegex =
          /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
        if (!gstRegex.test(formData1.GST_No.toUpperCase())) {
          showSideAlert("Please enter a valid GST Number.", "warning");
          setIsLoading(false);
          return;
        }
      }

      if (formData1?.Lost_Date || formData1?.Reason) {
        const confirmed = await Swal.fire({
          icon: "warning",
          title: "Are you sure?",
          text: "Do you really want to proceed with lost enquiry update?",
          confirmButtonText: "Yes",
          cancelButtonText: "No",
          showCancelButton: true,
          allowOutsideClick: false,
          allowEscapeKey: true,
          backdrop: true,
        });

        if (!confirmed.isConfirmed) {
          setIsLoading(false);
          return; // Stop update if user cancels
        }
      }
      setconstoffersupdate(true);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/updateenquiry`,
        data,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            id: user?.id,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Data update successfully.",
      });
      setDisableBookingFields(true);

      // refresh2()
      const url = `/autovyn/preSales/quotation/leadview`;
      router.push(url);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (formData.enq_id) {
      SetData();
    }
  }, [formData.enq_id]);

  const SetData = async () => {
    // setIsLoading(true);
    maxenquirynoapi();
    console.log(
      formData.enq_id,
      "formData.enq_idformData.enq_idformData.enq_id"
    );
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/viewenquiryrowdata`,
        {
          loc_code: user?.branch,
          tran_id: formData.enq_id,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      console.log(result, "setDataaaa");
      setPanData(result.data.data.pandata);
      setAadhaarData(result.data.data.AadharData);
      const a = result.data.data;
      setFieldLabels({
        Modl_Var: a.Modl_Var || "",
        Allot_Modl_Code: a.Allot_Modl_Code || "",
      });

      if (!formData?.excel) {
        setFormData1((prevData) => ({
          ...prevData,
          ...a,
        }));
      } else {
        // setFormData1((prevData) => ({
        //     ...prevData,
        //     ...a,
        //     Enq_No: prevData.Enq_No,
        // }));

        setFormData1((prevData) => ({
          ...prevData,
          ...a,
          Enq_id: a.Enq_id || formData.enq_id || prevData.Enq_id,
          tran_id: a.tran_id || formData.enq_id || prevData.tran_id,
        }));
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (alotReferese) {
        await SetData();
        setAlotReferese(false);
      }
    };

    fetchData();
  }, [alotReferese]);

  const handleResendOtp = () => {
    setIsSpinning(true);
    ResendOtp(); // your existing function

    // Stop spin after 2 seconds
    setTimeout(() => {
      setIsSpinning(false);
    }, 2000);
  };

  const ResendOtp = async () => {
    console.log(formData1, "mobileVerification");

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/resendOtpForMobVer`,
        {
          mobile: formData1.Ph1,
          tran_id: formData1.tran_id,
          customer_name: formData1.Ledg_Name,
          compcode: user?.Comp_Code,
          newTranId: formData1?.Enq_id,
          Allot_Modl_Code: fieldLabels.Allot_Modl_Code,
          color: formData1?.Color,
          Modl_Code: formData1?.Modl_Code,
          Branch: user?.branchName,
          loc_code: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      const { Status, Message } = result.data;
      console.log(result.data, "result.dataresult.data");
      if (Status === "true") {
        showSideAlert(Message, "success");
      } else {
        showSideAlert(Message, "warning");
        refresh();
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const [data, setData] = useState({
    Teh_Code_label: "",
    Dist_Code_label: "",
    Stat_Code_label: "",
    Modl_Code_label: "",
    Pymt_Mode_label: "",
    Fin_Code_label: "",
    DSE_Gen_label: "",
    Enq_Src_label: "",
    Cust_Ocu_label: "",
    Enq_Stat_label: "",
  });

  const updateLabel = (
    dataArray: any,
    formDataKey: any,
    labelKey: any,
    setData: any,
    currentLabel: any
  ) => {
    if (dataArray) {
      const filteredArray = dataArray.filter(
        (obj: any) => obj.value == formDataKey
      );
      if (filteredArray.length > 0) {
        const newLabel = filteredArray[0]?.label;
        if (newLabel !== currentLabel) {
          setData((prevData: any) => ({
            ...prevData,
            [labelKey]: newLabel,
          }));
        }
      }
    }
  };

  useEffect(() => {
    updateLabel(
      Tehsil,
      formData1.Teh_Code,
      "Teh_Code_label",
      setData,
      data.Teh_Code_label
    );
  }, [formData1.Teh_Code, Tehsil]);

  useEffect(() => {
    updateLabel(
      District,
      formData1.Dist_Code,
      "Dist_Code_label",
      setData,
      data.Dist_Code_label
    );
  }, [formData1.Dist_Code, District]);

  useEffect(() => {
    updateLabel(
      state,
      formData1.Stat_Code,
      "Stat_Code_label",
      setData,
      data.Stat_Code_label
    );
  }, [formData1.Stat_Code, state]);

  useEffect(() => {
    updateLabel(
      modelGroup,
      formData1.Modl_Code,
      "Modl_Code_label",
      setData,
      data.Modl_Code_label
    );
  }, [formData1.Modl_Code, modelGroup]);

  useEffect(() => {
    updateLabel(
      paymentMode,
      formData1.Pymt_Mode,
      "Pymt_Mode_label",
      setData,
      data.Pymt_Mode_label
    );
  }, [formData1.Pymt_Mode, paymentMode]);

  useEffect(() => {
    updateLabel(
      Financier,
      formData1.Fin_Code,
      "Fin_Code_label",
      setData,
      data.Fin_Code_label
    );
  }, [formData1.Fin_Code, Financier]);

  useEffect(() => {
    updateLabel(
      Enqsourceoptions,
      formData1.Enq_Src,
      "Enq_Src_label",
      setData,
      data.Enq_Src_label
    );
  }, [formData1.Enq_Src, Enqsourceoptions]);

  useEffect(() => {
    updateLabel(
      Cust_occ_options,
      formData1.Cust_Ocu,
      "Cust_Ocu_label",
      setData,
      data.Cust_Ocu_label
    );
  }, [formData1.Cust_Ocu, Cust_occ_options]);

  useEffect(() => {
    updateLabel(
      CreatedOpstion,
      formData1.DSE_Gen,
      "DSE_Gen_label",
      setData,
      data.DSE_Gen_label
    );
  }, [formData1.DSE_Gen, CreatedOpstion]);

  useEffect(() => {
    updateLabel(
      StatusOption,
      formData1.Enq_Stat,
      "Enq_Stat_label",
      setData,
      data.Enq_Stat_label
    );
  }, [formData1.Enq_Stat, StatusOption]);

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };




  const handleInputChange = async (name: string, value: string) => {
    console.log(name, value);
    if (name == "Modl_Var") {
      setvarientValue(value);
    }
    if (name == "pricelistvariant") {
      await getExShowroomPriceInCostAndOffer(value)
    }

    setFormData1((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const refresh = () => {
    setFormData1({
      // flag: false,
      tran_id: null,
      update: null,
      INV_Date: formData1?.INV_Date || getCurrentDate(),
      Enq_No: null,
      Ledg_Name: null,
      Ph1: null,
      Modl_Code: null,
      DSE_Gen: null,
      Enq_Stat: null,
      Qty: null,
      Ledg_Add1: null,
      Teh_Code: null,
      Dist_Code: null,
      Stat_Code: null,
      Pin_Code: null,
      Email_Id: null,
      Ph2: null,
      Enq_Src: null,
      Cust_Ocu: null,
      Pymt_Mode: null,

      Full_Pymt: null,
      Fin_Code: null,
      Export_Type: "1",
      ServerId: "1",
      Modl_Var: null,
      Exp_Del_Date: null,
      ImgSourseArray: [],
      ImgSourseArray1: [],
      imageSrc: null,
      imageSrc1: null,
      rowdata: [],
      BookingReceipts: [],

      Veh_Amt: null,
      Insu_Amt: null,
      RTO_Amt: null,
      war_Amt: null,
      Acc_Amt: null,
      Loy_Card_Amt: null,
      Other_Charge: null,
      Disc_Amt: null,
      Total_Amt: null,

      Book_Date: null,
      Book_No: null,
      Book_Amt: null,
      Book_Mode: null,
      Book_Rem: null,

      Lost_Date: null,
      Lost_Reason: null,
      Alot_chas: null,
      book_attachment: null,
      Reason: null,
      Pan_No: null,
      Aadhar_No: null,
    });
    if (formData?.enq_id) {
      SetData();
    }
  };

  const router = useRouter();
  const gotoquotation = () => {
    // const url = `/autovyn/incentive/quotation/quotationform`;
    const url = `/autovyn/preSales/quotation/quotationform`;
    router.push(url);
    setFormData((prevData) => ({
      ...prevData,
      flag: false,
      enquiry_no: formData1.Enq_No,
      date: formData1.INV_Date,
      whatsApp_no: formData1.Ph1,
      email: formData1.Email_Id,
      address: formData1.Ledg_Add1,
      dse: formData1?.DSE_Gen,
      party_name: formData1.Ledg_Name,
      quantity: formData1.Qty,
      model: formData1.Modl_Code,
      variant: formData1?.Modl_Var,
      color: formData1?.Color,
      flagforquotation: true,
      Enq_id: formData1?.Enq_id,
    }));
    refresh();
  };

  useEffect(() => {
    console.log(formData1?.Enq_Stat, "formData1?.Enq_Stat1");
    if (activeTab === 8) {
      refresh();
      if (
        formData1?.Enq_Stat === "4" ||
        formData1?.Enq_Stat === "1" ||
        formData1?.Enq_Stat === "7"
      ) {
        console.log(formData1?.Enq_Stat, "formData1?.Enq_Stat2");

        router.push("/autovyn/preSales/quotation/newlead/InvoicePage");
      } else {
        console.log(formData1?.Enq_Stat, "formData1?.Enq_Stat3");

        showSideAlert(
          "Please complete the Allotment first before accessing the invoice page.",
          "warning"
        );
        return;
      }
    }
    if (activeTab === 4) {
      if (!formData1?.Modl_Code || !formData1?.Modl_Var) {
        showSideAlert("Please Select Stock Model Group and Stock Variant", "warning");
        return;
      }
    }
  }, [activeTab]);

  const oldCaryesNo = [
    { value: "1", label: "Yes" },
    { value: "0", label: "No" },
  ];

  const handleBack = () => {
    setIsLoading(true); // Start loading

    // Optional delay to show the loading effect before going back
    setTimeout(() => {
      setIsLoading(false); // Stop loading (optional — if you want to reset it before navigation)
      window.history.back();
    }, 500); // 500ms delay
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    // If dateString includes time like "2025-06-02 12:34:56", split by space first
    const datePart = dateString.split(" ")[0]; // "2025-06-02"
    const parts = datePart.split("-");
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  };



  const getDseApproverDetails = async () => {
    const dseEmpcode = formData1.DSE_Gen;

    if (!dseEmpcode) {
      return showSideAlert("Please select a DSE first.", "warning");
    }

    // If already visible, just hide it
    if (showApproverTooltip) {
      setShowApproverTooltip(false);
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getApprDetailsOfDse`,
        { dseEmpcode },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.data.status) {
        setApproverInfo(response.data.Result);
        setShowApproverTooltip(true); // show only on successful fetch
      } else {
        showSideAlert("error", "warning");
      }
    } catch (err: any) {
      console.error("API Error:", err);
      showSideAlert("Failed to fetch approver details.", "warning");
    }
  };

  //add new
  // Inside Navbar component
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [costData, setCostData] = useState([]);

  const handleHistoryClick = async () => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getCostSheetHistoryData`,
        {
          tran_id: formData1?.tran_id,
          loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(res.data.result, "res.data fffff");
      setCostData(res.data?.result || []);
      setIsSidebarOpen(true);
    } catch (err) {
      console.error("Error fetching history:", err);
    }
  };

  const columns1 = [
    { labelKey: "Ex_showroom_lable", priceKey: "Ex_showroom_value" },
    { labelKey: "Is_Add_On1_Label", priceKey: "Price1" },
    { labelKey: "Is_Add_On2_Label", priceKey: "Price2" },
    { labelKey: "Is_Add_On3_Label", priceKey: "Price3" },
    { labelKey: "Is_Add_On4_Label", priceKey: "Price4" },
    { labelKey: "Is_Add_On5_Label", priceKey: "Price5" },
    { labelKey: "Is_Add_On6_Label", priceKey: "Price6" },
    { labelKey: "Is_Add_On7_Label", priceKey: "Price7" },
    { labelKey: "Is_Add_On8_Label", priceKey: "Price8" },
    { labelKey: "Is_Add_On9_Label", priceKey: "Price9" },
    { labelKey: "Is_Add_On10_Label", priceKey: "Price10" },
    { labelKey: "Is_Add_On11_Label", priceKey: "Price11" },
    { labelKey: "Is_Add_On12_Label", priceKey: "Price12" },
    { labelKey: "Is_Add_On13_Label", priceKey: "Price13" },
    { labelKey: "Is_Add_On14_Label", priceKey: "Price14" },
    { labelKey: "Is_Add_On15_Label", priceKey: "Price15" },
    {
      labelKey: "Cost_Of_Vehicle_lable",
      priceKey: "Cost_Of_Vehicle_value",
      backgroundColor: "#8df389ff",
    },
    {
      labelKey: "Total_Discount_lable",
      priceKey: "Total_Discount_value",
      backgroundColor: "#8df389ff",
    },
    {
      labelKey: "On_Road_Price_lable",
      priceKey: "On_Road_Price_value",
      backgroundColor: "#8df389ff",
    },
    {
      labelKey: "Receipts_Amount_lable",
      priceKey: "Receipts_Amount_value",
      backgroundColor: "#8df389ff",
    },
    {
      labelKey: "Do_Amount_lable",
      priceKey: "Do_Amount_value",
      backgroundColor: "#8df389ff",
    },
    {
      labelKey: "Payable_Amount_lable",
      priceKey: "Payable_Amount_value",
      backgroundColor: "#8df389ff",
    },
  ];

  const Mobile_Number = user?.role1.includes("13.2.3");

  return (
    <div>
      <div>
        <Sidebar
          open={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          title="Cost Summary"
          data={costData}
          columns={columns1}
          position="right"
          width={500}
        />

        <div className="relative mt-4">
          <div className="rounded-t bg-white mb-1 px-1 py-1 w-full dark:bg-primary dark:bg-opacity-10">
            <div className="flex flex-col sm:flex-row items-center justify-between">
              <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                <div className="flex ml-2">
                  <FaClipboardCheck
                    size={30}
                    className="mt-2"
                    title="Presale"
                  />
                  <MediumTitle text="Lead Details" />
                </div>
              </h1>
              <div className="mt-2 sm:mt-0">
                {!formData.flag && (
                  <Button className="ml-1" variant={"save"} onClick={savedata}>
                    save
                  </Button>
                )}
                {formData.flag && (
                  <>
                    <Button
                      className="ml-1"
                      variant={"update"}
                      onClick={updateen}
                      disabled={
                        formData1?.Enq_Stat == "2" ||
                        formData1?.Enq_Stat == "5" ||
                        formData1?.Enq_Stat == "1" ||
                        formData1?.Enq_Stat == "7"
                      }
                    >
                      update
                    </Button>

                    <Button
                      className="ml-1"
                      variant={"print"}
                      onClick={refresh}
                    >
                      refresh
                    </Button>
                    <Button
                      className="ml-1"
                      variant={"print"}
                      onClick={handlePrint}
                    >
                      print
                    </Button>{" "}
                  </>
                )}
                <Button
                  className="ml-1"
                  variant={"save"}
                  onClick={() => window.location.reload()}
                >
                  New Enquiry
                </Button>
                {formData.flag && (
                  <Button className="ml-1" variant={"update"} onClick={handleHistoryClick}>
                    Cost Summary
                  </Button>)}
                <Button className="ml-1" variant={"print"} onClick={handleBack}>
                  back
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border border-dark dark:border-white rounded mt-4">
          <div className="absolute -mt-3 left-4 bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
            Basic Information
          </div>
          <div className="grid grid-cols-12 shadow-sticky rounded dark:bg-primary dark:bg-opacity-10 gap-1 p-1 pt-4 px-2 py-2">
            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-1 ">
              <Ainput
                height={"7"}
                title="Lead Number"
                type="text"
                name="Enq_No"
                disabled
                value={formData1.Enq_No}
                handleInputChange={handleInputChange}
                redlabel="*"
              />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-1">
              <Ainput
                height={"7"}
                title={"Lead Date"}
                type="date"
                handleInputChange={handleInputChange}
                name={"INV_Date"}
                value={formData1.INV_Date}
                redlabel="*"
                disabled="true"
              />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2 ">
              <Ainput
                height={"7"}
                title={"Customer Name"}
                type={"text"}
                handleInputChange={handleInputChange}
                name={"Ledg_Name"}
                value={formData1.Ledg_Name}
                redlabel="*"
                disabled={
                  formData1?.Approval_Status == "Approved" ||
                  formData1?.Approval_Status == "Pending" ||
                  formData1?.Enq_Stat === "6"
                }
              />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2 flex gap-x-1 relative">
              <Ainput
                height={"7"}
                title={"Mobile No"}
                type={"number"}
                handleInputChange={handleInputChange}
                name={"Ph1"}
                value={formData1.Ph1}
                onInput={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  e.target.value = value.slice(0, 10);
                }}
                redlabel="*"
                disabled={
                  Mobile_Number
                    ? formData1?.Enq_Stat === "4"
                    : formData1?.Enq_Stat === "4" ||
                    formData1?.Mob_Ver === "1" ||
                    formData1?.Enq_Stat === "6"
                }
                errorMessage={
                  (formData1?.Mob_Ver === "0" ||
                    formData1?.Mob_Ver === "1" ||
                    formData1?.Mob_Ver === "2") && (
                    <p
                      className={`font-medium ${formData1?.Mob_Ver === "1" ? "text-green" : "text-exit"
                        }`}
                    >
                      {formData1?.Mob_Ver === "0" && "Mobile Not Verified"}
                      {formData1?.Mob_Ver === "1" && "Mobile Verified"}
                      {formData1?.Mob_Ver === "2" && "Rejected by Customer"}
                    </p>
                  )
                }
              />

              {formData1?.Mob_Ver === "1" && (
                <AiOutlineCheck className="absolute top-10 right-4 h-5 w-8 -mt-1 text-green" />
              )}

              {formData1?.Mob_Ver === "0" && (
                <FiRefreshCcw
                  className={`absolute top-10 right-4 h-5 w-8 -mt-1 text-exit hover:cursor-pointer ${isSpinning ? "animate-spin" : ""
                    }`}
                  onClick={handleResendOtp}
                />
              )}

              {formData1?.Mob_Ver === "2" && (
                <FiRefreshCcw
                  className={`absolute top-10 right-4 h-5 w-8 -mt-1 text-exit hover:cursor-pointer ${isSpinning ? "animate-spin" : ""
                    }`}
                  onClick={handleResendOtp}
                />
              )}
              {/* <Button className="mt-6" variant={"save"} onClick={mobileVerification}>verify</Button> */}
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Eselect
                h={"9"}
                title={"Stock Model group"}
                option={modelGroup || []}
                name={"Modl_Code"}
                initialValue={formData1.Modl_Code}
                handleInputChange={handleInputChange}
                redlabel="*"
                disabled={
                  formData1?.Approval_Status == "Approved" ||
                  formData1?.Approval_Status == "Pending"
                }
              />
            </div>
            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Eselectforlead
                h={"9"}
                title={"Stock Model variant"}
                option={Variant || []}
                name={"Modl_Var"}
                initialValue={formData1?.Modl_Var}
                handleInputChange={handleInputChange}
                redlabel="*"
                disabled={
                  formData1?.Approval_Status == "Approved" ||
                  formData1?.Approval_Status == "Pending"
                }
              />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Eselect
                h={"9"}
                title={"Color"}
                option={Color || []}
                name={"Color"}
                initialValue={formData1?.Color}
                handleInputChange={handleInputChange}
                redlabel="*"
                disabled={
                  formData1?.Approval_Status == "Approved" ||
                  formData1?.Approval_Status == "Pending"
                }
              />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Ainput
                title={"Created by"}
                type={"text"}
                name={"Created_By"}
                value={formData1?.create_by || user?.name}
                handleInputChange={handleInputChange}
                redlabel="*"
                disabled
                height={"7"}
              />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <div className="flex items-center gap-2 lg:col-span-2 ">
                {/* Followup By (DSE) Select Field */}
                <div className="w-full mb-2">
                  <Eselect
                    h={"9"}
                    title={"followup By (DSE)"}
                    option={CreatedOpstion}
                    name={"DSE_Gen"}
                    initialValue={formData1.DSE_Gen}
                    handleInputChange={handleInputChange}
                    redlabel="*"
                    disabled={
                      formData1?.Approval_Status == "Approved" ||
                      formData1?.Approval_Status == "Pending"
                    }
                  />
                </div>

                <Button
                  className="mt-6 py-2 px-2"
                  variant={"update"}
                  onClick={getDseApproverDetails}
                >
                  <IoMdPerson className="text-lg" />
                </Button>

                {showApproverTooltip && (
                  <div className="absolute top-full -mt-16 left-[600px]  -translate-x-1/2 w-64 bg-white border rounded shadow p-2 z-50 text-xs dark:bg-input">
                    {approverInfo}
                  </div>
                )}
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Eselect
                h={"9"}
                title="Team Leader"
                option={TlData}
                name="DSE_TL"
                initialValue={formData1.DSE_TL}
                handleInputChange={handleInputChange}
                redlabel="*"
              />
            </div>


            <div className="col-span-12 md:col-span-12 lg:col-span-2">
              <Eselect
                h={"9"}
                title={"Price Model Group"}
                option={PriceModelGroup || []}
                name={"PriceModelGroup"}
                initialValue={formData1?.PriceModelGroup || ""}
                handleInputChange={handleInputChange}
              />
            </div>


            <div className="col-span-12 md:col-span-12 lg:col-span-2">
              <Eselect
                h={"9"}
                title={"Price List Variant"}
                option={pricelistvariants || []}
                name={"pricelistvariant"}
                initialValue={formData1?.pricelistvariant?.toString() || ""}
                handleInputChange={handleInputChange}
              // redlabel="*"
              />
            </div>


            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-1">
              <Eselect
                h={"9"}
                title="Quantity"
                option={quantity}
                name="Qty"
                initialValue={formData1.Qty}
                handleInputChange={handleInputChange}
                redlabel="*"
              />
            </div>
            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-1">
              <Eselect
                h={"9"}
                title={"Status"}
                option={StatusOptionType}
                name={"Status"}
                initialValue={formData1.Status}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Eselect
                h={"9"}
                title={"Enquiry Current Stage"}
                option={StatusOption}
                name={"Enq_Stat"}
                initialValue={formData1.Enq_Stat || "0"}
                handleInputChange={handleInputChange}
                disabled
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-2">
              <Eselect
                h={"9"}
                title={"Customer Type"}
                option={CustomerType}
                name={"Customer_Type"}
                initialValue={formData1?.Customer_Type}
                handleInputChange={handleInputChange}
              />
            </div>
            {/* <div className="col-span-12 md:col-span-12 lg:col-span-4">
              <Eselect
                h={"9"}
                title={"Description"}
                disabled={true}
                option={Variant}
                name={"Modl_Var"}
                initialValue={formData1?.Modl_Var}
                handleInputChange={handleInputChange}
              />
            </div> */}

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Ainput
                height={"7"}
                title={"Exp.Delv. Date"}
                type={"date"}
                name={"Exp_Del_Date"}
                value={formData1.Exp_Del_Date}
                handleInputChange={handleInputChange}
                redlabel={
                  activeTab === 3 ||
                    activeTab === 4 ||
                    activeTab === 6 ||
                    activeTab === 7
                    ? "*"
                    : ""
                }
              />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
              <Eselect
                h={"9"}
                title={"Old Car Exchange"}
                option={oldCaryesNo}
                name={"Old_Car_Yes_No"}
                initialValue={formData1?.Old_Car_Yes_No}
                handleInputChange={handleInputChange}
              />
            </div>

            {formData1?.Old_Car_Yes_No === "1" && (
              <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-4">
                <Ainput
                  height={"7"}
                  title={"Old Car Remark"}
                  type={"text"}
                  name={"Old_Car_Remark"}
                  value={formData1?.Old_Car_Remark}
                  handleInputChange={handleInputChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hidden print:block" ref={componentRef}>
        <div className="grid grid-cols-12 items-center justify-between  text-xs font-normal w-full">
          {/* Logo */}
          <div className="col-span-2 flex items-center">
            <img
              src={companylogo}
              alt="Company Logo"
              className="h-28 w-[350px]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>

          {/* Company Info */}
          <div className="col-span-8 text-center px-2">
            <h1 className="text-base font-bold uppercase">
              {" "}
              {company?.Comp_Name}
            </h1>
            <p className="uppercase my-[2px]">{company?.Godw_Add2}</p>
            <p className="uppercase my-[2px]">{company?.Godw_Name}</p>
            <p className="uppercase my-[2px]">{company?.Godw_Add1}</p>
          </div>

          {/* Empty right space */}

          {/* <div className="col-span-2">&nbsp;</div> */}

          <div className="col-span-2 flex items-center">
            {/* <Image
              src={"/hyundai-logo-png.png"}
              alt="company logo"
              className="object-contain"
              width={160} // Increased the width
              height={120} // Increased the height
            /> */}
            <img
              src={Marutilogo}
              alt="Company Logo"
              className="h-20 w-[150px]"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
        </div>

        <div className="grid grid-cols-12 justify-between ml-4 mr-4">
          <div className="col-span-3  justify-center">
            <p className="flex justify-start uppercase -mt-1 ml-2 text-[14px]">
              Cin: - {company?.GST_No}
            </p>
            {/* <p className="flex justify-start uppercase -mt-1 ml-2">
              {" "}
              Date: - {getCurrentDate()}
            </p> */}
          </div>
          <div className="col-span-6 ">
            <p className="flex justify-center uppercase text-base -mt-1">
              {""}
            </p>
          </div>
          <div className="col-span-3  justify-start">
            <p className="flex justify-start uppercase -mt-1 ">
              Pan: - {company?.PAN_No}
            </p>
            <p className="flex justify-start uppercase text-sm  -mt-1 ">
              Gstin: - {company?.GST_No}
            </p>
          </div>
        </div>

        <hr className="ml-4 mr-4 mt-2" />

        <div className="p-1 max-w-2xl mx-auto">
          <div className="border p-1">
            <h1 className="text-xl font-bold text-center mb-1 uppercase">
              Lead Details
            </h1>

            <div className="">
              <table className="min-w-full bg-white border border-gray-300">
                <tbody>
                  <tr>
                    <td className="border px-1 font-semibold">Lead NUMBER</td>
                    <td className="border px-1">{formData1?.Enq_No}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">Lead DATE</td>
                    <td className="border px-1">
                      {formatDate(formData1?.INV_Date)}
                    </td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">CUSTOMER NAME</td>
                    <td className="border px-1">{formData1?.Ledg_Name}</td>
                  </tr>
                  <tr>
                    <td className="border  w-1/2 px-1 font-semibold ">
                      MOBILE NUMBER
                    </td>
                    <td className="border  w-1/2 px-1">{formData1?.Ph1}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">MODEL GROUP</td>
                    <td className="border px-1">{data?.Modl_Code_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">CREATED BY</td>
                    <td className="border px-1">{data?.DSE_Gen_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">STATUS</td>
                    <td className="border px-1">{data?.Enq_Stat_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">QUANTITY</td>
                    <td className="border px-1">{formData1?.Qty}</td>
                  </tr>
                  <tr>
                    <td className="border px-1">EXP. DELV. DATE</td>
                    <td className="border px-1">
                      {formatDate(formData1?.Exp_Del_Date)}
                    </td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">
                      CUSTOMER ADDRESS
                    </td>
                    <td className="border px-1">{formData1?.Ledg_Add1}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">PIN CODE</td>
                    <td className="border px-1">{formData1?.Pin_Code}</td>
                  </tr>
                  {/* <tr>
                                        <td className="border px-1 font-semibold">TEHSIL/AREA</td>
                                        <td className="border px-1">{data?.Teh_Code_label}</td>
                                    </tr> */}
                  <tr>
                    <td className="border px-1 font-semibold">DISTRICT</td>
                    <td className="border px-1">{data?.Dist_Code_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">STATE</td>
                    <td className="border px-1">{data?.Stat_Code_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">EMAIL</td>
                    <td className="border px-1">{formData1?.Email_Id}</td>
                  </tr>
                  <tr>
                    {/* <td className="border px-1 font-semibold">WHATSAPP NUMBER</td> */}
                    <td className="border px-1">{formData1?.Ph2}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">
                      SOURCE OF ENQUIRY
                    </td>
                    <td className="border px-1">{data?.Enq_Src_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">
                      CUSTOMER OCCUPATION
                    </td>
                    <td className="border px-1">{data?.Cust_Ocu_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">PAYMENT MODE</td>
                    <td className="border px-1">{data?.Pymt_Mode_label}</td>
                  </tr>
                  <tr>
                    <td className="border px-1 font-semibold">
                      PREFERRED FINANCIER
                    </td>
                    <td className="border px-1">{data?.Fin_Code_label}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 w-full mt-2">
        <div className="col-span-12 w-full h-auto flex flex-wrap justify-between bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded ">
          <button
            className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold  uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 1
              ? "bg-primary text-white"
              : "text-black dark:text-white"
              }`}
            data-tab-number="1"
            onClick={handleTabClick}
          >
            general
          </button>
          {user?.role1.includes("13.1.2") && (
            <button
              className={`px-2 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg  hover:shadow-darkshadow  ${activeTab === 2
                ? "bg-primary text-white"
                : "text-black dark:text-white"
                }`}
              data-tab-number="2"
              onClick={handleTabClick}
            >
              FollowUp
            </button>
          )}

          {user?.role1.includes("13.1.5") && (
            <button
              className={`px-4 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 5
                ? "bg-primary text-white"
                : " text-black dark:text-white"
                }`}
              data-tab-number="5"
              onClick={handleTabClick}
            >
              Cost & Offers
            </button>
          )}

          {user?.role1.includes("13.1.3") && (
            <button
              className={`px-4 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow ${activeTab === 3
                ? "bg-primary text-white"
                : "text-black dark:text-white"
                }`}
              data-tab-number="3"
              onClick={handleTabClick}
            >
              Booking
            </button>
          )}

          {user?.role1.includes("13.1.4") && (
            <button
              className={`px-4 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow ${activeTab === 4
                ? "bg-primary text-white"
                : "text-black dark:text-white"
                }`}
              data-tab-number="4"
              onClick={handleTabClick}
            >
              Allotment
            </button>
          )}

          <button
            className={`px-4 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 6
              ? "bg-primary text-white"
              : " text-black dark:text-white"
              }`}
            data-tab-number="6"
            onClick={handleTabClick}
          >
            Doc Upload
          </button>
          {user?.role1.includes("13.1.6") && (
            <button
              className={`px-4 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 7
                ? "bg-primary text-white"
                : " text-black dark:text-white"
                }`}
              data-tab-number="7"
              onClick={handleTabClick}
            >
              Lost Sale/Cancellation
            </button>
          )}

          {user?.role1.includes("13.1.7") && (
            <button
              className={`px-4 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 8
                ? "bg-primary text-white"
                : " text-black dark:text-white"
                }`}
              data-tab-number="8"
              onClick={handleTabClick}
            >
              Invoice
            </button>
          )}
          {user?.role1.includes("13.1.9") && (
            <button
              className={`px-4 py-1 text-sm mt-2 mb-2 font-serif font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow  ${activeTab === 9
                ? "bg-primary text-white"
                : " text-black dark:text-white"
                }`}
              data-tab-number="9"
              onClick={handleTabClick}
            >
              Financial Posting
            </button>
          )}
        </div>
      </div>

      <div>
        {activeTab === 1 && (
          <General
            panDataFromParent={panData}
            aadhaarDataFromParent={aadhaarData}
            onOpenDialog={() => setIsDigiOpen(true)} // function
            documentData={documentData} // prop
            setDocumentData={setDocumentData}
            isPanVerified={isPanVerified}
            setIsPanVerified={setIsPanVerified}
            otpVerified={otpVerified}
            setOtpVerified={setOtpVerified}
            onAadharVerified={(docType: string) => {
              setFormData((prev) => ({
                ...prev,
                ...(docType === "aadhaar" && { AADHAR_CARD_VER: true }),
                ...(docType === "pan" && { PAN_CARD_VER: true }),
              }));
            }}
          />
        )}
        {activeTab === 2 && (
          <FollowUp dse={CreatedOpstion} updateen={updateen} />
        )}
        {activeTab === 3 && (
          <Booking paymentMode={paymentMode} refresh={refresh} />
        )}
        {activeTab === 4 && (
          <Allotment
            varientValue={varientValue}
            setAlotReferese={setAlotReferese}
            refresh={refresh}
          />
        )}
        {activeTab === 5 && (
          <CostOffers
            updateen={updateen}
            AllTypes={AllTypes}
            // ExshowroomPrise={ExshowroomPrise}
            constoffersupdate={constoffersupdate}
          />
        )}
        {activeTab === 6 && <Docupload />}
        {activeTab === 7 && <LastSale updateen={updateen} />} {" "}
        {activeTab === 9 && <FinancialPostingTable updateen={updateen} />}
        {/* {activeTab === 8 && <InvoicePage />} */}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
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


      <DigiLockerVerification
        isOpen={isDigiOpen}
        mobileNumber={formData1.Ph1}
        adhar={formData1.Aadhar_No}
        pan={formData1.Pan_No}
        onVerificationComplete={({ type, data }) => {
          setDocumentData((prev: any) => ({
            ...prev,
            [type]: data,
          }));

          if (type === "pan" && data) {
            setFormData1((prev) => ({
              ...prev,
              IS_PAN: "1", // mark PAN verified
            }));
            setIsPanVerified(true); // update local state
          }
          if (type === "aadhaar" && data) {
            setFormData1((prev) => ({
              ...prev,
              IS_AADHAR: "1", // mark PAN verified
            }));
            setIsPanVerified(true); // update local state
            setOtpVerified(true); // update local state
          }

          setIsDigiOpen(false);
        }}
        onAadharVerified={(docType: string, photo?: string) => {
          setFormData((prev) => ({
            ...prev,
            ...(docType === "aadhaar" && { AADHAR_CARD_VER: true }),
            ...(docType === "pan" && { IS_PAN: "1" }),
          }));
        }}
        onClose={() => setIsDigiOpen(false)}
      />

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
