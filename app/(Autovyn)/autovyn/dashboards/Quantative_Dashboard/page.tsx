"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import DataTable from "./_ReportSection";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { MdDashboard } from "react-icons/md";
import { Button } from "@/components/ui/button";

const Page = () => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  // const currentDate = new Date();
  const [data1, setData1] = useState([]);
  const [Br_Location, setBr_Location] = useState([]);
  const [Br_Segment, setBr_Segment] = useState([]);
  const [Location, setLocation] = useState([]);
  const [columns, setColumns] = useState([]);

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

  const [dateRange, setDateRange] = useDateRange();

  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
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
  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  const handleDashboard = async () => {
    setIsClicked(true);
    const Br_Segment = dashbord.Br_Segment.map((item) => item.value);
    const Br_Location = dashbord.Br_Location.map((item) => item.value);
    const Location = dashbord.Location.map((item) => item.value);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/Quantative_Dashboard`,
        {
          branch: Location.length > 0 ? Location : user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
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

      console.log(response.data.data1,'response.data.data1')
      setData1(response.data.data1);
      const fetchedData = response.data.data1;
      if (fetchedData && fetchedData?.length > 0) {
        // Find the object with the maximum number of keys
        const maxObject = fetchedData.reduce((prev, curr) => {
          return Object.keys(curr).length > Object.keys(prev).length
            ? curr
            : prev;
        });
        console.log(maxObject, "maxObject");
        // Get the keys from the object with the maximum keys
        const dynamicColumns = Object.keys(maxObject).map((key) => ({
          Header: key.toUpperCase(),
          accessor: key,
        }));
        setColumns(dynamicColumns);
      }

      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };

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

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-3 rounded-lg shadow">
            {/* <div className="flex items-center justify-start py-1">
              <MediumTitle text={"Quantative Dashboard"} />
            </div> */}
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center">
                <MdDashboard size={24} className=" dark:text-white" />
                <MediumTitle text={"Quantative Dashboard"} />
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
      <div className="col-span-12 lg:col-span-1 mt-1" onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-full flex justify-center mt-5  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12">
        <DataTable
          columns={columns}
          data={data1}
          dashbord={dashbord}
          user={user}
        />
      </div>
    </main>
  );
};

export default Page;
