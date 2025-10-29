"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "./_reportsection";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import { AiOutlineAudit } from "react-icons/ai";

const columns1 = [
  {
    Header: "Request Id",
    accessor: "tran_id",
    width: 10,
  },
  {
    Header: "Request Date",
    accessor: "Req_Date",
    width: 10,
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
    Header: "Employee Name",
    accessor: "EmpName",
    width: 10,
  },
  {
    Header: "Designation",
    accessor: "Designation",
    width: 10,
  },
  {
    Header: "Department",
    accessor: "Department",
    width: 10,
  },
  {
    Header: "Category",
    accessor: "CategoryName",
    width: 10,
  },
  {
    Header: "Subcategory",
    accessor: "SubCategoryName",
    width: 10,
  },
  {
    Header: "Description",
    accessor: "Description",
    width: 10,
  },
  {
    Header: "Reason",
    accessor: "Reason",
    width: 10,
  },
  {
    Header: "Location",
    accessor: "Location",
    width: 10,
  },
  {
    Header: "Issued Asset",
    accessor: "Issued_Asset",
    width: 10,
  },
  {
    Header: "Issued Date",
    accessor: "Issued_DateFrom",
    width: 10,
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
    Header: "Revoke Reason",
    accessor: "Revoke_Reason",
    width: 10,
  },
  {
    Header: "Revoke Date",
    accessor: "Revoke_DateFrom",
    width: 10,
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
];

const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);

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
  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeWiseAssetIssue`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "dkdk");
      setTabledata(result.data.Result);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <AiOutlineAudit
                  size={22}
                  className="text-gray-700 dark:text-gray-300"
                />
                EMPLOYEE WISE ASSET ISSUE REPORT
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
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="md:col-span-3"></div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={() => {
                  console.log("okk");
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Discountreport;
