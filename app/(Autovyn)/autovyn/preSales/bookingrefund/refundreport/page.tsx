"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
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
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import PaginatedTable from "@/components/Templates/PaginatedTable";
import { FaClipboardCheck } from "react-icons/fa";

const RemarkOption = [
  { label: "Loan Rejected", value: "Loan Rejected" },
  { label: "Family problem", value: "Family problem" },
  { label: "Buying other company car", value: "Buying other company car" },
  { label: "Waiting period is too long", value: "Waiting period is too long" },
  { label: "Plan cancelled", value: "Plan cancelled" },
  { label: "Purchased from Co-dealer", value: "Purchased from Co-dealer" },
  { label: "Others", value: "Others" },
];

function dataformatter(value) {
  if (!value) return "";
  const dateObj = new Date(value);
  if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

  const day = dateObj.getDate();
  const month = dateObj.toLocaleString("default", { month: "long" });
  const year = dateObj.getFullYear();
  const formattedDate = `${day} ${month} ${year}`;

  return formattedDate;
}
const Status = [
  {
    value: 4,
    label: "All",
  },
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
    label: "Rejected",
  },
  {
    value: 5,
    label: "Request Not Raised",
  },
];
const columns1 = [
  { Header: "Sr No", accessor: "UTD" },
  { Header: "Customer Id", accessor: "CUST_ID" },
  { Header: "Customer Name", accessor: "Cust_Name" },
  { Header: "SOB Id", accessor: "Trans_ID" },
  { Header: "Model Variant", accessor: "Modl_Name" },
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
  { Header: "Booking Amt.", accessor: "TAXABLE_VALUE" },
  { Header: "Final Amt.", accessor: "Final_Amount" },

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
        className={` ${row?.original?.apr1_name ? "border-2 p-1" : ""}  ${
          row?.original?.Appr_1_Stat == 1
            ? "border-save"
            : row?.original?.Appr_1_Stat == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row?.original?.apr1_name}
      </div>
    ),
  },
  {
    Header: "Approver 2",
    accessor: "apr2_name",
    Cell: ({ row }) => (
      <div
        className={` ${row?.original?.apr2_name ? "border-2 p-1" : ""}   ${
          row?.original?.Appr_2_Stat == 1
            ? "border-save"
            : row?.original?.Appr_2_Stat == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row?.original?.apr2_name}
      </div>
    ),
  },
  {
    Header: "Approver 3",
    accessor: "apr3_name",
    Cell: ({ row }) => (
      <div
        className={` ${row?.original?.apr3_name ? "border-2 p-1" : ""}  ${
          row?.original?.Appr_3_Stat == 1
            ? "border-save"
            : row?.original?.Appr_3_Stat == 0
            ? "border-exit"
            : "border-yellow"
        }`}
      >
        {row?.original?.apr3_name}
      </div>
    ),
  },
  {
    Header: "Final Aprvl Date",
    accessor: "Appr_3_date",
    Cell: ({ value }) => {
      if (!value) return ""; // Handle empty values
      const date = new Date(value);
      const formattedDate = `${String(date.getDate()).padStart(
        2,
        "0"
      )}/${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}/${date.getFullYear()} ${String(date.getHours()).padStart(
        2,
        "0"
      )}:${String(date.getMinutes()).padStart(2, "0")}`;
      return formattedDate;
    },
  },
  {
    Header: "Payment Date",
    accessor: "PayDate",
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
  { Header: "L1 Remark", accessor: "Appr_1_Rem" },
  { Header: "L2 Remark", accessor: "Appr_2_Rem" },
  { Header: "L3 Remark", accessor: "Appr_3_Rem" },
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
};

const page = () => {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [popupdata, setPopupdata] = useState<OrderBooking>(intialpop);
  const [hasImages, setHasImages] = useState([]);
  const [hasImagesObject, setHasImagesObject] = useState([]);
  const [dateRange, setDateRange] = useDateRange();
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
    DATE_FROM: dateRange.from || todayOneMonthBackDate,
    DATE_TO: dateRange.to || currentDate,
    branch: "",
    Status: 4,
    Image: null,
  });
  const [filtereddata, setFiltereddata] = useState([]);
  function filterByStatus(data, status) {
    return data.filter((item) => item.Fin_Appr == status && item.Refund_id);
  }
  function filterByStatusForNotRaised(data, status) {
    return data.filter((item) => item.Refund_id == null);
  }
  const [tabledata, setTabledata] = useState([]);
  const [showtable, setShowtable] = useState(true);
  useEffect(() => {
    handleDateChange("Status", dates.Status);
  }, [tabledata]);
  const handleDateChange = (name: any, value: any) => {
    if (name == "Status") {
      setFiltereddata([]);
      let newVlaue = value;
      if (value == 2) {
        newVlaue = null;
      }
      if (value == 4) {
        setFiltereddata(tabledata);
      } else if (value == 5) {
        setFiltereddata(filterByStatusForNotRaised(tabledata, newVlaue));
      } else {
        setFiltereddata(filterByStatus(tabledata, newVlaue));
      }
    }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    data();
  }, [showtable]);

  const data = async () => {
    //show button data
    try {
      setIsClicked(true);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Refund/refundReprt`,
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
      setTabledata(result.data);
      // setFiltereddata(result.data);
    } catch (err) {
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };

  const onRowDoubleClick = (row, index) => {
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
    } else if (name != "remark_dse1") {
      setIsOtherSelected(false);
    }
    setPopupdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const [showUpload, setShowUpload] = useState(false);
  const [texttttttt, setTexttt] = useState("");
  const [Indexxxx, setIndexxxx] = useState("");

  const updatedata = async (Image_Index, texttt) => {
    if (!showUpload) {
      setShowUpload(!showUpload);
    }

    setTexttt(texttt);
    setIndexxxx(Image_Index);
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

  return (
    <div>
      {/* <Loading /> */}
      <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark  px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty ">
              <FaClipboardCheck size={30} className="" title="Presale" />
              REFUND REPORT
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
        className="grid grid-cols-1 md:grid-cols-12 gap-2 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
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
        <div className="md:col-span-2">
          <SelectSearch
            title="Status"
            options={Status}
            name="Status"
            handleInputChange={handleDateChange}
            selectedValue={dates.Status?.toString()}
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
            {/* <DataTable
              columns={columns1}
              data={filtereddata}
              onRowDoubleClick={onRowDoubleClick}
            /> */}
            <PaginatedTable
              columns={columns1}
              onRowDoubleClick={onRowDoubleClick}
              data={filtereddata}
            />
          </div>
        </div>
      </div>
      <div className="">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl  h-[650px] ">
            <DialogHeader className="">
              <DialogTitle>
                {popupdata?.Cust_Name} ' s Details
                {popupdata?.Refund_id ? (
                  <span className=" text-exit">
                    ( Refund id: {popupdata?.Refund_id})
                  </span>
                ) : (
                  <span className=" text-exit">
                    ( Refund Request Not Raised)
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
                      <div className="col-span-12 ml-2 lg:ml-6">
                        <div className="grid grid-cols-12 gap-x-3">
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Customer booking form :
                            <FileViewer
                              fileLink={hasImagesObject["1"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            PAN card :{"  "}
                            <FileViewer
                              fileLink={hasImagesObject["2"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Aadhaar card:{" "}
                            <FileViewer
                              fileLink={hasImagesObject["3"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Cancelled cheque copy:{" "}
                            <FileViewer
                              fileLink={hasImagesObject["4"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Refund slip:{" "}
                            <FileViewer
                              fileLink={hasImagesObject["5"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Refund request:{" "}
                            <FileViewer
                              fileLink={hasImagesObject["6"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Other Doc. 1:{" "}
                            <FileViewer
                              fileLink={hasImagesObject["8"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Other Doc. 2:{" "}
                            <FileViewer
                              fileLink={hasImagesObject["9"]}
                              celldata={""}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6 flex flex-wrap justify-start items-center">
                            Customer Ledger:{" "}
                            <FileViewer
                              fileLink={hasImagesObject["7"]}
                              celldata={""}
                            />
                          </div>
                        </div>
                      </div>
                      {popupdata.status_khud_ka == null && (
                        <>
                          <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 ml-2 lg:ml-6">
                            <div className="w-1/2">
                              <div>
                                <Ainput
                                  value={popupdata.Final_Amount}
                                  name="Amount"
                                  readOnly="readonly"
                                  // handleInputChange={handleAmount}
                                  title="Final Refund Amount"
                                  type="text"
                                  tabIndex={-1}
                                />
                              </div>
                              <div className="flex mt-2">
                                {parseInt(popupdata?.Booking_Amt_Actual) || 0} +{" "}
                                {parseInt(popupdata.Adnl_Amt) || 0} -{" "}
                                {parseInt(popupdata.Cncl_Charges) || 0}
                              </div>
                            </div>
                          </div>
                          <div className="col-span-12   lg:col-span-6 py-0.5 lg:py-2">
                            <div className="bg-opacity-30 bg-green rounded-lg p-3">
                              <div className="w-full font-semibold">
                                Payment refund date :{" "}
                                {dataformatter(popupdata?.PayDate)}
                              </div>
                              <div className="w-full">
                                Payment Acnt Id : {popupdata?.Acnt_Id}
                              </div>
                              <div className="w-full">
                                Payment Narration : {popupdata?.Ledg_Narr}
                              </div>
                            </div>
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
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default page;
