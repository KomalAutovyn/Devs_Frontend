

"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { useReactToPrint } from "react-to-print";
import ImageA from "@/components/atoms/Image";
import Eselect from "@/components/atoms/Eselect";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import Image from 'next/image';

// @ts-ignore
import html2pdf from "html2pdf.js";
import { jsPDF } from "jspdf";

export default function CostOffers({
  AllTypes,
  ExshowroomPrise,
  updateen,
  constoffersupdate,
}) {
  const user = useCurrentUser();
  const { formData1, setFormData1 } = useFormData1();
  const { formData, setFormData } = useFormData();
  const [subTypes, setSubTypes] = useState<{ [key: string]: any[] }>({});
  const [showSubInputs, setShowSubInputs] = useState<{
    [key: string]: boolean;
  }>({});
  const [activeTab, setActiveTab] = useState("Cost Summary");
  const [company, setcompany] = useState([]);
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [isMatchDoAndBookAmt, setIsMatchDoAndBookAmt] = useState(false);
  const [Discount_Master, setDiscount_Master] = useState([]);
  const [isManualEdit, setIsManualEdit] = useState<{ [key: string]: boolean }>(
    {}
  );
  const [totalReceiptAmount, setTotalReceiptAmount] = useState(0);
  const [totalFinanceAmount, setTotalFinanceAmount] = useState(0);
  const [MessageShow, setMessageShow] = useState("")
  interface ReceiptItem {
    SNo: string;
    Export_Type: string;
    Date: string;
    Mode_Of_Payment: string;
    Status: string;
    Book_Amt: string;
    Loc_Code: string;
    ServerId: string;
  }

  const formatTitle = (text: string) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };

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

  const totalAmount = useMemo(() => {
    let sum = parseFloat(formData1?.Veh_Amt || "0");
    let financeSum = 0;

    if (formData1 && AllTypes) {
      AllTypes.forEach((type) => {
        const miscType = type.Misc_Dtl1;
        const rawAmount = formData1[type.value]?.Price1;
        const amount = parseFloat(rawAmount);

        if (!isNaN(amount)) {
          if (miscType === "1") {
            sum += amount;
          } else if (miscType === "2") {
            sum -= amount;
          } else if (miscType === "0") {
            financeSum += amount;
          }
        }
      });
    }

    // Set the finance total
    setTotalFinanceAmount(financeSum);

    return sum.toFixed(2);
  }, [formData1, AllTypes]);

  const YESNOTYPE = [
    { value: "1", label: "Yes" },
    { value: "0", label: "No" },
  ];

  useEffect(() => {
    if (AllTypes && AllTypes.length > 0) {
      const initialData = {};
      const initialVisibility = {};

      AllTypes.forEach((type) => {
        initialData[type.value] = {
          Is_Add_On1: type.value,
          YESNOTYPE: "0", // Default to "No"
          Sub_Add_On1: "",
          Price1: "",
        };
        initialVisibility[type.value] = false;

        // Fetch sub-types immediately for each type
        fetchSubTypes(type.value);
      });

      setFormData1((prev) => ({ ...prev, ...initialData }));
      setShowSubInputs(initialVisibility);
    }
  }, [AllTypes]);

  useEffect(() => {
    if (
      ExshowroomPrise &&
      ExshowroomPrise !== null &&
      ExshowroomPrise !== undefined
    ) {
      setFormData1((prev) => ({
        ...prev,
        Veh_Amt: ExshowroomPrise,
      }));
    }
  }, [ExshowroomPrise]);



  const [showMessage, setShowMessage] = useState(false); // Add this state

  const handleInputChange = (name: string, value: any, typeValue: string) => {
    const updatedData = {
      ...formData1[typeValue],
      [name]: value,
    };

    if (name === "Sub_Add_On1") {
      updatedData.Price1 = "";
      setIsManualEdit((prev) => ({
        ...prev,
        [typeValue]: false,
      }));
    }

    setFormData1((prev) => ({
      ...prev,
      [typeValue]: updatedData,
    }));

    if (name === "Price1") {
      setIsManualEdit((prev) => ({
        ...prev,
        [typeValue]: true,
      }));
    }

    if (name === "YESNOTYPE") {
      const show = value === "1";
      setShowSubInputs((prev) => ({
        ...prev,
        [typeValue]: show,
      }));

      // Show/hide message based on selection
      if (show) {
        setShowMessage(true); // Show message
        // setTimeout(() => setShowMessage(false), 5000);
        fetchPrice(typeValue, updatedData);
      } else {
        setFormData1((prev) => ({
          ...prev,
          [typeValue]: {
            ...prev[typeValue],
            Sub_Add_On1: "",
            Price1: "",
          },
        }));
        setShowMessage(false); // Hide immediately if "No" is selected
      }
    } else if (name === "Sub_Add_On1" && value) {
      fetchPrice(typeValue, updatedData);
    }
  };

  const fetchPrice = async (typeValue: string, typeData: any) => {
    try {
      console.log("Fetching price for:", {
        ConstOffersValue: typeData.Sub_Add_On1 || null,
        Modl_Var: formData1.Modl_Var,
        Add_On: typeData.Is_Add_On1,
        Sub_Add_On: typeData.Sub_Add_On1 || null,
        modl_grp: formData1?.PriceModelGroup,
        modl_var: formData1?.pricelistvariant,
      });

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/costOffersPrice`,
        {
          ConstOffersValue: typeData.Sub_Add_On1 || null,
          Modl_Var: formData1.Modl_Var,
          Add_On: typeData.Is_Add_On1,
          Sub_Add_On: typeData.Sub_Add_On1 || null,
          modl_grp: formData1?.PriceModelGroup,
          modl_var: formData1?.pricelistvariant,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      setFormData1((prev) => ({
        ...prev,
        [typeValue]: {
          ...prev[typeValue],
          Price1: result.data?.data?.Price || "",
        },
      }));
    } catch (error) {
      console.error("Error fetching price:", error);
      setFormData1((prev) => ({
        ...prev,
        [typeValue]: {
          ...prev[typeValue],
          Price1: "",
        },
      }));
    }
  };

  const fetchSubTypes = async (typeValue: string) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/costOffers`,
        {
          costOffersValue: typeValue,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Fetched sub-types for", typeValue, ":", result.data?.data);

      setSubTypes((prev) => ({
        ...prev,
        [typeValue]: result.data?.data || [],
      }));
    } catch (error) {
      console.error("Error fetching sub types:", error);
      setSubTypes((prev) => ({
        ...prev,
        [typeValue]: [],
      }));
    }
  };

  const getTypeLabel = (typeValue: string) => {
    const type = AllTypes.find((t) => t.value === typeValue);
    return type?.label || "";
  };

  useEffect(() => {
    if (formData1?.Enq_id) {
      GetDataCostAndOffers();
    }
  }, [formData1?.Enq_id]);

  const GetDataCostAndOffers = async () => {
    console.log("Fetching Cost Offers data for Enq_id:", formData1?.Enq_id);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/GetCostAndOfferPrice`,
        {
          branch: user?.branch,
          Loc_Code: user?.branch,
          TRAN_ID: formData1?.Enq_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Cost Offers Data:", response?.data?.result[0]);
      setMessageShow(response?.data?.Message1)
      // Transform the API data to match your form structure
      const apiData = response?.data?.result[0];
      const transformedData = {};

      // Process all possible add-ons (1-15)
      for (let i = 1; i <= 15; i++) {
        const addOnKey = `Is_Add_On${i}`;
        const subAddOnKey = `Sub_Add_On${i}`;
        const priceKey = `Price${i}`;

        if (apiData[addOnKey]) {
          transformedData[apiData[addOnKey]] = {
            Is_Add_On1: apiData[addOnKey],
            YESNOTYPE: "1", // Since it exists in API, set to "Yes"
            Sub_Add_On1: apiData[subAddOnKey] || "",
            Price1: apiData[priceKey] ? apiData[priceKey].toString() : "",
          };

          // Show sub inputs for this type
          setShowSubInputs((prev) => ({
            ...prev,
            [apiData[addOnKey]]: true,
          }));

          // Fetch sub-types if needed
          if (apiData[addOnKey] && !subTypes[apiData[addOnKey]]) {
            fetchSubTypes(apiData[addOnKey]);
          }
        }
      }

      // Merge with existing form data
      setFormData1((prev) => ({
        ...prev,
        ...transformedData,
        // Keep other existing values
        Veh_Amt: prev.Veh_Amt,
        Modl_Var: prev.Modl_Var,
        Enq_id: prev.Enq_id,
      }));
    } catch (error) {
      console.error("Error fetching Cost Offers data:", error);
    }
  };

  const [isSaved, setIsSaved] = useState(false);

  const HandelSaveYaUpdate = async (showSuccessDialog = true) => {
    setIsLoading(true);

    try {
      const element = componentRef.current;

      // 1. Generate PDF;
      if (!element) {
        throw new Error("PDF content element not found");
      }

      // Make element visible for PDF generation
      element.classList.remove("hidden");
      element.style.visibility = "visible";
      element.style.position = "relative";

      const html2pdf = (await import("html2pdf.js")).default;
      const opt = {
        margin: 10,
        filename: `Quotation_${formData1?.Enq_id}.pdf`,
        image: { type: "jpeg", quality: 1 },
        html2canvas: {
          scale: 2,
          logging: true,
          useCORS: true,
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };

      const pdfBlob = await html2pdf().set(opt).from(element).outputPdf("blob");

      // Restore element visibility
      element.classList.add("hidden");
      element.style.visibility = "hidden";
      element.style.position = "absolute";

      if (!pdfBlob || pdfBlob.size === 0) {
        throw new Error("Generated PDF is empty");
      }

      // 2. Upload PDF
      const pdfFormData = new FormData();
      pdfFormData.append(
        "pdfFile",
        pdfBlob,
        `Quotation_${formData1?.Enq_id}.pdf`
      );

      const pdfUploadResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/uploadeddocument`,
        pdfFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const uploadedPdfPath =
        pdfUploadResponse?.data?.path || pdfUploadResponse?.data;
      if (!uploadedPdfPath) {
        throw new Error("PDF upload failed - no path returned");
      }
      const payload = {
        ...formData1,
        Exprot_Type: "1",
        branch: user?.branch || "",
        Loc_Code: user?.branch || "",
        TRAN_ID: formData1?.Enq_id || "",
        pdf: uploadedPdfPath,
        Total_Amt: totalAmount,
        modl_grp: formData1?.PriceModelGroup,
        modl_var: formData1?.pricelistvariant,
      };
      console.log(payload, "payload");
      console.log(uploadedPdfPath, "pdf");

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/AddCostAndOfferPrice`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (!response.data.success) {
        throw new Error(response.data.message || "Save operation failed");
      }

      const result = await Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Cost Offers Saved Successfully with PDF! Click 'Yes' to view the Printout Page",
        showCancelButton: true,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
      });

      if (result.isConfirmed) {
        handlePrint();
        handlePrint1();
      }
      setIsSaved(true);
      setShowMessage(false);
      return true;
    } catch (error) {
      console.error("Error in HandelSaveYaUpdate:", error);
      showSideAlert(
        error.response?.data?.message ||
        error.message ||
        "An error occurred while saving Cost Offers",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (constoffersupdate) {
      AddCostAndOfferPrice();
    }
  }, [constoffersupdate]);

  const AddCostAndOfferPrice = async () => {
    const payload = {
      ...formData1,
      Exprot_Type: "1",
      branch: user?.branch || "",
      Loc_Code: user?.branch || "",
      TRAN_ID: Number(formData1?.Enq_id) || 0,
      Total_Amt: totalAmount || 0,
    };

    console.log(payload, "Final Payload");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/AddCostAndOfferPrice`,
        {
          ...payload,
          multi_loc: user?.branch,
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code || "",
            name: user?.name || "",
          },
        }
      );

      console.log(response?.data, "Response");
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const componentRef1 = useRef();
  const handlePrint1 = useReactToPrint({
    content: () => componentRef1.current,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const SendWhatsApp = async () => {
    if (!isSaved) {
      const saveSuccess = await HandelSaveYaUpdate(false); // Don't show success dialog
      if (!saveSuccess) return; // Stop if save failed
    }
    if (!formData1?.Ph1) {
      showSideAlert("Please enter Mobile Number", "warning");
      return false;
    }

    const isValidMobile = validateMobile(formData1.Ph1);
    if (!isValidMobile) {
      showSideAlert("Invalid Mobile Number", "info");
      console.log("Invalid mobile number");
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/sendwhatsappEnquiry`,
        {
          formData1,
          branch: user?.branch,
          TRAN_ID: formData1?.Enq_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("sendwhatsappEnquiry", response);

      if (response.data.Message === "Success") {
        showSideAlert("WhatsApp message sent successfully!", "success");
      } else {
        showSideAlert("Failed to send WhatsApp message.", "warning");
      }
    } catch (error) {
      console.error("Error sending WhatsApp:", error);
      showSideAlert("An error occurred while sending WhatsApp.", "warning");
    } finally {
      setIsLoading(false);
    }
  };

  const SendEmail = async () => {
    if (!isSaved) {
      const saveSuccess = await HandelSaveYaUpdate(false); // Don't show success dialog
      if (!saveSuccess) return; // Stop if save failed
    }

    if (!formData1?.Email_Id) {
      showSideAlert("Please enter Email Address", "warning");
      return false;
    }
    if (
      formData1?.Email_Id &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData1?.Email_Id)
    ) {
      showSideAlert("Please enter a valid Email Address", "warning");
      return false;
    }
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/sendEmailEnquiry`,
        {
          formData1,
          branch: user?.branch,
          TRAN_ID: formData1?.Enq_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("sendEmailEnquiry:", response);

      if (response.data.message === "Email sent successfully") {
        showSideAlert("Email sent successfully!", "success");
      } else {
        showSideAlert("Failed to send Email.", "warning");
      }
    } catch (error) {
      console.error("Error sending Email:", error);
      showSideAlert("An error occurred while sending Email.", "warning");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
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

      console.log("Fetched PreData:", response.data);
      setcompany(response.data.BranchData);
      setcompanylogo(response.data.BranchDatalogo);
      setDiscount_Master(response.data.Discount_Master1);
        setMarutilogo(response.data.MarutilogoImg);
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
      // Optionally, show an error message to the user
    }
  };

  const totalAvailableDiscount = useMemo(() => {
    return Discount_Master.reduce((total, discountObj) => {
      const typeName = Object.keys(discountObj)[0];
      const percentage = discountObj[typeName];

      const type = AllTypes.find(
        (t) => getTypeLabel(t.value).toUpperCase() === typeName
      );

      if (!type) return total;

      const typeData = formData1[type.value];
      if (!typeData || typeData.YESNOTYPE !== "1" || !typeData.Price1)
        return total;

      return total + (parseFloat(typeData.Price1) * percentage) / 100;
    }, 0);
  }, [Discount_Master, AllTypes, formData1]);

  const handleDiscountInputChange = (e) => {
    const inputValue = e.target.value;

    // Allow empty string or valid numbers
    if (inputValue === "" || /^\d*\.?\d*$/.test(inputValue)) {
      const numericValue = parseFloat(inputValue) || 0;

      // Don't allow values greater than totalAvailableDiscount
      // if (numericValue > totalAvailableDiscount) {
      //   showSideAlert(
      //     `Discount cannot exceed ${totalAvailableDiscount.toFixed(2)}`,
      //     "warning"
      //   );
      //   return;
      // }

      // Update the form data
      setFormData1((prev) => ({
        ...prev,
        Disc_Amt: inputValue === "" ? "" : numericValue,
      }));
    }
  };

  const [tableData, setTableData] = useState<ReceiptItem[]>(() => {
    if (
      Array.isArray(formData1.BookingReceipts) &&
      formData1.BookingReceipts.length > 0
    ) {
      return formData1.BookingReceipts.map((item, index) => ({
        SNo: item.SNo || (index + 1).toString(),
        Export_Type: item.Export_Type || "1",
        Date: item.Date || "",
        Mode_Of_Payment: item.Mode_Of_Payment || "",
        Status: item.Status || "",
        Book_Amt: item.Book_Amt || "",
        Loc_Code: item.Loc_Code || user?.branch || "1",
        ServerId: item.ServerId || "1",
      }));
    }
    return [createNewRow(1)];
  });

  function createNewRow(index: number): ReceiptItem {
    return {
      SNo: index.toString(),
      Export_Type: "1",
      Date: "",
      Mode_Of_Payment: "",
      Status: "",
      Book_Amt: "",
      Loc_Code: user?.branch || "1",
      ServerId: "1",
    };
  }

  const ViewBookingReceiptDataApi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/ViewBookingReceipt`,
        {
          Ledg_Code: formData1?.Ledg_Code || "",
          Loc_Code: user?.loc_Code || user?.branch || "",
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      console.log(result.data, "result.data");
      const apiData = result.data.result || [];

      // Map API data to match table format
      const transformedData = apiData.map((item, index) => ({
        SNo: (index + 1).toString(),
        Export_Type: "1", // default or from API if available
        Date: item.Acnt_Date?.split("T")[0] || "", // Format ISO string
        Mode_Of_Payment: item.mode_of_payment || "",
        Status: item.Status || "",
        Chq_No: item.Chq_No?.toString() || "",
        Book_Amt: item.Post_Amt?.toString() || "",
        Loc_Code: user?.branch || "1",
        ServerId: "1",
      }));

      setTableData(transformedData);
    } catch (error) {
      console.error("Error", error);
    }
  };

  useEffect(() => {
    ViewBookingReceiptDataApi();
  }, []);

  useEffect(() => {
    console.log(tableData, "tableData");

    const sum = tableData.reduce((acc, row) => {
      if (row.Status === "Success") {
        const Book_Amt = parseFloat(row.Book_Amt) || 0;
        return acc + Book_Amt;
      }
      return acc;
    }, 0);

    setTotalReceiptAmount(sum);
  }, [tableData]);

  useEffect(() => {
    const sum = tableData.reduce((acc, row) => {
      if (row.Status === "Success") {
        const Book_Amt = parseFloat(row.Book_Amt) || 0;
        return acc + Book_Amt;
      }
      return acc;
    }, 0);
  }, []);

  const totalpayableamount = useMemo(() => {
    const vehiclePrice = parseFloat(totalAmount || "0");
    const discount = parseFloat(formData1?.Disc_Amt || "0");
    const receiptAmt = parseFloat(totalReceiptAmount || "0");
    // const financeAmt = parseFloat(totalFinanceAmount || "0");
    const doAmount = parseFloat(formData1?.DO_AMOUNT1 || "0");
    console.log(doAmount, "doAmount");
    // Check if any row has Book_Amt equal to Do_Amount
    const matchFound = tableData.some((row) => {
      const bookAmt = parseFloat(row.Book_Amt || "0");
      return !isNaN(bookAmt) && !isNaN(doAmount) && bookAmt === doAmount;
    });

    console.log(matchFound, "matchFound");
    setIsMatchDoAndBookAmt(matchFound);

    let final;
    if (doAmount != null || doAmount != 0) {
      final =
        vehiclePrice - discount - receiptAmt -  doAmount ;
    } else {
      final = vehiclePrice - discount - receiptAmt;
    }

    return final > 0 ? final.toFixed(2) : "0.00";
  }, [
    totalAmount,
    formData1?.Disc_Amt,
    totalReceiptAmount,
    totalFinanceAmount,
    formData1?.DO_REC_AMT,
    tableData,
  ]);

  const afterDiscountAmount = useMemo(() => {
    const total = parseFloat(totalAmount || 0);
    const discount = parseFloat(formData1?.Disc_Amt || 0);
    const result = total - discount;
    return result > 0 ? result.toFixed(2) : "0.00";
  }, [totalAmount, formData1?.Disc_Amt]);

  const Update = async () => {
    setIsLoading(true);

    try {
      const payload = {
        ...formData1,
        Exprot_Type: "1",
        branch: user?.branch || "",
        Loc_Code: user?.branch || "",
        TRAN_ID: formData1?.Enq_id || "",
        // pdf: uploadedPdfPath,
        Total_Amt: totalAmount,
        modl_grp: formData1?.PriceModelGroup,
        modl_var: formData1?.pricelistvariant,
      };
      console.log(payload, "payload");
      // console.log(uploadedPdfPath, "pdf");

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/AddCostAndOfferPrice`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Cost & Offers update successfully.",
      });
      setShowMessage(false);
    } catch (error) {
      console.error("Error in HandelSaveYaUpdate:", error);
      showSideAlert(
        error.response?.data?.message ||
        error.message ||
        "An error occurred while saving Cost Offers",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    PermsMst()
  }, [])

  const [TermsData, setTermsData] = useState([])
  const [BankDetails, setBankDetails] = useState([])
  const PermsMst = async () => {
    setIsLoading(true);

    try {

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getQutTermsData`,
        {
          Loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name
          },
        }
      );

      console.log(result, "getQutTermsData")

      setTermsData(result?.data?.TermsData)
      setBankDetails(result?.data?.BankDetails)

    } catch (error) {
      console.error("Error", error);
    }
    finally {
      setIsLoading(false);
    }
  };




  // const handleInput = async (name: string, value: string) => {
  //   console.log(name, value);

  //   // Check if we're changing PriceModelGroup and if any Sub_Add_On1 has data
  //   if ((name === "PriceModelGroup" || name === "pricelistvariant") &&
  //     AllTypes.some(type => {
  //       const typeData = formData1[type.value];
  //       return typeData?.Sub_Add_On1 && typeData.Sub_Add_On1 !== "";
  //     })) {
  //     const result = await Swal.fire({
  //       icon: "warning",
  //       title: "Warning!",
  //       text: "Changing model will reset Exsting Data in Const & Offers. Do you want to continue?",
  //       showCancelButton: true,
  //       confirmButtonText: "Yes",
  //       cancelButtonText: "No",
  //       customClass: {
  //         container: 'swal-container',
  //         popup: 'swal-popup',
  //         title: 'swal-title',
  //         htmlContainer: 'swal-text',
  //         confirmButton: 'swal-confirm',
  //         cancelButton: 'swal-cancel'
  //       }
  //     });

  //     if (!result.isConfirmed) {
  //       return; // User clicked No, don't proceed
  //     }

  //     // Reset all inputs if user confirms
  //     const resetData = {};
  //     AllTypes.forEach(type => {
  //       resetData[type.value] = {
  //         Is_Add_On1: type.value,
  //         YESNOTYPE: "0",
  //         Sub_Add_On1: "",
  //         Price1: ""
  //       };
  //     });

  //     setFormData1(prev => ({
  //       ...prev,
  //       ...resetData,
  //       PriceModelGroup: value,
  //       pricelistvariant: "",
  //       Veh_Amt: "0.00"
  //     }));

  //     setShowSubInputs(prev => {
  //       const newState = {};
  //       AllTypes.forEach(type => {
  //         newState[type.value] = false;
  //       });
  //       return newState;
  //     });

  //     setIsManualEdit({});
  //   } else {
  //     // Normal update for other fields
  //     setFormData1(prev => ({
  //       ...prev,
  //       [name]: value
  //     }));
  //   }

  //   // Call specific APIs based on which field changed
  //   if (name === "PriceModelGroup") {
  //     Modelvariant(value);
  //   } else if (name === "pricelistvariant") {
  //     getExShowroomPriceInCostAndOffer(value);
  //   }
  // };



  const prevValueRef = useRef<{ [key: string]: string }>({});

  const handleInput = async (name: string, value: string) => {
    console.log(name, value);

    // Save previous value
    prevValueRef.current[name] = formData1[name];

    if (
      (name === "PriceModelGroup" || name === "pricelistvariant") &&
      AllTypes.some(type => {
        const typeData = formData1[type.value];
        return typeData?.Sub_Add_On1 && typeData.Sub_Add_On1 !== "";
      })
    ) {
      const result = await Swal.fire({
        icon: "warning",
        title: "Warning!",
        text: "Changing model will reset Exsting Data in Const & Offers. Do you want to continue?",
        showCancelButton: true,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        customClass: {
          container: "swal-container",
          popup: "swal-popup",
          title: "swal-title",
          htmlContainer: "swal-text",
          confirmButton: "swal-confirm",
          cancelButton: "swal-cancel",
        },
      });

      if (!result.isConfirmed) {
        // Restore previous value
        setFormData1(prev => ({
          ...prev,
          [name]: prevValueRef.current[name] || ""
        }));
        return;
      }

      // Reset all inputs
      const resetData = {};
      AllTypes.forEach(type => {
        resetData[type.value] = {
          Is_Add_On1: type.value,
          YESNOTYPE: "0",
          Sub_Add_On1: "",
          Price1: ""
        };
      });

      setFormData1(prev => ({
        ...prev,
        ...resetData,
        PriceModelGroup: name === "PriceModelGroup" ? value : prev.PriceModelGroup,
        pricelistvariant: name === "pricelistvariant" ? value : "",
        Veh_Amt: "0.00"
      }));

      setShowSubInputs(() => {
        const newState = {};
        AllTypes.forEach(type => {
          newState[type.value] = false;
        });
        return newState;
      });

      setIsManualEdit({});
    } else {
      // Normal update
      setFormData1(prev => ({
        ...prev,
        [name]: value,
      }));
    }

    if (name === "PriceModelGroup") {
      Modelvariant(value);
    } else if (name === "pricelistvariant") {
      getExShowroomPriceInCostAndOffer(value);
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

      // console.log(result, "dropdownhhhhh");
      const formattedData = result?.data?.data?.costAndOfferModlGrp?.map(
        (item) => ({
          label: item.modl_grp,
          value: item.modl_grp,
        })
      ) || [];

      setPriceModelGroup(formattedData);

      setFormData1((prev) => ({
        ...prev,
        // pricelistvariant: "",
        // Veh_Amt: "",
      }));
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (formData1?.PriceModelGroup) {
      console.log(formData1?.PriceModelGroup, "formData1?.PriceModelGroup");
      Modelvariant();
    }
  }, [formData1?.PriceModelGroup]);

  const Modelvariant = async () => {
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









  return (
    <div>
      {formData1?.Enq_id && <div className="w-full mt-1 p-0 shadow rounded-md dark:bg-primary dark:bg-opacity-10">
        <div className="grid grid-cols-12">
          <div className="col-span-12 text-xs lg:text-sm flex dark:bg-primary dark:bg-opacity-10  p-2 gap-x-1 ">
            {["Cost Summary", "Summary"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm  mx-1  font-medium rounded shadow uppercase bg-white dark:bg-input ${activeTab === tab
                  ? "text-primary   border-b-2 border-body-color"
                  : "text-gray-500  hover:text-exit"
                  }`}
              >
                {tab}
              </button>
            ))}

            <div className="">
              {formData.flag && (
                <Button
                  className="ml-1"
                  variant={"update"}
                  onClick={Update}
                  disabled={
                    formData1?.Enq_Stat == "2" ||
                    formData1?.Enq_Stat == "5" ||
                    formData1?.Enq_Stat == "1" ||
                    formData1?.Enq_Stat == "7"
                  }
                >
                  update
                </Button>
              )}
            </div>
            <div className=''>
              <p className='flex items-center text-[16px]  font-serif mt-3 ml-3'>{MessageShow}</p>
            </div>
          </div>

          {activeTab === "Cost Summary" && (
            <div className="col-span-12 h-80 overflow-y-scroll">
              <div className="grid grid-cols-12">

                {/* <div className="col-span-12 md:col-span-4 flex flex-row gap-x-3 ml-2 p-1">
                  <SelectSearch
                    title="Price Model Group"
                    options={PriceModelGroup}
                    name="PriceModelGroup"
                    selectedValue={formData1?.PriceModelGroup || ""}
                    handleInputChange={handleInput}
                  />
                </div> */}


                {/* <div className="col-span-12 md:col-span-4 flex flex-row gap-x-3 ml-2 p-1">
                  <div className="flex flex-col gap-1 w-full">
                    <label className="flex font-bold text-xs mt-1">Price Model Group</label>
                    <select
                      className="flex h-9 items-center justify-between whitespace-nowrap rounded-md bg-white dark:bg-input px-3 py-1 text-sm shadow-sm ring-offset-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus:ring-slate-300"
                      name="PriceModelGroup"
                      value={formData1?.PriceModelGroup || ""}
                      onChange={(e) => handleInput(e.target.name, e.target.value)}
                      disabled={
                        formData1.Enq_Stat == "2" ||
                        formData1.Enq_Stat == "5" ||
                        formData1.Enq_Stat == "1" ||
                        formData1?.Enq_Stat == "7"
                      }
                    >
                      <option value="" className="">-- Select --</option>
                      {PriceModelGroup?.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div> */}



                {/* <div className="col-span-12 md:col-span-4 flex flex-row gap-x-3 ml-2 p-1">
                  <SelectSearch
                    title="Price List Variant"
                    options={pricelistvariants}
                    name={"pricelistvariant"}
                    selectedValue={formData1?.pricelistvariant?.toString() || ""}
                    handleInputChange={handleInput}

                    disabled={
                      formData1.Enq_Stat == "2" ||
                      formData1.Enq_Stat == "5" ||
                      formData1.Enq_Stat == "1" ||
                      formData1?.Enq_Stat == "7"
                    }
                  />
                </div> */}


                <div className="col-span-12 md:col-span-4 flex flex-row gap-x-3 ml-2 p-1">
                  <Ainput
                    value={Number(formData1?.Veh_Amt || 0).toFixed(2)}
                    name="Veh_Amt"
                    handleInputChange={handleInput}
                    title="Vehicle Sale Price"
                    type="number"
                    redlabel="(Ex Showroom)"
                    disabled
                  />
                </div>

              </div>

              {/* Group AllTypes into rows of 3 */}
              {Array.from(
                { length: Math.ceil(AllTypes.length / 3) },
                (_, rowIndex) => (
                  <div key={rowIndex} className="grid grid-cols-12">
                    {AllTypes.slice(rowIndex * 3, rowIndex * 3 + 3).map(
                      (type: any) => (
                        <div
                          key={type.value}
                          className="col-span-12 md:col-span-12 lg:col-span-4"
                        >
                          <input
                            type="hidden"
                            name={`${type.value}_Is_Add_On1`}
                            value={type.value}
                          />

                          <div className="flex flex-row gap-x-3 ml-2 p-1">
                            <SelectSearch
                              title={`${formatTitle(
                                getTypeLabel(type.value)
                              )} Yes/No`}
                              options={YESNOTYPE}
                              name={"YESNOTYPE"}
                              selectedValue={formData1[type.value]?.YESNOTYPE}
                              handleInputChange={(name, value) =>
                                handleInputChange(name, value, type.value)
                              }
                              h={9}
                              disabled={
                                formData1.Enq_Stat == "2" ||
                                formData1.Enq_Stat == "5" ||
                                formData1.Enq_Stat == "1" ||
                                formData1?.Enq_Stat == "7"
                              }
                            />

                            {showSubInputs[type.value] && (
                              <>
                                {/* Only show subtype selector if subtypes exist for this type */}
                                {subTypes[type.value]?.length > 0 ? (
                                  <>
                                    <SelectSearch
                                      title={`${formatTitle(
                                        getTypeLabel(type.value)
                                      )} Type`}
                                      name={"Sub_Add_On1"}
                                      options={subTypes[type.value] || []}
                                      selectedValue={formData1[
                                        type.value
                                      ]?.Sub_Add_On1?.toString()}
                                      handleInputChange={(name, value) =>
                                        handleInputChange(
                                          name,
                                          value,
                                          type.value
                                        )
                                      }
                                      h={9}
                                      disabled={
                                        formData1.Enq_Stat == "2" ||
                                        formData1.Enq_Stat == "5" ||
                                        formData1.Enq_Stat == "1" ||
                                        formData1?.Enq_Stat == "7"
                                      }
                                    />
                                    {/* Show amount input only after sub-type is selected */}
                                    {formData1[type.value]?.Sub_Add_On1 && (
                                      <Ainput
                                        title={`${formatTitle(
                                          getTypeLabel(type.value)
                                        )} Amount`}
                                        name={"Price1"}
                                        value={formData1[type.value]?.Price1}
                                        type="number"
                                        handleInputChange={(name, value) =>
                                          handleInputChange(
                                            name,
                                            value,
                                            type.value
                                          )
                                        }
                                        className="h-9 text-right"
                                        disabled={
                                          (formData1[type.value]?.Price1 &&
                                            formData1[type.value]?.Price1 !==
                                            "0.00" &&
                                            !isManualEdit[type.value]) ||
                                          formData1.Enq_Stat == "2" ||
                                          formData1.Enq_Stat == "5" ||
                                          formData1.Enq_Stat == "1" ||
                                          formData1?.Enq_Stat == "7"
                                        }
                                        onBlur={(e) => {
                                          const currentValue = e.target.value;
                                          if (
                                            currentValue &&
                                            !currentValue.includes(".")
                                          ) {
                                            handleInputChange(
                                              "Price1",
                                              `${currentValue}.00`,
                                              type.value
                                            );
                                          }
                                        }}
                                      />
                                    )}
                                  </>
                                ) : (
                                  // Show amount input directly if no subtypes exist
                                  <Ainput
                                    title={`${formatTitle(
                                      getTypeLabel(type.value)
                                    )} Amount`}
                                    name={"Price1"}
                                    value={formData1[type.value]?.Price1}
                                    type="number"
                                    handleInputChange={(name, value) =>
                                      handleInputChange(name, value, type.value)
                                    }
                                    className="h-9 text-right"
                                    disabled={
                                      (formData1[type.value]?.Price1 &&
                                        formData1[type.value]?.Price1 !==
                                        "0.00" &&
                                        !isManualEdit[type.value]) ||
                                      formData1.Enq_Stat == "2" ||
                                      formData1.Enq_Stat == "5" ||
                                      formData1.Enq_Stat == "1" ||
                                      formData1?.Enq_Stat == "7"
                                    }
                                    onBlur={(e) => {
                                      const currentValue = e.target.value;
                                      if (
                                        currentValue &&
                                        !currentValue.includes(".")
                                      ) {
                                        handleInputChange(
                                          "Price1",
                                          `${currentValue}.00`,
                                          type.value
                                        );
                                      }
                                    }}
                                  />
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )
              )}

              {/* Total */}
              <div className="grid grid-cols-12">
                <div className="col-span-12 relative flex items-center justify-center mt-4 gap-2">
                  {/* Always centered Total Amount */}
                  <div className="text-center">
                    <p className="font-semibold uppercase font-serif text-exit inline">
                      Total Amount:
                    </p>
                    <p className="font-bold ml-2 inline">{totalAmount}</p>
                  </div>

                  {/* Message (absolute positioned to right) */}
                  {showMessage && (
                    <div className="absolute right-0">
                      <p className="font-semibold uppercase font-serif text-exit">
                        Kindly Update This Form
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {activeTab === "Summary" && (
          <div className="grid grid-cols-12 w-full">
            <div className="col-span-12 w-full p-1">
              <div className="p-1 max-w-4xl mx-auto shadow rounded">
                <div className="border p-1">
                  <h1 className="text-lg text-center font-semibold mb-1 uppercase">
                    Cost Offers Summary
                  </h1>
                  <table className="min-w-full bg-white dark:bg-primary dark:bg-opacity-10 border border-gray-300">
                    <tbody className="whitespace-nowrap text-ellipsis">
                      <tr>
                        <td className="border px-1 font-semibold">
                          Ex-Showroom Price
                        </td>
                        <td className="border px-1 text-right font-bold">
                          {" "}
                          {Number(formData1?.Veh_Amt || 0).toFixed(2)}
                        </td>
                      </tr>
                      {AllTypes?.map((type: any) => {
                        const typeData = formData1[type.value];

                        // ✅ Skip if: YESNOTYPE !== "1", missing Price1, or Misc_Dtl1 === "0"
                        if (
                          typeData?.YESNOTYPE === "1" &&
                          typeData?.Price1 &&
                          type.Misc_Dtl1 !== "0"
                        ) {
                          return (
                            <tr key={type.value}>
                              <td className="border px-1">
                                {formatTitle(getTypeLabel(type.value))}
                                {/* {typeData.Sub_Add_On1 && ` (${typeData.Sub_Add_On1})`} */}
                              </td>
                              <td className="border px-1 text-right">
                                {parseFloat(typeData.Price1).toFixed(2)}
                              </td>
                            </tr>
                          );
                        }

                        return null;
                      })}

                      <tr>
                        <td className="border px-1 font-semibold">
                          Vehicle On Road Price
                        </td>
                        <td className="border px-1 text-right font-bold">
                          {totalAmount}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <h1 className="text-lg text-center font-semibold mb-1 uppercase">
                    Discounts
                  </h1>
                  <table className="min-w-full bg-white dark:bg-primary dark:bg-opacity-10 border border-gray-300">
                    <tbody className="whitespace-nowrap text-ellipsis">
                      {/* adding by manish */}
                      {Discount_Master?.map((discountObj) => {
                        const typeName = Object.keys(discountObj)[0]; // "INSURANCE", "RTO", etc.
                        const percentage = discountObj[typeName];

                        // Find matching type from AllTypes
                        const type = AllTypes.find(
                          (t) =>
                            getTypeLabel(t.value).toUpperCase() === typeName
                        );

                        // ✅ Skip if not found or if Misc_Dtl1 === "0"
                        if (!type || type.Misc_Dtl1 === "0") return null;

                        const typeData = formData1[type.value];
                        if (
                          !typeData ||
                          typeData.YESNOTYPE !== "1" ||
                          !typeData.Price1
                        )
                          return null;

                        const discountAmount =
                          (parseFloat(typeData.Price1) * percentage) / 100;

                        return (
                          <tr key={typeName}>
                            <td className="border px-1">
                              {formatTitle(getTypeLabel(type.value))} Discount
                              {/* ({percentage}%) */}
                            </td>
                            <td className="border px-1 text-right">
                              {discountAmount.toFixed(2)}
                            </td>
                          </tr>
                        );
                      })}
                      <tr>
                        <td className="border px-1 font-semibold">
                          Total Available Discount{" "}
                          <span className="text-exit">*</span>
                        </td>
                        <td className="border px-1 font-semibold text-right">
                          {Discount_Master.reduce((total, discountObj) => {
                            const typeName = Object.keys(discountObj)[0];
                            const percentage = discountObj[typeName];

                            const type = AllTypes.find(
                              (t) =>
                                getTypeLabel(t.value).toUpperCase() === typeName
                            );

                            // ✅ Skip if not found or if Misc_Dtl1 === "0"
                            if (!type || type.Misc_Dtl1 === "0") return total;

                            const typeData = formData1[type.value];
                            if (
                              !typeData ||
                              typeData.YESNOTYPE !== "1" ||
                              !typeData.Price1
                            )
                              return total;

                            return (
                              total +
                              (parseFloat(typeData.Price1) * percentage) / 100
                            );
                          }, 0).toFixed(2)}
                        </td>
                      </tr>

                      {/* Rest of your table remains same */}
                      <tr>
                        <td className="border px-1 font-semibold">
                          Discount Passed On to Customer
                          <span className="text-exit">*</span>
                        </td>
                        <td className="px-1 font-semibold text-right flex gap-x-4">
                          <input
                            type="number"
                            value={formData1?.Disc_Amt || ""}
                            name="Disc_Amt"
                            onChange={handleDiscountInputChange}
                            // max={totalAvailableDiscount}
                            className="flex h-9 w-full rounded-md dark:bg-input bg-off px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            disabled={
                              formData1.Enq_Stat == "2" ||
                              formData1.Enq_Stat == "5" ||
                              formData1.Enq_Stat == "1" ||
                              formData1?.Enq_Stat == "7"
                            }
                          />
                          <span className="text-xs text-gray-500 self-center">
                            (Max: {totalAvailableDiscount.toFixed(2)})
                          </span>
                        </td>
                      </tr>

                      <tr>
                        <td className="border px-1 font-semibold">
                          After Discount Amount{" "}
                          <span className="text-exit"></span>
                        </td>
                        <td className="border px-1 font-semibold text-right">
                          {afterDiscountAmount}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <h1 className="text-lg text-center font-semibold mb-1 uppercase">
                    Cost to Customer{" "}
                  </h1>
                  <table className="min-w-full bg-white dark:bg-primary dark:bg-opacity-10 border border-gray-300">
                    <tbody className="whitespace-nowrap text-ellipsis">
                      <tr>
                        <td className="border px-1 font-semibold">
                          Receipts Amount <span className="text-exit"></span>
                        </td>
                        <td className="border px-1 font-semibold text-right">
                          {Number(isMatchDoAndBookAmt ? totalReceiptAmount-formData1?.DO_AMOUNT1 : totalReceiptAmount || 0).toFixed(2)}
                        </td>
                      </tr>
                      {/* <tr>
                                                <td className="border px-1 font-semibold">
                                                    Do Amount <span className='text-exit'></span>
                                                    {isMatchDoAndBookAmt && ('(Not included)')}
                                                </td>
                                                <td className="border px-1 font-semibold text-right">
                                                    {Number(formData1.DO_AMOUNT || 0).toFixed(2)}

                                                </td>
                                            </tr> */}
                      <tr>
                        <td className="border-2 px-1 font-bold">
                          {`${formData1.DO_AMOUNT_Lable || "Do Amount"}`}
                          <span className="text-exit"></span>
                        </td>
                        <td className="border-2 px-1 font-bold text-right">
                          {Number(
                            
                             formData1.DO_AMOUNT1 || "0.00"
                          ).toFixed(2)}
                        </td>
                      </tr>

                      <tr>
                        <td className="border px-1 font-semibold">
                          Total Payable Amount{" "}
                          <span className="text-exit"></span>
                        </td>
                        <td className="border px-1 font-semibold text-right">
                          {totalpayableamount}
                        </td>
                      </tr>

                      <tr>
                        <td className="border px-1 font-semibold"></td>
                        <td className="border p-1 font-semibold text-right flex gap-x-1">
                          <div className="flex gap-x-2">
                            <Button
                              variant={"update"}
                              onClick={HandelSaveYaUpdate}
                              className="uppercase text-sm"
                              disabled={
                                formData1.Enq_Stat == "2" ||
                                formData1.Enq_Stat == "5" ||
                                formData1.Enq_Stat == "1" ||
                                formData1?.Enq_Stat == "7" ||
                                formData1?.Enq_Stat == "0"
                              }
                            >
                              Update & Print
                            </Button>
                            <Button
                              variant={"save"}
                              onClick={SendWhatsApp}
                              className="uppercase text-sm"
                              disabled={
                                formData1.Enq_Stat == "2" ||
                                formData1.Enq_Stat == "5" ||
                                formData1.Enq_Stat == "1" ||
                                formData1?.Enq_Stat == "7" ||
                                formData1?.Enq_Stat == "0"
                              }
                            >
                              {" "}
                              Send whatsApp
                            </Button>
                            <Button
                              variant={"outline"}
                              onClick={SendEmail}
                              className="uppercase text-sm"
                              disabled={
                                formData1.Enq_Stat == "2" ||
                                formData1.Enq_Stat == "5" ||
                                formData1.Enq_Stat == "1" ||
                                formData1?.Enq_Stat == "7" ||
                                formData1?.Enq_Stat == "0"
                              }
                            >
                              Send Email
                            </Button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        <HashloaderComponent isLoading={isLoading} />
      </div>}

      {/* {activeTab === "Print" && */}
      {/* whatsAppAndEmail */}

      <div
        className="grid grid-cols-12 w-full hidden print:block -mt-4"
        ref={componentRef}
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: "12px",
          lineHeight: "1.5",
          width: "100%",
          // maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <div className="col-span-12 w-full" style={{ padding: "" }}>
          {/* Header Section */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            <div style={{ width: "20%", textAlign: "center" }}>
              <img
                src={companylogo}
                alt="Company Logo"
                className="h-32 w-[400px]"
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>
            <div
              style={{
                width: "60%",
                textAlign: "center",
                padding: "0 10px",
              }}
            >
              <h1
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  margin: "5px 0",
                  textTransform: "uppercase",
                }}
              >
                {company?.Comp_Name}
              </h1>
              <p style={{ margin: "3px 0", textTransform: "uppercase" }}>
                {company?.Godw_Add2}
              </p>
              <p style={{ margin: "3px 0", textTransform: "uppercase" }}>
                {company?.Godw_Name}
              </p>
              <p style={{ margin: "3px 0", textTransform: "uppercase" }}>
                {company?.Godw_Add1}
              </p>
            </div>
            <div style={{ width: "20%", textAlign: "center" }}>
            <img
            src={Marutilogo}
            alt="Company Logo"
            className="h-20 w-[150px]"
            onError={(e) => (e.target.style.display = "none")}
          />
            </div>
          </div>

          {/* Company Info */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
              fontSize: "10px",
              width: "100%",
            }}
          >
            <div style={{ width: "33%" }}>CIN: {company?.GST_No}</div>
            <div style={{ width: "33%", textAlign: "center" }}></div>
            <div style={{ width: "33%", textAlign: "right" }}>
              <div>PAN: {company?.PAN_No}</div>
              <div>GSTIN: {company?.GST_No}</div>
            </div>
          </div>

          <hr
            style={{
              border: "1px solid #000",
              margin: "10px 0",
              width: "100%",
            }}
          />

          {/* Customer Details */}

          {/* <div style={{ marginBottom: "15px" }}>
            <div style={{ display: "flex", marginBottom: "5px", alignItems: "flex-end" }}>
              <div style={{ width: "15%" }}>Mr./Mrs.</div>
              <div style={{
                width: "45%",
                borderBottom: "1px dotted #000 ",
                lineHeight: "1.2",  // Adjust line height to position text properly
                paddingBottom: "2px", // Add padding to separate text from border

              }}>
                {formData1?.Ledg_Name}
              </div>
              <div style={{ width: "15%", textAlign: "right" }}>Date:</div>
              <div style={{
                width: "25%",
                textAlign: "right",
                borderBottom: "1px dotted #000",
                lineHeight: "1.2",
                paddingBottom: "2px"
              }}>
                {formData1.enquiry_date
                  ? new Date(formData1.enquiry_date).toLocaleDateString("en-GB")
                  : "......"}
              </div>
            </div>

            <div style={{ display: "flex", marginBottom: "5px", alignItems: "flex-end" }}>
              <div style={{ width: "15%" }}>Address</div>
              <div style={{
                width: "85%",
                borderBottom: "1px dotted #000",
                lineHeight: "1.2",
                paddingBottom: "2px"
              }}>
                {formData1?.Ledg_Add1}
              </div>
            </div>

            <div style={{ display: "flex", marginBottom: "5px", alignItems: "flex-end" }}>
              <div style={{ width: "15%" }}>Phone</div>
              <div style={{
                width: "30%",
                borderBottom: "1px dotted #000",
                lineHeight: "1.2",
                paddingBottom: "2px"
              }}>
                {formData1?.Ph1}
              </div>
              <div style={{ width: "15%", textAlign: "right" }}>HPN:</div>
              <div style={{
                width: "40%",
                textAlign: "right",
                borderBottom: "1px dotted #000",
                lineHeight: "1.2",
                paddingBottom: "2px"
              }}>
                {formData1?.create_label}
              </div>
            </div>
          </div> */}


          {/* Customer Details */}
          <div style={{ marginBottom: "15px" }}>
            {/* Name and Date Row */}
            <div style={{
              display: "flex",
              marginBottom: "5px",
              alignItems: "flex-end",
              height: "24px" // Fixed height for consistent alignment
            }}>
              <div style={{ width: "15%", lineHeight: "24px" }}>Mr./Mrs.</div>
              <div style={{
                width: "45%",
                borderBottom: "1px dotted #000",
                lineHeight: "24px",
                paddingBottom: "2px",
                marginRight: "10px"
              }}>
                {formData1?.Ledg_Name || " "} {/* Fallback to space if empty */}
              </div>
              <div style={{
                width: "15%",
                textAlign: "right",
                lineHeight: "24px"
              }}>
                Date:
              </div>
              <div style={{
                width: "25%",
                textAlign: "right",
                borderBottom: "1px dotted #000",
                lineHeight: "24px",
                paddingBottom: "2px"
              }}>
                {formData1.enquiry_date
                  ? new Date(formData1.enquiry_date).toLocaleDateString("en-GB")
                  : " "} {/* Fallback to space if empty */}
              </div>
            </div>

            {/* Address Row */}
            <div style={{
              display: "flex",
              marginBottom: "5px",
              alignItems: "flex-end",
              height: "24px" // Fixed height for consistent alignment
            }}>
              <div style={{ width: "15%", lineHeight: "24px" }}>Address</div>
              <div style={{
                width: "85%",
                borderBottom: "1px dotted #000",
                lineHeight: "24px",
                paddingBottom: "2px"
              }}>
                {formData1?.Ledg_Add1 || " "} {/* Fallback to space if empty */}
              </div>
            </div>

            {/* Phone Row */}
            <div style={{
              display: "flex",
              marginBottom: "5px",
              alignItems: "flex-end",
              height: "24px" // Fixed height for consistent alignment
            }}>
              <div style={{ width: "15%", lineHeight: "24px" }}>Phone</div>
              <div style={{
                width: "30%",
                borderBottom: "1px dotted #000",
                lineHeight: "24px",
                paddingBottom: "2px",
                marginRight: "10px"
              }}>
                {formData1?.Ph1 || " "} {/* Fallback to space if empty */}
              </div>
              <div style={{
                width: "15%",
                textAlign: "right",
                lineHeight: "24px"
              }}>
                HPN:
              </div>
              <div style={{
                width: "40%",
                textAlign: "right",
                borderBottom: "1px dotted #000",
                lineHeight: "24px",
                paddingBottom: "2px"
              }}>
                {formData1?.fincode_label || " "} {/* Fallback to space if empty */}
              </div>
            </div>
          </div>

          {/* <hr
            style={{
              border: "1px solid #000",
              margin: "10px 0",
              width: "100%",
            }}
          /> */}

          {/* Quotation Content */}
          <div
            style={{
              border: "1px solid #000",
              padding: "8px",
              marginBottom: "18px",
            }}
          >
            <h2
              style={{
                textAlign: "center",
                fontSize: "15px",
                fontWeight: "bold",
                marginBottom: "14px",
                textTransform: "uppercase",
              }}
            >
              DESCRIPTION
            </h2>

            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginBottom: "14px",
              }}
            >
              <tbody>
                <tr>
                  <td style={{ border: "1px solid #000", padding: "4px" }}></td>
                  <td
                    style={{
                      border: "1px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    Amount Rs.
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "2px",
                      fontWeight: "bold",
                    }}
                  >
                    Ex-Showroom Price
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    {Number(formData1?.Veh_Amt || "0.00").toFixed(2)}
                  </td>
                </tr>

                {/* {Discount_Master?.map((discountObj) => {
                  const typeName = Object.keys(discountObj)[0]; // "INSURANCE", "RTO", etc.
                  const percentage = discountObj[typeName];

                  // Find matching type from AllTypes
                  const type = AllTypes.find(
                    (t) => getTypeLabel(t.value).toUpperCase() === typeName
                  );

                  // ✅ Skip if not found or if Misc_Dtl1 === "0"
                  if (!type || type.Misc_Dtl1 === "0") return null;

                  const typeData = formData1[type.value];
                  if (
                    !typeData ||
                    typeData.YESNOTYPE !== "1" ||
                    !typeData.Price1
                  )
                    return null;

                  const discountAmount =
                    (parseFloat(typeData.Price1) * percentage) / 100;

                  return (
                    <tr key={typeName}>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "5px",
                        }}
                      >
                        {formatTitle(getTypeLabel(type.value))} Discount (
                        {percentage}%)
                      </td>
                      <td
                        style={{
                          border: "1px solid #000",
                          padding: "5px",
                          textAlign: "right",
                        }}
                      >
                        {discountAmount.toFixed(2)}
                      </td>
                    </tr>
                  );
                })} */}



                {AllTypes?.map((type: any) => {
                  const typeData = formData1[type.value];

                  // ✅ Skip if: YESNOTYPE !== "1", missing Price1, or Misc_Dtl1 === "0"
                  if (
                    typeData?.YESNOTYPE === "1" &&
                    typeData?.Price1 &&
                    type.Misc_Dtl1 !== "0"
                  ) {
                    return (
                      <tr key={type.value}>
                        <td style={{ border: "1px solid #000", padding: "4px" }}>
                          {formatTitle(getTypeLabel(type.value))}
                          {/* {typeData.Sub_Add_On1 && ` (${typeData.Sub_Add_On1})`} */}
                        </td>
                        <td style={{ border: "1px solid #000", padding: "4px", textAlign: "right" }}>
                          {parseFloat(typeData.Price1).toFixed(2)}
                        </td>
                      </tr>
                    );
                  }

                  return null;
                })}


                <tr>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                    }}
                  >
                    Vehicle Price
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    {totalAmount}
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                    }}
                  >
                    Total Discount
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    -{Number(formData1?.Disc_Amt || "0.00").toFixed(2)}
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                    }}
                  >
                    Receipt Amount
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    -{Number(totalReceiptAmount || "0.00").toFixed(2)}
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                    }}
                  >
                    {isMatchDoAndBookAmt
                      ? `${formData1.DO_AMOUNT_Lable || "Do Amount"
                      } (Not included)`
                      : "Do Amount"}
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    -
                    {Number(
                      isMatchDoAndBookAmt
                        ? formData1.DO_AMOUNT1
                        : formData1.DO_AMOUNT || "0.00"
                    ).toFixed(2)}
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                    }}
                  >
                    Payable Amount
                  </td>
                  <td
                    style={{
                      border: "2px solid #000",
                      padding: "4px",
                      fontWeight: "bold",
                      textAlign: "right",
                    }}
                  >
                    {totalpayableamount}
                  </td>
                </tr>
              </tbody>
            </table>

            {BankDetails.length > 0 && (
              <div style={{ marginTop: "", padding: "3px", fontSize: "8px" }}>
                <div style={{ fontWeight: "bold" }}>Bank Details:</div>
                <div>{BankDetails[0]?.Comp_Name}</div>
                <div style={{ fontWeight: "bold" }}>
                  Bank Name: {BankDetails[0]?.Bank_Name}
                  {BankDetails[0]?.Bank_Branch ? `, ${BankDetails[0]?.Bank_Branch}` : ""}
                </div>
                <div style={{ fontWeight: "bold" }}>
                  A/c No.: {BankDetails[0]?.Bank_Ac} IFSC:{" "}
                  <span style={{ fontWeight: "bold" }}>{BankDetails[0]?.Bank_IFSC}</span>
                </div>
              </div>
            )}
          </div>

          {/* Terms and Conditions - More compact */}
          <div style={{ fontSize: "6px", marginBottom: "5px" }}>
            <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "3px 0" }}>
              {TermsData.length > 0 &&
                Object.entries(TermsData[0])
                  .filter(([key, value]) => key.startsWith("TERMS") && value?.trim())
                  .map(([key, value]) => (
                    <li key={key} style={{ marginBottom: "2px" }}>{value.trim()}</li>
                  ))}
            </ul>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
            <div style={{ width: "40%", fontSize: "9px", marginLeft: "6px" }}>T&C Applicable</div>
            <div style={{ width: "20%", textAlign: "center", fontSize: "9px" }}></div>
            <div style={{ width: "40%", textAlign: "center", fontSize: "9px" }}>  {BankDetails[0]?.Comp_Name}</div>
          </div>

          {/* Signatures - More compact */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
            {["Accounts Signature", "Customer Signature", "Authorized Signatory"].map((label) => (
              <div key={label} style={{ width: "30%", textAlign: "center", fontSize: "10px" }}>
                <div style={{ borderTop: "1px solid #000", width: "80%", margin: "0 auto 3px" }}></div>
                <div>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", fontSize: "13px", marginTop: "" }}>
            This is a computer-generated document. No signature is required.
          </div>
        </div>
      </div>


      {/* show Forntend */}
      <div
        className="grid grid-cols-12 w-full hidden   print:block"
        ref={componentRef1}
      >
        <div className="col-span-12 ml-10 mr-10">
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
              <h1 className="text-base font-bold uppercase"> {company?.Comp_Name}</h1>
              <p className="uppercase my-[2px]">{company?.Godw_Add2}</p>
              <p className="uppercase my-[2px]">{company?.Godw_Name}</p>
              <p className="uppercase my-[2px]">{company?.Godw_Add1}</p>
            </div>

            {/* Empty right space */}

            {/* <div className="col-span-2">&nbsp;</div> */}

            <div className="col-span-2 flex items-center">
            <img
            src={Marutilogo}
            alt="Company Logo"
            className="h-20 w-[150px]"
            onError={(e) => (e.target.style.display = "none")}
          />
            </div>
          </div>

          {/* GST, PAN Info */}
          <div className="grid grid-cols-12 justify-between text-xs">
            <div className="col-span-5  ">
              <p className=" uppercase">CIN: {company?.GST_No}</p>
            </div>
            <div className="col-span-2 text-center">
              {/* If you want to add center info later */}
              <p className="uppercase">&nbsp;</p>
            </div>
            <div className="col-span-5 text-right">
              <p className="uppercase">PAN: {company?.PAN_No}</p>
              <p className="uppercase">GSTIN: {company?.GST_No}</p>
            </div>
          </div>


          <div className="grid grid-cols-12  ">
            {/* <div className="col-span-12 flex justify-between ">
              <p>To</p>
              <p>S.No.</p>
            </div> */}
            <div className="col-span-2 flex">Mr./Mrs.</div>
            <div className="col-span-6 flex border-b border-dotted">{formData1?.Ledg_Name}</div>
            <div className="col-span-2 flex justify-end ">Date:</div>
            <div className="col-span-2 flex justify-end border-b border-dotted"> {formData1.enquiry_date ? new Date(formData1.enquiry_date).toLocaleDateString('en-GB') : "......"}</div>

            <div className="col-span-2 flex">Address</div>
            <div className="col-span-10 flex border-b border-dotted">{formData1?.Ledg_Add1}</div>
            <div className="col-span-2 flex">Phone</div>
            <div className="col-span-2 flex border-b border-dotted"> {formData1?.Ph1}</div>
            <div className="col-span-1 flex justify-end">HPN:</div>
            <div className="col-span-7 flex justify-end border-b border-dotted">{formData1?.fincode_label}</div>


          </div>

          <hr className="mt-2" />
          <div className="p-1 max-w-2xl mx-auto w-full">
            <div className="border p-1">
              <h1 className="text-lg text-center mb-1 uppercase">
                Description
              </h1>
              <div className="">
                <table className="min-w-full bg-white border border-gray-300 w-full">
                  <tbody>
                    {/* <tr>
                      <td className="border px-1">Customer Name</td>
                      <td className="border px-1">{formData1?.Ledg_Name}</td>
                    </tr>
                    <tr>
                      <td className="border px-1">Contact Number</td>
                      <td className="border px-1">{formData1?.Ph1}</td>
                    </tr>

                    <tr>
                      <td className="border px-1">Enquiry Date</td>
                      <td className="border px-1">
                        {formData1.enquiry_date
                          ? (() => {
                            const d = new Date(formData1.enquiry_date);
                            const day = String(d.getDate()).padStart(2, "0");
                            const month = String(d.getMonth() + 1).padStart(
                              2,
                              "0"
                            ); // Month is 0-indexed
                            const year = d.getFullYear();
                            return `${day}-${month}-${year}`;
                          })()
                          : ""}
                      </td>
                    </tr>
                    <tr>
                      <td className="border px-1">Model</td>
                      <td className="border px-1">{formData1?.modl_lable}</td>
                    </tr>
                    <tr>
                      <td className="border px-1">Model variant</td>
                      <td className="border px-1">
                        {formData1?.Allot_Modl_Code}
                      </td>
                    </tr>
                    <tr>
                      <td className="border px-1">Color</td>
                      <td className="border px-1">{formData1?.color_label}</td>
                    </tr> */}


                    <tr>
                      <td className="border px-1"></td>
                      <td className=" px-1 font-bold flex justify-end">Amount  Rs.</td>
                    </tr>
                    <tr>
                      <td className="border px-1 font-bold">
                        Ex-Showroom Price
                      </td>
                      <td className=" border px-1 font-bold text-right">
                        {" "}
                        {Number(formData1?.Veh_Amt || "0.00").toFixed(2)}{" "}
                      </td>
                    </tr>



                    {/* {Discount_Master?.map((discountObj) => {
                      const typeName = Object.keys(discountObj)[0]; // "INSURANCE", "RTO", etc.
                      const percentage = discountObj[typeName];

                      // Find matching type from AllTypes
                      const type = AllTypes.find(
                        (t) => getTypeLabel(t.value).toUpperCase() === typeName
                      );

                      // ✅ Skip if not found or if Misc_Dtl1 === "0"
                      if (!type || type.Misc_Dtl1 === "0") return null;

                      const typeData = formData1[type.value];
                      if (
                        !typeData ||
                        typeData.YESNOTYPE !== "1" ||
                        !typeData.Price1
                      )
                        return null;

                      const discountAmount =
                        (parseFloat(typeData.Price1) * percentage) / 100;

                      return (
                        <tr key={typeName}>
                          <td className="border px-1">
                            {formatTitle(getTypeLabel(type.value))} Discount (
                            {percentage}%)
                          </td>
                          <td className="border px-1 text-right">
                            {discountAmount.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })} */}





                    {AllTypes?.map((type: any) => {
                      const typeData = formData1[type.value];

                      // ✅ Skip if: YESNOTYPE !== "1", missing Price1, or Misc_Dtl1 === "0"
                      if (
                        typeData?.YESNOTYPE === "1" &&
                        typeData?.Price1 &&
                        type.Misc_Dtl1 !== "0"
                      ) {
                        return (
                          <tr key={type.value}>
                            <td className="border px-1">
                              {formatTitle(getTypeLabel(type.value))}
                              {/* {typeData.Sub_Add_On1 && ` (${typeData.Sub_Add_On1})`} */}
                            </td>
                            <td className="border px-1 text-right">
                              {parseFloat(typeData.Price1).toFixed(2)}
                            </td>
                          </tr>
                        );
                      }

                      return null;
                    })}







                    <tr>
                      <td className=" px-1 font-bold flex "> Vehicle Price</td>
                      <td className="border px-1 font-bold text-right">
                        {totalAmount}
                      </td>
                    </tr>
                    <tr>
                      <td className="border px-1 font-bold">
                        Total Discount
                      </td>
                      <td className="border px-1 font-bold text-right">
                        -{Number(formData1?.Disc_Amt || "0.00").toFixed(2)}
                      </td>
                    </tr>

                    <tr>
                      <td className="border px-1 font-bold">
                        Receipt Amount
                      </td>
                      <td className="border px-1 font-bold text-right">
                        -{Number(totalReceiptAmount || "0.00").toFixed(2)}
                      </td>
                    </tr>

                    {/* <tr>
                                            <td className="border px-1 font-bold">Do Amount{isMatchDoAndBookAmt && ('(Not included)')}</td>
                                            <td className="border px-1 font-bold text-right">-{Number(formData1.DO_AMOUNT || "0.00").toFixed(2)}
                                            </td>
                                        </tr> */}
                    <tr>
                      <td className="border px-1 font-bold">
                        {isMatchDoAndBookAmt
                          ? `${formData1.DO_AMOUNT_Lable || "Do Amount"
                          } (Not included)`
                          : `${formData1.DO_AMOUNT_Lable || "Do Amount"}`}
                      </td>
                      <td className="border px-1 font-bold text-right">
                        -
                        {Number(
                             formData1.DO_AMOUNT1 || "0.00"
                        ).toFixed(2)}
                      </td>
                    </tr>

                    <tr>
                      <td className="border px-1 font-bold">
                        Payable Amount
                      </td>
                      <td className="border px-1 font-bold text-right">
                        {totalpayableamount}
                      </td>
                    </tr>


                    {BankDetails.length > 0 && (
                      <div className="mt-2 p-1 text-xs leading-5">
                        <div className="font-semibold uppercase">Bank Details:</div>

                        <div>{BankDetails[0]?.Comp_Name}</div>

                        <div>
                          Bank Name: {BankDetails[0]?.Bank_Name}
                          {BankDetails[0]?.Bank_Branch ? `, ${BankDetails[0]?.Bank_Branch}` : ""}
                        </div>

                        <div>
                          A/c No.: {BankDetails[0]?.Bank_Ac} IFSC:{" "}
                          <span className="font-semibold">{BankDetails[0]?.Bank_IFSC}</span>
                        </div>

                      </div>
                    )}
                  </tbody>
                </table>
              </div>
            </div>




            <div className="text-xs mt-1">
              <ul className="list-disc pl-5 text-[11px]">
                {TermsData.length > 0 &&
                  Object.entries(TermsData[0])
                    .filter(([key, value]) => key.startsWith("TERMS") && value?.trim())
                    .map(([key, value]) => (
                      <li key={key}>{value.trim()}</li>
                    ))}
              </ul>
            </div>
            <div className="grid grid-cols-12">
              <div className="col-span-4 flex  mt-1 text-[10px] ml-2">T&C Applicable</div>
              <div className="col-span-1 mt-2"></div>
              <div className="col-span-7 flex justify-end">{BankDetails[0]?.Comp_Name}</div>
            </div>


            <div className="col-span-12 ml-2 mr-2 mt-8 flex justify-between">
              <div className="text-[15px] font-serif">Accounts Signature</div>
              <div className="text-[15px] mt-1 font-serif">
                Customer Signature
              </div>
              <div className="text-[15px] mt-1 font-serif">
                Authorized Signatory
              </div>
            </div>

            <div className="col-span-12 ml-2 mr-2 mt-5">
              <div className="text-[12px]">
                This is a computer-generated document.No signature is required.
              </div>
            </div>
          </div>



        </div>
      </div>

    </div>
  );
}

