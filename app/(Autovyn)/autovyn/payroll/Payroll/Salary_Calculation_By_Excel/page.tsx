"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import { motion } from "framer-motion";
import DataTable from "@/components/Templates/reactTable";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 10000,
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

const Approver2 = () => {
  const user = useCurrentUser();
  const [excelfile, setFile] = useState<File | null>(null);
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [warning, setWarning] = useState("");
  const [lockLocations, setLocksLocations] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [showLockLocations, setShowLockLocations] = useState(false);

  const [tabledata, setTabledata] = useState([]);
  const [erroredData, setErroredData] = useState([]);
  const [correctData, setCorrectData] = useState([]);
  
  // Define columns for the data table
const columns1 = [
    // { Header: 'Status', 
    //   accessor: 'status',
    //   Cell: ({ value }) => {
    //     return (
    //       <span className={value === 'Success' ? 'text-save' : 'text-exit'}>
    //         {value}
    //       </span>
    //     );
    //   }
    // },
    { Header: 'Location', accessor: 'Location' },
    { Header: 'EmpCode', accessor: 'EmpCode' },
    { Header: 'Reason', 
      accessor: 'Reason',
      Cell: ({ value }) => {
        return value ? <span className="text-exit">{value}</span> : null;
      },
    },
  ];

  const formatDate = (dateString: string) => {
    if (!dateString) {
      return null;
    }
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return null;
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  
  const [formData1, setFormData1] = useState({
    IMPORT_DATE: formatDate(new Date()),
  });
  
  let fileInputRef = useRef(null);

  const handleDownload = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/ars/Sample_Emp_Atnrun_by_ExelData?compcode=${user?.Comp_Code}`,
        {
          responseType: "blob",
        }
      );

      if (response.status !== 200) {
        throw new Error("Failed to download the file.");
      }

      const blob = response.data;
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Sample_Emp_Atnrun_by_ExelData.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const handleButtonClick = async () => {
    setWarning("");
    setLocksLocations([]);
    setTabledata([]);
    setErroredData([]);
    setCorrectData([]);

    if (!excelfile) {
      showSideAlert("Please select an Excel File", "warning");
      return;
    }
    if (!selectedMonth) {
      showSideAlert("Please select a Month", "warning");
      return;
    }

    try {
      setisLoadingonpage(true);

      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("created_by", user?.name);
      formData.append("USR_CODE", user?.id);
      formData.append("Loc_Code", user?.branch);
      formData.append("IMPORT_DATE", formData1.IMPORT_DATE);
      formData.append("MONTH", selectedMonth);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/SalaryLock/Emp_Slryrun_by_ExelData`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("API Responsekkkkkkk:", response);
      
      if (response.data.warning || response.data.lockedLocations) {
        const lockedLocation = response.data.lockedLocations || [];
        setLocksLocations(lockedLocation);
        const warningMessage = `${response.data.warning || ""}`;
        setWarning(warningMessage);
      }

      // Set the data for the table
      if (response.data.ErroredData) {
        setErroredData(response.data.ErroredData);
        setTabledata(response.data.ErroredData); // Show errored data by default
      }
      if (response.data.CorrectData) {
        setCorrectData(response.data.CorrectData);
      }

      if (response.data.success) {
        showSideAlert(`${response.data.message}`, "success");
        setSelectedMonth("");
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        setFile(null);
      } else {
        showSideAlert("Data Import failed", "error");
      }

      setisLoadingonpage(false);
    } catch (error) {
      showSideAlert(
        error?.response?.data?.message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);
      console.error("Error uploading file:", error);
    }
  };

  const handleChange = (event) => {
    setWarning("")
    setLocksLocations([])
    const file = event.target.files[0];
    if (file) {
      const extension = file.name.split(".").pop().toLowerCase();
      if (extension === "xlsx" || extension === "xls") {
        setFile(file);
      } else {
        setFile(null);
        fileInputRef.current.value = "";
        alert("Please select a valid Excel file.");
      }
    }
  };

  const handleBack = () => {
    history.back();
  };

  const [selectedMonth, setSelectedMonth] = useState("");

  const handleMonthChange = (e) => {
    setWarning("")
    setLocksLocations([])
    setSelectedMonth(e.target.value);
  };

  // Button handlers for showing different data
  const handleErrorDataClick = () => {
    setTabledata(erroredData);
  };

  const handleCorrectDataClick = () => {
    setTabledata(correctData);
  };

  useEffect(() => {
    if (warning) {
      const timer = setTimeout(() => {
        setShowWarning(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [warning]);

  useEffect(() => {
    if (lockLocations.length > 0) {
      const timer = setTimeout(() => {
        setShowLockLocations(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [lockLocations]);

  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Salary Calculation From Excel" />
            </div>
            <div className="flex gap-2">
              <Button size={"default"} variant={"print"} onClick={handleBack}>
                back
              </Button>
            </div>
          </div>
        </div>
        <div className="p-4 dark:bg-primary dark:bg-opacity-10 ">
          <div className="col-span-12 md:col-span-12 lg:col-span-4 mt-5">
            <div className="flex flex-wrap items-center gap-4 mt-1">
              <input
                type="file"
                className="h-9 w-full md:w-auto flex-1 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus:ring-indigo-400"
                accept=".xlsx, .xls"
                onChange={handleChange}
                ref={fileInputRef}
              />
              <select
                className="h-9 w-full md:w-auto flex-1 rounded-md bg-white dark:bg-input px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
                value={selectedMonth}
                onChange={handleMonthChange}
              >
                <option value="">Select Month</option>
                {[...Array(12)].map((_, i) => {
                  const month = i + 1;
                  return (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  );
                })}
              </select>
              <Button
                variant={"save"}
                onClick={handleButtonClick}
                className="w-full md:w-auto"
              >
                Import
              </Button>
              <Button
                variant={"print"}
                onClick={handleDownload}
                className="w-full md:w-auto"
              >
                Download Sample File
              </Button>
            </div>
          </div>

          {/* Display counts and buttons for toggling data */}
          <div className="col-span-12 px-4 py-2">
            <div className="flex flex-wrap items-center gap-4 font-bold">
              <div className="text-save">
                Imported Rows: {correctData?.length}
              </div>
              <div className="text-exit">
                Non-Imported Rows: {erroredData?.length}
              </div>

              <Button
                variant="outline"
                className="ml-4"
                onClick={handleCorrectDataClick}
              >
                Imported Data
              </Button>
              <Button
                variant="outline"
                onClick={handleErrorDataClick}
              >
                Non-Imported Data
              </Button>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="col-span-12 -mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
          <DataTable
            columns={columns1}
            selectValue="UTD"
            data={tabledata}
            height="350px"
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>

      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
