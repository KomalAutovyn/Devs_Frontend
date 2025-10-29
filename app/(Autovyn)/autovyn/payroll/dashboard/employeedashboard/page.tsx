import React from "react";

const Hi = () => {
  return <div></div>;
};

export default Hi;

// "use client";
// import { useEffect } from "react";

// import HighchartsReact from "highcharts-react-official";
// import Highcharts2 from "highcharts";

// import Highcharts from "highcharts";
// import Highcharts3D from "highcharts/highcharts-3d"; // Import 3D module
// import HC_exporting from "highcharts/modules/exporting";
// import { FaUserCircle } from "react-icons/fa";
// import "react-responsive-datepicker/dist/index.css";

// import { Calendar, momentLocalizer } from "react-big-calendar";
// import moment from "moment"; // Import moment
// import "react-big-calendar/lib/css/react-big-calendar.css";

// const localizer = momentLocalizer(moment);

// const today = new Date();
// const tomorrow = new Date(today);
// tomorrow.setDate(today.getDate() + 1);

// const events = [
//   {
//     title: "Event 1",
//     start: today,
//     end: new Date(today.setHours(today.getHours() + 1)),
//   },
//   {
//     title: "Event 2",
//     start: tomorrow,
//     end: new Date(tomorrow.setHours(tomorrow.getHours() + 1)),
//   },
// ];

// HC_exporting(Highcharts);
// Highcharts3D(Highcharts);

// export default function Page() {
//   const op = {
//     chart: {
//       type: "column",
//       options3d: {
//         enabled: true,
//         alpha: 15,
//         beta: 15,
//         depth: 50,
//         viewDistance: 25,
//       },
//     },
//     xAxis: {
//       categories: [
//         "October",
//         "September",
//         "August",
//         "July",
//         "June",
//         "May",
//         "April",
//         "March",
//         "February",
//         "January",
//       ],
//     },
//     yAxis: {
//       title: {
//         enabled: false,
//       },
//     },
//     tooltip: {
//       headerFormat: "<b>{point.key}</b><br>",
//       pointFormat: "Cars sold: {point.y}",
//     },
//     title: {
//       text: "Employee ",
//       align: "left",
//     },
//     subtitle: {
//       text:
//         "Source: " +
//         '<a href="https://ofv.no/registreringsstatistikk"' +
//         'target="_blank">OFV</a>',
//       align: "left",
//     },
//     legend: {
//       enabled: false,
//     },
//     plotOptions: {
//       column: {
//         depth: 25,
//       },
//     },
//     series: [
//       {
//         data: [95, 80, 75, 65, 55, 45, 40, 30, 20, 10],
//         colorByPoint: true,
//       },
//     ],
//   };

//   useEffect(() => {
//     (function (H) {
//       H.seriesTypes.pie.prototype.animate = function (init) {
//         const series = this;
//         const chart = series.chart;
//         const points = series.points;
//         const { animation } = series.options;
//         const { startAngleRad } = series;

//         function fanAnimate(point, startAngleRad) {
//           const graphic = point.graphic;
//           const args = point.shapeArgs;

//           if (graphic && args) {
//             graphic
//               // Set inital animation values
//               .attr({
//                 start: startAngleRad,
//                 end: startAngleRad,
//                 opacity: 1,
//               })
//               // Animate to the final position
//               .animate(
//                 {
//                   start: args.start,
//                   end: args.end,
//                 },
//                 {
//                   duration: animation.duration / points.length,
//                 },
//                 function () {
//                   if (points[point.index + 1]) {
//                     fanAnimate(points[point.index + 1], args.end);
//                   }

//                   if (point.index == series.points.length - 1) {
//                     series.dataLabelsGroup.animate(
//                       {
//                         opacity: 1,
//                       },
//                       void 0,
//                       function () {
//                         points?.forEach((point) => {
//                           point.opacity = 1;
//                         });
//                         series.update(
//                           {
//                             enableMouseTracking: true,
//                           },
//                           false
//                         );
//                         chart.update({
//                           plotOptions: {
//                             pie: {
//                               innerSize: "40%",
//                               borderRadius: 8,
//                             },
//                           },
//                         });
//                       }
//                     );
//                   }
//                 }
//               );
//           }
//         }

//         if (init) {
//           points.forEach((point) => {
//             point.opacity = 0;
//           });
//         } else {
//           fanAnimate(points[0], startAngleRad);
//         }
//       };
//     })(Highcharts2);
//   }, []);

//   return (
//     <>
//       <div>
//         <div>
//           <div className="grid grid-cols-12">
//             <div className="col-span-12">
//               <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 h-12">
//                 <div className="flex items-center justify-between py-1 md:col-span-3  ">
//                   <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
//                     EMPLOYEE DESBOARD
//                   </h1>
//                   <div className="flex flex-wrap gap-6 col-span-12 md:col-span-6 lg:col-span-3  font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
//                     <p>Employee Name</p>
//                     <div className="flex justify-center">
//                       <FaUserCircle className="w-14 h-9 hover:scale-150" />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className=" grid grid-cols-12 mt-1 gap-3">
//             <div className="col-span-3 sm:col-span-6 md:col-span-2 lg:col-span-3">
//               <div className="">
//                 <div className="rounded-t bg-white dark:bg-dark mb-0 h-10 ">
//                   <div className="flex items-center justify-between">
//                     <div className="font-bold text-pretty sm:text-sm md:text-sm lg:text-xl p-1">
//                       Employee Name
//                     </div>
//                     <span className="mr-3 font-bold sm:text-sm md:text-lg ">
//                       Rakesh kumar
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="col-span-3">
//               <div className="">
//                 <div>
//                   <div className="rounded-t bg-white dark:bg-dark mb-0 h-10 ">
//                     <div className="flex items-center justify-between  md:col-span-3 p-1">
//                       <div className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl p-1">
//                         Salary
//                       </div>
//                       <span className="mr-3 font-bold  sm:text-sm md:text-lg">
//                         40000
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="col-span-3">
//               <div className="">
//                 <div>
//                   <div className="rounded-t bg-white dark:bg-dark mb-0 h-10 ">
//                     <div className="flex items-center justify-between  md:col-span-3 p-1">
//                       <div className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl p-1">
//                         Joining Date
//                       </div>
//                       <span className="mr-1 font-bold  sm:text-sm md:text-lg">
//                         21/03/2024
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="col-span-3">
//               <div className="">
//                 <div>
//                   <div className="rounded-t bg-white dark:bg-dark mb-0 h-10 ">
//                     <div className="flex items-center justify-between  md:col-span-3 p-1">
//                       <div className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl p-1">
//                         Average Attendance
//                       </div>
//                       <span className="mr-1 font-bold  sm:text-sm md:text-lg">
//                         21
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="col-span-12 md:col-span-8">
//               <div className="">
//                 <div className="w-full h-full shadow-signUp ">
//                   <div className=" border-gray-400  w-full h-full shadow-xl pb-2 bg-white dark:bg-dark rounded-lg p-1 ">
//                     <div className="bg-white dark:bg-dark py-1 rounded-lg  ">
//                       <div className="flex items-center justify-between ">
//                         <h1 className="px-6 font-bold text-pretty text-lg uppercase"></h1>
//                       </div>
//                     </div>

//                     <Calendar
//                       localizer={localizer}
//                       events={events}
//                       startAccessor="start"
//                       endAccessor="end"
//                       style={{ height: "500px" }}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="col-span-12 md:col-span-4">
//               <div className="">
//                 <div className="w-full h-[520px] shadow-signUp rounded-lg">
//                   <div className=" border-gray-400  w-full h-full shadow-xl pb-2">
//                     <div className="bg-white dark:bg-dark py-1 rounded-lg ">
//                       <div className="flex items-center justify-between py-1">
//                         <h1 className="px-6 font-bold text-pretty text-lg uppercase">
//                           Average Attendans by-1 year
//                         </h1>
//                       </div>
//                     </div>
//                     <HighchartsReact highcharts={Highcharts} options={op} />
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
