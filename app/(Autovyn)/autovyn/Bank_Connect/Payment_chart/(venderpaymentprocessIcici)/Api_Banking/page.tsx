"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Swal from "sweetalert2";
import { Checkbox } from "antd";
import FileViewer from "@/components/atoms/FileviewerBank";
import DataTableTemplate from "@/components/Templates/reactTable"; // Alias for the first import
import DataTable from "../vendortable";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useFormData } from "../Context/FormDataContext";
import { FaCheckCircle, FaTimesCircle, FaSpinner } from "react-icons/fa";
import Fselect from "@/components/atoms/Fselect";
import { FaFileExcel } from "react-icons/fa";
import { FaFilePdf } from "react-icons/fa6";
import { CiFileOn } from "react-icons/ci";
import { CgSpinner } from "react-icons/cg";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoTimeOutline,
} from "react-icons/io5";
import { TbRefresh } from "react-icons/tb";
import LedgBalance from "./LedgBalance";
import SelectSearch from "@/components/atoms/Select";
import ATextArea from "@/components/atoms/textArea";
import Acheckbox from "@/components/atoms/Checkbox";
import { RiBankFill } from "react-icons/ri";
import { AiOutlineCheckCircle, AiOutlineQuestionCircle } from "react-icons/ai";
import LottieAnimation from "@/components/atoms/LottieAnimation";
import ApiExplorer from "./EnquiryApi";

const Status = [
  {
    value: 0,
    label: "Pending",
  },
  {
    value: 1,
    label: "Failed Cases",
  },
  {
    value: 2,
    label: "Payment Done",
  },
  {
    value: 3,
    label: "Rejected",
  },
];

const pymtdone = [
  {
    value: 0,
    label: "No",
  },
  {
    value: 1,
    label: "Yes",
  },
];

function Accounts() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const formatDateToDDMMYYYY = (dateInput) => {
    const date = new Date(dateInput);
    const day = String(date.getDate()).padStart(2, "0"); // Add leading 0 if necessary
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed in JS
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const columns2 = [
    { Header: "Date", accessor: "TXN_DATE" },
    { Header: "Transaction", accessor: "TXN_NO" },
    { Header: "Debit", accessor: "Debit" },
    { Header: "Credit", accessor: "Credit" },
    { Header: "Balance", accessor: "BALANCE" },
    { Header: "Remarks", accessor: "REMARKS" },
  ];
  const columns = [
    {
      Header: "ID",
      accessor: "acnt_id",
      width: "10px",
      HeaderAlign: "center",
      Cell: ({ row }) => (
        <div className="flex items-center gap-1">
          {row.original.acnt_id}
          {row.original.Is_Hold === 1 && (
            <span title="On Hold" className="text-orange-500">
              🟠
              {/* (pause/hold) */}
            </span>
          )}
        </div>
      ),
    },
    {
      Header: "Vch Date",
      accessor: "Acnt_Date",
      Cell: ({ value }) => formatDateToDDMMYYYY(value), // Format the value to fixed two decimal places
      HeaderAlign: "center",
    },
    { Header: "Debit Acc", accessor: "DEBIT_ACC", HeaderAlign: "center" },
    { Header: "Vch Type", accessor: "vch_type", HeaderAlign: "center" },
    { Header: "Payment Type", accessor: "Pymt_type", HeaderAlign: "center" },
    {
      Header: "Vendor",
      accessor: "Party_Name",
      Cell: ({ value }) => <div className="w-[220px] truncate">{value}</div>,
      headerClassName: "w-[220px]",
      HeaderAlign: "center",
    },
    { Header: "Branch", accessor: "Location", HeaderAlign: "center" },
    // {
    //   Header: "Amount",
    //   accessor: "Post_Amt",
    //   align: "right",
    //   Cell: ({ value }) => parseFloat(value).toFixed(2) // Format the value to fixed two decimal places
    // },
    {
      Header: "Amount",
      accessor: "Post_Amt",
      align: "right",
      Cell: ({ value }) =>
        new Intl.NumberFormat("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value), // Format the value in Indian format with two decimal places
      HeaderAlign: "center",
    },
    { Header: "Created By", accessor: "USER_NAME_", HeaderAlign: "center" },
    {
      Header: "Approver 1",
      accessor: "apr1_name1",
      Cell: ({ row }: { row: any }) => (
        <div
          title={row.original.apr1_name}
          className={`border-2 px-1 ${row.original.Approver_1
            ? "border-save"
            : row.original.Reject_1
              ? "border-exit"
              : "border-yellow"
            }`}
        >
          {row.original.App1_Date
            ? `${row.original.App1_Date} ${row.original.App1_Time}`
            : row.original.Rej1_Date
              ? `${row.original.Rej1_Date} ${row.original.Rej1_Time}`
              : row.original.apr1_name}
        </div>
      ),
      HeaderAlign: "center",
    },
    {
      Header: "Approver 1 Name",
      Hidden: true,
      accessor: "apr1_name",
      HeaderAlign: "center",
    },
    {
      Header: "Approver 2",
      accessor: "apr2_name1",
      Cell: ({ row }) => (
        <div
          title={row.original.apr2_name}
          className={`border-2 px-1 ${row.original.Approver_2
            ? "border-save"
            : row.original.Reject_2
              ? "border-exit"
              : "border-yellow"
            }`}
        >
          {row.original.App2_Date
            ? `${row.original.App2_Date} ${row.original.App2_Time}`
            : row.original.Rej2_Date
              ? `${row.original.Rej2_Date} ${row.original.Rej2_Time}`
              : row.original.apr2_name}
        </div>
      ),
      HeaderAlign: "center",
    },
    {
      Header: "Approver 2 Name",
      Hidden: true,
      accessor: "apr2_name",
      HeaderAlign: "center",
    },
    {
      Header: "Approver 3",
      accessor: "apr3_name1",
      Cell: ({ row }) => (
        <div
          title={row.original.apr3_name}
          className={`border-2 px-1 ${row.original.Approver_3
            ? "border-save"
            : row.original.Reject_3
              ? "border-exit"
              : "border-yellow"
            }`}
        >
          {row.original.App3_Date
            ? `${row.original.App3_Date} ${row.original.App3_Time}`
            : row.original.Re3_Date
              ? `${row.original.Rej3_Date} ${row.original.Rej3_Time}`
              : row.original.apr3_name}
        </div>
      ),
      HeaderAlign: "center",
    },
    {
      Header: "Approver 3 Name",
      Hidden: true,
      accessor: "apr3_name",
      HeaderAlign: "center",
    },
  ];

  const user = useCurrentUser();

  function getCurrentDate(monthsBack = 0, daysBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    today.setDate(today.getDate() - daysBack);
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
  const OneDayBackDate = getCurrentDate(1, 0);

  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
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
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: OneDayBackDate,
    DATE_TO: currentDate,
    DATEFROM: currentDate,
    DATETO: currentDate,
    Status: "",
    branch: "",
    Image: "",
    DRIVE: "pending",
    ACCOUNTNO: "",
    BALANCE: 0,
    TimeStamp: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [tabledataStatement, setTabledataStatement] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpenOtp, setIsDialogOpenOtp] = useState(false);
  const [isDialogOpenOtppayment, setIsDialogOpenOtpPayment] = useState(false);
  const [MustOpen, setMustOpen] = useState(false);
  const [MustOpenPayment, setMustOpenPayment] = useState(false);
  const [rowData, setRowData] = useState<any>({});
  const [Department, setDepartment] = useState<any>([]);
  const [ACCOUNTNO, setACCOUNTNO] = useState([]);
  const [ACCOUNTNOView, setACCOUNTNOView] = useState([]);
  const { formData: Auth, setFormData }: any = useFormData();
  const [showdata, setShowdata] = useState(true);
  const [rejectremark, setRejectremark] = useState("");
  const [ShowLedger, setShowLedger] = useState(false);
  const [Otp, setOtp] = useState("");
  const [OtpPayment, setOtpPayment] = useState("");
  const Router = useRouter();
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [buttonState, setButtonState] = useState(""); // '' for idle, 'loading', 'success', 'error'
  const [revokebuttonState, setrevokebuttonState] = useState(""); // for Revoke status '' for idle, 'loading', 'success', 'error'
  const [showModal, setShowModal] = useState(false);
  const [statementShowModal, setStatementShowModal] = useState(false);
  const [responses, setResponses] = useState([]); // Store responses from the server
  const [isProcessing, setIsProcessing] = useState(false); // Track processing state
  const [isProcessingUnapprove, setIsProcessingUnapprove] = useState(false); // Track processing state
  const [isProcessingBalance, setisProcessingBalance] = useState(false); // Track processing state
  const [isProcessingEnquiry, setisProcessingEnquiry] = useState(false); // Track processing state
  const [isProcessingBalanceStatement, setisProcessingStatement] =
    useState(false); // Track processing state
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal open state
  const [MustOpenApprove, setMustOpenApprove] = useState(false);
  const [IsTableApi, setIsTableApi] = useState(false); // Track processing state
  const [IsAccountApi, setIsAccountApi] = useState(false); // Track processing state
  const [IsDepartmentUpdateApi, setIsDepartmentUpdateApi] = useState(false); // Track processing state
  const [dataCounts, setdataCounts] = useState({});
  const [TeamView, setTeamView] = useState(false);
  const [Open, setOpen] = useState(false);

  const [isOnHold, setIsOnHold] = useState(false);
  const [IsVerifyAccountApi, setIsVerifyAccountApi] = useState(false);
  const [ViewAccountData, SetViewAccountData] = useState(false); // controls showing icon
  const [showAccountTooltip, setshowAccountTooltip] = useState(false);
  const [AccountData, setAccountData] = useState(null);
  const [accountButtonVariant, setAccountButtonVariant] = useState<
    "save" | "update"
  >("save");
  const [accountButtonLabel, setAccountButtonLabel] = useState<
    "Verify" | "Verified"
  >("Verify");

  const [IsVerifyIFSCApi, setIsVerifyIFSCApi] = useState(false);
  const [ViewIFSCData, setViewIFSCData] = useState(false); // controls showing icon
  const [showIFSCTooltip, setshowIFSCTooltip] = useState(false);
  const [IFSCData, setIFSCData] = useState(null);
  const [IFSCButtonVariant, setIFSCButtonVariant] = useState<"save" | "update">(
    "save"
  );
  const [IFSCButtonLabel, setIFSCButtonLabel] = useState<"Verify" | "Verified">(
    "Verify"
  );

  const baseUrl = process.env.NEXT_PUBLIC_URL_BANK;
  // const baseUrl = "http://localhost:5000";

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue =
        "Are you sure you want to reload? Verification will be required again.";
    };

    // Attach the event listener
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      // Clean up the event listener
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  const callDriveHoldApi = async (type) => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/UpdateIsHold`,
        {
          Acnt_Id: rowData?.acnt_id,
          Type: type,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      showSideAlert(`${result.data.Message}`, "success");
      tabledataapi();
      setIsDialogOpen(false);
      if (result.status === 201) {
        showSideAlert(`${result.data.Message}`, "info");
      }
    } catch (error) {
      console.error("Error calling hold API:", error);
    }
  };

  const handleDateChange = async (name, value) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value?.toString(),
    }));

    if (name === "ACCOUNTNO") {
      const result1 = ACCOUNTNO.find((item) => item.value == value);
      const label = result1 ? result1.label : "Label not found";
      setDates((prevData) => ({
        ...prevData,
        ACC_LABEL: label?.toString(),
      }));
    }
  };

  const handleCheckboxChange = async () => {
    const newChecked = !isOnHold;

    await callDriveHoldApi(newChecked ? 1 : 2);
    setRowData((prev) => ({
      ...prev,
      IsHold: newChecked ? 1 : 0,
    }));
    setIsOnHold(newChecked);
  };

  const handleCloseDialog = () => {
    setIsDialogOpenOtp(false);
    Router.back(); // Navigate to previous page
  };

  useEffect(() => {
    if (MustOpen) {
      setIsDialogOpenOtp(true);
    } else {
      setIsDialogOpenOtp(false);
    }
  }, [isDialogOpenOtp]);
  useEffect(() => {
    if (MustOpenPayment) {
      setIsDialogOpenOtpPayment(true);
    } else {
      setIsDialogOpenOtpPayment(false);
    }
  }, [isDialogOpenOtppayment]);

  const [hasImages, setHasImages] = useState([""]);
  const [chqImage, setchqImage] = useState([]);
  const [messages, setMessages] = useState<any>([]);
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen1, setisDialogOpen1] = useState(false);
  const [IsMessages, setIsMessages] = useState<any>([]);
  const [popupdata, setPopupdata] = useState({
    Approver: "",
    Remark: "",
  });
  const [ApproverOption, setApproverOption] = useState([]);

  useEffect(() => {
    const handleKey = async (e) => {
      // ⛔ If Escape is pressed, exit early
      if (e.key === "Escape") return;

      // ✅ Ctrl + E logic
      // if (e.ctrlKey && e.key.toLowerCase() === 'e') {
      //   e.preventDefault(); // prevent default browser action

      //   if (isDialogOpen1) {
      //     setisDialogOpen1(false); // Close inner dialog
      //   } else if (isDialogOpen) {
      //     setIsDialogOpen(false); // Close outer dialog
      //   } else {
      //     // Ask for confirmation
      //     const confirmed = await Swal.fire({
      //       icon: 'warning',
      //       title: `User Confirmation`,
      //       text: `Do you want to exit the home page?`,
      //       confirmButtonText: 'YES',
      //       cancelButtonText: 'NO',
      //       showCancelButton: true,
      //     });

      //     if (confirmed.isConfirmed) {
      //       Router.push("/autovyn");
      //     }
      //   }
      // }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [isDialogOpen, isDialogOpen1, Router]);

  const SendApprovalMessage = async () => {
    console.log(user?.DemoCarOtp, "DemoCarOtp");
    console.log(rowData, "rowData");
    setIsMessages([]);
    setisDialogOpen1(true);
    await ApproverOptionData(rowData?.acnt_id);
  };

  const SendApproverMsg = async () => {
    if (!popupdata.Approver || !popupdata.Remark.trim()) {
      showSideAlert("Please select an approver and add a remark.", "info");
      return;
    }
    console.log(popupdata, "komalnuwalll");
    console.log(rowData, "rowData");
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/SendApproverMsg`,
        {
          Approver: popupdata.Approver,
          Remark: popupdata.Remark,
          Empcode: user?.name,
          type: 1,
          Customer: rowData?.Party_Name,
          Branch: rowData?.Location,
          Acnt_Id: rowData?.acnt_id,
          Acnt_Date: rowData?.Acnt_Date,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      //  Swal.fire({
      //     icon: "success",
      //     title: `Message Sent`,
      //     text: `The message has been delivered to the approver ${popupdata.Approver} successfully.`,
      //   })

      showSideAlert(
        `The message has been delivered to the approver ${popupdata.Approver} successfully.`,
        "success"
      );
      setPopupdata([]);
      setIsMessages([]);
      setisDialogOpen1(false);
    } catch (error) {
      console.error("Error resending message:", error);
    }
  };

  const createDummyMessagesForApprover = (data: any[]) => {
    let messageId = 1;
    const dummyMessages: any[] = [];

    const formatDate = (isoDate: string): string => {
      const [year, month, day] = isoDate.split("-");
      return `${day}-${month}-${year}`;
    };

    const createMessage = (
      Sender: string,
      Receiver: string,
      number: string,
      date: string,
      Party_Msg: string
    ) => ({
      id: messageId++,
      Sender: Sender || "Unknown",
      Receiver: Receiver || "Unknown",
      date: date || "Unknown",
      number: `+91 ${number}`,
      message: Party_Msg,
    });

    data.forEach((contact) => {
      if (contact.Party_Name) {
        let modifiedMessage = contact.Message;

        // Replace bold markers
        modifiedMessage = modifiedMessage.replace(
          /\*Customer:\*/g,
          "<strong>Customer:</strong>"
        );
        modifiedMessage = modifiedMessage.replace(
          /\*Branch:\*/g,
          "<strong>Branch:</strong>"
        );
        modifiedMessage = modifiedMessage.replace(
          /\*Vch Date:\*/g,
          "<strong>Vch Date:</strong>"
        );

        dummyMessages.push(
          createMessage(
            contact.Send_Empcode,
            contact.Recieve_Empcode,
            contact.Recieve_Empcode_No,
            formatDate(contact.Acnt_Date),
            modifiedMessage
          )
        );
      }
    });

    return dummyMessages;
  };

  const GetHistoryMsg = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/GetHistoryMsg`,
        {
          Acnt_Id: rowData?.acnt_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      console.log(result.data, "result.data[0]");
      const dummyMessagesforAppr = createDummyMessagesForApprover(result.data);

      console.log(dummyMessagesforAppr);

      setTimeout(() => {
        setIsLoading(false);
        // setSelectedMsg(null);
        setIsMessages(dummyMessagesforAppr);
      }, 300);
    } catch (error) {
      console.error("Error resending message:", error);
    }
  };

  const handleRowDoubleClick = async (rowId, rowData) => {
    console.log(rowId, rowData, "komalalalalal");
    setHasImages([]);
    setchqImage(null);
    setIsOnHold(rowData.Is_Hold || false);
    setRowData({ index: rowId, ...rowData });
    setShowLedger(false);
    setIsDialogOpen(true);
    setButtonState("");
    setrevokebuttonState("");
    setRejectremark("");
    setMessages([]);
    const data2 = await GetImages(rowData.Ledg_Ac, rowData.acnt_id);
    setchqImage(data2.Chq);
    console.log(data2.Voucher, "data2.Voucher");
    setHasImages(data2.Voucher);
    const result = await ShowAccountVerifyData(rowData);
    const result1 = await ShowIFSCVerifyData(rowData);
    //Bank Account Data
    if (result?.exists) {
      setAccountData(result.data);
      SetViewAccountData(true); // show icon
      setAccountButtonVariant("update");
      setAccountButtonLabel("Verified");
    } else {
      setAccountData(null);
      SetViewAccountData(false); // hide icon
      setAccountButtonVariant("save");
      setAccountButtonLabel("Verify");
    }

    //IFSC Data
    if (result1?.exists) {
      setIFSCData(result1.data);
      setViewIFSCData(true); // show icon
      setIFSCButtonVariant("update");
      setIFSCButtonLabel("Verified");
    } else {
      setIFSCData(null);
      setViewIFSCData(false); // hide icon
      setIFSCButtonVariant("save");
      setIFSCButtonLabel("Verify");
    }
  };

  useEffect(() => {
    if (!isDialogOpen) {
      setRowData({});
      setsellectedrowdata([]);
    }
  }, [isDialogOpen]);

  const handleInputChange1 = (name: string, value: string) => {
    setOtp(value);
  };
  const HandleDepartmentChange = (name: string, value: string) => {
    setRowData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChange2 = (name: string, value: string) => {
    setOtpPayment(value);
  };

  useEffect(() => {
    userapi();
  }, []);
  useEffect(() => {
    if (!Auth?.OtpVerified && Auth.ABCD) {
      SendOtp();
    } else if (Auth?.OtpVerified && Auth.ABCD) {
      AccountApi();
    }
  }, [Auth]);
  useEffect(() => {
    tabledataapi();
    setLedgNarr("");
  }, [dates.DRIVE, dates.ACCOUNTNO, TeamView]);

  useEffect(() => {
    if (Auth.User_Level == 3 && dates.ACCOUNTNO != "ALL") {
      checkLiveBalance(false);
    }
  }, [dates.ACCOUNTNO]);

  const userapi = async () => {
    setMustOpen(true);
    setIsDialogOpenOtp(true);
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/FindUser`,
        {
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      if (result.data.status) {
        setFormData((prev) => ({
          ...prev,
          ...result.data.data,
        }));
      } else {
        Swal.fire({
          icon: "error",
          title: `You are Not Verified Please try again later`,
          text: " ...",
        }).then(() => {
          Router.push("/");
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `You are Not Verified Please try again later`,
        text: " ...",
      }).then(() => {
        Router.push("/");
      });
      console.error("Error fetching data:", error);
    }
  };

  const SendOtp = async () => {
    try {
      setMustOpen(true);
      setIsDialogOpenOtp(true);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/NormalOtp`,
        {
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
    } catch (error) {
      showSideAlert(
        `${error.response.data.message
          ? error.response.data.message
          : "error in OTP sending"
        }`,
        "error"
      );

      console.error("Error fetching data:", error);
    }
  };

  const checkLiveStatement = async () => {
    if (dates.ACCOUNTNO == "ALL") {
      showSideAlert("Please select Bank account", "error");
      return;
    }
    if (tabledataStatement.length > 0 && !statementShowModal) {
      setTabledataStatement([]);
      return;
    }
    setStatementShowModal(true);
    try {
      // if (Auth.User_Level != 3) {
      //   return;
      // }

      setisProcessingStatement(true);
      const result1 = ACCOUNTNO.find((item) => item.value == dates.ACCOUNTNO);
      const label = result1 ? result1.label : "Label not found";
      if (label == "Label not found") {
        return;
      }
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/GetStatement`,
        {
          Account_No: label,
          DATE_FROM: dates.DATEFROM,
          DATE_TO: dates.DATETO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      if (result.status == 200) {
        // setStatementShowModal(true);
        setTabledataStatement(result.data.data ? result.data.data : []);
      }

      setisProcessingStatement(false);
    } catch (error) {
      showSideAlert(
        `${error.response.data.message
          ? error.response.data.message
          : "error in fetching balance"
        }`,
        "error"
      );
      setTabledataStatement([]);
      setisProcessingBalance(false);
      console.error("Error fetching data:", error);
    }
  };
  const EnquiryAllUnprocessedPayments = async () => {
    try {
      // if (Auth.User_Level != 3) {
      //   return;
      // }
      setisProcessingEnquiry(true);
      const result1 = ACCOUNTNO.find((item) => item.value == dates.ACCOUNTNO);
      const label = result1 ? result1.label : "Label not found";
      if (label == "Label not found") {
        return;
      }
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/Enquiry`,
        {
          Acc_No: label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      tabledataapi();
      setisProcessingEnquiry(false);
    } catch (error) {
      showSideAlert(
        `${error.response.data.message
          ? error.response.data.message
          : "error in fetching balance"
        }`,
        "error"
      );
      setisProcessingEnquiry(false);
      console.error("Error fetching data:", error);
    }
  };

  function EntryDateTime() {
    const entrDate = new Date(rowData?.ENTR_DATE);
    const entrTimeDecimal = rowData?.ENTR_TIME;

    const hours = Math.floor(entrTimeDecimal);
    const minutes = Math.round((entrTimeDecimal - hours) * 60);

    const formattedDate = entrDate.toLocaleDateString("en-GB"); // 'dd/mm/yyyy' format
    const formattedTime = `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}`;

    const result = `${formattedDate} | ${formattedTime}`;

    return result;
  }
  const checkLiveBalance = async (OpenModel = false) => {
    try {
      // if (Auth.User_Level != 3) {
      //   return;
      // }

      const result1 = ACCOUNTNO.find((item) => item.value == dates.ACCOUNTNO);
      const label = result1 ? result1.label : "Label not found";
      if (label == "Label not found" || dates.ACCOUNTNO == "ALL") {
        showSideAlert("Please select Bank account", "error");
        return;
      }
      setisProcessingBalance(true);

      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/CheckLiveBalance`,
        {
          Acc_No: label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setDates((prevData) => ({
        ...prevData,
        BALANCE: result?.data?.data,
        TimeStamp: result?.data?.TimeStamp,
      }));
      if (OpenModel) {
        setShowModal(true);
      }
      setisProcessingBalance(false);
    } catch (error) {
      showSideAlert(
        `${error.response.data.message
          ? error.response.data.message
          : "error in fetching balance"
        }`,
        "error"
      );
      setisProcessingBalance(false);
      console.error("Error fetching data:", error);
    }
  };
  const [totalAmount11, settotalAmount] = useState(0);
  useEffect(() => {
    const totalAmount = selectedrowdata.reduce((sum, current) => {
      const amount = current.rowData.Post_Amt;
      return sum + (typeof amount === "number" ? amount : 0);
    }, 0);
    settotalAmount(totalAmount);
  }, [selectedrowdata]);
  const sendotpPayment = async (dataofpayment) => {
    try {
      setIsProcessing(true);

      const totalAmount = dataofpayment.reduce((sum, current) => {
        const amount = current.rowData.Post_Amt;
        return sum + (typeof amount === "number" ? amount : 0);
      }, 0);
      const result1 = ACCOUNTNO.find((item) => item.value == dates.ACCOUNTNO);

      // If found, extract the label, otherwise set it to null or a default value
      const label = result1 ? result1.label : "Label not found";
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/PayentOtp`,
        {
          EMPCODE: user?.EMPCODE,
          Amount: totalAmount,
          Account_No: label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setIsProcessing(false);
      setMustOpenPayment(true);
      setIsDialogOpenOtpPayment(true);
    } catch (error) {
      showSideAlert(
        `${error.response.data.message
          ? error.response.data.message
          : "error in OTP sending"
        }`,
        "error"
      );

      console.error("Error fetching data:", error);
    }
  };

  const REvokeTxn = async () => {
    try {
      setrevokebuttonState("loading");
      if (!rowData) {
        showSideAlert(
          "please double click and Reopen the voucher to reject",
          "error"
        );
        setrevokebuttonState("");
        return;
      }

      const result1 = ACCOUNTNO.find((item) => item.value == dates.ACCOUNTNO);

      // If found, extract the label, otherwise set it to null or a default value
      const label = result1 ? result1.label : "Label not found";

      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/RevokeTransaction`,
        {
          Appr_Code: Auth?.User_Code,
          mainData: [rowData],
          Acc_No: label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setRejectremark("");

      if (result?.data?.data[0].status == 1) {
        setrevokebuttonState("success");
        showSideAlert(result?.data?.data[0].message, "success");
      } else {
        setrevokebuttonState("error");
        showSideAlert(result?.data?.data[0].message, "error");
      }
      tabledataapi();
      setIsDialogOpen(false);
    } catch (error) {
      setrevokebuttonState("error");

      tabledataapi();

      console.error("Error fetching data:", error);
    }
  };

  const RejectApi = async () => {
    try {
      setButtonState("loading");
      if (!selectedrowdata[0]) {
        showSideAlert(
          "please double click and Reopen the voucher to reject",
          "error"
        );
        setButtonState("");
        return;
      }
      if (!rejectremark) {
        showSideAlert("please enter rejection remark", "error");
        setButtonState("");
        return;
      }

      if (rowData?.Is_Hold === 1) {
        showSideAlert(
          "Cannot Rejected, First Release From Hold Then Proceed",
          "error"
        );
        setButtonState("");
        return;
      }
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/PaymentReject`,
        {
          Appr_Code: Auth?.User_Code,
          Remark: rejectremark,
          mainData: [selectedrowdata[0].rowData],
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setRejectremark("");
      if (result?.data?.data[0]?.status) {
        setButtonState("success");
      } else {
        setButtonState("error");
      }
      tabledataapi();
      setIsDialogOpen(false);
    } catch (error) {
      setButtonState("error");
      tabledataapi();
      console.error("Error fetching data:", error);
    }
  };
  const VerifyOtp = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/verifyOtp`,
        {
          EMPCODE: user?.EMPCODE,
          otp: Otp,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setFormData((prev) => ({
        ...prev,
        OtpVerified: true,
      }));
      setMustOpen(false);
      setIsDialogOpenOtp(false);
      DepartmentApi();
      if (Auth.Is_Admin == 2) {
        setTeamView(true);
      } else {
        AccountApi();
      }
    } catch (error) {
      // setMustOpen(false)
      // setIsDialogOpenOTP(false);
      showSideAlert(
        `${error.response.data.message
          ? error.response.data.message
          : "error in OTP verification please try again later"
        }`,
        "error"
      );
      console.error("Error fetching data:", error);
    }
  };
  const VerifyOtpPayment = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/verifyOtp`,
        {
          EMPCODE: user?.EMPCODE,
          otp: OtpPayment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      setMustOpenPayment(false);
      setIsDialogOpenOtpPayment(false);

      setIsProcessing(true);
      setIsModalOpen(true);
      setMustOpenApprove(true);
      setResponses([]);
      for (const paymentId of selectedrowdata) {
        let response;
        if (paymentId?.rowData?.stat == 3) {
          response = await handleApprove(paymentId);
        }
        setResponses((prevResponses) => [...prevResponses, response]);
      }

      setIsProcessing(false);
    } catch (error) {
      // setMustOpen(false)
      // setIsDialogOpenOtp(false);
      showSideAlert(
        `${error.response.data.message
          ? error.response.data.message
          : "error in OTP verification please try again later"
        }`,
        "error"
      );
    }
  };
  const AccountApi = async () => {
    try {
      setIsAccountApi(true);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/StatementAccNo`,
        {
          loc_code: user?.branch,
          user_code: Auth.User_Name,
          dateFrom: dates.DATE_FROM,
          dateTo: dates.DATE_TO,
          type: dates.DRIVE,
          TeamView: TeamView,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setACCOUNTNO([
        { value: "ALL", label: "Select All" },
        ...result.data.data,
      ]);
      setACCOUNTNOView([
        { value: "ALL", label: "Select All" },
        ...result.data.data?.map((item) => {
          return {
            value: item.value,
            label: `${item.label} ${item.pending_count ? `(${item.pending_count})` : ""
              }`,
          };
        }),
      ]);
      if (!dates.ACCOUNTNO) {
        setDates((prevData) => ({
          ...prevData,
          ACCOUNTNO: result?.data?.data[0]?.value?.toString(),
        }));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsAccountApi(false);
    }
  };
  const DepartmentApi = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/Department`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setDepartment([...result.data.data, { value: "0", label: "Default" }]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const DepartmentUpdateApi = async () => {
    try {
      setIsDepartmentUpdateApi(true);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/UpdateDepartment`,
        {
          Acnt_id: rowData.acnt_id,
          Department: rowData.Department,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      tabledataapi();
      setIsDepartmentUpdateApi(false);
    }
  };

  function handleRowData(rowData) {
    // console.log("Row data:", rowData); // Do something with the data
  }

  const tabledataapi = async () => {
    try {
      AccountApi();
      setsellectedrowdata([]);
      setTabledata([]);

      if (!dates.ACCOUNTNO) return;
      setIsTableApi(true);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/ApprovalWindow`,
        {
          loc_code: user?.branch,
          user_code: Auth.User_Name,
          dateFrom: dates.DATE_FROM,
          dateTo: dates.DATE_TO,
          ACCOUNTNO: dates.ACCOUNTNO,
          type: dates.DRIVE,
          TeamView: TeamView,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      console.log(result.data, "komalnuwal");

      setTimeout(() => {
        setTabledata(result.data.data);
        setdataCounts(result.data.data2);

        setIsTableApi(false);
      }, 100);
    } catch (error) {
      setIsTableApi(false);

      console.error("Error fetching data:", error);
    }
  };
  const GetImages = async (Chq_id, Acnt_id) => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/GetImages`,
        { Chq_id, Acnt_id },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      return result.data;
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleApprove = async (paymentId) => {
    try {
      // return;
      const result1 = ACCOUNTNO.find((item) => item.value == dates.ACCOUNTNO);

      // If found, extract the label, otherwise set it to null or a default value
      const label = result1 ? result1.label : "Label not found";
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/PaymentApproveWithPayment`,
        {
          Appr_Code: Auth?.User_Code,
          Remark: null,
          mainData: paymentId.rowData,
          Acc_No: label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      ); // Simulating network delay
      if (result?.data?.data[0].status == 0) {
        showSideAlert(result?.data?.message, "error");
      }
      return result.data.data[0];
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const UnApprovePayments = async () => {
    setIsProcessingUnapprove(true);
    setIsModalOpen(true);
    setMustOpenApprove(true);
    setResponses([]); // Reset responses

    for (const paymentId of selectedrowdata) {
      let response = await sendPaymentUnApproveRequest(paymentId);
      setResponses((prevResponses): any => [...prevResponses, response]);
    }

    setIsProcessingUnapprove(false);
  };
  const processPayments = async () => {
    setIsProcessing(true);
    setIsModalOpen(true);
    setMustOpenApprove(true);
    setResponses([]); // Reset responses

    for (const paymentId of selectedrowdata) {
      let response = await sendPaymentRequest(paymentId);
      setResponses((prevResponses): any => [...prevResponses, response]);
    }

    setIsProcessing(false); // All payments processed
  };

  const processPaymentsWithPayment = async () => {
    // if (dates.BALANCE - totalAmount11 < 0 && dates.ACCOUNTNO != "ALL") {
    //   showSideAlert(
    //     "Selected payments are greater than the balance please unselect entries",
    //     "error"
    //   );
    //   return;
    // }
    await sendotpPayment(selectedrowdata);
  };
  const sendPaymentRequest = async (paymentId: any) => {
    try {
      // Simulate an API request
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/PaymentApprove`,
        {
          Appr_Code: Auth?.User_Code,
          Remark: null,
          mainData: [paymentId.rowData],
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      ); // Simulating network delay
      return result.data.data[0];
    } catch (e) {
      console.log(e);
      return [];
    }
  };
  const sendPaymentUnApproveRequest = async (paymentId: any) => {
    try {
      // Simulate an API request
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/PaymentUnApproveByUser`,
        {
          Appr_Code: Auth?.User_Code,
          Remark: null,
          mainData: [paymentId.rowData],
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      ); // Simulating network delay
      return result.data.data[0];
    } catch (e) {
      console.log(e);
      return [];
    }
  };

  useEffect(() => {
    if (MustOpenApprove) {
      setIsModalOpen(true);
    } else {
      setIsModalOpen(false);
    }
  }, [isModalOpen]);
  const closeModal = () => {
    tabledataapi();
    setIsModalOpen(false);
    setMustOpenApprove(false);
    setResponses([]);
  };

  const handleReject = (name, value) => {
    setRejectremark(value);
  };

  const [LedgNarr, setLedgNarr] = useState("");
  const [AccIfsc, setAccIfsc] = useState("");
  const handleRowClick = (rowId, rowData) => {
    setLedgNarr(rowData.Ledg_Narr);
    setAccIfsc(
      `${rowData.ACCOUNT_no ? rowData.ACCOUNT_no : rowData.Ac_No1} | ${rowData.Ifsc_Code1
      }`
    );
  };

  const createDummyMessages = (data: any) => {
    let messageId = 1;

    // Array to hold the transformed messages
    const dummyMessages: any = [];

    // Helper function to create a message object
    const createMessage = (
      number: number,
      name: string,
      Party_Msg: string
    ) => ({
      id: messageId++,
      number: `+91 ${number}`, // Ensure number starts with '+'
      Name: name || "Unknown", // Default to "Unknown" if name is empty
      status: "Delivered", // Example static status
      message: Party_Msg,
    });

    console.log(data, "data");
    // Loop through each contact type in the original data
    const contact = data;
    // console.log(contact)
    // Map each contact field to a message object, only if the phone number exists
    if (contact.Party_WA)
      dummyMessages.push(
        createMessage(
          contact.Party_WA,
          contact.Party_Name || "Party Contact",
          contact.Party_Msg
        )
      );
    if (contact.GM_WA)
      dummyMessages.push(
        createMessage(contact.GM_WA, "General Manager", contact.Party_Msg)
      );
    if (contact.SM_WA)
      dummyMessages.push(
        createMessage(contact.SM_WA, "Sales Manager", contact.Party_Msg)
      );
    if (contact.CRE_WA)
      dummyMessages.push(
        createMessage(contact.CRE_WA, "CRE", contact.Party_Msg)
      );
    if (contact.Account_WA)
      dummyMessages.push(
        createMessage(contact.Account_WA, "Accounts", contact.Party_Msg)
      );
    if (contact.DSE_WA)
      dummyMessages.push(
        createMessage(
          contact.DSE_WA,
          contact.DSE_Name || "DSE Contact",
          contact.Party_Msg
        )
      );
    if (contact.TL_WA)
      dummyMessages.push(
        createMessage(
          contact.TL_WA,
          contact.TL_Name || "TL Contact",
          contact.Party_Msg
        )
      );
    if (contact.Approve_1)
      dummyMessages.push(
        createMessage(contact.Approve_1, "Approve 1", contact.Party_Msg)
      );
    if (contact.Approve_2)
      dummyMessages.push(
        createMessage(contact.Approve_2, "Approve 2", contact.Party_Msg)
      );
    if (contact.Approve_3)
      dummyMessages.push(
        createMessage(contact.Approve_3, "Approve 3", contact.Party_Msg)
      );

    return dummyMessages;
  };
  // Fetch messages from API
  const fetchMessages = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/GetMessages`,
        {
          Acnt_id: rowData.acnt_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      ); // Simulating network delay

      const dummyMessages = createDummyMessages(result.data[0]);

      console.log(dummyMessages, "dummyMessages");
      setTimeout(() => {
        setIsLoading(false);
        setSelectedMsg(null);
        setMessages(dummyMessages);
      }, 300);
    } catch (error) {
      setIsLoading(false);

      console.error("Error fetching messages:", error);
    } finally {
    }
  };

  const [isMsgLoading, setIsMsgLoading] = useState(-1);
  // Handle resend message action
  const handleResend = async (msgId) => {
    try {
      // console.log(msgId)
      setIsMsgLoading(msgId.id);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/ResendMessage`,
        {
          Acnt_id: rowData.acnt_id,
          message: msgId.message,
          number: msgId.number,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      ); // Replace with your actual resend endpoint
      showSideAlert("Message resent successfully!", "success");
      setIsMsgLoading(-1);
    } catch (error) {
      setIsMsgLoading(-1);
      console.error("Error resending message:", error);
      showSideAlert("Failed to resend message.", "error");
    }
  };

  const handleInputChange = (name, value) => {
    setPopupdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const ApproverOptionData = async (acnt_id) => {
    console.log(acnt_id, "acnt_id");
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/ApproverOptionData`,
        {
          Branch_Code: user?.branch,
          acnt_id: acnt_id,
          Empname: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      console.log(result, "result");
      setApproverOption(result.data.data);
    } catch (error) {
      console.error("Error resending message:", error);
    }
  };

  // ShowAccountVerifyData
  const ShowAccountVerifyData = async (rowData) => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/ShowAccountVerifyData`,
        {
          Ifsc: rowData?.Ifsc_Code1,
          account_number: rowData?.Ac_No1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      if (result?.data?.Status === "true" && result?.data?.Result?.[0]) {
        return { exists: true, data: result.data.Result[0] };
      }
      return { exists: false };
    } catch (error) {
      console.error("ShowAccountVerifyData error:", error);
      return { exists: false };
    }
  };

  // VerifyAccountNo
  const VerifyAccountNo = async (option) => {
    try {
      console.log(user?.Banking_AccountNo_Verify, "Banking_AccountNo_Verify");
      console.log(user?.Banking_IFSC_Verfy, "Banking_IFSC_Verfy");
      if (option === 13) {
        if (user?.Banking_AccountNo_Verify !== 1) {
          showSideAlert(
            "Verify Button Is Not Enabled, Please Contact Autovyn Team!.",
            "error"
          );
          return; // stop execution
        }
        setIsVerifyAccountApi(true);
      }
      if (option === 12) {
        if (user?.Banking_IFSC_Verfy !== 1) {
          showSideAlert(
            "Verify Button Is Not Enabled, Please Contact Autovyn Team!.",
            "error"
          );
          return; // stop execution
        }
        setIsVerifyIFSCApi(true);
      }
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/panandadharapi/validate`,
        {
          option: option,
          Ifsc: rowData?.Ifsc_Code1,
          account_number: rowData?.Ac_No1,
          // Ifsc: "UBIN0818038",
          // account_number: "180312120000123",
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      console.log(result, "result");

      if (result?.status === 200) {
        if (
          option === 13 &&
          result?.data?.data?.message ==
          "Bank Account details verified successfully."
        ) {
          const result = await ShowAccountVerifyData(rowData);
          if (result?.exists) {
            setAccountData(result.data);

            SetViewAccountData(true); // show icon
            setAccountButtonVariant("update");
            setAccountButtonLabel("Verified");
          }
        }
        if (option === 12) {
          setIFSCData(result?.data);
          setViewIFSCData(true); // show icon
          setIFSCButtonVariant("update");
          setIFSCButtonLabel("Verified");
        }
      } else {
        showSideAlert(
          result?.data?.data?.message ?? "Account verification failed",
          "error"
        );
        SetViewAccountData(false);
        setViewIFSCData(false);
      }
    } catch (error) {
      showSideAlert(`Verification failed. Try again.`, "error");
      console.log(error);
    } finally {
      setIsVerifyAccountApi(false);
      setIsVerifyIFSCApi(false);
    }
  };

  //VerifyIFSCCode
  const ShowIFSCVerifyData = async (rowData) => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/ShowIFSCVerifyData`,
        {
          Ifsc: rowData?.Ifsc_Code1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      if (result?.data?.Status === "true" && result?.data?.Result?.[0]) {
        return { exists: true, data: result.data.Result[0] };
      }
      return { exists: false };
    } catch (error) {
      console.error("ShowIFSCVerifyData error:", error);
      return { exists: false };
    }
  };

  const ImageItem = ({ file, index }) => {
    const extension = file?.split(".").pop().toLowerCase();

    // Determine the file type and render appropriate preview
    const renderFilePreview = () => {
      if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(extension)) {
        return (
          <div className="gap-3 relative w-full h-[90px] flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded">
            <Image
              src={file}
              alt={`Preview ${index}`}
              fill
              className="object-contain p-1"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        );
      } else if (extension === "pdf") {
        return (
          <div className="w-full h-[90px] flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded text-red-500">
            <FaFilePdf className="text-4xl" />
          </div>
        );
      } else if (["xls", "xlsx", "csv"].includes(extension)) {
        return (
          <div className="w-full h-[90px] flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded text-green-600">
            <FaFileExcel className="text-4xl" />
          </div>
        );
      } else {
        return (
          <div className="w-full h-[90px] flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded text-gray-500">
            <CiFileOn className="text-4xl" />
          </div>
        );
      }
    };

    return (
      <div className="dark:text-white rounded-lg bg-white dark:bg-input dark:bg-gray-900 text-black dark:text-gray-200 flex flex-col items-center gap-2 p-2 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
        {/* File Preview */}
        {renderFilePreview()}

        {/* File Name */}
        <div className="w-full truncate text-xs text-center px-1">
          {file.split("/").pop() || `Document ${index + 1}`}
        </div>

        {/* FileViewer Button */}
        <div className="w-full">
          <FileViewer
            fileLink={file}
            celldata=""
            Title={file.split("/").pop() || `Document ${index + 1}`}
            className="w-full"
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="grid grid-cols-12">
        <div className="col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase items-center ">
                <RiBankFill size={28} className="" title="Payroll" />
                <div className="ml-4">vendor payment process</div>
              </div>
              <div className="flex ">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Exit
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12  col-span-12 gap-2 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="col-span-12 lg:col-span-5 md:col-span-12 sm:col-span-4 flex sm:flex-nowrap flex-wrap gap-2 items-end">
            <div className="flex gap-1 w-full">
              <Ainput
                title="DATE FROM"
                type="date"
                name="DATE_FROM"
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
                redlabel={""}
                onInput={function (name: string, value: string): void {
                  throw new Error("Function not implemented.");
                }}
              />
              <Ainput
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
                redlabel={""}
                onInput={function (name: string, value: string): void {
                  throw new Error("Function not implemented.");
                }}
              />
            </div>
            <div className="flex min-w-[260px] w-full gap-2 items-end">
              <Fselect
                title="Account No"
                option={ACCOUNTNOView}
                handleInputChange={handleDateChange}
                initialValue={dates.ACCOUNTNO?.toString()}
                name={"ACCOUNTNO"}
              />
              <Button
                variant={"save"}
                onClick={AccountApi}
                disabled={IsAccountApi}
                loading={IsAccountApi}
                className="rounded h-8 mb-1 px-2"
              >
                <TbRefresh />
              </Button>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 sm:col-span-12 flex justify-center items-end">
            <div className="w-full flex flex-wrap justify-center  gap-2 dark:bg-dark pb-1 pt-2 px-2 rounded">
              <label
                htmlFor="DRIVE"
                onClick={() => handleDateChange("DRIVE", "pending")}
                className={`hover:shadow-md
                  cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe]  
                  ${dates.DRIVE === "pending"
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  }
                    rounded h-8 flex items-center shadow-sm shadow-dark font-medium`}
              >
                <Checkbox
                  disabled={IsAccountApi}
                  checked={dates.DRIVE === "pending"}
                  className="mr-2"
                  name="DRIVE"
                />

                {`Pending ${dataCounts?.pending_count
                  ? `(${dataCounts?.pending_count})`
                  : ""
                  }`}
              </label>
              <label
                htmlFor="DRIVE2"
                onClick={() => handleDateChange("DRIVE", "cibpending")}
                className={`hover:shadow-md
                  cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] 
                   ${dates.DRIVE === "cibpending"
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  } 
                     rounded flex items-center h-8 shadow-sm shadow-dark font-medium`}
              >
                <Checkbox
                  disabled={IsAccountApi}
                  checked={dates.DRIVE === "cibpending"}
                  className="mr-2"
                  name="DRIVE2"
                />
                {`CIB Pending ${dataCounts?.cibpending_count
                  ? `(${dataCounts?.cibpending_count})`
                  : ""
                  }`}
              </label>
              <label
                htmlFor="DRIVE1"
                onClick={() => handleDateChange("DRIVE", "approved")}
                className={`hover:shadow-md  cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe]  ${dates.DRIVE === "approved"
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278]  dark:text-white dark:bg-[#5493e7a0]"
                  }  rounded flex items-center h-8 shadow-sm shadow-dark font-medium`}
              >
                <Checkbox
                  disabled={IsAccountApi}
                  checked={dates.DRIVE === "approved"}
                  className="mr-2"
                  name="DRIVE1"
                />

                {`Approved ${dataCounts?.approved_count
                  ? `(${dataCounts?.approved_count})`
                  : ""
                  }`}
              </label>
              <label
                htmlFor="DRIVE3"
                onClick={() => handleDateChange("DRIVE", "failed")}
                className={`hover:shadow-md  cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe]  ${dates.DRIVE === "failed"
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  }  rounded flex items-center h-8 shadow-sm shadow-dark font-medium`}
              >
                <Checkbox
                  disabled={IsAccountApi}
                  checked={dates.DRIVE === "failed"}
                  className="mr-2"
                  name="DRIVE3"
                />
                {`Failed ${dataCounts?.failed_count
                  ? `(${dataCounts?.failed_count})`
                  : ""
                  }`}
              </label>
              <label
                htmlFor="DRIVE4"
                onClick={() => handleDateChange("DRIVE", "rejected")}
                className={`hover:shadow-md  cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe]  ${dates.DRIVE === "rejected"
                  ? "text-[#1e40af] dark:bg-[#dbeafe]"
                  : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0] "
                  }  rounded flex items-center h-8 shadow-sm shadow-dark font-medium`}
              >
                <Checkbox
                  disabled={IsAccountApi}
                  checked={dates.DRIVE === "rejected"}
                  className="mr-2"
                  name="DRIVE4"
                />

                {`Rejected ${dataCounts?.rejected_count
                  ? `(${dataCounts?.rejected_count})`
                  : ""
                  }`}
              </label>
              <Button
                variant={"save"}
                onClick={tabledataapi}
                disabled={IsTableApi}
                loading={IsTableApi}
                className="w-20 rounded h-8"
              >
                Show
              </Button>
            </div>
          </div>
          {Auth.User_Level == 3 && dates.ACCOUNTNO != "ALL" && (
            <div className="col-span-12">
              {dates.BALANCE ? dates.BALANCE : ""} - {totalAmount11} =
              <span
                className={`${dates.BALANCE - totalAmount11 < 0 ? "text-exit" : "text-green"
                  }`}
              >
                {dates.BALANCE - totalAmount11}
              </span>
            </div>
          )}
        </div>
        <div className="col-span-12 bg-white dark:bg-dark mt-2 p-2 rounded">
          <DataTable
            selectValue="acnt_id"
            onRowClick={handleRowClick}
            onRowDoubleClick={handleRowDoubleClick}
            setSelectedRows={setsellectedrowdata}
            selectedRows={selectedrowdata}
            columns={columns.filter((item) => !item.Hidden)}
            columnsDownload={columns}
            data={tabledata}
            onlyOnecheck={false}
            ischeckbox={true}
            height={"500px"}
            check={undefined}
            handleapprove={undefined}
            handlereject={undefined}
            texta={undefined}
            textr={undefined}
            showRejectButton={undefined}
            filterPosition="FilterData"
            numericFilterColumns={["Post_Amt"]}
            rowColorCondition={(rowData) => {
              if (rowData.Is_Hold == 1) return "#FFD9B3";
              return null; // No special color
            }}
          />
        </div>
        <div className="col-span-12">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-[90%] max-w-screen-md md:max-w-screen-lg lg:max-w-[1700px] h-[700px] md:h-[700px] lg:h-[700px] xl:h-[800px] overflow-y-auto dark:bg-primaryop bg-off">
              <DialogHeader className="">
                <DialogTitle>
                  <div>
                    <p>{rowData?.Pymt_type?.toLowerCase()}</p>
                    <p>{rowData?.vch_type?.toLowerCase()}</p>
                  </div>
                </DialogTitle>
                <hr className="bg-body-color " />
                <DialogDescription>
                  <div className="w-full flex justify-end">
                    <Button
                      variant={"save"}
                      onClick={() => {
                        setShowLedger(!ShowLedger);
                      }}
                      loading={isLoading}
                      className="h-7"
                    >
                      {ShowLedger ? "Voucher" : "Ledger Statement"}
                    </Button>
                  </div>
                  {ShowLedger ? (
                    <>
                      <div>
                        <LedgBalance
                          rowData={rowData}
                          Auth={Auth}
                          dates1={dates}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-12 text-sm gap-4 h-full p-4">
                        <div className="col-span-12 md:col-span-9 xl:col-span-9 h-full">
                          <div className="grid grid-cols-12 text-sm gap-4 h-full">
                            <div className="col-span-12 md:col-span-12  xl:col-span-6 ">
                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  ID
                                </span>
                                : {rowData?.acnt_id}{" "}
                              </div>
                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  Party Name
                                </span>
                                : {rowData?.Party_Name}{" "}
                              </div>
                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  Vch Date
                                </span>
                                : {formatDateToDDMMYYYY(rowData?.Acnt_Date)}{" "}
                              </div>
                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  Branch
                                </span>
                                : {rowData?.Location}{" "}
                              </div>
                              <div className="flex items-center relative">
                                <span className="text-sm font-semibold underline w-32">
                                  Account No
                                </span>
                                <span className="font-bold mr-2">
                                  : {rowData?.Ac_No1}
                                </span>

                                {/* ✅ Disable button if already verified */}
                                <Button
                                  variant={accountButtonVariant}
                                  className="h-6 px-4 text-xs"
                                  onClick={() => VerifyAccountNo(13)}
                                  disabled={
                                    IsVerifyAccountApi || ViewAccountData
                                  }
                                  loading={IsVerifyAccountApi}
                                >
                                  {accountButtonLabel}
                                </Button>

                                {/* ✅ Show icon only if verified */}
                                {ViewAccountData && AccountData && (
                                  <>
                                    <AiOutlineQuestionCircle
                                      size={18}
                                      className="ml-2 text-gray-500 cursor-pointer"
                                      onClick={() =>
                                        setshowAccountTooltip((prev) => !prev)
                                      }
                                    />

                                    {showAccountTooltip && (
                                      <div className="absolute top-9 left-0 w-80 bg-white border rounded shadow p-2 z-50 text-xs dark:bg-input">
                                        <div className="flex items-center justify-between">
                                          <div>
                                            <p>
                                              <strong>IFSC:</strong>{" "}
                                              {AccountData.Ifsc}
                                            </p>
                                            <p>
                                              <strong>Account No:</strong>{" "}
                                              {AccountData.account_number}
                                            </p>
                                            <p>
                                              <strong>Name:</strong>{" "}
                                              {AccountData.name_at_bank}
                                            </p>
                                          </div>

                                          {/* Green tick icon centered vertically */}
                                          <div className="flex items-center pl-2">
                                            <LottieAnimation
                                              width="80px"
                                              height="70px"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>

                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  Amount
                                </span>
                                :{" "}
                                {new Intl.NumberFormat("en-IN", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                }).format(rowData?.Post_Amt)}{" "}
                              </div>
                              <div className="flex items-center relative">
                                <span className="text-sm font-semibold underline w-32">
                                  IFSC Code
                                </span>
                                <span className="font-bold mr-2">
                                  : {rowData?.Ifsc_Code1}
                                </span>

                                {/* ✅ Disable button if already verified */}
                                <Button
                                  variant={IFSCButtonVariant}
                                  className="h-6 px-4 text-xs"
                                  onClick={() => VerifyAccountNo(12)}
                                  disabled={IsVerifyIFSCApi || ViewIFSCData}
                                  loading={IsVerifyIFSCApi}
                                >
                                  {IFSCButtonLabel}
                                </Button>

                                {/* ✅ Show icon only if verified */}
                                {ViewIFSCData && IFSCData && (
                                  <>
                                    <AiOutlineQuestionCircle
                                      size={18}
                                      className="ml-2 text-gray-500 cursor-pointer"
                                      onClick={() =>
                                        setshowIFSCTooltip((prev) => !prev)
                                      }
                                    />

                                    {showIFSCTooltip && (
                                      <div className="absolute top-9 left-0 w-[600px] bg-white border rounded shadow p-2 z-50 text-xs dark:bg-input">
                                        <div className="flex items-center justify-between">
                                          <div>
                                            <p>
                                              <strong>Address:</strong>{" "}
                                              {IFSCData.ADDRESS}
                                            </p>
                                            <p>
                                              <strong>Bank:</strong>{" "}
                                              {IFSCData.BANK}
                                            </p>
                                            <p>
                                              <strong>Branch:</strong>{" "}
                                              {IFSCData.BRANCH}
                                            </p>
                                            <p>
                                              <strong>City:</strong>{" "}
                                              {IFSCData.CITY}
                                            </p>
                                            <p>
                                              <strong>State:</strong>{" "}
                                              {IFSCData.STATE}
                                            </p>
                                            <p>
                                              <strong>Contact:</strong>{" "}
                                              {IFSCData.CONTACT}
                                            </p>
                                            <p>
                                              <strong>District:</strong>{" "}
                                              {IFSCData.DISTRICT}
                                            </p>
                                            <p>
                                              <strong>IFSC:</strong>{" "}
                                              {IFSCData.IFSC}
                                            </p>
                                            <p>
                                              <strong>MICR:</strong>{" "}
                                              {IFSCData.MICR}
                                            </p>
                                            <p>
                                              <strong>NEFT:</strong>{" "}
                                              {IFSCData.NEFT}
                                            </p>
                                            <p>
                                              <strong>RTGS:</strong>{" "}
                                              {IFSCData.RTGS}
                                            </p>
                                            <p>
                                              <strong>UPI:</strong>{" "}
                                              {IFSCData.UPI}
                                            </p>
                                          </div>

                                          {/* Green tick icon centered vertically */}
                                          <div className="flex items-center pl-2">
                                            <LottieAnimation
                                              width="100px"
                                              height="100px"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </>
                                )}
                              </div>
                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  Department
                                </span>
                                :{" "}
                                {
                                  Department.find(
                                    (item: any) =>
                                      item?.value == rowData?.Department
                                  )?.label
                                }{" "}
                              </div>
                              {dates.DRIVE === "rejected" && (
                                <div className="flex">
                                  <span className="text-sm font-semibold w-32">
                                    Remark
                                  </span>
                                  : {rowData?.Ledg_Narr2}{" "}
                                </div>
                              )}
                            </div>
                            <div className="col-span-12 md:col-span-12 xl:col-span-6 ">
                              {/* <div className="flex"><span className="text-sm font-semibold w-32">Approver 1</span>: {rowData?.apr1_name} </div>
                        <div className="flex"><span className="text-sm font-semibold w-32">Approver 1 Remark</span>: {rowData?.Appr_1_Rem ? rowData?.Appr_1_Rem : rowData?.Rej1_Rem} </div>
                        <div className="flex"><span className="text-sm font-semibold w-32">Approver 2</span>: {rowData?.apr2_name} </div>
                        <div className="flex"><span className="text-sm font-semibold w-32">Approver 2 Remark</span>: {rowData?.Appr_2_Rem ? rowData?.Appr_2_Rem : rowData?.Rej2_Rem} </div>
                        <div className="flex"><span className="text-sm font-semibold w-32">Approver 3</span>: {rowData?.apr3_name} </div>
                        <div className="flex"><span className="text-sm font-semibold w-32">Approver 3 Remark</span>: {rowData?.Appr_3_Rem ? rowData?.Appr_3_Rem : rowData?.Rej3_Rem} </div> */}

                              <div className="flex items-center">
                                <span className="text-sm font-semibold w-32">
                                  Approver 1
                                </span>
                                :
                                {rowData?.App1_Date ? (
                                  <IoCheckmarkCircleOutline className=" text-[#22c55e] text-lg" /> // Approved
                                ) : rowData?.Rej1_Date ? (
                                  <IoCloseCircleOutline className="text-[#ef4444] text-lg" /> // Rejected
                                ) : (
                                  <IoTimeOutline className="ml-2 text-[#f59e0b] text-lg" /> // Pending
                                )}
                                {" | "}
                                {rowData?.apr1_name}
                              </div>
                              <div className="flex items-center">
                                <span className="text-sm font-semibold w-32">
                                  Approver 1 Remark
                                </span>
                                :
                                {rowData?.Appr_1_Rem
                                  ? rowData?.Appr_1_Rem
                                  : rowData?.Rej1_Rem}
                              </div>

                              <div className="flex items-center">
                                <span className="text-sm font-semibold w-32">
                                  Approver 2
                                </span>
                                :
                                {rowData?.App2_Date ? (
                                  <IoCheckmarkCircleOutline className="text-[#22c55e] text-lg" />
                                ) : rowData?.Rej2_Date ? (
                                  <IoCloseCircleOutline className="text-[#ef4444] text-lg" />
                                ) : (
                                  <IoTimeOutline className="text-[#f59e0b] text-lg" />
                                )}
                                {" | "}
                                {rowData?.apr2_name}
                              </div>
                              <div className="flex items-center">
                                <span className="text-sm font-semibold w-32">
                                  Approver 2 Remark
                                </span>
                                :
                                {rowData?.Appr_2_Rem
                                  ? rowData?.Appr_2_Rem
                                  : rowData?.Rej2_Rem}
                              </div>

                              <div className="flex items-center">
                                <span className="text-sm font-semibold w-32">
                                  Approver 3
                                </span>
                                :
                                {rowData?.App3_Date ? (
                                  <IoCheckmarkCircleOutline className="text-[#22c55e] text-lg" />
                                ) : rowData?.Rej3_Date ? (
                                  <IoCloseCircleOutline className="text-[#ef4444] text-lg" />
                                ) : (
                                  <IoTimeOutline className="text-[#f59e0b] text-lg" />
                                )}
                                {" | "}
                                {rowData?.apr3_name}
                              </div>
                              <div className="flex items-center">
                                <span className="text-sm font-semibold w-32">
                                  Approver 3 Remark
                                </span>
                                :
                                {rowData?.Appr_3_Rem
                                  ? rowData?.Appr_3_Rem
                                  : rowData?.Rej3_Rem}
                              </div>
                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  UTR
                                </span>
                                : {rowData?.UTR}{" "}
                              </div>
                              <div className="flex">
                                <span className="text-sm font-semibold w-32">
                                  ENTRY-TIME
                                </span>
                                : {EntryDateTime()}{" "}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-span-12 md:col-span-3 xl:col-span-3 flex flex-col items-end justify-start gap-2 ">
                          {/* <Button
                            variant={"save"}
                            onClick={() => {
                              setShowLedger(!ShowLedger);
                            }}
                            loading={isLoading}
                            className="h-7"
                          >
                            {ShowLedger ? "Voucher" : "Ledger Statement"}
                          </Button> */}
                          <Button
                            variant="update"
                            onClick={SendApprovalMessage}
                            loading={isLoading}
                            className="h-7 text-sm -mr-4 -mt-2"
                          >
                            {"Message To Team"}
                          </Button>
                        </div>
                        <hr className="col-span-12" />

                        <div className="col-span-12 -mt-3">
                          <div className="flex">
                            <span className="text-sm font-semibold w-32">
                              BANK RESPONSE
                            </span>
                            :
                          </div>
                          <div className="flex flex-wrap">
                            {rowData?.BANK_RESPONSE}{" "}
                          </div>
                        </div>
                        <hr className="col-span-12" />
                        <div className="col-span-12 -mt-3">
                          <div className="flex">
                            <span className="text-sm font-semibold w-32">
                              BANK NARRATION
                            </span>
                            :{" "}
                          </div>
                          <div className="flex">
                            {" "}
                            <span className="whitespace-normal break-words">
                              {" "}
                              {rowData?.BANK_NARR}{" "}
                            </span>{" "}
                          </div>
                        </div>
                        <hr className="col-span-12" />
                        <div className="col-span-12 md:col-span-6 -mt-4">
                          <div className="flex">
                            <span className="text-sm font-semibold w-32">
                              TRF DATE
                            </span>
                            : {rowData?.TRF_DATE}{" "}
                          </div>
                        </div>
                        <div className="col-span-12 md:col-span-6 -mt-4">
                          <div className="flex">
                            <span className="text-sm font-semibold w-32">
                              TRF AMT
                            </span>
                            : {rowData?.TRF_AMT}{" "}
                          </div>
                        </div>
                        <div className="col-span-12 md:col-span-12 -mt-4">
                          <div className="grid grid-cols-12 gap-4">
                            {/* Images Column - col-span-8 */}
                            <div className="col-span-12 md:col-span-8">
                              {chqImage ? (
                                <div className="  rounded p-2">
                                  <div className="grid grid-cols-5  gap-x-2 gap-y-2">
                                    <div className="bg-gray-100 dark:bg-gray-800 rounded flex flex-col items-center">
                                      <div className="relative w-full h-36">
                                        <Image
                                          src={chqImage}
                                          alt="Cheque Preview"
                                          fill
                                          className="object-contain"
                                        />
                                      </div>
                                      <FileViewer
                                        fileLink={chqImage}
                                        celldata=""
                                        Title={`${rowData?.Ac_No1} | ${rowData?.Ifsc_Code1}`}
                                      />
                                    </div>
                                    {/* First 4 images */}
                                    {hasImages
                                      ?.slice(0, 5)
                                      .map((file, index) => (
                                        <ImageItem
                                          key={index}
                                          file={file}
                                          index={index}
                                        />
                                      ))}
                                    {/* Next 4 images */}
                                    {hasImages
                                      ?.slice(5, 10)
                                      .map((file, index) => (
                                        <ImageItem
                                          key={index + 5}
                                          file={file}
                                          index={index + 5}
                                        />
                                      ))}
                                    {hasImages
                                      ?.slice(10, 15)
                                      .map((file, index) => (
                                        <ImageItem
                                          key={index + 10}
                                          file={file}
                                          index={index + 10}
                                        />
                                      ))}
                                    {hasImages
                                      ?.slice(15, 20)
                                      .map((file, index) => (
                                        <ImageItem
                                          key={index + 15}
                                          file={file}
                                          index={index + 15}
                                        />
                                      ))}
                                    {hasImages
                                      ?.slice(20, 25)
                                      .map((file, index) => (
                                        <ImageItem
                                          key={index + 20}
                                          file={file}
                                          index={index + 20}
                                        />
                                      ))}
                                  </div>
                                </div>
                              ) : (
                                <div className="text-exit font-semibold">
                                  Cheque Image not available
                                </div>
                              )}
                            </div>

                            {/* Button Column - col-span-4 */}
                            <div className="col-span-12 md:col-span-4">
                              {rowData?.STATUS === "SUCCESS" && (
                                <>
                                  <div className="col-span-12 md:col-span-6 -mt-4 flex flex-wrap gap-4 items-end justify-end">
                                    <div className="w-full ">
                                      <div className="flex justify-end">
                                        <Button
                                          variant={"save"}
                                          onClick={fetchMessages}
                                          className="w-[150px]"
                                        >
                                          {isLoading ? (
                                            <CgSpinner className="animate-spin text-xl text-white" />
                                          ) : (
                                            "Messages"
                                          )}
                                        </Button>
                                      </div>
                                      {isLoading && <p>Loading messages...</p>}
                                      {!isLoading &&
                                        messages.map((msg) => (
                                          <div
                                            key={msg.id}
                                            className="bg-white mt-2 dark:bg-[#36498D] border dark:border-[#2d3a67] p-2 mb-1 rounded-lg hover:shadow-md transition-shadow duration-200 w-full"
                                          >
                                            <div className="flex gap-2 items-center">
                                              <div className="w-full">
                                                <p className="text-[#162458] dark:text-[#e5e7eb] font-semibold">
                                                  {msg.number}
                                                  {" | "}
                                                  {msg.Name}
                                                </p>
                                              </div>
                                              <div className="flex gap-2">
                                                <button
                                                  onClick={() =>
                                                    setSelectedMsg(
                                                      selectedMsg === msg.id
                                                        ? null
                                                        : msg.id
                                                    )
                                                  }
                                                  className="bg-[#3b82f6] hover:bg-[#2563eb] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-white px-4 py-1 rounded-lg transition-transform duration-300 transform active:scale-95"
                                                >
                                                  {selectedMsg === msg.id
                                                    ? "Hide"
                                                    : "View"}
                                                </button>
                                                <button
                                                  onClick={() =>
                                                    handleResend(msg)
                                                  }
                                                  className="bg-[#22c55e] w-[77px]  hover:bg-[#16a34a] dark:bg-[#16a34a] dark:hover:bg-[#15803d] text-white px-4 py-1 rounded-lg transition-transform duration-300 transform active:scale-95"
                                                >
                                                  {isMsgLoading == msg.id ? (
                                                    <CgSpinner className="mx-auto animate-spin text-xl text-white" />
                                                  ) : (
                                                    "Resend"
                                                  )}
                                                </button>
                                              </div>
                                            </div>
                                            <div
                                              className={`transition-all duration-1000 ease-in-out overflow-hidden ${selectedMsg === msg.id
                                                ? "opacity-100 max-h-[350px]"
                                                : "max-h-0 opacity-0"
                                                }`}
                                            >
                                              {selectedMsg === msg.id && (
                                                <div className="mt-1 transition-opacity duration-500 ease-in-out">
                                                  <p className="text-[#3f3f46] dark:text-[#cbd5e1] whitespace-pre-wrap">
                                                    {msg.message}
                                                  </p>
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                        ))}
                                    </div>
                                  </div>
                                </>
                              )}

                              {rowData?.STATUS == "FAILED" &&
                                dates.DRIVE == "failed" && (
                                  <>
                                    <div className="col-span-12 -mt-2 flex flex-wrap gap-4 items-end justify-end">
                                      <button
                                        className={`flex items-center justify-center gap-2 px-4 py-2 text-white rounded-lg transition-colors duration-300 ease-in-out capitalize bg-exit transform hover:-rotate-1 hover:scale-105 shadow-sm hover:bg-slate-100/80 dark:bg-slate-800 dark: dark:hover:bg-slate-800/80
                      ${revokebuttonState === "loading" && "bg-yellow-500"}
                      ${revokebuttonState === "success" && "bg-green-500"}
                      ${revokebuttonState === "error" && "bg-red-500"}
                      ${!revokebuttonState && "bg-blue-500 hover:bg-blue-600"}`}
                                        onClick={REvokeTxn}
                                        disabled={
                                          revokebuttonState !== "" &&
                                          revokebuttonState !== "error"
                                        }
                                      >
                                        {revokebuttonState === "loading" && (
                                          <FaSpinner className="animate-spin" />
                                        )}
                                        {revokebuttonState === "success" && (
                                          <FaCheckCircle />
                                        )}
                                        {revokebuttonState === "error" && (
                                          <FaTimesCircle />
                                        )}
                                        {revokebuttonState === "loading"
                                          ? "Processing..."
                                          : revokebuttonState === "success"
                                            ? "Reject"
                                            : revokebuttonState === "error"
                                              ? "Error"
                                              : "Reject Txn"}
                                      </button>
                                    </div>
                                  </>
                                )}
                              <div className="col-span-12 md:col-span-6 -mt-4">
                                {rowData?.STATUS == null &&
                                  user?.name?.toUpperCase() ===
                                  rowData?.apr3_name?.toUpperCase() &&
                                  rowData?.App1_Date != null &&
                                  rowData?.export_type === 99 && (
                                    <label
                                      htmlFor={`DRIVE5`}
                                      onClick={handleCheckboxChange}
                                      className={`hover:shadow-md cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${isOnHold
                                        ? "text-[#1e40af] dark:bg-[#dbeafe]"
                                        : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                                        } rounded flex items-center h-8 shadow-sm shadow-dark font-medium`}
                                    >
                                      <Checkbox
                                        disabled={IsAccountApi}
                                        checked={isOnHold} // Bind to the isOnHold state
                                        className="mr-2"
                                        name={`DRIVE5`}
                                      />
                                      Make The Payment On Hold
                                    </label>
                                  )}
                                {rowData?.status_appr == null && (
                                  <>
                                    <div className="w-full flex items-end gap-2">
                                      <Ainput
                                        handleInputChange={handleReject}
                                        value={rejectremark}
                                        type={"text"}
                                        title="Enter the rejectection remark"
                                        name={"RejectRemark"}
                                        redlabel={""}
                                        onInput={function (
                                          name: string,
                                          value: string
                                        ): void {
                                          throw new Error(
                                            "Function not implemented."
                                          );
                                        }}
                                      />
                                      <div className="flex items-end">
                                        <button
                                          className={`flex items-center justify-center gap-2 px-4 py-2 text-white rounded-lg transition-colors duration-300 ease-in-out capitalize bg-exit transform hover:-rotate-1 hover:scale-105 shadow-sm hover:bg-slate-100/80 dark:bg-slate-800 dark: dark:hover:bg-slate-800/80
                      ${buttonState === "loading" && "bg-yellow-500"}
                      ${buttonState === "success" && "bg-green-500"}
                      ${buttonState === "error" && "bg-red-500"}
                      ${!buttonState && "bg-blue-500 hover:bg-blue-600"}`}
                                          onClick={RejectApi}
                                          disabled={
                                            buttonState !== "" &&
                                            buttonState !== "error"
                                          }
                                        >
                                          {buttonState === "loading" && (
                                            <FaSpinner className="animate-spin" />
                                          )}
                                          {buttonState === "success" && (
                                            <FaCheckCircle />
                                          )}
                                          {buttonState === "error" && (
                                            <FaTimesCircle />
                                          )}
                                          {buttonState === "loading"
                                            ? "Processing..."
                                            : buttonState === "success"
                                              ? "Rejected"
                                              : buttonState === "error"
                                                ? "Error"
                                                : "Reject"}
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                )}
                                {Auth.User_Level < 3 &&
                                  rowData?.status_appr == null && (
                                    <>
                                      <div className="w-full flex items-end gap-2">
                                        <Fselect
                                          title="Department"
                                          option={Department}
                                          handleInputChange={
                                            HandleDepartmentChange
                                          }
                                          initialValue={rowData?.Department?.toString()}
                                          name={"Department"}
                                        />
                                        <Button
                                          variant={"update"}
                                          onClick={DepartmentUpdateApi}
                                          disabled={IsDepartmentUpdateApi}
                                          loading={IsDepartmentUpdateApi}
                                          className="rounded h-9 px-2"
                                        >
                                          Update
                                        </Button>
                                      </div>
                                    </>
                                  )}

                                {((user?.name?.toUpperCase() ===
                                  rowData?.apr1_name?.toUpperCase() &&
                                  rowData?.App2_Date == null &&
                                  rowData?.Is_Hold == null &&
                                  dates.DRIVE == "pending" &&
                                  rowData?.App1_Date != null &&
                                  Auth.User_Level != 3) ||
                                  (user?.name?.toUpperCase() ===
                                    rowData?.apr2_name?.toUpperCase() &&
                                    rowData?.App1_Date != null &&
                                    rowData?.App2_Date != null &&
                                    rowData?.App3_Date == null &&
                                    dates.DRIVE == "pending" &&
                                    rowData?.Is_Hold == null &&
                                    Auth.User_Level != 3)) && (
                                    <div className="flex justify-end items-end mt-5">
                                      <Button
                                        variant={"print"}
                                        className="h-8 rounded hover:scale-95"
                                        onClick={UnApprovePayments}
                                        disabled={
                                          selectedrowdata.length === 0 ||
                                          isProcessingUnapprove ||
                                          dates.DRIVE !== "pending"
                                        }
                                        loading={isProcessingUnapprove}
                                      >
                                        Un-Approve Payment
                                      </Button>
                                    </div>
                                  )}

                                {((user?.name === rowData?.apr1_name &&
                                  rowData?.App1_Date == null &&
                                  rowData?.status_appr == null) ||
                                  (user?.name === rowData?.apr2_name &&
                                    rowData?.App1_Date != null &&
                                    rowData?.App2_Date == null &&
                                    rowData?.Is_Hold == null)) && (
                                    <div className="flex justify-end items-end mt-5">
                                      <Button
                                        variant={"update"}
                                        className="h-8 rounded hover:scale-95"
                                        onClick={processPayments}
                                        disabled={
                                          selectedrowdata.length === 0 ||
                                          isProcessing ||
                                          dates.DRIVE !== "pending"
                                        }
                                        loading={isProcessing}
                                      >
                                        Process Payments
                                      </Button>
                                    </div>
                                  )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogContent className="w-full dark:bg-gradient-to-r dark:from-[#162458] dark:via-[#3b4e6e] dark:to-[#162458] bg-gradient-to-r from-[#E1EFFE] via-[#C3DDFD] to-[#E1EFFE] max-w-screen-sm h-auto p-8 rounded-xl shadow-xl transform transition-all duration-300 ease-in-out scale-105 hover:scale-100">
              <DialogHeader>
                <DialogTitle>
                  <p className="text-xl font-bold text-[#1F2937] dark:text-white">
                    Account Balance for:
                    <span className="block text-[#1C64F2] dark:text-[#A4CAFE] mt-1">
                      {dates.ACC_LABEL}
                    </span>
                  </p>
                </DialogTitle>
                <hr className="my-4 border-[#D1D5DB] dark:border-[#4B5563]" />
                <DialogDescription>
                  <div className="flex flex-col items-center space-y-4">
                    <span className="text-3xl font-semibold text-black dark:text-white flex">
                      {dates.BALANCE} Rs.
                    </span>
                    {/* Last updated timestamp */}
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Last updated: {dates.TimeStamp}
                    </p>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog
            open={statementShowModal}
            onOpenChange={setStatementShowModal}
          >
            <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl  h-[650px] ">
              <DialogHeader className="">
                <DialogTitle>
                  <p>Account statement for :- {dates.ACC_LABEL}</p>
                </DialogTitle>
                <hr className="bg-body-color " />
                <DialogDescription>
                  <div
                    className="grid grid-cols-12 gap-2 pb-4 rounded-lg p-2"
                    id="pdfContent"
                  >
                    <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-5">
                      <Ainput
                        title="DATE FROM"
                        type="date"
                        name="DATEFROM"
                        value={dates.DATEFROM}
                        handleInputChange={handleDateChange}
                        redlabel={""}
                        onInput={function (name: string, value: string): void {
                          throw new Error("Function not implemented.");
                        }}
                      />
                    </div>
                    <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-5">
                      <Ainput
                        title="DATE TO"
                        type="date"
                        name="DATETO"
                        value={dates.DATETO}
                        handleInputChange={handleDateChange}
                        redlabel={""}
                        onInput={function (name: string, value: string): void {
                          throw new Error("Function not implemented.");
                        }}
                      />
                    </div>
                    <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-1">
                      <Button
                        variant={"save"}
                        onClick={checkLiveStatement}
                        className="w-[100px]"
                      >
                        {isProcessingBalanceStatement ? (
                          <CgSpinner className="animate-spin text-xl text-white" />
                        ) : (
                          "Show"
                        )}
                      </Button>
                    </div>
                    <div className="col-span-12">
                      <DataTableTemplate
                        columns={columns2}
                        data={tabledataStatement}
                        key={JSON.stringify(tabledataStatement)}
                        onRowDoubleClick={undefined}
                        title={undefined}
                      />
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <Dialog
            open={isDialogOpenOtp}
            onOpenChange={(open) => {
              if (!open) {
                handleCloseDialog(); // Go back on close
              }
            }}
          >
            <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
              <DialogHeader>
                <DialogTitle>Login verification</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-1 gap-4">
                    {`Please Enter The OTP Send To XXXXXX${Auth?.Mobile_No ? Auth?.Mobile_No?.slice(6, 10) : "XXXX"
                      }`}
                    <div className="col-span-12 flex gap-x-10">
                      <Ainput
                        handleInputChange={handleInputChange1}
                        value={Otp}
                        type={"number"}
                        title="Enter The Otp"
                        name={"otp"}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            VerifyOtp();
                          }
                        }}
                        redlabel={""}
                        onInput={function (name: string, value: string): void {
                          throw new Error("Function not implemented.");
                        }}
                      />
                      <Button
                        variant={"save"}
                        className="mt-6"
                        onClick={VerifyOtp}
                      >
                        Submit
                      </Button>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <Dialog
            open={isDialogOpenOtppayment}
            onOpenChange={setIsDialogOpenOtpPayment}
          >
            <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
              <DialogHeader>
                <DialogTitle>Banking verification</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-1 gap-4">
                    {`Please Enter The OTP Send To XXXXXX${Auth?.Mobile_No?.slice(
                      6,
                      10
                    )}`}
                    <div className="col-span-12 flex gap-x-10">
                      <Ainput
                        handleInputChange={handleInputChange2}
                        value={OtpPayment}
                        type={"number"}
                        title="Enter The Otp"
                        name={"otp"}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            VerifyOtpPayment();
                          }
                        }}
                        redlabel={""}
                        onInput={function (name: string, value: string): void {
                          throw new Error("Function not implemented.");
                        }}
                      />
                      <Button
                        variant={"save"}
                        className="mt-6"
                        onClick={VerifyOtpPayment}
                      >
                        Submit
                      </Button>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
              <DialogHeader>
                <DialogTitle>Payment Approval</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <>
                    <ul>
                      {responses.map((response: any, index) => (
                        <li
                          key={index}
                          className="flex items-center justify-between mb-2"
                        >
                          <span>Payment {response?.name}</span>
                          <div className="flex gap-2">
                            <span> {response?.message}</span>
                            <span className="flex items-center gap-2">
                              {response?.status == 1 && (
                                <FaCheckCircle className="text-green" />
                              )}
                              {response?.status == 0 && (
                                <FaTimesCircle className="text-exit" />
                              )}
                              {response?.status != 0 &&
                                response?.status != 1 && (
                                  <FaSpinner className="animate-spin text-yellow" />
                                )}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {!isProcessing && (
                      <div className="flex justify-end mt-4">
                        <Button variant={"outline"} onClick={closeModal}>
                          Close
                        </Button>
                      </div>
                    )}
                  </>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog open={isDialogOpen1} onOpenChange={setisDialogOpen1}>
            <DialogContent
              className="w-full max-w-[90%] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[1000px] dark:bg-primaryop bg-off xs:h-[700px] rounded-xl shadow-lg p-6"
              style={{ overflow: "hidden" }}
            >
              <DialogHeader>
                <div className="flex justify-between items-center">
                  <DialogTitle className="text-center text-lg font-extrabold text-gray-800 dark:text-white">
                    SEND MESSAGE TO INTERNAL TEAM(APPROVER)
                  </DialogTitle>
                  <Button
                    variant="update"
                    className="shadow-md px-6 text-sm mr-4 h-7"
                    onClick={GetHistoryMsg}
                  >
                    HISTORY
                  </Button>
                </div>
                <hr className="mt-2 border-gray-300 dark:border-gray-700" />
                <DialogDescription>
                  <div className="grid grid-cols-12 gap-2 text-lg mt-4">
                    <div className="lg:col-span-8 md:col-span-8 col-span-12">
                      <SelectSearch
                        selectedValue={popupdata?.Approver}
                        title={"Select Appprover"}
                        name={"Approver"}
                        options={ApproverOption}
                        handleInputChange={handleInputChange}
                      />
                    </div>

                    <div className="lg:col-span-4 md:col-span-4 col-span-12 mt-6">
                      <Button
                        variant="save"
                        className="shadow-md px-12 text-sm"
                        onClick={SendApproverMsg}
                      >
                        SEND
                      </Button>
                    </div>
                    <div className="lg:col-span-12 md:col-span-12 col-span-12">
                      <ATextArea
                        title={"Remark"}
                        name={"Remark"}
                        value={popupdata?.Remark}
                        rows={3}
                        className={"shadow-md ring-1"}
                        handleInputChange={handleInputChange}
                        onKeyDown={""}
                      />
                    </div>
                    <div className="lg:col-span-12 md:col-span-12 col-span-12 text-sm mt-8">
                      <div className="max-h-[400px] overflow-y-auto pr-2">
                        {!isLoading &&
                          IsMessages.map((msg: any) => (
                            <div
                              key={msg.id}
                              className="bg-white mt-2 dark:bg-[#36498D] border dark:border-[#2d3a67] p-2 mb-1 rounded-lg hover:shadow-md transition-shadow duration-200 w-full"
                            >
                              <div className="flex gap-2 items-center">
                                <div className="w-full">
                                  <p className="text-[#162458] dark:text-[#e5e7eb] font-semibold">
                                    {msg.Sender}
                                    {"--to-->"}
                                    {msg.Receiver}
                                    {`(${msg.number})`}
                                    {" :: "}
                                    {msg.date}
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <button
                                    onClick={() =>
                                      setSelectedMsg(
                                        selectedMsg === msg.id ? null : msg.id
                                      )
                                    }
                                    className="bg-[#3b82f6] hover:bg-[#2563eb] dark:bg-[#2563eb] dark:hover:bg-[#1d4ed8] text-white px-4 py-1 rounded-lg transition-transform duration-300 transform active:scale-95"
                                  >
                                    {selectedMsg === msg.id ? "Hide" : "View"}
                                  </button>
                                </div>
                              </div>
                              <div
                                className={`transition-all duration-1000 ease-in-out overflow-hidden ${selectedMsg === msg.id
                                  ? "opacity-100 max-h-[350px]"
                                  : "max-h-0 opacity-0"
                                  }`}
                              >
                                {selectedMsg === msg.id && (
                                  <div className="mt-1 transition-opacity duration-500 ease-in-out">
                                    <p
                                      className="text-[#3f3f46] dark:text-[#cbd5e1] whitespace-pre-wrap"
                                      dangerouslySetInnerHTML={{
                                        __html: msg.message,
                                      }}
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div
        className="bg-white dark:bg-dark flex flex-wrap md:grid-cols-12 gap-2 shadow-signUp p-4 px-2 rounded-lg p- mt-2"
        id="pdfContent"
      >
        <div className="md:col-span-2 sm:col-span-6 flex items-end">
          <Button
            variant={"update"}
            className={`h-8 rounded hover:scale-95`}
            onClick={() => {
              // Check the condition and call the appropriate function
              if (Auth.User_Level == 3) {
                processPaymentsWithPayment();
              } else {
                processPayments();
              }
            }}
            disabled={
              selectedrowdata.length === 0 ||
              isProcessing ||
              dates.DRIVE != "pending"
            }
            loading={isProcessing}
          >
            Process Payments
          </Button>
        </div>

        {Auth.Show_Balance == 1 && (
          <>
            <div className="md:col-span-2 sm:col-span-6 flex items-end">
              <Button
                variant={"update"}
                className={`h-8 rounded hover:scale-95`}
                onClick={() => checkLiveBalance(true)}
                loading={isProcessingBalance}
              >
                Show balance
              </Button>
            </div>
          </>
        )}
        {Auth.Show_Statement == 1 && (
          <>
            <div className="md:col-span-2 sm:col-span-6 flex items-end">
              <Button
                variant={"update"}
                className={`h-8 rounded hover:scale-95`}
                onClick={checkLiveStatement}
                loading={isProcessingBalanceStatement}
              >
                Show Statement
              </Button>
            </div>
          </>
        )}
        {(Auth.Is_Admin == 2 || Auth.Is_Admin == 1) && (
          <label
            htmlFor="TeamView"
            onClick={() => {
              setTeamView(!TeamView);
            }}
            className={`hover:shadow-md
            cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe]  
            ${dates.DRIVE === "pending"
                ? "text-[#1e40af] dark:bg-[#dbeafe]"
                : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
              }
              rounded h-8 flex items-center shadow-sm shadow-dark font-medium`}
          >
            <Checkbox checked={TeamView} className="mr-2" name="TeamView" />
            {`Team View`}
          </label>
        )}
        {user?.id == "1" && (
          <Button
            onClick={() => setOpen(!Open)}
            variant={"save"}
            className="h-8 rounded hover:scale-95"
          >
            Enquiry api status
          </Button>
        )}
        <ApiExplorer open={Open} setOpen={setOpen} Auth={Auth} />
        <div className="md:col-span-2 sm:col-span-6 flex items-end">
          {dates.DRIVE == "cibpending" && user?.id == "1" && (
            <Button
              loading={isProcessingEnquiry}
              onClick={EnquiryAllUnprocessedPayments}
              variant={"save"}
              className="h-8 rounded hover:scale-95"
            >
              Enquiry
            </Button>
          )}
        </div>
        <div className="md:col-span-2 sm:col-span-6 flex  items-center">
          <p className=" px-1 border-2 pt-[2px] rounded min-h-8">
            Voucher Details:- {AccIfsc} | {LedgNarr}{" "}
          </p>
        </div>
      </div>
    </>
  );
}

export default Accounts;
