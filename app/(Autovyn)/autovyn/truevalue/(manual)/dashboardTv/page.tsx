"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ChartCard from "../dashboardTv/chartcard";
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

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getNextDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });
  const [isClicked, setIsClicked] = useState(false);
  const [SaleData, setSaleData] = useState([]);
  const [PurchaseData, setPurchaseData] = useState([]);
  const [Margindata, setMargindata] = useState([]);
  const [ExpDataMonth, setExpDataMonth] = useState([]);
  const [PurchaseMonth, setPurchaseMonth] = useState();
  const [SaleMonth, setSaleMonth] = useState();
  const [MarginMonth, setMarginMonth] = useState();
  const [ExpMonth, setExpMonth] = useState();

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
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvDashBoard`,
        {
          multi_loc: user?.branch,
          DateFrom: dates?.DATE_FROM,
          DateTo: dates?.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data.data, "dashboard");
      setPurchaseMonth(result.data.data.CurrMonthPur[0][0]);
      setMarginMonth(result.data.data.CurrMonthMargin[0][0]);
      setSaleMonth(result.data.data.CurrMonthSale[0][0]);
      setExpMonth(result.data.data.CurrMonthExp[0][0]);
      let purchaseData = result.data.data.MonthWisePurchase[0];
      let updatepurchaseData = purchaseData.map((item) => ({
        total_cost: item.Total_Purchase_Cost,
        Month_Name: item.Month_Name,
      }));
      setPurchaseData(updatepurchaseData);

      let saledata = result.data.data.MonthWiseSale[0];
      let updatesaledata = saledata.map((item) => ({
        total_cost: item.Monthwise_Total_CTC,
        Month_Name: item.Month_Name,
      }));
      setSaleData(updatesaledata);
      let marginedata = result.data.data.MonthWiseMargin[0];
      let updatemarginedata = marginedata.map((item) => ({
        total_cost: item.Monthwise_Total_Margin,
        Month_Name: item.Month_Name,
      }));
      setMargindata(updatemarginedata);
      let Expdata = result.data.data.MonthWiseExp[0];
      let updatExpdata = Expdata.map((item) => ({
        total_cost: item.total_Exp,
        Month_Name: item.Month_Name,
      }));
      setExpDataMonth(updatExpdata);
      setIsClicked(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    data();
  }, []);

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className="bg-blueGray-50 col-span-12">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark px-6 rounded-lg shadow">
            <div className="flex items-center justify-start py-1">
              <MediumTitle text={"TrueValue DashBoard"} />
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-3">
        <Ainput
          title="date from"
          type="date"
          name="DATE_FROM"
          value={dates.DATE_FROM}
          handleInputChange={handleDateChange}
        />
      </div>
      <div className="col-span-12 lg:col-span-3">
        <Ainput
          title="date to"
          type="date"
          name="DATE_TO"
          value={dates.DATE_TO}
          handleInputChange={handleDateChange}
        />
      </div>
      <div className="col-span-12 lg:col-span-1 md:col-span-6">
        <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-5 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-full mt-2 ${
              isClicked ? "animate-spin" : ""
            }`}
            onClick={() => {
              data();
            }}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-5"></div>
      <div className="col-span-6 uppercase bg-white px-6 font-semibold">
        Opening - 
      </div>
      <div className="col-span-6 uppercase bg-white px-6 font-semibold">
        Closing - 
      </div>
      <div className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md px-4 py-2 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-1/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            <ImageA alt="autovyn" src="/purchase.png" height={50} width={50} />
          </p>
        </div>
        <div className="w-3/4   text-xl font-bold items-center gap-x-2">
          <div className="flex justify-end">Total Purchase</div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Units - {PurchaseMonth?.total_number_of_purchases}
          </div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Total Cost - {PurchaseMonth?.total_purchase_amount ? PurchaseMonth?.total_purchase_amount?.toFixed(2) : 0.00}
          </div>
          <div></div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md px-4 py-2 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-1/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            <ImageA alt="autovyn" src="/sale.png" height={50} width={50} />
          </p>
        </div>
        <div className="w-3/4   text-xl font-bold items-center gap-x-2">
          <div className="flex justify-end">Total Sale</div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Units - {SaleMonth?.total_number_of_sales}
          </div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Total Cost - {SaleMonth?.total_sales_amount ? SaleMonth?.total_sales_amount?.toFixed(2) : 0.00}
          </div>
          <div></div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md px-4 py-2 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-1/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            <ImageA alt="autovyn" src="/poor.png" height={50} width={50} />
          </p>
        </div>
        <div className="w-3/4   text-xl font-bold items-center gap-x-2">
          <div className="flex justify-end">Total Expenses</div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Units - {ExpMonth?.total_number_of_Pur}
          </div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Total Cost - {ExpMonth?.total_sum ? ExpMonth?.total_sum?.toFixed(2) : 0.00}

          </div>
          <div></div>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md px-4 py-2 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-1/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            <ImageA alt="autovyn" src="/margin.png" height={50} width={50} />
          </p>
        </div>
        <div className="w-3/4   text-xl font-bold items-center gap-x-2">
          <div className="flex justify-end">Total Margin</div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Units - {MarginMonth?.total_number_of_sales}
          </div>
          <div className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Totatl Cost - {MarginMonth?.total_Margin_amount ? MarginMonth?.total_Margin_amount?.toFixed(2) : 0.00}
          </div>
          <div></div>
        </div>
      </div>
      <div className="col-span-12 uppercase bg-white px-6 font-semibold">
        yearly data
      </div>
      <div className={` col-span-12 lg:col-span-12 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <Compairchart
            data1={PurchaseData}
            data2={SaleData}
            title={"Monthwise Purchase Vs Sale"}
            height={"h-[360px]"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard data={Margindata} title={"Margin"} height={"h-[370px]"} />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-6 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={ExpDataMonth}
            title={"Expenses"}
            height={"h-[370px]"}
          />
        </div>
      </div>
    </main>
  );
};

export default page;
