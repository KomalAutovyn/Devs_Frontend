"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ChartCard from "./chartdata";
import ChartCardBar from "./chartdatabar";
import axios from "axios";
import {
  LuTarget,
  LuUserPlus,
  LuFileText,
  LuCircleX,
  LuDollarSign,
  LuClipboardCheck,
  LuRefreshCcwDot,
  LuTrendingDown,
  LuTrendingUp,
  LuClock,
  LuClipboardX,
  LuFolderOpen,
  LuTvMinimal,
  LuFileCheck2,
  LuFileClock,
} from "react-icons/lu";
import { Button } from "@/components/ui/button";
import { IoIdCard } from "react-icons/io5";
import { FaTag } from "react-icons/fa";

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
interface DashboardData {
  TotalCases: number | null;
  YesCases: number | null;
  NoCases: number | null;
  ApprovedCases: number | null;
  RejectCases: number | null;
  FraudRateCases: number | null;
}
const initialDashboardData: DashboardData = {
  TotalCases: null,
  YesCases: null,
  NoCases: null,
  ApprovedCases: null,
  RejectCases: null,
  FraudRateCases: null,
};
const page = ({ monthFrom, year }) => {
  const [isClicked, setIsClicked] = useState(false);
  const [chartDataBar, setChartDataBar] = useState([]);
  const [ChartData, setChartData] = useState([]);
  const user = useCurrentUser();
  const currentDate = new Date();
  const [dashboardData, setDashboardData] = useState(initialDashboardData);
  const [dashboardDataPrev, setDashboardDataPrev] =
    useState(initialDashboardData);
  let {
    TotalCases,
    YesCases,
    NoCases,
    ApprovedCases,
    RejectCases,
    FraudRateCases,
  } = dashboardData;
  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
    monthFrom: currentDate.getMonth() + 1,
    monthTo: currentDate.getMonth() + 1,
    year: currentDate.getFullYear(),
  });
  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  const getCurrentFinancialYear = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const financialYearStartMonth = 3; // April (0-indexed)

    // Check if the current month is before April
    if (currentDate.getMonth() < financialYearStartMonth) {
      // If so, return the previous year as the start year of the financial year
      return currentYear - 1;
    }

    // Otherwise, return the current year as the start year of the financial year
    return currentYear;
  };

  // Function to generate the array of financial years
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
  const yearoptions = generateFinancialYearsArray();
  useEffect(() => {
    handleAssetIssueDashboard();
  }, []);

  const handleAssetIssueDashboard = async () => {
    setDashboardData(initialDashboardData);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/Dashboard`,
        {
          monthFrom: dashbord.monthFrom,
          monthTo: dashbord.monthTo,
          year: dashbord.year,
          Location: user?.branch,
          user_code: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "sksks");
      setDashboardData(response?.data?.current);
      setChartDataBar(response?.data?.EmployeeWise);
      setChartData(response?.data?.LocationWise);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
      console.log(err);
    }
  };

  const renderDataCard = (title, icon, currentValue, previousValue, color) => {
    return (
      <div className="col-span-12 lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-start items-center gap-4">
        <div className=" ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
            <p className={`text-2xl text-${color}`}>{currentValue}</p>
          </p>
          <p className="text-gray-600  font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>
        </div>
      </div>
    );
  };

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className="bg-blueGray-50 col-span-12">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty">
                <FaTag size={20} className="" title="MGA" />
                <span>MGA DASHBOARD</span>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-2">
        <SelectSearch
          selectedValue={dashbord.year?.toString()}
          options={yearoptions}
          title={"Financial Year"}
          name={"year"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-12 lg:col-span-2">
        <SelectSearch
          selectedValue={dashbord.monthFrom?.toString()}
          options={monthsArray}
          title={"Month"}
          name={"monthFrom"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div
        className="col-span-12 lg:col-span-2 md:col-span-6"
        onClick={handleAssetIssueDashboard}
      >
        <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-5 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-full mt-2 ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-6"></div>
      {renderDataCard(
        "TOTAL CASES",
        <LuFolderOpen className="text-primary" size={24} />,
        TotalCases,
        dashboardDataPrev?.TotalCases,
        "primary"
      )}
      {renderDataCard(
        "YES CASES",
        <LuTvMinimal className="text-save" size={24} />, // Assuming a clock or pending icon
        YesCases,
        dashboardDataPrev?.YesCases,
        "save"
      )}
      {renderDataCard(
        "NO CASES",
        <LuCircleX className="text-exit" size={24} />, // Assuming a clock or pending icon
        NoCases,
        dashboardDataPrev?.NoCases,
        "exit"
      )}
      {renderDataCard(
        "APPROVED CASES",
        <LuClipboardCheck className="text-save" size={24} />,
        ApprovedCases,
        dashboardDataPrev?.ApprovedCases,
        "save"
      )}
      {renderDataCard(
        "REJECTED CASES",
        <LuClipboardX className="text-exit" size={24} />,
        RejectCases,
        dashboardDataPrev?.RejectCases,
        "exit"
      )}
      {renderDataCard(
        "FRAUD RATE(%)",
        <LuFileClock className="text-yellow" size={24} />,
        FraudRateCases,
        dashboardDataPrev?.FraudRateCases,
        "yellow"
      )}

      <div className={`col-span-12 lg:col-span-12 md:col-span-12`}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={ChartData}
            title={"LOCATION WISE CASES"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-12 md:col-span-12`}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCardBar
            data={chartDataBar}
            title={"EMPLOYEE WISE CASES"}
            height={"h-80"}
          />
        </div>
      </div>
    </main>
  );
};

export default page;
