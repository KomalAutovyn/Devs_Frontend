"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import ChartCard from "@/components/chartcard";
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

  useEffect(() => {
    handleDashboard();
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
    setdata10([]);
    setdata11([]);
    setdata12([]);
    setdata13([]);
    setdata14([]);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/nomobile/SalesData`,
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

      setdata1(response?.data?.data1);
      setdata2(response?.data?.data2);
      setdata3(response?.data?.data3);
      setdata4(response?.data?.data4);
      setdata5(response?.data?.data5);
      setdata6(response?.data?.data6);
      setdata7(response?.data?.data7);
      setdata8(response?.data?.data8);
      setdata9(response?.data?.data9);
      setdata10(response?.data?.data10);
      setdata11(response?.data?.data11);
      setdata12(response?.data?.data12);
      setdata13(response?.data?.data13);
      setdata14(response?.data?.data14);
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
              <MediumTitle text={"Sales Dashboard"} />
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

      <div className="col-span-12 lg:col-span-3 " onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-20 flex justify-center mt-5  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-2   ${isClicked ? "animate-spin" : ""
              }`}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data1} title={"Opening Stock Qty"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data2} title={"Net Retail Qty"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data3} title={"Net Purchase Qty"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data4} title={"Closing Stock"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data5} title={"Transfer In"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data6} title={"Transfer Out"} height={"h-80"} />
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data7} title={"Avg. Discount"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data8} title={"Avg. Insurance"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-3`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={data9}
            title={"Per Car Accessories"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data10} title={"R.T.O."} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data11} title={"BND"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data12} title={"Delivered"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data13} title={"Income"} height={"h-80"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={data14} title={"expenses"} height={"h-80"} />
        </div>
      </div>
    </main>
  );
};

export default Page;
