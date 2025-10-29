"use client";
import React, { useEffect, useState } from "react";
import { BsPeopleFill } from "react-icons/bs";
import { FaGlobe, FaUsers } from "react-icons/fa";
import ChartCard from "@/components/chartcard";
import { LuRefreshCcwDot } from "react-icons/lu";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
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
const page = () => {
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();
  const currentDate = new Date();
  const [totalDC, setTotalDC] = useState(0);
  const [data1, setdata1] = useState({});
  const [data2, setdata2] = useState({});
  const [data3, setdata3] = useState({});
  const [GraphData1, setGraphData1] = useState([]);
  const [GraphData2, setGraphData2] = useState([]);
  const [GraphData3, setGraphData3] = useState([]);
  const [GraphData4, setGraphData4] = useState([]);

  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
    monthFrom: 4,
    monthTo: 3,
    year: currentDate.getFullYear(),
  });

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

  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  useEffect(() => {
    handleDashboard();
  }, []);

  const handleDashboard = async () => {
    setdata1([]);
    setdata2([]);
    setdata3([]);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/MissPunchDashboard`,

        {
          monthFrom: dashbord.monthFrom,
          monthTo: dashbord.monthTo,
          year: dashbord.year,
          branch:user?.branch
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response?.data.Result,'alskdjklasdjklasjdl')
      const total = response?.data.Result.reduce(
        (acc, item) => acc + item.chart_data,0
      );
      console.log(response?.data);
      setTotalDC(total);
      setdata1(response?.data.Result[0]);
      setdata2(response?.data.Result[1]);
      setdata3(response?.data.Result[2]);
      setGraphData1(response?.data.location);
      setGraphData2(response?.data.Region);
      setGraphData3(response?.data.Section);
      setGraphData4(response?.data.Division);

      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };

  const formatMonthYear = (date) => {
    const options = { month: "short", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  // const getDateRange = (monthFrom, monthTo, year) => {
  //   // financial year starts in April
  //   const fromDate = new Date(year, monthFrom - 1, 1);

  //   // if monthTo < monthFrom, then it rolls into next year
  //   const toYear = monthTo < monthFrom ? year + 1 : year;
  //   const toDate = new Date(toYear, monthTo, 0); // last day of monthTo

  //   return { fromDate, toDate };
  // };


  const getDateRange = (monthFrom, monthTo, year) => {
  // If both months are same, extend date range by one year
  if (monthFrom === monthTo) {
    const fromDate = new Date(year, monthFrom - 1, 1);
    const toDate = new Date(year + 1, monthTo, 0); // last day of month in next year
    return { fromDate, toDate };
  } else {
    const fromDate = new Date(year, monthFrom - 1, 1);
    const toYear = monthTo < monthFrom ? year + 1 : year;
    const toDate = new Date(toYear, monthTo, 0); // last day of monthTo
    return { fromDate, toDate };
  }
};



  const { fromDate, toDate } = getDateRange(
    dashbord.monthFrom,
    dashbord.monthTo,
    dashbord.year
  );


  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
     <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
            <div className="flex items-center justify-start py-1">
              <FaUsers size={34} className="" title="Payroll" />
              <MediumTitle text={"MissPunch Dashboard"} />
              <div className="flex ms-auto">

                           <Button
              variant={"print"}
              onClick={() => {
                history.back()
              }}
      
            >
              Back
            </Button>
            </div>
            </div>
           
          </div>
        </div>
      </section>

      <div className="col-span-12 lg:col-span-3 ">
        <SelectSearch
          selectedValue={dashbord.year?.toString()}
          options={yearoptions}
          title={"financial year"}
          name={"year"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-12 lg:col-span-3 ">
        <SelectSearch
          selectedValue={dashbord.monthFrom?.toString()}
          options={monthsArray}
          title={"Month Form"}
          name={"monthFrom"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-12 lg:col-span-3 ">
        <SelectSearch
          selectedValue={dashbord.monthTo?.toString()}
          options={monthsArray}
          title={"Month Form"}
          name={"monthTo"}
          handleInputChange={handleInputchange}
        />
      </div>

      <div className="col-span-12 lg:col-span-3" onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-20 flex justify-center mt-5  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {totalDC !== null ? totalDC : "Loading..."}
          </h2>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
            TOTAL MISPUNCH
          </p>
        </div>
        <div className="w-1/4">
          <FaGlobe className="w-full h-2/3" />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {data1?.loc_code} {data1?.chart_data}
          </h2>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
            PRIMARY MISSPUNCH OCCURRENCE
          </p>
        </div>
        <div className="w-1/4">
          <BsPeopleFill className="w-full h-2/3" />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {data2?.loc_code} {data2?.chart_data}
          </h2>
          <p className="text-gray-600  font-semibold dark:text-gray-400 mt-2">
            SECONDARY MISSPUNCH OCCURRENCE
          </p>
        </div>
        <div className="w-1/4">
          <BsPeopleFill className="w-full h-2/3" />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {data3?.loc_code} {data3?.chart_data}
          </h2>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
            TERTIARY MISSPUNCH OCCURRENCE
          </p>
        </div>
        <div className="w-1/4">
          <BsPeopleFill className="w-full h-2/3" />
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-8`}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData1}
            title={"MissPunch Location Wise"}
            height={"h-80"}
              DATE_FROM={fromDate}
            DATE_TO={toDate}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData2}
            title={"MissPunch Region Wise"}
            height={"h-80"}
              DATE_FROM={fromDate}
            DATE_TO={toDate}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-5`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData3}
            title={"MissPunch Section Wise"}
            height={"h-80"}
              DATE_FROM={fromDate}
            DATE_TO={toDate}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-7`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData4}
            title={"Misspunch Division Wise"}
            height={"h-80"}
              DATE_FROM={fromDate}
            DATE_TO={toDate}
          />
        </div>
      </div>
    </main>
  );
};

export default page;
