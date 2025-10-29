"use client";
import React, { useEffect, useState } from "react";
import { BsPeopleFill } from "react-icons/bs";
import { FaGlobe } from "react-icons/fa";
import ChartCard from "./chartcard";
import { LuRefreshCcwDot } from "react-icons/lu";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import SmallTitle from "@/components/atoms/smallTitle";
import CompairChart from "./compairchart";
import HashloaderComponent from "@/components/Templates/hashloader";
import Ainput from "@/components/atoms/Input";
import { EButton } from "@/components/atoms/Ebutton";
import { MdDashboard } from "react-icons/md";
import { Button } from "@/components/ui/button";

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
const page = () => {
  const [isClicked, setIsClicked] = useState(false);
  const user = useCurrentUser();

  const [DuracoatNexa, setDuracoatNexa] = useState([]);
  const [AntirustNexa, setAntirustNexa] = useState([]);
  const [CeramicNexa, setCeramicNexa] = useState([]);
  const [CarpetNexa, setCarpetNexa] = useState([]);
  const [DuracoatArena, setDuracoatArena] = useState([]);
  const [AntirustArena, setAntirustArena] = useState([]);
  const [CeramicArena, setCeramicArena] = useState([]);
  const [CarpetArena, setCarpetArena] = useState([]);
  const [RatRepNexa, setRatRepNexa] = useState([]);
  const [RatRepArena, setRatRepArena] = useState([]);
  const [DoorLamArena, setDoorLamArena] = useState([]);
  const [DoorLamNexa, setDoorLamNexa] = useState([]);
  const [TotalCarSale, setTotalCarSale] = useState([]);
  const [BranchWiseVasSaleNexa, setBranchWiseVasSaleNexa] = useState([]);
  const [BranchWiseVasSaleArena, setBranchWiseVasSaleArena] = useState([]);
  const [FilmNexa, setFilmNexa] = useState({});
  const [FilmArena, setFilmArena] = useState({});
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  const financialYearStart = currentMonth >= 4 ? currentYear : currentYear - 1;
  const monthFrom = new Date(financialYearStart, 3, 1);
  const monthTo = currentDate;
  const formatDate = (date) => date.toISOString().split("T")[0];
  const [dashbord, setDashboard] = useState({
    branch: user?.branch,
    monthFrom: formatDate(monthFrom),
    monthTo: formatDate(monthTo),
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
  const yearoptions = generateFinancialYearsArray();

  const handleInputchange = (name, value) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };

  useEffect(() => {
    handleDashboard();
  }, []);

  const handleDashboard = async () => {
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/VasDashboard`,
        {
          start: dashbord.monthFrom,
          end: dashbord.monthTo,
          year: dashbord.year,
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTotalCarSale(response?.data.TotalCarSale);
      setDuracoatNexa(response?.data.DuracoatNexa);
      setAntirustNexa(response?.data.AntirustNexa);
      setCeramicNexa(response?.data.CeramicNexa);
      setCarpetNexa(response?.data.CarpetNexa);
      setDuracoatArena(response?.data.DuracoatArena);
      setAntirustArena(response?.data.AntirustArena);
      setCeramicArena(response?.data.CeramicArena);
      setCarpetArena(response?.data.CarpetArena);
      setRatRepNexa(response?.data.RatRepNexa);
      setRatRepArena(response?.data.RatRepArena);
      setDoorLamNexa(response?.data.DoorLamNexa);
      setDoorLamArena(response?.data.DoorLamArena);
      setFilmNexa(response?.data.FilmNexa);
      setFilmArena(response?.data.FilmArena);
      setBranchWiseVasSaleNexa(response?.data.FilteredNexaVP);
      setBranchWiseVasSaleArena(response?.data.FilteredArenaVP);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
    }
  };
  const handleExcelExport = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_URL}/dashboards/VasGlanceExport?compcode=${user?.Comp_Code}&Loc_Code=${user?.branch}&dateFrom=${dashbord.monthFrom}&dateto=${dashbord.monthTo}`;
  };
  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-3 rounded-lg shadow">
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center">
                <MdDashboard
                  size={24}
                  className=" dark:text-white"
                />
                <MediumTitle text={"VAS Dashboard"} />
              </div>
              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-3 ">
        <Ainput
          value={dashbord.monthFrom?.toString()}
          title={"Date From"}
          name={"monthFrom"}
          handleInputChange={handleInputchange}
          type="date"
        />
      </div>
      <div className="col-span-12 lg:col-span-3 ">
        <Ainput
          value={dashbord.monthTo?.toString()}
          title={"Date To"}
          name={"monthTo"}
          handleInputChange={handleInputchange}
          type="date"
        />
      </div>
      <div className="col-span-12 lg:col-span-1" onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-full flex justify-center mt-6  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute  h-5 w-8 mt-1   ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3 mt-1">
        <Button
          className="mt-5 lg:col-span-1 md:col-span-12 col-span-12   ml-1 mr-1 hover:cursor-pointer"
          variant={"print"}
          onClick={handleExcelExport}
        >
          Export To Excel
        </Button>
      </div>
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
            <div className="flex items-center justify-start">
              <SmallTitle text={"Nexa Channel"} />
            </div>
          </div>
        </div>
      </section>
      {/* <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {totalDC !== null ? totalDC : "Loading..."}
          </h2>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
            TOTAL MISPUNCH
          </p>
        </div>
        <div className="w-1/4">
          <FaGlobe className="w-full h-2/3" />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {data1?.loc_code} {data1?.chart_data}
          </h2>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
            PRIMARY MISSPUNCH OCCURRENCE
          </p>
        </div>
        <div className="w-1/4">
          <BsPeopleFill className="w-full h-2/3" />
        </div>
      </div>

      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {data2?.loc_code} {data2?.chart_data}
          </h2>
          <p className="text-gray-600  font-semibold dark:text-gray-400 mt-2">
            SECONDARY MISSPUNCH OCCURRENCE
          </p>
        </div>
        <div className="w-1/4">
          <BsPeopleFill className="w-full h-2/3" />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {data3?.loc_code} {data3?.chart_data}
          </h2>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
            TERTIARY MISSPUNCH OCCURRENCE
          </p>
        </div>
        <div className="w-1/4">
          <BsPeopleFill className="w-full h-2/3" />
        </div>
      </div> */}

      <div className={`col-span-12 lg:col-span-12`}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={BranchWiseVasSaleNexa}
            showSum={false}
            showPenetration={false}
            title={"VAS Per Vehicle(Nexa Channel)"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3`}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={DuracoatNexa}
            TotalCarSale={TotalCarSale}
            showPenetration={true}
            showSum={true}
            title={"Retail/Duracoat"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={AntirustNexa}
            TotalCarSale={TotalCarSale}
            showPenetration={true}
            showSum={true}
            title={"Retail/Antirust"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={CeramicNexa}
            TotalCarSale={TotalCarSale}
            showPenetration={true}
            showSum={true}
            title={"Retail/Ceramic Coating"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={CarpetNexa}
            TotalCarSale={TotalCarSale}
            showPenetration={true}
            showSum={true}
            title={"Retail/Carpet Lamination"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={RatRepNexa}
            TotalCarSale={TotalCarSale}
            showPenetration={true}
            showSum={true}
            title={"Retail/Rat Repellant"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={DoorLamNexa}
            TotalCarSale={TotalCarSale}
            showPenetration={true}
            showSum={true}
            title={"Retail/Door Lamination"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-6 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <CompairChart
            data={FilmNexa}
            TotalCarSale={TotalCarSale}
            title={"Retail/Film Lamination"}
            height={"h-[342px]"}
          />
        </div>
      </div>
      <section className="bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
            <div className="flex items-center justify-start">
              <SmallTitle text={"Arena Channel"} />
            </div>
          </div>
        </div>
      </section>
      <div className={`col-span-12 lg:col-span-12`}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={BranchWiseVasSaleArena}
            showSum={false}
            showPenetration={false}
            title={"VAS Per Vehicle(Arena Channel)"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3`}>
        <div className="w-full px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={DuracoatArena}
            TotalCarSale={TotalCarSale}
            showSum={true}
            showPenetration={true}
            title={"Retail/Duracoat"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={AntirustArena}
            TotalCarSale={TotalCarSale}
            showSum={true}
            showPenetration={true}
            title={"Retail/Antirust"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={CeramicArena}
            TotalCarSale={TotalCarSale}
            showSum={true}
            showPenetration={true}
            title={"Retail/Ceramic Coating"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={CarpetArena}
            TotalCarSale={TotalCarSale}
            showSum={true}
            showPenetration={true}
            title={"Retail/Carpet Lamination"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={RatRepArena}
            TotalCarSale={TotalCarSale}
            showSum={true}
            showPenetration={true}
            title={"Retail/Rat Repellant"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-3 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={DoorLamArena}
            TotalCarSale={TotalCarSale}
            showPenetration={true}
            showSum={true}
            title={"Retail/Door Lamination"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={`col-span-12 lg:col-span-6 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <CompairChart
            data={FilmArena}
            TotalCarSale={TotalCarSale}
            title={"Retail/Film Lamination"}
            height={"h-[342px]"}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </main>
  );
};

export default page;
