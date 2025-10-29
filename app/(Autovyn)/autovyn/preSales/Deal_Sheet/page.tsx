"use client";
import Ainput from "@/components/atoms/Input";
import React, { useEffect, useMemo, useRef, useState } from "react";
import SelectSearch from "@/components/atoms/Select";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import HashloaderComponent from "@/components/Templates/hashloader";
import ImageA from "@/components/atoms/Image";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useToast } from "@/components/ui/use-toast";
import { useSearchParams } from "next/navigation";
import SmallTitle from "@/components/atoms/smallTitle";
import { useReactToPrint } from "react-to-print";
import { useFormData1 } from "../quotation/newlead/Context/FormDataContext";
import Swal from "sweetalert2";
import Eselect from "@/components/atoms/Eselect";
const yesNo: { value: string; label: string }[] = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes" },
];
const color = [
  { value: "M", label: "Metallic" },
  { value: "D", label: "Non - Metallic" },
];
const vehicle_type = [
  { value: "Taxi", label: "Taxi" },
  { value: "Private", label: "Private" },
];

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

const DealSheet = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const tran_id = searchParams.get("tran_id");


  const [isClicked, setIsClicked] = useState(false);
  const [additonal, setadditonal] = useState(false);
  const initialData = {
    Customer_Name: null,
    Mobile_No: null,
    Email: null,
    Model: null,
    Variant: null,
    Color: null,
    vehicle_type: null,
    Customer_Type_Broker: null,
    MFG_Year: 0,
    Booking_Date: null,
    Aadhar_No: null,
    PAN_No: null,
    GST_No: null,
    Address: null,
    price: 0,
    Finance_Type: null,
    Loan_Amount: 0,
    Old_Vehicle: null,
    Old_Vehicle_Amount: 0,
    RTO: null,
    RTO_Amount: 0,
    RTO_Fency_Number: 0,
    Insurance: null,
    Insurance_Type: null,
    Preferred_Insurance_Partner: null,
    Insurance_Amount: 0,
    Municipal_Tax: null,
    Municipal_Tax_Amount: 0,
    MGA: null,
    MGA_Amount: 0,
    EW: null,
    EW_Amount: 0,
    Ccp: null,
    Ccp_Amount: 0,
    MCP: null,
    MCP_Amount: 0,
    Loyalty: null,
    Loyalty_Amount: 0,
    FASTAG: null,
    FASTAG_Amount: 0,
    VAS: null,
    VAS_Amount: 0,
    MSSF: null,
    Tcs: 0,
    Consumer: 0,
    Corporate: 0,
    Exchange: 0,
    Broker_Discount: 0,
    OnRoad_Price: 0,
    Dise_Amt: 0,
    Approved_amt: 0,
    Location: user?.branch,
    srm: user?.EMPCODE,
    Created_By: user?.name,

  };
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState("Cost Summary");
  const [Model, setModel] = useState([]);
  const [varient, setvarient] = useState([]);
  // const [costTypes, setCostTypes] = useState<{ [key: string]: any[] }>({});
  const [costTypes, setCostTypes] = useState([]);
  const [costSubtypes, setCostSubtypes] = useState<{
    [key: string]: boolean;
  }>({});
  const [selectedCostOptions, setSelectedCostOptions] = useState({}); // { "1": { answer: "Yes", subtype: "2" }, ... }
  const [selectedPrices, setSelectedPrices] = useState({});
  const [PriceModelGroup, setPriceModelGroup] = useState([]);
  const [company, setcompany] = useState([]);
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const [Discount_Master, setDiscount_Master] = useState([]);

  const handleInputChange = (name, value) => {
    console.log(name, value, "name, value")
    if (name == "Dise_Amt") {
      const enteredValue = parseFloat(value);
      const maxAllowed = parseFloat(maxDiscount);
      console.log(enteredValue, maxAllowed)
      if (enteredValue > maxAllowed) {
        toast({
          title: "Discount Cannot Be Greater Than Total Available Discount",
          variant: "destructive",
        });
      } else {
        setData((prevState) => ({
          ...prevState,
          [name]: value,
        }));
      }
    } else {
      setData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const Modelvariant = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getModlVarForCostAndOffer`,
        {
          modl_grp: `${data?.Model}`,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "getModlVarForCostAndOffer  var2");
      const PricesData =
        result?.data?.Result?.map((item) => ({
          label: item.Modl_Variant,
          value: item.Modl_Variant,
        })) || [];
      setvarient(PricesData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  useEffect(() => {
    if (data?.Model != "" && data.Model != null) {
      Modelvariant();
    }
  }, [data?.Model]);

  const handlesave = async () => {

    if (data.Customer_Name == null || data.Customer_Name == "") {
      toast({
        title: "Enter Customer Name ",
        variant: "destructive",
      });
    } else if (
      data.Mobile_No == null ||
      data.Mobile_No == "" ||
      data.Mobile_No.length > 10
    ) {
      toast({
        title: "Enter Mobile No ",
        variant: "destructive",
      });
    } else if (data.Model == null || data.Model == "") {
      toast({
        title: "Enter Model",
        variant: "destructive",
      });
    } else if (data.Variant == null || data.Variant == "") {
      toast({
        title: "Enter submodel/Variant",
        variant: "destructive",
      });
    }


    else {
      try {
        setIsClicked(true);
        await axios.post(`${process.env.NEXT_PUBLIC_URL}/Dealsheet/InsertDealsheet`, data, {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            usercode: user?.id
          },
        });
        toast({
          title: "Data Saved Successfully",
          variant: "default",
        });

        setIsClicked(false);
        setData(initialData);
      } catch (err) {
        setIsClicked(false);
        toast({
          title: `${err?.response?.data?.message}`,
          variant: "default",
        });
        console.log(err);
      }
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
    if (tran_id) {
      finddetails();
    }
  }, [tran_id]);

  const finddetails = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/finddetails`,
        {
          tran_id: tran_id,
          variant: data.Variant,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, 'response.data')
      setData(response.data.branch);
      if (response.data.pricess) {
        setData((prev) => ({
          ...prev,
          price: response.data.pricess.Price,
        }));
      }
      // }
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
      // Optionally, show an error message to the user
    }
  };


  useEffect(() => {
    if (data?.Variant) {
      finddetailsforonlyprice();
    }
  }, [data?.Variant]);

  const finddetailsforonlyprice = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/finddetailsforonlyprice`,
        {
          Model: data.Model,
          variant: data.Variant,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, 'aaaaa.data')
      if (response.data.pricess) {
        setData((prev) => ({
          ...prev,
          price: response.data.pricess.Price,
        }));
      }
      // }
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
      // Optionally, show an error message to the user
    }
  };

  useEffect(() => {
    Dropdown();
  }, []);

  const Dropdown = async () => {
    setIsClicked(true);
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

      // Store cost types and subtypes
      const formattedData =
        result?.data?.data?.costAndOfferModlGrp?.map((item) => ({
          label: item.modl_grp,
          value: item.modl_grp,
        })) || [];

      setPriceModelGroup(formattedData);

      console.log(result.data.data, "result.data.data");
      setCostTypes(result.data.data.CostTypes || []);
      setCostSubtypes(result.data.data.CostsubTypes || []);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsClicked(false);
    }
  };

  const handleCostTypeChange = (costTypeId, answer) => {
    setSelectedCostOptions((prev) => ({
      ...prev,
      [costTypeId]: { answer, subtype: "" },
    }));
    setData((prev) => ({
      ...prev,
      [costTypeId]: {
        ...prev[costTypeId],
        Sub_Add_On1: "",
        Price1: "",
        YESNOTYPE: "0"
      },
    }));

    console.log(selectedCostOptions, "selectedCostOptions")
  };

  const handleSubtypeChange = async (costTypeId, subtypeValue) => {
    setSelectedCostOptions((prev) => ({
      ...prev,
      [costTypeId]: { ...prev[costTypeId], subtype: subtypeValue },
    }));
    setData((prev) => ({
      ...prev,
      [costTypeId]: {
        ...prev[costTypeId],
        Sub_Add_On1: subtypeValue
      },
    }));
    console.log(selectedCostOptions, "selectedCostOptions if select Sub type")


    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/GetPriceByTypeSubtype`,
        {
          Model: data.Model,
          Variant: data.Variant,
          CostType: costTypeId,
          SubType: subtypeValue,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const fetchedPrice = response?.data?.data?.Price || "0";

      // ✅ Update selectedPrices
      setSelectedPrices((prev) => ({
        ...prev,
        [costTypeId]: fetchedPrice,
      }));
      console.log(selectedPrices, "selectedPrices")


      // ✅ Also update `data` to ensure `useMemo` totalAmount recalculates
      setData((prev) => ({
        ...prev,
        [costTypeId]: {
          ...prev[costTypeId],
          YESNOTYPE: "1",
          Price1: fetchedPrice,
        },
      }));
    } catch (error) {
      console.error("Error fetching price:", error);
    }
  };



  useEffect(() => {
    fetchData();
  }, []);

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

  const formatTitle = (text: string) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
  };
  const getTypeLabel = (typeValue: string) => {
    console.log(typeValue, "typeVawerrrrrrrrrrrrlue");
    const type = costTypes.find((t) => t.label == typeValue);
    return type?.label || "";
  };

  const totalAvailableDiscount = Discount_Master.reduce(
    (total, discountObj) => {
      const typeName = Object.keys(discountObj)[0];
      const percentage = discountObj[typeName];

      const type = costTypes.find(
        (t) => getTypeLabel(t.label).toUpperCase() === typeName
      );

      if (!type || type.Misc_Dtl1 === "0") return total;
      console.log(data, 'datadatadatadata')
      const typeData = data[type.value];
      if (
        !typeData ||
        !typeData.Price1 || selectedCostOptions?.[type.value]?.answer !== "Yes"
      )
        return total;

      return total + (parseFloat(typeData?.Price1) * percentage) / 100;
    },
    0
  );

  const maxDiscount = useMemo(() => {
    return Discount_Master.reduce((total, discountObj) => {
      console.log(discountObj, "discountObj", total, "total")
      const typeName = Object.keys(discountObj)[0];
      const percentage = discountObj[typeName];

      const type = costTypes.find((t) => t.label.toUpperCase() === typeName);
      if (!type || type.Misc_Dtl1 === "0") return total;

      const typeData = data[type.value];
      if (!typeData || !typeData.Price1 || selectedCostOptions?.[type.value]?.answer !== "Yes")
        return total;

      return total + (parseFloat(typeData.Price1) * percentage) / 100;
    }, 0).toFixed(2);
  }, [Discount_Master, costTypes, data]);

  // ✅ Total amount stays in useMemo too
  const totalAmount = useMemo(() => {
    let sum = parseFloat(data.price || "0");
    let financeSum = 0;

    if (data && costTypes) {
      costTypes.forEach((type) => {
        const answerYes = selectedCostOptions?.[type.value]?.answer === "Yes";
        const subtype = selectedCostOptions?.[type.value]?.subtype;
        const miscType = type.Misc_Dtl1;

        // Get price from selectedPrices if subtype exists
        const amount = parseFloat(selectedPrices?.[type.value]);

        if (answerYes && subtype && !isNaN(amount)) {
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

    return sum.toFixed(2);
  }, [data.price, costTypes, selectedCostOptions, selectedPrices]);

  // useEffect(() => {
  //   if (costTypes && costTypes.length > 0) {
  //     const initialData = {};
  //     const initialVisibility = {};

  //     costTypes.forEach((type) => {
  //       initialData[type.value] = {
  //         Is_Add_On1: type.value,
  //         YESNOTYPE: "0", // Default to "No"
  //         Sub_Add_On1: "",
  //         Price1: "",
  //       };
  //       initialVisibility[type.value] = false;

  //       // Fetch sub-types immediately for each type
  //       fetchSubTypes(type.value);
  //     });

  //     setData((prev) => ({ ...prev, ...initialData }));
  //     console.log(initialVisibility, "initialVisibility")

  //   }
  // }, [costTypes]);

  useEffect(() => {
    if (costTypes && costTypes.length > 0) {
      const initialData = {};
      const initialVisibility = {};

      costTypes.forEach((type) => {
        initialData[type.value] = {
          Is_Add_On1: type.value,
          YESNOTYPE: "0",
          Sub_Add_On1: "",
          Price1: "",
        };
        initialVisibility[type.value] = false;

        fetchSubTypes(type.value);
      });

      // ✅ Only set defaults if no existing data is present
      setData((prev) => {
        const newData = { ...prev };
        costTypes.forEach((type) => {
          if (!newData[type.value]) {
            newData[type.value] = initialData[type.value];
          }
        });
        return newData;
      });

      console.log(initialVisibility, "initialVisibility");
    }
  }, [costTypes]);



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

      setCostSubtypes((prev) => ({
        ...prev,
        [typeValue]: result.data?.data || [],
      }));
    } catch (error) {
      console.error("Error fetching sub types:", error);
      setCostSubtypes((prev) => ({
        ...prev,
        [typeValue]: [],
      }));
    }
  };



  const handleUpdate = async () => {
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
      filename: `Quotation_${tran_id}.pdf`,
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
      `Quotation_${tran_id}.pdf`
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
    console.log(pdfUploadResponse, "pdfUploadResponse")

    const uploadedPdfPath =
      pdfUploadResponse?.data?.path || pdfUploadResponse?.data;
    if (!uploadedPdfPath) {
      throw new Error("PDF upload failed - no path returned");
    }
    const payload = {
      ...data,
      Exprot_Type: "1",
      branch: user?.branch || "",
      Loc_Code: user?.branch || "",
      TRAN_ID: tran_id || "",
      pdf: uploadedPdfPath,
      Total_Amt: totalAmount,
      modl_grp: data?.Model,
      modl_var: data?.Variant,
      Enq_id: tran_id,
      DSE_Reg: data?.srm,
      PriceModelGroup: data?.Model,
      pricelistvariant: data?.Variant,
      Veh_Amt: data?.price,
      Disc_Amt: data?.Dise_Amt
    };


    /// end new add 

    if (data.Customer_Name == null || data.Customer_Name == '') {
      toast({
        title: "Enter Customer Name ",
        variant: "destructive",
      });
    } else if (data.Mobile_No == null || data.Mobile_No == '' || data.Mobile_No.length > 10) {
      toast({
        title: "Enter Mobile No ",
        variant: "destructive",
      });
    } else if (data.Model == null || data.Model == '') {
      toast({
        title: "Enter Model",
        variant: "destructive",
      });
    } else if (data.Variant == null || data.Variant == '') {
      toast({
        title: "Enter submodel/Variant",
        variant: "destructive",
      });
    }

    else {
      setIsClicked(true)
      try {
        // await axios.post(`${process.env.NEXT_PUBLIC_URL}/Dealsheet/Update`, data, {
        //   headers: {
        //     compcode: user?.Comp_Code,
        //     name: user?.name,
        //   }
        // })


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
        console.log(response, "response")
        setIsClicked(false)
        // const confirmed = await Swal.fire({
        //     icon: 'success',
        //     title: `Saved`,
        //     text: `Do You Want A Print Out`,
        //     confirmButtonText: 'OK',
        //     cancelButtonText: 'Cancel',
        //     showCancelButton: true,
        // });
        // if (confirmed.isConfirmed) {


        const result = await Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Cost Offers Saved Successfully with PDF! Click 'Yes' to view the Printout Page",
          showCancelButton: true,
          confirmButtonText: "Yes",
          cancelButtonText: "No",
        });

        if (!result.isConfirmed) return;
        if (result.isConfirmed) {
          handlePrint1()
        }

        // }
        // else { setData(initialData) }
      } catch (err) {
        setIsClicked(false)
        toast({
          title: `${err?.response?.data?.message}`,
          variant: "default",
        });
        console.log(err)
      }
      finally {
        setIsClicked(false)
      }
    }

  }




  const SendWhatsApp = async () => {
    setIsClicked(true);
    const payload = {
      ...data,
      Exprot_Type: "1",
      branch: user?.branch || "",
      Loc_Code: user?.branch || "",
      TRAN_ID: tran_id || "",
      Total_Amt: totalAmount,
      modl_grp: data?.Model,
      modl_var: data?.Variant,
      Enq_id: tran_id,
      DSE_Reg: data?.srm,
      PriceModelGroup: data?.Model,
      pricelistvariant: data?.Variant,
      Veh_Amt: data?.price,
      disc_Amt: data?.Dise_Amt
    };

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/sendwhatsappEnquiryDeal`,
        {
          formData1: payload,
          branch: user?.branch,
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
      alert("An error occurred while sending WhatsApp.");
    } finally {
      setIsClicked(false);
    }
  };

  const SendEmail = async () => {
    // if (!isSaved) {
    //   const saveSuccess = await HandelSaveYaUpdate(false); // Don't show success dialog
    //   if (!saveSuccess) return; // Stop if save failed
    // }

    // if (!formData1?.Email_Id) {
    //   showSideAlert("Please enter Email Address", "warning");
    //   return false;
    // }
    // if (
    //   formData1?.Email_Id &&
    //   !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData1?.Email_Id)
    // ) {
    //   showSideAlert("Please enter a valid Email Address", "warning");
    //   return false;
    // }
    setIsClicked(true);

    const payload = {
      ...data,
      Exprot_Type: "1",
      branch: user?.branch || "",
      Loc_Code: user?.branch || "",
      TRAN_ID: tran_id || "",
      Total_Amt: totalAmount,
      modl_grp: data?.Model,
      modl_var: data?.Variant,
      Enq_id: tran_id,
      DSE_Reg: data?.srm,
      PriceModelGroup: data?.Model,
      pricelistvariant: data?.Variant,
      Veh_Amt: data?.price,
      disc_Amt: data?.Dise_Amt
    };
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/sendEmailEnquiryDeal`,
        {
          formData1: payload,
          branch: user?.branch,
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
      showSideAlert("An error occurred while sending Email.", "error");
    } finally {
      setIsClicked(false);
    }
  };



  useEffect(() => {
    PermsMst()
  }, [])

  const [TermsData, setTermsData] = useState([])
  const [BankDetails, setBankDetails] = useState([])
  const PermsMst = async () => {
    setIsClicked(true);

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
      setIsClicked(false);
    }
  };


  const totalpayableamount = useMemo(() => {
    const vehiclePrice = parseFloat(totalAmount || "0");
    const discount = parseFloat(data?.Dise_Amt || "0");


    let final;
    final = vehiclePrice - discount

    return final > 0 ? final.toFixed(2) : "0.00";
  }, [
    totalAmount,
    data?.Dise_Amt
  ]);




  useEffect(() => {
    if (tran_id) {
      GetDataCostAndOffers();
    }
  }, [tran_id]);

  const GetDataCostAndOffers = async () => {
    console.log("Fetching Cost Offers data for Enq_id:", tran_id);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/GetCostAndOfferPrice`,
        {
          branch: user?.branch,
          Loc_Code: user?.branch,
          TRAN_ID: tran_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Cost Offers Data:", response?.data?.result[0]);
      // setMessageShow(response?.data?.Message1)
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
            Is_Add_On1: apiData[addOnKey].toString(),
            YESNOTYPE: "1", // Since it exists in API, set to "Yes"
            Sub_Add_On1: apiData[subAddOnKey].toString() || "",
            Price1: apiData[priceKey] ? apiData[priceKey].toString() : "",
          };
          const typeValue = apiData[addOnKey];
          // Example for setting answer to "Yes" if data exists
          setSelectedCostOptions(prev => ({
            ...prev,
            [typeValue]: {
              answer: "Yes",
              subtype: apiData[subAddOnKey].toString() || "",
            },
          }));

          console.log(apiData[subAddOnKey],)
          setSelectedPrices(prev => ({
            ...prev,
            [typeValue]: apiData[priceKey]
          }));

          console.log(apiData[addOnKey], "apiData[addOnKey] ")

          // Fetch sub-types if needed
          if (apiData[addOnKey]) {
            fetchSubTypes(apiData[addOnKey]);
          }
        }
      }

      console.log(transformedData, "transformedData")

      // Merge with existing form data
      setData(prev => {
        const newData = { ...prev };
        Object.keys(transformedData).forEach((key) => {
          newData[key] = {
            ...newData[key], // keep existing user data if any
            ...transformedData[key], // merge in new data from API
          };
        });
        return newData;
      });


    } catch (error) {
      console.error("Error fetching Cost Offers data:", error);
    }
  };

  const handleUpdateData = async () => {
    console.log("Fetching Cost Offers data for Enq_id:", tran_id);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/UpdateDiscData`,
        {
          data,
          branch: user?.branch,
          Loc_Code: user?.branch,
          TRAN_ID: tran_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            user_code: user?.id
          },
        }
      );
      console.log(response, "response")

      toast({
        title: "Data Updated Successfully",
        variant: "default",
      });
      setIsClicked(false);

    } catch (error) {
      console.error("Error fetching Cost Offers data:", error);
    }
  };



  return (<>
    <section className="grid grid-cols-12 w-full">
      <div className="col-span-12 ">
        <div className="grid grid-cols-12 w-full shadow rounded p-2 dark:bg-primary dark:bg-opacity-10">

          <div className="rounded-t bg-white dark:bg-dark px-6 py-0.5 col-span-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-x-2">
                <FaClipboardCheck size={30} className="mt-2" title="Presale" />
                <MediumTitle text="Deal Sheet" />
              </div>
              <div className="flex justify-between gap-x-2">
                {tran_id && <Button variant={"save"} onClick={handleUpdateData}>
                  Update
                </Button>}

                <Button
                  variant={"print"}
                  onClick={() => window.history.back()}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>


          <div className="col-span-12">
            <div className="grid grid-cols-12 w-full">
              <div className="col-span-12 lg:col-span-4 ">
                <div className="p-1">
                  <Ainput
                    value={data.Customer_Name}
                    handleInputChange={handleInputChange}
                    title="Customer Full Name"
                    name={"Customer_Name"}
                    type="text"
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="col-span-12 lg:col-span-4  ">
                <div className="p-1">
                  <Ainput
                    value={data.Mobile_No}
                    handleInputChange={handleInputChange}
                    title="Contact Number"
                    name={"Mobile_No"}
                    type="number"
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="col-span-12 lg:col-span-4  ">
                <div className="p-1">
                  <Ainput
                    value={data.Email}
                    handleInputChange={handleInputChange}
                    title="Email ID"
                    name={"Email"}
                    type="text"
                  />
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4">
                <div className="p-1">
                  <Eselect
                    h={"9"}

                    selectedValue={data.Model}
                    option={PriceModelGroup}
                    title="Model"
                    name={"Model"}
                    handleInputChange={handleInputChange}
                    initialValue={data.Model}
                    redlabel="*"
                  />
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4">
                <div className="p-1">
                  <Eselect
                    h={"9"}
                    selectedValue={data.Variant}
                    option={varient}
                    title="Sub Model/Variant"
                    name={"Variant"}
                    handleInputChange={handleInputChange}
                    initialValue={data.Variant}
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="col-span-6 lg:col-span-4">
                <div className="p-1">
                  <Eselect
                    h={"9"}
                    selectedValue={data.Color}
                    option={color}
                    title="Color Type"
                    name={"Color"}
                    handleInputChange={handleInputChange}
                    initialValue={data.Color}
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="col-span-6 lg:col-span-4">
                <div className="p-1">
                  <Eselect
                    h={"9"}
                    selectedValue={data.vehicle_type}
                    option={vehicle_type}
                    title="Vehicle Type"
                    name={"vehicle_type"}
                    handleInputChange={handleInputChange}
                    initialValue={data.vehicle_type}
                  // redlabel="*"
                  />
                </div>
              </div>

              <div className="col-span-6 lg:col-span-4">
                <div className="p-1 flex gap-x-2">
                  <Eselect
                    h={"9"}
                    selectedValue={data.Customer_Type_Broker}
                    option={yesNo}
                    title="Customer Type Broker"
                    name={"Customer_Type_Broker"}
                    handleInputChange={handleInputChange}
                    initialValue={data.Customer_Type_Broker}
                  />
                </div>
              </div>
              <div className="col-span-6 lg:col-span-4  ">
                <div className="p-1">
                  <Ainput
                    value={data.MFG_Year}
                    handleInputChange={handleInputChange}
                    title="MFG Year"
                    name={"MFG_Year"}
                    type="text"
                  />
                </div>
              </div>
              {!tran_id && (
                <div className="col-span-12 lg:col-span-4  ">
                  <div className="p-1 mt-1">
                    <Button
                      variant={"save"}
                      className="uppercase w-full lg:w-fit"
                      onClick={handlesave}
                    >
                      Save Details
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {tran_id && (
        <div className="col-span-12  mt-2 ">
          <div
            className={`rounded-t bg-white dark:bg-dark px-6 py-0.5 col-span-12 ${additonal
              ? ""
              : "shadow rounded p-2 dark:bg-primary dark:bg-opacity-10"
              }`}
            onClick={() => setadditonal(!additonal)}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex">
                <SmallTitle text="Additional Details" />
              </div>
            </div>
          </div>
          {additonal && (
            <div className="grid grid-cols-12 w-full shadow rounded p-2 dark:bg-primary dark:bg-opacity-10">
              <div className="col-span-12 lg:col-span-4">
                <div className="p-1">
                  <Ainput
                    value={data.Booking_Date}
                    handleInputChange={handleInputChange}
                    title="Booking Date"
                    name={"Booking_Date"}
                    type="date"
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="col-span-12 lg:col-span-4  ">
                <div className="p-1">
                  <Ainput
                    value={data.Aadhar_No}
                    handleInputChange={handleInputChange}
                    title="Aadhar No"
                    name={"Aadhar_No"}
                    type="number"
                    redlabel="*"
                  />
                </div>
              </div>
              <div className="col-span-12 lg:col-span-4  ">
                <div className="p-1">
                  <Ainput
                    value={data.PAN_No}
                    handleInputChange={handleInputChange}
                    title="PAN No"
                    name={"PAN_No"}
                    type="text"
                  />
                </div>
              </div>
              <div className="col-span-12 lg:col-span-4  ">
                <div className="p-1">
                  <Ainput
                    value={data.GST_No}
                    handleInputChange={handleInputChange}
                    title="GST No"
                    name={"GST_No"}
                    type="text"
                  />
                </div>
              </div>
              <div className="col-span-12  lg:col-span-4">
                <div className="p-1">
                  <Ainput
                    value={data.Address}
                    handleInputChange={handleInputChange}
                    title="Address"
                    name={"Address"}
                    type="text"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tran_id && (
        <div className="col-span-12  mt-4 ">
          <div className="grid grid-cols-12 w-full  ">
            <div className="col-span-12 text-xs lg:text-sm flex border-b border-body-color dark:bg-primary dark:bg-opacity-10 shadow rounded p-2 gap-x-1 ">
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
            </div>

            <div className="col-span-12 mt-1 p-2 shadow rounded dark:bg-primary dark:bg-opacity-10">
              {activeTab === "Cost Summary" && (
                <div className="grid grid-cols-12 w-full">
                  <div className="col-span-12 lg:col-span-4">
                    <div className="p-1">
                      <Ainput
                        value={data.price}
                        handleInputChange={handleInputChange}
                        title="Vehicle Sale Price"
                        name={"price"}
                        type="number"
                        redlabel="(Ex Showroom)"
                        disabled
                      />
                    </div>
                  </div>
                  {costTypes.map((type) => {
                    const answerYes =
                      selectedCostOptions?.[type.value]?.answer === "Yes";
                    const hasSubtype =
                      !!selectedCostOptions?.[type.value]?.subtype;
                    const hasPrice =
                      answerYes && hasSubtype && selectedPrices[type.value];
                    console.log(selectedCostOptions, "selectedCostOptionssssssssssss")
                    return (
                      <div
                        className="col-span-12 lg:col-span-4"
                        key={type.value}
                      >
                        <div className="p-1">
                          <div className="grid grid-cols-12 gap-2 items-end">
                            {/* Cost Type Dropdown */}
                            <div
                              className={`col-span-12 ${answerYes
                                ? hasPrice
                                  ? "lg:col-span-4"
                                  : "lg:col-span-6"
                                : "lg:col-span-12"
                                }`}
                            >
                              <SelectSearch
                                selectedValue={
                                  selectedCostOptions?.[type.value]?.answer ||
                                  ""
                                }
                                options={yesNo}
                                title={type.label}
                                name={`costType_${type.value}`}
                                handleInputChange={(name, value) =>
                                  handleCostTypeChange(type.value, value)
                                }
                              />
                            </div>

                            {/* Subtype Dropdown */}
                            {answerYes && (
                              <div
                                className={`col-span-12 ${hasPrice ? "lg:col-span-4" : "lg:col-span-6"
                                  }`}
                              >

                                <SelectSearch
                                  selectedValue={
                                    selectedCostOptions?.[type.value]?.subtype || ""
                                  }
                                  options={costSubtypes[type.value] || []} // <-- Yahan sahi array pass kar rahe hain
                                  title="Subtype"
                                  name={`subtype_${type.value}`}
                                  handleInputChange={(name, value) =>
                                    handleSubtypeChange(type.value, value)
                                  }
                                />
                              </div>
                            )}

                            {/* Ainput to show price */}
                            {hasPrice && (
                              <div className="col-span-12 lg:col-span-4">
                                <Ainput
                                  name={`selectedPrice_${type.value}`}
                                  label="Price"
                                  value={`₹ ${selectedPrices[type.value]}`}
                                  readOnly
                                  className="text-right text-green-600 font-medium"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div className="col-span-12 flex justify-center mt-4 ">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold uppercase font-serif text-exit">
                        Total Amount:
                      </p>
                      <p className="font-bold">{totalAmount}</p>
                    </div>
                  </div>
                </div>
              )}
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
                                {Number(data?.price || 0).toFixed(2)}
                              </td>
                            </tr>
                            {costTypes.map((type) => {
                              const selectedOption =
                                selectedCostOptions[type.value];
                              const subtype = selectedOption?.subtype;
                              const price = selectedPrices[type.value];
                              if (
                                selectedOption?.answer === "Yes" &&
                                subtype &&
                                price
                              ) {
                                return (
                                  <tr key={type.value} className="border-t">
                                    <td className="border px-1">
                                      {type.label}
                                    </td>
                                    <td className="border px-1 text-right">
                                      ₹ {parseFloat(price).toFixed(2)}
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



                            {Discount_Master?.map((discountObj) => {
                              const typeName = Object.keys(discountObj)[0]; // "INSURANCE", "RTO", etc.
                              const percentage = discountObj[typeName];

                              console.log('discountObj:', discountObj);
                              console.log('percentage:', percentage);
                              console.log('typeName:', typeName);
                              const typeNameUpper = typeName.toUpperCase();

                              const type = costTypes.find(
                                (t) => getTypeLabel(t.label).toUpperCase() === typeNameUpper
                              );

                              console.log('Matched type:', type);
                              if (!type || type.Misc_Dtl1 === "0") return null;

                              const typeData = data[type.value];

                              console.log('TypeData for', type.value, ':', typeData);

                              if (
                                !typeData ||
                                !typeData.Price1 || selectedCostOptions?.[type.value]?.answer !== "Yes"
                              )
                                return null;

                              const discountAmount =
                                (parseFloat(typeData?.Price1) * percentage) / 100;

                              return (
                                <tr key={typeName}>
                                  <td className="border px-1">
                                    {formatTitle(getTypeLabel(type.label))} Discount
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
                                {Discount_Master.reduce(
                                  (total, discountObj) => {
                                    const typeName =
                                      Object.keys(discountObj)[0];
                                    const percentage = discountObj[typeName];

                                    const type = costTypes.find(
                                      (t) =>
                                        getTypeLabel(t.label).toUpperCase() ===
                                        typeName
                                    );

                                    // ✅ Skip if not found or if Misc_Dtl1 === "0"
                                    if (!type || type.Misc_Dtl1 === "0")
                                      return total;

                                    const typeData = data[type.value];
                                    if (
                                      !typeData ||
                                      !typeData.Price1 || selectedCostOptions?.[type.value]?.answer !== "Yes"
                                    )
                                      return total;

                                    return (
                                      total +
                                      (parseFloat(typeData?.Price1) *
                                        percentage) /
                                      100
                                    );
                                  },
                                  0
                                ).toFixed(2)}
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
                                  value={data?.Dise_Amt || ""}
                                  name="Dise_Amt"
                                  onChange={(e) =>
                                    handleInputChange(
                                      "Dise_Amt",
                                      e.target.value
                                    )
                                  }
                                  className="flex h-9 w-full rounded-md dark:bg-input bg-off px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                />
                                <span className="text-xs text-gray-500 self-center">
                                  (Max: {totalAvailableDiscount?.toFixed(2)})
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className="border px-1 font-semibold"></td>
                              <td className="border p-1 font-semibold text-right flex gap-x-1">
                                <div className="flex gap-x-2">
                                  <Button
                                    variant={"update"}
                                    onClick={handleUpdate}
                                    className="uppercase text-sm"

                                  >
                                    Update & Print
                                  </Button>
                                  <Button
                                    variant={"save"}
                                    onClick={SendWhatsApp}
                                    className="uppercase text-sm"

                                  >
                                    {" "}
                                    Send whatsApp
                                  </Button>
                                  <Button
                                    variant={"outline"}
                                    onClick={SendEmail}
                                    className="uppercase text-sm"

                                  >
                                    Send Email
                                  </Button>
                                </div>
                              </td>
                            </tr>

                            {/* <tr>
                              <td className="border px-1 font-semibold">
                                After Discount Amount{" "}
                                <span className="text-exit"></span>
                              </td>
                              <td className="border px-1 font-semibold text-right">
                                {afterDiscountAmount}
                              </td>
                            </tr> */}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <HashloaderComponent isLoading={isClicked} />
    </section>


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
              {data?.Customer_Name || " "} {/* Fallback to space if empty */}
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
              {new Date().toLocaleDateString("en-GB")}
              {/* {data.Booking_Date
                ? new Date(data.Booking_Date).toLocaleDateString("en-GB")
                :  new Date().toLocaleDateString("en-GB") }   */}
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
              {data?.Address || " "} {/* Fallback to space if empty */}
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
              {data?.Mobile_No || " "} {/* Fallback to space if empty */}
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
              {data?.Address || " "} {/* Fallback to space if empty */}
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
                  {Number(data?.price || "0.00").toFixed(2)}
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



              {costTypes?.map((type: any) => {
                const typeData = data[type.value];

                // ✅ Skip if: YESNOTYPE !== "1", missing Price1, or Misc_Dtl1 === "0"
                if (
                  typeData?.YESNOTYPE === "1" &&
                  typeData?.Price1 &&
                  type.Misc_Dtl1 !== "0"
                ) {
                  return (
                    <tr key={type.value}>
                      <td style={{ border: "1px solid #000", padding: "4px" }}>
                        {formatTitle(getTypeLabel(type.label))}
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
                  -{Number(data?.Dise_Amt || "0.00").toFixed(2)}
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
          <div className="col-span-6 flex border-b border-dotted">{data?.Customer_Name}</div>
          <div className="col-span-2 flex justify-end ">Date:</div>
          <div className="col-span-2 flex justify-end border-b border-dotted"> {new Date().toLocaleDateString("en-GB")}</div>

          <div className="col-span-2 flex">Address</div>
          <div className="col-span-10 flex border-b border-dotted">{data?.Address}</div>
          <div className="col-span-2 flex">Phone</div>
          <div className="col-span-2 flex border-b border-dotted"> {data?.Mobile_No}</div>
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
                      {Number(data?.price || "0.00").toFixed(2)}{" "}
                    </td>
                  </tr>

                  {costTypes?.map((type: any) => {
                    const typeData = data[type.value];

                    // ✅ Skip if: YESNOTYPE !== "1", missing Price1, or Misc_Dtl1 === "0"
                    if (
                      // typeData?.YESNOTYPE === "1" &&
                      typeData?.Price1 &&
                      type.Misc_Dtl1 !== "0" && selectedCostOptions?.[type.value]?.answer == "Yes"
                    ) {
                      return (
                        <tr key={type.value}>
                          <td className="border px-1">
                            {formatTitle(getTypeLabel(type.label))}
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
                      -{Number(data?.Dise_Amt || "0.00").toFixed(2)}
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

  </>
  );
}



export default DealSheet;
