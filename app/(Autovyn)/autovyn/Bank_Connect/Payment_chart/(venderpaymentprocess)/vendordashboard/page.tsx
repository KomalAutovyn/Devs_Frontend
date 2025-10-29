"use client";
import React, { useEffect, useState } from "react";
import { BsPeopleFill } from "react-icons/bs";
import { FaGlobe, FaUsers } from "react-icons/fa";
import ChartCard from "@/components/chartcard";
import { LuRefreshCcwDot } from "react-icons/lu";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import { AiTwotoneCheckCircle } from "react-icons/ai";
import { AiTwotoneCloseCircle } from "react-icons/ai";
import { MdOutlinePendingActions } from "react-icons/md"
import { BsFileEarmarkCheckFill } from "react-icons/bs"
import { BsFileEarmarkXFill } from "react-icons/bs";
 
const page = () => {
  const user = useCurrentUser();
  function getCurrentDate(monthsBack = 0, daysBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    today.setDate(today.getDate() - daysBack);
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
  const OneMonthBackDate = getCurrentDate(1);

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [branch, setBranch] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [totalDC, setTotalDC] = useState(0);
  const [data1, setdata1] = useState({});
  const [data2, setdata2] = useState({});
  const [data3, setdata3] = useState({});  
  const [GraphData1, setGraphData1] = useState([]);  
  const [GraphData2, setGraphData2] = useState([]);  
  const [GraphData3, setGraphData3] = useState([]);  
  const [GraphData4, setGraphData4] = useState([]);  

  const [dashbord, setDashboard] = useState({
    branch:"",
    DATE_FROM: OneMonthBackDate,
    DATE_TO: currentDate,
  });

  
  const handleInputchange = (name:any, value:any) => {
    setDashboard((prev) => ({
      ...prev,
      [name]: value,
      branch: user?.branch,
    }));
  };



  useEffect(() => {
    handleDashboard();
    branchapi();
  }, []);

  const branchapi = async () => {
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/users/BranchApi`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setBranch(result.data.branch)
    }
    catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  const handleDashboard = async () => {
    setdata1([]);
    setdata2([]);
    setdata3([]);
    setIsClicked(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/backend/dashboards/MissPunchDashboard",
        {
          compcode: "demo1",
        }
      );
      const total = response?.data.Result.reduce(
        (acc, item) => acc + item.chart_data,
        0
      );
      console.log(response?.data);
      setTotalDC(total);
      setdata1(response?.data.Result[0]);
      setdata2(response?.data.Result[1]);
      setdata3(response?.data.Result[2]);
      setGraphData1(response?.data.location);
      setGraphData2(response?.data.Region);
      setGraphData3(response?.data.Section);
      setGraphData4(response?.data.Division);

      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };

  return (
    <>
      <div className="rounded-t bg-white dark:bg-dark   px-6 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaUsers size={34} className="" title="Payroll" />
                <div className="ml-4">vendor payment dashboard</div>
              </div>
              <div className="flex">
                {/* <Button variant={"print"}   >
                  back
                </Button> */}
              </div>
            </div>
          </div>
    <div className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <div className="col-span-12 lg:col-span-3 ">
           <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dashbord.DATE_FROM}
              handleInputChange={handleInputchange}
            />
      </div>
      <div className="col-span-12 lg:col-span-3 ">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dashbord.DATE_TO}
              handleInputChange={handleInputchange}
            />
      </div>
      <div className="col-span-12 lg:col-span-3 ">
           <SelectSearch
              title="branch"
              options={branch}
              handleInputChange={handleInputchange}
              selectedValue={dashbord.branch}
              name={"branch"}
            />
      </div>
      <div className="col-span-12 lg:col-span-3" onClick={handleDashboard}>
        <div className="bg-primary  text-center font-bold text-white h-9 w-20 flex justify-center lg:mt-5  rounded-md relative bg-sky-500">
          <LuRefreshCcwDot
            className={`absolute h-5 w-8 mt-2   ${
              isClicked ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
        <p className="text-2xl font-bold ">100</p>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
            TOTAL CASE
          </p>
        </div>
        <div className="w-1/4">
          <FaGlobe className="w-full h-2/3" />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
        <p className="text-2xl font-bold ">35</p>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
          PENDING CASE
          </p>
        </div>
        <div className="w-1/4">
          <MdOutlinePendingActions className="w-full h-2/3" />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
        <p className="text-2xl font-bold ">45</p>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
          APPROVED CASE
          </p>
        </div>
        <div className="w-1/4">
        <BsFileEarmarkCheckFill className="w-full h-2/3"/>
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3  bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 dark:bg-primary dark:bg-opacity-10 flex  justify-center items-center gap-4">
        <div className="w-3/4">
        <p className="text-2xl font-bold ">20</p>
          <p className="text-gray-600 font-semibold dark:text-gray-400 mt-2">
          REJECTED CASE
          </p>
        </div>
        <div className="w-1/4">
        <BsFileEarmarkXFill className="w-full h-2/3"/>
        </div>
      </div>

      <div className={` col-span-12 lg:col-span-8`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData1}
            title={"a"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-4 `}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData2}
            title={"b"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-5`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData3}
            title={"c"}
            height={"h-80"}
          />
        </div>
      </div>
      <div className={` col-span-12 lg:col-span-7`}>
        <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
          <ChartCard
            data={GraphData4}
            title={"d"}
            height={"h-80"}
          />
        </div>
      </div>
    </div>
    </>
  );
};

export default page;
