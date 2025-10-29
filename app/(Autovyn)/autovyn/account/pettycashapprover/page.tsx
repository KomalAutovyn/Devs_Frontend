"use client";
import React, { useEffect, useState } from "react";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import { MdAccountCircle, MdOutlineUpdate } from "react-icons/md";
import SelectSearch from "@/components/atoms/Select";
// import DataTable from "@/components/Templates/approvertable";
import { rejects } from "assert";
import Approver1 from "@/app/autovyn/account/(discount)/approver1/page";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Modal } from "antd";

import { FaUsers } from "react-icons/fa";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { noSSR } from "next/dynamic";
import DataTable from "@/components/Templates/approvertable";
import Swal from "sweetalert2";
import { handleLoanReject } from "@/components/action/loan";
import { LiaCommentsSolid } from "react-icons/lia";
import MediumTitle from "@/components/atoms/MediumTitle";
import AinputDate from "@/components/atoms/dateInput";
import HashloaderComponent from "@/components/Templates/hashloader";

type UserDetails = {
  utd: number | null;
  EmpCode: string | null;
  EMPFIRSTNAME: string | null;
  Requested_Date: string | null;
  Purpose: string | null;
  Req_Amount: number | 0;
  Loc_Code: number | null;
  status: number | null;
  Apr_Amt: number | null;
  Remark1: string | null;
};

function PettyCash() {
  const user = useCurrentUser();

  function getDateOneMonthAgo() {
    const currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() - 1); // Subtract one month
    return currentDate.toISOString().split("T")[0];
  }
  const [form, setForm] = useState({
    Comp_Code: "ompl",
    EMPFIRSTNAME: user?.username,
    Loc_Code: user?.branch,
    status: "3",
    EmpCode: user?.EMPCODE,
    Remark: "",
    date_from: getDateOneMonthAgo(),
    date_to: new Date().toISOString().split("T")[0],
    Req_Amount: "",
    Purpose: "",
  });

  const [approverData, setApproverData] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isloading, setisloading] = useState(false);
  const [rowData, setRowData] = useState(null);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [userData, setUserdata] = useState<UserDetails>({
    utd: null,
    EMPFIRSTNAME: null,
    Requested_Date: null,
    Purpose: null,
    Req_Amount: 0,
    Loc_Code: user?.branch,
    EmpCode: user?.EMPCODE,
    status: null,
    Apr_Amt: null,
    Remark1: null,
  });

  const statusOptions = [
    { value: 3, label: "Pending" },
    { value: 1, label: "Approved" },
    { value: 0, label: "Rejected" },
  ];
  // Function to handle double-click on row
  const handleRowDoubleClick = (row) => {
    console.log(row);
    setRowData(row);
    setUserdata(row);
    setIsDialogOpen(true);
  };

  const columns = [
    { Header: "S. No.", accessor: "utd" },
    { Header: "Employee Name", accessor: "empployee_name" },
    { Header: "Request Date", accessor: "Requested_Date" },
    { Header: "Request Amount", accessor: "Req_Amount" },
    { Header: "Location Name", accessor: "location" },
    {
      Header: "Status",
      accessor: "Status",
      Cell: ({ value }) => {
        if (value === "0") {
          return "Rejected"; // Display "Pending" when value is "1"
        } else if (value === "1") {
          return "Approved"; // Display "Approved" when value is "0"
        } else if (value === null) {
          return "Pending"; // Display "Rejected" when value is null
        }
      },
    },

    { Header: "Employee Code", accessor: "EmpCode" },
    { Header: "Approver Amount", accessor: "Apr_Amt" },
    { Header: "Purpose", accessor: "Purpose" },
    { Header: "Remark", accessor: "Remark" },
    { Header: "Approver 1", accessor: "approver_1_name" },
    { Header: "Approver 2", accessor: "approver_2_name" },
  ];

  function getDateNextDay(dateString) {
    const date = new Date(dateString);
    date.setDate(date.getDate()); // Add one day
    return date.toISOString().split("T")[0];
  }

  useEffect(() => {
    approverFilterApi();
  }, []);

  function handleInputChange(name: any, value: any) {
    setForm((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleInputChange1(name: any, value: any) {
    setUserdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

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
          Remark: userData.Remark1,
          status: 1,
          GEL_EMPCODE: user?.EMPCODE,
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

      approverFilterApi();
    } catch (error) {
      console.error("Error updating petty cash amount:", error);
    }
  };

  const approverFilterApi = async () => {
    try {
      setisloading(true)
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashApr1`,
        {
          Comp_Code: "ompl",
          empcode: user?.EMPCODE,
          StartDate: form.date_from,
          EndDate: form.date_to,
          Loc_Code: user?.branch,
          Status: form?.status != "3" ? form.status : null,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("API response:", response.data); // Debugging

      // Swal.fire({
      //   icon: "success",
      //   title: "Data shown in the table",
      // });
      setisloading(false)
      setApproverData(response.data.Result); // Updating the table data
      setBranch(response.data.branch); // Updating branch info
      console.log(response);
    } catch (error) {
      setisloading(false)
      console.error("Error fetching data:", error);
      Swal.fire({
        icon: "error",
        title: "Error fetching data",
      });
    }finally{
      setisloading(false)
    }
  };

  const handleApproveApi = async () => {
    if (form.status != 3) {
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
          status: "1",
          utd: utd,
          Remark: userData.Remark1,
          GEL_EMPCODE: user?.EMPCODE,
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
        title: "Successfully Approved",
      });
      // approverFilterAgianApi()
      console.log(result.data.Result);
      const updatedData = approverData.filter((row) => !utd.includes(row.utd));
      setApproverData(updatedData);
    } catch (error) {
      setisloading(false)
      console.error("Error Approver data:", error);
    }finally{
      setisloading(false)
    }
  };

  const handleRejectApi = async () => {
    if (form.status != 3) {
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
      // Call the API to reject the data
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/pettycash/PettyCashreject`,
        {
          Comp_Code: "ompl",
          utd: utd,
          GEL_EMPCODE: user?.EMPCODE,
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
        title: "Successfully Rejected",
      });
      console.log(result.data);

      // After successful rejection, filter out the rejected data from the state
      const updatedData = approverData.filter((row) => !utd.includes(row.utd));
      setApproverData(updatedData); // Update the state with filtered data
    } catch (error) {
      setisloading(false)
      console.error("Error Rejecting data:", error);
    }finally{
      setisloading(false)
    }
  };

  return (
    <div>
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MdAccountCircle size={34} title="Payroll" />
            <MediumTitle text="PETTYCASH Approver" />
          </div>
          <Button variant="print" onClick={() => window.history.back()}>
            Back
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 md:grid-cols-12 lg:grid-cols-12 gap-2 rounded-xl dark:bg-dark bg-off dark:bg-primary/10 p-3 w-full">
        <div className="w-full col-span-12 md:col-span-6 lg:col-span-2 relative">
          <Ainput
            type="date"
            title="Date From"
            name="date_from"
            value={form.date_from}
            handleInputChange={handleInputChange} // Ensure proper handling
          />
        </div>
        <div className="w-full col-span-12 md:col-span-6 lg:col-span-2 relative">
          <Ainput
            type="date"
            title="Date To"
            name="date_to"
            value={form.date_to}
            handleInputChange={handleInputChange} // Ensure proper handling
          />
        </div>

        <div className="w-full col-span-12 md:col-span-6 lg:col-span-2 relative">
          <SelectSearch
            title="Status"
            name="status"
            options={statusOptions}
            selectedValue={form.status}
            handleInputChange={handleInputChange}
          />
        </div>
        <div className="col-span-12 md:col-span-12 lg:col-span-2 mt-6">
            <Button variant={"save"} onClick={approverFilterApi}>
              show
            </Button>
          </div>
      </div>

      <div className="col-span-12">
        <DataTable
          columns={columns}
          data={approverData}
          handleapprove={handleApproveApi}
          setsellectedrowdata={setsellectedrowdata}
          height="350px"
          selectValue={"utd"}
          texta={"Approve"}
          handlereject={handleRejectApi}
          showRejectButton={true}
          onRowDoubleClick={handleRowDoubleClick}
        />
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full  max-w-screen-md xs:h-[600px]">
            <DialogHeader>
              <DialogTitle>Details</DialogTitle>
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
                      {userData.Status === null
                        ? "Pending"
                        : userData.Status === "1"
                        ? "Approved"
                        : "Rejected"}
                    </p>
                    <p>Remark: {userData.Remark}</p>
                    <p>Requested Amount: {userData.Req_Amount}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <p>Approver 1: {userData.approver_1_name}</p>
                    <p>Approver 2: {userData.approver_2_name}</p>
                  </div>
                  {/* Adjusting input and button layouts for better alignment */}
                  <div className="col-span-12 mt-4 flex items-center">
                    <div className="w-1/2 pr-2 ml-4">
                      <Ainput
                        title="Remark"
                        name="Remark1"
                        value={userData.Remark1}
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

export default PettyCash;
