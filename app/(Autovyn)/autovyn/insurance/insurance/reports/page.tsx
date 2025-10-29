"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "./_ReportSection"; // Adjust the path according to your file structure
import { FaShieldAlt, FaUsers } from "react-icons/fa";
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
  const [PolicyRenType, setPolicyRenType] = useState("all");
  const [Status, setStatus] = useState("all");
  const [columns, setColumns] = useState([]);
  const [filter, setFilter] = useState([]);
  const [reports, setreports] = useState({
    branch: user?.branch,
    monthFrom: currentDate.getMonth() + 1,
    monthTo: currentDate.getMonth() + 2,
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

  const PolicyRenTypeoption = [
    {
      label: "Insurance Renewal -1st Year",
      value: "Insurance Renewal -1st Year",
    },
    {
      label: "Insurance Renewal -2nd Year",
      value: "Insurance Renewal -2nd Year",
    },
  ];

  const StatusOption = [
    {
      label: "Pending",
      value: "Pending",
    },
    {
      label: "Lost",
      value: "Lost",
    },
    {
      label: "Open",
      value: "Open",
    },
    {
      label: "Close",
      value: "Close",
    },
  ];

  const Reports = [
    { label: "Lead And Discount Register", value: 13 },
    { label: "Daily Expiry Report", value: 7 },
    // { label: "CRE wise report", value: 1 },
    // { label: "All Entries Status", value: 2 },
    { label: "Branch wise report", value: 3 },
    { label: "Model wise report", value: 4 },
    { label: "Year wise report", value: 5 },
    // { label: "Daily Expiry Report", value: 6 },
    { label: "CRE wise & Field Executive Wise Lead Allotment Report", value: 9 },
    { label: "Conveyance Payment Report", value: 11 },
    { label: "Policy delivery Report", value: 12 },
  ];

  const [FROMDATE, setCirrentdate] = useState(
    new Date(new Date().setMonth(new Date().getMonth() + 1))
      .toISOString()
      .substring(0, 10)
  );
  const [LeadDate, setLeadDate] = useState();

  const [TODATE, setOneMonthAgo] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1))
      .toISOString()
      .substring(0, 10)
  );

  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const handleLeaddate = (name: string, value: string) => {
    setLeadDate(value);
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
  
    for (let i = -1; i < 5; i++) {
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
    if (reports.Report_Type != 7) {
      setPolicyRenType(null);
    }
    setStatus(null);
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
          Policy_Ren_Type: PolicyRenType,
          LeadDate: LeadDate,
          branch: user?.branch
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
        setFilter(fetchedData);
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
    setLeadDate(null)
    setreports((prevData) => ({
      ...prevData,
      [name]: value,
      branch: user?.branch,
    }));
  };

  function filterData1(dataArray, Policy_Ren_Type) {
    if (Policy_Ren_Type === "Insurance Renewal -1st Year") {
      return dataArray.filter(
        (item) => item.Policy_Ren_Type === "Insurance Renewal -1st Year"
      );
    } else if (Policy_Ren_Type === "Insurance Renewal -2nd Year") {
      return dataArray.filter(
        (item) => item.Policy_Ren_Type !== "Insurance Renewal -1st Year"
      );
    } else {
      return dataArray; // If the value is neither 1st nor 2nd year, return all data
    }
  }

  function filterData2(dataArray, status) {
    return dataArray.filter(
      (item) => item.STATUS === status
    );
  }

  const handleselectchange1 = (name: string, value: number) => {
    setPolicyRenType(value);
    if (reports.Report_Type != 7) {
      setData(filterData1(filter, value));
    }
  };
  const handleselectchange2 = (name: string, value: number) => {
    setStatus(value);
    setData(filterData2(filter, value));
  };
  const Type14 = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL
      }/insurance/LeadAndDiscountRegisterReport?dateFrom=${TODATE}&dateto=${FROMDATE}&compcode=${user?.Comp_Code}&PolicyRenType=${PolicyRenType}&branch=${user?.branch}`;
  }
  const Type6 = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL
      }/insurance/DailyExpiryReport?dateFrom=${TODATE}&dateto=${FROMDATE}&compcode=${user?.Comp_Code}&PolicyRenType=${PolicyRenType}&LeadDate=${LeadDate}&branch=${user?.branch}`;
  }
  return (
    <div>
      <div className="rounded-t bg-white dark:bg-dark mb-0  py-1">
        <div className="flex items-center justify-between  px-2 md:col-span-3  ">
          <div className=" flex">
            <FaShieldAlt size={34} className="" title="Payroll" />
            <h1 className="px-6 font-bold text-pretty items-center sm:text-sm md:text-lg lg:text-xl">
              REPORTS SECTION
            </h1>
          </div>
          <Button variant={"print"} onClick={() => window.history.back()}>
            Back
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2  p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
        <div className="col-span-12 lg:col-span-1 md:col-span-3 sm:col-span-6 ">
          <SelectSearch
            selectedValue={reports.year?.toString()}
            options={yearoptions}
            title={"year"}
            name={"year"}
            handleInputChange={handleInputchange}
          />
        </div>
        <div className="col-span-12 lg:col-span-1 md:col-span-3 sm:col-span-6 ">
          <SelectSearch
            selectedValue={reports.monthFrom?.toString()}
            options={monthsArray}
            title={"Month"}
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
        {(reports.Report_Type === "1" ||
          reports.Report_Type === "6" ||
          reports.Report_Type === "9" ||
          reports.Report_Type === "7" ||
          reports.Report_Type === "13" ||
          reports.Report_Type === "14" ||
          reports.Report_Type === "10") && (
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
              <SelectSearch
                title={"Renewal Type"}
                options={PolicyRenTypeoption}
                name={"Policy_Ren_Type"}
                selectedValue={PolicyRenType}
                handleInputChange={handleselectchange1}
              />
            </div>
          )}
        {reports.Report_Type === "2" && (
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <SelectSearch
              title={"Status"}
              options={StatusOption}
              name={"status"}
              selectedValue={Status}
              handleInputChange={handleselectchange2}
            />
          </div>
        )}
        {reports.Report_Type === "7" && (
          <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
            <Ainput
              value={LeadDate}
              name="LeadDate"
              type={"date"}
              title={"Lead Date Up To"}
              handleInputChange={handleLeaddate}
            />
          </div>
        )}
        <div className="col-span-12 lg:col-span-1 md:col-span-3 sm:col-span-6">
          <Button variant={"update"} className="mt-6" onClick={fetchData}>
            show
          </Button>
        </div>
      </div>

      <div className="font-bold  text-sm ml-3">TOTAL LEADS: {data.length}</div>
      <DataTable
        type={reports.Report_Type}
        columns={columns}
        data={data}
        Type14={Type14}
        Type6={Type6}
      />
    </div>
  );
};

export default YourPageComponent;
