"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ChartCard from "../dashboard/chartcard";
import axios from "axios";
import {
  LuTarget,
  LuUserPlus,
  LuFileText,
  LuCircleX,
  LuDollarSign,
  LuClipboardCheck,
  LuRefreshCcwDot,
  LuTrendingDown,
  LuTrendingUp,
  LuClock,
  LuFolderOpen,
} from "react-icons/lu";
import Ainput from "@/components/atoms/Input";
import ImageA from "@/components/atoms/Image";
import Compairchart from "./compairchart";
import { FaPeopleCarryBox } from "react-icons/fa6";
import { FcBullish } from "react-icons/fc";
import { FcBearish } from "react-icons/fc";
import { FaTools } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const page = () => {
  const renderDataCard = (title, icon, value) => {
    return (
      <div className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md px-4 py-2 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-1/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
          </p>
        </div>
        <div className="w-3/4   text-xl font-bold items-center gap-x-2">
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>
          <div className="flex justify-end">{value}</div>
          <div></div>
        </div>
      </div>
    );
  };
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

  function getNextDate(monthsToAdd = 0, daysToAdd = 1) {
    const today = new Date();
    today.setMonth(today.getMonth() + monthsToAdd);
    today.setDate(today.getDate() + daysToAdd);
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

  const [isClicked, setIsClicked] = useState(false);

  const [AppliedData, setAppliedData] = useState([]);
  const [AvailedData, setAvailedData] = useState([]);
  const [OfferData, setOfferData] = useState([]);
  const [CustData, setCustData] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/DashData`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsClicked(false);

      setAppliedData(result.data.AppliedCount[0]);
      setAvailedData(result.data.AvailedCount[0]);
      setOfferData(result.data.MonthOffer[0]);
      setCustData(result.data.MonthCust[0]);
    } catch (error) {
      console.error("Error fetching data:", error);
      setIsClicked(false);
    }
  };

  useEffect(() => {
    data();
  }, []);

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className="bg-blueGray-50 col-span-12">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                {" "}
                <FaTools size={34} className="" title="Payroll" />
                <div className="ml-4">Service Offer DashBoard</div>
              </div>
              <div className="flex">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  back
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-5"></div>

      <div className={` col-span-12 lg:col-span-12 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <Compairchart
            data1={AppliedData}
            data2={AvailedData}
            title={"Monthly Offer Applied Vs Availed"}
            height={"h-[360px]"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={OfferData} title={"Monthly Offers"} height={"h-[370px]"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={CustData} title={"Monthly Customers"} height={"h-[370px]"} />
        </div>
      </div>
    </main>
  );
};

export default page;
