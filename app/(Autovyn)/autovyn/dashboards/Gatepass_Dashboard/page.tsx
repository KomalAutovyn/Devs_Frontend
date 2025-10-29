"use client";

import { useEffect, useRef, useState } from "react";
import { Chart, registerables } from "chart.js";
import { Button } from "@/components/ui/button";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import DataTable from "@/components/Templates/reactTable";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import { MdDashboard } from "react-icons/md";
Chart.register(...registerables);
function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
    timerProgressBar: true,
    customClass: {
      container: "side-alert-container",
      popup: `side-alert-${type}`,
      title: "side-alert-title",
      icon: "side-alert-icon",
    },
  });

  Toast.fire({
    icon: type,
    title: message,
  });
}

const GatePassDashboard = () => {
  // Define refs with correct typing for Chart instances
  const user = useCurrentUser();

  const dayComparisonChartRef = useRef<Chart | null>(null);
  const monthComparisonChartRef = useRef<Chart | null>(null);
  const workComparisonChartRef = useRef<Chart | null>(null);
  const averageDurationChartRef = useRef<Chart | null>(null);
  const visitFrequencyChartRef = useRef<Chart | null>(null);
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [MonthAndLocation, setMonthAndLocation] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [outOfStationEmployees, setoutOfStationEmployees] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState<{
    latitude: number;
    longitude: number;
    DateTO: string;
  } | null>({});
  const [selectedLocationview, setselectedLocationview] = useState(false);

  const destroyExistingChart = (
    chartRef: React.MutableRefObject<Chart | null>
  ) => {
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null; // Reset the ref to null after destroying the chart
    }
  };

  // Day-Wise Comparison Chart
  const createDayComparisonChart = (
    dayComparisonChartRef: React.MutableRefObject<Chart | null>,
    labels: string[],
    personalWorkData: number[],
    officialWorkData: number[]
  ) => {
    destroyExistingChart(dayComparisonChartRef);
    const ctx = (
      document.getElementById("dayComparisonChart") as HTMLCanvasElement
    ).getContext("2d");
    if (ctx) {
      dayComparisonChartRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Personal Work",
              data: personalWorkData,
              backgroundColor: "#4A6CF7",
            },
            {
              label: "Official Work",
              data: officialWorkData,
              backgroundColor: "#FBB040",
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }
  };

  // Month-Wise Comparison Chart
  const createMonthComparisonChart = (
    monthComparisonChartRef: React.MutableRefObject<Chart | null>,
    labels: string[],
    personalWorkData: number[],
    officialWorkData: number[],
    monthBeforeprev: number[]
  ) => {
    destroyExistingChart(monthComparisonChartRef);
    const ctx = (
      document.getElementById("monthComparisonChart") as HTMLCanvasElement
    ).getContext("2d");
    if (ctx) {
      monthComparisonChartRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Last 2nd Month",
              data: monthBeforeprev,
              backgroundColor: "#7BAFD4", // Darker Light Blue
              borderColor: "#7BAFD4", // Darker Light Blue
              fill: false,
            },
            {
              label: "Previous Month",
              data: officialWorkData,
              backgroundColor: "#6FA3C6", // Slightly Different Darker Light Blue
              borderColor: "#6FA3C6", // Slightly Different Darker Light Blue
              fill: false,
            },
            {
              label: "Current Month",
              data: personalWorkData,
              backgroundColor: "#FFC300", // Darker Light Gold
              borderColor: "#FFC300", // Darker Light Gold
              fill: false,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }
  };
  const columns = [
    {
      Header: "Request Date",
      accessor: "Date",
      width: 20,
    },
    {
      Header: "Emp. Code",
      accessor: "EMPCODE",
      width: 10,
    },
    {
      Header: "Employee",
      accessor: "EmployeeName",
      width: 20,
    },
    {
      Header: "Designation",
      accessor: "Designation",
      width: 10,
    },
    {
      Header: "Location",
      accessor: "Location",
      width: 10,
    },
    // {
    //   Header: "Duration",
    //   accessor: "Duration",
    //   width: 10,
    // },
    {
      Header: "Out Time",
      accessor: "Out Time",
      width: 10,
    },
    {
      Header: "In Time",
      accessor: "In Time",
      width: 10,
    },
    {
      Header: "Reason",
      accessor: "REASON",
      width: 10,
    },
    {
      Header: "Last Location",
      accessor: "location",
      Cell: ({ row }) => {
        const { LATITUDE, LONGITUDE, DateTO } = row.original;

        return LATITUDE ? (
          <button
            className="bg-primary text-white px-4 py-1 rounded hover:bg-opacity-60"
            onClick={() => handleLocationClick(LATITUDE, LONGITUDE, DateTO)}
          >
            View Last Location
          </button>
        ) : (
          <></>
        );
      },
      width: 10,
    },
  ];
  // Personal vs Official Time Comparison Chart (Pie)
  const createWorkComparisonChart = (
    workComparisonChartRef: React.MutableRefObject<Chart | null>,
    labels: string[], // Array of day labels
    personalWorkData: number[], // Array of personal work data
    officialWorkData: number[] // Array of official work data
  ) => {
    destroyExistingChart(workComparisonChartRef);
    const ctx = (
      document.getElementById("workComparisonChart") as HTMLCanvasElement
    ).getContext("2d");
    if (ctx) {
      workComparisonChartRef.current = new Chart(ctx, {
        type: "line",
        data: {
          labels, // Days of the month
          datasets: [
            {
              label: "Personal Work",
              data: personalWorkData,
              backgroundColor: "rgba(74, 108, 247, 0.5)", // Lightened for visibility
              borderColor: "#4A6CF7",
              fill: false,
            },
            {
              label: "Official Work",
              data: officialWorkData,
              backgroundColor: "rgba(251, 176, 64, 0.5)", // Lightened for visibility
              borderColor: "#FBB040",
              fill: false,
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }
  };

  // Average Duration of Out-Station Visits Chart
  const createAverageDurationChart = (
    averageDurationChartRef: React.MutableRefObject<Chart | null>,
    personalWorkDuration: number,
    officialWorkDuration: number
  ) => {
    destroyExistingChart(averageDurationChartRef);
    const ctx = (
      document.getElementById("averageDurationChart") as HTMLCanvasElement
    ).getContext("2d");
    if (ctx) {
      averageDurationChartRef.current = new Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Personal Work", "Official Work"],
          datasets: [
            {
              label: "Hours",
              data: [personalWorkDuration, officialWorkDuration],
              backgroundColor: ["#4A6CF7", "#FBB040"],
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    }
  };

  // Frequency of Out-Station Visits Chart
  const createVisitFrequencyChart = (
    visitFrequencyChartRef: React.MutableRefObject<Chart | null>,
    labels: string[],
    personalWorkData: number[],
    officialWorkData: number[]
  ) => {
    // Destroy existing chart to avoid memory leaks
    destroyExistingChart(visitFrequencyChartRef);

    // Get the context of the canvas element
    const ctx = (
      document.getElementById("visitFrequencyChart") as HTMLCanvasElement
    ).getContext("2d");
    if (ctx) {
      visitFrequencyChartRef.current = new Chart(ctx, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Personal Work",
              data: personalWorkData,
              backgroundColor: "rgba(74, 108, 247, 0.2)", // Light background for area fill
              borderColor: "#4A6CF7", // Border color for the line
              fill: true, // Fill under the line
              tension: 0.3, // Smooth the line
            },
            {
              label: "Official Work",
              data: officialWorkData,
              backgroundColor: "rgba(251, 176, 64, 0.2)", // Light background for area fill
              borderColor: "#FBB040", // Border color for the line
              fill: true, // Fill under the line
              tension: 0.3, // Smooth the line
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: true, // Show legend
              position: "top", // Position of the legend
            },
            tooltip: {
              mode: "index", // Tooltip mode
              intersect: false, // Show tooltips for all datasets
            },
          },
          scales: {
            x: {
              title: {
                display: true,
                text: "Month", // Title for the x-axis
              },
            },
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: "Count", // Title for the y-axis
              },
            },
          },
        },
      });
    }
  };

  // Call this function with the data provided

  // useEffect(() => {
  //   // Example data you can pass dynamically
  //   createDayComparisonChart(dayComparisonChartRef, ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"], [3, 5, 2, 4, 6], [1, 2, 1, 3, 2]);
  //   // createMonthComparisonChart(monthComparisonChartRef, ["January", "February", "March", "April", "May"], [12, 15, 10, 18, 20], [8, 10, 6, 12, 14]);
  //   // createWorkComparisonChart(workComparisonChartRef, 60, 40);
  //   createAverageDurationChart(averageDurationChartRef, 5, 3);
  //   createVisitFrequencyChart(visitFrequencyChartRef, ["Week 1", "Week 2", "Week 3", "Week 4"], [3, 4, 2, 5], [2, 3, 1, 4]);

  //   // Clean up chart instances on unmount
  //   return () => {
  //     if (dayComparisonChartRef.current) dayComparisonChartRef.current.destroy();
  //     if (monthComparisonChartRef.current) monthComparisonChartRef.current.destroy();
  //     if (workComparisonChartRef.current) workComparisonChartRef.current.destroy();
  //     if (averageDurationChartRef.current) averageDurationChartRef.current.destroy();
  //     if (visitFrequencyChartRef.current) visitFrequencyChartRef.current.destroy();
  //   };
  // }, []);

  const handleButtonClick = async () => {
    try {
      setisLoadingonpage(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/GatePassDashboard`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status == 200) {
        setisLoadingonpage(false);
      }
      console.log(response);
      setMonthAndLocation(response.data.TopBar);

      const labels = response.data.MonthAndLocation?.slice(0, 10).map(
        (item) => item.Location
      );
      const currentMonthData = response.data.MonthAndLocation.map(
        (item) => item.CurrentMonthGatepass
      );
      const previousMonthData = response.data.MonthAndLocation.map(
        (item) => item.PreviousMonthGatepass
      );
      const monthBeforeprev = response.data.MonthAndLocation.map(
        (item) => item.MonthBeforePreviousMonthGatepass
      );
      createMonthComparisonChart(
        monthComparisonChartRef,
        labels,
        currentMonthData,
        previousMonthData,
        monthBeforeprev
      );

      const labels2 = response.data.personalAndOffical.map(
        (item) => item.CurrentMonthName
      );
      const personalWorkData = response.data.personalAndOffical.map(
        (item) => item.Personal
      );
      const officialWorkData = response.data.personalAndOffical.map(
        (item) => item.official
      );

      // Create the chart with dynamic data
      createVisitFrequencyChart(
        visitFrequencyChartRef,
        labels2,
        personalWorkData,
        officialWorkData
      );
      const labelsdaywiseChart = response.data.daywiseChart.map(
        (item) => item.RequestDate
      );
      const personalWorkDatadaywiseChart = response.data.daywiseChart.map(
        (item) => item.PersonalCount
      );
      const officialWorkDatadaywiseChart = response.data.daywiseChart.map(
        (item) => item.OfficialCount
      );

      // Create the chart
      createWorkComparisonChart(
        workComparisonChartRef,
        labelsdaywiseChart,
        personalWorkDatadaywiseChart,
        officialWorkDatadaywiseChart
      );

      showSideAlert(response.data.Message, "success");
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);

      console.error("Error uploading file:", error);
    }
  };

  const handleLocationClick = (latitude, longitude, DateTO) => {
    setSelectedLocation({ latitude, longitude, DateTO });
    setselectedLocationview(true);
  };
  const handleButtoneyeClick = async (type) => {
    setisLoadingonpage(true); // Show loader
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/GatePassDashboardEmployee`,
        { type: type },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status == 200) {
        setisLoadingonpage(false);
      }
      setoutOfStationEmployees(response.data.Result);
    } finally {
      setShowTable(true); // Show table after data is fetched
      setisLoadingonpage(false); // Hide loader after data is fetched
    }
  };

  return (
    <div className="min-h-screen rounded-lg p-2 dark:text-white text-black">
      <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
        <div className="flex items-center justify-between">
          {/* Left side */}
          <div className="flex items-center">
            <MdDashboard size={24} className="dark:text-white" />
            <MediumTitle text={"Gatepass Dashboard"} />
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Button variant={"save"} onClick={handleButtonClick}>
              Show
            </Button>
            <Button variant={"print"} onClick={() => history.back()}>
              Back
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 mt-4">
        <div className="col-span-12 grid grid-cols-12 gap-4">
          <div className="text-black lg:col-span-3 col-span-6 md:col-span-3 dark:text-white bg-white dark:bg-dark shadow-lg rounded-lg p-4 relative">
            <h2 className="text-lg font-semibold">Employees Checked-Out</h2>
            <p className="text-2xl font-semibold mt-2">
              {MonthAndLocation.EmployeesCurrentlyOut}
            </p>
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
              onClick={() => {
                handleButtoneyeClick(1);
              }} // Show table and loader on button click
            >
              👁️
            </button>
          </div>
          <div className="text-black lg:col-span-3 col-span-6 md:col-span-3 dark:text-white bg-white dark:bg-dark shadow-lg rounded-lg p-4 relative">
            <h2 className="text-lg font-semibold">
              Approved but not Checked-Out
            </h2>
            <p className="text-2xl font-semibold mt-2">
              {MonthAndLocation.ActionNotTaken}
            </p>
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
              onClick={() => {
                handleButtoneyeClick(2);
              }} // Show table on eye click
            >
              👁️
            </button>
          </div>
          <div className="text-black lg:col-span-3 col-span-6 md:col-span-3 dark:text-white bg-white dark:bg-dark shadow-lg rounded-lg p-4 relative">
            <h2 className="text-lg font-semibold">Todays personal gatepass</h2>
            <p className="text-2xl font-semibold mt-2">
              {MonthAndLocation.NoReturn}
            </p>
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
              onClick={() => {
                handleButtoneyeClick(3);
              }} // Show table on eye click
            >
              👁️
            </button>
          </div>
          <div className="text-black lg:col-span-3 col-span-6 md:col-span-3 dark:text-white bg-white dark:bg-dark shadow-lg rounded-lg p-4 relative">
            <h2 className="text-lg font-semibold">Total Gatepass</h2>
            <p className="text-2xl font-semibold mt-2">
              {MonthAndLocation.TotalApproved}
            </p>
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
              onClick={() => {
                handleButtoneyeClick(4);
              }} // Show table on eye click
            >
              👁️
            </button>
          </div>
        </div>

        {/* Loader */}
        <div
          className={`transition-all duration-500 col-span-12 ${
            isLoadingonpage ? "h-16" : "h-0 mt-[-32px]"
          }`}
        >
          {isLoadingonpage && (
            <div className="w-full col-span-12 flex justify-center items-center">
              <div className="loader w-16 h-16 border-4 border-t-4 border-t-primary border-gray-200 rounded-full animate-spin"></div>
            </div>
          )}
        </div>

        {/* Table */}
        {!isLoadingonpage && showTable && (
          <div
            className={`col-span-12 relative transition-opacity duration-500 ease-in ${
              showTable ? "opacity-100 h-full" : "opacity-0 h-0"
            }`}
          >
            <button
              className="absolute top-2 left-2 bg-grey text-white px-4 py-1 rounded-full hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300 shadow-lg"
              onClick={() => {
                setisLoadingonpage(false);
                setShowTable(false);
              }}
            >
              Hide
            </button>

            <DataTable
              columns={columns}
              data={outOfStationEmployees}
              selectValue="UTD"
              height="350px"
              texta="Approve"
              textr="Reject"
              showRejectButton={true}
            />
          </div>
        )}

        {/* Location Modal */}
        <Dialog
          open={selectedLocationview}
          onOpenChange={setselectedLocationview}
        >
          <DialogContent className="w-full max-w-screen-xl xs:h-[550px] p-5">
            <DialogHeader>
              <DialogTitle>Details</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                {selectedLocation.DateTO}
                <iframe
                  title="Google Maps"
                  width="100%"
                  height="400px"
                  loading="lazy"
                  src={`https://www.google.com/maps?q=${selectedLocation.latitude},${selectedLocation.longitude}&hl=es;z=14&output=embed`}
                />
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
      {/* Day-Wise Comparison */}
      <div className="grid grid-cols-12 gap-4 mt-4">
        {/* Personal vs Official Time Comparison */}
        <div className="lg:col-span-6 col-span-12 bg-white dark:bg-dark p-4 rounded-lg ">
          <h2 className="text-2xl mb-4 font-semibold ">
            Personal / Official (Day wise)
          </h2>
          <canvas id="workComparisonChart" height="100"></canvas>
        </div>
        {/* Month-Wise Comparison */}
        <div className="lg:col-span-6 col-span-12 bg-white dark:bg-dark p-4 rounded-lg ">
          <h2 className="text-2xl mb-4 font-semibold ">
            Location wise Comparison
          </h2>
          <canvas
            id="monthComparisonChart"
            className="text-white"
            height="100"
          ></canvas>
        </div>
        {/* Frequency of Out-Station Visits */}
        <div className="lg:col-span-6 col-span-12 bg-white dark:bg-dark p-4 rounded-lg ">
          <h2 className="text-2xl mb-4 font-semibold ">
            Personal / Official (Month wise)
          </h2>
          <canvas id="visitFrequencyChart" height="100"></canvas>
        </div>

        <div className="lg:col-span-6 col-span-12 bg-white dark:bg-dark p-4 rounded-lg ">
          <h2 className="text-2xl mb-4 font-semibold ">Day-Wise Comparison</h2>
          <canvas id="dayComparisonChart" className="" height="100"></canvas>
        </div>

        {/* Average Duration of Out-Station Visits */}
        <div className="lg:col-span-6 col-span-12 bg-white dark:bg-dark p-4 rounded-lg ">
          <h2 className="text-2xl mb-4 font-semibold ">
            Average Duration of Out-Station Visits
          </h2>
          <canvas id="averageDurationChart" height="100"></canvas>
        </div>
      </div>
    </div>
  );
};

export default GatePassDashboard;
