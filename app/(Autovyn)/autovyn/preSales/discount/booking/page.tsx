"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "./_BookingTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Discount1 from "../_bookingform";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import FileViewer from "@/components/atoms/Fileviewer";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";

const Bookingdetails = () => {
  const { toast } = useToast();
  const [isClicked, setIsClicked] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [olddata, setOldData] = useState({
    Approved_amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const Router = useRouter();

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
  const handleReapproval = (row, status) => {
    setIsClicked(true);
    Router.push(
      `/autovyn/preSales/discount/reapproval?JKNJKBBJHHVHVHGVVGHVGHVHVGHVGHVGGHGGVVVVGGVHVHJVJVHGVGCFGCFGJHBHJBJHYTFTFGCCHGVHGVHGVGHVHGCCTFTYFTYUUGYGYGYUYUGYUVVVVVYHGVHVYHGVYVYHVYHVGHVHVGHHVGHVGTCGHCTGCTGCTGTGVYHHGVUHYJGYHJVTGFTYFYTFYYFYFYFFVFTFFYYGYGYUHGVYGVHYGVYYUFTYFTYFFTYTYFFTYFFTYGVGHGHCCTGCTGTFTYTGFTFTYFYGHTGCDRFRDDTFTTFTTRDTRDRTDTDRTDRTDRTDDRDRTRDTRRRRDTRRGRRDDRRDRDDRYYDYT=${row.cells[0].value}&status=${status}`
    );
    setIsClicked(false);
  };

  const columns1 = [
    { Header: "Sr No", accessor: "UTD" },
    {
      Header: "Reapproval",
      Cell: ({ row }) => {
        if (row.original.isgd != null) {
          return (
            <div>
              <button
                className={`${
                  row.original.Transaction_Status ? "bg-exit" : "bg-save"
                }
                py-1 px-1 rounded font-bold text-white shadow hover:bg-slate-900/90 transition-transform transform hover:-rotate-1 hover:scale-105 dark:bg-slate-50 dark:bg-primary 
                  dark:hover:bg-slate-50/90`}
                onClick={() =>
                  handleReapproval(row, row.original.Transaction_Status)
                }
                style={{ marginLeft: "10px" }}
              >
                {row.original.Transaction_Status ? "Offer Leps" : "Reapproval"}
              </button>
            </div>
          );
        }
        return null; // Return null if row.original.stat is not 1
      },
    },
    { Header: "Booking Id", accessor: "Trans_ID" },
    {
      Header: "Booking Date",
      accessor: "Trans_NewDate",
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
    ,
    { Header: "Model Variant", accessor: "Modl_Name" },
    { Header: "Model Color", accessor: "Color" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Branch", accessor: "godw_name" },
    { Header: "Req Gen", accessor: "isgd" },
    {
      Header: "Approver 1",
      accessor: "status1",
      Cell: ({ value, row }) => {
        if (row.original.isgd === "Yes") {
          switch (value) {
            case null:
              return "Pending";
            case 1:
              return "Approved";
            case 0:
              return "Rejected";
            default:
              return "";
          }
        } else {
          return ""; // Return an empty string if isgd is not "Yes"
        }
      },
    },
    {
      Header: "Approver 1 Reamrk",
      accessor: "Appr_1_Rem",
    },
    {
      Header: "Approver 2",
      accessor: "status2",
      Cell: ({ value, row }) => {
        if (row.original.isgd === "Yes" && row.original.status1 == 1) {
          switch (value) {
            case null:
              return "Pending";
            case 1:
              return "Approved";
            case 0:
              return "Rejected";
            default:
              return "";
          }
        } else {
          return ""; // Return an empty string if isgd is not "Yes"
        }
      },
    },
    {
      Header: "Approver 2 Reamrk",
      accessor: "Appr_2_Rem",
    },
    {
      Header: "Requested Amount",
      accessor: "Dise_Amt",
      align: "right",
    },
    {
      Header: "Approved Amount",
      accessor: "Approved_amt",
      align: "right",
    },
    // {
    //   Header: "Approver 3",
    //   accessor: "status3",
    //   Cell: ({ value }) => {
    //     switch (value) {
    //       case null:
    //         return "Pending";
    //       case 1:
    //         return "Approved";
    //       case 2:
    //         return "Rejected";
    //       default:
    //         return "";
    //     }
    //   },
    // },
  ];

  const todayOneMonthBackDate = getCurrentDate(1);
  const getLastSevenDaysDate = () => {
    const today = new Date();
    today.setDate(today.getDate() - 7); // Subtract 7 days
    return today.toISOString().split("T")[0]; // This returns the date in YYYY-MM-DD format
  };
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getLastSevenDaysDate(),
    DATE_TO: currentDate,
    branch: "",
  });

  const [branch, setBranch] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [showtable, setShowtable] = useState(true);
  const [showform, setShowform] = useState(false);
  const [rowdata, setRowdata] = useState({});

  const handleDateChange = (name: any, value: any) => {
    console.log(name, value);
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const user = useCurrentUser();

  useEffect(() => {
    data();
  }, [showtable]);

  const data = async () => {
    setIsClicked(true);
    if (user?.emp_dms_code == "0") {
      toast({
        title: "No MSPIN Found",
        variant: "destructive",
      });
      setIsClicked(false);
      return;
    }
    //show button data

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewgdapproaldata`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      if (result?.data?.length == 0) {
        toast({
          title: "No Data Found",
          variant: "destructive",
        });
        setTabledata([]);
      } else {
        console.log(result.data);
        toast({
          title: "Fetch Successfull",
          variant: "default",
        });
        setTabledata(result.data);
      }
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const findgdfdidata = async (row) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/findgdfdidata`,
        {
          UTD: row.UTD,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setRowdata(result.data.booking);
      setShowform(true);
      setShowtable(false);
    } catch (err) {
      console.log(err);
      toast({
        title: "Error in Fetching Data",
        variant: "destructive",
      });
    }
  };

  const onRowDoubleClick = async (row) => {
    if (row.isgd) {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/viewbooking`,
          {
            UTD: row.UTD,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
              token: user?.email,
            },
          }
        );
        console.log(result.data, "result.data");
        setIsDialogOpen1(true);
        setOldData(result.data);
      } catch (err) {
        console.log(err);
      }
      setIsDialogOpen1(true);
    } else {
      setIsClicked(true);
      await findgdfdidata(row);
      setIsClicked(false);
    }
  };

  const back = () => {
    setShowform(false);
    setShowtable(true);
  };

  return (
    <div>
      {showtable && (
        <div>
          <div className="md:col-span-12 gap-2">
            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty ">
                  <FaClipboardCheck size={30} className="" title="Presale" />
                  BOOKING DETAILS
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
            <div className="md:col-span-2 mt-6">
              <Button variant={"save"} onClick={data}>
                show
              </Button>
            </div>

            <div className="md:col-span-3"></div>
            <div className="md:col-span-12">
              <div>
                <DataTable
                  columns={columns1}
                  data={tabledata}
                  onRowDoubleClick={onRowDoubleClick}
                  filterPosition="FilterData"
                />
              </div>
            </div>
          </div>
        </div>
      )}
      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        <DialogContent className="w-10/12 items-start mt-10">
          <DialogHeader>
            <DialogTitle className="capitalize ">
              {olddata.Cust_Name}
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 h-fit text-[12px]   items-start">
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                    <div className="font-semibold  capitalize ml-6">
                      branch:
                      <span className="capitalize font-bold">
                        {" "}
                        {olddata.godw_name?.toLowerCase()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                  <div className="font-semibold  capitalize ml-6 ">
                    rto :{" "}
                    <span className="capitalize font-bold">
                      {olddata.RTO_Chrg == "0" ? "Permanent" : "Temporary"}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    RM Name:{" "}
                    <span className="capitalize font-bold">
                      {olddata.RM_Name?.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    SRM Name:{" "}
                    <span className="capitalize font-bold">
                      {olddata.SRM_Name?.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    customer name:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Cust_Name?.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    ew:{" "}
                    <span className="capitalize font-bold">
                      {olddata.EW == 1 ? "yes" : "no"}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    pan number:
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.Pan_No}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    ccp:{" "}
                    <span className="capitalize font-bold">
                      {olddata.CCP == 1 ? "yes" : "no"}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    mobile number:{" "}
                    <span className="capitalize font-bold">{olddata.Mob}</span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Loyalty:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Loyalty_Card == "0" ? "yes" : "no"}
                    </span>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    fast tag:
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.FastTeg == "1" ? "yes" : "no"}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    car model:
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.Modl_Group_Name?.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    old car exchange:
                    <span className="capitalize font-bold">
                      {olddata.Car_Exch == "1" ? "yes" : "no"}
                    </span>
                  </div>
                </div>
                {user?.Deal.includes("1.1.13") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                    <div className="font-semibold  capitalize ml-6">
                      Old Car Margin:
                      <span className="capitalize font-bold">
                        {" "}
                        {olddata.Oldvalue}
                      </span>
                    </div>
                  </div>
                )}
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6 ">
                    model Variant:{" "}
                    <span className="capitalize font-bold">
                      {olddata.modl_name?.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    consumer offer:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Consumer}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Color:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Veh_Clr_Name}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Corporate Offer:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Corporate}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Expected Del. Date:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Delv_Date}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Exchange Offer:{" "}
                    <span className="capitalize font-bold">{olddata.Exch}</span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Loan Type:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Loan_Name?.toLowerCase()}
                    </span>
                  </div>
                </div>
                {user?.Deal.includes("1.1.9") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                    <div className="font-semibold  capitalize ml-6">
                      Loan Amount:
                      <span className="capitalize font-bold">
                        {" "}
                        {olddata.Loan_Amount}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.10") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                    <div className="font-semibold  capitalize ml-6">
                      Financer Name:{" "}
                      <span className="capitalize font-bold">
                        {" "}
                        {olddata.Bank_Name}
                      </span>
                    </div>
                  </div>
                )}
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Mssf Offer:{" "}
                    <span className="capitalize font-bold">
                      {olddata.mssfoffer}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Dse Remark:
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.remark_dse?.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Reapproval Remark:
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.reapp_remark?.toLowerCase()}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    MGA Sale Amount:{" "}
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.MGA_Amt}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Requested Amount:
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.Dise_Amt}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Approved Amount:
                    <span className="capitalize font-bold">
                      {" "}
                      {olddata.Approved_amt}
                    </span>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                  <div className="font-semibold  capitalize ml-6">
                    Insurance:{" "}
                    <span className="capitalize font-bold">
                      {olddata.Insurance == "1"
                        ? "yes"
                        : olddata.Insurance == "2"
                        ? "Preferred Insurance"
                        : "no"}
                    </span>
                  </div>
                </div>
                {user?.Deal.includes("1.1.12") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                    <div className="font-semibold  capitalize ml-6">
                      Insurance Company:{" "}
                      <span className="capitalize font-bold">
                        {" "}
                        {olddata.Insurance_Company}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.1") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                    <div className="font-semibold  capitalize ml-6 ">
                      Cartel:{" "}
                      <span className="capitalize font-bold">
                        {olddata.Cartel}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.2") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                    <div className="font-semibold  capitalize ml-6 ">
                      Buffer:{" "}
                      <span className="capitalize font-bold">
                        {olddata.Buffer}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.3") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                    <div className="font-semibold  capitalize ml-6 ">
                      MGA Discount Amount:{" "}
                      <span className="capitalize font-bold">
                        {olddata.MGA}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.4") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                    <div className="font-semibold  capitalize ml-6 ">
                      Exchange Support:{" "}
                      <span className="capitalize font-bold">
                        {olddata.Exchange_Support}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.5") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                    <div className="font-semibold  capitalize ml-6">
                      Total Discount:{" "}
                      <span className="capitalize font-bold">
                        {olddata.Dise_Amt}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.6") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                    <div className="font-semibold  capitalize ml-6">
                      Customer Type:{" "}
                      <span className="capitalize font-bold">
                        {" "}
                        {olddata.Customer_Type}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.7") && (
                  <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                    <div className="font-semibold  capitalize ml-6">
                      Approval Type:{" "}
                      <span className="capitalize font-bold">
                        {" "}
                        {olddata.Approval_Type}
                      </span>
                    </div>
                  </div>
                )}
                {user?.Deal.includes("1.1.8") && (
                  <>
                    {olddata?.document && (
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 font-semibold">
                        co dealer /Compititor Dealer quotation
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${olddata?.document}`}
                        />
                      </div>
                    )}
                  </>
                )}
                <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1"></div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      {showform && <Discount1 backpage={back} rowdata={rowdata} />}
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
