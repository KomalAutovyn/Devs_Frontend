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

import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { useRouter } from "next/navigation";
import MediumTitle from "@/components/atoms/MediumTitle";

const Approver2 = () => {
  const [isClicked, setIsClicked] = useState(false)
  const user = useCurrentUser();
  const router = useRouter()
  const [tabledata, setTabledata] = useState([]);

  const columns1 = [
    { Header: "Sr No.", accessor: "tran_id" },
    {
      Header: "Request Date",
      accessor: "Req_Date",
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
    { Header: "Customer Name", accessor: "Customer_Name" },
    { Header: "Mobile No", accessor: "Mobile_No" },
    { Header: "Email", accessor: "Email" },
    { Header: "Model", accessor: "Model_Name" },
    { Header: "Variant", accessor: "Variant_Name" },
    { Header: "Color", accessor: "Color" },
    { Header: "vehicle type", accessor: "vehicle_type" },
  ];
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
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  const [dateRange, setDateRange] = useDateRange()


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
    const formattedMonth = lastMonth < 10 ? '0' + lastMonth : lastMonth;
    const formattedDay = lastDay < 10 ? '0' + lastDay : lastDay;

    return `${lastYear}-${formattedMonth}-${formattedDay}`;
  }
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const LastDayOfCurrentMonth = getCurrentMonthLastDate();

  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || firstDayOfCurrentMonth,
    DATE_TO: dateRange.to || LastDayOfCurrentMonth,
    branch: user?.branch,
    status: 2,
  });
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const doubleclicked = (row) => {
    router.push(`/autovyn/preSales/Deal_Sheet?tran_id=${row.tran_id}`)
  };
  useEffect(() => {
    showdata()
  }, []);

  const showdata = async () => {
    setTabledata([]);
    setIsClicked(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/mydealsheetView`,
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
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      setTabledata(result.data.branch);
      setIsClicked(false)
    } catch (err) {
      console.log(err);
      setIsClicked(false)
    }
  };
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-0.5 col-span-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-x-2">
                <FaClipboardCheck size={30} className="mt-2" title="Presale" />
                <MediumTitle text="My Deal sheets" />
              </div>
              <div className="flex justify-between gap-x-2">
                <Button
                  variant={"print"}
                  onClick={() => window.history.back()}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="lg:col-span-3 md:col-span-6 col-span-12 flex gap-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="col-span-12 ">
            <DataTable
              columns={columns1}
              data={tabledata}
              height="300px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
            />
          </div>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div >
  );
};

export default Approver2;
