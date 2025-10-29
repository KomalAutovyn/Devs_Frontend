"use client";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState, useRef } from "react";
import DataTable from "@/components/Templates/reactTable";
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
import ATextArea from "@/components/atoms/textArea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FcCheckmark } from "react-icons/fc";
import XsTitle from "@/components/atoms/xsTitle";
import LottieAnimation from "@/components/atoms/LottieAnimation";
import { useFormData } from "../Context/FormDataContext";
import TableComponent from "../table";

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

interface RowData {
  PART_NO: String;
  ORDER_NO: String;
  ORDER_DATE: String;
  DMS_ORDER_STATUS: String;
  STATUS_DATE: String;
}

export default function Page() {
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const UTDID = searchParams.get("UTD");
  // const [tabledata, setTabledata] = useState([]);
  const { formData, setFormData } = useFormData();

  const [errors, setErrors] = useState({});

  const columnsstatus = [
    { Header: "Order No.", accessor: "DMS_Order_No" },
    { Header: "Job Card No.", accessor: "Job_Card_No" },
    { Header: "Location", accessor: "DMS_Loc" },
    { Header: "Date", accessor: "Order_NewDate" }, // Custom cell renderer
    { Header: "Part No.", accessor: "Part_No" },
    { Header: "Description", accessor: "Part_Desc" },
    { Header: "Quantity", accessor: "Requested_Qty" },
    { Header: "Status", accessor: "detail" },
  ];

  const { toast } = useToast();

  const [insComp, setinsComp] = useState([]);
  const [ModlGrp, setModlGrp] = useState([]);
  const [ModlName, setModlName] = useState([]);
  const [windowshow1, setWindowshow1] = useState(false);
  const [windowshow2, setWindowshow2] = useState(false);
  const [windowshow3, setWindowshow3] = useState(false);
  const [sign1, setSign1] = useState("+");
  const [sign2, setSign2] = useState("+");
  const [sign3, setSign3] = useState("+");
  const [orderstatus, setOrderstatus] = useState([]);
  const [lastdataimprtdata, setLastdataimprtdata] = useState();
  const [isClicked, setIsClicked] = useState(false);
  const [GUID, setGUID] = useState(null);
  const [UTD, setUTD] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [options1, setOptions1] = useState([]);
  const [tableData, setTableData] = useState(formData?.POT_CUST_DTL || []);

  const [tableData1, setTableData1] = useState(formData?.COPYDTL || []);

  const validateEmail = (value: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const validateMobile = (value: any) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const handleInputChange = (name: any, value: any) => {
    let isValid = true;
    let errorMessage = "";
    // Limit input to 10 digits for mobile
    if (name === "MOBILE" && value.length > 10) {
      value = value.slice(0, 10); // Truncate to 10 digits
    }

    if (!value?.trim()) {
      isValid = true;
    } else if (name === "MOBILE") {
      isValid = validateMobile(value);
      if (!isValid) {
        errorMessage = "Invalid Mobile";
        setErrors((prevData) => ({
          ...prevData,
          [name]: errorMessage,
        }));
      } else {
        // Clear error message if valid
        setErrors((prevData) => ({
          ...prevData,
          [name]: "",
        }));
      }
    } else if (name === "EMAIL") {
      isValid = validateEmail(value);
      if (!isValid) {
        errorMessage = "Invalid email format.";
        setErrors((prevData) => ({
          ...prevData,
          [name]: errorMessage,
        }));
      } else {
        // Clear error message if valid
        setErrors((prevData) => ({
          ...prevData,
          [name]: "",
        }));
      }
    }

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (!isValid) {
      console.error(errorMessage); // Display the error message
    }
  };

  const PRIORITY = [
    { value: "1", label: "Low" },
    { value: "2", label: "Medium" },
    { value: "3", label: "High" },
  ];

  const windowbutton1 = () => {
    setWindowshow1(!windowshow1);
    if (windowshow1 == false) {
      setSign1("-");
    } else {
      setSign1("+");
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

  const windowbutton2 = () => {
    setWindowshow2(!windowshow2);
    if (windowshow2 == false) {
      setSign2("-");
    } else {
      setSign2("+");
    }
  };

  useEffect(() => {
    fetchData();
    masterdata();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/FindMasterBodyShop`,
        {
          LOC_CODE: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "response");
      setModlGrp(response.data?.data?.ModlGrp);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Axios error:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    }
  };

  const masterdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pot_cust/inventoryitem`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "result.data.ItemNames");
      setOptions1(result.data.Result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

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
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    fetchModlName();
  }, [formData.MOD_GRP]);

  // else if (!formData.PART_DESC) {
  //     showSideAlert("Part Description is mandatory. Please fill it out.", "warning");
  //     return;
  // }
  const handlesave = async () => {
    if (!formData.VEHREGNO) {
      showSideAlert(
        "Vehicle Registration No. is mandatory. Please fill it out.",
        "warning"
      );
      return;
    } else if (!formData.CHASS_NO) {
      showSideAlert("Chassis No. is mandatory. Please fill it out.", "warning");
      return;
    } else if (!formData.MOD_GRP) {
      showSideAlert("Model Group is mandatory. Please fill it out.", "warning");
      return;
    } else if (!formData.MOD_NAME) {
      showSideAlert("Model Name is mandatory. Please fill it out.", "warning");
      return;
    } else if (!formData.CUST_NAME) {
      showSideAlert(
        "Customer Name is mandatory. Please fill it out.",
        "warning"
      );
      return;
    } else if (!formData.MOBILE) {
      showSideAlert("Mobile No. is mandatory. Please fill it out.", "warning");
      return;
    }
    // else if (!formData.CUST_ADV_PYMT) {
    //     showSideAlert("Customer Advance Payment is mandatory. Please fill it out.", "warning");
    //     return;
    // }
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pot_cust/savepotcust`,
        { formData },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // console.log(response, "savepotcust");
      refresh();
      router.replace("/autovyn/service/Customer_Part_View");
      setTableData([]);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Data Save successfully.",
      });
    } catch (error) {
      console.log(error, "error");
    }
  };

  const updateapi = async () => {
    if (!formData.VEHREGNO) {
      showSideAlert(
        "Vehicle Registration No. is mandatory. Please fill it out.",
        "warning"
      );
      return;
    } else if (!formData.CHASS_NO) {
      showSideAlert("Chassis No. is mandatory. Please fill it out.", "warning");
      return;
    } else if (!formData.MOD_GRP) {
      showSideAlert("Model Group is mandatory. Please fill it out.", "warning");
      return;
    } else if (!formData.MOD_NAME) {
      showSideAlert("Model Name is mandatory. Please fill it out.", "warning");
      return;
    } else if (!formData.CUST_NAME) {
      showSideAlert(
        "Customer Name is mandatory. Please fill it out.",
        "warning"
      );
      return;
    } else if (!formData.MOBILE) {
      showSideAlert("Mobile No. is mandatory. Please fill it out.", "warning");
      return;
    }
    //  else if (!formData.CUST_ADV_PYMT) {
    //     showSideAlert("Customer Advance Payment is mandatory. Please fill it out.", "warning");
    //     return;
    // }
    formData.POT_CUST_DTL.forEach((item) => {
      if (!item.Part_No) {
        item.Order_Issue_Date = null;
        item.Issue_Time = null;
      }
    });
    // const newItems = formData.COPYDTL.filter(copyItem =>
    //     !formData.POT_CUST_DTL.some(potItem =>
    //         potItem.TRAN_ID === copyItem.TRAN_ID &&
    //         potItem.Part_No === copyItem.Part_No &&
    //         potItem.tran_type === copyItem.tran_type
    //     )
    // );

    // Merge new items into POT_CUST_DTL
    // formData.POT_CUST_DTL = [...formData.POT_CUST_DTL, ...newItems];

    // console.log(formData.POT_CUST_DTL, "Updated POT_CUST_DTL");

    const filteredData = formData?.POT_CUST_DTL?.filter(
      (item) =>
        item.Order_Issue_Date == null &&
        item.Order_Req_Date != "" &&
        item.Issue_Time == null &&
        item.Req_Time != "" &&
        item.Adv_Part_Req != "" &&
        item.Qty_Order != "" &&
        item.export_type == null
    );
    setFormData((prevData) => ({
      ...prevData,
      POT_CUST_DTL: filteredData, // Ensure POT_CUST_DTL is updated even if no match
    }));
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pot_cust/updatepotcust`,
        {
          formData,
          filteredData,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      refresh();
      router.replace("/autovyn/service/Customer_Part_View");
      setTableData([]);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Data update successfully.",
      });
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updatespm = async () => {
    console.log(formData, "formData");
    const invalidItems = formData.COPYDTL.filter((item) => {
      const qtyOrder = parseFloat(item.Qty_Order); // Convert Qty_Order to number
      const qtyIssue = parseFloat(item.Qty_Issue); // Convert Qty_Issue to number
      const spmOrderQty = parseFloat(item.Spm_Order_Qty); // Convert Spm_Order_Qty to number

      // Check if Qty_Issue or Spm_Order_Qty is greater than Qty_Order
      return qtyIssue > qtyOrder || spmOrderQty > qtyOrder;
    });

    if (invalidItems.length > 0) {
      let errorMessage = "";
      invalidItems.forEach((item) => {
        const qtyOrder = parseFloat(item.Qty_Order); // Convert to number for logging
        const qtyIssue = parseFloat(item.Qty_Issue); // Convert to number for logging
        const spmOrderQty = parseFloat(item.Spm_Order_Qty); // Convert to number for logging

        if (qtyIssue > qtyOrder) {
          errorMessage += `Issue Quantity (${qtyIssue}) is greater than Order Quantity (${qtyOrder}) for Advisor Part Request: ${item.Adv_Part_Req}\n`;
        }

        if (spmOrderQty > qtyOrder) {
          errorMessage += `Order Quantity (${spmOrderQty}) is greater than Request Quantity (${qtyOrder}) for Advisor Part Request: ${item.Adv_Part_Req}\n`;
        }
      });

      Swal.fire({
        icon: "error",
        title: "Invalid Data",
        text: errorMessage.trim(), // Pass the error message to Swal
      });

      // Stop the loading state
      return; // Exit the function if validation fails
    }

    const orderStatusInvalidItems = formData.COPYDTL.filter((item) => {
      const orderStatus = item.Order_Status;
      return (
        orderStatus === "4" &&
        (!item.Order_Date || !item.Dms_Order_No || !item.Spm_Order_Qty)
      );
    });

    if (orderStatusInvalidItems.length > 0) {
      let errorMessage = "";
      orderStatusInvalidItems.forEach((item) => {
        errorMessage += ` Please Fill Out the Order Qty , Dms Order No and Order Date for the Part Request ${item.Adv_Part_Req}.\n`;
      });
      console.log("fooo", formData);
      Swal.fire({
        icon: "error",
        title: "Missing Fields",
        text: errorMessage, // Pass the error message to Swal
      });
      console.log("fooo", formData);
      return; // Exit the function if validation fails
    }

    // Check if 'Part No' is missing in any row and set Issue_Date and Issue_Time to null if true
    formData.COPYDTL.forEach((item) => {
      if (!item.Part_No) {
        // Check if Part No is missing
        item.Order_Issue_Date = null;
        item.Issue_Time = null;
      }
    });

    formData.COPYDTL.forEach((item) => {
      if (item.Qty_Issue && item.export_type == 1) {
        // Check if Part No is missing
        item.export_type = 6;
      }
      if (!item.Qty_Issue && item.export_type == 1) {
        // Check if Part No is missing
        item.export_type = 1;
      }
    });

    const missingFieldsItems = formData.COPYDTL.filter((item) => {
      // If Part_No is filled but required fields are missing, mark as incomplete
      return (
        (item.Part_No &&
          ((!item.Qty_Issue && !item.Spm_Order_Qty) ||
            !item.Mrp ||
            !item.Order_Status)) ||
        // If any of these fields are filled but Part_No is missing, mark as incomplete
        ((item.Qty_Issue ||
          item.Spm_Order_Qty ||
          item.Mrp ||
          item.Order_Status) &&
          !item.Part_No)
      );
    });

    if (missingFieldsItems.length > 0) {
      let errorMessage = "";
      missingFieldsItems.forEach((item) => {
        errorMessage += ` ${item.Adv_Part_Req} Part requires Part No, either Qty Issue or Spm_Order_Qty, Mrp, and Order_Status.`;
      });

      Swal.fire({
        icon: "error",
        title: "Incomplete Data",
        text: errorMessage,
      });
      return;
    }

    console.log(formData);
    setIsLoading(true);
    try {
      // Proceed with the axios request if all validations pass
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pot_cust/updatespm`,
        {
          formData,
          user: user?.name,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      refresh();
      router.replace("/autovyn/service/Customer_Part_View");
      setTableData([]);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Data updated successfully.",
      });
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false); // Stop loading after API call completes
    }
  };

  const refresh = () => {
    setTableData1([]);
    setTableData([]);
    setFormData({
      UTD: "",
      flag: false,
      adv_name: user?.name,
      POT_CUST_DTL: [],
      COPYDTL: [],
      TRAN_ID: "",
      VEHREGNO: "",
      CHASS_NO: "",
      MOD_GRP: "",
      MOD_NAME: "",
      CUST_NAME: "",
      MOBILE: "",
      EMAIL: "",
      PART_DESC: "",
      QTY: "",
      PRIORITY: "",
      CUST_ADV_PYMT: "",
      EXP_DELV_DATE: "",
      PART_NO: "",
      DMS_PART_NO: "",
      DMS_PART_DATE: "",
      ORDER_STATUS: "",
      LAST_STATUS_UP_ON: "",
      Created_by: user?.name,
      Id: user?.id,
      LOC_CODE: user?.branch,
    });
  };

  useEffect(() => {
    if (formData.adv_name == null) {
      setFormData((prevData: any) => ({
        ...prevData,
        adv_name: user?.name,
        Created_by: user?.name,
        Id: user?.id,
      }));
    }
  }, []);

  useEffect(() => {
    console.log(formData, "formData");

    const updatedTableData = tableData1.map((item) => {
      const formattedDate = new Date();
      const formattedOrderIssueDate =
        item.Order_Issue_Date || formattedDate.toISOString().split("T")[0]; // "yyyy-MM-dd" format
      const formattedOrderReqDate =
        item.Order_Req_Date || formattedDate.toISOString().split("T")[0]; // "yyyy-MM-dd" format
      const formattedTime =
        item.Issue_Time ||
        formattedDate.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        }); // "HH:mm" format
      const formattedReqTime = item.Req_Time || formattedTime; // Default to formattedTime if Req_Time is null or undefined

      // Check if any of the dates or times are null or undefined, and update them if necessary
      if (
        !item.Order_Issue_Date ||
        !item.Order_Req_Date ||
        !item.Issue_Time ||
        !item.Req_Time
      ) {
        return {
          ...item,
          Order_Issue_Date: formattedOrderIssueDate,
          Order_Req_Date: formattedOrderReqDate,
          Issue_Time: formattedTime,
          Req_Time: formattedReqTime,
        };
      }

      return item; // Return the item as is if no update is needed
    });

    if (JSON.stringify(updatedTableData) !== JSON.stringify(tableData1)) {
      setTableData1(updatedTableData); // Update tableData only if there is a change
    }

    setFormData((prevData) => ({
      ...prevData,
      COPYDTL: updatedTableData,
    }));
  }, [tableData1]);

  useEffect(() => {
    console.log(formData, "formData");
    const updatedTableData = tableData.map((item) => {
      const formattedDate = new Date();
      const formattedOrderIssueDate =
        item.Order_Issue_Date || formattedDate.toISOString().split("T")[0]; // "yyyy-MM-dd" format
      const formattedOrderReqDate =
        item.Order_Req_Date || formattedDate.toISOString().split("T")[0]; // "yyyy-MM-dd" format
      const formattedTime =
        item.Issue_Time ||
        formattedDate.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        }); // "HH:mm" format
      const formattedReqTime = item.Req_Time || formattedTime; // Default to formattedTime if Req_Time is null or undefined

      // Check if any of the dates or times are null or undefined, and update them if necessary
      if (
        !item.Order_Issue_Date ||
        !item.Order_Req_Date ||
        !item.Issue_Time ||
        !item.Req_Time
      ) {
        return {
          ...item,
          Order_Issue_Date: formattedOrderIssueDate,
          Order_Req_Date: formattedOrderReqDate,
          Issue_Time: formattedTime,
          Req_Time: formattedReqTime,
        };
      }

      return item; // Return the item as is if no update is needed
    });

    if (JSON.stringify(updatedTableData) !== JSON.stringify(tableData)) {
      setTableData(updatedTableData); // Update tableData only if there is a change
    }

    setFormData((prevData) => ({
      ...prevData,
      POT_CUST_DTL: updatedTableData,
    }));
  }, [tableData]);

  const columnsShow1 = [
    "Advisor Part Request",
    "Part Number",
    "Part Description",
    "Request Qty",
    "Order Status",
    "Qty Issue",
    "Order Qty",
    "Mrp",
    "Dms Order No",
    "Order Date",
    "Order Req Date",
    "Req_Time",
    "Order Issue Date",
    "Issue Time",
  ];

  const columns1 = [
    "Adv_Part_Req",
    "Part_No",
    "Part_Desc",
    "Qty_Order",
    "Order_Status",
    "Qty_Issue",
    "Spm_Order_Qty",
    "Mrp",
    "Dms_Order_No",
    "Order_Date",
    "Order_Req_Date",
    "Req_Time",
    "Order_Issue_Date",
    "Issue_Time",
  ];

  const optionstatus = [
    { value: "1", label: "Arrange from Branch" },
    { value: "2", label: "Arrange from warehouse" },
    { value: "3", label: "Arrange from CO dealer" },
    { value: "4", label: "Maruti Order" },
  ];

  const a = {};
  a["Part_No"] = options1;

  a["Order_Status"] = optionstatus;

  const constraints1 = {
    Adv_Part_Req: { type: "TEXT", disabled: true, width: "w-60" },
    Part_No: {
      type: "Select",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
      width: "w-96",
    },
    Part_Desc: {
      type: "text",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
      width: "w-72",
    },
    Qty_Order: { type: "NUMBER", disabled: true, width: "w-32" },
    Order_Status: {
      type: "Select",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
      width: "w-52",
    },
    Qty_Issue: {
      type: "NUMBER",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
      width: "w-32",
    },
    Spm_Order_Qty: {
      type: "NUMBER",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
      width: "w-32",
    },
    Mrp: {
      type: "NUMBER",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
      width: "w-32",
    },
    Dms_Order_No: {
      type: "text",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
    },
    Order_Date: {
      type: "DATE",
      disabled: user?.role1?.includes("6.1.2") ? false : true,
    },
    Order_Req_Date: { type: "DATE", disabled: true },
    Req_Time: { type: "Time", disabled: true },
    Order_Issue_Date: { type: "DATE", disabled: true },
    Issue_Time: { type: "Time", disabled: true },
  };

  const columnsShow = [
    "Order Request Date",
    "Req Time",
    "Adv. Part Request",
    "Request Qty",
    "Qty Issue",
  ];

  const columns = [
    "Order_Req_Date",
    "Req_Time",
    "Adv_Part_Req",
    "Qty_Order",
    "Qty_Issue",
  ];

  const constraints = {
    Order_Req_Date: { type: "DATE", disabled: true },
    Req_Time: { type: "Time", disabled: true },
    Adv_Part_Req: {
      type: "TEXT",
      max: 30,
      disabled: user?.role1?.includes("6.1.1") ? false : true,
    },
    Qty_Order: {
      type: "NUMBER",
      max: 30,
      disabled: user?.role1?.includes("6.1.1") ? false : true,
    },
    Qty_Issue: { type: "NUMBER", disabled: true },
  };

  const router = useRouter();
  const back = () => {
    history.back()
  };

  // useEffect(()=>{
  //     orderstaus()
  // },[formData?.VEHREGNO])

  const orderstaus = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/bodyshop/BodyShopOrderCheck`,
        {
          reg_no: formData?.VEHREGNO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const jobcardno = response.data.Holdup_JobCard_No;
      const tabledata = response.data.details;
      const newArray = tabledata.map((obj) => ({
        ...obj,
        Job_Card_No: jobcardno,
      }));

      console.log(newArray, "newArraynewArraynewArray");
      setOrderstatus(newArray);

      setLastdataimprtdata(response.data.Created_date?.split("T")[0]);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Please Check the Status in Order Status",
      });
    } catch (error) {
      console.log(error, "error");
      Swal.fire({
        icon: "info",
        title: "info!",
        text: "Please Fill Valid Registration No.",
      });
    }
  };

  // function filterCopyDtl() {
  //     if (!formData.COPYDTL) {
  //         console.error("COPYDTL not found in formData.");
  //         return [];
  //     }
  // const a= formData.COPYDTL.filter(item => item.export_type === "1" && item.tran_type === 2);
  // console.log(a,"aaaaaaaaaaa")
  // }

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-12">
        <div className="p-2">
          <div className="animate-pulse-2s rounded-t bg-white dark:bg-dark mb-0 px-6 w-full">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="flex items-center gap-2 uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                <FaTools className="" />
                customer part order tracking
              </h1>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  variant={"update"}
                  onClick={handlesave}
                  disabled={formData.flag}
                >
                  Save
                </Button>
                <Button variant={"save"} onClick={refresh}>
                  refresh
                </Button>
                <Button variant={"print"} onClick={back}>
                  Back
                </Button>
                {/*
      <Button variant={"print"} onClick={showapi11}>
        check
      </Button>  
      */}
              </div>
            </div>
          </div>
          <div className="col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow animate-pulse-1s">
            <div className="w-full  p-2">
              <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                <div className="col-span-12 md:col-span-3 flex justify-between">
                  <div className="p-1">
                    <Ainput
                      title={"Vehicle Registration No."}
                      type={"text"}
                      name={"VEHREGNO"}
                      value={formData.VEHREGNO}
                      handleInputChange={handleInputChange}
                      redlabel="*"
                      required={true}
                      // disabled={!user?.role1?.includes('6.1.1')}
                    />
                  </div>
                  <div className="mt-7">
                    <button
                      className="bg-primary rounded px-2 text-white py-1 font-bold uppercase rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-0.5 shadow-lg hover:shadow-darkshadow"
                      onClick={orderstaus}
                    >
                      View Status
                    </button>
                  </div>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="p-1">
                    <Ainput
                      title={"Chassis No."}
                      type={"text"}
                      name={"CHASS_NO"}
                      value={formData.CHASS_NO}
                      handleInputChange={handleInputChange}
                      redlabel="*"
                      required={true}
                      disabled={!user?.role1?.includes("6.1.1")}
                    />
                  </div>
                </div>

                <div className="col-span-12 md:col-span-3">
                  <div className="p-1">
                    <Eselect
                      title={"Model Group"}
                      name={"MOD_GRP"}
                      option={ModlGrp}
                      initialValue={formData.MOD_GRP?.toString()}
                      handleInputChange={handleInputChange}
                      h={9}
                      redlabel="*"
                      disabled={!user?.role1?.includes("6.1.1")}
                      required={true}
                    />
                  </div>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="p-1">
                    <Eselect
                      title={"Model Name"}
                      name={"MOD_NAME"}
                      option={ModlName}
                      h={9}
                      initialValue={formData.MOD_NAME?.toString()}
                      handleInputChange={handleInputChange}
                      redlabel="*"
                      disabled={!user?.role1?.includes("6.1.1")}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 ">
            <p className="block uppercase  bg-white dark:bg-dark  text-sm font-bold mb-1 p-1 h-9">
              {""}
              Customer Details
            </p>
            {/* {windowshow && ( */}
            <div className="animate-pulse-1s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
              <div className="w-full  p-2">
                <div className="grid grid-cols-12   gap-2">
                  <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Customer Name"}
                        type={"text"}
                        name={"CUST_NAME"}
                        value={formData.CUST_NAME}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                        required={true}
                        disabled={!user?.role1?.includes("6.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Mobile No."}
                        type={"number"}
                        name={"MOBILE"}
                        value={formData.MOBILE}
                        handleInputChange={handleInputChange}
                        redlabel="*"
                        max={10}
                        disabled={!user?.role1?.includes("6.1.1")}
                        onChange={(e) =>
                          handleInputChange("MOBILE", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Email-ID"}
                        type={"text"}
                        name={"EMAIL"}
                        value={formData.EMAIL}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1?.includes("6.1.1")}
                        onChange={(e) =>
                          handleInputChange("EMAIL", e.target.value)
                        }
                        errorMessage={
                          errors.EMAIL ? "Invalid Email Address" : ""
                        }
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="p-1 ">
                      <Eselect
                        title={"Priority"}
                        name={"PRIORITY"}
                        option={PRIORITY}
                        initialValue={formData.PRIORITY?.toString()}
                        handleInputChange={handleInputChange}
                        h={9}
                        disabled={!user?.role1?.includes("6.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="p-1 ">
                      <Ainput
                        title={"Advisor Name"}
                        type={"text"}
                        name={"adv_name"}
                        value={formData?.adv_name}
                        disabled
                        handleInputChange={handleInputChange}
                        required={true}
                      />
                    </div>
                  </div>

                  {/* 
                                    <div className="col-span-12 lg:col-span-6 md:col-span-12">
                                        <div className="p-1">
                                            <Ainput
                                                title={"Part Description (Comma-separated Multipal Part No.)"}
                                                type={"text"}
                                                name={"PART_DESC"}
                                                value={formData.PART_DESC}
                                                handleInputChange={handleInputChange}
                                                redlabel="*"
                                            />
                                        </div>
                                    </div> */}

                  <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Customer Advance Payment"}
                        type={"number"}
                        name={"CUST_ADV_PYMT"}
                        value={formData.CUST_ADV_PYMT}
                        handleInputChange={handleInputChange}
                        required={true}
                        // redlabel="*"
                        disabled={!user?.role1?.includes("6.1.1")}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <div className="p-1">
                      <Ainput
                        title={"Expected Delivery Date"}
                        type={"date"}
                        name={"EXP_DELV_DATE"}
                        value={formData.EXP_DELV_DATE?.split("T")[0]}
                        handleInputChange={handleInputChange}
                        disabled={!user?.role1?.includes("6.1.1")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* )} */}
          </div>
          <div className="col-span-12 shadow rounded-lg mt-1  dark:bg-primary dark:bg-opacity-10 ">
            <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
              <EButton
                variant={"save"}
                onClick={windowbutton1}
                className="mr-2"
              >
                {sign1}
              </EButton>{" "}
              {""}
              Advisor Part Request
            </p>
            {windowshow1 && (
              <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                <div className="w-full  p-2">
                  <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                    <div className="p-2 -mt-2  col-span-12 shadow rounded-lg dark:bg-primary dark:bg-opacity-10">
                      <div className="col-span-12 flex mb-1 ">
                        <SmallTitle text="" />{" "}
                        <Button
                          variant={"save"}
                          onClick={updateapi}
                          disabled={
                            formData.flag == false
                              ? true
                              : !user?.role1?.includes("6.1.1")
                              ? true
                              : formData.flag == true
                              ? false
                              : false
                          }
                        >
                          Update
                        </Button>
                      </div>
                      <div className="col-span-12 w-full h-full -mb-10  bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
                        <TableComponent
                          columns={columns}
                          tableData={tableData}
                          setTableData={setTableData}
                          constraints={constraints}
                          columnsShow={columnsShow}
                          addrowbutton="true"
                          saveflag={formData?.flag}
                          disabledProp={
                            user?.role1?.includes("6.1.1") ? false : true
                          }
                        />
                      </div>
                    </div>

                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1 mt-6"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="col-span-12 shadow rounded-lg mt-1  dark:bg-primary dark:bg-opacity-10 ">
            <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
              <EButton
                variant={"save"}
                onClick={windowbutton2}
                className="mr-2"
              >
                {sign2}
              </EButton>{" "}
              {""}
              SPM Manager
            </p>
            {windowshow2 && (
              <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                <div className="w-full  p-2">
                  <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                    <div className="p-2 -mt-2  col-span-12 shadow rounded-lg dark:bg-primary dark:bg-opacity-10">
                      <div className="col-span-12 flex mb-1 ">
                        <SmallTitle text="" />{" "}
                        <Button
                          variant={"save"}
                          onClick={updatespm}
                          disabled={
                            formData.flag == false
                              ? true
                              : !user?.role1?.includes("6.1.2")
                              ? true
                              : formData.flag == true
                              ? false
                              : false
                          }
                        >
                          Update
                        </Button>
                      </div>
                      <div className="col-span-12 w-full h-[500px] -mb-10  bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
                        <TableComponent
                          columns={columns1}
                          tableData={tableData1}
                          setTableData={setTableData1}
                          constraints={constraints1}
                          columnsShow={columnsShow1}
                          DropDownOp={a}
                          addrowbutton="fales"
                          disabledProp={
                            user?.role1?.includes("6.1.2") ? false : true
                          }
                          // DropDownOp={b}
                        />
                      </div>
                    </div>

                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1 mt-6"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 ">
            <p className="block uppercase rounded-lg  bg-white dark:bg-dark  text-xs font-bold mb-1 p-1">
              <EButton
                variant={"save"}
                onClick={windowbutton3}
                className="mr-2"
              >
                {sign3}
              </EButton>{" "}
              {""}
              Order Status
            </p>
            {windowshow3 && (
              <div className="animate-pulse-2s col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow">
                <div className="w-full  p-2">
                  <div className="grid grid-cols-12 md:grid-cols-12 gap-2">
                    <div className="lg:col-span-3 md:col-span-6 col-span-6 text-xs mt-3 px-6 font-bold flex lg:text-base">
                      Last Data Import Date :
                    </div>
                    <div className="lg:col-span-3 md:col-span-6 col-span-6 px-6 font-bold flex">
                      <Ainput type="date" value={lastdataimprtdata}></Ainput>
                    </div>
                    <div className="col-span-12">
                      <DataTable
                        columns={columnsstatus}
                        data={orderstatus}
                        onRowDoubleClick={() => {
                          console.log("helllo");
                        }}
                        filterPosition="FilterData"
                        numericFilterColumns={[]}
                      ></DataTable>
                    </div>

                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"Order Status"}
                          type={"text"}
                          disabled={true}
                          name={"ORDER_STATUS"}
                          value={formData.ORDER_STATUS}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-3">
                      <div className="p-1">
                        <Ainput
                          title={"Last Status Updated On"}
                          type={"date"}
                          disabled={true}
                          name={"LAST_STATUS_UP_ON"}
                          value={formData.LAST_STATUS_UP_ON}
                          handleInputChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </main>
  );
}
