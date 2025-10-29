"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import DataTable from './_approverTable'
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import SelectSearch from "@/components/atoms/Select";
import { ErrorValue } from "exceljs";
import { useDateRange } from "@/app/hooks/use-date-range";
import FileViewer from "@/components/atoms/Fileviewer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";


const columns1 = [

  { Header: "Branch", accessor: "godw_name" },
  {
    Header: "Booking ID",
    accessor: "booking_id",
  },
  {
    Header: "Customer ID",
    accessor: "customer Id",
  },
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
    accessor: "Delv_Date",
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

  { Header: "Consumer Offer", accessor: "Consumer", align: "right", },
  { Header: "Corporate Offer", accessor: "Corporate", align: "right", },
  { Header: "Mssf Offer", accessor: "mssfoffer", align: "right", },
  { Header: "RM Remark", accessor: "remark_dse" },
  { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
  { Header: "ReApproval Remark", accessor: "reapp_remark" },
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
            Yes (₹{exchValue})
          </div>
        );
      }

      return ""; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
    },
  },
  {
    Header: "Vas",
    accessor: "Vas",
    align: "right",
  },
  {
    Header: "MGA(MRP)",
    accessor: "MGA_Amt",
    align: "right",
  },
  {
    Header: "Registration Type",
    accessor: "registration",
    align: "right",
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
  //   Header: "Approver 1",
  //   accessor: "apr1_name",
  //   Cell: ({ row }) => (
  //     <div
  //       className={` border-2 p-1  ${row.original.Appr_1_Stat == 1
  //         ? "border-save"
  //         : row.original.Appr_1_Stat == 0
  //           ? "border-exit"
  //           : "border-yellow"
  //         }`}
  //     >
  //       {row.original.apr1_name}
  //     </div>
  //   ),
  // },
  {
    Header: "Upload Date",
    accessor: "Curr_Date",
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
  // {
  //   Header: "Approver 2",
  //   accessor: "apr2_name",
  //   Cell: ({ row }) => (
  //     <div
  //       className={` border-2 p-1  ${row.original.Appr_2_Stat == 1
  //         ? "border-save"
  //         : row.original.Appr_2_Stat == 0
  //           ? "border-exit"
  //           : "border-yellow"
  //         }`}
  //     >
  //       {row.original.apr2_name}
  //     </div>
  //   ),
  // },
  { Header: "accounts remark", accessor: "accountsremark" },
  { Header: "Sr No.", accessor: "tran_id" },
  ,
];
const Status = [
  {
    value: 1,
    label: "Un Checked",
  },
  {
    value: 2,
    label: "Checked",
  },

];
const Discountreport = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [filtereddata, setFiltereddata] = useState([]);
  const [isClicked, setIsClicked] = useState(false)
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [Remark, setRemark] = useState('');
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [olddata, setOldData] = useState({
    Approved_amt: "",
    tran_id: "",
    Dise_Amt: "",
    Status: "",
  });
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
  const [dateRange, setDateRange] = useDateRange()
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || getCurrentDate(1),
    DATE_TO: dateRange.to || getCurrentDate(),
    status: '1'

  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    if (name == "status") {
      setIsClicked(true)
      setFiltereddata([]);
      let status = value
      if (value == 1) {
        status = null
      } else {
        status = 'Yes'
      }
      setFiltereddata(filterByStatus(tabledata, status));
      setIsClicked(false)
    }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  function filterByStatus(data, status) {
    return data.filter((item) => item.checked == status);
  }

  const data = async () => {
    setIsClicked(true)
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewdiscountaccount`,
        {
          multi_loc: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      console.log(result.data, "ssk")
      let status = dates.status;
      if (dates.status == 1) {
        status = null
      } else {
        status = 'Yes'
      }
      setTabledata(result.data);
      setFiltereddata(filterByStatus(result.data, status))
      setIsClicked(false)

    } catch (err) {
      console.log(err)
      setIsClicked(false)

    }

  };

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
      const tran_id = selectedrowdata?.map((item) => item?.id)
      setIsClicked(true)
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/discount/checked`,
          {
            tran_id: tran_id,
            Appr_Code: user?.name,
            Remark: Remark
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        toast({
          title: "Checked Successfully",
          variant: "default",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setIsClicked(true)
        await data()

      } catch (err) {
        setsellectedrowdata([]);
        setCheck(false);
      }
      setIsClicked(false)
    }

  };
  const handleRemark = (name, value) => {
    setRemark(value)
  };
  const onRowDoubleClick = async (row) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/viewbooking`,
        {
          UTD: row.UTD ? row.UTD : row.tran_id,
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
  };
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaClipboardCheck size={30} className="" title="Presale" />
                DISCOUNT Accounts
              </div>

              <Button variant={"print"} onClick={() => window.history.back()}>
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
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="md:col-span-2 mt-5">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <div>
              <DataTable
                status={dates.status}
                columns={columns1}
                data={filtereddata}
                selectValue="tran_id"
                onRowDoubleClick={onRowDoubleClick}
                check={check}
                setsellectedrowdata={setsellectedrowdata}
                height="400px"
                texta="Checked"
                handleapprove={approver}
                Remark={Remark}
                handleRemark={handleRemark}
              />
            </div>
          </div>
        </div>
      </div>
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
                    Reapproval Remark:<span className="capitalize font-bold">  {olddata.reapp_remark?.toLowerCase()}</span>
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
      <HashloaderComponent isLoading={isClicked} />

    </div>
  );
};
export default Discountreport;
