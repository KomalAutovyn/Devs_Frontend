"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import ChartCard from "./datechart";
import axios from "axios";
import { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { Button } from "@/components/ui/button";
import { MdDashboard } from "react-icons/md";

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
  const [dateRange, setDateRange] = useDateRange();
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

  const [Br_Location, setBr_Location] = useState([]);
  const [Br_Segment, setBr_Segment] = useState([]);
  const [Location, setLocation] = useState([]);

  const PreData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/Predata`,
        {
          branch: user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setBr_Location(response.data.Br_Location);
      setBr_Segment(response.data.Br_Segment);
      setLocation(response.data.Locations);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };
  useEffect(() => {
    PreData();
  }, []);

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
    DATE_FROM: dateRange.from || todayOneMonthBackDate,
    DATE_TO: dateRange.to || currentDate,
    date: dateRange.to || currentDate,
    model: "",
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
              compcode: user?.Comp_Code,
              name: user?.name,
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
    const Br_Segment = dashbord.Br_Segment.map((item) => item.value);
    const Br_Location = dashbord.Br_Location.map((item) => item.value);
    const Location = dashbord.Location.map((item) => item.value);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/modaldaywisedata`,
        {
          branch: Location.length > 0 ? Location : user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
          year: dashbord.year,
          modalgrp: dashbord.model,
          date: dashbord.date,
          Br_Segment: Br_Segment,
          Br_Location: Br_Location,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response.data, "slslsl");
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
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark px-6 rounded shadow">
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center">
                <MdDashboard
                  size={24}
                  className=" dark:text-white"
                />
                <MediumTitle text={"Model Wise Sales Dashboard"} />
              </div>
              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-1">
        <div className="">
          <label className="flex  text-xs font-bold mt-1 mb-1">Date From</label>
          <DatePicker
            selected={dashbord.DATE_FROM}
            onChange={(date) => handleInputchange("DATE_FROM", date)}
            dateFormat="dd/MM/yyyy"
            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
          />
        </div>
      </div>
      <div className="">
        <label className="flex  text-xs font-bold mt-1 mb-1">Date To</label>
        <DatePicker
          selected={dashbord.DATE_TO}
          onChange={(date) => handleInputchange("DATE_TO", date)}
          dateFormat="dd/MM/yyyy"
          className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
        />
      </div>
      <div className="col-span-12 lg:col-span-2 mt-1">
        <FselectMulti
          initialValue={dashbord.Br_Segment?.toString()}
          name={"Br_Segment"}
          option={Br_Segment}
          handleInputChange={handleInputchange}
          title="Segment"
          errorMsg={!Br_Segment.length ? "No options Found" : ""}
          isMulti={true}
          setFirst={true}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 mt-1">
        <FselectMulti
          initialValue={dashbord.Br_Location?.toString()}
          name={"Br_Location"}
          option={Br_Location}
          handleInputChange={handleInputchange}
          title="Cluster"
          errorMsg={!Br_Location.length ? "No options Found" : ""}
          isMulti={true}
          setFirst={true}
        />
      </div>
      <div className="col-span-12 lg:col-span-2 mt-1">
        <FselectMulti
          initialValue={dashbord.Location?.toString()}
          name={"Location"}
          option={Location}
          handleInputChange={handleInputchange}
          title="Branch"
          errorMsg={!Location.length ? "No options Found" : ""}
          isMulti={true}
          setFirst={true}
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
      <div
        className="col-span-12 lg:col-span-1 mt-2 "
        onClick={handleDashboard}
      >
        <div className="bg-primary  text-center font-bold text-white h-9 w-20 flex justify-center mt-4  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12  rounded ">
        <div className="rounded bg-white dark:bg-dark mb-0 px-2 ">
          <div className="flex flex-col sm:flex-row items-center justify-start ">
            <h1 className=" font-bold text-pretty sm:text-sm md:text-lg px-2">
              Day Wise Model Sales
            </h1>
            <div className="flex  flex-wrap gap-x-2  my-1">
              <DatePicker
                selected={dashbord.date}
                onChange={(date) => handleInputchange("date", date)}
                dateFormat="dd/MM/yyyy"
                className="flex h-9 w-full  rounded-md dark:bg-input bg-off px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
          </div>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-4 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data1}
            title={`${dates.date?.slice(0, 10)}  Sales`}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data2}
            title={`${dates.yesterday}  Sales`}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data3}
            title={`${dates.daybeforeyeaster} Sales`}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12  rounded ">
        <div className="rounded bg-white dark:bg-dark mb-0 px-6 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-start ">
            <h1 className=" font-bold text-pretty sm:text-sm md:text-lg px-4">
              Month Wise Model Sales
            </h1>
          </div>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data4}
            title={`${dates.currentMonth.startDate?.slice(
              0,
              10
            )} to ${dates.currentMonth.endDate?.slice(0, 10)} Model Sales`}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data5}
            title={`${dates.previousMonth.startDate?.slice(
              0,
              10
            )} to ${dates.previousMonth.endDate?.slice(0, 10)} Model Sales`}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data6}
            title={`${dates.monthBeforePrevious.startDate?.slice(
              0,
              10
            )} to ${dates.monthBeforePrevious.endDate?.slice(
              0,
              10
            )} Model Sales`}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12 ">
        <div className="rounded bg-white dark:bg-dark mb-0 px-6 ">
          <div className="text-start font-bold   flex justify-start uppercase py-2  rounded relative bg-sky-500">
            Branch Wise Model Sales
          </div>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data7}
            title={`${dates.currentMonth.startDate?.slice(
              0,
              10
            )} to ${dates.currentMonth.endDate?.slice(
              0,
              10
            )} branch Wise Model Sales`}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12 ">
        <div className=" rounded  bg-white dark:bg-dark mb-0 px-6 ">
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
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data8}
            title={"Current Year Model  Sales"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data9}
            title={"Previous Year Model  Sales"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
    </main>
  );
};

export default Page;
