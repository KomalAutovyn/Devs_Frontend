"use client";
import React, { useEffect, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import SelectSearch from "@/components/atoms/selectsearch";
import { FcBusinessman } from "react-icons/fc";
import { FcBusinesswoman } from "react-icons/fc";
import HC_exporting from "highcharts/modules/exporting";
import { PiUsersThreeFill } from "react-icons/pi";
import { FaThumbsDown } from "react-icons/fa";
import { FcAlarmClock } from "react-icons/fc";
import MediumTitle from "@/components/atoms/MediumTitle";

const selectoption = [
  { value: 0, label: "--Select--" },
  { value: 1, label: "Hr Employee" },
  { value: 2, label: "Hr Recruitment" },
  { value: 3, label: "Hr Salary" },
  { value: 4, label: "Hr training" },
  { value: 5, label: "Hr attendance" },
];

const salarytable = [
  {
    department: "it",
    jan: "122",
    feb: "234",
    mar: "344",
    apr: "123",
    may: "2323",
    jun: "3234",
    jul: "234",
    aug: "765",
    sep: "456",
    oct: "576",
    nov: 345,
    dec: "344",
  },
  {
    department: "sales",
    jan: "122",
    feb: "234",
    mar: "344",
    apr: "123",
    may: "2323",
    jun: "3234",
    jul: "234",
    aug: "765",
    sep: "456",
    oct: "576",
    nov: 345,
    dec: "344",
  },
  {
    department: "marketing",
    jan: "122",
    feb: "234",
    mar: "344",
    apr: "123",
    may: "2323",
    jun: "3234",
    jul: "234",
    aug: "765",
    sep: "456",
    oct: "576",
    nov: 345,
    dec: "344",
  },
  {
    department: "finance",
    jan: "122",
    feb: "234",
    mar: "344",
    apr: "123",
    may: "2323",
    jun: "3234",
    jul: "234",
    aug: "765",
    sep: "456",
    oct: "576",
    nov: 345,
    dec: "344",
  },
  {
    department: "accounting",
    jan: "122",
    feb: "234",
    mar: "344",
    apr: "123",
    may: "2323",
    jun: "3234",
    jul: "234",
    aug: "765",
    sep: "456",
    oct: "576",
    nov: 345,
    dec: "344",
  },
];

const employeepie = [
  {
    name: "IT",
    y: 21.3,
  },
  {
    name: "Sales",
    y: 18.7,
  },
  {
    name: "Marketing",
    y: 20.2,
  },
  {
    name: "Accounting",
    y: 14.2,
  },
  {
    name: "Other",
    y: 25.6,
  },
];

const hirepie = [
  {
    name: "IT",
    y: 21.3,
  },
  {
    name: "Sales",
    y: 18.7,
  },
  {
    name: "Marketing",
    y: 20.2,
  },
  {
    name: "Accounting",
    y: 14.2,
  },
];

const salarypie = [
  {
    name: "IT",
    y: 55,
  },
  {
    name: "Sales",
    y: 18,
  },
  {
    name: "Marketing",
    y: 20,
  },
  {
    name: "Accounting",
    y: 14,
  },
];

const trainingpie = [
  {
    name: "IT",
    y: 60,
  },
  {
    name: "Sales",
    y: 26,
  },
  {
    name: "Marketing",
    y: 4,
  },
  {
    name: "Accounting",
    y: 10,
  },
];

const employeebar = [
  {
    name: "0 to 1 year",
    y: 63.06,
    drilldown: "0 to 1 year",
  },
  {
    name: "1 to 3 year",
    y: 19.84,
    drilldown: "1 to 3 year",
  },
  {
    name: "3 to 7 year",
    y: 4.18,
    drilldown: "3 to 7 year",
  },
  {
    name: "7 to 11 year",
    y: 4.12,
    drilldown: "7 to 11 year",
  },
  {
    name: "11+ year",
    y: 1.582,
    drilldown: null,
  },
];

const hirebar = [
  {
    name: "Job Bords",
    y: 50,
    drilldown: "Job Bords",
  },
  {
    name: "Website",
    y: 20,
    drilldown: "Website",
  },
  {
    name: "Social Media",
    y: 20,
    drilldown: "Social Media",
  },

  {
    name: "Referral",
    y: 10,
    drilldown: null,
  },
];

const salarybar = [
  {
    name: "Professional",
    y: 50,
    drilldown: "Professional",
  },
  {
    name: "Skilled",
    y: 20,
    drilldown: "Skilled",
  },

  {
    name: "interns",
    y: 10,
    drilldown: null,
  },
];

const trainingbar = [
  {
    name: "jan",
    y: 50,
    drilldown: "jan",
  },
  {
    name: "feb",
    y: 20,
    drilldown: "feb",
  },
  {
    name: "mar",
    y: 20,
    drilldown: "mar",
  },
  {
    name: "apr",
    y: 20,
    drilldown: "apr",
  },
  {
    name: "may",
    y: 20,
    drilldown: "may",
  },

  {
    name: "jun",
    y: 10,
    drilldown: null,
  },
];

const Page = () => {
  const [showEmployee, setShowEmployee] = useState(true);
  const [showHire, setShowHire] = useState(false);
  const [showsalary, setShowSalary] = useState(false);
  const [training, setTraining] = useState(false);
  const [showattendance, setShowattendance] = useState(false);
  const [allshow, setAllshow] = useState(true);
  const [heading, setHading] = useState("hr employee");

  HC_exporting(Highcharts);

  const handleDropdownChange = (selectedOption) => {
    setHading(selectedOption.label);
    if (selectedOption.value === 1) {
      setShowHire(false);
      setShowEmployee(true);
      setShowSalary(false);
      setTraining(false);
      setAllshow(true);
      setShowattendance(false);
    } else if (selectedOption.value === 2) {
      setShowHire(true);
      setShowEmployee(false);
      setShowSalary(false);
      setTraining(false);
      setAllshow(true);
      setShowattendance(false);
    } else if (selectedOption.value === 3) {
      setShowHire(false);
      setShowEmployee(false);
      setShowSalary(true);
      setTraining(false);
      setAllshow(true);
      setShowattendance(false);
    } else if (selectedOption.value === 4) {
      setShowHire(false);
      setShowEmployee(false);
      setShowSalary(false);
      setTraining(true);
      setAllshow(true);
      setShowattendance(false);
    } else if (selectedOption.value === 5) {
      setShowHire(false);
      setShowEmployee(false);
      setShowSalary(false);
      setTraining(false);
      setAllshow(false);
      setShowattendance(true);
    }
  };

  const overtimemainsalarye = {
    chart: {
      type: "pie",
      backgroundColor: "white",
    },
    title: {
      text: "Employee ",
    },
    tooltip: {
      pointFormat: "{series.name}: <b>{point.y}</b>",
    },
    accessibility: {
      point: {
        valueSuffix: "%",
      },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        borderWidth: 2,
        cursor: "pointer",
        dataLabels: {
          enabled: true,
          format: "<b>{point.name}</b><br>{point.y}",
          distance: 20,
        },
      },
    },
    series: [
      {
        enableMouseTracking: false,
        animation: {
          duration: 1000,
        },
        colorByPoint: true,
        data: [
          {
            name: "IT",
            y: 55,
          },
          {
            name: "Sales",
            y: 18,
          },
          {
            name: "Marketing",
            y: 20,
          },
          {
            name: "Accounting",
            y: 14,
          },
        ],
      },
    ],
  };

  const optionpie = {
    chart: {
      type: "pie",
      backgroundColor: "white",
    },
    title: {
      text: showEmployee
        ? "Employee By Department"
        : showHire
        ? "Open Position By Department"
        : showsalary
        ? "Salary Distribution By Department"
        : " Training By Department",
      align: "left",
    },
    tooltip: {
      pointFormat: "{series.name}: <b>{point.y}</b>",
    },
    accessibility: {
      point: {
        valueSuffix: "%",
      },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        borderWidth: 2,
        cursor: "pointer",
        dataLabels: {
          enabled: true,
          format: "<b>{point.name}</b><br>{point.y}",
          distance: 20,
        },
      },
    },
    series: [
      {
        enableMouseTracking: false,
        animation: {
          duration: 1000,
        },
        colorByPoint: true,
        data: showEmployee
          ? employeepie
          : showHire
          ? hirepie
          : showsalary
          ? salarypie
          : trainingpie,
      },
    ],
  };

  const optionbar = {
    chart: {
      type: "column",
      backgroundColor: "white",
    },
    title: {
      align: "left",
      text: showEmployee
        ? "Employee By Exprience"
        : showHire
        ? "Application Received By Source"
        : showsalary
        ? "Average Salary By Position"
        : "Number of Participants",
    },
    xAxis: {
      type: "category",
    },
    yAxis: {
      title: {
        text: showEmployee
          ? "no of employee"
          : showHire
          ? "no. of applications"
          : showsalary
          ? "salary in lakh"
          : "participants",
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      series: {
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          format: "{point.y:.1f}%",
        },
      },
    },
    tooltip: {
      headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
      pointFormat:
        '<span style="color:{point.color}">{point.name}</span>: <b>{point.y:.2f}%</b> of total<br/>',
    },
    series: [
      {
        name: "Browsers",
        colorByPoint: true,
        data: showEmployee
          ? employeebar
          : showHire
          ? hirebar
          : showsalary
          ? salarybar
          : trainingbar,
      },
    ],
    drilldown: {
      breadcrumbs: {
        position: {
          align: "right",
        },
      },
    },
  };

  const overtimemainsalary = {
    chart: {
      type: "pie",
    },
    title: {
      text: "Main Salary And Overtime Salary Ratio",
    },
    tooltip: {
      valueSuffix: "%",
    },

    plotOptions: {
      series: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: [
          {
            enabled: true,
            distance: 20,
          },
          {
            enabled: true,
            distance: -40,
            format: "{point.percentage:.1f}%",
            style: {
              fontSize: "1.2em",
              textOutline: "none",
              opacity: 0.7,
            },
            filter: {
              operator: ">",
              property: "percentage",
              value: 10,
            },
          },
        ],
      },
    },
    series: [
      {
        name: "Percentage",
        colorByPoint: true,
        data: [
          {
            name: "main salary",
            y: 55.02,
          },
          {
            name: "overtime",
            y: 1.68,
          },
        ],
      },
    ],
  };

  const trainnghours = {
    chart: {
      type: "column",
      backgroundColor: "white",
    },
    title: {
      align: "left",
      text: "Hours of Training",
    },
    xAxis: {
      type: "category",
    },
    yAxis: {
      title: {
        text: "hours",
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      series: {
        borderWidth: 0,
        dataLabels: {
          enabled: true,
          format: "{point.y}",
        },
      },
    },
    tooltip: {
      headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
      pointFormat:
        '<span style="color:{point.color}">{point.name}</span>: <b>{point.y:.2f}%</b> of total<br/>',
    },
    series: [
      {
        name: "Browsers",
        colorByPoint: true,
        data: [
          {
            name: "jan",
            y: 229,
            drilldown: "jan",
          },
          {
            name: "feb",
            y: 566,
            drilldown: "feb",
          },
          {
            name: "mar",
            y: 345,
            drilldown: "mar",
          },
          {
            name: "apr",
            y: 234,
            drilldown: "apr",
          },
          {
            name: "may",
            y: 542,
            drilldown: "may",
          },
          {
            name: "jun",
            y: 234,
            drilldown: null,
          },
        ],
      },
    ],
    drilldown: {
      breadcrumbs: {
        position: {
          align: "right",
        },
      },
    },
  };

  const productivity = {
    chart: {
      type: "bar",
    },
    title: {
      text: "Productivity Rate By Department",
      align: "left",
    },
    // subtitle: {
    //     text: 'Source: <a ' +
    //         'href="https://en.wikipedia.org/wiki/List_of_continents_and_continental_subregions_by_population"' +
    //         'target="_blank">Wikipedia.org</a>',
    //     align: 'left'
    // },
    xAxis: {
      categories: ["IT", "Sales", "Marketing", "Accounting"],
      title: {
        text: null,
      },
      gridLineWidth: 1,
      lineWidth: 0,
    },
    yAxis: {
      min: 0,
      title: {
        text: "",
        align: "high",
      },
      labels: {
        overflow: "justify",
      },
      gridLineWidth: 0,
    },
    tooltip: {
      valueSuffix: " millions",
    },
    plotOptions: {
      bar: {
        borderRadius: "50%",
        dataLabels: {
          enabled: true,
        },
        groupPadding: 0.1,
      },
    },
    legend: {
      layout: "vertical",
      align: "right",
      verticalAlign: "top",
      x: -20,
      y: -18,
      floating: true,
    },
    credits: {
      enabled: false,
    },
    series: [
      {
        name: "Last Year",
        data: [60, 72, 92, 82],
      },
      {
        name: "Last Three Months",
        data: [81, 84, 74, 72],
      },
      {
        name: "Last Month",
        data: [76, 70, 61, 74],
      },
    ],
  };

  useEffect(() => {
    (function (H) {
      H.seriesTypes.pie.prototype.animate = function (init) {
        const series = this,
          chart = series.chart,
          points = series.points,
          { animation } = series.options,
          { startAngleRad } = series;

        function fanAnimate(point, startAngleRad) {
          const graphic = point.graphic,
            args = point.shapeArgs;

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

  return (
    <div className="pb-2 shadow-lg ">
      <div className="rounded shadow-lg bg-white dark:bg-dark mb-0">
        <div className="flex items-center justify-between md:col-span-3">
          <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
            {heading} dashboard
          </h1>
          <div className="flex flex-wrap w-full md:w-96 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
            <SelectSearch
              options={selectoption}
              onChange={handleDropdownChange}
            />
          </div>
        </div>
      </div>
      {showattendance && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-1">
            <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
              <div className="flex justify-around  bg-white dark:bg-primary dark:bg-opacity-10">
                <MediumTitle text={"employees"} />
                <h2 className="mt-2 flex font-bold text-2xl">5100</h2>
              </div>
              <div className="flex justify-center ">
                <PiUsersThreeFill className="w-24 h-24 " />
              </div>
            </div>
            <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
              <div className="flex justify-around  bg-white dark:bg-primary dark:bg-opacity-10">
                <MediumTitle text={"present"} />
                <h2 className="mt-2 flex font-bold text-2xl">4500</h2>
              </div>
              <div className="flex justify-center">
                <FcBusinessman className="w-24 h-24 " />
              </div>
            </div>
            <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
              <div className="flex justify-around  bg-white dark:bg-primary dark:bg-opacity-10">
                <MediumTitle text={"absent"} />
                <h2 className="mt-2 flex font-bold text-2xl">600</h2>
              </div>
              <div className="flex justify-center">
                <FaThumbsDown className="w-24 h-16 mt-5 " />
              </div>
            </div>
            <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
              <div className="flex justify-around bg-white dark:bg-primary dark:bg-opacity-10">
                <MediumTitle text={"late Comers"} />
                <h2 className="mt-2 flex font-bold text-2xl">4500</h2>
              </div>
              <div className="flex justify-center">
                <FcAlarmClock className="w-24 h-20 mt-2 " />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="mt-3 ">
              <div className="w-full h-96 shadow-signUp ">
                <div className=" border-gray-400 rounded-xl w-full h-full  pb-2">
                  <div className="bg-white dark:bg-dark py-1 rounded-t ">
                    <div className="flex items-center justify-between py-1">
                      <h1 className="px-6 font-bold text-pretty text-lg uppercase">
                        Absentees Last 7 Days
                      </h1>
                    </div>
                  </div>

                  <HighchartsReact
                    highcharts={Highcharts}
                    options={overtimemainsalarye}
                  />
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full h-96 shadow-signUp ">
                <div className=" border-gray-400 rounded-xl w-full h-full  pb-2">
                  <div className="bg-white dark:bg-dark py-1 rounded-t">
                    <div className="flex items-center justify-between py-1">
                      <h1 className="px-6 font-bold text-pretty text-lg uppercase">
                        Absentees-by Month
                      </h1>
                    </div>
                  </div>

                  <HighchartsReact
                    highcharts={Highcharts}
                    options={overtimemainsalarye}
                  />
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full h-96 shadow-signUp ">
                <div className=" border-gray-400 rounded-xl w-full h-full shadow-xl pb-2">
                  <div className="bg-white dark:bg-dark py-1 rounded-t">
                    <div className="flex items-center justify-between py-1">
                      <h1 className="px-6 font-bold text-pretty text-lg uppercase">
                        late Comers - Last 7 Days
                      </h1>
                    </div>
                  </div>

                  <HighchartsReact
                    highcharts={Highcharts}
                    options={overtimemainsalarye}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {allshow && (
        <div>
          {training && (
            <div className="grid grid-cols-12 gap-1 mt-1">
              <div className=" col-span-2  bg-white dark:bg-dark h-28 rounded">
                <div className="text-base font-bold uppercase flex justify-center mt-6">
                  Training Cost (Actual)
                </div>
                <span className="font-bold text-2xl flex justify-center">
                  9200
                </span>
              </div>
              <div className="col-span-2   bg-white dark:bg-dark h-28 rounded">
                <div className="text-base font-bold uppercase flex justify-center mt-6">
                  Training Cost (Budget)
                </div>
                <span className="font-bold text-2xl flex justify-center">
                  10000
                </span>
              </div>
              <div className="col-span-2   bg-white dark:bg-dark h-28 rounded">
                <div className="text-base font-bold uppercase flex justify-center mt-6">
                  Cost Per Participant
                </div>
                <span className="font-bold text-2xl flex justify-center">
                  700
                </span>
              </div>
              <div className="col-span-2   bg-white dark:bg-dark h-28 rounded">
                <div className="text-base font-bold uppercase flex justify-center mt-6">
                  Cost Per Hour
                </div>
                <span className="font-bold text-2xl flex justify-center">
                  200
                </span>
              </div>
              <div className="col-span-2   bg-white dark:bg-dark h-28 rounded">
                <div className="text-base font-bold uppercase flex justify-center mt-6">
                  Completed Training
                </div>
                <span className="font-bold text-2xl flex justify-center">
                  32
                </span>
              </div>
              <div className="col-span-2   bg-white dark:bg-dark h-28 rounded">
                <div className="text-base font-bold uppercase flex justify-center mt-6">
                  Occupancy Rate
                </div>
                <span className="font-bold text-2xl flex justify-center">
                  80%
                </span>
              </div>
            </div>
          )}
          <div className="grid grid-cols-12 gap-1 mt-1">
            <div className="col-span-12 md:col-span-4">
              {showEmployee && (
                <div>
                  {" "}
                  <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
                    <div className="flex items-center justify-between md:col-span-3">
                      <div className="flex">
                        <FcBusinessman className="h-16 w-20" />
                        <FcBusinesswoman className="h-16 w-20 " />
                      </div>
                      <div className="mr-10 text-4xl font-bold">5000</div>
                    </div>
                  </div>
                  <div className="rounded-t bg-white dark:bg-dark mb-0 mt-1">
                    <div className="flex items-center justify-between md:col-span-3">
                      <FcBusinessman className="h-16 w-20 ml-7" />
                      <div className="mr-10 text-4xl font-bold">3200</div>
                    </div>
                  </div>
                  <div className="rounded-t bg-white dark:bg-dark mb-0 mt-1">
                    <div className="flex items-center justify-between md:col-span-3">
                      <FcBusinesswoman className="h-16 w-20 ml-7" />
                      <div className="mr-10 text-4xl font-bold">1800</div>
                    </div>
                  </div>
                  <div className="mt-1">
                    <HighchartsReact
                      highcharts={Highcharts}
                      options={productivity}
                    />
                  </div>
                </div>
              )}
              {showHire && (
                <div>
                  {" "}
                  <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                    <div className="flex items-center justify-between py-2 md:col-span-3">
                      <FcBusinessman className="h-16 w-20" />
                      <div className="mr-10 text-4xl font-bold">65</div>
                    </div>
                  </div>
                  <div className="rounded-t bg-white dark:bg-dark mb-0 mt-1">
                    <div className="flex items-center justify-between py-2 md:col-span-3">
                      <FcBusinesswoman className="h-16 w-20" />
                      <div className="mr-10 text-4xl font-bold">35</div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between py-1 md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            Total Application-
                          </div>
                          <span className="mr-20 font-bold">100</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between py-1 md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            Shortlisted Candidates-
                          </div>
                          <span className="mr-20 font-bold">35</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between py-1 md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            Hired Candidates-
                          </div>
                          <span className="mr-20 font-bold">8</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between py-1 md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            Rejected Candidates-
                          </div>
                          <span className="mr-20 font-bold">65</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between py-1 md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            withdrawal rate-
                          </div>
                          <span className="mr-20 font-bold">20k</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between py-1 md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            Cost Per Hire-
                          </div>
                          <span className="mr-20 font-bold">20k</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {showsalary && (
                <div>
                  <div className="">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark">
                        <div className="flex items-center justify-between  md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            budget-
                          </div>
                          <span className="mr-20 font-bold">100000</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-1">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between  md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2 uppercase">
                            base salary-
                          </div>
                          <span className="mr-20 font-bold">88000</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-1">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2.5 uppercase">
                            bonus-
                          </div>
                          <span className="mr-20 font-bold">8000</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-1 ">
                    <div>
                      <div className="rounded-t bg-white dark:bg-dark mb-0 ">
                        <div className="flex items-center justify-between  md:col-span-3">
                          <div className="mr-10 text-2xl font-bold py-2.5 uppercase">
                            avarage salary-
                          </div>
                          <span className="mr-20 font-bold">300</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-1 ">
                    <HighchartsReact
                      highcharts={Highcharts}
                      options={overtimemainsalary}
                    />
                  </div>
                </div>
              )}
              {training && (
                <div className="">
                  <HighchartsReact
                    highcharts={Highcharts}
                    options={trainnghours}
                  />
                </div>
              )}
            </div>
            <div className="col-span-12 md:col-span-8">
              <div className="grid grid-cols-12 gap-1">
                <div className="col-span-12 md:col-span-6 rounded">
                  <HighchartsReact
                    highcharts={Highcharts}
                    options={optionpie}
                  />
                </div>
                <div className="col-span-12 md:col-span-6 rounded ">
                  <HighchartsReact
                    highcharts={Highcharts}
                    options={optionbar}
                  />
                </div>
                {showEmployee && (
                  <div className="col-span-12  overflow-y-auto ">
                    <div className="rounded bg-white dark:bg-dark">
                      <div className="flex items-center justify-between  md:col-span-3">
                        <h1 className="px-4 font-semibold text-base  ">
                          Employee Salary By Department
                        </h1>
                      </div>
                    </div>
                    <div className="overflow-x-scroll mt-1">
                      <table className="w-full">
                        <thead className="bg-white dark:bg-dark">
                          <tr>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              department
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              jan 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              feb 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              march 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              april 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              may 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              june 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              july 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              aug 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              sep 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              oct 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              nov 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              dec 2023
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {salarytable.map((item, index) => {
                            return (
                              <tr key={index}>
                                <td className="border whitespace-nowrap uppercase bg-white dark:bg-dark">
                                  {item.department}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.jan}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.feb}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.mar}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.apr}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.may}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.jun}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.jul}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.aug}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.sep}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.oct}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.nov}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.dec}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                {showHire && (
                  <div className="col-span-12">
                    <div className="flex bg-white dark:bg-dark justify-between px-6 font-bold text-2xl py-2">
                      <h1>Offer Acceptance Ratio</h1>
                      <div className="">72%</div>
                    </div>
                    <div className="flex bg-white dark:bg-dark justify-between px-6 font-bold text-2xl py-1 mt-2">
                      <h1>Offer Accepted</h1>
                      <div className="">8%</div>
                    </div>
                    <div className="flex bg-white dark:bg-dark justify-between px-6 font-bold text-2xl py-1 mt-2">
                      <h1>Offer Provided</h1>
                      <div className="">11%</div>
                    </div>
                  </div>
                )}
                {showsalary && (
                  <div className="col-span-12 overflow-y-auto ">
                    <div className="rounded bg-white dark:bg-dark mb-0">
                      <div className="flex items-center justify-between  md:col-span-3">
                        <h1 className="px-4 font-semibold text-base">
                          Employee Salary By Department
                        </h1>
                      </div>
                    </div>
                    <div className="overflow-x-scroll mt-1">
                      <table className="w-full">
                        <thead className="bg-white dark:bg-dark">
                          <tr>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              department
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              jan 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              feb 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              march 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              april 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              may 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              june 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              july 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              aug 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              sep 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              oct 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              nov 2023
                            </th>
                            <th className="border whitespace-nowrap px-2 uppercase">
                              dec 2023
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {salarytable.map((item, index) => {
                            return (
                              <tr key={index}>
                                <td className="border whitespace-nowrap uppercase bg-white dark:bg-dark">
                                  {item.department}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.jan}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.feb}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.mar}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.apr}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.may}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.jun}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.jul}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.aug}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.sep}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.oct}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.nov}
                                </td>
                                <td className="border whitespace-nowrap">
                                  {item.dec}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
