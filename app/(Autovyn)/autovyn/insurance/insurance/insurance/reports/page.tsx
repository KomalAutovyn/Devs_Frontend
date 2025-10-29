"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "./_ReportSection"; // Adjust the path according to your file structure
import { FaUsers } from "react-icons/fa";
import Ainput from "../../Input";
import { Button } from "@/components/ui/button";
import SelectSearch from "../../Select";
import Swal from "sweetalert2";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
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

const YourPageComponent = () => {
  const user = useCurrentUser();
  const [data, setData] = useState([]);
  const currentDate = new Date();
  const [columns, setColumns] = useState([]);
  const [reports, setreports] = useState({
    branch: user?.branch,
    monthFrom: currentDate.getMonth() + 1,
    monthTo: currentDate.getMonth() + 1,
    year: currentDate.getFullYear(),
    Report_Type: null,
  });

  function calculateDates(year, monthStart, monthEnd, month) {
    const parsedYear = parseInt(year, 10);
    const fiscalYearstart =
      parseInt(monthStart) >= 4 ? parsedYear : parsedYear + 1;
    const fiscalYearend = parseInt(monthEnd) >= 4 ? parsedYear : parsedYear + 1;
    const startDate = new Date(fiscalYearstart, parseInt(monthStart) - 1, 2);
    const yearStart = new Date(year, parseInt(month) - 1, 2);
    const endDate = new Date(fiscalYearend, parseInt(monthEnd), 1);
    return {
      start: startDate.toISOString().slice(0, 10),
      end: endDate.toISOString().slice(0, 10),
      yearStart: yearStart.toISOString().slice(0, 10),
    };
  }

  const monthsArray = [
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 },
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
  ];

  const Reports = [
    { label: "CRE wise report", value: 1 },
    { label: "All Entries Status", value: 2 },
    { label: "Branch wise report", value: 3 },
    { label: "Model wise report", value: 4 },
    { label: "Year wise report", value: 5 },
    { label: "Lead and Discount Report", value: 6 },
    { label: "Lead Summary Report", value: 7 },
    { label: "Month Wise Report", value: 8 },
    { label: "CRE wise Lead Allotment Report", value: 9 },
    { label: "Field Executive Wise Lead Allotment Report", value: 10 },
    { label: "Conveyance Payment Report", value: 11 },
    { label: "Policy delivery Report", value: 12 },
  ];

  const [FROMDATE, setCirrentdate] = useState(
    new Date().toISOString().substring(0, 10)
  );

  const [TODATE, setOneMonthAgo] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );

  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };
  useEffect(() => {
    const result = calculateDates(
      reports.year.toString(),
      reports.monthFrom.toString(),
      reports.monthFrom.toString(),
      4
    );
    console.log(result);
    setOneMonthAgo(result.start);
    setCirrentdate(result.end);
  }, [reports.year, reports.monthFrom]);

  const getCurrentFinancialYear = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const financialYearStartMonth = 3;
    if (currentDate.getMonth() < financialYearStartMonth) {
      return currentYear - 1;
    }
    return currentYear;
  };

  const generateFinancialYearsArray = () => {
    const currentYear = getCurrentFinancialYear();
    const financialYears = [];

    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear}`,
        label: `${startYear}-${endYear}`,
      });
    }
    return financialYears;
  };

  const fetchData = async () => {
    setColumns([]);
    setData([]);
    if (!reports.Report_Type) {
      showSideAlert("Please select report type", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/CreReport`,
        {
          dateFrom: TODATE,
          dateto: FROMDATE,
          reporttype: reports.Report_Type,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response.data, "response.data");
      const fetchedData = response.data;
      if (fetchedData && fetchedData.length > 0) {
        const dynamicColumns = Object.keys(fetchedData[0]).map((key) => ({
          Header: key.toUpperCase(),
          accessor: key,
        }));

        setColumns(dynamicColumns);
        setData(fetchedData);
      } else {
        console.warn("Fetched data is empty or undefined");
        setColumns([]);
        setData([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const yearoptions = generateFinancialYearsArray();
  const handleInputchange = (name, value) => {
    setreports((prevData) => ({
      ...prevData,
      [name]: value,
      branch: user?.branch,
    }));
  };
  return (
    <div>
      <div className="rounded-t bg-white dark:bg-dark mb-0  py-1">
        <div className="flex items-center justify-between  px-2 md:col-span-3  ">
          <div className=" flex">
            <FaUsers size={34} className="" title="Payroll" />
            <h1 className="px-6 font-bold text-pretty items-center sm:text-sm md:text-lg lg:text-xl">
              REPORTS SECTION
            </h1>
          </div>
          <Button variant={"print"} onClick={() => window.history.back()}>
            back
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2  p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 ">
          <SelectSearch
            selectedValue={reports.year?.toString()}
            options={yearoptions}
            title={"financial year"}
            name={"year"}
            handleInputChange={handleInputchange}
          />
        </div>
        <div className="col-span-12 lg:col-span-1 md:col-span-3 sm:col-span-6 ">
          <SelectSearch
            selectedValue={reports.monthFrom?.toString()}
            options={monthsArray}
            title={"Month From"}
            name={"monthFrom"}
            handleInputChange={handleInputchange}
          />
        </div>

        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={TODATE}
            name="TODATE"
            type={"date"}
            title={"date from"}
            handleInputChange={OneMonthagodate}
          />
        </div>
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Ainput
            value={FROMDATE}
            name="FROMDATE"
            type={"date"}
            title={"date to"}
            handleInputChange={handlecurrentdate}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-3 sm:col-span-6">
          <SelectSearch
            selectedValue={reports.Report_Type?.toString()}
            options={Reports}
            title={"Reports"}
            name={"Report_Type"}
            handleInputChange={handleInputchange}
          />
        </div>

        <div className="col-span-12 lg:col-span-1 md:col-span-3 sm:col-span-6">
          <Button variant={"update"} className="mt-5" onClick={fetchData}>
            show data
          </Button>
        </div>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default YourPageComponent;
