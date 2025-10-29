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
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { Button } from "@/components/ui/button";
import { FaBalanceScale } from "react-icons/fa";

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
  const [Expensesdata, setExpensesdata] = useState([]);
  const [Margindata, setMargindata] = useState([]);
  const [Pnldata, setPnldata] = useState([]);
  const [PurchaseMonth, setPurchaseMonth] = useState();
  const [SaleMonth, setSaleMonth] = useState();
  const [CurrentStock, setCurrentStock] = useState();
  const [AveragePurchase, setAveragePurchase] = useState();
  const [AverageSale, setAverageSale] = useState();
  const [MarginMonth, setMarginMonth] = useState();
  const [ExpMonth, setExpMonth] = useState([]);
  const [TatData, setTatData] = useState([]);
  const [AgeData, setAgeData] = useState([]);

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
          DATE_FROM: dates.DATE_FROM,
          DATE_TO: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsClicked(false);
      console.log(result, "resu");
      console.log(result.data.data.MonthWiseExp, "exp");

      setPurchaseMonth(result.data.data.CurrMonthPur[0][0]);
      setMarginMonth(result.data.data.CurrMonthMargin[0][0]);
      setSaleMonth(result.data.data.CurrMonthSale[0][0]);
      setExpensesdata(result.data.data.CurrMonthExp[0][0]);
      setCurrentStock(result.data.data.CurrentStock[0][0].TotalStock);
      setAveragePurchase(
        result.data.data.AveragePurCost[0][0].AveragePurchaseCost
      );
      setAverageSale(result.data.data.AverageSaleCost[0][0].AverageSaleCost);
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
      let Pnldata = result.data.data.MonthWisePnL[0];
      let updatePnldata = Pnldata.map((item) => ({
        total_cost: item.Monthwise_Total_PNL,
        Month_Name: item.Month_Name,
      }));
      setPnldata(updatePnldata);
      let expdata = result.data.data.MonthWiseExp[0];
      let updateexpdata = expdata.map((item) => ({
        total_cost: item.total_Exp,
        Month_Name: item.Month_Name,
      }));
      setExpMonth(updateexpdata || []);
      let TATata = result.data.data.TatData[0];
      let updateTatdata = TATata.map((item) => ({
        total_cost: item.VehicleCount,
        Month_Name: item.TatRange,
      }));
      setTatData(updateTatdata || []);
      let Ageingata = result.data.data.AgeingData[0];
      let updateAgedata = Ageingata.map((item) => ({
        total_cost: item.VehicleCount,
        Month_Name: item.TatRange,
      }));
      setAgeData(updateAgedata || []);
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
    <div className="rounded-t bg-white dark:bg-dark px-6 rounded-lg shadow">
      <div className="flex items-center justify-between py-1">
        <div className="flex items-center gap-2">
          <FaBalanceScale size={28} className="dark:text-white" />
          <MediumTitle text={"TrueValue Dashboard"} />
        </div>
        <Button
          className="mr-1 mb-1"
          variant={"print"}
          onClick={()=>history.back()}
        >
          Back
        </Button>
      </div>
    </div>
  </div>
</section>

      <div className="col-span-12 lg:col-span-3">
        <label className="flex text-xs font-bold mt-1 mb-1">
                Date From
              </label>
              <DatePicker
                selected={dates.DATE_FROM || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_FROM", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
      </div>
      <div className="col-span-12 lg:col-span-3">
      <label className="flex text-xs font-bold mt-1 mb-1">
                Date To
              </label>
              <DatePicker
                selected={dates.DATE_TO || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_TO", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
      </div>
      <div className="col-span-12 lg:col-span-1 md:col-span-6">
        <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-full mt-2 ${
              isClicked ? "animate-spin" : ""
            }`}
            onClick={data}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-5"></div>
      <div className="col-span-12 uppercase bg-white px-6 font-semibold"></div>
      <div className="col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md px-4 py-2 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
        <div className="w-1/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            <ImageA alt="autovyn" src="/purchase.png" height={50} width={50} />
          </p>
        </div>
        <div className="w-3/4   text-xl font-bold items-center gap-x-2">
          {/* {PurchaseMonth?.total_purchase_amount > 341100 ? <span><FcBullish className="mt-1 mr-4" /></span> : <span><FcBearish className="mt-1 mr-4 h-8" /></span>} */}
          <div className="font-bold text-base uppercase justify-end flex">
            <span> </span>{" "}
            <span>
              TOTAL Purchase unit - {PurchaseMonth?.total_number_of_purchases}
            </span>{" "}
          </div>
          {/* <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            unit -{" "}
            <span className="font-bold">
              {" "}
              {PurchaseMonth?.total_number_of_purchases}
            </span>
          </p> */}
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Total Cost -{" "}
            <span className="font-bold">
              {" "}
              ₹ {PurchaseMonth?.total_purchase_amount?.toFixed(2)}
            </span>
          </p>
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Average Purchase Cost -{" "}
            <span className="font-bold"> ₹ {AveragePurchase?.toFixed(2)}</span>
          </p>
          <div className="flex justify-end"> </div>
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
          <div className="font-bold text-base text-right">
            TOTAL EXPENSES UNIT - {Expensesdata?.total_number_of_Pur}
          </div>
          {/* <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            unit -{" "}
            <span className="font-bold">
              {" "}
              {Expensesdata?.total_number_of_Pur}
            </span>
          </p> */}
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Cost -{" "}
            <span className="font-bold">
              {" "}
              ₹ {Expensesdata?.total_sum?.toFixed(2)}
            </span>
          </p>
          <p className="text-gray-600 justify-end font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Average Expenses -{" "}
            <span className="font-bold">
              {" "}
              ₹{" "}
              {(Expensesdata?.total_number_of_Pur > 0
                ? (Expensesdata?.total_sum || 0) /
                  Expensesdata?.total_number_of_Pur
                : 0
              ).toFixed(2)}
            </span>
          </p>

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
          <div className="font-bold text-base uppercase text-right">
            TOTAL SALE UNIT - {SaleMonth?.total_number_of_sales}
          </div>
          {/* <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            unit -{" "}
            <span className="font-bold">
              {" "}
              {SaleMonth?.total_number_of_sales}
            </span>
          </p> */}
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Total Cost -{" "}
            <span className="font-bold">
              {" "}
              ₹ {SaleMonth?.total_sales_amount?.toFixed(2)}
            </span>
          </p>
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Average Sale Cost -{" "}
            <span className="font-bold"> ₹ {AverageSale?.toFixed(2)}</span>
          </p>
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
          <div className="font-bold text-base uppercase text-right">
            TOTAL MARGIN UNIT - {MarginMonth?.total_number_of_sales}
          </div>

          {/* <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            unit -{" "}
            <span className="font-bold">
              {" "}
              {MarginMonth?.total_number_of_sales}
            </span>
          </p> */}
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Cost -{" "}
            <span className="font-bold">
              {" "}
              ₹ {MarginMonth?.total_Margin_amount?.toFixed(2)}
            </span>
          </p>
          <p className="text-gray-600 justify-end  font-semibold dark:text-gray-400 uppercase text-base flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            Average MArgin -{" "}
            {/* <span className="font-bold">
              {" "}
              ₹ {MarginMonth?.total_Margin_amount?.toFixed(2)}
            </span> */}
            <span className="font-bold">
              {" "}
              ₹{" "}
              {(MarginMonth?.total_number_of_sales > 0
                ? (MarginMonth?.total_Margin_amount || 0) /
                MarginMonth?.total_number_of_sales
                : 0
              ).toFixed(2)}
            </span>
          </p>
          <div></div>
        </div>
      </div>
      <div className="col-span-12 uppercase bg-white px-6 font-semibold"></div>
      <div className={` col-span-7 lg:col-span-7 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <Compairchart
            data1={PurchaseData}
            data2={SaleData}
            title={"Monthwise Purchase Vs Sale"}
            height={"h-[360px]"}
          />
        </div>
      </div>
      <div className={`col-span-5 lg:col-span-5 md:col-span-12`}>
        <div className="w-full  px-2 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={TatData}
            title={"Turn Around Time(Purchase-Sale)"}
            height={"h-[360px]"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={Pnldata}
            title={"Net P&L"}
            height={"h-[360px]"}
          />
        </div>
      </div>
      
      <div className={` col-span-12 lg:col-span-8 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={AgeData}
            title={`Stock Ageing till Current Date (Total Stock - ${CurrentStock})`}
            height={"h-[360px]"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-8 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={Margindata}
            title={"Margin(Sale)"}
            height={"h-[360px]"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4 md:col-span-12`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={ExpMonth}
            title={"Expenses(Purchase)"}
            height={"h-[360px]"}
          />
        </div>
      </div>
      
    </main>
  );
};

export default page;
