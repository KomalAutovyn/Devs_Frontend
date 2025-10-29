"use client";
import React, { useEffect, useState } from "react";
import DataTable from "./reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaTag, FaTags } from "react-icons/fa";
import Ainput from "@/components/atoms/Input";

const columns1 = [
  { Header: "Branch Name", accessor: "branch_name", align: "center" },
  { Header: "RETAIL", accessor: "RETAIL", align: "center" },
  { Header: "CASH", accessor: "CASH", align: "center" },
  // { Header: "Co-Dealer + Bank EMPL + DSA - C", accessor: "Co-Dealer + Bank EMPL + DSA - C" },
  { Header: "FIN POTENTIAL", accessor: "FIN_POTENTIAL", align: "center" },
  { Header: "IN HOUSE", accessor: "total_inhouse", align: "center" },
  { Header: "SELF", accessor: "self_loan", align: "center" },
  {
    Header: "NEW %",
    accessor: "New_Format",
    align: "center",
    Cell: ({ value }) => <span>{value?.toFixed(2)}</span>, // Fixing to 2 decimal places
  },
  {
    Header: " OLD %",
    accessor: "Old_Format",
    align: "center",
    Cell: ({ value }) => <span>{value?.toFixed(2)}</span>, // Fixing to 2 decimal places
  },
];
const options = [
  { label: "All", value: "All" },
  { label: "Arena", value: "Arena" },
  { label: "Nexa", value: "Nexa" },
  { label: "Commercial", value: "Commercial" },
];
const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [status, setStatus] = useState("All");
  const [filter, setFilter] = useState([]);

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

  function getFinancialYearStartDate() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = month >= 4 ? today.getFullYear() : today.getFullYear() - 1;
    return `${year}-04-01`;
  }

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getFinancialYearStartDate(),
    DATE_TO: currentDate,
  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  function filterData(dataArray, status) {
    // Always exclude TOTAL from calculations
    const actualData = dataArray.filter(
      (item) => item.branch_name.toLowerCase() !== "total"
    );

    let filtered = [];
    if (status === "Arena") {
      filtered = actualData.filter((item) =>
        item.branch_name.toLowerCase().includes("arena")
      );
    } else if (status === "Nexa") {
      filtered = actualData.filter((item) =>
        item.branch_name.toLowerCase().includes("nexa")
      );
    } else if (status === "Commercial") {
      filtered = actualData.filter((item) =>
        item.branch_name.toLowerCase().includes("commercial")
      );
    } else {
      filtered = [...actualData];
    }

    // Compute totals safely
    const totalCASH = filtered.reduce(
      (acc, cur) => acc + (parseFloat(cur.CASH) || 0),
      0
    );
    const totalInhouse = filtered.reduce(
      (acc, cur) => acc + (parseFloat(cur.total_inhouse) || 0),
      0
    );
    const totalSelfLoan = filtered.reduce(
      (acc, cur) => acc + (parseFloat(cur.self_loan) || 0),
      0
    );
    const totalRetail = filtered.reduce(
      (acc, cur) => acc + (parseFloat(cur.RETAIL) || 0),
      0
    );
    const totalFinPotential = filtered.reduce(
      (acc, cur) => acc + (parseFloat(cur.FIN_POTENTIAL) || 0),
      0
    );

    // ✅ Apply your SQL logic for New_Format & Old_Format
    const totalRow = {
      branch_name: "TOTAL",
      RETAIL: totalRetail,
      CASH: totalCASH,
      FIN_POTENTIAL: totalFinPotential,
      total_inhouse: totalInhouse,
      self_loan: totalSelfLoan,

      // SQL logic equivalent
      New_Format:
        (totalInhouse / (totalCASH + totalInhouse + totalSelfLoan)) * 100,
      Old_Format: (totalInhouse / (totalInhouse + totalSelfLoan || 1)) * 100, // change formula if needed
    };

    // ✅ For "All", append API's TOTAL row directly instead of recalculating
    if (status === "All") {
      const apiTotalRow = dataArray.find(
        (item) => item.branch_name.toLowerCase() === "total"
      );
      return [...actualData, apiTotalRow]; // Use backend total directly
    }

    // ✅ For other filters, append computed total
    return [...filtered, totalRow];
  }

  const handleselectchange = (name: string, value: string) => {
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };
  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutfinancereport`,
        {
          multi_loc: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          FINANCE_DATE: user?.FINANCE_DATE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setTabledata(result?.data);
      console.log(result?.data, "slsl");
      setFilter(filterData(result?.data, status));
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
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaTag size={20} className="" />
                <span>FINANCE REPORT</span>
              </div>
              <Button
                size={"default"}
                variant={"print"}
                onClick={() => {
                  history.back();
                }}
                className="mr-3"
              >
                back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3 flex gap-x-2">
            {/* DATE FROM */}
            <div className="w-1/2">
              <Ainput
                title="Date From"
                type="date"
                name="DATE_FROM"
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="w-1/2">
              <Ainput
                title="Date To"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
          </div>
          <div className="col-span-12 md:col-span-3 sm:col-span-6">
            <SelectSearch
              title={"Outlet Type"}
              options={options}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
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
                data={filter}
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
