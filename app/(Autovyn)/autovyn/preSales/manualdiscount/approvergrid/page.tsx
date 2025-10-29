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
import FileViewer from "../../../asset/_FileViewer";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";

const Approver2 = ({ back }) => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();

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

  const columns1 = [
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
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Branch", accessor: "godw_name" },
    { Header: "Variant Name", accessor: "modl_name" },
    { Header: "Color", accessor: "color" },
    {
      Header: "Finance Type",
      accessor: "Loan_Name",
      Cell: ({ value }) => (
        <div
          className={`p-1
          ${
            value === "CASH"
              ? "border-2 border-yellow"
              : value === "SELF"
              ? "border-2 border-exit"
              : value === "IN HOUSE"
              ? "border-2 border-save"
              : value === "IN HOUSE MSSF"
              ? "border-2 border-save"
              : ""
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
      Header: "Old Car Margin",
      accessor: "Oldvalue",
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
      Header: "Requested amount",
      accessor: "Dise_Amt",
      align: "right",
      Cell: ({ value }) => {
        return `₹${value}`; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },
    {
      Header: "Approved amount",
      accessor: "Approved_amt",
      align: "right",
      Cell: ({ value }) => {
        return `₹${value ? value : ""}`; // Default case if carExch is neither 0 nor 1 (handle any unexpected values)
      },
    },
    {
      Header: "Exp. Booking Date",
      accessor: "isapp1",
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
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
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
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    { Header: "Employee Name", accessor: "empname" },
    { Header: "Remark", accessor: "remark_dse" },
    { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
    { Header: "ReApproval Remark", accessor: "reapp_remark" },
    {
      Header: "Approver 1",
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
    { Header: "Sr No.", accessor: "tran_id" },
    ,
  ];
  function MgaCellRenderer({ value }) {
    const color = getColorForMga(value);
    return (
      <div style={{ border: `2px solid ${color}`, padding: "3px" }}>
        ₹{value ? value : ""}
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

  const [dateRange, setDateRange] = useDateRange();
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || todayOneMonthBackDate,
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
      icon: "warning",
      title: "Are you sure?",
      text: "This action is irreversible and cannot be undone. Do you want to proceed?",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button
      const tran_id = selectedrowdata;
      console.log(tran_id, "tranid");
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/manualdiscount/approveby2`,
          {
            tran_id: tran_id,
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
        console.log(result, "result");
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        setIsClicked(true);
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
      setIsClicked(false);
    }
  };
  const handleReapproval = (row) => {
    setIsClicked(true);
    Router.push(
      `/autovyn/account/discount/reapproval?JKNJKBBJHHVHVHGVVGHVGHVHVGHVGHVGGHGGVVVVGGVHVHJVJVHGVGCFGCFGJHBHJBJHYTFTFGCCHGVHGVHGVGHVHGCCTFTYFTYUUGYGYGYUYUGYUVVVVVYHGVHVYHGVYVYHVYHVGHVHVGHHVGHVGTCGHCTGCTGCTGTGVYHHGVUHYJGYHJVTGFTYFYTFYYFYFYFFVFTFFYYGYGYUHGVYGVHYGVYYUFTYFTYFFTYTYFFTYFFTYGVGHGHCCTGCTGTFTYTGFTFTYFYGHTGCDRFRDDTFTTFTTRDTRDRTDTDRTDRTDRTDDRDRTRDTRRRRDTRRGRRDDRRDRDDRYYDYT=${row.cells[17].value}`
    );
    setIsClicked(false);
  };

  const reject = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "This action is irreversible and cannot be undone. Do you want to proceed?",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setIsClicked(true);
      //reject button
      const tran_id = selectedrowdata;
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/manualdiscount/rejectby2`,
          {
            tran_id: tran_id,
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
      setIsClicked(false);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    if (name == "status") {
      setIsClicked(true);
      setFiltereddata([]);
      let newVlaue = value;
      if (value == 2) {
        newVlaue = null;
      }
      setFiltereddata(filterByStatus(tabledata, newVlaue));
      setIsClicked(false);
    }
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
    setIsClicked(true);
    // for update the amount
    if (popupdata.Approved_amt <= popupdata.Dise_Amt) {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/manualdiscount/updatediscountamountonly`,
        {
          tran_id: popupdata.tran_id,
          amt: popupdata.Approved_amt,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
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
    setIsClicked(false);
  };

  const api = async () => {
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
            token: user?.email,
          },
        }
      );
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };
  useEffect(() => {
    api();
  }, []);

  function filterByStatus(data, status) {
    return data.filter((item) => item.status_khud_ka == status);
  }
  const showdata = async () => {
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
      setIsClicked(true);

      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/manualdiscount/viewdiscountapproaldata`,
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
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setCriteria(result.data.criteria);
        setTabledata(result.data.branch);
        let status;
        if (dates.status == 2) {
          status = null;
        } else {
          status = dates.status;
        }
        console.log(result.data.branch, "result.data.branch");
        setFiltereddata(filterByStatus(result.data.branch, status));
      } catch (err) {
        console.log(err);
      }
      setIsClicked(false);
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };
  const findold = async (UTD) => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/manualdiscount/viewold`,
        {
          UTD: UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setIsDialogOpen1(true);
      setOldData(result.data);
    } catch (err) {
      console.log(err);
    }
    setIsClicked(false);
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
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          {/* <div className="md:col-span-3">


            <Fselect isSelectAll={true} initialValue={dates.branch?.toString()} name="branch" option={branch} handleInputChange={handleDateChange} title={'branch'} errorMsg={!branch.length ? 'No options Found' : ''} />

          </div> */}
          <div className="md:col-span-3">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={showdata} variant={"save"}>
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
              remark={remark}
              handleRemark={handleRemark}
            />
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="w-11/12 items-start ">
              <DialogHeader>
                <DialogTitle>{popupdata.Cust_Name} ' s Details</DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 h-fit text-xs lg:text-sm  items-start">
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      {popupdata.reapp_emp && popupdata.reapp_remark && (
                        <button
                          className="uppercase text-xs bg-exit py-1 px-1 rounded  font-bold text-white shadow hover:bg-slate-900/90 transition-transform transform hover:-rotate-1 hover:scale-105 dark:bg-slate-50 dark:bg-primary dark:hover:bg-slate-50/90"
                          onClick={() => findold(popupdata.UTD)}
                          style={{ marginLeft: "10px" }}
                        >
                          View Old entry
                        </button>
                      )}
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        date: {popupdata.Curr_Date}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        rto :{" "}
                        {popupdata.RTO_Chrg == 0 ? "Permanent" : "Temporary"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        customer name: {popupdata.Cust_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        ew: {popupdata.EW == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        pan number: {popupdata.Pan_No}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        ccp: {popupdata.CCP == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        mobile number: {popupdata.Mob}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Loyalty: {popupdata.Loyalty_Card == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        branch: {popupdata.godw_name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        fast tag: {popupdata.FastTeg == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        car model: {popupdata.Modl_Group_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        old car exchange:
                        {popupdata.Car_Exch == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6 ">
                        model Variant: {popupdata.modl_name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        consumer offer: {popupdata.Consumer}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Color: {popupdata.Veh_Clr_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Corporate Offer: {popupdata.Corporate}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Expected Del. Date: {popupdata.Delv_Date}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Exchange Offer: {popupdata.Exch}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Loan Type: {popupdata.Loan_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Stock Available: {popupdata.Stock_booking}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Dse Remark: {popupdata.remark_dse}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Mga Amount: {popupdata.MGA_Amt}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Requested Amount: {popupdata.Dise_Amt}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6">
                        Approved Amount: {popupdata.Approved_amt}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold uppercase ml-6">
                        Insurance:{" "}
                        {popupdata.Insurance == 1
                          ? "Yes"
                          : popupdata.Insurance == 2
                          ? "Preferred Insurance"
                          : "No"}
                      </div>
                    </div>
                    {dates.status == 2 && (
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                        <div className="font-semibold  uppercase ml-6 flex">
                          Update Amount:
                          <Ainput
                            handleInputChange={handleupdateChange}
                            name="Approved_amt"
                            value={popupdata.Approved_amt}
                          />
                        </div>

                        <Button variant={"update"} onClick={handleModalOk}>
                          update
                        </Button>
                      </div>
                    )}
                    {popupdata?.document && (
                      <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-6 font-semibold  capitalize ml-6 ">
                        co dealer /Compititor Dealer quotation
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${popupdata?.document}`}
                        />
                      </div>
                    )}{" "}
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
            <DialogContent className="w-10/12 items-start mt-10">
              <DialogHeader>
                <DialogTitle className="uppercase text-exit">
                  old Entry OF {olddata.Cust_Name}
                </DialogTitle>
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="grid grid-cols-12 h-fit text-xs lg:text-sm  items-start">
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6 text-exit">
                        date: {olddata.Curr_Date}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2">
                      <div className="font-semibold  uppercase ml-6 text-exit">
                        rto : {olddata.RTO_Chrg == 0 ? "Permanent" : "Temporary"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        RM Name: {olddata.RM_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        SRM Name: {olddata.SRM_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        customer name: {olddata.Cust_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        ew: {olddata.EW == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        pan number: {olddata.Pan_No}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        ccp: {olddata.CCP == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        mobile number: {olddata.Mob}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Loyalty: {olddata.Loyalty_Card == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        branch: {olddata.godw_name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        fast tag: {olddata.FastTeg == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        car model: {olddata.Modl_Group_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        old car exchange:
                        {olddata.Car_Exch == 1 ? "yes" : "no"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6 ">
                        model Variant: {olddata.modl_name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        consumer offer: {olddata.Consumer}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Color: {olddata.Veh_Clr_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Corporate Offer: {olddata.Corporate}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Expected Del. Date: {olddata.Delv_Date}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Exchange Offer: {olddata.Exch}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Loan Type: {olddata.Loan_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Dse Remark: {olddata.remark_dse}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Mga Amount: {olddata.MGA_Amt}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Requested Amount: {olddata.Dise_Amt}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Approved Amount: {olddata.Approved_amt}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2 text-exit">
                      <div className="font-semibold  uppercase ml-6">
                        Insurance: {olddata.Insurance == 1
                          ? "Yes"
                          : olddata.Insurance == 2
                          ? "Preferred Insurance"
                          : "No"}
                      </div>
                    </div>

                    <div className="col-span-12 lg:col-span-6 flex py-0.5 lg:py-2"></div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default Approver2;
