"use client";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "../_BookingTable";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import FileViewer from "@/components/atoms/Fileviewer";
import { MdDelete } from "react-icons/md";
import { ClassNames } from "@emotion/react";
import AinputDate from "@/components/atoms/dateInput";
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
  SRM: string | null;
  Fin_Appr: string | null | null;
  is_gd: number | null;
  remark_dse: string | null;
  Approved_Amt: number | null | null;
  Refund_id: string | null | null;
  ImagePaths: string | null; // Assuming it is a string of concatenated paths
  Modl_Group_Name: string | null;
  Color: string | null;
  Is_Reapp: string | null;
  status_khud_ka: string | null;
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
  SRM: null,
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
  Is_Reapp: null,
  status_khud_ka: null,
};
const Approver2 = ({ back }) => {
  const imageInputRef = useRef(null);
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const Status = [
    {
      value: 2,
      label: "Pending",
    },
    {
      value: 1,
      label: "Approved",
    },
    {
      value: 0,
      label: "Reject",
    },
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
    { Header: "Final Amt.", accessor: "Final_Amount" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Branch", accessor: "godw_name" },
    { Header: "Customer Id", accessor: "CUST_ID" },
    { Header: "SRM", accessor: "Team_Head" },
    { Header: "RM", accessor: "EXECUTIVE" },
    {
      Header: "Accounts",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${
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
          className={` border-2 p-1  ${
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
    { Header: "L1 Remark", accessor: "Appr_1_Rem" },
    { Header: "L2 Remark", accessor: "Appr_2_Rem" },
    { Header: "L3 Remark", accessor: "Appr_3_Rem" },
  ];
  const [showUpload, setShowUpload] = useState(false);
  const [texttttttt, setTexttt] = useState("");
  const [Indexxxx, setIndexxxx] = useState("");
  const [CancelledCheque, setCancelledCheque] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const updatedata = async (Image_Index, texttt) => {
    if (!showUpload) {
      setShowUpload(!showUpload);
    }
    console.log(Image_Index, texttt, "Image_Index, texttt");
    setTexttt(texttt);
    setIndexxxx(Image_Index);
  };
  const savedata = async () => {
    for (const item of DcoData) {
      const isMandatory = item.Misc_Dtl2 === "1";
      const id = item.Misc_Dtl1;
      const label = item.Misc_Name;

      if (isMandatory && !isValueInState(id)) {
        toast({
          title: `Upload ${label.toUpperCase()}`,
          variant: "destructive",
        });
        return;
      }
    }
    for (const item of DocDataemp) {
      const isMandatory = item.Misc_Dtl2 === "1";
      const id = item.Misc_Dtl1;
      const label = item.Misc_Name;

      if (isMandatory && !isValueInState(id)) {
        toast({
          title: `Upload ${label.toUpperCase()}`,
          variant: "destructive",
        });
        return;
      }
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
      text: "This action will send this entry in your pending section with the changes. Do you want to proceed?",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });
    if (confirmed.isConfirmed) {
      try {
        setIsClicked(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Refund/RefundReappEntry`,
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
          title: `Request Reaised Successfully`,
          text: " ...",
        });
        // let updatedTableData = [...tabledata];
        // updatedTableData[popupdata?.index] = result.data.rowData[0];
        // setTabledata(updatedTableData);
        setIsDialogOpen(false);
        setPopupdata(intialpop);
        // setIsOtherSelected(false);
        showdatafortable();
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
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: user?.branch,
    status: 2,
  });
  const [isClicked, setIsClicked] = useState(false);
  const [showdata, setShowdata] = useState(true);
  const [showimage, setShowimage] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [DcoData, setDcoData] = useState([]);
  const [DocDataemp, setDocDataemp] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [popupdata, setPopupdata] = useState<OrderBooking>(intialpop);
  const [criteria, setCriteria] = useState([]);
  const [check, setCheck] = useState(true);
  const [Amount, setAmount] = useState(0);
  const [hasImages, setHasImages] = useState([]);
  const [hasImagesObject, setHasImagesObject] = useState([]);
  const [refundIds, setRefundIds] = useState([]);
  useEffect(() => {
    console.log(hasImagesObject);
  }, [hasImagesObject]);
  const approver = async () => {
    for (const item of DcoData) {
      const isMandatory = item.Misc_Dtl2 === "1";
      const id = item.Misc_Dtl1;
      const label = item.Misc_Name;

      if (isMandatory && !isValueInState(id)) {
        toast({
          title: `Upload ${label.toUpperCase()}`,
          variant: "destructive",
        });
        return;
      }
    }

    setCheck(true);
    if (Amount > popupdata.Final_Amount) {
      toast({
        title: `Amount Cannot Be Greater Then Final Refundable Amount`,
        variant: "destructive",
      });
      return;
    }
    //approve button
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/refund/approveRefund`,
        {
          tran_id: popupdata,
          Appr_Code: user?.EMPCODE,
          Remark: remark,
          Approved_Amt: Amount,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      toast({
        title: "Approve Successfully",
        variant: "default",
      });

      setsellectedrowdata([]);
      setCheck(false);
      setRemark(null);
      let updatedTableData = [...tabledata];
      updatedTableData[popupdata?.index] = result.data?.data;
      setTabledata(updatedTableData);
      setFiltereddata(filterByStatus(tabledata, dates.status));
      setAmount(null);
      setRemark(null);
      setIsDialogOpen(false);
      setPopupdata(intialpop);
      setIsClicked(false);
    } catch (err) {
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
      setsellectedrowdata([]);
      setCheck(false);
      setIsClicked(false);
      setRemark(null);
    }
  };

  const reject = async () => {
    //reject button

    for (const item of DcoData) {
      const isMandatory = item.Misc_Dtl2 === "1";
      const id = item.Misc_Dtl1;
      const label = item.Misc_Name;

      if (isMandatory && !isValueInState(id)) {
        toast({
          title: `Upload ${label.toUpperCase()}`,
          variant: "destructive",
        });
        return;
      }
    }

    const tran_id = selectedrowdata;
    setIsClicked(true);

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/refund/rejectRefund`,
        {
          tran_id: popupdata,
          Appr_Code: user?.EMPCODE,
          Remark: remark,
          Approved_Amt: Amount,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      toast({
        title: "Rejected Successfully",
        variant: "default",
      });

      setsellectedrowdata([]);
      setCheck(false);
      setRemark(null);
      let updatedTableData = [...tabledata];
      updatedTableData[popupdata?.index] = result.data?.data;
      setTabledata(updatedTableData);
      setFiltereddata(filterByStatus(tabledata, dates.status));
      setAmount(null);
      setRemark(null);
      setIsDialogOpen(false);
      setPopupdata(intialpop);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
      setIsClicked(false);
      setCheck(false);
      setRemark(null);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    if (name == "status") {
      setFiltereddata([]);
      let newVlaue = value;
      if (value == 2) {
        newVlaue = null;
      }
      setFiltereddata(filterByStatus(tabledata, newVlaue));
    }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (event, key) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      [key]: file, // Store file using key (e.g., Misc_Dtl1)
    }));

    const doc = DcoData.find((d) => d.Misc_Dtl1 === key);
    if (doc?.Misc_Name?.trim().toUpperCase() === "LEDGER UPLOAD") {
      setIndexxxx(key);
      setTexttt(doc.Misc_Name);
    }
  };

  const doubleclicked = (row, index) => {
    const refundIDs = (row.SOURCE || "")
      .split("|")
      .filter((entry) => entry.toLowerCase().includes("refund"))
      .map((entry) => entry.split("__")[0]);

    setRefundIds(refundIDs);

    setAmount(null);
    setRemark(null);
    setShowOldData(false);
    setOldData(null);
    setPopupdata(intialpop);
    setPopupdata({ ...row, index });
    setIsDialogOpen(true);
    setShowdata(true);
    setShowimage(false);
    const parts = row?.ImagePaths?.split("|");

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

  const UploadPhoto = async (key, label) => {
    const selectedFile = dates[key];

    setIndexxxx(key);
    setTexttt(label);

    if (!selectedFile) {
      toast({
        title: "Select File To Upload",
        variant: "destructive",
      });
      return;
    }

    if (hasImages?.includes(key.toString())) {
      toast({
        title: "Image Already Uploaded",
        description: "This image has already been uploaded.",
        variant: "destructive",
      });
      return;
    }

    // const validFormats = ["pdf", "jpg", "jpeg", "png"];
    // const fileExtension = selectedFile.name.split(".").pop().toLowerCase();

    // if (!validFormats.includes(fileExtension)) {
    //   toast({
    //     title: "Invalid File Format",
    //     description: "Please upload an image in PDF, JPG, JPEG, or PNG format.",
    //     variant: "destructive",
    //   });
    //   return;
    // }

    try {
      setIsClicked(true);

      const formdata1 = new FormData();
      formdata1.append("UTD", popupdata.UTD);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Image", selectedFile);
      formdata1.append("Image_Index", key);
      formdata1.append("text", label);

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

      setPopupdata(result.data.rowData[0]);

      const sourceString = result.data.rowData[0]?.SOURCE || "";
      const refundIDs = sourceString
        .split("|")
        .filter((entry) => entry.toLowerCase().includes("refund"))
        .map((entry) => entry.split("__")[0]);
      setRefundIds(refundIDs);

      const updatedTableData = [...tabledata];
      updatedTableData[popupdata?.index] = result.data.rowData[0];
      setTabledata(updatedTableData);

      setDates((prev) => ({
        ...prev,
        [key]: null,
      }));

      const parts = result.data.rowData[0]?.ImagePaths?.split("|");
      const numbers = parts
        ?.map((part) => part?.match(/^\d+/)?.[0])
        .filter(Boolean);

      setHasImages(numbers);

      const imagesObject = {};
      parts?.forEach((part) => {
        const match = part?.match(/^(\d+)(.*)/);
        if (match) {
          const number = match[1];
          let text = match[2].trim();
          text = text.replace(/^__/, "");
          imagesObject[number] =
            "https://erp.autovyn.com/backend/fetch?filePath=" + text;
        }
      });

      setHasImagesObject(imagesObject);

      toast({
        title: "Image Uploaded Successfully",
        variant: "default",
      });

      setIsClicked(false);
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      setIsClicked(false);
      console.error("Error uploading image:", error);
    }
  };

  const api = async () => {
    //show branch
    setIsClicked(true);

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);

      setBranch(result.data.branch);
      showdatafortable();
    } catch (err) {
      setIsClicked(false);
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    api();
  }, []);

  function filterByStatus(data, status) {
    return data.filter((item) => item.status_khud_ka == status);
  }
  const showdatafortable = async () => {
    setFiltereddata([]);
    setTabledata([]);
    setCriteria([]);
    setsellectedrowdata([]);

    if (dates.branch == "") {
      toast({
        title: `Please Select Branch`,
        variant: "destructive",
      });
    } else if (dates.status == "") {
      toast({
        title: `Please Select Status`,
        variant: "destructive",
      });
    } else {
      try {
        setIsClicked(true);

        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/refund/viewApproalData`,
          {
            username: user?.name,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.branch,
            status: dates.status,
            Appr_Code: user?.EMPCODE,
            emp_dms_code: user?.emp_dms_code,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(result, "ssk");
        setTabledata(result.data.result);
        setDcoData(result.data.DocTableData);
        setDocDataemp(result.data.DocDataemp);
        let status;
        if (dates.status == 2) {
          status = null;
        } else {
          status = dates.status;
        }
        setFiltereddata(filterByStatus(result.data.result, status));
        setIsClicked(false);
      } catch (err) {
        setIsClicked(false);
        console.log(err);
      }
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };
  const handleInputChange = (name, value) => {
    setPopupdata((prev) => ({
      ...prev,
      [name]: value,
    }));
    // setAmount(((parseInt(popupdata?.Booking_Amt_Actual) || 0) + (parseInt(popupdata.Adnl_Amt) || 0) - (parseInt(popupdata.Cncl_Charges) || 0)));
  };
  useEffect(() => {
    if (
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
    setAmount(
      (parseInt(popupdata?.Booking_Amt_Actual) || 0) +
        (parseInt(popupdata.Adnl_Amt) || 0) -
        (parseInt(popupdata.Cncl_Charges) || 0)
    );
  }, [popupdata]);
  const handleAmount = (name, value) => {
    setAmount(value);
  };
  const deleteImageData = async (value) => {
    // if (popupdata.Refund_id) {
    //     toast({
    //         title: "Wait",
    //         description: "Can not delete images after raising REFUND request",
    //         variant: "destructive",
    //     });
    //     return;
    // }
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
      setPopupdata(result.data.rowData[0]);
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
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between  gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase items-center ">
                <FaClipboardCheck size={30} className="" title="Presale" />
                <div>APPROVER GRID</div>
              </div>

              <Button
                className="mr-1 mt-1"
                variant={"print"}
                onClick={() => {
                  history.back();
                }}
              >
                Back
              </Button>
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
          <div className="md:col-span-3">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          <div className="md:col-span-3">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="md:col-span-2 h-full flex items-end">
            <Button onClick={showdatafortable} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="tran_id"
              data={filtereddata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
              handlereject={reject}
              handleapprove={approver}
            />
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-xl h-[750px]">
              <DialogHeader>
                <DialogTitle>
                  {popupdata.Cust_Name} ' s Details :-
                  {popupdata.Refund_id && (
                    <span className=" text-exit">
                      {" "}
                      ( Refund id: {popupdata.Refund_id} )
                    </span>
                  )}
                </DialogTitle>
                <hr className="bg-body-color" />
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
                  <div className="grid grid-cols-12 h-full text-base lg:text-sm justify-center overflow-x-hidden">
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
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Customer Name: {popupdata.Cust_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Cancel Booking Id: {popupdata.Trans_ID}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            SRM Name: {popupdata.Team_Head}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            RM Name: {popupdata.EXECUTIVE}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Branch {popupdata.godw_name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Car Model: {popupdata.Modl_Group_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Model Variant: {popupdata.Modl_Name}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Color: {popupdata.Color}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            DMS Booking Amount:{" "}
                            <span className="text-exit font-semibold">
                              {popupdata.TAXABLE_VALUE} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Booking Amount Actual:{" "}
                            <span className="text-exit font-semibold">
                              {popupdata.Booking_Amt_Actual} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Additional Amount:{" "}
                            <span className="text-exit font-semibold">
                              {popupdata.Adnl_Amt} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Cancel Charges:{" "}
                            <span className="text-exit font-semibold">
                              {popupdata.Cncl_Charges} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Final Refundable Amount:{" "}
                            <span className="text-exit font-semibold">
                              {popupdata.Final_Amount} ₹
                            </span>
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 1 Remark: {popupdata?.Appr_1_Rem}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 2 Remark: {popupdata?.Appr_2_Rem}
                          </div>
                        </div>
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Approver 3 Remark: {popupdata?.Appr_3_Rem}
                          </div>
                        </div>
                        {popupdata.Approved_Amt && (
                          <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                            <div className="ml-2 lg:ml-6">
                              Refund Amount:{" "}
                              <span className="text-save font-semibold">
                                {popupdata.Approved_Amt} ₹
                              </span>
                            </div>
                          </div>
                        )}
                        <div className="col-span-12 flex py-0.5 text-xs lg:text-sm">
                          <div className="ml-2 lg:ml-6">
                            Reason of Cancellation: {popupdata?.remark_dse}
                          </div>
                        </div>
                        <div className="col-span-12 ml-2 lg:ml-6 ">
                          {/* DocDataemp section */}
                          <div className="grid grid-cols-12 gap-x-3">
                            {DocDataemp?.map((doc, index) => {
                              const fileLink = hasImagesObject[doc.Misc_Dtl1];
                              return (
                                <div
                                  key={`emp-${index}`}
                                  className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center"
                                >
                                  <span className="font-medium">
                                    {doc.Misc_Name?.toUpperCase()}:
                                  </span>{" "}
                                  {fileLink ? (
                                    <FileViewer
                                      fileLink={fileLink}
                                      celldata=""
                                    />
                                  ) : (
                                    <span className="text-gray-400 ml-2"></span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* DcoData section, same-line label + fileviewer */}
                          <div className="grid grid-cols-12 gap-x-3">
                            {DcoData?.map((doc, index) => {
                              const key = doc.Misc_Dtl1;
                              const label = doc.Misc_Name?.toUpperCase();
                              const isMandatory = doc.Misc_Dtl2 === "1";

                              const fileLink = hasImagesObject[key];
                              const shouldShowDelete = refundIds.includes(key);

                              return (
                                <div
                                  key={`dco-${index}`}
                                  className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center gap-2"
                                >
                                  <span className="font-medium">
                                    {label}
                                    {isMandatory && (
                                      <span className="text-exit ml-1">*</span>
                                    )}
                                    :
                                  </span>

                                  {fileLink ? (
                                    <div className="flex items-center gap-2">
                                      <FileViewer
                                        fileLink={fileLink}
                                        celldata=""
                                      />
                                      {shouldShowDelete && (
                                        <MdDelete
                                          className="cursor-pointer h-6 w-6 text-exit my-auto"
                                          onClick={() => deleteImageData(key)}
                                        />
                                      )}
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-4">
                                      <input
                                        type="file"
                                        id={`upload_${key}`}
                                        title={`Upload document for ${label}`}
                                        name="uploadDoc"
                                        onChange={(event) =>
                                          handleFileChange(event, key)
                                        }
                                        className="flex h-9 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                      />
                                      <Button
                                        variant="save"
                                        onClick={() => UploadPhoto(key, label)}
                                      >
                                        Upload Document
                                      </Button>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {popupdata.status_khud_ka == null && (
                          <>
                            <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-2 ml-2 lg:ml-6">
                              <div className="w-full">
                                <div>
                                  <Ainput
                                    value={Amount}
                                    name="Amount"
                                    handleInputChange={handleAmount}
                                    title="Enter Refund Amount"
                                    type="text"
                                  />
                                </div>
                                <div className="flex mt-2">
                                  {parseInt(popupdata?.Booking_Amt_Actual) || 0}{" "}
                                  + {parseInt(popupdata.Adnl_Amt) || 0} -{" "}
                                  {parseInt(popupdata.Cncl_Charges) || 0}
                                </div>
                              </div>
                            </div>
                            <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-2 font-semibold uppercase ml-2 lg:ml-6">
                              <Ainput
                                title="Remark"
                                type="text"
                                name="remark"
                                value={remark}
                                handleInputChange={handleRemark}
                              />
                            </div>
                            <div className="flex justify-start">
                              <div className="col-span-12 lg:col-span-3 flex py-0.5 lg:py-2 font-semibold uppercase ml-2 lg:ml-6">
                                <Button
                                  variant={"update"}
                                  onClick={approver}
                                  // onClick={() => console.log(popupdata)}
                                >
                                  Approve
                                </Button>
                              </div>
                              <div className="col-span-12 lg:col-span-3 flex py-0.5 lg:py-2 font-semibold uppercase ml-2 lg:ml-6">
                                <Button variant={"print"} onClick={reject}>
                                  Reject
                                </Button>
                              </div>
                            </div>
                          </>
                        )}
                        {popupdata.Fin_Appr == "0" &&
                          user?.EMPCODE == popupdata.Appr_1_Code && (
                            <>
                              <div className="col-span-12 py-0.5 lg:py-2 gap-x-2">
                                <div className="grid grid-cols-12 gap-2">
                                  {DocDataemp
                                    // Sort by Misc_Dtl1 ascending so the order is correct
                                    .slice() // clone to avoid mutating original
                                    .sort(
                                      (a, b) =>
                                        Number(a.Misc_Dtl1) -
                                        Number(b.Misc_Dtl1)
                                    )
                                    .map((data, index) => {
                                      const id = data.Misc_Dtl1;
                                      const label =
                                        data.Misc_Name?.trim().toUpperCase();
                                      const isCancelledCheque =
                                        label === "CANCELLED CHEQUE COPY";
                                      const isMandatory =
                                        data.Misc_Dtl2 === "1";
                                      const idStr = id.toString();

                                      // When Cancelled Cheque and result1 === 1, show dialog open button
                                      // if (isCancelledCheque && result1 === 1) {
                                      //   const idStr = id.toString();
                                      //   const isChequeAttached =
                                      //     hasImagesObject.hasOwnProperty(idStr);

                                      //   return (
                                      //     <div
                                      //       key={index}
                                      //       className="col-span-12 sm:col-span-6 lg:col-span-4"
                                      //     >
                                      //       <Button
                                      //         variant="save"
                                      //         onClick={() => {
                                      //           setCancelledCheque(label);
                                      //           setTexttt(label);
                                      //           setIndexxxx(id);
                                      //           setIsDialogOpen1(true);
                                      //         }}
                                      //         className={`mx-auto w-full text-sm ${
                                      //           isChequeAttached
                                      //             ? "bg-yellow dark:bg-yellow text-white"
                                      //             : ""
                                      //         }`}
                                      //       >
                                      //         ENTER CUSTOMER BANK DETAILS
                                      //       </Button>
                                      //     </div>
                                      //   );
                                      // }

                                      // For others (or Cancelled Cheque when result1 !== 1), show upload buttons + image preview
                                      const hasImage =
                                        hasImagesObject.hasOwnProperty(idStr);
                                      console.log(id, "ididididididid");
                                      console.log(
                                        refundIds,
                                        "refundIdsrefundIdsrefundIdsrefundIds"
                                      );
                                      const showDelete =
                                        hasImage && refundIds.includes(id);
                                      return (
                                        <div
                                          key={index}
                                          className="col-span-12 sm:col-span-6 lg:col-span-4"
                                        >
                                          <Button
                                            variant="outline"
                                            onClick={() =>
                                              updatedata(id, label)
                                            }
                                            className={`mx-auto w-full text-sm ${
                                              isValueInState(id)
                                                ? "bg-yellow dark:bg-yellow text-white dark:bg-opacity-100"
                                                : ""
                                            }`}
                                          >
                                            {label}
                                            {isMandatory && (
                                              <span className="text-exit ml-1">
                                                *
                                              </span>
                                            )}
                                          </Button>

                                          {hasImage && (
                                            <div className="mx-auto w-full flex flex-wrap justify-center items-center mt-1">
                                              <FileViewer
                                                fileLink={
                                                  hasImagesObject[idStr]
                                                }
                                                celldata=""
                                              />
                                              {showDelete && (
                                                <MdDelete
                                                  className="cursor-pointer h-6 w-1/2 text-exit my-auto"
                                                  onClick={() =>
                                                    deleteImageData(id)
                                                  }
                                                />
                                              )}
                                            </div>
                                          )}
                                        </div>
                                      );
                                    })}
                                </div>
                              </div>
                              <div className=" col-span-12 flex flex-col items-center justify-center bg-gray-100">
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
                                      ref={imageInputRef}
                                      name="uploadDoc"
                                      onChange={(event) =>
                                        handleFileChange(event, Indexxxx)
                                      }
                                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                    />
                                    <Button
                                      variant="save"
                                      onClick={() => {
                                        UploadPhoto(Indexxxx, texttttttt); // ✅ Pass the state values set by updatedata
                                      }}
                                    >
                                      Upload Document
                                    </Button>
                                  </div>
                                </div>
                              </div>
                              <div className="col-span-12 flex flex-col lg:flex-row gap-4 py-0.5 lg:py-2 font-semibold ml-6">
                                <div className="flex-1">
                                  <Ainput
                                    title="Booking Amount"
                                    type="number"
                                    name="Booking_Amt_Actual"
                                    // readOnly={popupdata?.Refund_id ? "readonly" : ""}
                                    value={popupdata?.Booking_Amt_Actual}
                                    handleInputChange={handleInputChange}
                                  />
                                </div>
                                <div className="flex-1">
                                  <Ainput
                                    title="Additional Amount"
                                    type="number"
                                    name="Adnl_Amt"
                                    // readOnly={popupdata?.Refund_id ? "readonly" : ""}
                                    value={popupdata?.Adnl_Amt}
                                    handleInputChange={handleInputChange}
                                  />
                                </div>
                                <div className="flex-1">
                                  <Ainput
                                    title="Cancellation Charges"
                                    type="number"
                                    name="Cncl_Charges"
                                    // readOnly={popupdata?.Refund_id ? "readonly" : ""}
                                    value={popupdata?.Cncl_Charges}
                                    handleInputChange={handleInputChange}
                                  />
                                </div>
                                <div className="flex-1">
                                  <Ainput
                                    title="Final Amount"
                                    type="number"
                                    name="Final_Amount"
                                    // readOnly={popupdata?.Refund_id ? "readonly" : ""}
                                    value={
                                      (parseInt(
                                        popupdata?.Booking_Amt_Actual
                                      ) || 0) +
                                      (parseInt(popupdata.Adnl_Amt) || 0) -
                                      (parseInt(popupdata.Cncl_Charges) || 0)
                                    }
                                    handleInputChange={handleInputChange}
                                  />
                                </div>
                              </div>
                              <div className="col-span-12 flex py-2 mx-auto mb-2">
                                <Button
                                  variant={"update"}
                                  onClick={savedata}
                                  // onClick={() => console.log(popupdata)}
                                  className="mx-auto"
                                >
                                  Reapproval
                                </Button>
                              </div>
                            </>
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
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Approver2;
