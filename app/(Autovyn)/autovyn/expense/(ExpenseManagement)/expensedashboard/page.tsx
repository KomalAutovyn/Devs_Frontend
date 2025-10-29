"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ChartCard from "./chartcard";
import axios from "axios";
import { LuTarget, LuUserPlus, LuFileText, LuCircleX, LuDollarSign, LuClipboardCheck, LuRefreshCcwDot, LuTrendingDown, LuTrendingUp, LuClock, LuFolderOpen } from 'react-icons/lu';
import { FiMinus } from "react-icons/fi";
import { Wallet } from "lucide-react";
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
  total_count: number | null
  pendingat1: number | null
  rejectedby1: number | null
  approvedby1: number | null
  pendingat2: number | null
  rejectedby2: number | null
  approvedby2: number | null

}
const initialDashboardData: DashboardData = {
  total_count: null,
  pendingat1: null,
  rejectedby1: null,
  approvedby1: null,
  pendingat2: null,
  rejectedby2: null,
  approvedby2: null,
};
const page = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [chartData1, setChartData1] = useState([]);
  const user = useCurrentUser();
  const currentDate = new Date();
  const [dashboardData, setDashboardData] = useState(initialDashboardData);
  const [dashboardDataPrev, setDashboardDataPrev] =
    useState(initialDashboardData);
  let {
    total_count,
    pendingat1,
    rejectedby1,
    approvedby1,
    pendingat2,
    rejectedby2,
    approvedby2,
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
        value: `${startYear + 1}`,
        label: `${startYear + 1}`,
      });
    }
    return financialYears;
  };
  const yearoptions = generateFinancialYearsArray();
  useEffect(() => {
    handleDashboard();
  }, []);

  const handleDashboard = async () => {
    setDashboardData(initialDashboardData);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/dashboard`,
        {
          monthFrom: dashbord.monthFrom,
          monthTo: dashbord.monthTo,
          year: dashbord.year,
          branch: user?.branch,
          user_code: user?.name
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response.data, "sksk")
      setChartData1(response.data.dashboard1);
      setChartData(response.data.dashboard);
      setDashboardData(response?.data?.current[0]);
      setDashboardDataPrev(response?.data?.previous[0]);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
      console.log(err);
    }
  };



  const renderChangeIcon = (current, previous) => {
    if (current > previous) {
      return <LuTrendingUp className="text-exit" size={30} />;
    } else if (current < previous) {
      return <LuTrendingDown className="text-save" size={30} />;
    } else {
      return <FiMinus className="text-yellow" size={30} />;
    }
  };

  const renderDataCard = (title, icon, currentValue, previousValue, color) => {

    const changeIcon = renderChangeIcon(currentValue, previousValue);

    return (
      <div className="col-span-7 lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-3/4 ">

          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
            <p className={`text-2xl text-${color}`}>
              {currentValue}
            </p>
          </p>
          <p className="text-gray-600  font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>

        </div>
        <div className="w-1/4 flex items-center gap-x-2">
          {changeIcon}
          <div>
          </div>
        </div>
      </div>
    );
  };

  const renderDataCard1 = (title, icon, currentValue, previousValue, color) => {
    return (
      <div className="col-span-7 lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-3/4 ">

          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
            <p className={`text-2xl text-${color}`}>
              {currentValue}
            </p>
          </p>
          <p className="text-gray-600  font-semibold dark:text-gray-400 uppercase text-xs text-wrap flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>

        </div>
        <div className="w-1/4 flex items-center gap-x-2">


        </div>
      </div>
    );
  };

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className="bg-blueGray-50 col-span-12">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
        <div className="rounded-t bg-white dark:bg-dark px-6 rounded-lg shadow justify-between flex">
            <div className="flex gap-x-2 items-center justify-start py-1">
              <Wallet className="w-8 h-8 text-green-500" size={30} title="Expense Management" />
              <MediumTitle text={"Expense Dashboard"} />
            </div>
            <Button variant={"print"} onClick={() => history.back()} className="mt-2">
              Back
            </Button>
          </div>
        </div>
      </section>
      <div className="col-span-7 lg:col-span-2">
        <SelectSearch
          selectedValue={dashbord.year?.toString()}
          options={yearoptions}
          title={"Financial Year"}
          name={"year"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-7 lg:col-span-2">
        <SelectSearch
          selectedValue={dashbord.monthFrom?.toString()}
          options={monthsArray}
          title={"Month"}
          name={"monthFrom"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-7 lg:col-span-2 md:col-span-6" onClick={handleDashboard}>
        <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-5 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-full mt-2 ${isClicked ? "animate-spin" : ""
              }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-6"></div>
      <div className="col-span-12">
        <div className="grid grid-cols-7 gap-2">

          {renderDataCard(
            "Total Expenses",
            <LuTarget className="text-primary" size={24} />,
            total_count,
            dashboardDataPrev?.total_count,
            'primary'
          )}
          {renderDataCard(
            "Pending At Approver1",
            <LuUserPlus className="text-primary" size={24} />,
            pendingat1,
            dashboardDataPrev?.pendingat1,
            'primary'
          )}
          {renderDataCard(
            "Reject By Approver1",
            <LuClock className="text-yellow" size={24} />, // Assuming a clock or pending icon
            rejectedby1,
            dashboardDataPrev?.rejectedby1,
            'yellow'
          )}
          {renderDataCard(
            "Approve By Approver1",
            <LuFolderOpen className="text-yellow" size={24} />, // Assuming an open folder icon
            approvedby1,
            dashboardDataPrev?.approvedby1,
            'yellow'
          )}
          {renderDataCard(
            "Pending At Approver2",
            <LuFolderOpen className="text-yellow" size={24} />, // Assuming an open folder icon
            pendingat2,
            dashboardDataPrev?.pendingat2,
            'yellow'
          )}
          {renderDataCard(
            "Reject By Approver2",
            <LuCircleX className="text-exit" size={24} />, // Lost entries could use a cross icon
            rejectedby2,
            dashboardDataPrev?.rejectedby2,
            'exit'
          )}
          {renderDataCard(
            "Approve By Approver2",
            <LuClipboardCheck className="text-save" size={24} />,
            approvedby2,
            dashboardDataPrev?.approvedby2,
            'save'
          )}
          {renderDataCard1(
            "Previous Total Expenses",
            <LuTarget className="text-primary" size={24} />,
            dashboardDataPrev?.total_count,
            total_count,
            'primary'
          )}
          {renderDataCard1(
            "Previous Pending At Approver1",
            <LuUserPlus className="text-primary" size={24} />,
            dashboardDataPrev?.pendingat1,
            pendingat1,
            'primary'
          )}
          {renderDataCard1(
            "Previous Reject By Approver1",
            <LuClock className="text-yellow" size={24} />, // Assuming a clock or pending icon
            dashboardDataPrev?.rejectedby1,
            rejectedby1,
            'yellow'
          )}
          {renderDataCard1(
            "Previous Approve By Approver1",
            <LuFolderOpen className="text-yellow" size={24} />, // Assuming an open folder icon
            dashboardDataPrev?.approvedby1,
            approvedby1,
            'yellow'
          )}
          {renderDataCard1(
            " Previous Pending At Approver2",
            <LuFolderOpen className="text-yellow" size={24} />, // Assuming an open folder icon
            dashboardDataPrev?.pendingat2,
            pendingat2,
            'yellow'
          )}
          {renderDataCard1(
            "Previous Reject By Approver2",
            <LuCircleX className="text-exit" size={24} />, // Lost entries could use a cross icon
            dashboardDataPrev?.rejectedby2,
            rejectedby2,
            'exit'
          )}
          {renderDataCard1(
            "Previous Approve By Approver2",
            <LuClipboardCheck className="text-save" size={24} />,
            dashboardDataPrev?.approvedby2,
            approvedby2,
            'save'
          )}
        </div>
      </div>


      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={chartData} title={"Template Wise Expense"} height={"h-96"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={chartData1} title={"Previous Month Template Wise Expense"} height={"h-96"} />
        </div>
      </div>

    </main>
  );
};

export default page;
