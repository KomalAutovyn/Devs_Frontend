"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import ChartCard from "./chartcard";
import axios from "axios";
import { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import Ainput from "@/components/atoms/Input";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { MdDashboard } from "react-icons/md";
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
const Page = () => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  // const currentDate = new Date();
  const [data1, setdata1] = useState([]);
  const [data1pv, setdata1pv] = useState([]);
  const [data2, setdata2] = useState([]);
  const [data2pv, setdata2pv] = useState([]);
  const [data3, setdata3] = useState([]);
  const [data3pv, setdata3pv] = useState([]);
  const [data4, setdata4] = useState([]);
  const [data4pv, setdata4pv] = useState([]);
  const [data5, setdata5] = useState([]);
  const [data5pv, setdata5pv] = useState([]);
  const [data6, setdata6] = useState([]);
  const [data6pv, setdata6pv] = useState([]);
  const [data7, setdata7] = useState([]);
  const [data8, setdata8] = useState([]);
  const [data9, setdata9] = useState([]);

  const [Br_Location, setBr_Location] = useState([]);
  const [Br_Segment, setBr_Segment] = useState([]);
  const [Location, setLocation] = useState([]);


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
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  const [dateRange, setDateRange] = useDateRange()
  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
    // monthFrom: 4,
    // monthTo: 3,
    DATE_FROM: dateRange.from || firstDayOfCurrentMonth,
    DATE_TO: dateRange.to || currentDate,
    // year: currentDate.getFullYear(),
  });


  useEffect(() => {
    PreData();
  }, []);

  // Function to generate the array of financial years
  // const generateFinancialYearsArray = () => {
  //   const currentYear = getCurrentFinancialYear();
  //   const financialYears = [];

  //   for (let i = 0; i < 5; i++) {
  //     const startYear = currentYear - i;
  //     const endYear = startYear + 1;
  //     financialYears.push({
  //       value: `${startYear}`,
  //       label: `${startYear}-${endYear}`,
  //     });
  //   }

  //   return financialYears;
  // };

  // // Generate the array of financial years
  // const yearoptions = generateFinancialYearsArray();

  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  const handleDashboard = async () => {
    setdata1([]);
    setIsClicked(true);
    const Br_Segment = dashbord.Br_Segment.map((item) => item.value)
    const Br_Location = dashbord.Br_Location.map((item) => item.value)
    const Location = dashbord.Location.map((item) => item.value)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/bodyshopLabourDashBoardseva`,
        {
          branch: Location.length > 0 ? Location : user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
          Br_Segment: Br_Segment,
          Br_Location: Br_Location
          // monthFrom: dashbord.monthFrom,
          // monthTo: dashbord.monthTo,
          // year: dashbord.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      setdata1(response?.data?.data1);
      setdata1pv(response?.data?.data1pv);
      setdata2(response?.data?.data2);
      setdata2pv(response?.data?.data2pv);
      setdata3(response?.data?.data3);
      setdata3pv(response?.data?.data3pv);
      setdata4(response?.data?.data4);
      setdata4pv(response?.data?.data4pv);
      setdata5(response?.data?.data5);
      setdata5pv(response?.data?.data5pv);
      setdata6(response?.data?.data6);
      setdata6pv(response?.data?.data6pv);

      setdata7(response?.data?.data7);
      setdata8(response?.data?.data8);
      setdata9(response?.data?.data9);

      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };

  const PreData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/Predata`,
        {
          branch: user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
          // monthFrom: dashbord.monthFrom,
          // monthTo: dashbord.monthTo,
          // year: dashbord.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setBr_Location(response.data.Br_Location)
      setBr_Segment(response.data.Br_Segment)
      setLocation(response.data.Locations)
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };


  useEffect(() => {
    const findMastersOnChange = async () => {
      const Channel = dashbord.Br_Segment.map((item) => item.value)
      const Region = dashbord.Br_Location.map((item) => item.value)
      const Location = dashbord.Location.map((item) => item.value)

      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/findDashboardsOnChange`,
          {
            Channel, Region, Location
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        const data = response.data


        if(response.data.Locations){
          setLocation(data.Locations)
        }
        if(response.data.Br_Location){
          setBr_Location(data.Br_Location)
        }

      } catch (err) {
        console.log(err);
      }
    }
   if (dashbord.Br_Segment?.length>0  && dashbord.Br_Location?.length>0 ) {
      findMastersOnChange()
    }
  }, [dashbord.Br_Segment, dashbord.Br_Location])

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
        <div className="rounded-t bg-white dark:bg-dark  px-3 rounded-lg shadow">
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center">
                <MdDashboard
                  size={24}
                  className=" dark:text-white"
                />
                <MediumTitle text={"BodyShop Labour Dashboard"} />
              </div>
              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>

        </div>
      </section>
      {/* <div className="col-span-12 lg:col-span-3 ">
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
      </div> */}
      <div className="col-span-12 lg:col-span-1">
        <div className="">
          <label className="flex  text-xs font-bold mt-1 mb-1" >
            DATE FROM
          </label>
          <DatePicker
            selected={dashbord.DATE_FROM}
            onChange={(date) => handleInputchange('DATE_FROM', date)}
            dateFormat="dd/MM/yyyy"
            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
          />
        </div>
      </div>
      <div className="">
        <label className="flex  text-xs font-bold mt-1 mb-1" >
          DATE TO
        </label>
        <DatePicker
          selected={dashbord.DATE_TO}
          onChange={(date) => handleInputchange('DATE_TO', date)}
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
      <div className="col-span-12 lg:col-span-3 mt-1">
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

      <div className="col-span-12 lg:col-span-2 mt-1" onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-full flex justify-center mt-5  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${isClicked ? "animate-spin" : ""
              }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12 ">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark  flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Channel Wise LY vs CY
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data2} title={"Current Year Vs Last Year (Segment Wise)"} height={"h-80"} currentcolor={"#FFD700"} 
          
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
           heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data3} title={"Current Year Vs Last Year (Cluster Wise)"} height={"h-80"} currentcolor={"#32CD32"} 
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data4} title={"Current Year Vs Last Year (Branch Wise)"} height={"h-80"} currentcolor={"#FFA500"} 
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      {/* -----pv */}
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data2pv} title={"Current Year Vs Last Year (P/V) (Segment Wise)"} height={"h-80"} currentcolor={"#FFD700"}
          
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
           heading={"BodyShop Labour Dashboard"}/>
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data3pv} title={"Current Year Vs Last Year  (P/V) (Cluster Wise)"} height={"h-80"} currentcolor={"#32CD32"} 
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data4pv} title={"Current Year Vs Last Year (P/V) (Branch Wise)"} height={"h-80"} currentcolor={"#FFA500"} 
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      {/* <div className="col-span-12 lg:col-span-12 ">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Branch Wise LY vs CY
        </div>
      </div>
      <div className={` col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data1} title={"Current Year Vs Last Year"} height={"h-80"} currentcolor={"#FF33FF"} />
        </div>
      </div>
      <div className={` col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data1pv} title={"Current Year Vs Last Year (P/V)"} height={"h-80"} currentcolor={"#FF33FF"} />
        </div>
      </div> */}
      <div className="col-span-12 lg:col-span-12 ">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Insurance Co - Wise LY vs CY
        </div>
      </div>
      <div className={` col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data5} title={"Current Year Vs Last Year"} height={"h-80"} currentcolor={"#FFA533"} 
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      <div className={` col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data5pv} title={"Current Year Vs Last Year (P/V)"} height={"h-80"} currentcolor={"#FFA533"} 
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-12 ">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Advisor Wise LY vs CY
        </div>
      </div>
      <div className={` col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data6} title={"Current Year Vs Last Year"} height={"h-80"} currentcolor={"#FFA533"}
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      <div className={` col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data6pv} title={"Current Year Vs Last Year (P/V)"} height={"h-80"} currentcolor={"#FFA533"} 
          DATE_FROM={dashbord.DATE_FROM}  DATE_TO={dashbord.DATE_TO}
          heading={"BodyShop Labour Dashboard"}
          />
        </div>
      </div>
      {/* <div className="col-span-12 lg:col-span-12 ">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Advisor (Channel Wise LY vs CY)
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data7} title={"Current Year Vs Last Year (P/V) (Segment Wise)"} height={"h-80"} currentcolor={"#FFD700"} />
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data8} title={"Current Year Vs Last Year  (P/V) (Cluster Wise)"} height={"h-80"} currentcolor={"#32CD32"} />
        </div>
      </div>
      <div className={` col-span-4`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data9} title={"Current Year Vs Last Year (P/V) (Branch Wise)"} height={"h-80"} currentcolor={"#FFA500"} />
        </div>
      </div> */}
      {/* <div className="col-span-12 lg:col-span-12 ">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Month Wise LY vs CY
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data6} title={"Current Month Vs Last Month"} height={"h-80"} currentcolor={"#FF5733"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard data={data6pv} title={"Current Month Vs Last Month (P/V)"} height={"h-80"} currentcolor={"#FF5733"} />
        </div>
      </div> */}
    </main>
  );
};

export default Page;
