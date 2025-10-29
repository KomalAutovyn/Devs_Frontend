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
import DataTable from "@/components/Templates/reactTable";
import { useDateRange } from "@/app/hooks/use-date-range";

const columns1 = [
  { Header: "Dealer Branch", accessor: "Loc_Code" },
  { Header: "Total Delivered", accessor: "Total", align: "right" },
  { Header: "Rto Done", accessor: "RtoDone", align: "right" },
  { Header: "Rto Pending", accessor: "Pending", align: "right" },

];
const columns2 = [
  { Header: "Customer Name", accessor: "Ledg_Name" },
  { Header: "Invoice Number", accessor: "DMS_Inv" },
  {
    Header: "INVoice Date", accessor: "INV_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  {
    Header: "Delivery Date", accessor: "Delv_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "long" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Chassis No.", accessor: "Chas_Id" },
  { Header: "Engine No.", accessor: "Engn_No" },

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
  const [data7pv, setdata7pv] = useState([]);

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

  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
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

  // Generate the array of financial years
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
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/newcarrtorepoort`,
        {
          branch: Location.length > 0 ? Location : user?.branch,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
          Br_Segment: Br_Segment,
          Br_Location: Br_Location,
          discount: dashbord.discount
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
      // setdata2(response?.data?.data2);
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
  const onRowDoubleClick = async (row) => {
    setdata2([]);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/newcarrtototalrepoort`,
        {
          row: row,
          DATE_FROM: dashbord.DATE_FROM,
          DATE_TO: dashbord.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      // setdata1(response?.data?.data1);
      setdata2(response?.data?.data2);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };
  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
            <div className="flex items-center justify-start py-1">
              <MediumTitle text={"New Car Rto Report"} />
            </div>
          </div>
        </div>
      </section>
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
      <div className="col-span-12 lg:col-span-2 mt-1" onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-full flex justify-center mt-5  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${isClicked ? "animate-spin" : ""
              }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-5 shadow">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark  flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Branch Wise Rto
        </div>
        <div className="w-full">
          <DataTable
            columns={columns1}
            data={data1}
            onRowDoubleClick={onRowDoubleClick}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-7 shadow">
        <div className="text-center font-semibold text-xl bg-white dark:bg-dark  flex justify-center uppercase py-1  rounded-md relative bg-sky-500">
          Pending Rto
        </div>
        <div className="w-full">
          <DataTable
            columns={columns2}
            data={data2}
            onRowDoubleClick={onRowDoubleClick}
          />
        </div>
      </div>
    </main>
  );
};

export default Page;
