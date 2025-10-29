"use client";

import MediumTitle from "@/components/atoms/MediumTitle";
import { useEffect } from "react";
import Highcharts1 from "highcharts";
import Highcharts2 from "highcharts";
import Highcharts3 from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { PiUsersThreeFill } from "react-icons/pi";
import { FcBusinessman } from "react-icons/fc";
import { FaThumbsDown } from "react-icons/fa";
import { FcAlarmClock } from "react-icons/fc";

export default function Page() {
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
              // Set inital animation values
              .attr({
                start: startAngleRad,
                end: startAngleRad,
                opacity: 1,
              })
              // Animate to the final position
              .animate(
                {
                  start: args.start,
                  end: args.end,
                },
                {
                  duration: animation.duration / points.length,
                },
                function () {
                  // On complete, start animating the next point
                  if (points[point.index + 1]) {
                    fanAnimate(points[point.index + 1], args.end);
                  }
                  // On the last point, fade in the data labels, then
                  // apply the inner size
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
          // Hide points on init
          points.forEach((point) => {
            point.opacity = 0;
          });
        } else {
          fanAnimate(points[0], startAngleRad);
        }
      };
    })(Highcharts1);
  }, []);

  const options1 = {
    chart: {
      type: "pie",
    },

    tooltip: {
      pointFormat: "{series.name}: <b>{point.percentage:.1f}%</b>",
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
          format: `<b>{point.name}</b><br>{point.y}`,
          distance: 20,
        },
      },
    },
    series: [
      {
        // Disable mouse tracking on load, enable after custom animation
        enableMouseTracking: false,
        animation: {
          duration: 2000,
        },
        colorByPoint: true,
        data: [
          {
            name: "Dec",
            y: 31,
          },
          {
            name: "Dec",
            y: 28,
          },
          {
            name: "jan",
            y: 13,
          },
          {
            name: "mar",
            y: 20,
          },
          {
            name: "mar",
            y: 25,
          },
        ],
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
              // Set inital animation values
              .attr({
                start: startAngleRad,
                end: startAngleRad,
                opacity: 1,
              })
              // Animate to the final position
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
    })(Highcharts2);
  }, []);

  const options2 = {
    chart: {
      type: "pie",
    },

    tooltip: {
      pointFormat: "{series.name}: <b>{point.percentage:.1f}%</b>",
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
          format: `<b>{point.name}</b><br>{point.y}`,
          distance: 20,
        },
      },
    },
    series: [
      {
        // Disable mouse tracking on load, enable after custom animation
        enableMouseTracking: false,
        animation: {
          duration: 2000,
        },
        colorByPoint: true,
        data: [
          {
            name: "Mar",
            y: 21,
          },
          {
            name: "Jan",
            y: 18,
          },
          {
            name: "Feb",
            y: 20,
          },
        ],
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
                  // On the last point, fade in the data labels, then
                  // apply the inner size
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
          // Hide points on init
          points.forEach((point) => {
            point.opacity = 0;
          });
        } else {
          fanAnimate(points[0], startAngleRad);
        }
      };
    })(Highcharts3);
  }, []);

  const options = {
    chart: {
      type: "pie",
    },

    tooltip: {
      pointFormat: "{series.name}: <b>{point.percentage:.1f}%</b>",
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
        // Disable mouse tracking on load, enable after custom animation
        enableMouseTracking: false,
        animation: {
          duration: 2000,
        },
        colorByPoint: true,
        data: [
          {
            name: "Dec",
            y: 21,
          },
          {
            name: "Jan",
            y: 3,
          },
          {
            name: "Fab",
            y: 20,
          },
          {
            name: "Dec",
            y: 14,
          },
          {
            name: "Dec",
            y: 25,
          },
        ],
      },
    ],
  };

  return (
    <>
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
                {/* Render canvas */}
                <HighchartsReact highcharts={Highcharts1} options={options1} />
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
                {/* Render canvas */}
                <HighchartsReact highcharts={Highcharts2} options={options2} />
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
                {/* Render canvas */}
                <HighchartsReact highcharts={Highcharts3} options={options} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

//  <div>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-1">
//           <div className="w-full shadow-lg rounded h-40 bg-white">
//             <div className="flex justify-around">
//               <MediumTitle text={'employees'} />
//               <h2 className="mt-2 flex font-bold text-2xl">5100</h2>
//             </div>
//             <div className="flex justify-center">
//               <ImageA src="/attendancedashboard1.png" className="w-32 h-28" />
//             </div>
//           </div>
//           <div className="w-full shadow-lg rounded h-40 bg-white">
//             <div className="flex justify-around">
//               <MediumTitle text={'present'} />
//               <h2 className="mt-2 flex font-bold text-2xl">4500</h2>
//             </div>
//             <div className="flex justify-center">
//               <ImageA src="/attendancedashboard3.png" className="w-32 h-28" />
//             </div>
//           </div>
//           <div className="w-full shadow-lg rounded h-40 bg-white">
//             <div className="flex justify-around">
//               <MediumTitle text={'absent'} />
//               <h2 className="mt-2 flex font-bold text-2xl">600</h2>
//             </div>
//             <div className="flex justify-center">
//               <ImageA src="/attendancedashboard4.png" className="w-32 h-28" />
//             </div>
//           </div>
//           <div className="w-full shadow-lg rounded h-40 bg-white">
//             <div className="flex justify-around">
//               <MediumTitle text={'late corners'} />
//               <h2 className="mt-2 flex font-bold text-2xl">4500</h2>
//             </div>
//             <div className="flex justify-center">
//               <ImageA src="/attendancedashboard5.png" className="w-32 h-28" />
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           <div className="mt-3">
//             <div className="w-full h-96">
//               <div className="border border-gray-400 rounded-xl w-full h-full shadow-xl pb-2">
//                 <div className="bg-white dark:bg-dark py-1 rounded-t">
//                   <div className="flex items-center justify-between py-1">
//                     <h1 className="px-6 font-bold text-pretty text-lg uppercase">
//                       Absentees Last 7 Days
//                     </h1>
//                   </div>
//                 </div>
//                 {/* Render canvas */}
//                 <HighchartsReact highcharts={Highcharts1} options={options1} />
//               </div>
//             </div>
//           </div>
//           <div className="mt-3">
//             <div className="w-full h-96">
//               <div className="border border-gray-400 rounded-xl w-full h-full shadow-xl pb-2">
//                 <div className="bg-white dark:bg-dark py-1 rounded-t">
//                   <div className="flex items-center justify-between py-1">
//                     <h1 className="px-6 font-bold text-pretty text-lg uppercase">
//                       Absentees-by Month
//                     </h1>
//                   </div>
//                 </div>
//                 {/* Render canvas */}
//                 <HighchartsReact highcharts={Highcharts2} options={options2} />
//               </div>
//             </div>
//           </div>
//           <div className="mt-3">
//             <div className="w-full">
//               <div className="border border-gray-400 rounded-xl w-full h-full shadow-xl pb-2">
//                 <div className="bg-white dark:bg-dark py-1 rounded-t">
//                   <div className="flex items-center justify-between py-1">
//                     <h1 className="px-6 font-bold text-pretty text-lg uppercase">
//                       Late corners - Last 7 Days
//                     </h1>
//                   </div>
//                 </div>
//                 {/* Render canvas */}
//                 <HighchartsReact highcharts={Highcharts3} options={options} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

// <div >
//         <div className='dark:bg-primary dark:bg-opacity-10'>
//           <div className="grid grid-cols-12 gap-3 mt-1">
//             <div className="col-span-2 w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
//               <div className=" flex justify-around">
//                 <MediumTitle text={'employees'} />
//                 <h2 className="mt-2 flex font-bold text-2xl ">5100</h2>
//               </div>
//               <div className="  ">
//                 <div className="flex  justify-center   ">
//                   <ImageA
//                     src="/attendancedashboard1.png"
//                     className="w-32 h-28"
//                   />
//                 </div>
//               </div>
//             </div>
//             <div className="col-span-2 w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
//               <div className="flex justify-around">
//                 <MediumTitle text={'present'} />
//                 <h2 className="mt-2 flex font-bold text-2xl ">4500</h2>
//               </div>
//               <div className="flex  justify-center ">
//                 <ImageA
//                   src="/attendancedashboard3.png"
//                   className="w-24 h-24"
//                 />
//               </div>
//             </div>
//             <div className="col-span-2 w-full shadow-lg rounded h-40 bg-white dark:bg-primary dark:bg-opacity-10">
//               <div className="flex justify-around">
//                 <MediumTitle text={'absent'} />
//                 <h2 className="mt-2 flex font-bold text-2xl ">600</h2>
//               </div>
//               <div className="flex  justify-center ">
//                 <ImageA
//                   src="/attendancedashboard4.png"
//                   className="w-24 h-24 "
//                 />
//               </div>
//             </div>
//             <div className="col-span-2 w-full shadow-lg rounded h-40 bg-white dark:bg-primary dark:bg-opacity-10">
//               <div className="flex justify-around">
//                 <MediumTitle text={'late corners'} />
//                 <h2 className="mt-2 flex font-bold text-2xl ">4500</h2>
//               </div>
//               <div className="flex  justify-center ">
//                 <ImageA
//                   src="/attendancedashboard5.png"
//                   className="w-24 h-24"
//                 />
//               </div>
//             </div>
//             <div className="col-span-2 w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
//               <div className="text-center">
//                 <MediumTitle text={'employees'} />
//               </div>
//             </div>
//             <div className="col-span-2 w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
//               <div className="text-center">
//                 <MediumTitle text={'employees'} />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-12 gap-2">
//           <div className="col-span-4 mt-2">
//             <div className="w-full h-full">
//               <div className="border border-gray-400 pt-0 rounded-xl w-full h-fit my-auto shadow-xl pb-2">
//                 <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
//                   <div className="flex items-center justify-between py-1 md:col-span-3">
//                     <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
//                       Absentees Last 7 Day
//                     </h1>
//                   </div>
//                 </div>
//                 {/* Render canvas */}
//                 <HighchartsReact highcharts={Highcharts1} options={options1} />
//               </div>
//             </div>
//           </div>
//           <div className="col-span-4 mt-2 gap-2">
//             <div className="w-full h-full">
//               <div className="border border-gray-400 pt-0 rounded-xl w-full h-fit my-auto shadow-xl pb-2">
//                 <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
//                   <div className="flex items-center justify-between py-1 md:col-span-3">
//                     <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
//                       Absentees-by Month
//                     </h1>
//                   </div>
//                 </div>
//                 {/* Render canvas */}
//                 <HighchartsReact highcharts={Highcharts2} options={options2} />
//               </div>
//             </div>
//           </div>
//           <div className="col-span-4 mt-2 gap-2">
//             <div className="w-full h-full  ">
//               <div className="border border-gray-400 pt-0 rounded-xl w-full h-fit my-auto shadow-xl pb-2 ">
//                 <div className="rounded-t bg-white dark:bg-dark mb-0 py-1">
//                   <div className="flex items-center justify-between py-1 md:col-span-3">
//                     <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
//                       Late corners-Last 7day
//                     </h1>
//                   </div>
//                 </div>
//                 {/* Render canvas */}
//                 <HighchartsReact highcharts={Highcharts3} options={options}  />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
