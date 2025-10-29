"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "../_BookingTable";
import axios from "axios";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SelectSearch from "@/components/atoms/Select";
import FileViewer from "@/components/atoms/Fileviewer";
import { MdDelete } from "react-icons/md";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
import Image from "next/image";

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
const RemarkOption = [
  { label: "Loan Rejected", value: "Loan Rejected" },
  { label: "Family problem", value: "Family problem" },
  { label: "Buying other company car", value: "Buying other company car" },
  { label: "Waiting period is too long", value: "Waiting period is too long" },
  { label: "Plan cancelled", value: "Plan cancelled" },
  { label: "Purchased from Co-dealer", value: "Purchased from Co-dealer" },
  { label: "Others", value: "Others" },
];

const columns1 = [
  { Header: "Sr No", accessor: "UTD" },
  { Header: "Cancel Booking Id", accessor: "Trans_ID" },
  {
    Header: "Cancel Date",
    accessor: "Trans_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Model Variant", accessor: "Modl_Name" },
  { Header: "Dms Booking Amt.", accessor: "TAXABLE_VALUE" },
  { Header: "Requested Amt.", accessor: "Final_Amount" },
  { Header: "Approved Amt.", accessor: "Approved_Amt" },
  { Header: "Customer Name", accessor: "Cust_Name" },
  { Header: "Branch", accessor: "godw_name" },
  {
    Header: "Refund Id",
    accessor: "Refund_id",
  },
  {
    Header: "Accounts",
    accessor: "apr1_name",
    Cell: ({ row }) => (
      <div
        className={` ${row.original.apr1_name ? "border-2 p-1" : ""}  ${
          row.original.Appr_1_Stat == 1
            ? "border-save"
            : row.original.Appr_1_Stat == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row.original.apr1_name}
      </div>
    ),
  },
  {
    Header: "Approver 2",
    accessor: "apr2_name",
    Cell: ({ row }) => (
      <div
        className={` ${row.original.apr2_name ? "border-2 p-1" : ""}   ${
          row.original.Appr_2_Stat == 1
            ? "border-save"
            : row.original.Appr_2_Stat == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row.original.apr2_name}
      </div>
    ),
  },
  {
    Header: "Approver 3",
    accessor: "apr3_name",
    Cell: ({ row }) => (
      <div
        className={` ${row.original.apr3_name ? "border-2 p-1" : ""}  ${
          row.original.Appr_3_Stat == 1
            ? "border-save"
            : row.original.Appr_3_Stat == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row.original.apr3_name}
      </div>
    ),
  },
];

interface OrderBooking {
  UTD: number | null;
  Trans_ID: string | null;
  Trans_Date: string | null; // ISO 8601 date string
  Trans_Ref_Date: string | null; // ISO 8601 date string
  Variant_CD: string | null;
  ECOLOR_CD: string | null;
  Cust_Name: string | null;
  Team_Head: string | null;
  Loc_Cd: string | null;
  Godown_Code: number | null;
  EXECUTIVE: string | null;
  godw_name: string | null;
  TAXABLE_VALUE: number | null;
  Modl_Name: string | null;
  item_code: number | null;
  Modl_Grp: number | null;
  tran_id: number | null;
  Appr_1_Stat: string | null | null;
  Appr_2_Stat: string | null | null;
  Appr_3_Stat: string | null | null;
  Fin_Appr: string | null | null;
  is_gd: number | null;
  remark_dse: string | null;
  Approved_Amt: number | null | null;
  Refund_id: string | null | null;
  ImagePaths: string | null; // Assuming it is a string of concatenated paths
  Modl_Group_Name: string | null;
  Color: string | null;
  LEDG_NAME: string | null;
  Account_No: string | null;
  Cnf_Account_no: string | null;
  IFSC_Code: string | null;
  Branch_name: string | null;
  photo: string | null;
}
const intialpop: OrderBooking = {
  UTD: null,
  Trans_ID: null,
  Trans_Date: null, // ISO 8601 date string
  Trans_Ref_Date: null, // ISO 8601 date string
  Variant_CD: null,
  ECOLOR_CD: null,
  Cust_Name: null,
  Team_Head: null,
  Loc_Cd: null,
  Godown_Code: null,
  EXECUTIVE: null,
  godw_name: null,
  TAXABLE_VALUE: null,
  Modl_Name: null,
  item_code: null,
  Modl_Grp: null,
  tran_id: null,
  Appr_1_Stat: null,
  Appr_2_Stat: null,
  Appr_3_Stat: null,
  Fin_Appr: null,
  is_gd: null,
  remark_dse: null,
  Approved_Amt: null,
  Refund_id: null,
  ImagePaths: null, // Assuming it is a string of concatenated paths
  Modl_Group_Name: null,
  Color: null,
  LEDG_NAME: null,
  Account_No: null,
  Cnf_Account_no: null,
  IFSC_Code: null,
  Branch_name: null,
  photo: null,
};

const Bookingdetails = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [popupdata, setPopupdata] = useState<OrderBooking>(intialpop);
  const [hasImages, setHasImages] = useState([]);
  const [hasImagesObject, setHasImagesObject] = useState([]);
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
  const [showdata, setShowdata] = useState(true);
  const [showimage, setShowimage] = useState(false);

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: "",
    Status: "",
    Image: null,
  });

  const [tabledata, setTabledata] = useState([]);
  const [showtable, setShowtable] = useState(true);
  const [result1, setResult1] = useState(null);
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [profileSrc, setProfileSrc] = useState(null);

  useEffect(() => {
    data();
  }, [showtable]);

  const data = async () => {
    //show button data
    try {
      setIsClicked(true);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/viewgdapproaldata`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          username: user?.name,
          emp_dms_code: user?.emp_dms_code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "slslss");
      setIsClicked(false);
      toast({
        title: "Fetch Successfull",
        variant: "default",
      });
      setTabledata(result.data.result);
      setResult1(result.data.result1);
    } catch (err) {
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };

  const onRowDoubleClick = (row, index) => {
    console.log(row, "rowrowrowrow");
    setShowOldData(false);
    setOldData(null);
    setPopupdata(intialpop);
    setPopupdata({ ...row, index });
    setIsDialogOpen(true);
    setShowdata(true);
    setShowimage(false);
    setIsOtherSelected(false);
    setShowUpload(false);

    const parts = row?.ImagePaths?.split("|");
    // Use a regular expression to extract the leading numbers
    const numbers = parts
      ?.map((part) => {
        const match = part?.match(/^\d+/);
        return match ? match[0] : null;
      })
      .filter((number) => number !== null); // Filter out null values
    setHasImages(numbers);

    const imagesObject = {};
    parts?.forEach((part) => {
      const match = part?.match(/^(\d+)(.*)/);
      if (match) {
        const number = match[1]; // Leading number
        let text = match[2].trim(); // Remaining text
        text = text.replace(/^__/, ""); // Remove leading underscores
        imagesObject[number] =
          "https://erp.autovyn.com/backend/fetch?filePath=" + text;
      }
    });

    setHasImagesObject(imagesObject);
  };
  const imagecheck = () => {
    setShowdata(false);
    setShowimage(true);
  };
  const backtodetails = () => {
    setShowdata(true);
    setShowimage(false);
  };
  const [isOtherSelected, setIsOtherSelected] = useState(false);
  useEffect(() => {
    const isRemarkInOptions = RemarkOption.some(
      (option) => option.value === popupdata.remark_dse
    );

    if (
      !isRemarkInOptions &&
      popupdata.remark_dse !== "Others" &&
      popupdata.remark_dse
    ) {
      setPopupdata((prev) => ({
        ...prev,
        remark_dse1: prev.remark_dse,
        remark_dse: "Others",
        Final_Amount:
          (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
          (parseInt(popupdata.Adnl_Amt) || 0) -
          (parseInt(popupdata.Cncl_Charges) || 0),
      }));
      setIsOtherSelected(true);
    } else if (
      popupdata.Final_Amount !=
      (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
        (parseInt(popupdata.Adnl_Amt) || 0) -
        (parseInt(popupdata.Cncl_Charges) || 0)
    ) {
      setPopupdata((prev) => ({
        ...prev,
        Final_Amount:
          (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
          (parseInt(popupdata.Adnl_Amt) || 0) -
          (parseInt(popupdata.Cncl_Charges) || 0),
      }));
    }
  }, [popupdata]);
  const handleInputChange = (name, value) => {
    if (name === "remark_dse" && value === "Others") {
      setIsOtherSelected(true);
    } else if (name !== "remark_dse1") {
      setIsOtherSelected(false);
    }

    setPopupdata((prev) => {
      const updated = { ...prev, [name]: value };

      // Auto-set Branch Name from IFSC code
      if (name === "IFSC_Code" && value.length >= 4) {
        const prefix = value.slice(0, 4).toUpperCase();
        if (ifscBankMap[prefix]) {
          updated.Branch_name = ifscBankMap[prefix];
        }
      }

      return updated;
    });
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };
  const [showUpload, setShowUpload] = useState(false);
  const [texttttttt, setTexttt] = useState("");
  const [Indexxxx, setIndexxxx] = useState("");
 
  const updatedata = async (Image_Index, texttt) => {
    if (Image_Index === 4) {
      setTexttt(texttt);
      setIndexxxx(Image_Index);
      if (result1 === 1) {
        setIsDialogOpen1(true); // Show dialog for bank details
      } else {
        setShowUpload(true);    // Show upload for cancelled cheque
      }
    } else {
      if (!showUpload) {
        setShowUpload(true);
      }
      setTexttt(texttt);
      setIndexxxx(Image_Index);
    }
  };

  const UploadPhoto = async () => {
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }
    if (hasImages?.includes(Indexxxx?.toString())) {
      toast({
        title: "Image Already Uploaded",
        description: "This image has already been uploaded.",
        variant: "destructive",
      });
      return;
    }
    const validFormats = ["pdf", "jpg", "jpeg", "png"];
    const fileExtension = dates.Image.name.split(".").pop().toLowerCase();

    if (!validFormats.includes(fileExtension)) {
      toast({
        title: "Invalid File Format",
        description: "Please upload an image in PDF, JPG, JPEG, or PNG format.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsClicked(true);

      const formdata1 = new FormData();
      formdata1.append("UTD", popupdata.UTD);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Image", dates.Image);
      formdata1.append("Image_Index", Indexxxx);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/UploadBookingImages`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.rowData,'result.data.rowData')
      setPopupdata((prevData) => ({
        ...prevData,
        ...result.data.rowData[0],
        Account_No: result.data.rowData[0].Account_No ?? prevData.Account_No,
        IFSC_Code: result.data.rowData[0].IFSC_Code ?? prevData.IFSC_Code,
        Branch_name: result.data.rowData[0].Branch_name ?? prevData.Branch_name,
      }));
      let updatedTableData = [...tabledata];
      updatedTableData[popupdata?.index] = result.data.rowData[0];
      setTabledata(updatedTableData);
      setDates((prevData) => ({
        ...prevData,
        Image: null,
      }));
      const parts = result.data.rowData[0]?.ImagePaths?.split("|");
      // Use a regular expression to extract the leading numbers
      const numbers = parts
        ?.map((part) => {
          const match = part?.match(/^\d+/);
          return match ? match[0] : null;
        })
        .filter((number) => number !== null); // Filter out null values
      setHasImages(numbers);
      const imagesObject = {};
      parts?.forEach((part) => {
        const match = part?.match(/^(\d+)(.*)/);
        if (match) {
          const number = match[1]; // Leading number
          let text = match[2].trim(); // Remaining text
          text = text.replace(/^__/, ""); // Remove leading underscores
          imagesObject[number] =
            "https://erp.autovyn.com/backend/fetch?filePath=" + text;
        }
      });

      setHasImagesObject(imagesObject);
      toast({
        title: "Image Uploaded Successfully",
        variant: "default",
      });
      document.getElementById("imageInput").value = "";
      setIsClicked(false);
      setShowUpload(!showUpload);
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      setIsClicked(false);
      console.error("Error fetching data:", error);
      document.getElementById("imageInput").value = "";
    }
  };
  const [showOldData, setShowOldData] = useState(false);
  const [oldData, setOldData] = useState(null);
  const showdataforReapp = async () => {
    //show branch
    if (showOldData) {
      setShowOldData(false);
      return;
    }
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/refund/showReapp`,
        {
          UTD: popupdata?.UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      setShowOldData(true);
      setOldData(result.data[0]);
    } catch (err) {
      setIsClicked(false);
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };
  const savedata = async () => {
    if (!popupdata?.ImagePaths) {
      toast({
        title: "Upload Documents First",
        variant: "destructive",
      });
      return;
    }
    if (!isValueInState(1)) {
      toast({
        title: " Upload Customer Booking Form",
        variant: "destructive",
      });
      return;
    }
    if (!isValueInState(2)) {
      toast({
        title: " Upload Pan Card Details",
        variant: "destructive",
      });
      return;
    }
    if (!isValueInState(3)) {
      toast({
        title: " Upload Aadhaar Copy",
        variant: "destructive",
      });
      return;
    }
    if (!isValueInState(4)) {
      toast({
        title: " Upload Cancle Check Copy",
        variant: "destructive",
      });
      return;
    }
    if (!isValueInState(5)) {
      toast({
        title: " Upload Refund Slip Copy",
        variant: "destructive",
      });
      return;
    }
    if (!isValueInState(6)) {
      toast({
        title: " Upload Refund Request Copy",
        variant: "destructive",
      });
      return;
    }
    if (!popupdata.remark_dse) {
      toast({
        title: "Enter Reason Of Cancellation",
        variant: "destructive",
      });
      return;
    }
    if (!popupdata.Booking_Amt_Actual) {
      toast({
        title: "Enter Booking Amount",
        variant: "destructive",
      });
      return;
    }
    if (!popupdata.Adnl_Amt) {
      toast({
        title: "Enter Additional Amount",
        variant: "destructive",
      });
      return;
    }
    if (!popupdata.Cncl_Charges) {
      toast({
        title: "Enter Cancel Charges",
        variant: "destructive",
      });
      return;
    }
    setIsDialogOpen(false);
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "This action is irreversible and cannot be undone. Do you want to proceed?",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });
    if (confirmed.isConfirmed) {
      try {
        setIsClicked(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Refund/RefundEntry`,
          {
            SRM: user?.EMPCODE,
            location: popupdata.Godown_Code,
            remark_dse:
              popupdata.remark_dse === "Others"
                ? popupdata.remark_dse1
                : popupdata.remark_dse,
            UTD: popupdata.UTD,
            emp_dms_code: user?.emp_dms_code,
            booking_id: popupdata?.Trans_ID,
            Booking_Amt: popupdata?.TAXABLE_VALUE,
            Booking_Amt_Actual: popupdata?.Booking_Amt_Actual,
            Adnl_Amt: popupdata?.Adnl_Amt,
            Cncl_Charges: popupdata?.Cncl_Charges,
            Final_Amount: popupdata?.Final_Amount,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: `Request Raised Successfully`,
          text: " ...",
        });

        let updatedTableData = [...tabledata];
        console.log(updatedTableData[popupdata?.index], "d,kddkdk");
        console.log(popupdata?.index, "d,kddkdk");
        updatedTableData[popupdata?.index] = result.data.rowData[0];
        setTabledata(updatedTableData);
        setIsDialogOpen(false);
        setPopupdata(intialpop);
        setIsOtherSelected(false);
        setIsClicked(false);
      } catch (error) {
        setIsClicked(false);

        Swal.fire({
          icon: "success",
          title: `${error.response?.data.Message}`,
          text: " ...",
        });
        console.error("Error fetching data:", error);
      }
    } else {
      setIsDialogOpen(true);
    }
  };
  const isValueInState = (value) => {
    return hasImages?.includes(value?.toString());
  };
  const deleteImageData = async (value) => {
    console.log(popupdata);
    if (popupdata.Refund_id) {
      toast({
        title: "Wait",
        description: "Can not delete images after Action of the Accounts Team",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsClicked(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/deleteImage`,
        {
          UTD: popupdata.UTD,
          SRNO: value,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      toast({
        title: "Document deleted Successfully",
        variant: "default",
      });

      let updatedTableData = [...tabledata];
      console.log(updatedTableData[popupdata?.index], "d,kddkdk");
      updatedTableData[popupdata?.index] = result.data.rowData[0];
      setTabledata(updatedTableData);
      setPopupdata((prevData) => ({
        ...prevData,
        ...result.data.rowData[0],
      }));
      // setIsDialogOpen(false)
      // setPopupdata(intialpop)
      const parts = result.data.rowData[0]?.ImagePaths?.split("|");
      // Use a regular expression to extract the leading numbers
      const numbers = parts
        ?.map((part) => {
          const match = part?.match(/^\d+/);
          return match ? match[0] : null;
        })
        .filter((number) => number !== null); // Filter out null values
      setHasImages(numbers);
      const imagesObject = {};
      parts?.forEach((part) => {
        const match = part?.match(/^(\d+)(.*)/);
        if (match) {
          const number = match[1]; // Leading number
          let text = match[2].trim(); // Remaining text
          text = text.replace(/^__/, ""); // Remove leading underscores
          imagesObject[number] =
            "https://erp.autovyn.com/backend/fetch?filePath=" + text;
        }
      });

      setHasImagesObject(imagesObject);
      setIsClicked(false);
    } catch (error) {
      Swal.fire({
        icon: "success",
        title: `${error.response?.data.Message}`,
        text: " ...",
      });
      console.error("Error fetching data:", error);
    }
  };

  const openDialog = (LEDGNAME) => {
    console.log(LEDGNAME, "LEDGNAME");
    console.log(popupdata, "popupdata");
    setPopupdata((prev) => ({
      ...prev,
      Account_Hold_Name: LEDGNAME,
    }));
    setIsDialogOpen1(true);
  };

  const ifscBankMap = {
    CNRB: "CANARA BANK",
    SBIN: "STATE BANK OF INDIA",
    HDFC: "HDFC BANK",
    ICIC: "ICICI BANK",
    PUNB: "PUNJAB NATIONAL BANK",
    BARB: "BANK OF BARODA",
    UBIN: "UNION BANK OF INDIA",
    // add more as needed
  };

  const UpdateBankDetails = async () => {
    const accNo = popupdata?.Account_No?.toString() || "";
    const cnfAccNo = popupdata?.Cnf_Account_no?.toString() || "";

    if (!accNo || !cnfAccNo) {
      toast({
        title: "Please enter both Account No and Confirm Account No.",
        variant: "destructive",
      });
      return;
    }

    if (accNo.length < 10 || cnfAccNo.length < 10) {
      toast({
        title: "Account numbers must be at least 10 digits long.",
        variant: "destructive",
      });
      return;
    }

    if (accNo !== cnfAccNo) {
      toast({
        title: "Account No and Confirm Account No do not match.",
        variant: "destructive",
      });
      return;
    }

    if (!popupdata?.IFSC_Code) {
      toast({
        title: "Please Enter IFSC Code",
        variant: "destructive",
      });
      return;
    }

    if (!popupdata?.Branch_name) {
      toast({
        title: "Please Enter Branch Name",
        variant: "default",
      });
      return;
    }

    if (!isValueInState(4)) {
      toast({
        title: " Upload Cancle Check Copy",
        variant: "destructive",
      });
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/updateAcDetails`,
        {
          Ledg_Code: popupdata?.LEDG_CODE,
          ac_no: accNo,
          ifsc: popupdata?.IFSC_Code,
          Bank_Name: popupdata?.Branch_name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "slslss");
      toast({
        title: `${result.data.message}`,
        variant: "default",
      });
    } catch (err) {
      console.log(err);
      toast({
        title: `${err.response?.data?.Message || "Something went wrong"}`,
        variant: "destructive",
      });
    }
  };

  return (
    <div>
      {/* <Loading /> */}
      <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="px-1 font-semibold text-base lg:text-xl text-pretty ">
              BOOKING DETAILS
            </div>
          </div>
        </div>
      </div>
      <div
        className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
        id="pdfContent"
      >
        <div className="md:col-span-2">
          <Ainput
            title="DATE FROM"
            type="date"
            name="DATE_FROM"
            value={dates.DATE_FROM}
            handleInputChange={handleDateChange}
          />
        </div>

        <div className="md:col-span-2">
          <Ainput
            title="DATE TO"
            type="date"
            name="DATE_TO"
            value={dates.DATE_TO}
            handleInputChange={handleDateChange}
          />
        </div>
        <div className="md:col-span-2 h-full flex items-end">
          <Button variant={"save"} onClick={data}>
            show
          </Button>
        </div>

        <div className="md:col-span-3"></div>
        <div className="md:col-span-12 ">
          <div>
            <DataTable
              columns={columns1}
              data={tabledata}
              onRowDoubleClick={onRowDoubleClick}
            />
          </div>
        </div>
      </div>
      <div className="">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl  h-[700px] ">
            <DialogHeader className="">
              <DialogTitle>
                {popupdata?.Cust_Name} ' s Details
                {popupdata?.Refund_id && (
                  <span className=" text-exit">
                    ( Refund id: {popupdata?.Refund_id})
                  </span>
                )}
              </DialogTitle>
              <hr className="bg-body-color " />
              <DialogDescription>
                {popupdata?.Is_Reapp == "1" && (
                  <Button
                    onClick={showdataforReapp}
                    className="mb-2"
                    variant={"save"}
                  >
                    Show Reapproval Entry
                  </Button>
                )}
                <div className="grid grid-cols-12 h-full text-xs lg:text-sm  items-start overflow-x-hidden">
                  <div
                    className={`col-span-12 transition-all duration-1000 ${
                      showOldData
                        ? "opacity-100"
                        : "max-h-0 opacity-0 overflow-hidden"
                    }`}
                  >
                    {showOldData && oldData && (
                      <div className="bg-exit bg-opacity-30 col-span-12 rounded-lg mb-4">
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            DMS Customer Id: {oldData.DMS_CUST_ID}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Autovyn Ledger Code: {oldData.LEDG_CODE}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Customer Name: {oldData.Cust_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Cancel Booking Id: {oldData.Trans_ID}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            SRM Name: {oldData.Team_Head}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            RM Name: {oldData.EXECUTIVE}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Branch {oldData.godw_name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Car Model: {oldData.Modl_Group_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Model Variant: {oldData.Modl_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Color: {oldData.Color}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            DMS Booking Amount:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.TAXABLE_VALUE} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Booking Amount Actual:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Booking_Amt_Actual} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Additional Amount:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Adnl_Amt} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Cancel Charges:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Cncl_Charges} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Final Refundable Amount:{" "}
                            <span className="text-exit font-semibold">
                              {oldData.Final_Amount} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 1 Remark: {oldData?.Appr_1_Rem}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 2 Remark: {oldData?.Appr_2_Rem}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 3 Remark: {oldData?.Appr_3_Rem}
                          </div>
                        </div>
                        {oldData.Approved_Amt && (
                          <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                            <div className="ml-2 lg:ml-6">
                              Refund Amount:{" "}
                              <span className="text-save font-semibold">
                                {oldData.Approved_Amt} ₹
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="col-span-12 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Reason of Cancellation: {oldData?.remark_dse}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  {showdata && (
                    <>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          DMS Customer Id : {popupdata?.DMS_CUST_ID}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Autovyn Ledger Code : {popupdata?.LEDG_CODE}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Customer Name : {popupdata?.Cust_Name}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Cancel Booking Id : {popupdata?.Trans_ID}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          SRM Name : {popupdata?.Team_Head}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          RM Name : {popupdata?.EXECUTIVE}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Branch : {popupdata.godw_name}
                        </div>
                      </div>

                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Car Model : {popupdata.Modl_Group_Name}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6 ">
                          Model Variant : {popupdata.Modl_Name}
                        </div>
                      </div>

                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">Color: {popupdata.Color}</div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Booking Amount :{" "}
                          <span className="text-exit font-semibold">
                            {popupdata.TAXABLE_VALUE} ₹
                          </span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Approved Refund Amount :{" "}
                          <span className="text-save font-semibold">
                            {popupdata.Approved_Amt} ₹
                          </span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Reason of Cancellation : {popupdata?.remark_dse}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Approver 1 Remark : {popupdata?.Appr_1_Rem}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Approver 2 Remark : {popupdata?.Appr_2_Rem}
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                        <div className="ml-6">
                          Approver 3 Remark : {popupdata?.Appr_3_Rem}
                        </div>
                      </div>
                      <div className="col-span-12 py-0.5 lg:py-2 gap-x-2">
                        <div className="grid grid-cols-12 gap-2">
                          {[
                            { id: 1, label: "Customer booking form" },
                            { id: 2, label: "PAN card" },
                            { id: 3, label: "Aadhaar card" },
                            { id: 4, label: "Cancelled cheque copy" },
                            { id: 5, label: "Refund slip" },
                            { id: 6, label: "Refund request" },
                            { id: 8, label: "Other Doc. 1" },
                            { id: 9, label: "Other Doc. 2" },
                          ].map((item) => (
                            <div
                              key={item.id}
                              className="col-span-12 sm:col-span-6 lg:col-span-4"
                            >
                              <Button
                                variant={item.id === 4  && result1 === 1 ? "save" : "outline"}
                                onClick={() => {
                                  updatedata(item.id, item.label);
                                }}
                                className={`mx-auto w-full ${
                                  isValueInState(item.id)
                                    ? "bg-yellow dark:bg-yellow text-white dark:bg-opacity-100"
                                    : ""
                                } text-sm`}
                              >
                                {item.id === 4
                                  ? result1 === 1
                                    ? "Enter Customer Bank Details"
                                    : "Cancelled cheque copy"
                                  : item.label}
                              </Button>

                              {!(result1 === 1 && item.id === 4) && (
                                <div className="mx-auto w-full flex flex-wrap justify-center items-center">
                                  <FileViewer
                                    fileLink={
                                      hasImagesObject[item.id.toString()]
                                    }
                                    celldata={""}
                                  />
                                  {hasImagesObject[item.id.toString()] && (
                                    <MdDelete
                                      type="button"
                                      className="cursor-pointer h-6 w-1/2 text-exit my-auto"
                                      onClick={() => deleteImageData(item.id)}
                                    />
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className=" col-span-12  flex py-0.5 lg:py-2 mx-auto">
                        {/* <Button variant={"save"} onClick={imagecheck} >
                                                view All Uploaded Document ({popupdata?.ImagePaths?.split("|")?.length})
                                            </Button> */}
                      </div>
                      <div className=" col-span-12 flex flex-col items-center justify-center bg-gray-100">
                      {!(result1 === 1 && texttttttt === "Cancelled cheque copy") && (
                          <div
                            className={`transition-all px-2 duration-500 ease-in-out transform ${
                              showUpload
                                ? "translate-x-0 opacity-100"
                                : "translate-x-full opacity-0"
                            }`}
                          >
                            <h3>Upload {texttttttt}</h3>
                            <div className="flex w-full justify-center items-center py-2 gap-4">
                              <input
                                type="file"
                                id="imageInput"
                                title="upload image"
                                name="uploadDoc"
                                onChange={(event) => handleFileChange(event)}
                                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                              />
                              <Button variant={"save"} onClick={UploadPhoto}>
                                Upload Document
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="sm:col-span-6 col-span-12 flex py-0.5 lg:py-2 font-semibold   ml-6">
                        <SelectSearch
                          selectedValue={popupdata?.remark_dse}
                          title={"Remark"}
                          name={"remark_dse"}
                          readOnly={popupdata?.Refund_id ? "readonly" : ""}
                          options={RemarkOption}
                          handleInputChange={handleInputChange}
                        />
                      </div>

                      <div className="col-span-6 flex py-0.5 lg:py-2 font-semibold   ml-6">
                        <div
                          className={`w-full transition-all duration-1000 ${
                            isOtherSelected
                              ? "max-h-40 opacity-100"
                              : "max-h-0 opacity-0 overflow-hidden"
                          }`}
                        >
                          {isOtherSelected && (
                            <Ainput
                              title="Remark"
                              type="text"
                              name="remark_dse1"
                              readOnly={popupdata?.Refund_id ? "readonly" : ""}
                              value={popupdata?.remark_dse1}
                              handleInputChange={handleInputChange}
                            />
                          )}
                        </div>
                      </div>
                      <div className="col-span-12 flex flex-col lg:flex-row gap-4 py-0.5 lg:py-2 font-semibold ml-6">
                        <div className="flex-1">
                          <Ainput
                            title="Booking Amount"
                            type="number"
                            name="Booking_Amt_Actual"
                            readOnly={popupdata?.Refund_id ? "readonly" : ""}
                            value={popupdata?.Booking_Amt_Actual}
                            handleInputChange={handleInputChange}
                          />
                        </div>
                        <div className="flex-1">
                          <Ainput
                            title="Additional Amount"
                            type="number"
                            name="Adnl_Amt"
                            readOnly={popupdata?.Refund_id ? "readonly" : ""}
                            value={popupdata?.Adnl_Amt}
                            handleInputChange={handleInputChange}
                          />
                        </div>
                        <div className="flex-1">
                          <Ainput
                            title="Cancellation Charges"
                            type="number"
                            name="Cncl_Charges"
                            readOnly={popupdata?.Refund_id ? "readonly" : ""}
                            value={popupdata?.Cncl_Charges}
                            handleInputChange={handleInputChange}
                          />
                        </div>
                        <div className="flex-1">
                          <Ainput
                            title="Final Amount"
                            type="number"
                            name="Final_Amount"
                            readOnly={popupdata?.Refund_id ? "readonly" : ""}
                            value={
                              (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
                              (parseInt(popupdata.Adnl_Amt) || 0) -
                              (parseInt(popupdata.Cncl_Charges) || 0)
                            }
                            handleInputChange={handleInputChange}
                          />
                        </div>
                      </div>

                      {!popupdata.Refund_id && (
                        <div className="col-span-12 flex py-2 mx-auto mb-2">
                          <Button
                            variant={"update"}
                            onClick={savedata}
                            className="mx-auto"
                          >
                            Raise Refund Request
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </div>
                <HashloaderComponent isLoading={isClicked} />
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <div className="">
        <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
          <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl  h-[700px] ">
            <DialogHeader className="">
              <DialogTitle>
                {popupdata?.Cust_Name} ' s Details
                {popupdata?.Refund_id && (
                  <span className=" text-exit">
                    ( Refund id: {popupdata?.Refund_id})
                  </span>
                )}
              </DialogTitle>
              <hr className="bg-body-color " />
              <DialogDescription>
                <div className="grid grid-cols-12 h-full text-xs lg:text-sm  items-start overflow-x-hidden gap-x-2 mt-3 px-2">
                  <div className="col-span-12 lg:col-span-12 flex py-0.5 text-sm ">
                    <Ainput
                      title="Account Holder Name"
                      type="text"
                      name="LEDG_NAME"
                      readOnly={popupdata?.LEDG_NAME ? "readonly" : ""}
                      value={popupdata?.LEDG_NAME}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm ">
                    <Ainput
                      title="Account No."
                      type="password"
                      name="Account_No"
                      value={popupdata?.Account_No}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm ">
                    <Ainput
                      title="Confirm Account No."
                      type="number"
                      name="Cnf_Account_no"
                      value={popupdata?.Cnf_Account_no}
                      handleInputChange={handleInputChange}
                      onKeyDown={(e) => {
                        if (e.key === "Tab") {
                          if (
                            popupdata?.Account_No &&
                            popupdata?.Cnf_Account_no &&
                            popupdata?.Account_No !== popupdata?.Cnf_Account_no
                          ) {
                            e.preventDefault();
                            showSideAlert(
                              "Account No is Not Matched with Confirm Account No.",
                              "info"
                            );
                          }
                        }
                      }}
                    />
                  </div>
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                    <Ainput
                      title="IFSC Code"
                      type="text"
                      name="IFSC_Code"
                      value={popupdata?.IFSC_Code}
                      handleInputChange={handleInputChange}
                      className="uppercase"
                    />
                  </div>
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm ">
                    <Ainput
                      title="Branch Name"
                      type="text"
                      name="Branch_name"
                      value={popupdata?.Branch_name}
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  {Indexxxx === 4 && (
                    <div className="col-span-12 lg:col-span-6 grid grid-cols-12 gap-x-2 py-0.5 text-sm mt-2">
                      <label className="col-span-12 font-medium mb-1">
                        Upload Image for {texttttttt}
                      </label>

                      {/* File input takes 6 columns */}
                      <div className="lg:col-span-6 col-span-12">
                        <input
                          type="file"
                          id="imageInput"
                          name="uploadDoc"
                          onChange={handleFileChange}
                          className="h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors 
          file:border-0 file:bg-transparent file:text-sm file:font-medium 
          placeholder:text-slate-500 focus-visible:outline-none 
          focus-visible:ring-1 focus-visible:ring-slate-950 
          disabled:cursor-not-allowed disabled:opacity-50 
          dark:border-slate-800 dark:placeholder:text-slate-400 
          dark:focus-visible:ring-slate-300"
                        />
                      </div>

                      {/* Upload button takes 6 columns */}
                      <div className="lg:col-span-6 col-span-12 flex items-center">
                        <Button
                          variant="save"
                          onClick={UploadPhoto}
                          className="w-full"
                        >
                          Upload Document
                        </Button>
                      </div>

                      {/* FileViewer and delete icon in full width */}
                      <div className="lg:col-span-6 col-span-12 flex items-center gap-2 mt-2">
                        <FileViewer
                          fileLink={hasImagesObject["4"]}
                          celldata={""}
                        />
                        {hasImagesObject["4"] && (
                          <MdDelete
                            className="cursor-pointer h-5 w-5 text-exit"
                            onClick={() => deleteImageData(4)}
                          />
                        )}
                      </div>
                    </div>
                  )}
                  <div className="col-span-12 lg:col-span-6 flex justify-end py-0.5 text-sm mt-8">
                    <Button
                      variant="update"
                      onClick={UpdateBankDetails}
                      className="px-12"
                    >
                      Save
                    </Button>
                  </div>
                </div>
                <HashloaderComponent isLoading={isClicked} />
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
