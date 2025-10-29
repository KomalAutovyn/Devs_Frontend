"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import SelectSearch from "@/components/atoms/Select";
import AinputDate from "@/components/atoms/dateInput";
import { MdDashboard } from "react-icons/md";

const MispunchApproverMobile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [Finance, setFinance] = useState([]);
  const [isClicked, setIsClicked] = useState(false);

  const user = useCurrentUser();

  function getCurrentMonthFirstDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = 1; // First day of the current month

    // Ensure two-digit formatting for month and day
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return `${year}-${month}-${day}`;
  }
  function getCurrentMonthLastDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // Current month (0-indexed)

    // Create a date object for the first day of the next month
    const firstDayOfNextMonth = new Date(year, month + 1, 1);

    // Subtract one day to get the last day of the current month
    const lastDate = new Date(firstDayOfNextMonth - 1);

    // Get the day, month, and year
    const lastDay = lastDate.getDate();
    const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
    const lastYear = lastDate.getFullYear();

    // Ensure two-digit formatting for month and day
    const formattedMonth = lastMonth < 10 ? "0" + lastMonth : lastMonth;
    const formattedDay = lastDay < 10 ? "0" + lastDay : lastDay;

    return `${lastYear}-${formattedMonth}-${formattedDay}`;
  }

  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const LastDayOfCurrentMonth = getCurrentMonthLastDate();

  const [formData, setFormData] = useState({
    Valid_From: firstDayOfCurrentMonth,
    Valid_Upto: LastDayOfCurrentMonth,
    selectedOption: user?.DB,
  });

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev, // Spread the previous state
      [name]: value, // Dynamically update the property
    }));
  };
  const onRowDoubleClick = (row) => {};
  useEffect(() => {
    handleshow();
  }, []);
  const handleshow = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/findDb`,
        {
          findDb: user?.DB.slice(0, 6),
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, "sssk");
      setFinance(response.data);
    } catch (error) {
      console.log("Response Data:", error.response.data);
    }
  };

  const handleButtonClick1 = async () => {
    try {
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/Payment_Details_Report`,
        {
          DateFrom: formData.Valid_From,
          DateUpto: formData.Valid_Upto,
          Year: formData.selectedOption,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status == 200) {
        const FileName = response.data.FileName;
        const File = response.data.File;
        const binaryData = atob(File); // Decode Base64
        const uint8Array = new Uint8Array(binaryData.length);
        for (let i = 0; i < binaryData.length; i++) {
          uint8Array[i] = binaryData.charCodeAt(i);
        }
        const blob = new Blob([uint8Array], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        // Trigger file download
        const link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = FileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setIsClicked(false);
      }
      console.log("File uploaded successfully:", response.data);
    } catch (error) {
      setIsClicked(false);
      console.error("Error uploading file:", error);
    }
  };
  return (
    <div className="w-full  ">
      <div className="grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 shadow rounded w-full">
        <div className="col-span-12 ">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-3 py-1">
            <div className="md:flex sm:flex items-center justify-between">
              {/* Left side with icon + title */}
              <div className="flex items-center space-x-2 md:text-xl sm:text-base font-bold uppercase">
                <MdDashboard size={24} className="dark:text-white" />
                <span>Payment Details Report</span>
              </div>

              {/* Right side with back button */}
              <Button
                size={"default"}
                variant={"print"}
                onClick={() => history.back()}
                className="mr-3"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="col-span-12">
          <div className="grid grid-cols-12 gap-x-4 pb-11">
            <div className="col-span-12 lg:col-span-3 ">
              <SelectSearch
                title="Financial Year"
                handleInputChange={handleSelectChange}
                name="selectedOption"
                options={Finance}
                selectedValue={formData.selectedOption}
                className={" border-green mx-2"}
              />
            </div>
            <div className="col-span-3 flex gap-x-2">
              <AinputDate
                title="From Date"
                type="date"
                name="Valid_From"
                value={formData.Valid_From}
                handleInputChange={handleSelectChange}
              />
              <AinputDate
                title="To Date"
                type="date"
                name="Valid_Upto"
                value={formData.Valid_Upto}
                handleInputChange={handleSelectChange}
              />
            </div>
            <div className="col-span-3 flex gap-x-2">
              <Button
                size={"default"}
                variant={"print"}
                onClick={handleButtonClick1}
                className="mt-6"
              >
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default MispunchApproverMobile;
