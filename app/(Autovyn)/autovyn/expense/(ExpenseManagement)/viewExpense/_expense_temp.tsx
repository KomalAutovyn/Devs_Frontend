"use client";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import PaginatedTable from "@/components/Templates/PaginatedTable";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import {
  LuTarget,
  LuUserPlus,
  LuFileText,
  LuCircleX,
  LuDollarSign,
  LuClipboardCheck,
  LuRefreshCcwDot,
  LuTrendingDown,
  LuTrendingUp,
  LuClock,
  LuFolderOpen,
  LuClipboardX,
} from "react-icons/lu";
import { FiMinus } from "react-icons/fi";
import { Checkbox } from "antd";
import { useRouter } from "next/navigation";
import { Wallet } from "lucide-react";

function showSideAlert(message: any, type: any) {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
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
};

// Cell: ({ value }) => {
//   if (!value) return ""; // Check for null or undefined value and return empty string

//   const dateObj = new Date(value);

//   if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

//   const day = dateObj.getDate();
//   const month = dateObj.toLocaleString("default", { month: "long" });
//   const year = dateObj.getFullYear();
//   const formattedDate = `${day} ${month} ${year}`;

//   return formattedDate;
// },
const Approver2 = ({ isUser, isReport = false }) => {
  const Router = useRouter();
  const [filtereddata, setFiltereddata] = useState([]);
  const [tabelDatata, settabelDatata] = useState([]);
  const [remark, setRemark] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [column, setcolumn] = useState([]);
  const [showdata, setShowdata] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [selectedCardValue, setSelectedCardValue] = useState(null);
  const [popupdata, setPopupdata] = useState<OrderBooking>(intialpop);
  const [loader, setloader] = useState(false);
  const [D1, setD1] = useState(0);
  const [D2, setD2] = useState(0);
  const [D3, setD3] = useState(0);
  const [showOldData, setShowOldData] = useState(false);
  const [oldData, setOldData] = useState(null);
  const [datesforImg, setdatesforImg] = useState({});
  const fileRefs = useRef({});
  const inputRefs = useRef({});

  const getColor = (remaining, total) => {
    const spentPercentage = ((total - remaining) / total) * 100;
    if (spentPercentage < 50) return "badge-success"; // Green
    if (spentPercentage < 80) return "badge-warning"; // Yellow
    return "badge-error"; // Red
  };
  const user = useCurrentUser();
  const { toast } = useToast();
  const showdataforReapp = async () => {
    //show branch
    if (showOldData) {
      setShowOldData(false);
      return;
    }
    // setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/ShowBudget`,
        {
          popupdata,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // setIsClicked(false);
      setShowOldData(true);
      setOldData(result.data.data);
    } catch (err) {
      // setIsClicked(false);
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    const handleKey = async (e) => {
      if (e.key === "Escape") return;
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [isDialogOpen, Router]);

  useEffect(() => {
    if (isUser) {
      showdatafortable();
    } else {
      showdataforApprvertable();
    }
  }, []);
  useEffect(() => {
    filterByStatusD1D2D3(tabledata);
  }, [tabledata]);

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
    { Header: "Exp. Id", accessor: "Expense_Id" },
    {
      Header: "Date",
      accessor: "Created_At",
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
    { Header: "Employee Name", accessor: "emp_name" },
    { Header: "Template Name", accessor: "Template_Name" },
    { Header: "Total Exp.", accessor: "total_exp", align: "center" },
    { Header: "Total Exp. Amount", accessor: "total", align: "right" },
    { Header: "Remark", accessor: "REMARK" },
    { Header: "Branch", accessor: "emp_location" },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={`${
            row.original.Appr_1_Stat == 1
              ? "border-save border-2 p-1"
              : row.original.Appr_1_Stat == 0
              ? "border-exit border-2 p-1"
              : row.original.apr1_name
              ? "border-yellow border-2 p-1"
              : ""
          }`}
        >
          {row.original.apr1_name}
        </div>
      ),
    },
    { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ row }) => (
        <div
          className={`${
            row.original.Appr_2_Stat == 1
              ? "border-save border-2 p-1"
              : row.original.Appr_2_Stat == 0
              ? "border-exit border-2 p-1"
              : row.original.apr2_name
              ? "border-yellow border-2 p-1"
              : ""
          }`}
        >
          {row.original.apr2_name}
        </div>
      ),
    },
    { Header: "Approver 2 Remark", accessor: "Appr_2_Rem" },
    {
      Header: "Approver 3",
      accessor: "apr3_name",
      Cell: ({ row }) => (
        <div
          className={`${
            row.original.Appr_3_Stat == 1
              ? "border-sav border-2 p-1"
              : row.original.Appr_3_Stat == 0
              ? "border-exit border-2 p-1"
              : row.original.apr3_name
              ? "border-yellow border-2 p-1"
              : ""
          }`}
        >
          {row.original.apr3_name}
        </div>
      ),
    },
    { Header: "Approver 3 Remark", accessor: "Appr_3_Rem" },
  ];

  const changeTableData = (option) => {
    setSelectedCardValue(option);
    handleDateChange("status", option);
  };

  const renderDataCard = (
    title,
    icon,
    currentValue,
    previousValue,
    color,
    value
  ) => {
    return (
      <div
        onClick={() => changeTableData(value)}
        className="cursor-pointer  col-span-12 lg:col-span-2 bg-white hover:dark:bg-[#090E34] hover:bg-[#F5F5F5] dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4"
      >
        <div className="w-3/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
            <p className={`text-2xl text-${color}`}>{currentValue}</p>
          </p>
          <p className="hover:underline font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>
        </div>
        <div className="w-1/4 flex items-center gap-x-2">
          {previousValue}
          <div></div>
        </div>
      </div>
    );
  };
  function getCurrentDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();

    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${year}-${month}-${day}`;
  }

  function getMonthStartDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = "01";
    if (month < 10) month = "0" + month;
    return `${year}-${month}-${day}`;
  }

  const todayDate = getCurrentDate();
  const monthStartDate = getMonthStartDate();
  const [dates, setDates] = useState({
    DATE_FROM: monthStartDate,
    DATE_TO: todayDate,
    branch: user?.branch,
    status: 2,
    DRIVE: false,
  });

  const approver = async () => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/approveMainExpense`,
        {
          tran_id: popupdata,
          Appr_Code: user?.EMPCODE,
          Remark: remark,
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
      setRemark(null);
      // let updatedTableData = [...tabledata];
      // updatedTableData[popupdata?.index] = result.data?.data;
      // setTabledata(updatedTableData);
      // setFiltereddata(filterByStatus(tabledata, dates.status));
      // setIsDialogOpen(false)
      // setPopupdata(intialpop)
      setloader(false);
      showdataforApprvertable();
      setIsDialogOpen(false);
    } catch (err) {
      setloader(false);

      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
      setsellectedrowdata([]);
      setRemark(null);
    }
  };
  const reject = async () => {
    //reject button
    setloader(true);

    const tran_id = selectedrowdata;
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/RejectMainExpense/`,
        {
          tran_id: popupdata,
          Appr_Code: user?.EMPCODE,
          Remark: remark,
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

      // setsellectedrowdata([]);
      // setRemark(null);
      setloader(false);

      // let updatedTableData = [...tabledata];
      // updatedTableData[popupdata?.index] = result.data?.data;
      // setTabledata(updatedTableData);
      // setFiltereddata(filterByStatus(tabledata, dates.status));
      setRemark(null);
      showdataforApprvertable();
      setIsDialogOpen(false);
      // setIsDialogOpen(false)
      // setPopupdata(intialpop)
    } catch (err) {
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
      setloader(false);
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

  // const doubleclicked = (row, index) => {
  //   setcolumn([{ Header: 'SRNO', accessor: 'SRNO' }, ...row.column_array]);
  //   const expenseDetailsWithSrno = row.expense_details.map((item, index) => {
  //     return {
  //       SRNO: index + 1, // Add srno property, starting from 1
  //       ...item // Spread the original object properties
  //     };
  //   });

  //   // Call settabelDatata with the modified array
  //   setOldData({});
  //   setShowOldData(false);
  //   settabelDatata(expenseDetailsWithSrno);
  //   setRemark(null)
  //   setPopupdata(intialpop)
  //   setPopupdata({ ...row, index })
  //   setIsDialogOpen(true);
  //   setShowdata(true)
  // };

  const handleFileChange = (event, rowIndex) => {
    const file = event.target.files[0];
    if (file) {
      fileRefs.current[rowIndex] = file;
    }
  };

  const handleUploadClick = async (rowIndex, rowData) => {
    const file = fileRefs.current[rowIndex];
  
    if (!file) {
      console.error("No file selected");
      Swal.fire({
        icon: "info",
        title: "No file selected",
      });
      return;
    }
  
    const formData = new FormData();
    formData.append("file", file);
    formData.append("UTD", rowData.UTD);
  
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/uploadeddocument`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
  
      showSideAlert("Document Uploaded Successfully", "success");
  
      // ✅ Clear the input value
      if (inputRefs.current[rowIndex]) {
        inputRefs.current[rowIndex].value = "";
      }
  
      // ✅ Clear the file from fileRefs if needed
      delete fileRefs.current[rowIndex];
  
      window.location.reload();
  
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };
  

  const doubleclicked = (row, index) => {
    console.log(selectedCardValue, "selectedCardValue");
    const isPending = dates?.status == "2";

    const processedColumns = row.column_array
      .map((col) => {
        if (col.Header === "UPLOADFILE" || col.Header === "UPLOAD") {
          const fileValue = row.expense_details[0]?.[col.accessor];
          const baseUrl = "https://erp.autovyn.com/backend/fetch?filePath=";

          if (!fileValue || fileValue === baseUrl || fileValue.trim() === "") {
            return null;
          }

          const isImage = /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(fileValue);

          return {
            ...col,
            Cell: ({ value }) => (
              <div style={{ width: "50px", height: "50px" }}>
                {isImage ? (
                  <img
                    src={value}
                    alt="Uploaded file"
                    style={{ maxWidth: "100%", maxHeight: "100%" }}
                    onClick={() => window.open(value, "_blank")}
                  />
                ) : (
                  <a href={value} target="_blank" rel="noopener noreferrer">
                    View File
                  </a>
                )}
              </div>
            ),
          };
        }
        return col;
      })
      .filter(Boolean);

    // ✅ Add Upload Button column only if pending
    if (isPending) {
      processedColumns.push({
        Header: "Select File",
        accessor: "fileInput",
        Cell: ({ row }) => {
          const inputId = `file-input-${row.index}`;
          return (
            <input
              id={inputId}
              type="file"
              name="uploadDoc"
              ref={(el) => (inputRefs.current[row.index] = el)} // store reference
              onChange={(event) => handleFileChange(event, row.index)}
              className="rounded-md text-sm"
            />
          );
        },
      });

      // ✅ Add upload button column
      processedColumns.push({
        Header: "Upload Action",
        accessor: "uploadBtn",
        Cell: ({ row }) => (
          <Button
            variant="save"
            onClick={() => handleUploadClick(row.index, row.original)}
          >
            Upload
          </Button>
        ),
      });
    }

    // Add SRNO
    setcolumn([{ Header: "SRNO", accessor: "SRNO" }, ...processedColumns]);

    // Prepare row data with SRNO
    const expenseDetailsWithSrno = row.expense_details.map((item, index) => ({
      SRNO: index + 1,
      ...item,
    }));

    setOldData({});
    setShowOldData(false);
    settabelDatata(expenseDetailsWithSrno);
    setRemark(null);
    setPopupdata(intialpop);
    setPopupdata({ ...row, index });
    setIsDialogOpen(true);
    setShowdata(true);
  };

  const handleUpload = (rowData) => {
    console.log("Upload clicked for row:", rowData);
    // Open dialog, file input, upload logic here
  };

  function filterByStatus(data, status) {
    if (isUser) {
      return data.filter((item) => item.Fin_Appr == status);
    } else {
      return data.filter((item) => item.status_khud_ka == status);
    }
  }
  function filterByStatusD1D2D3(data) {
    console.log(data, "akjsdhkasdhkjsajd");
    if (isUser) {
      setD1(data.filter((item) => item.Fin_Appr == null)?.length);
      setD2(data.filter((item) => item.Fin_Appr == 1)?.length);
      setD3(data.filter((item) => item.Fin_Appr == 0)?.length);
    } else {
      setD1(data.filter((item) => item.status_khud_ka == null)?.length);
      setD2(data.filter((item) => item.status_khud_ka == 1)?.length);
      setD3(data.filter((item) => item.status_khud_ka == 0)?.length);
    }
  }
  useEffect(() => {
    setFiltereddata([]);
    let newVlaue = dates.status;
    if (dates.status == 2) {
      newVlaue = null;
    }
    setFiltereddata(filterByStatus(tabledata, newVlaue));
  }, [dates.status]);
  const showdatafortable = async () => {
    setloader(true);
    setFiltereddata([]);
    setTabledata([]);
    setsellectedrowdata([]);
    try {
      if (dates.status == "") {
        toast({
          title: `Please Select Status`,
          variant: "destructive",
        });
      } else {
        try {
          let url = `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/viewExpense`;
          if (isReport) {
            url = `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/viewExpenseLOcationReport`;
          }
          const result = await axios.post(
            url,
            {
              username: user?.name,
              dateFrom: dates.DATE_FROM,
              dateto: dates.DATE_TO,
              status: dates.status,
              EMPCODE: isReport ? "" : user?.EMPCODE,
              location: user?.branch,
              Team: dates.DRIVE,
            },
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          console.log(result, "ssk");
          setTabledata(result.data);
          let status;
          if (dates.status == 2) {
            status = null;
          } else {
            status = dates.status;
          }
          setloader(false);
          console.log(result.data);
          setFiltereddata(filterByStatus(result.data, status));
        } catch (err) {
          setloader(false);

          console.log(err);
        }
      }
    } catch (error) {
    } finally {
      setloader(false);
    }
  };
  const showdataforApprvertable = async () => {
    setloader(true);
    setFiltereddata([]);
    setTabledata([]);
    setsellectedrowdata([]);
    try {
      console.log(dates.status);
      if (dates?.status == "") {
        toast({
          title: `Please Select Status 1`,
          variant: "destructive",
        });
      } else {
        try {
          const result = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/ApproveViewExpense`,
            {
              username: user?.name,
              dateFrom: dates.DATE_FROM,
              dateto: dates.DATE_TO,
              location: user?.branch,
              status: dates.status,
              EMPCODE: user?.EMPCODE,
              // emp_dms_code: user?.emp_dms_code
            },
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          console.log(result, "ssk");
          setTabledata(result.data);
          let status;
          if (dates.status == 2) {
            status = null;
          } else {
            status = dates.status;
          }
          setFiltereddata(filterByStatus(result.data, status));
          setloader(false);
        } catch (err) {
          setloader(false);
          console.log(err);
        }
      }
    } catch (error) {
    } finally {
      setloader(false);
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase items-center ">
                <Wallet className="w-8 h-8 text-green-500"  size={30} title="Expense Management" />
                <div>
                  {" "}
                  {isReport
                    ? "Location wise Expense Report"
                    : isUser
                    ? "EXPENSE ADDED BY YOU"
                    : "EXPENSE APPROVER GRID"}
                </div>
              </div>
              <div className="flex ">
                <Button variant={"print"} onClick={() => history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-2 md:grid-cols-12 lg:gap-3 gap-1  shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2 ">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2 ">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          {isUser && !isReport && (
            <div className="md:col-span-2 flex items-end">
              <label
                htmlFor="DRIVE"
                onClick={() => handleDateChange("DRIVE", !dates.DRIVE)}
                className={`hover:shadow-md
                  cursor-pointer text-center flex justify-between px-2 w-full bg-[#dbeafe]  
                  ${
                    dates.DRIVE
                      ? "text-[#1e40af] dark:bg-[#dbeafe]"
                      : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  }
                    rounded h-[34px] flex items-center shadow-sm shadow-dark font-medium`}
              >
                <Checkbox checked={dates.DRIVE} className="mr-2" name="DRIVE" />

                {`Include Team`}
              </label>
            </div>
          )}
          <div className="md:col-span-2">
            <div className="h-full flex items-end">
              <Button
                onClick={isUser ? showdatafortable : showdataforApprvertable}
                variant={"save"}
              >
                Show
              </Button>
            </div>
          </div>
          {/* <div className="md:col-span-3"></div> */}
          <div className="md:col-span-12 col-span-2">
            <div className="md:flex gap-2 mt-2">
              <div className="mt-1">
                {renderDataCard(
                  "PENDING EXPENSE",
                  <LuClock className="text-yellow" size={24} />, // Assuming a clock or pending icon
                  D1,
                  <FiMinus className="text-yellow" size={30} />,
                  "yellow",
                  "2"
                )}
              </div>
              <div className="mt-1">
                {renderDataCard(
                  "APPROVED EXPENSE",
                  <LuClipboardCheck className="text-primary" size={24} />,
                  D2,
                  <LuTrendingUp className="text-save" size={30} />,
                  "primary",
                  "1"
                )}
              </div>
              <div className="mt-1">
                {renderDataCard(
                  "REJECTED EXPENSE",
                  <LuClipboardX className="text-exit" size={24} />,
                  D3,
                  <LuTrendingDown className="text-exit" size={30} />,
                  "exit",
                  "0"
                )}
              </div>
            </div>
          </div>
          <div className="md:col-span-12 col-span-2">
            {filtereddata.length > 200 ? (
              <>
                <PaginatedTable
                  columns={columns1}
                  selectValue="Expense_Id"
                  data={filtereddata}
                  setsellectedrowdata={setsellectedrowdata}
                  height="400px"
                  onRowDoubleClick={doubleclicked}
                  key={dates.status}
                />
              </>
            ) : (
              <>
                <DataTable
                  status={dates.status}
                  columns={columns1}
                  selectValue="Expense_Id"
                  data={filtereddata}
                  setsellectedrowdata={setsellectedrowdata}
                  height="400px"
                  onRowDoubleClick={doubleclicked}
                  key={dates.status}
                />
              </>
            )}
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop backdrop-blur-sm bg-off   max-w-screen-xl h-[700px] ">
          <DialogHeader>
            <DialogTitle>{popupdata.emp_name} ' s Details</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 h-full text-xs lg:text-sm  items-start">
                <div className="col-span-12">
                  <Button
                    onClick={showdataforReapp}
                    className="mb-2"
                    variant={"save"}
                  >
                    Show Budget
                  </Button>
                </div>
                {showOldData && oldData && (
                  <div className="col-span-12 mx-auto ">
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                      {/* Financial Year */}
                      <div className="card bg-white dark:bg-dark rounded shadow shadow-dark p-4">
                        <h3 className="text-lg font-semibold">
                          Financial Year
                        </h3>
                        <p className="text-xl font-bold">
                          {oldData?.financialYear}
                        </p>
                      </div>

                      {/* Current Month */}
                      <div className="card bg-white dark:bg-dark rounded shadow shadow-dark p-4">
                        <h3 className="text-lg font-semibold">Expense Date</h3>
                        <p className="text-xl font-bold">
                          {oldData?.date?.toLocaleString("en-US", {
                            month: "long",
                          })}
                        </p>
                      </div>

                      {/* Yearly Budget */}
                      <div className="card bg-white dark:bg-dark rounded shadow shadow-dark p-4">
                        <h3 className="text-lg font-semibold">Yearly Budget</h3>
                        <p className="text-xl font-bold">
                          ₹{oldData?.yearlyBudget?.toString()}
                        </p>
                      </div>

                      {/* YTD Expense */}
                      <div className="card bg-white dark:bg-dark rounded shadow shadow-dark p-4">
                        <h3 className="text-lg font-semibold">YTD Expense</h3>
                        <p className="text-xl font-bold text-red-500">
                          ₹{oldData?.ytdSpent?.toString()}
                        </p>
                        <span className={`badge  mt-2`}>
                          {oldData?.remainingYTD?.toString()} Left
                        </span>
                      </div>

                      {/* Monthly Budget */}
                      <div className="card bg-white dark:bg-dark rounded shadow shadow-dark p-4">
                        <h3 className="text-lg font-semibold">
                          Monthly Budget
                        </h3>
                        <p className="text-xl font-bold">
                          ₹{oldData?.monthlyBudget?.toString()}
                        </p>
                      </div>

                      {/* MTD Expense */}
                      <div className="card bg-white dark:bg-dark rounded shadow shadow-dark p-4">
                        <h3 className="text-lg font-semibold">MTD Expense</h3>
                        <p className="text-xl font-bold text-red-500">
                          ₹{oldData?.mtdSpent?.toString()}
                        </p>
                        <span className={`badge mt-2`}>
                          {oldData?.remainingMTD?.toString()} Left
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                {showdata && (
                  <>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold text-exit  uppercase ml-6">
                        Total Amount: {popupdata.total}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Total Exp.: {popupdata.total_exp}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Added by: {popupdata.Created_emp_name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Template Name: {popupdata.Template_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Approver 1 Remark: {popupdata.Appr_1_Rem}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Approver 2 Remark: {popupdata.Appr_2_Rem}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Status:{" "}
                        {popupdata.Fin_Appr == 1
                          ? "Approved"
                          : popupdata.Fin_Appr == 0
                          ? "Rejected"
                          : "Pending"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Remark: {popupdata.REMARK}
                      </div>
                    </div>
                    <div className="col-span-12 mt-4">
                      <DataTable
                        status={dates.status}
                        columns={column}
                        selectValue="tran_id"
                        data={tabelDatata}
                        setsellectedrowdata={setsellectedrowdata}
                        height="300px"
                        key={JSON.stringify(tabelDatata)}
                      />
                    </div>
                    {!isUser && popupdata.status_appr == null && (
                      <>
                        <div className="w-full md:flex gap-4 col-span-12">
                          <Ainput
                            title="Remark"
                            type="text"
                            name="remark"
                            className="w-full"
                            value={remark}
                            handleInputChange={handleRemark}
                            tabIndex={-1}
                          />
                          <div className="flex gap-4 w-1/2 sm:w-full col-span-12 items-end mt-3">
                            <Button variant="update" onClick={approver}>
                              Approve
                            </Button>
                            <Button variant="print" onClick={reject}>
                              Reject
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </DialogDescription>
          </DialogHeader>
          <HashloaderComponent isLoading={loader} />
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={loader} />
    </div>
  );
};

export default Approver2;
