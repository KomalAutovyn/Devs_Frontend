// import React from 'react'

// const Attendance_Calculation_1 = () => {
//   return (

//   )
// }

// export default Attendance_Calculation_1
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



function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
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

const Approver2 = () => {
  const user = useCurrentUser();
  const [excelfile, setFile] = useState<File | null>(null);
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [warning, setWarning] = useState("");
  const [lockLocations, setLocksLocations] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [showLockLocations, setShowLockLocations] = useState(false);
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
      console.log("frontend start..");
      console.log("usersss", user);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/ars/Sample_Emp_Atnrun_by_ExelData?compcode=${user?.Comp_Code}`,
        {
          responseType: "blob", // Make sure to set responseType to 'blob' for file downloads
        }
      );

      if (response.status !== 200) {
        throw new Error("Failed to download the file.");
      }

      // Create a Blob from the response
      const blob = response.data;

      // Create an object URL for the blob
      const url = window.URL.createObjectURL(blob);

      // Create a link element to trigger the download
      const a = document.createElement("a");
      a.href = url;
      a.download = "Sample_Emp_Atnrun_by_ExelData.xlsx"; // Specify the filename for the download
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url); // Revoke the URL after the download
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const handleButtonClick = async () => {
    setWarning("");
    setLocksLocations([]);
    
    // Check if the branch is a string (i.e., multi-location not allowed)
    // if (typeof user?.branch === "string") {
    //   showSideAlert("Cannot Import Data in MultiLocation", "info");
    //   return;
    // }

    // Check if an Excel file is selected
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
      formData.append("excel", excelfile, excelfile.name); // Excel file
      formData.append("created_by", user?.name); // User name
      formData.append("USR_CODE", user?.id); // User code
      formData.append("Loc_Code", user?.branch); // Location code
      formData.append("IMPORT_DATE", formData1.IMPORT_DATE); // Import date
      formData.append("MONTH", selectedMonth);
      formData.append("value", 1);
 // Selected month

      // Make API call to upload data
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/Emp_Atnrun_by_ExelData`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("API Response:", response);
      if (response.data.warning || response.data.lockedLocations) {
        const lockedLocation = response.data.lockedLocations || [];
        setLocksLocations(lockedLocation);
        console.log("lockedlocations", lockedLocation);
        const warningMessage = `${response.data.warning || ""}`;
        setWarning(warningMessage);
      }

      // Display success alert with the number of employees inserted
      if (response.data.success) {
        showSideAlert(`${response.data.message}`, "success");
        // setTimeout(() => {
        //   window.location.reload();
        // }, 4000);
        setSelectedMonth("");

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        setFile(null); // <<< important
        
      } else {
        showSideAlert("Data Import failed", "error");
      }

      setisLoadingonpage(false);
    } catch (error) {
      // Handle error appropriately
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
  
  
  
  useEffect(() => {
    if (warning) {
      const timer = setTimeout(() => {
        setShowWarning(true);
      }, 1500); // Delay for warning
      return () => clearTimeout(timer);
    }
  }, [warning]);
  
  useEffect(() => {
    if (lockLocations.length > 0) {
      const timer = setTimeout(() => {
        setShowLockLocations(true);
      }, 2000); // Delay for locked locations after warning
      return () => clearTimeout(timer);
    }
  }, [lockLocations]);
  
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {" "}
            <div className="flex">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Attendance Calculation With CompOff" />
            </div>
            <div className="flex gap-2">
              <Button size={"default"} variant={"print"} onClick={handleBack}>
                back
              </Button>
            </div>
          </div>
        </div>
        <div className="p-4 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl h-[500px]">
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
          
{showWarning && warning && (
  <motion.div
    initial={{ x: -100, opacity: 0 }}    // LEFT se aane wala
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
    className="backdrop-blur-md border-4 border-yellow rounded-xl p-6 shadow-2xl mb-6 mt-5"
  >
    <motion.p
      animate={{ opacity: [1, 0, 1] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      }}
      className="text-yellow text-2xl font-bold font-sans flex items-center gap-2"
    >
      ⚠️ Warning
    </motion.p>

    <p className="mt-2 text-black text-lg font-medium font-sans">
      {warning}
    </p>
  </motion.div>
)}

{/* Locked Locations Section */}
{showLockLocations && lockLocations.length > 0 && (
  <motion.div
    initial={{ x: -100, opacity: 0 }}    // LEFT se aane wala
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
    className="backdrop-blur-md border-4 border-exit rounded-xl p-6 shadow-2xl mt-4"
  >
    <motion.h2
      animate={{ opacity: [1, 0.5, 1] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut",
      }}
      className="text-exit text-2xl font-bold font-sans flex items-center gap-2"
    >
      🔒Already Updated Attendance Branch
    </motion.h2>

    <ul className="mt-2 list-disc pl-6 text-black text-lg font-medium font-sans">
      {lockLocations.map((loc, index) => (
        <motion.li
          key={index}
          className="transition-all duration-300"
        >
          {loc.label}
        </motion.li>
      ))}
    </ul>
  </motion.div>
)}



        </div>
      </div>

      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
