"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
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
  LuTvMinimal,
  LuFileCheck2,
  LuFileClock,
} from "react-icons/lu";
import { FaClipboardCheck, FaLockOpen } from "react-icons/fa";
import { LuLayers } from "react-icons/lu";
import { LuSearchSlash } from "react-icons/lu";
import { LuCalendarCheck2 } from "react-icons/lu";
import { FiMinus } from "react-icons/fi";
import { LuUserCheck } from "react-icons/lu";
import { LuX } from "react-icons/lu";
import { Button } from "@/components/ui/button";
import VariablePieChart from "./chartcard";
import ChartCardBar2 from "./chardcard2";
import Chardcard4 from "./chardcard4";
// import ThreeDColumnChart from "./chardcard1";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import DataTable from "@/components/Templates/reactTable";

import dynamic from "next/dynamic";

// Prevent SSR for chart only
const ThreeDColumnChart = dynamic(
  () => import("./chardcard1"),
  { ssr: false }
);


interface DashboardData {
  totalEnquiry: number | null;
  openEnquiry: number | null;
  bookedEnquiry: number | null;
  allotedEnquiry: number | null;
  deliveredEnquiry: number | null;
  lostEnquiry: number | null;
  cancelledEnquiry: number | null;
  invoicedEnquiry: number | null;
};

const initialDashboardData: DashboardData = {
  totalEnquiry: null,
  openEnquiry: null,
  bookedEnquiry: null,
  allotedEnquiry: null,
  deliveredEnquiry: null,
  lostEnquiry: null,
  cancelledEnquiry: null,
  invoicedEnquiry: null,
};

export default function App() {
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

  const sampleData = [
    { name: "Spain", y: 505992, z: 95 },
    { name: "France", y: 551695, z: 118 },
    { name: "Poland", y: 312679, z: 131 },
    { name: "Czech Republic", y: 78865, z: 136 },
    { name: "Italy", y: 301336, z: 198 },
    { name: "Switzerland", y: 41284, z: 224 },
    { name: "Germany", y: 357114, z: 238 },
  ];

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

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const user = useCurrentUser();
  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
  });

  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    dse: "",
    status: "",
    Enq_Src: "",
    Status: "0",
  });

  const StatusOptionType = [
    { value: "0", label: "Graphical View" },
    { value: "1", label: "Table View" },
  ];

  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };
  const [isClicked, setIsClicked] = useState(false);
  const [dashboardData, setDashboardData] = useState(initialDashboardData);
  const [dashboardDataPrev, setDashboardDataPrev] =
    useState(initialDashboardData);
  const [ThreeDcolumneData, setThreeDcolumneData] = useState([]);
  const [LineChartBar, setLineChartBar] = useState([]);
  const [PieData, setPieData] = useState([]);
  const [ChardCardfour, setChardCardfour] = useState([]);
  const [Tabledata, setTabledata] = useState([]);
  const [originalTableData, setOriginalTableData] = useState([]); // All unfiltered data
  const [selectedStatus, setSelectedStatus] = useState(""); // e.g., "Open Enquiry"

  let {
    totalEnquiry,
    openEnquiry,
    bookedEnquiry,
    allotedEnquiry,
    deliveredEnquiry,
    lostEnquiry,
    cancelledEnquiry,
    invoicedEnquiry,
  } = dashboardData;

  const updateBranchChart = (data) => {
    const branchMap = {};
    data.forEach(item => {
      branchMap[item.Location] = (branchMap[item.Location] || 0) + 1;
    });
    const transformed = Object.entries(branchMap).map(([label, value]) => ({ label, value }));
    setThreeDcolumneData(transformed);
  };
  
  const updateModelChart = (data) => {
    if (!data.length) {
      setLineChartBar([{ label: 'No Data', value: 0 }]); // show fallback
      return;
    }
  
    const modelMap = {};
    data.forEach(item => {
      if (item.ModlGrp) {
        modelMap[item.ModlGrp] = (modelMap[item.ModlGrp] || 0) + 1;
      }
    });
  
    const transformed = Object.entries(modelMap).map(([label, value]) => ({ label, value }));
  
    if (transformed.length === 0) {
      setLineChartBar([{ label: 'No Data', value: 0 }]);
    } else {
      setLineChartBar(transformed);
    }
  };
  
  
  const updateSourceChart = (data) => {
    const srcMap = {};
    data.forEach(item => {
      srcMap[item.SourceName] = (srcMap[item.SourceName] || 0) + 1;
    });
    const transformed = Object.entries(srcMap).map(([label, value]) => ({
      label, value
    }));
    setPieData(transformed);
  };
  
  const updateSalesChart = (data) => {
    // Handle empty input array explicitly
    if (!data.length) {
      setChardCardfour([{ label: 'No Data', value: 0 }]);
      return;
    }
  
    const salesMap = {};
    data.forEach(item => {
      if (item.EmpName) {
        salesMap[item.EmpName] = (salesMap[item.EmpName] || 0) + 1;
      }
    });
  
    const transformed = Object.entries(salesMap).map(([label, value]) => ({
      label,
      value
    }));
  
    // Set fallback if no valid transformed data
    if (transformed.length === 0) {
      setChardCardfour([{ label: 'No Data', value: 0 }]);
    } else {
      setChardCardfour(transformed);
    }
  };

  const handleCardClick = (statusTitle) => {
    setSelectedStatus(statusTitle);
  
    // If "TOTAL ENQUIRY" is clicked → show everything
    if (statusTitle.toLowerCase() === "total enquiry") {
      setTabledata(originalTableData); // Reset table
      updateBranchChart(originalTableData);
      updateModelChart(originalTableData);
      updateSourceChart(originalTableData);
      updateSalesChart(originalTableData);
      return;
    }
    console.log(originalTableData,'originalTableDataoriginalTableDataoriginalTableData')
    console.log(statusTitle,'statusTitlestatusTitlestatusTitle')
  
    // Otherwise filter by status
    const filtered = originalTableData.filter(
      item => item.Status?.toLowerCase() === statusTitle.toLowerCase()
    );
    setTabledata(filtered);
    updateBranchChart(filtered);
    updateModelChart(filtered);
    updateSourceChart(filtered);
    updateSalesChart(filtered);
  };
  


  
  const renderDataCard = (title, icon, currentValue, previousValue, color) => {
    const isSelected = selectedStatus === title;
    return (
      <div
        className={`col-span-12 lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-start items-center 
          gap-4 transition-transform transform hover:-translate-y-1 hover:-translate-x-1 hover:shadow-lg duration-300 ${isSelected ? "ring-2 ring-primary" : ""}
          hover:shadow-lg transition-all`}
          onClick={() => handleCardClick(title)}
      >
        <div className=" ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
            <p className={`text-2xl text-${color}`}>{currentValue}</p>
          </p>
          <p className="text-gray-600  font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>
        </div>
      </div>
    );
  };

  const handleAssetIssueDashboard = async () => {
    setDashboardData(initialDashboardData);
    // setIsClicked(true);
    setThreeDcolumneData([]);
    setLineChartBar([]);
    setPieData([]);
    setChardCardfour([]);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/EnquiryDashboardDettailCount`,
        {
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response?.data, "enquiry only total");

      const rawData = response?.data?.StatusCounts || [];

      const mappedData: DashboardData = {
        totalEnquiry:
          rawData.find((item) => item.description === "Total Enquiry")
            ?.total_enquiry || 0,
        openEnquiry:
          rawData.find((item) => item.description === "Open Enquiry")
            ?.total_enquiry || 0,
        bookedEnquiry:
          rawData.find((item) => item.description === "Booked Enquiry")
            ?.total_enquiry || 0,
        allotedEnquiry:
          rawData.find((item) => item.description === "Alloted Enquiry")
            ?.total_enquiry || 0,
        deliveredEnquiry:
          rawData.find((item) => item.description === "Delivered Enquiry")
            ?.total_enquiry || 0,
        lostEnquiry:
          rawData.find((item) => item.description === "Lost Enquiry")
            ?.total_enquiry || 0,
        cancelledEnquiry:
          rawData.find((item) => item.description === "Cancelled Enquiry")
            ?.total_enquiry || 0,
        invoicedEnquiry:
          rawData.find((item) => item.description === "Invoiced Enquiry")
            ?.total_enquiry || 0,
      };

      setDashboardData(mappedData);
      const BranchWiseData = response?.data?.BranchWiseData || [];
      const ModelWiseData = response?.data?.ModelWiseData || [];
      const SourceWiseData = response?.data?.SourceWiseData || [];
      const SalesPersonWiseData = response?.data?.SalesPersonWiseData || [];
      const transformedBranchData = BranchWiseData.map((item) => ({
        label: item.label,
        value: item.value,
      }));
      const transformedModelWiseData = ModelWiseData.length > 0
      ? ModelWiseData.map((item) => ({ label: item.label, value: item.value }))
      : [{ label: 'No Data', value: 0 }];
      
      const transformedSourceWiseData = SourceWiseData.map((item) => ({
        label: item.label,
        value: item.value,
      }));
      const transformedSalesPersonWiseData = SalesPersonWiseData.length > 0
      ? SalesPersonWiseData.map((item) => ({
          label: item.label,
          value: item.value,
        }))
      : [{ label: 'No Data', value: 0 }];

      console.log(response?.data,'response?.dataresponse?.dataresponse?.data')
      setThreeDcolumneData(transformedBranchData);
      setLineChartBar(transformedModelWiseData);
      setPieData(transformedSourceWiseData);
      setPieData(transformedSourceWiseData);
      setChardCardfour(transformedSalesPersonWiseData)
      setOriginalTableData(response?.data?.Tabledata); // Save full unfiltered dataset
      setTabledata(response?.data?.Tabledata);
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    } finally {
      setIsClicked(false);
    }
  };

  // const ThreeDcolumneData = [
  //   ["Belgium", 21956],
  //   ["China", 114358],
  //   ["Germany", 116128],
  //   ["Vietnam", 10014],
  //   ["Falkland Islands", 0],
  //   ["Unspecified", null],
  // ];

  // const PieData = [
  //   {
  //     name: "India",
  //     y: 3287263, // Total area (in square km)
  //     z: 464, // Population density (people per sq. km)
  //   },
  //   {
  //     name: "China",
  //     y: 9596961,
  //     z: 153,
  //   },
  //   {
  //     name: "United States",
  //     y: 9833520,
  //     z: 36,
  //   },
  //   {
  //     name: "Indonesia",
  //     y: 1904569,
  //     z: 151,
  //   },
  //   {
  //     name: "Pakistan",
  //     y: 881913,
  //     z: 287,
  //   },
  //   {
  //     name: "Brazil",
  //     y: 8515770,
  //     z: 25,
  //   },
  //   {
  //     name: "Nigeria",
  //     y: 923768,
  //     z: 226,
  //   },
  // ];

  // const ChardCardfour = [
  //   {
  //     loc_code: "Stationery",
  //     chart_data_prev_year: 30,
  //     chart_data_current_year: 45,
  //   },
  //   {
  //     loc_code: "Electronics",
  //     chart_data_prev_year: 65,
  //     chart_data_current_year: 78,
  //   },
  //   {
  //     loc_code: "Furniture",
  //     chart_data_prev_year: 20,
  //     chart_data_current_year: 32,
  //   },
  //   {
  //     loc_code: "Cleaning",
  //     chart_data_prev_year: 10,
  //     chart_data_current_year: 12,
  //   },
  //   { loc_code: "Food", chart_data_prev_year: 50, chart_data_current_year: 60 },
  // ];

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const formatDate = (dateString: any) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const columns1 = [
    {
      Header: "Lead Date",
      accessor: "INV_Date",
      Cell: ({ value }) => formatDate(value),
    },
    { Header: "Customer Name", accessor: "ledg_Name" },
    { Header: "Source Of Enquiry", accessor: "SourceName" },
    { Header: "Mobile No.", accessor: "CurstomerMob" },
    { Header: "Model Name", accessor: "ModlGrp" },
    { Header: "Location", accessor: "Location" },
    { Header: "Sales Person Name", accessor: "EmpName" },
    { Header: "Status", accessor: "Status" },
  ];

  useEffect(() => {
    handleAssetIssueDashboard();
  }, []);

  return (
    // <div className="p-4">
    //   <VariablePieChart title="Population Density and Area - 2024" data={sampleData} />
    // </div>
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className="bg-blueGray-50 col-span-12">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase gap-x-2">
              <FaClipboardCheck size={30} className="" title="Presale" />
                LEAD MANAGEMENT DASHBOARD
              </div>
              <div className="flex gap-x-5 ">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  BACK
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Ainput
          title="DATE FROM"
          type="date"
          name="DATE_FROM"
          value={dates.DATE_FROM}
          handleInputChange={handleDateChange}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Ainput
          title="DATE TO"
          type="date"
          name="DATE_TO"
          value={dates.DATE_TO}
          handleInputChange={handleDateChange}
        />
      </div>
      <div className="lg:col-span-2 md:col-span-6 col-span-12">
        <Eselect
          h={"9"}
          title={"Type"}
          option={StatusOptionType}
          name={"Status"}
          initialValue={dates.Status}
          handleInputChange={handleDateChange}
        />
      </div>
      <div
        className="col-span-12 lg:col-span-2 md:col-span-6"
        onClick={handleAssetIssueDashboard}
      >
        <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-6 rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-full mt-2 ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4"></div>

      {/* Row 1: 4 Cards */}
      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "TOTAL ENQUIRY",
          <LuLayers className="text-primary" size={24} />,
          totalEnquiry,
          dashboardDataPrev?.totalEnquiry,
          "primary"
        )}
      </div>
      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "OPEN ENQUIRY",
          <FaLockOpen className="text-save" size={24} />,
          openEnquiry,
          dashboardDataPrev?.openEnquiry,
          "save"
        )}
      </div>
      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "BOOKED ENQUIRY",
          <LuCalendarCheck2 className="text-save" size={24} />,
          bookedEnquiry,
          dashboardDataPrev?.bookedEnquiry,
          "save"
        )}
      </div>
      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "ALLOTED ENQUIRY",
          <LuUserCheck className="text-primary" size={24} />,
          allotedEnquiry,
          dashboardDataPrev?.allotedEnquiry,
          "primary"
        )}
      </div>
      {/* Row 2: 3 Cards */}

      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "DELIVERED ENQUIRY",
          <LuFileClock className="text-yellow" size={24} />,
          deliveredEnquiry,
          dashboardDataPrev?.deliveredEnquiry,
          "yellow"
        )}
      </div>
      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "LOST ENQUIRY",
          <LuSearchSlash className="text-exit" size={24} />,
          lostEnquiry,
          dashboardDataPrev?.lostEnquiry,
          "exit"
        )}
      </div>
      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "CANCELLED ENQUIRY",
          <LuX className="text-exit" size={24} />,
          cancelledEnquiry,
          dashboardDataPrev?.cancelledEnquiry,
          "exit"
        )}
      </div>
      <div className="col-span-12 md:col-span-3 xl:col-span-3">
        {renderDataCard(
          "INVOICED ENQUIRY",
          <LuFileText className="text-yellow" size={24} />,
          invoicedEnquiry,
          dashboardDataPrev?.invoicedEnquiry,
          "yellow"
        )}
      </div>

      {dates.Status === "0" && (
        <>
          <div className={"col-span-12 lg:col-span-8 md:col-span-12"}>
            <div className="w-full bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow ">
              <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
                <ThreeDColumnChart
                  title="LOCATION WISE "
                  data={ThreeDcolumneData}
                />
              </div>
            </div>
          </div>
          <div className={"col-span-12 lg:col-span-4 md:col-span-12"}>
            <div className="w-full bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow ">
              <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
                <ChartCardBar2
                  data={LineChartBar}
                  title={"MODEL WISE"}
                  height={"h-290px"}
                  currentcolor={"#FFD700"}
                />
              </div>
            </div>
          </div>
          <div className={"col-span-12 lg:col-span-4 md:col-span-12"}>
            <div className="w-full bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow ">
              <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
                <VariablePieChart
                  data={PieData}
                  title={"SOURCE WISE"}
                  height={"h-290px"}
                  Type={"bar"}
                />
              </div>
            </div>
          </div>
          <div className={"col-span-12 lg:col-span-8 md:col-span-12"}>
            <div className="w-full bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow ">
              <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded shadow p-1">
                <Chardcard4
                  data={ChardCardfour}
                  title={"SALES PERSON WISE"}
                  height={"h-290px"}
                  currentcolor={"#7cb5ec"}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {dates.Status === "1" && (
        <div className="col-span-12">
          <div className="w-full bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-4">
            <DataTable
              columns={columns1}
              data={Tabledata}
              onRowDoubleClick={() => console.log("komal")}
              filterPosition="FilterData"
              numericFilterColumns={[]}
            />
          </div>
        </div>
      )}
    </main>
  );
}