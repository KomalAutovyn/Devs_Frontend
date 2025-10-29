"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ChartCard from "./chartcard";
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
  LuFolderOpen,
  LuTvMinimal,
  LuFileCheck2,
  LuFileClock,
} from "react-icons/lu";
import { FaClipboardCheck, FaLockOpen } from "react-icons/fa";

import { LuLayers } from "react-icons/lu";
import { LuSearchSlash } from "react-icons/lu";
import { LuCalendarCheck2 } from "react-icons/lu";
import { FiMinus } from "react-icons/fi";
import { LuUserCheck } from "react-icons/lu";
import { LuX } from "react-icons/lu";

import ChartCardBar3 from "./chartcardbar3";
import ChartCardBar4 from "./chartcardbar4";
import LineChart from "./LineChart";
import ComparisonChart from "./ComparisonChart";
import ComparisonChart1 from "./ComparisonChart1";
import { Button } from "@/components/ui/button";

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
  totalEnquiry: number | null;
  openEnquiry: number | null;
  bookedEnquiry: number | null;
  allotedEnquiry: number | null;
  deliveredEnquiry: number | null;
  lostEnquiry: number | null;
  cancelledEnquiry: number | null;
  invoicedEnquiry: number | null;
}

const initialDashboardData: DashboardData = {
  totalEnquiry: null,
  openEnquiry: null,
  bookedEnquiry: null,
  allotedEnquiry: null,
  deliveredEnquiry: null,
  lostEnquiry: null,
  cancelledEnquiry: null,
  invoicedEnquiry: null,
};

const page = ({ monthFrom, year }) => {
  const [isClicked, setIsClicked] = useState(false);
  const [chartDataBar, setChartDataBar] = useState([]);
  const [ChartData, setChartData] = useState([]);
  const [LineChartBar, setLineChartBar] = useState([]);
  const [DepartWiseData, setDepartWiseData] = useState([]);
  const user = useCurrentUser();
  const currentDate = new Date();
  const [dashboardData, setDashboardData] = useState(initialDashboardData);
  const [dashboardDataPrev, setDashboardDataPrev] =
    useState(initialDashboardData);
  const [chartDataBarDSE, setChartDataBarDSE] = useState([]);
  const [ChartDataModelWise, setChartDataModelWise] = useState([]);

  let {
    totalEnquiry,
    openEnquiry,
    bookedEnquiry,
    allotedEnquiry,
    deliveredEnquiry,
    lostEnquiry,
    cancelledEnquiry,
    invoicedEnquiry,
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

  const yearoptions = generateFinancialYearsArray();

  const handleAssetIssueDashboard = async () => {
    setDashboardData(initialDashboardData);
    setIsClicked(true);
    setChartDataBarDSE([]);
    setLineChartBar([]);
    setChartData([]);
    setChartDataModelWise([]);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/EnquiryDashboard`,
        {
          monthFrom: dashbord.monthFrom,
          year: dashbord.year,
          branch: dashbord.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response?.data?.StatusCounts, "enquiry only total");

      const rawData = response?.data?.StatusCounts || [];

      const mappedData: DashboardData = {
        totalEnquiry:
          rawData.find((item) => item.description === "Total Enquiry")
            ?.total_enquiry || 0,
        openEnquiry:
          rawData.find((item) => item.description === "Open Enquiry")
            ?.total_enquiry || 0,
        bookedEnquiry:
          rawData.find((item) => item.description === "Booked Enquiry")
            ?.total_enquiry || 0,
        allotedEnquiry:
          rawData.find((item) => item.description === "Alloted Enquiry")
            ?.total_enquiry || 0,
        deliveredEnquiry:
          rawData.find((item) => item.description === "Delivered Enquiry")
            ?.total_enquiry || 0,
        lostEnquiry:
          rawData.find((item) => item.description === "Lost Enquiry")
            ?.total_enquiry || 0,
        cancelledEnquiry:
          rawData.find((item) => item.description === "Cancelled Enquiry")
            ?.total_enquiry || 0,
        invoicedEnquiry:
          rawData.find((item) => item.description === "Invoiced Enquiry")
            ?.total_enquiry || 0,
      };

      setDashboardData(mappedData);
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    } finally {
      setIsClicked(false);
    }
  };

  const handleCardClick = async (enquiryType: string) => {
    setChartDataBarDSE([]);
    setLineChartBar([]);
    setChartData([]);
    setChartDataModelWise([]);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/GraphDataByType`,
        {
          monthFrom: dashbord.monthFrom,
          year: dashbord.year,
          enquiryType,
          branch: dashbord.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const DSEWiseData = response?.data?.DSEWiseData || [];
      const BranchWiseData = response?.data?.BranchWiseData || [];
      const ModelWiseData = response?.data?.ModelWiseData || [];
      const FinancierWiseData = response?.data?.FinancierWiseData || [];

      const transformedDSEData = DSEWiseData.map((item) => ({
        name: item.DSE_Name,
        value: item.Count,
      }));

      const transformedBranchData = BranchWiseData.map((item) => ({
        Category: item.label,
        Available: item.value,
      }));

      const transformedModelWiseData = ModelWiseData.map((item) => ({
        Category: item.label,
        Available: item.value,
      }));

      const transformedFinancierWiseData = FinancierWiseData.map((item) => ({
        Category: item.label,
        Available: item.value,
      }));

      setChartDataBarDSE(transformedDSEData);
      setLineChartBar(transformedBranchData);
      setChartDataModelWise(transformedModelWiseData);
      setChartData(transformedFinancierWiseData);
    } catch (err) {
      console.error("Error loading charts for", enquiryType, err);
    }
  };

  useEffect(() => {
    handleAssetIssueDashboard();
  }, []);

  const renderDataCard = (title, icon, currentValue, previousValue, color) => {
    return (
      <div
        className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-start items-center 
      gap-4 transition-transform transform hover:-translate-y-1 hover:-translate-x-1 hover:shadow-lg duration-300"
      >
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
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaClipboardCheck size={30} className="" title="Presale" />
                LEAD MANAGEMENT DASHBOARD
              </div>
              <div className="flex gap-x-5 ">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  BACK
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
        <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-full mt-2 ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-6"></div>

      {/* Row 1: 4 Cards */}
      <div
        onClick={() => handleCardClick("total")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "TOTAL ENQUIRY",
          <LuLayers className="text-primary" size={24} />,
          totalEnquiry,
          dashboardDataPrev?.totalEnquiry,
          "primary"
        )}
      </div>
      <div
        onClick={() => handleCardClick("open")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "OPEN ENQUIRY",
          <FaLockOpen className="text-save" size={24} />,
          openEnquiry,
          dashboardDataPrev?.openEnquiry,
          "save"
        )}
      </div>
      <div
        onClick={() => handleCardClick("booked")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "BOOKED ENQUIRY",
          <LuCalendarCheck2 className="text-save" size={24} />,
          bookedEnquiry,
          dashboardDataPrev?.bookedEnquiry,
          "save"
        )}
      </div>
      <div
        onClick={() => handleCardClick("alloted")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "ALLOTED ENQUIRY",
          <LuUserCheck className="text-primary" size={24} />,
          allotedEnquiry,
          dashboardDataPrev?.allotedEnquiry,
          "primary"
        )}
      </div>
      {/* Row 2: 3 Cards */}

      <div
        onClick={() => handleCardClick("delivered")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "DELIVERED ENQUIRY",
          <LuFileClock className="text-yellow" size={24} />,
          deliveredEnquiry,
          dashboardDataPrev?.deliveredEnquiry,
          "yellow"
        )}
      </div>
      <div
        onClick={() => handleCardClick("lost")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "LOST ENQUIRY",
          <LuSearchSlash className="text-exit" size={24} />,
          lostEnquiry,
          dashboardDataPrev?.lostEnquiry,
          "exit"
        )}
      </div>
      <div
        onClick={() => handleCardClick("cancelled")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "CANCELLED ENQUIRY",
          <LuX className="text-exit" size={24} />,
          cancelledEnquiry,
          dashboardDataPrev?.cancelledEnquiry,
          "exit"
        )}
      </div>
      <div
        onClick={() => handleCardClick("invoiced")}
        className="col-span-12 md:col-span-3 xl:col-span-3"
      >
        {renderDataCard(
          "INVOICED ENQUIRY",
          <LuFileText className="text-yellow" size={24} />,
          invoicedEnquiry,
          dashboardDataPrev?.invoicedEnquiry,
          "yellow"
        )}
      </div>

      <div className={"col-span-12 lg:col-span-6 md:col-span-12"}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ComparisonChart combinedData={chartDataBarDSE} height={"h-60"} />
        </div>
      </div>
      <div className={"col-span-12 lg:col-span-6 md:col-span-12"}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCardBar3
            data={LineChartBar}
            title={"BRANCH WISE"}
            height={"h-60"}
            Type={"bar"}
          />
        </div>
      </div>
      <div className={"col-span-12 lg:col-span-6 md:col-span-12"}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCardBar4
            data={ChartData}
            title={"FINANCIER WISE"}
            height={"h-60"}
            Type={"bar"}
          />
        </div>
      </div>
      <div className={"col-span-12 lg:col-span-6 md:col-span-12"}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ComparisonChart1 combinedData={ChartDataModelWise} height={"h-60"} />
        </div>
      </div>
    </main>
  );
};

export default page;
