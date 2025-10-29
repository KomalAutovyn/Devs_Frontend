"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import ChartCard from "@/components/datechart";
import axios from "axios";
import { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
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
const Page = () => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const currentDate = new Date();

  const [dates, setDates] = useState({
    date: "",
    yesterday: "",
    daybeforeyeaster: "",
    currentMonth: {
      startDate: "",
      endDate: "",
    },
    previousMonth: {
      startDate: "",
      endDate: "",
    },
    monthBeforePrevious: {
      startDate: "",
      endDate: "",
    },
  });

  const [model, setModel] = useState([]);
  const [data1, setdata1] = useState([]);
  const [data2, setdata2] = useState([]);
  const [data3, setdata3] = useState([]);
  const [data4, setdata4] = useState([]);
  const [data5, setdata5] = useState([]);
  const [data6, setdata6] = useState([]);
  const [data7, setdata7] = useState([]);
  const [data8, setdata8] = useState([]);
  const [data9, setdata9] = useState([]);

  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
    monthFrom: 4,
    monthTo: 3,
    year: currentDate.getFullYear(),
    model: "",
    date: currentDate.toISOString().slice(0, 10),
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

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/dashboards/Modeldaywisemodels`,
          {
            branch: user?.branch,
            monthFrom: dashbord.monthFrom,
            monthTo: dashbord.monthTo,
            year: dashbord.year,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setModel(response.data?.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchdata();
  }, []);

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

  // Generate the array of financial years
  const yearoptions = generateFinancialYearsArray();

  const handleInputchange = (name, value) => {
    console.log(name, value);
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  const handleDashboard = async () => {
    setdata1([]);
    setdata2([]);
    setdata3([]);
    setdata4([]);
    setdata5([]);
    setdata6([]);
    setdata7([]);
    setdata8([]);
    setdata9([]);
    setDates({
      date: "",
      yesterday: "",
      daybeforeyeaster: "",
      currentMonth: {
        startDate: "",
        endDate: "",
      },
      previousMonth: {
        startDate: "",
        endDate: "",
      },
      monthBeforePrevious: {
        startDate: "",
        endDate: "",
      },
    });
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/modaldaywisedata`,
        {
          branch: user?.branch,
          monthFrom: dashbord.monthFrom,
          monthTo: dashbord.monthTo,
          year: dashbord.year,
          modalgrp: dashbord.model,
          date: dashbord.date,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response.data, "response");
      const data = response.data;
      setDates((prev) => ({
        ...prev,
        date: response?.data[1]?.date,
        yesterday: response?.data[3]?.yesterdaydate,
        daybeforeyeaster: response?.data[4]?.dayBeforeYesterday,
        currentMonth: response?.data[7]?.currentMonth,
        previousMonth: response?.data[9]?.previousMonth,
        monthBeforePrevious: response?.data[11]?.monthBeforePrevious,
      }));
      setdata1(response?.data[0]?.current);
      setdata2(response?.data[2]?.yesterday);
      setdata3(response?.data[5]?.daybeforeyesterdaydata);
      setdata4(response?.data[6]?.firstmonthdata);
      setdata5(response?.data[8]?.secoundmonthdata);
      setdata6(response?.data[10]?.thirdmonthdata);
      setdata7(response?.data[12]?.branchwisedata);
      setdata8(response?.data[13]?.currentyear);
      setdata9(response?.data[14]?.prevyear);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
      setDates({
        date: "",
        yesterday: "",
        daybeforeyeaster: "",
        currentMonth: {
          startDate: "",
          endDate: "",
        },
        previousMonth: {
          startDate: "",
          endDate: "",
        },
        monthBeforePrevious: {
          startDate: "",
          endDate: "",
        },
      });
      setdata1([]);
      setdata2([]);
      setdata3([]);
      setdata4([]);
      setdata5([]);
      setdata6([]);
      setdata7([]);
      setdata8([]);
      setdata9([]);
      console.log(err);
    }
  };

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
            <div className="flex items-center justify-start py-1">
              <MediumTitle text={"Model Wise Sales Dashboard"} />
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-2 ">
        <SelectSearch
          selectedValue={dashbord.year?.toString()}
          options={yearoptions}
          title={"financial year"}
          name={"year"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 ">
        <SelectSearch
          selectedValue={dashbord.monthFrom?.toString()}
          options={monthsArray}
          title={"Month Form"}
          name={"monthFrom"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 ">
        <SelectSearch
          selectedValue={dashbord.monthTo?.toString()}
          options={monthsArray}
          title={"Month Form"}
          name={"monthTo"}
          handleInputChange={handleInputchange}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 ">
        <SelectSearch
          selectedValue={dashbord.model?.toString()}
          options={model}
          title={"Models"}
          name={"model"}
          handleInputChange={handleInputchange}
          isSelectAll={true}

        />
      </div>

      <div className="col-span-12 lg:col-span-1 " onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-20 flex justify-center mt-5  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12  rounded-lg ">
        <div className="rounded-lg bg-white dark:bg-dark mb-0 px-6 ">
          <div className="flex flex-col sm:flex-row items-center justify-start ">
            <h1 className=" font-bold text-pretty sm:text-sm md:text-lg px-4">
              Day Wise Model Sales
            </h1>
            <div className="flex  flex-wrap gap-x-2 ">
              <Ainput
                name={"date"}
                type="date"
                handleInputChange={handleInputchange}
                value={dashbord.date}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-4 `}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data1}
            title={`${dates.date}  Sales`}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data2}
            title={`${dates.yesterday}  Sales`}
            height={"h-80"}
          />
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data3}
            title={`${dates.daybeforeyeaster}  Sales`}
            height={"h-80"}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12  rounded-lg ">
        <div className="rounded-lg bg-white dark:bg-dark mb-0 px-6 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-start ">
            <h1 className=" font-bold text-pretty sm:text-sm md:text-lg px-4">
              Month Wise Model Sales
            </h1>
          </div>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data4}
            title={`${dates.currentMonth.startDate?.slice(
              0,
              10
            )} to ${dates.currentMonth.endDate?.slice(0, 10)} Model Sales`}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data5}
            title={`${dates.previousMonth.startDate?.slice(
              0,
              10
            )} to ${dates.previousMonth.endDate?.slice(0, 10)} Model Sales`}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data6}
            title={`${dates.monthBeforePrevious.startDate?.slice(
              0,
              10
            )} to ${dates.monthBeforePrevious.endDate?.slice(
              0,
              10
            )} Model Sales`}
            height={"h-80"}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12 ">
      <div className="rounded-lg bg-white dark:bg-dark mb-0 px-6 ">
        <div className="text-center font-bold   flex justify-center uppercase py-2  rounded-lg relative bg-sky-500">
          Branch Wise Model Sales
        </div>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-12`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data7}
            title={`${dates.currentMonth.startDate?.slice(
              0,
              10
            )} to ${dates.currentMonth.endDate?.slice(
              0,
              10
            )} branch Wise Model Sales`}
            height={"h-80"}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12 ">
        <div className=" rounded-lg  bg-white dark:bg-dark mb-0 px-6 ">
          <div className="flex flex-col sm:flex-row items-center justify-start ">
            <h1 className=" font-bold text-pretty sm:text-sm md:text-lg px-4">
              Year Wise Model Sales -
            </h1>
            <div className="flex  flex-wrap gap-x-2 w-1/2">
              <SelectSearch
                selectedValue={dashbord.year?.toString()}
                options={yearoptions}
                name={"year"}
                handleInputChange={handleInputchange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data8}
            title={"Current Year Model  Sales"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full h-80 px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data9}
            title={"Previous Year Model  Sales"}
            height={"h-80"}
          />
        </div>
      </div>
    </main>
  );
};

export default Page;
