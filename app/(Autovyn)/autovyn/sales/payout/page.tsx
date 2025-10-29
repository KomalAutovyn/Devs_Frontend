"use client";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import React, { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import HighchartsReact from "highcharts-react-official";
import Highcharts from "highcharts";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselect";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { FaTag } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [chartData, setChartData] = useState([]);
  const [modelname, setModelName] = useState("");
  const [isClicked, setIsClicked] = useState(false);
  const [Branch, setBranch] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [newcar_financecases, setNewcar_Financecases] = useState([]);
  const [payoutpending_cases, setPayoutpending_Cases] = useState([]);
  const [payoutdocument_cases, setpayoutdocument_cases] = useState([]);
  const [payoutdocumentemail_cases, setpayoutdocumentemail_cases] = useState(
    []
  );
  const [payoutinvoice_cases, setPayoutinvoice_Cases] = useState([]);
  const [prepayoutinvoice_cases, setprepayoutinvoice_cases] = useState([]);
  const [payoutpaymnetpending_cases, setPayoutpaymnetpending_Cases] = useState(
    []
  );
  const [payoutPaymnetreceived_cases, setPayoutPaymnetreceived_Cases] =
    useState([]);
  const todayOneMonthBackDate = getCurrentDate(-1);
  const [dateRange, setDateRange] = useDateRange();
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const getAprilFirst = () => {
    const year = new Date().getFullYear();
    return `${year}-04-01`;
  };
  const [fromData, setFromData] = useState({
    DATE_FROM: getAprilFirst(),
    DATE_TO: dateRange.to || currentDate,
    Financier: "",
    branch: "",
  });
  const user = useCurrentUser();
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
      {
        dateFrom: fromData.DATE_FROM,
        dateto: fromData.DATE_TO,
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
    setBranch(response.data.branch1);
    setFinancer(response.data.financer);
  };

  const payoutdata = async () => {
    setIsClicked(true);
    const loc = fromData.branch?.map((Item) => Item.value);
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/payoutdata`,
      {
        Created_by: user?.name,
        ffincode: fromData.Financier,
        multi_loc: loc,
        dateFrom: fromData.DATE_FROM,
        dateto: fromData.DATE_TO,
        FINANCE_DATE: user?.FINANCE_DATE,
        FINANCE_PAYMENT_MODE: user?.FINANCE_PAYMENT_MODE,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
    setNewcar_Financecases(response.data.newcar_financecases);
    setPayoutpending_Cases(response.data.payoutpending_cases);
    setPayoutinvoice_Cases(response.data.payoutinvoice_cases);
    setPayoutpaymnetpending_Cases(response.data.payoutPaymnetreceived_cases);
    setPayoutPaymnetreceived_Cases(response.data.payoutpaymnetpending_cases);
    setpayoutdocument_cases(response.data.payoutdocument_cases);
    setpayoutdocumentemail_cases(response.data.payoutdocumentemail_cases);
    setprepayoutinvoice_cases(response.data.prepayoutinvoice_cases);
    setIsClicked(false);
  };
  const trainnghours = {
    chart: {
      type: "column",
      height: 500, // Set height
      width: 600, // Set width
      backgroundColor: "transparent",
    },
    title: {
      text: modelname,
      style: {
        color: "grey", // Title text color
      },
    },
    xAxis: {
      categories:
        chartData.length > 0 ? chartData.map((item) => item.financername) : [],
      labels: {
        style: {
          color: "grey", // X-axis label color
        },
      },
    },
    yAxis: {
      title: {
        text: ".", // Adjust Y-axis title
        style: {
          color: "grey", // Y-axis title color
        },
      },
      labels: {
        style: {
          color: "grey", // Y-axis label color
        },
      },
    },
    series: [
      {
        name: "cases",
        data: chartData.length > 0 ? chartData.map((item) => item.cases) : [],
        colorByPoint: true, // Different color for each column
      },
    ],
    colors: [
      "#7cb5ec", // Blue
      "#434348", // Dark gray
      "#90ed7d", // Green
      "#f7a35c", // Orange
      "#8085e9", // Purple
      "#f15c80", // Pink
      "#e4d354", // Yellow
      "#2b908f", // Teal
      "#f45b5b", // Red
      "#91e8e1", // Light blue
    ],
    plotOptions: {
      column: {
        colorByPoint: true, // Ensures each column gets a different color
      },
    },
    legend: {
      itemStyle: {
        color: "grey", // Legend text color
      },
    },
    tooltip: {
      style: {
        color: "grey", // Tooltip text color
      },
    },
  };
  useEffect(() => {
    (function (H) {
      H.seriesTypes.pie.prototype.animate = function (init) {
        const series = this;
        const chart = series.chart;
        const points = series.points;
        const { animation } = series.options;
        const { startAngleRad } = series;

        function fanAnimate(point, startAngleRad) {
          const graphic = point.graphic;
          const args = point.shapeArgs;

          if (graphic && args) {
            graphic
              .attr({
                start: startAngleRad,
                end: startAngleRad,
                opacity: 1,
              })
              .animate(
                {
                  start: args.start,
                  end: args.end,
                },
                {
                  duration: animation.duration / points.length,
                },
                function () {
                  if (points[point.index + 1]) {
                    fanAnimate(points[point.index + 1], args.end);
                  }
                  if (point.index === series.points.length - 1) {
                    series.dataLabelsGroup.animate(
                      {
                        opacity: 1,
                      },
                      void 0,
                      function () {
                        points.forEach((point) => {
                          point.opacity = 1;
                        });
                        series.update(
                          {
                            enableMouseTracking: true,
                          },
                          false
                        );
                        chart.update({
                          plotOptions: {
                            pie: {
                              innerSize: "40%",
                              borderRadius: 8,
                            },
                          },
                        });
                      }
                    );
                  }
                }
              );
          }
        }

        if (init) {
          points.forEach((point) => {
            point.opacity = 0;
          });
        } else {
          fanAnimate(points[0], startAngleRad);
        }
      };
    })(Highcharts);
  }, []);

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
  const handleInputChange = (name: any, value: any) => {
    setFromData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const [isListOpen, setIsListOpen] = useState(false);
  const BoxData1 = (data: any, Name: any) => {
    setChartData([]);
    setModelName("");
    setChartData(data);
    setModelName(Name);
  };
  const onRowDoubleClick = async (item, cases) => {
    console.log(item, cases);
    const loc = fromData.branch?.map((Item) => Item.value);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutdataloc`,
        {
          ffincode: fromData.Financier,
          loc_code: loc,
          dateFrom: fromData.DATE_FROM,
          dateto: fromData.DATE_TO,
          cases: cases,
          item: item.financername,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      BoxData1(response.data, item.financername);
    } catch (err) {
      console.log(err);
    }
  };

  const handleBack = () => {
    history.back();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-1 dark:bg-dark shadow-signUp rounded-lg p-2 ">
      <div className="md:col-span-12">
        <div className="rounded-t bg-white dark:bg-dark mb-2 px-3 py-1 shadow-signUp dark:bg-primary/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Left side: Icon + Title */}
            <div className="flex items-center gap-2">
              <FaTag size={20} className="" />
              <SmallTitle text={"DASHBOARD"} />
            </div>

            {/* Right side: Back Button */}
            <Button size={"default"} variant={"print"} onClick={handleBack}>
              Back
            </Button>
          </div>
        </div>
      </div>
      <div className="md:col-span-3 flex gap-x-2">
        <div className="">
          <label className="flex  text-xs font-bold mt-1 mb-1">Date From</label>
          <DatePicker
            selected={fromData.DATE_FROM}
            onChange={(date) => handleInputChange("DATE_FROM", date)}
            dateFormat="dd/MM/yyyy"
            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
          />
        </div>
        <div className="">
          <label className="flex  text-xs font-bold mt-1 mb-1">Date To</label>
          <DatePicker
            selected={fromData.DATE_TO}
            onChange={(date) => handleInputChange("DATE_TO", date)}
            dateFormat="dd/MM/yyyy"
            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
          />
        </div>
      </div>

      <div className="md:col-span-3 mt-1 font-bold">
        <Fselect
          initialValue={fromData.Financier}
          name={"Financier"}
          option={financer}
          handleInputChange={handleInputChange}
          title="Financier/HYP"
          errorMsg={!financer.length ? "No options Found" : ""}
          isSelectAll={true}
        />
      </div>
      <div className="md:col-span-3 mt-1">
        <FselectMulti
          initialValue={fromData.branch}
          name={"branch"}
          option={Branch}
          handleInputChange={handleInputChange}
          title="branch"
          errorMsg={!Branch.length ? "No options Found" : ""}
          isMulti={true}
        />
      </div>
      <div
        className="md:col-span-1 mt-1"
        onClick={() => {
          setIsClicked(true);
          payoutdata();
        }}
      >
        <div className="bg-primary text-center font-bold text-white h-9 w-20 flex justify-center mt-5 ml-4 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute right-4 h-5 w-8 mt-2 mr-2  ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>

      <div className="md:col-span-6">
        <div className="col-span-6 gap-x-2">
          <div className="grid grid-cols-12 gap-1">
            <div className="col-span-6  h-64  w-full overflow-y-scroll dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded  hover:bg-white/70 ">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-body-color">
                <div className="text-sm  font-semibold uppercase">
                  New Car Finance Type
                </div>
              </div>
              {newcar_financecases.map((item, index) => (
                <div
                  key={index}
                  className="md:col-span-12 hover:scale-95 hover:bg-trans container  "
                  onClick={() => onRowDoubleClick(item, "newcar_financecases")}
                >
                  <div className="rounded-t bg-white dark:bg-dark  dark:bg-primary/10 ">
                    <div className=" py-0.5 text-[13px]  font-medium  gap-1 grid grid-cols-12 gap-x-4 justify-between ">
                      <div className="col-span-6 ">
                        <p>{item.financername}</p>
                      </div>
                      <div className="col-span-3">
                        <p>{item.percentage}%</p>
                      </div>
                      <div className="col-span-3">
                        <p>{item.cases}</p>
                      </div>
                    </div>
                    <hr className="opacity-15" />
                  </div>
                </div>
              ))}
            </div>
            <div className="col-span-12 md:col-span-6 h-64 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded  hover:bg-white/70 ">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-t border-body-color">
                <div className="text-sm  font-semibold uppercase">
                  Pending Data
                </div>
              </div>
              {[...payoutpending_cases]
                .sort(
                  (a, b) =>
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(a.financername) -
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(b.financername)
                )
                .map((item, index) => (
                  <div
                    key={index}
                    className="md:col-span-12   p-1"
                    onClick={() => onRowDoubleClick(item, "Pending Data")}
                    onDoubleClick={() => onRowDoubleClick(item, "Pending Data")}
                  >
                    <div className="rounded-t bg-white dark:bg-dark  py-0.5  dark:bg-primary/10 dark:hover:bg-dark hover:bg-body-color">
                      <div className="text-[13px] font-medium flex flex-col md:flex-row md:items-center md:justify-between gap-1 ">
                        <p>{item.financername}</p>
                        <div className="flex">
                          <p>{item.cases}</p>
                        </div>
                      </div>
                      <hr className="opacity-15" />
                    </div>
                  </div>
                ))}
            </div>
            <div className="col-span-12 md:col-span-6 h-64 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded hover:bg-white/70">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-t border-body-color">
                <div className="text-sm  font-semibold uppercase">
                  Document Upload Pending
                </div>
              </div>
              {payoutdocument_cases.map((item, index) => (
                <div
                  key={index}
                  className="md:col-span-12"
                  onClick={() => onRowDoubleClick(item, "Document Pending")}
                  onDoubleClick={() =>
                    onRowDoubleClick(item, "Document Pending")
                  }
                >
                  <div className="rounded-t bg-white dark:bg-dark  dark:bg-primary/10 dark:hover:bg-dark hover:bg-body-color p-1">
                    <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                      <p>{item.financername}</p>
                      <div className="flex">
                        <p>{item.cases}</p>
                      </div>
                    </div>
                    <hr className="opacity-15" />
                  </div>
                </div>
              ))}
            </div>
            <div className="col-span-12 md:col-span-6 h-64 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded hover:bg-white/70">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-t border-body-color">
                <div className="text-sm  font-semibold uppercase">
                  Document Email Pending
                </div>
              </div>
              {[...payoutdocumentemail_cases]
                .sort(
                  (a, b) =>
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(a.financername) -
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(b.financername)
                )
                .map((item, index) => (
                  <div
                    key={index}
                    className="md:col-span-12"
                    onClick={() =>
                      onRowDoubleClick(item, "Document Email Pending")
                    }
                    onDoubleClick={() =>
                      onRowDoubleClick(item, "Document Email Pending")
                    }
                  >
                    <div className="rounded-t bg-white dark:bg-dark  dark:bg-primary/10 dark:hover:bg-dark hover:bg-body-color p-1">
                      <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                        <p>{item.financername}</p>
                        <div className="flex">
                          <p>{item.cases}</p>
                        </div>
                      </div>
                      <hr className="opacity-15" />
                    </div>
                  </div>
                ))}
            </div>
            <div className="col-span-12 md:col-span-6 h-64 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded hover:bg-white/70">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-t border-body-color">
                <div className="text-sm  font-semibold uppercase">
                  Pre Invoice Pending
                </div>
              </div>
              {[...prepayoutinvoice_cases]
                .sort(
                  (a, b) =>
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(a.financername) -
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(b.financername)
                )
                .map((item, index) => (
                  <div
                    key={index}
                    className="md:col-span-12"
                    onClick={() =>
                      onRowDoubleClick(item, "Pre Invoice Pending")
                    }
                    onDoubleClick={() =>
                      onRowDoubleClick(item, "Pre Invoice Pending")
                    }
                  >
                    <div className="rounded-t bg-white dark:bg-dark  dark:bg-primary/10 dark:hover:bg-dark hover:bg-body-color p-1">
                      <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                        <p>{item.financername}</p>
                        <div className="flex">
                          <p>{item.cases}</p>
                        </div>
                      </div>
                      <hr className="opacity-15" />
                    </div>
                  </div>
                ))}
            </div>
            <div className="col-span-12 md:col-span-6 h-64 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded hover:bg-white/70">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-t border-body-color">
                <div className="text-sm  font-semibold uppercase">
                  Invoice Pending
                </div>
              </div>
              {[...payoutinvoice_cases]
                .sort(
                  (a, b) =>
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(a.financername) -
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(b.financername)
                )
                .map((item, index) => (
                  <div
                    key={index}
                    className="md:col-span-12"
                    onClick={() => onRowDoubleClick(item, "Invoice Pending")}
                    onDoubleClick={() =>
                      onRowDoubleClick(item, "Invoice Pending")
                    }
                  >
                    <div className="rounded-t bg-white dark:bg-dark  dark:bg-primary/10 dark:hover:bg-dark hover:bg-body-color p-1">
                      <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                        <p>{item.financername}</p>
                        <div className="flex">
                          <p>{item.cases}</p>
                        </div>
                      </div>
                      <hr className="opacity-15" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
          <div className="grid grid-cols-12 gap-1 mt-1">
            <div className="col-span-12 md:col-span-6 h-64 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded hover:bg-white/70">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-body-color border-t">
                <div className="text-sm  font-semibold uppercase">
                  Payment Pending
                </div>
              </div>
              {[...payoutPaymnetreceived_cases]
                .sort(
                  (a, b) =>
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(a.financername) -
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(b.financername)
                )
                .map((item, index) => (
                  <div
                    key={index}
                    className="md:col-span-12 "
                    onClick={() => onRowDoubleClick(item, "Payment Pending")}
                    onDoubleClick={() =>
                      onRowDoubleClick(item, "Payment Pending")
                    }
                  >
                    <div className="rounded-t bg-white dark:bg-dark  dark:bg-primary/10 dark:hover:bg-dark hover:bg-body-color p-1">
                      <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                        <p>{item.financername}</p>
                        <div className="flex">
                          <p>{item.cases}</p>
                        </div>
                      </div>
                      <hr className="opacity-15" />
                    </div>
                  </div>
                ))}
            </div>
            <div className="col-span-12 md:col-span-6 h-64 overflow-y-scroll w-full dark:bg-dark shadow-signUp dark:bg-primary/10 bg-white rounded hover:bg-white/70">
              <div className="flex flex-col md:flex-row items-center justify-center p-1 gap-4   border-b border-t border-body-color">
                <div className="text-sm  font-semibold uppercase">
                  Payment Received
                </div>
              </div>
              {[...payoutpaymnetpending_cases]
                .sort(
                  (a, b) =>
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(a.financername) -
                    [
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].indexOf(b.financername)
                )
                .map((item, index) => (
                  <div
                    key={index}
                    className="md:col-span-12"
                    onClick={() => onRowDoubleClick(item, "Payment Received")}
                    onDoubleClick={() =>
                      onRowDoubleClick(item, "Payment Received")
                    }
                  >
                    <div className="rounded-t bg-white dark:bg-dark  dark:bg-primary/10 p-1 dark:hover:bg-dark hover:bg-body-color">
                      <div className="text-[13px] font-medium py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-1">
                        <p>{item.financername}</p>
                        <div className="flex">
                          <p>{item.cases}</p>
                        </div>
                      </div>
                      <hr className="opacity-15" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
      <div className="md:col-span-6 rounded bg-white dark:bg-primary dark:bg-opacity-10 p-1">
        <div className="h-full w-full items-center justify-center">
          <HighchartsReact highcharts={Highcharts} options={trainnghours} />
        </div>
      </div>
    </div>
  );
}
