"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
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
} from "@/components/ui/dialog2";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import FileViewer from "@/components/atoms/Fileviewer";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";


const Approver2 = ({ back }) => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isClicked, setIsClicked] = useState(false)
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter()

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
  const [tabledata, setTabledata] = useState([]);

  const columns2 = [
    { Header: "Branch", accessor: "godw_name" },
    { Header: "booking id", accessor: "booking_id" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Variant Name", accessor: "modl_name" },
    { Header: "Color", accessor: "color" },
    {
      Header: "Booking Date",
      accessor: "book_date",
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
    {
      Header: "Exp. Bill Date",
      accessor: "Delv_NewDate",
      Cell: ({ value }) => {
        if (!value) return "waiting"; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate ? { border: "2px solid red", padding: '3px' } : {};

        return (
          <div style={cellStyle}>
            {formattedDate}
          </div>
        );
      },
    },
    { Header: "Model Year", accessor: "Year" },
    { Header: "Consumer Offer", accessor: "Consumer", align: 'right' },
    { Header: "Corporate/rmk", accessor: "Corporate", align: 'right' },
    { Header: "mssf offer", accessor: "mssfoffer", align: 'right' },
    {
      Header: "Exchange",
      accessor: "Exch",
      Cell: ({ row }) => {
        const carExch = row.original.Car_Exch; // Access Car_Exch value from the row's original data
        const exchValue = row.original.Exch; // Access Exch value from the row's original data

        if (carExch == 0) {
          return <div className={` border-2 p-1  border-exit`}>No</div>;
        } else if (carExch == 1) {
          return (
            <div className={` border-2 p-1  border-save`}>
              Yes ({exchValue})
            </div>
          );
        }

        return ""; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },


    // {
    //   Header: "Required Approval L1",
    //   accessor: "Dise_Amt",
    //   align: "right",
    //   Cell: ({ value }) => {
    //     return `${value}`; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
    //   },
    // },

    {
      Header: "Additional Discount",
      accessor: "Dise_Amt",
      align: "right",
      Cell: ({ value }) => {
        return `${value}`; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },
    {
      Header: "Required Approval L2", accessor: "Approved_amt", align: "right",
      Cell: ({ value }) => {
        return `${value ? value : ''}`; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },
    {
      Header: "Total Discount on Invoice", accessor: "Recent", align: "right",
      Cell: ({ row }) => {
        const Consumer = row.original.Consumer; // Access Car_Exch value from the row's original data
        const Corporate = row.original.Corporate; // Access Exch value from the row's original data
        const Exch = row.original.Exch; // Access Exch value from the row's original data
        const Approved_amt = row.original.Approved_amt; // Access Exch value from the row's original data
        const mssfoffer = row.original.mssfoffer; // Access Exch value from the row's original data
        return <div >{Consumer + Corporate + Exch + Approved_amt + mssfoffer}</div>;

      },
    },
    { Header: "Stock Booking", accessor: "Stock_booking" },

    // { Header: "RM Remark", accessor: "remark_dse" },
    { Header: "L1 Remark", accessor: "Appr_1_Rem" },
    // { Header: "Approver 2 Remark", accessor: "Appr_2_Rem" },
    // { Header: "ReApproval Remark", accessor: "reapp_remark" },
    { Header: "Booking Amount", accessor: "Booking_amount", align: "right" },
    { Header: "RTO", accessor: "registration", align: "right" },
    {
      Header: "Finance Type", accessor: "Loan_Name",
      Cell: ({ value }) => (
        <div
          className={`p-1
          ${value === 'CASH'
              ? "border-2 border-yellow" :
              value === 'SELF'
                ? "border-2 border-exit"
                :
                value === 'IN HOUSE'
                  ? "border-2 border-save"
                  : value === 'IN HOUSE MSSF'
                    ? "border-2 border-save" : ""
            }
          `}
        >
          {value}
        </div>
      ),
    },

    {
      Header: "MGA(MRP)",
      accessor: "MGA_Amt",
      align: "right",
      Cell: MgaCellRenderer,
    },
    {
      Header: "CCP",
      accessor: "CCP",
      align: "right",
      Cell: ({ value }) => (value === 1 ? "YES" : "NO"),
    },
    {
      Header: "EW",
      accessor: "EW",
      align: "right",
      Cell: ({ value }) => (value === 1 ? "YES" : "NO"),
    },
    // {
    //   Header: "Upload Date",
    //   accessor: "Curr_Date",
    //   Cell: ({ value }) => {
    //     if (!value) return ""; // Check for null or undefined value and return empty string

    //     const dateObj = new Date(value);

    //     if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

    //     const day = dateObj.getDate();
    //     const month = dateObj.toLocaleString("default", { month: "long" });
    //     const year = dateObj.getFullYear();
    //     const formattedDate = `${day} ${month} ${year}`;

    //     return formattedDate;
    //   },
    // },
    { Header: "SRM", accessor: "SRM_Name" },
    { Header: "RM", accessor: "RM_Name" },
    // { Header: "Vehicle Ageing", accessor: "Vehicle_Ageing" },
    // { Header: "Approval Type", accessor: "Approval_Type" },
    // { Header: "Customer Type", accessor: "Customer_Type" },
    { Header: "Sr No.", accessor: "tran_id" },
    ,
  ];

  const columns1 = [
    { Header: "Branch", accessor: "godw_name" },
    { Header: "booking id", accessor: "booking_id" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Variant Name", accessor: "modl_name" },
    { Header: "Color", accessor: "color" },
    {
      Header: "Booking Date",
      accessor: "book_date",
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
    {
      Header: "Exp. Bill Date",
      accessor: "Delv_NewDate",
      Cell: ({ value }) => {
        if (!value) return "waiting"; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate ? { border: "2px solid red", padding: '3px' } : {};

        return (
          <div style={cellStyle}>
            {formattedDate}
          </div>
        );
      },
    },
    { Header: "Stock Booking", accessor: "Stock_booking" },
    {
      Header: "Required Approval L1",
      accessor: "Dise_Amt",
      align: "right",
      Cell: ({ value }) => {
        return `${value}`; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },
    {
      Header: "Required Approval L2", accessor: "Approved_amt", align: "right",
      Cell: ({ value }) => {
        return `${value ? value : ''}`; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },
    { Header: "RM Remark", accessor: "remark_dse" },
    { Header: "Approver 1 Name", accessor: "apr1_name" },
    { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
    { Header: "Approver 2 Name", accessor: "apr2_name" },
    { Header: "Approver 2 Remark", accessor: "Appr_2_Rem" },
    { Header: "ReApproval Remark", accessor: "reapp_remark" },
    { Header: "Booking Amount", accessor: "Booking_amount", align: "right" },
    {
      Header: "Finance Type", accessor: "Loan_Name",
      Cell: ({ value }) => (
        <div
          className={`p-1
          ${value === 'CASH'
              ? "border-2 border-yellow" :
              value === 'SELF'
                ? "border-2 border-exit"
                :
                value === 'IN HOUSE'
                  ? "border-2 border-save"
                  : value === 'IN HOUSE MSSF'
                    ? "border-2 border-save" : ""
            }
          `}
        >
          {value}
        </div>
      ),
    },
    {
      Header: "Exchange",
      accessor: "Exch",
      Cell: ({ row }) => {
        const carExch = row.original.Car_Exch; // Access Car_Exch value from the row's original data
        const exchValue = row.original.Exch; // Access Exch value from the row's original data

        if (carExch == 0) {
          return <div className={` border-2 p-1  border-exit`}>No</div>;
        } else if (carExch == 1) {
          return (
            <div className={` border-2 p-1  border-save`}>
              Yes ({exchValue})
            </div>
          );
        }

        return ""; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },
    {
      Header: "MGA(MRP)",
      accessor: "MGA_Amt",
      align: "right",
      Cell: MgaCellRenderer,
    },
    {
      Header: "CCP",
      accessor: "CCP",
      align: "right",
      Cell: ({ value }) => (value === 1 ? "YES" : "NO"),
    },
    {
      Header: "EW",
      accessor: "EW",
      align: "right",
      Cell: ({ value }) => (value === 1 ? "YES" : "NO"),
    },
    {
      Header: "Upload Date",
      accessor: "Curr_NewDate",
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
    { Header: "SRM", accessor: "SRM_Name" },
    { Header: "RM", accessor: "RM_Name" },
    { Header: "Vehicle Ageing", accessor: "Vehicle_Ageing" },
    { Header: "Approval Type", accessor: "Approval_Type" },
    { Header: "Customer Type", accessor: "Customer_Type" },
    { Header: "Sr No.", accessor: "tran_id" },
    ,
  ];
  function MgaCellRenderer({ value }) {
    const color = getColorForMga(value);
    return (
      <div style={{ border: `2px solid ${color}`, padding: "3px" }}>
        ₹{value ? value : ''}
      </div>
    );
  }
  function getColorForMga(value) {
    let color;
    criteria?.forEach((item) => {
      if (parseInt(value) <= parseInt(item?.Range_1)) color = "red";
      else if (
        parseInt(value) < parseInt(item.Range_2) &&
        parseInt(value) > parseInt(item.Range_1)
      )
        color = "yellow";
      else if (parseInt(value) >= parseInt(item.Range_2)) color = "green";
    });
    return color;
  }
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

  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || "2024-04-01",
    DATE_TO: dateRange.to || currentDate,
    branch: user?.branch,
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [popupdata, setPopupdata] = useState({
    Approved_amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const [olddata, setOldData] = useState({
    Approved_amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
  const [criteria, setCriteria] = useState([]);
  const [check, setCheck] = useState(true);

  const approver = async () => {
    const confirmed = await Swal.fire({
      icon: 'warning',
      title: `${selectedrowdata.length} Entries Are Selected To Approve`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button
      const tran_id = selectedrowdata;
      console.log(tran_id, "tranid")
      setIsClicked(true)
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/approveby2`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        Swal.fire({
          icon: "success",
          title: `${selectedrowdata.length} Approved Successfully`,
          text: " ...",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        setIsClicked(true)
        await showdata();
      } catch (err) {

        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
      }
      setIsClicked(false)
    }

  };
  const handleReapproval = (row) => {
    setIsClicked(true)
    Router.push(`/autovyn/account/discount/reapproval?JKNJKBBJHHVHVHGVVGHVGHVHVGHVGHVGGHGGVVVVGGVHVHJVJVHGVGCFGCFGJHBHJBJHYTFTFGCCHGVHGVHGVGHVHGCCTFTYFTYUUGYGYGYUYUGYUVVVVVYHGVHVYHGVYVYHVYHVGHVHVGHHVGHVGTCGHCTGCTGCTGTGVYHHGVUHYJGYHJVTGFTYFYTFYYFYFYFFVFTFFYYGYGYUHGVYGVHYGVYYUFTYFTYFFTYTYFFTYFFTYGVGHGHCCTGCTGTFTYTGFTFTYFYGHTGCDRFRDDTFTTFTTRDTRDRTDTDRTDRTDRTDDRDRTRDTRRRRDTRRGRRDDRRDRDDRYYDYT=${row.cells[17].value}`)
    setIsClicked(false)

  };

  const reject = async () => {
    const confirmed = await Swal.fire({
      icon: 'warning',
      title: `${selectedrowdata.length} Entries Are Selected To Reject`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setIsClicked(true)
      //reject button
      const tran_id = selectedrowdata;
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/rejectby2`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: `${selectedrowdata.length} Rejected Successfully`,
          text: " ...",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        await showdata();
      } catch (err) {
        console.log(err);
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setCheck(false);
        setRemark(null);
      }
      setIsClicked(false)
    }

  };

  const handleDateChange = (name: any, value: any) => {
    // if (name == "status") {
    //   setIsClicked(true)
    //   setFiltereddata([]);
    //   let newVlaue = value;
    //   if (value == 2) {
    //     newVlaue = null;
    //   }
    //   setFiltereddata(filterByStatus(tabledata, newVlaue));
    //   setIsClicked(false)
    // }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleupdateChange = (name: any, value: any) => {
    setPopupdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row) => {
    setPopupdata(row);
    setIsDialogOpen(true);
  };

  const handleModalOk = async () => {
    setIsClicked(true)
    // for update the amount
    if (popupdata.Approved_amt <= popupdata.Dise_Amt) {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/updatediscountamountonly`,
        {
          tran_id: popupdata.tran_id,
          amt: popupdata.Approved_amt ? popupdata.Approved_amt : popupdata.Dise_Amt,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );

      setIsDialogOpen(false);
      await showdata();
    } else {

      toast({
        title: `Approved Amount Must Be Less Then Requested Amount`,
        variant: "destructive",
      });

      setIsModalVisible(false);
    }
    setIsClicked(false)

  };

  const api = async () => {
    setIsClicked(true)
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
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setBranch(result.data.branch);
      setIsClicked(false)
    } catch (err) {
      console.log(err)
    }
    //show branch
  };
  useEffect(() => {
    api();
    showdata()
  }, []);

  function filterByStatus(data, status) {
    return data.filter((item) => item.status_khud_ka == status);
  }
  const showdata = async () => {
    setFiltereddata([]);
    // setTabledata([]);
    setCriteria([]);
    setsellectedrowdata([])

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
      setIsClicked(true)
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/viewdiscountapproaldata`,
          {
            username: user?.name,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.branch,
            status: dates.status,
            Appr_Code: user?.EMPCODE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        setCriteria(result.data.criteria);
        setTabledata(result.data.branch);
        // let status;
        // if (dates.status == 2) {
        //   status = null;
        // } else {
        //   status = dates.status;
        // }
        // setFiltereddata(filterByStatus(result.data.branch, status))
        setIsClicked(false)
      } catch (err) {
        console.log(err);
        setIsClicked(false)
      }
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };
  const findold = async (UTD) => {
    setIsClicked(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewold`,
        {
          UTD: UTD
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setIsDialogOpen1(true);
      setOldData(result.data)

    } catch (err) {
      console.log(err);
    }
    setIsClicked(false)

  }


  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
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
          <div className="md:col-span-2 mt-5">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          {dates.status == 2 &&
            <div className="md:col-span-3 px-4 text-yellow font-bold">
              {tabledata?.length} - Pending Entries
            </div>
          }
          {dates.status == 0 &&
            <div className="md:col-span-3 px-4 text-exit font-bold">
              {tabledata?.length} - Rejected Entries
            </div>}
          {dates.status == 1 &&
            <div className="md:col-span-3 px-4 text-save font-bold">
              {tabledata?.length} - Approved Entries
            </div>}

          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={user?.Discount_Appr_Column == '1' ? columns2 : columns1}
              check={check}
              selectValue="tran_id"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
              handlereject={reject}
              handleapprove={approver}
              remark={remark}
              handleRemark={handleRemark}
              filterPosition="FilterData"
            />
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-9/12  items-start ">
              <DialogHeader>
                <DialogTitle>{popupdata.Cust_Name}' s Details

                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  {user?.Discount_Appr_Column == '1' ? (
                    <div className="grid grid-cols-12 h-fit text-xs lg:text-sm  items-start gap-x-4">
                      <div className="col-span-12 lg:col-span-6">
                        <div className="grid grid-cols-12 items-start">
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">branch</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.godw_name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6 ">
                              Booking Id
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6 ">
                              <span className="capitalize font-bold">{popupdata.booking_id?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6 ">
                              model Variant
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6 ">
                              <span className="capitalize font-bold">{popupdata.modl_name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Color
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Veh_Clr_Name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              booking date
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.book_date?.slice(0, 10)}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              exp billing date
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Delv_Date?.slice(0, 10)}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              stock booking
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">&nbsp;</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Booking Amount
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Booking_amount}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              rto :
                            </div>

                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.RTO_Chrg == 0 ? "Permanent" : "Temporary"}</span>
                            </div>

                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              registration
                            </div>

                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.registration}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Finance Type
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Loan_Name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              MGA (MRP)
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.MGA_Amt}</span>
                            </div>
                          </div>

                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              ccp
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.CCP == 1 ? "yes" : "no"}</span>
                            </div>
                          </div>

                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              ew
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.EW == 1 ? "yes" : "no"}</span>
                            </div>
                          </div>

                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              RM Name
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.RM_Name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div />
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 ">
                        <div className="grid grid-cols-12 items-start">
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Model Year
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Year}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              consumer offer
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Consumer}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Corporate Offer
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Corporate}</span>
                            </div>
                          </div>

                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Mssf Offer
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div clavissName="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata?.mssfoffer}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Exchange/scrappage bonus
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Exch}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Additional Discount
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Dise_Amt}</span>
                            </div>
                          </div>

                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Required Approval L2
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Approved_amt}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Total Discount on Invoice
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Consumer + popupdata.Corporate + popupdata.Exch + popupdata.mssfoffer + parseInt(popupdata.Approved_amt)}</span>
                            </div>
                          </div>

                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              L1 remark
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{popupdata.Appr_1_Rem}</span>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Update  Amount
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex   border boder-body-color">
                            <div className="font-semibold  capitalize ml-6 -mt-2 flex gap-x-4">
                              <Ainput
                                handleInputChange={handleupdateChange}
                                name="Approved_amt"
                                value={popupdata.Approved_amt}
                              />
                              <Button variant={"update"} onClick={handleModalOk} className="mt-2">
                                update
                              </Button>
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-6 flex py-0.5 lg:py-1">
                            {popupdata.reapp_emp && popupdata.reapp_remark && (
                              <button
                                className="capitalize text-xs bg-exit py-1 px-1 rounded   font-bold text-white shadow hover:bg-slate-900/90 transition-transform transform hover:-rotate-1 hover:scale-105 dark:bg-slate-50 dark:bg-primary dark:hover:bg-slate-50/90"
                                onClick={() => findold(popupdata.UTD)} >
                                View Old entry
                              </button>)}
                          </div>
                          <div className="col-span-6 lg:col-span-6 flex py-0.5 lg:py-1">
                            <div className="font-semibold  capitalize ml-6">
                              &nbsp;
                            </div>
                          </div>
                          <div />
                          <div className="col-span-6 lg:col-span-6 flex py-0.5 lg:py-1"></div>
                        </div>
                      </div>
                    </div>) : (
                    <div className="grid grid-cols-12 h-fit text-[12px]   items-start">
                      <div className="col-span-6 lg:col-span-6 flex py-0.5 lg:py-1">
                        {popupdata.reapp_emp && popupdata.reapp_remark && (
                          <button
                            className="capitalize text-xs bg-exit py-1 px-1 rounded   font-bold text-white shadow hover:bg-slate-900/90 transition-transform transform hover:-rotate-1 hover:scale-105 dark:bg-slate-50 dark:bg-primary dark:hover:bg-slate-50/90"
                            onClick={() => findold(popupdata.UTD)} >
                            View Old entry
                          </button>)}
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            branch:<span className="capitalize font-bold">  {popupdata.godw_name?.toLowerCase()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                        <div className="font-semibold  capitalize ml-6 ">
                          rto : <span className="capitalize font-bold">{popupdata.RTO_Chrg == 0 ? "Permanent" : "Temporary"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          RM Name: <span className="capitalize font-bold">{popupdata.RM_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          SRM Name: <span className="capitalize font-bold">{popupdata.SRM_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          customer name: <span className="capitalize font-bold">{popupdata.Cust_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          ew: <span className="capitalize font-bold">{popupdata.EW == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          pan number:<span className="capitalize font-bold"> {popupdata.Pan_No}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          ccp: <span className="capitalize font-bold">{popupdata.CCP == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          mobile number: <span className="capitalize font-bold">{popupdata.Mob}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Loyalty: <span className="capitalize font-bold">{popupdata.Loyalty_Card == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>

                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          fast tag:<span className="capitalize font-bold"> {popupdata.FastTeg == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          car model:<span className="capitalize font-bold"> {popupdata.Modl_Group_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          old car exchange:
                          <span className="capitalize font-bold">{popupdata.Car_Exch == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      {user?.Deal.includes('1.1.13') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Old Car Margin:<span className="capitalize font-bold"> {popupdata.Oldvalue}</span>
                          </div>
                        </div>
                      )}
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6 ">
                          model Variant: <span className="capitalize font-bold">{popupdata.modl_name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          consumer offer: <span className="capitalize font-bold">{popupdata.Consumer}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Color: <span className="capitalize font-bold">{popupdata.Veh_Clr_Name}</span>
                        </div>
                      </div>
                      {user?.Deal.includes('1.1.15') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Model Year: <span className="capitalize font-bold"> {popupdata.Year}</span>
                          </div>
                        </div>
                      )}
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Corporate Offer: <span className="capitalize font-bold">{popupdata.Corporate}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Expected Del. Date: <span className="capitalize font-bold">{popupdata.Delv_Date}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Exchange Offer: <span className="capitalize font-bold">{popupdata.Exch}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Loan Type: <span className="capitalize font-bold">{popupdata.Loan_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      {user?.Deal.includes('1.1.9') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Loan Amount:<span className="capitalize font-bold"> {popupdata.Loan_Amount}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.10') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Financer Name: <span className="capitalize font-bold"> {popupdata.Bank_Name}</span>
                          </div>
                        </div>
                      )}
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Mssf Offer: <span className="capitalize font-bold">{popupdata.mssfoffer}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Dse Remark:<span className="capitalize font-bold">  {popupdata.remark_dse?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          MGA Sale Amount: <span className="capitalize font-bold"> {popupdata.MGA_Amt}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Requested Amount:<span className="capitalize font-bold"> {popupdata.Dise_Amt}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Approved Amount:<span className="capitalize font-bold"> {popupdata.Approved_amt}</span>
                        </div>
                      </div>
                      {dates.status == 2 && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 flex">
                            Update  Amount:
                            <Ainput
                              handleInputChange={handleupdateChange}
                              name="Approved_amt"
                              value={popupdata.Approved_amt}

                            />
                          </div>

                          <Button variant={"update"} onClick={handleModalOk} className="mt-2">
                            update
                          </Button>

                        </div>
                      )}
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Insurance: <span className="capitalize font-bold">
                            {popupdata.Insurance === 1
                              ? "yes"
                              : popupdata.Insurance === 2
                                ? "Preferred Insurance"
                                : "no"}
                          </span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Vehicle Ageing: <span className="capitalize font-bold">
                            {popupdata.Vehicle_Ageing}
                          </span>
                        </div>
                      </div>

                      {user?.Deal.includes('1.1.12') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Insurance Company: <span className="capitalize font-bold"> {popupdata.Insurance_Company}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.1') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            Cartel: <span className="capitalize font-bold">{popupdata.Cartel}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.2') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            Buffer: <span className="capitalize font-bold">{popupdata.Buffer}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.3') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            MGA Discount Amount: <span className="capitalize font-bold">{popupdata.MGA}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.4') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            Exchange Support: <span className="capitalize font-bold">{popupdata.Exchange_Support}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.5') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6">
                            Total Discount: <span className="capitalize font-bold">{popupdata.Dise_Amt}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.6') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Customer Type: <span className="capitalize font-bold"> {popupdata.Customer_Type}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.7') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Approval Type: <span className="capitalize font-bold"> {popupdata.Approval_Type}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.8') && (
                        <>
                          {popupdata?.document && (
                            <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 font-semibold">
                              co dealer /Compititor Dealer quotation
                              <FileViewer
                                fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${popupdata?.document}`}
                              />
                            </div>
                          )}
                        </>
                      )}
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1"></div>
                    </div>
                  )
                  }
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
            <DialogContent className="w-10/12 items-start mt-10">
              <DialogHeader>
                <DialogTitle className="capitalize text-exit">
                  old Entry OF  {olddata.Cust_Name}
                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  {user?.Discount_Appr_Column != '1' ? (
                    <div className="grid grid-cols-12 h-fit text-[12px]   items-start">
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            branch:<span className="capitalize font-bold">  {olddata.godw_name?.toLowerCase()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                        <div className="font-semibold  capitalize ml-6 ">
                          rto : <span className="capitalize font-bold">{olddata.RTO_Chrg == 0 ? "Permanent" : "Temporary"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          RM Name: <span className="capitalize font-bold">{olddata.RM_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          SRM Name: <span className="capitalize font-bold">{olddata.SRM_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          customer name: <span className="capitalize font-bold">{olddata.Cust_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          ew: <span className="capitalize font-bold">{olddata.EW == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          pan number:<span className="capitalize font-bold"> {olddata.Pan_No}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          ccp: <span className="capitalize font-bold">{olddata.CCP == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          mobile number: <span className="capitalize font-bold">{olddata.Mob}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Loyalty: <span className="capitalize font-bold">{olddata.Loyalty_Card == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>

                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          fast tag:<span className="capitalize font-bold"> {olddata.FastTeg == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          car model:<span className="capitalize font-bold"> {olddata.Modl_Group_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          old car exchange:
                          <span className="capitalize font-bold">{olddata.Car_Exch == 1 ? "yes" : "no"}</span>
                        </div>
                      </div>
                      {user?.Deal.includes('1.1.13') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Old Car Margin:<span className="capitalize font-bold"> {olddata.Oldvalue}</span>
                          </div>
                        </div>
                      )}
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6 ">
                          model Variant: <span className="capitalize font-bold">{olddata.modl_name?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          consumer offer: <span className="capitalize font-bold">{olddata.Consumer}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Color: <span className="capitalize font-bold">{olddata.Veh_Clr_Name}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Corporate Offer: <span className="capitalize font-bold">{olddata.Corporate}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Expected Del. Date: <span className="capitalize font-bold">{olddata.Delv_Date}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Exchange Offer: <span className="capitalize font-bold">{olddata.Exch}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Loan Type: <span className="capitalize font-bold">{olddata.Loan_Name?.toLowerCase()}</span>
                        </div>
                      </div>
                      {user?.Deal.includes('1.1.9') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Loan Amount:<span className="capitalize font-bold"> {olddata.Loan_Amount}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.10') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Financer Name: <span className="capitalize font-bold"> {olddata.Bank_Name}</span>
                          </div>
                        </div>
                      )}
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Mssf Offer: <span className="capitalize font-bold">{olddata.mssfoffer}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Dse Remark:<span className="capitalize font-bold">  {olddata.remark_dse?.toLowerCase()}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          MGA Sale Amount: <span className="capitalize font-bold"> {olddata.MGA_Amt}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Requested Amount:<span className="capitalize font-bold"> {olddata.Dise_Amt}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Approved Amount:<span className="capitalize font-bold"> {olddata.Approved_amt}</span>
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                        <div className="font-semibold  capitalize ml-6">
                          Insurance: <span className="capitalize font-bold">
                            {olddata.Insurance === 1
                              ? "yes"
                              : olddata.Insurance === 2
                                ? "Preferred Insurance"
                                : "no"}
                          </span>
                        </div>
                      </div>
                      {user?.Deal.includes('1.1.12') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Insurance Company: <span className="capitalize font-bold"> {olddata.Insurance_Company}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.1') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            Cartel: <span className="capitalize font-bold">{olddata.Cartel}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.2') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            Buffer: <span className="capitalize font-bold">{olddata.Buffer}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.3') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            MGA Discount Amount: <span className="capitalize font-bold">{olddata.MGA}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.4') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6 ">
                            Exchange Support: <span className="capitalize font-bold">{olddata.Exchange_Support}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.5') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                          <div className="font-semibold  capitalize ml-6">
                            Total Discount: <span className="capitalize font-bold">{olddata.Dise_Amt}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.6') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Customer Type: <span className="capitalize font-bold"> {olddata.Customer_Type}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.7') && (
                        <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1 ">
                          <div className="font-semibold  capitalize ml-6">
                            Approval Type: <span className="capitalize font-bold"> {olddata.Approval_Type}</span>
                          </div>
                        </div>
                      )}
                      {user?.Deal.includes('1.1.8') && (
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
                  ) : (
                    <div className="grid grid-cols-12 h-fit text-xs lg:text-sm  items-start gap-x-4">
                      <div className="col-span-12 lg:col-span-6">
                        <div className="grid grid-cols-12 items-start">
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">branch</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.godw_name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6 ">
                              model Variant
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6 ">
                              <span className="capitalize font-bold">{olddata.modl_name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Color
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Veh_Clr_Name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              booking date
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.book_date?.slice(0, 10)}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              exp billing date
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Delv_Date?.slice(0, 10)}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              stock booking
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">&nbsp;</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Booking Amount
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Booking_amount}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              rto :
                            </div>

                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.RTO_Chrg == 0 ? "Permanent" : "Temporary"}</span>
                            </div>

                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              registration
                            </div>

                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.registration}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Finance Type
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Loan_Name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              MGA (MRP)
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.MGA_Amt}</span>
                            </div>
                          </div>

                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              ccp
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.CCP == 1 ? "yes" : "no"}</span>
                            </div>
                          </div>

                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              ew
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.EW == 1 ? "yes" : "no"}</span>
                            </div>
                          </div>

                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              RM Name
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.RM_Name?.toLowerCase()}</span>
                            </div>
                          </div>
                          <div />
                        </div>
                      </div>
                      <div className="col-span-12 lg:col-span-6 ">
                        <div className="grid grid-cols-12 items-start">
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              consumer offer
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Consumer}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Corporate Offer
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Corporate}</span>
                            </div>
                          </div>

                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Exchange/scrappage bonus
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Exch}</span>
                            </div>
                          </div>

                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Required Approval L2
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Approved_amt}</span>
                            </div>
                          </div>


                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              Total Discount on Invoice
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Consumer + olddata.Corporate + olddata.Exch + olddata.Approved_amt}</span>
                            </div>
                          </div>

                          <div className="col-span-12 lg:col-span-4 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              L1 remark
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-8 flex py-0.5 lg:py-1  border boder-body-color">
                            <div className="font-semibold  capitalize ml-6">
                              <span className="capitalize font-bold">{olddata.Appr_1_Rem}</span>
                            </div>
                          </div>
                          <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1">
                            <div className="font-semibold  capitalize ml-6">
                              &nbsp;
                            </div>
                          </div>
                          <div />
                          <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-1"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div >
  );
};

export default Approver2;
