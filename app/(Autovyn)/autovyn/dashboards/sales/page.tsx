"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useDateRange } from "@/app/hooks/use-date-range";
import MediumTitle from "@/components/atoms/MediumTitle";
import ChartCard from "@/components/chartcard";
import FselectMulti from "@/components/atoms/Fselectmulti";
import axios from "axios";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { LuRefreshCcwDot } from "react-icons/lu";
import "react-datepicker/dist/react-datepicker.css";
import { Button } from "@/components/ui/button";
import { MdDashboard } from "react-icons/md";

const Page = () => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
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
  const [data1, setdata1] = useState([]);
  const [data2, setdata2] = useState([]);
  const [data3, setdata3] = useState([]);
  const [data4, setdata4] = useState([]);
  const [data5, setdata5] = useState([]);
  const [data6, setdata6] = useState([]);
  const [data7, setdata7] = useState([]);
  const [data8, setdata8] = useState([]);
  const [data9, setdata9] = useState([]);
  const [data10, setdata10] = useState([]);
  const [data11, setdata11] = useState([]);
  const [data12, setdata12] = useState([]);
  const [data13, setdata13] = useState([]);
  const [data14, setdata14] = useState([]);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dateRange, setDateRange] = useDateRange();
  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
    DATE_FROM: dateRange.from || todayOneMonthBackDate,
    DATE_TO: dateRange.to || currentDate,
  });
  useEffect(() => {
    PreData();
  }, []);

  const [Br_Location, setBr_Location] = useState([]);
  const [Br_Segment, setBr_Segment] = useState([]);
  const [Location, setLocation] = useState([]);

  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  const PreData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/Predata`,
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
    setdata10([]);
    setdata11([]);
    setdata12([]);
    setdata13([]);
    setdata14([]);
    const Br_Segment = dashbord.Br_Segment.map((item) => item.value);
    const Br_Location = dashbord.Br_Location.map((item) => item.value);
    const Location = dashbord.Location.map((item) => item.value);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/nomobile/SalesData`,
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
      console.log(response?.data, "response?.data");
      setdata1(response?.data?.data1 ?? []);
      setdata2(response?.data?.data2 ?? []);
      setdata3(response?.data?.data3 ?? []);
      setdata4(response?.data?.data4 ?? []);
      setdata5(response?.data?.data5 ?? []);
      setdata6(response?.data?.data6 ?? []);
      setdata7(response?.data?.data7 ?? []);
      setdata8(response?.data?.data8 ?? []);
      setdata9(response?.data?.data9 ?? []);
      setdata10(response?.data?.data10 ?? []);
      setdata11(response?.data?.data11 ?? []);
      setdata12(response?.data?.data12 ?? []);
      setdata13(response?.data?.data13 ?? []);
      setdata14(response?.data?.data14 ?? []);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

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
                  className="text-gray-600 dark:text-white"
                />
                <MediumTitle text={"Sales Dashboard"} />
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
      <div className="col-span-12 lg:col-span-3"></div>
      <div className={` col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data1}
            title={"Opening Stock Qty"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data2}
            title={"Net Retail Qty"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data3}
            title={"Net Purchase Qty"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data4}
            title={"Closing Stock"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data5}
            title={"Transfer In"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data6}
            title={"Transfer Out"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data7}
            title={"Avg. Discount"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data8}
            title={"Avg. Insurance"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data9}
            title={"Per Car Accessories"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data10}
            title={"R.T.O."}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data11}
            title={"BND"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data12}
            title={"Delivered"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data13}
            title={"Income"}
            height={"h-96"}
            DATE_FROM={dashbord.DATE_FROM}
            DATE_TO={dashbord.DATE_TO}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
          <ChartCard
            data={data14}
            title={"expenses"}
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
