"use client";
import React, { useEffect, useState } from "react";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { FaRupeeSign, FaUsers } from "react-icons/fa";
import { BiSolidUserBadge } from "react-icons/bi";
import { FaRegUser } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import axios from "axios";

import SelectSearch from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Swal from "sweetalert2";
import TextArea from "antd/es/input/TextArea";
import ATextArea from "@/components/atoms/textArea";
import { MdAccountCircle, MdOutlineUpdate } from "react-icons/md";
import DataTable from "@/components/Templates/approvertable";

import Acheckbox from "@/components/atoms/Checkbox";
import Approver1 from "@/app/autovyn/account/(discount)/approver1/page";
import { rejects } from "assert";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { BiUserCheck } from "react-icons/bi";
import { Button } from "@/components/ui/button";
import MediumTitle from "@/components/atoms/MediumTitle";
import AinputDate from "@/components/atoms/dateInput";
import HashloaderComponent from "@/components/Templates/hashloader";

type UserDetails = {
  utd: string | null;
  EmpCode: string | null;
  NAME: string | null;
  Requested_Date: string | null;
  Purpose: string | null;
  Req_Amount: 0;
  Loc_Code: null;
  status: number | null;
  Apr_Amt: number;
  Remark2: string | null;
};

function Cashier() {
  const [approver2Data, setApprover2Data] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rowData, setRowData] = useState(null);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [isloading, setisloading] = useState(false);


  const columns = [
    { Header: "S. No", accessor: "utd" },
    { Header: "Request Date", accessor: "Requested_Date" },
    { Header: "Request Amount", accessor: "Req_Amount" },
    { Header: "Emp Name", accessor: "empployee_name" },
    { Header: "Branch", accessor: "Loc_Code" },
    { Header: "Location Name", accessor: "location" },
    {
      Header: "Status",
      accessor: "Status",
      Cell: ({ value }) => {
        if (value === "0") {
          return "Rejected"; // Correct comment: "Rejected" when value is "0"
        } else if (value === "2") {
          return "Approved"; // Correct comment: "Approved" when value is "2"
        } else if (value === "1") {
          return "Pending"; // Correct comment: "Pending" when value is "1"
        }
      },
    },
    { Header: "Emp Code ", accessor: "EmpCode" },
    { Header: "Remark", accessor: "Remark" },
    { Header: "Purpose", accessor: "Purpose" },
    { Header: "Approver Amount", accessor: "Apr_Amt" },
    { Header: "Approver 1", accessor: "approver_1_name" },
  ];

  const user = useCurrentUser();
  const [userData, setUserdata] = useState<UserDetails>({
    utd: null,
    EmpCode: user?.EMPCODE,
    NAME: null,
    Requested_Date: null,
    Purpose: "",
    Req_Amount: 0,
    Loc_Code: user?.branch,
    Remark2: null,
    status: null,
    Apr_Amt: null,
    approver2_B: null,
  });

  const [form, setForm] = useState({
    Comp_Code: "ompl",
    EMPFIRSTNAME: user?.username,
    Loc_Code: user?.branch,
    status: "1",
    EmpCode: user?.EMPCODE,
    Remark: "",
    date_from: getDateOneMonthAgo(),
    date_to: new Date().toISOString().split("T")[0],
    Req_Amount: "",
    Purpose: "",
  });

  // Function to get the date one month ago
  function getDateOneMonthAgo() {
    const currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1);
    return currentDate.toISOString().split("T")[0];
  }

  function getDateNextDay(dateString) {
    const date = new Date(dateString);
    date.setDate(date.getDate()); // Add one day
    return date.toISOString().split("T")[0];
  }

  useEffect(() => {
    handleCashierApi();
  }, []);

  // Function to handle input changes
  function handleInputChange(name, value) {
    setForm((prevData) => ({
      ...prevData,
      [name]: value, // Update the corresponding field in the state
    }));
  }

  function handleInputChange1(name: any, value: any) {
    setUserdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const handleRowDoubleClick = (row) => {
    console.log(row);

    // Setting other state variables if needed
    setRowData(row);
    setUserdata(row);
    setIsDialogOpen(true);
  };

  const statusOptions = [
    { value: 1, label: "Pending" },
    { value: 2, label: "Approved" },
    { value: 0, label: "Rejected" },
  ];

  const handleUpdateAmount = async () => {
    try {
      if (parseInt(userData.Apr_Amt) > parseInt(userData.Req_Amount)) {
        setIsDialogOpen(false);
        Swal.fire({
          icon: "info",
          title: "Approver amount cannot be greater than request amount",
        });
        return;
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashAmt`,
        {
          Comp_Code: "ompl",
          utd: userData.utd,
          Apr_Amt: userData.Apr_Amt,
          Remark: userData.Remark2,
          status: 2,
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
        title: "success",
        text: "Amount Updated Successfully",
      });

      setIsDialogOpen(false);
      await handleCashierApi();
    } catch (error) {
      console.error("Error updating petty cash amount:", error);
    }
  };

  const handleCashierApi = async () => {
    console.log(form);
    // console.log(utd);
    setApprover2Data([]);
setisloading(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashApr2`,
        {
          Comp_Code: "ompl",
          empcode: user?.EMPCODE,
          StartDate: form.date_from,
          EndDate: form.date_to,
          Loc_Code: user?.branch,
          Status: form.status,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setisloading(false)
      setApprover2Data(response.data.Result);

      console.log(response.data.Result);
    } catch (error) {
      setisloading(false)
      console.error("Error Approver data:", error);
    }finally{
      setisloading(false)
    }
  };

  const handleAproveCashierApi = async () => {
    if (form.status != 1) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Approve Entry",
      });
      return;
    }
    const utd = selectedrowdata.map((item) => item.id);

    console.log(utd);
    setisloading(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashapprove`,
        {
          Comp_Code: "ompl",
          status: "2",
          utd: utd,
          Remark: "",
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setisloading(false)
      Swal.fire({
        icon: "success",
        title: "Successfully Approved selected row data",
      });
      console.log(result.data.Result);
      await handleCashierApi();
    } catch (error) {
      setisloading(false)
      console.log("Error Approver data: ", error);
    }finally{
      setisloading(false)
    }
  };

  const handleCashierRejectApi = async () => {
    if (form.status != 1) {
      Swal.fire({
        icon: "warning",
        title: "Cannot Reject Entry",
      });
      return;
    }
    const utd = selectedrowdata.map((item) => item.id);
    console.log(utd);
    setisloading(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashreject`,
        {
          Comp_Code: "ompl",
          utd: utd,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setisloading(false)
      Swal.fire({
        icon: "warning",
        title: "Successfully Rejected selected row data",
      });
      await handleCashierApi();
    } catch (error) {
      setisloading(false)
      console.log("Error Rejecting data:", error);
    }finally{
      setisloading(false)
    }
  };

  useEffect(() => {
    const oneMonthAgo = getDateOneMonthAgo();
    const today = new Date().toISOString().split("T")[0];
    const tomorrow = getDateNextDay(today);

    setForm((prevData) => ({
      ...prevData,
      date_from: oneMonthAgo,
      date_to: tomorrow,
    }));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  return (
    <div className="w-full md:w-auto flex flex-col">
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MdAccountCircle size={34} title="Payroll" />
            <MediumTitle text="PETTYCASH Cashier" />
          </div>
          <Button variant="print" onClick={() => window.history.back()}>
            Back
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 md:grid-cols-12 lg:grid-cols-12 gap-2 rounded-xl dark:bg-dark bg-off dark:bg-primary/10 p-3 w-full">
        <div className="w-full md:w-auto col-span-12 md:col-span-3 lg:col-span-2 relative">
          <Ainput
            type="date"
            title="Date From"
            name="date_from"
            value={form.date_from}
            handleInputChange={handleChange}
          />
          {/* <MdOutlineUpdate className="absolute right-0 h-8 w-8 top-5" /> */}
        </div>
        <div className="w-full md:w-auto col-span-12 md:col-span-3 lg:col-span-2 relative">
          <Ainput
            type="date"
            title="Date To"
            name="date_to"
            value={form.date_to}
            handleInputChange={handleChange}
          />
          {/* <MdOutlineUpdate className="absolute right-0 h-8 w-8 top-5" /> */}
        </div>

        <div className="w-full md:w-auto col-span-12 md:col-span-2 lg:col-span-2">
          <SelectSearch
            title="Status"
            name="status"
            options={statusOptions}
            selectedValue={form.status}
            handleInputChange={handleInputChange} // Ensure proper handling
          />
        </div>
        <div className="col-span-12 md:col-span-12 lg:col-span-2 mt-6">
          <Button variant={"save"} onClick={handleCashierApi}>
            show
          </Button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4"></div>

      <div className="col-span-12 flex-row">
        <DataTable
          columns={columns}
          data={approver2Data}
          texta={"Approve"}
          showRejectButton={true}
          handleapprove={handleAproveCashierApi}
          handlereject={handleCashierRejectApi}
          onRowDoubleClick={handleRowDoubleClick}
          setsellectedrowdata={setsellectedrowdata}
          height="350px"
          selectValue={"utd"}
        />
      </div>
      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-md xs:h-[500px] ">
            <DialogHeader>
              <DialogTitle> {userData.NAME} ' s Details</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="grid grid-cols-12 text-lg  gap-4 h-full p-4">
                  {" "}
                  {/* Padding for spacing */}
                  {/* Adjusted elements to align properly */}
                  <div className="col-span-12 md:col-span-6  xl:col-span-6">
                    {" "}
                    {/* Column consistency */}
                    <p>S. No.: {userData.utd}</p>
                    <p>EmployeeCode: {userData.EmpCode}</p>
                    <p>EmployeeName: {userData.empployee_name}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>Request Date: {userData.Requested_Date}</p>
                    <p>Purpose: {userData.Purpose}</p>
                    <p>Branch: {userData.Loc_Code}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>
                      Status:{" "}
                      {userData.Status === "1"
                        ? "Pending"
                        : userData.Status === "2"
                        ? "Approved"
                        : "Rejected"}
                    </p>
                    <p>Remark: {userData.Remark}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>Approver 2: {userData.approver_1_name}</p>
                    <p>Requested Amount: {userData.Req_Amount}</p>
                  </div>
                  {/* Adjusting input and button layouts for better alignment */}
                  <div className="col-span-12 mt-4 flex items-center">
                    <div className="w-1/2 pr-2 ml-4">
                      <Ainput
                        title="Remark"
                        name="Remark2"
                        value={userData.Remark2}
                        handleInputChange={handleInputChange1}
                      />
                    </div>
                  </div>
                  <div className="col-span-12 mt-4 flex items-center">
                    <div className="w-1/2 pr-2 ml-4">
                      <Ainput
                        title="Approved Amount"
                        name="Apr_Amt"
                        type="number"
                        value={userData.Apr_Amt}
                        handleInputChange={handleInputChange1}
                      />
                    </div>
                    <div className="w-1/2 pl-4 mt-5">
                      <Button onClick={handleUpdateAmount} variant={"update"}>
                        Update
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>

      <HashloaderComponent isLoading={isloading} />
    </div>
  );
}

export default Cashier;
