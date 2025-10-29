"use client";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import DataTable from "./approvertable";
import ATextArea from "@/components/textArea";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import FileViewer from "@/components/atoms/Fileviewer";
import { FaUsers } from "react-icons/fa";

const MispunchApproverMobile = () => {
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-{type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }
  const [isLoading, setIsLoading] = useState(false);
  const [branches, setBranches] = useState([]);
  const [rowData, setRowData] = useState({});
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const user = useCurrentUser();
  const [remark, setRemark] = useState(null);
  const [check, setCheck] = useState(true);
  const [formData, setFormData] = useState({
    Emp_Code: null,
    OfficeDate: null,
    OfficeMonth: null,
    EmpLoc: null,
    selectedOption: "1",
    In_Add: null,
    Out_Add: null,
    Mispunch_Out_Image: null,
    Mispunch_In_Image: null,
  });


  const formatDate = (dateString: any) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = date.toLocaleString("en-US", { month: "short" }); // 👉 Sep, Oct, etc.
    const year = date.getFullYear();

    return `${day} ${month} ${year}`;
  };


  const handleRemark = (name, value) => {
    setRemark(value);
  };
  const columns = [
    { Header: "Code", accessor: "Code_" },
    { Header: " EmpName", accessor: "EmpName", width: 400 },
    { Header: "Date", accessor: "Date_", Cell: ({ value }) => (value ? formatDate(value) : ""), },
    {
      Header: "StTime",
      accessor: "StTime",
      Cell: ({ value }) => {
        // Ensure the time is displayed with one decimal point if necessary
        const formattedTime = value ? value.toFixed(2) : "";
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "EndTime",
      accessor: "EndTime",
      Cell: ({ value }) => {
        // Ensure the time is displayed with one decimal point if necessary
        const formattedTime = value ? value.toFixed(2) : "";
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "in2",
      accessor: "In2",
      Cell: ({ value }) => {
        if (!value) return;
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "In1Mannual", accessor: "In1Mannual" },
    {
      Header: "out2",
      accessor: "Out2",
      Cell: ({ value }) => {
        if (!value) return;
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "Out1Mannual", accessor: "Out1Mannual" },
    { Header: "Status", accessor: "Status" },
    { Header: "MP Reason", accessor: "Mipunch_Reason1" },
    { Header: ".", accessor: "UTD", width: 1 },
  ];
  const columns1 = [
    { Header: "Code", accessor: "Code_" },
    { Header: "EmpName", accessor: "EmpName", width: 400 },
    { Header: "Date", accessor: "Date_", Cell: ({ value }) => (value ? formatDate(value) : ""), },
    {
      Header: "StTime",
      accessor: "StTime",
      Cell: ({ value }) => {
        // Ensure the time is displayed with one decimal point if necessary
        const formattedTime = value ? value.toFixed(2) : "";
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "EndTime",
      accessor: "EndTime",
      Cell: ({ value }) => {
        // Ensure the time is displayed with one decimal point if necessary
        const formattedTime = value ? value.toFixed(2) : "";
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "App In1 ",
      accessor: "App_In1",
      Cell: ({ value }) => {
        if (!value) return;
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "In Add", accessor: "In_Add", width: 300 },
    {
      Header: "App out1 ",
      accessor: "App_Out1",
      Cell: ({ value }) => {
        if (!value) return;
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    { Header: "Out Add", accessor: "Out_Add", width: 300 },
    { Header: "Status", accessor: "Status" },
    { Header: ".", accessor: "UTD", width: 1 },
    { Header: "Mispunch Reason", accessor: "mipunch_reason" },
    { Header: "In1", accessor: "in1" },
    { Header: "Out1", accessor: "out1" },
    { Header: "Region", accessor: "Region" },
    { Header: "Special Remark", accessor: "SPL_REMARK" },
    { Header: "Night Shift", accessor: "NightShift" },
    { Header: "App_in1", accessor: "App_in1" },
    { Header: "App_out1", accessor: "App_out1" },
    { Header: "InAdd", accessor: "In_Add" },
    { Header: "OutAdd", accessor: "Out_Add" },
  ];
  const options = [
    { value: "1", label: "ERP Mispunch Approver" },
    { value: "2", label: "Mobile Mispunch Approver" },
  ];
  const handlereject = async () => {
    if (selectedrowdata.length === 0) {
      showSideAlert("Please select an Entry to Reject.", "warning");
      return;
    }
    if (!remark) {
      showSideAlert("Please Enter Remark for Reject.", "warning");
      return;
    }
    setCheck(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/Attendance_Regularization_Reject`,
        {
          selectedrowdata: selectedrowdata,
          id: user?.id,
          status: formData.selectedOption,
          user: user?.name,
          EMPCODE: user?.EMPCODE,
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
        title: "Success",
        text: "Data Approved successfully.",
      });
      setsellectedrowdata([]);
      setCheck(false);
      await handleshow();
    } catch (error) {
      setCheck(false);
      setsellectedrowdata([]);
      console.log("Response Data:", error.response.data.Message);
      showSideAlert(error.response.data.Message, "warning");
    }
  };

  const handleapprove = async () => {
    if (selectedrowdata.length === 0) {
      showSideAlert("Please select an Entry to approve.", "warning");
      return;
    }
    console.log(selectedrowdata, "selectedrowdataddd")
    const id = selectedrowdata.map((item) => item.id);
    setCheck(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/Attendance_Regularization_Approve`,
        {
          selectedrowdata: id,
          id: user?.id,
          status: formData.selectedOption,
          Remark: remark,
          Appr_Code: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name
          },
        }
      );
      console.log(response.data, "response")
     

      // Use backend message and status
      Swal.fire({
        icon: response.data.Status == "true" ? "success" : "warning",
        title: response.data.Status == "true" ? "Success" : "Warning",
        text: response.data.Message || "No message from server",
      });
      setsellectedrowdata([]);
      setCheck(false);
      await handleshow();
    } catch (error) {
      setsellectedrowdata([]);
      console.log("Response Data:", error.response.data);
      setCheck(false);
    }
  };

  
  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev, // Spread the previous state
      [name]: value, // Dynamically update the property
    }));
  };
  const onRowDoubleClick = (row) => {
    setFormData((prev) => ({
      ...prev, // Spread the previous state
      In_Add: null, // Dynamically update the property
      Out_Add: null,
      Mispunch_Out_Image: null,
      Mispunch_In_Image: null,
      Mipunch_Reason1: null,
      MI_Remark1: null,
      SPL_REMARK: null,
      Out_Time: null,
      In_Time: null,
    }));
    const baseURL = "https://erp.autovyn.com/backend/fetch";
    const formatTime = (date) => {
      return date?.split("T")[1].substring(0, 5);
    };

    setFormData((prev) => ({
      ...prev, // Spread the previous state
      In_Add: row.In_Add, // Dynamically update the property
      Out_Add: row.Out_Add,
      Mispunch_Out_Image: row.Mispunch_Out_Image
        ? `${baseURL}?filePath=${row.Mispunch_Out_Image}`
        : null,
      Mispunch_In_Image: row.Mispunch_In_Image
        ? `${baseURL}?filePath=${row.Mispunch_In_Image}`
        : null,
      Mipunch_Reason1: row.Mipunch_Reason1,
      MI_Remark1: row.MI_Remark1,
      SPL_REMARK: row.SPL_REMARK,
      Out_Time:
        formData.selectedOption == 1
          ? formatTime(row.Out2)
          : formatTime(row.App_Out1),
      In_Time:
        formData.selectedOption == 1
          ? formatTime(row.In2)
          : formatTime(row.App_In1),
    }));
  };
  useEffect(() => {
    handleshow();
  }, []);
  const handleshow = async () => {
    setsellectedrowdata([]);
    setTabledata([]);
    setIsLoading(true);
    setCheck(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/Attendance_Regularization`,
        {
          status: formData.selectedOption,
          Year: user?.Year,
          EmpLoc: formData.EmpLoc,
          Emp_Code: formData.Emp_Code,
          OfficeDate: formData.OfficeDate,
          OfficeMonth: formData.OfficeMonth,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setCheck(false);
      setIsLoading(false);
      if (branches.length == 0) {
        setBranches(response.data.branches);
      }
      setTabledata(response.data.result);
    } catch (error) {
      setCheck(false);
      setIsLoading(false);
      console.log("Response Data:", error.response.data);
    }
  };
  const handleReset = async () => {
    setFormData((prev) => ({
      ...prev, // Spread the previous state
      Emp_Code: null,
      OfficeDate: null,
      OfficeMonth: null,
      EmpLoc: null, // Dynamically update the property
    }));
  };
  return (
    <div className="w-full  ">
      <div className="grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 shadow rounded w-full">
        <div className="col-span-12 ">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="md:flex sm:flex  items-center justify-between">
              <div className="md:text-xl sm:text-base md:flex text font-bold gap-2">
                <FaUsers size={34} title="Payroll" />
                Attendance Regularization
              </div>
              <Button
                size={"default"}
                variant={"print"}
                onClick={() => {
                  history.back();
                }}
                className="mr-3"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="col-span-12">
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-12 lg:col-span-4 ">
              <SelectSearch
                title=""
                handleInputChange={handleSelectChange}
                name="selectedOption"
                options={options}
                selectedValue={formData.selectedOption}
                className={" border-green mx-2"}
              />
            </div>
            <div className="col-span-12 lg:col-span-2">
              <Button
                size={"default"}
                variant={"outline"}
                onClick={handleshow}
                className="mt-2"
              >
                Show Data
              </Button>
            </div>
          </div>
        </div>

        <div className="col-span-12">
          <div className="p-1 overflow-x-auto w-full">
            <DataTable
              selectValue="UTD"
              onRowDoubleClick={onRowDoubleClick}
              setsellectedrowdata={setsellectedrowdata}
              selectedRows={selectedrowdata}
              columns={formData.selectedOption === "1" ? columns : columns1}
              data={tabledata || []}
              handleapprove={handleapprove}
              handlereject={handlereject}
              check={check}
              onlyOnecheck={true}
              height={"470px"}
              ischeckbox={true}
              texta="Approve Selected Rows"
              textr="Reject Selected Rows"
              showRejectButton={true}
              remark={remark}
              handleRemark={handleRemark}
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4  mt-2">
        <div className="col-span-12 w-full dark:bg-primary dark:bg-opacity-10 shadow rounded flex whitespace-nowrap text-ellipsis gap-x-6 font-semibold text-lg">
          {formData.Mipunch_Reason1 && (
            <span>Mispunch Reason : {formData.Mipunch_Reason1}</span>
          )}
          {formData.MI_Remark1 && (
            <span>/ Mispunch Remark: {formData.MI_Remark1}</span>
          )}
          {formData.SPL_REMARK && (
            <span>/ Special Remark: {formData.SPL_REMARK}</span>
          )}
        </div>
        <div className="col-span-4 dark:bg-primary dark:bg-opacity-10 shadow rounded">
          <div className="grid grid-cols-12 p-1">
            <div className="col-span-12 ">
              <div className="rounded-t bg-white dark:bg-dark mb-0 px-5  py-1">
                <div className="md:flex sm:flex  items-center justify-between">
                  <div className="md:text-base sm:text-base md:flex text bg-yellow rounded-md px-1 p-1 ">
                    Mobile App In Location
                  </div>
                  <div>
                    <p> Row Count: {selectedrowdata.length}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12">
              <ATextArea
                disabled
                rows={1}
                name="In_Add"
                value={formData.In_Add}
                className="w-full bg-white dark:bg-primary dark:bg-opacity-10"
                handleInputChange={handleSelectChange}
              />
            </div>
            <div className="col-span-12 ">
              <div className="rounded-t bg-white dark:bg-dark mb-0 px-5 py-1 ">
                <div className="md:flex sm:flex  items-center justify-between">
                  <div className="md:text-base sm:text-base md:flex text text bg-yellow rounded-md px-1 p-1 ">
                    Mobile App Out Location
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12">
              <ATextArea
                disabled
                rows={1}
                name="Out_Add"
                value={formData.Out_Add}
                className="w-full bg-white dark:bg-primary dark:bg-opacity-10"
                handleInputChange={handleSelectChange}
              />
            </div>
          </div>
        </div>
        <div className="col-span-4 dark:bg-primary dark:bg-opacity-10 shadow rounded">
          <div className="grid grid-cols-12 p-1">
            <div className="col-span-12 ">
              <div className="rounded-t bg-white dark:bg-dark mb-0 px-5  py-1">
                <div className="md:flex sm:flex  items-center justify-between">
                  <div className="md:text-base sm:text-base md:flex text  rounded-md px-1 p-1 ">
                    Mispunch In Image
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 ">
              {formData.Mispunch_In_Image && (
                <FileViewer fileLink={formData.Mispunch_In_Image} />
              )}
            </div>
            <div className="col-span-12 ">
              <div className="rounded-t bg-white dark:bg-dark mb-0 px-5  py-1">
                <div className="md:flex sm:flex  items-center justify-between">
                  <div className="md:text-base sm:text-base md:flex text  rounded-md px-1 p-1 ">
                    Mispunch Out Image
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-12 ">
              {formData.Mispunch_Out_Image && (
                <FileViewer fileLink={formData.Mispunch_Out_Image} />
              )}
            </div>
          </div>
        </div>
        <div className="col-span-4 dark:bg-primary dark:bg-opacity-10 shadow rounded">
          <div className="grid grid-cols-12 gap-x-1 ml-2">
            <div className="col-span-4">
              <SelectSearch
                title={"Location"}
                handleInputChange={handleSelectChange}
                name={"EmpLoc"}
                options={branches}
                selectedValue={formData.EmpLoc}
              />
            </div>

            <div className="col-span-4">
              <Ainput
                title={"Employee Code"}
                type={"text"}
                handleInputChange={handleSelectChange}
                name={"Emp_Code"}
                value={formData.Emp_Code}
              />
            </div>
            <div className="col-span-4">
              <Ainput
                title={"Office Date"}
                type={"date"}
                handleInputChange={handleSelectChange}
                name={"OfficeDate"}
                value={formData.OfficeDate}
              />
            </div>
            <div className="col-span-4 flex gap-x-1">
              <Ainput
                title={"Office in-Time"}
                type={"time"}
                handleInputChange={handleSelectChange}
                name={"In_Time"}
                value={formData.In_Time}
              />
              <Ainput
                title={"Office Out-Time"}
                type={"time"}
                handleInputChange={handleSelectChange}
                name={"Out_Time"}
                value={formData.Out_Time}
              />
            </div>
            <div className="col-span-4">
              <Button
                size={"default"}
                variant={"print"}
                onClick={handleReset}
                className="mt-6 w-full"
              >
                Reset Filters
              </Button>
            </div>
            <div className="col-span-4">
              <Button
                size={"default"}
                variant={"outline"}
                onClick={handleshow}
                className="mt-6 w-full"
              >
                Show Data
              </Button>
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default MispunchApproverMobile;
