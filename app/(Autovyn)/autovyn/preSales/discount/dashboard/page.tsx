"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ChartCard from "../dashboard/chartcard";
import axios from "axios";
import {
  LuTarget,
  LuUserPlus,
  LuFileText,
  LuCircleX,
  LuDollarSign,
  LuCopyCheck,
  LuClipboardCheck,
  LuRefreshCcwDot,
  LuTrendingDown,
  LuTrendingUp,
  LuClock,
  LuFolderOpen,
} from "react-icons/lu";
import { FiMinus } from "react-icons/fi";
import Ainput from "@/components/atoms/Input";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";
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
  total_count: number | null;
  request_raised: number | null;
  approvedby1: number | null;
  rejectedby1: number | null;
  pendingat1: number | null;
  approvedby2: number | null;
  rejectedby2: number | null;
  pendingat2: number | null;
}
const initialDashboardData: DashboardData = {
  total_count: null,
  request_raised: null,
  approvedby1: null,
  rejectedby1: null,
  pendingat1: null,
  approvedby2: null,
  rejectedby2: null,
  pendingat2: null,
};
const page = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [chartData, setChartData] = useState([]);
  const [Branch, setBranch] = useState([]);
  const user = useCurrentUser();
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
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const [fromData, setFromData] = useState({
    DATE_FROM: firstDayOfCurrentMonth,
    DATE_TO: currentDate,
    branchs: user?.branch,
  });
  const [dashboardData, setDashboardData] = useState(initialDashboardData);

  const handleInputChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDashboard = async () => {
    console.log(fromData, "ffd");
  };

  useEffect(() => {
    showdata();
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
      {
        dateFrom: fromData.DATE_FROM,
        dateto: fromData.DATE_TO,
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
    setBranch(response.data.branch);
  };

  const showdata = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/discount/discountreportBranchwise`,
        {
          multi_loc: fromData.branchs,
          dateFrom: fromData.DATE_FROM,
          dateto: fromData.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "asksk");
      setChartData(result.data);
      const fieldsToSum = [
        "total_count",
        "request_raised",
        "approvedby1",
        "rejectedby1",
        "pendingat1",
        "approvedby2",
        "rejectedby2",
        "pendingat2",
      ];
      const totals = fieldsToSum.reduce((acc, field) => {
        acc[field] = result.data.reduce((sum, item) => sum + item[field], 0);
        return acc;
      }, {});
      setDashboardData(totals);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(true);
      console.log(err);
    }
    // setBranch(response.data.branch);
  };

  const renderChangeIcon = (current, previous) => {
    if (current > previous) {
      return <LuTrendingUp className="text-save" size={30} />;
    } else if (current < previous) {
      return <LuTrendingDown className="text-exit" size={30} />;
    } else {
      return <FiMinus className="text-yellow" size={30} />;
    }
  };

  const renderDataCard = (title, icon, currentValue, color) => {
    return (
      <div className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-md dark:bg-primary dark:bg-opacity-10 flex items-start">
        <div className="flex flex-col">
          <div className="flex items-center mb-2">
            {icon}
            <p className={`text-2xl text-${color} ml-2`}>{currentValue}</p>
          </div>
          <p className="text-gray-600 font-semibold dark:text-gray-400 capitalize text-xs">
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
                DISCOUNT DASHBOARD
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </section>
      <div className="md:col-span-2">
        <div className="">
          <Ainput
            title="DATE FROM"
            type="date"
            name="DATE_FROM"
            value={fromData.DATE_FROM}
            handleInputChange={handleInputChange}
          />
        </div>
      </div>
      <div className="md:col-span-2">
        <div className="">
          <Ainput
            title="DATE TO"
            type="date"
            name="DATE_TO"
            value={fromData.DATE_TO}
            handleInputChange={handleInputChange}
          />
        </div>
      </div>
      <div className="md:col-span-3">
        <div className="">
          <SelectSearch
            title={"Branch"}
            options={Branch}
            name={"branchs"}
            selectedValue={fromData.branchs?.toString()}
            handleInputChange={handleInputChange}
            isSelectAll={true}
          />
        </div>
      </div>
      <div
        className="col-span-12 lg:col-span-2 md:col-span-6"
        onClick={showdata}
      >
        <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-5 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-full mt-2 ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3"></div>
      {renderDataCard(
        "TOTAL BOOKING",
        <LuClipboardCheck className="text-primary" size={24} />,
        dashboardData?.total_count,
        "primary"
      )}
      {renderDataCard(
        "REQUEST RAISED",
        <LuFolderOpen className="text-primary" size={24} />,
        dashboardData?.request_raised,
        "primary"
      )}
      {renderDataCard(
        "PENDING AT L1",
        <LuClock className="text-yellow font-bold" size={28} />, // Assuming a clock or pending icon
        dashboardData?.pendingat1,
        "yellow"
      )}
      {renderDataCard(
        "REJECT BY L1",
        <LuCircleX className="text-exit" size={24} />, // Assuming an open folder icon
        dashboardData?.rejectedby1,
        "exit"
      )}
      {renderDataCard(
        "APPROVED BY L1",
        <LuCopyCheck className="text-save" size={24} />, // Assuming an open folder icon
        dashboardData?.approvedby1,
        "save"
      )}
      {renderDataCard(
        "PENDING AT L2",
        <LuClock className="text-yellow" size={24} />, // Assuming an open folder icon
        dashboardData?.pendingat2,
        "yellow"
      )}
      {renderDataCard(
        "REJECT BY L2",
        <LuCircleX className="text-exit" size={24} />, // Assuming an open folder icon
        dashboardData?.rejectedby2,
        "exit"
      )}
      {renderDataCard(
        "APPROVED BY L2",
        <LuCopyCheck className="text-save" size={24} />, // Assuming an open folder icon
        dashboardData?.approvedby2,
        "save"
      )}

      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Total Booking"}
            height={"h-80"}
            thiswill={"total_count"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Request Raised"}
            height={"h-80"}
            thiswill={"request_raised"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Pending At L 1"}
            height={"h-80"}
            thiswill={"pendingat1"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Rejected by L 1"}
            height={"h-80"}
            thiswill={"rejectedby1"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Approved by L 1"}
            height={"h-80"}
            thiswill={"approvedby1"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Pending At L 2"}
            height={"h-80"}
            thiswill={"pendingat2"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Rejected by L 2"}
            height={"h-80"}
            thiswill={"rejectedby2"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={chartData}
            title={"Approved by L 2"}
            height={"h-80"}
            thiswill={"approvedby2"}
          />
        </div>
      </div>
    </main>
  );
};

export default page;
