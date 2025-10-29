"use client";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useEffect, useState } from "react";
import { PiUsersThreeFill } from "react-icons/pi";
import { FcBusinessman } from "react-icons/fc";
import { FaThumbsDown } from "react-icons/fa";
import { FcAlarmClock } from "react-icons/fc";
import { BsCircleHalf } from "react-icons/bs";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import GraphTable from "@/components/Templates/graphTable";
import { MdDashboard } from "react-icons/md";
import { Button } from "@/components/ui/button";

export default function Page() {
  const user = useCurrentUser();
  const [employees, setemployees] = useState();
  const [present, setpresent] = useState();
  const [absent, setabsent] = useState();
  const [Half, setHalf] = useState();
  const [Late, setLate] = useState();
  const [abstsevenday, setabstsevenday] = useState([]);
  const [abstmonth, setabstmonth] = useState([]);
  const [lateseven, setlateseven] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);

  const columns = [
    {
      Header: "Employee Code",
      accessor: "EMPCODE",
      width: 20,
    },
    {
      Header: "Employee Name",
      accessor: "EMP_NAME",
      width: 20,
    },
    {
      Header: "In Time",
      accessor: "ActualIn",
      width: 10,
    },
    {
      Header: "Out Time",
      accessor: "Actualout",
      width: 10,
    },
    {
      Header: "Shift Start Time",
      accessor: "StTime",
      width: 10,
    },
    {
      Header: "Shift End Time",
      accessor: "EndTime",
      width: 10,
    },
  ];
  const columns1 = [
    {
      Header: "Employee Code",
      accessor: "EMPCODE",
      width: 20,
    },
    {
      Header: "Employee Name",
      accessor: "EMP_NAME",
      width: 20,
    },
    {
      Header: "Date",
      accessor: "Date",
      width: 20,
    }
    
  ];
  


  function getCurrentDate(daysBack = 0) {
    const today = new Date();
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

  const sevenDaysBackDate = getCurrentDate(7);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: sevenDaysBackDate,
    DATE_TO: currentDate,
  });

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  //CHART1
  const fetchDataForPoint1 = async (point) => {
    const DATE_TO = point;
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/AttendanceDashAbst`,
        {
          DATE_TO: DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    }
  };
  
  //CHART2
  const fetchDataForPoint2 = async (point) => {
    const DATE_TO = point;
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/abstmonthg`,
        {
          DATE_TO: DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    }
  };

  //CHART3
  const fetchDataForPoint3 = async (point) => {
    const DATE_TO = point;
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/LateComersg`,
        {
          DATE_TO: DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error fetching data:", error);
      return null;
    }
  };


  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/AttendanceDash`,
        {
          Comp_Code: "TEST",
          DATE_FROM: dates.DATE_FROM,
          DATE_TO: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setabstsevenday(response.data?.abstsevenday);
      setabstmonth(response.data?.abstmonth);
      setlateseven(response.data?.lateseven);
      setemployees(response.data?.Employees);
      setpresent(response.data?.Present);
      setabsent(response.data?.Absent);
      setHalf(response.data?.HalfDays);
      setLate(response.data?.LateComers);
    } catch (error) {
      console.error("Error fetching MonthMaster data:", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
     <div className="rounded shadow bg-white dark:bg-dark mb-0">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2">
            <MdDashboard size={24} className="dark:text-white text-gray-700" />
            <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
              Attendance Dashboard
            </h1>
          </div>
          <Button variant="print" onClick={() => history.back()}>
            Back
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2 my-2">
        <div className="col-span-3">
          <Ainput
            title="date from"
            type="date"
            name="DATE_FROM"
            value={dates.DATE_FROM}
            handleInputChange={handleDateChange}
          />
        </div>
        <div className="col-span-3">
          <Ainput
            title="date from"
            type="date"
            name="DATE_TO"
            value={dates.DATE_TO}
            handleInputChange={handleDateChange}
          />
        </div>
        <div className="col-span-4 mt-6">
          <AButton text="show" color="save" onClick={fetchData} />
        </div>
      </div>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2 mt-1">
          <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
            <div className="flex justify-around  bg-white dark:bg-primary dark:bg-opacity-10">
              <MediumTitle text={"employees"} />
              <MediumTitle text={employees} />
            </div>
            <div className="flex justify-center ">
              <PiUsersThreeFill className="w-24 h-24 " />
            </div>
          </div>
          <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
            <div className="flex justify-around  bg-white dark:bg-primary dark:bg-opacity-10">
              <MediumTitle text={"present"} />
              <MediumTitle text={present} />
            </div>
            <div className="flex justify-center">
              <FcBusinessman className="w-24 h-24 " />
            </div>
          </div>
          <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
            <div className="flex justify-around  bg-white dark:bg-primary dark:bg-opacity-10">
              <MediumTitle text={"absent"} />
              <MediumTitle text={absent} />
            </div>
            <div className="flex justify-center">
              <FaThumbsDown className="w-24 h-16 mt-5 " />
            </div>
          </div>
          <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
            <div className="flex justify-around bg-white dark:bg-primary dark:bg-opacity-10">
              <MediumTitle text={"Half Day"} />
              <MediumTitle text={Half} />
            </div>
            <div className="flex justify-center">
              <BsCircleHalf className="w-24 h-20 mt-2 " />
            </div>
          </div>
          <div className="w-full shadow-lg rounded h-40  bg-white dark:bg-primary dark:bg-opacity-10">
            <div className="flex justify-around bg-white dark:bg-primary dark:bg-opacity-10">
              <MediumTitle text={"Late Comers"} />
              <MediumTitle text={Late} />
            </div>
            <div className="flex justify-center">
              <FcAlarmClock className="w-24 h-20 mt-2 " />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4  ">
          <GraphTable data={abstsevenday} columns={columns1} isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} title={"Absentees"} func={fetchDataForPoint1}/>
          <GraphTable data={abstmonth} columns={columns1} isDialogOpen={isDialogOpen1} setIsDialogOpen={setIsDialogOpen1} title={"Month Wise Abseentees"} func={fetchDataForPoint2}/>
          <GraphTable data={lateseven} columns={columns} isDialogOpen={isDialogOpen2} setIsDialogOpen={setIsDialogOpen2} title={"Late Comers"} func={fetchDataForPoint3}/>
        </div>
      </div>
    </>
  );
}
