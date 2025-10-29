"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card1";
import {  useToast } from "@/components/ui/use-toast";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
    showConfirmButton: false,
    timer: 2000,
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

const AttendanceCard = ({ attendance }) => {
  return (
    <div className=" dark:text-white text-black max-w-md mx-auto dark:bg-input bg-white shadow-lg rounded-lg overflow-hidden mb-2">
      <div className="px-6 py-1">
        <div className="flex justify-between">

        <h2 className="font-semibold">{attendance.EmpName}</h2>
        <p className="">{attendance.DateDisplay}</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="text-sm">
            <p className="">In Time: {attendance.In1}</p>
            <p className="">Out Time: {attendance.Out1}</p>
          </div>
          <span
            className="px-2 py-1 text-xs font-semibold rounded-full"
            style={{ backgroundColor: attendance.colorCode }}
          >
            {attendance.AtnStatus}
          </span>
        </div>
      </div>
      <div className="flex gap-1 px-6 pb-2">
        {/* <div className="text-center"> */}
        <p className="">Paid value :- </p>
        <p className="font-semibold">{attendance.paidDays}</p>
        {/* </div> */}
      </div>
    </div>
  );
};
export default function App() {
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
  function calculateDates(year, monthStart, monthEnd, month) {
    const fiscalYearstart = parseInt(monthStart) >= month ? year : year + 1;
    const fiscalYearend = parseInt(monthEnd) >= month ? year : year + 1;
    const startDate = new Date(fiscalYearstart, parseInt(monthStart) - 1, 2);
    const yearStart = new Date(year, parseInt(month) - 1, 2);
    const endDate = new Date(fiscalYearend, parseInt(monthEnd), 1);
    return {
      start: startDate.toISOString().slice(0, 10),
      end: endDate.toISOString().slice(0, 10),
      yearStart: yearStart.toISOString().slice(0, 10),
    };
  }
  const dates1 = calculateDates(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getMonth() + 1, 1);

  const todayOneMonthBackDate = getCurrentDate(0);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [attendanceData, setattendanceData] = useState([]);
  const { toast } = useToast();
  const [dates, setDates] = useState({
    DATE_FROM: dates1.start,
    DATE_TO: currentDate,
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear(),
    region: null,
    location: null,
    department: null,
  });
  useEffect(() => {
    handleSingleLine()
  }, [])
  const handleSingleLine = async () => {
    try {
      const response1 = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getAttendance1`,
        {
          params: {
            empCode: user?.EMPCODE,
            startDate: dates.DATE_FROM,
            endDate: dates.DATE_TO,
          },
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response1, "response1")

      setattendanceData(response1.data.Result)
      if (response1.data.Status === true && response1.data?.Result.length === 0) {
        console.log(response1.data.Status, "response1.data.Status");
        toast({
          title: "Data Not Found.",
          variant: "default",
        });
      } else {
        toast({
          title: "Successfully Found Data.",
          variant: "default",
        });
      }

    } catch (err) {
      toast({
        title: "Error found due to get data",
        variant: "destructive",
      });
    }
  };

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="grid grid-cols-12 p-2 rounded-md justify-center  gap-4">
      <div className="col-span-12 xl:col-span-4  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-5 py-1 items-center flex justify-between ">
          <div className="grid grid-cols-12  rounded-md gap-2 flex justify-between ">
            <div className="col-span-11 flex justify-start">
              <FaUsers size={34} title="Payroll" className="mt-1"/>
              <MediumTitle text={"Self Attendance Reports"} />
            </div>
             
              <Button variant="print" onClick={() => { window.history.back() }} className="mt-1" >Back</Button>
 
          </div>
        </div>

        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 my-2  p-2 items-center">
              <div className="col-span-6">
                <AinputDate
                  title="DATE FROM"
                  type="date"
                  name="DATE_FROM"
                  value={dates.DATE_FROM}
                  handleInputChange={handleDateChange}
                />
              </div>

              <div className="col-span-6">
                <AinputDate
                  title="DATE TO"
                  type="date"
                  name="DATE_TO"
                  value={dates.DATE_TO}
                  handleInputChange={handleDateChange}
                />
              </div>

              <div className="col-span-12 text-center">
                <Button variant={"save"} className="w-full md:w-8/12" onClick={handleSingleLine}>
                  Get Self Attendance
                </Button>
              </div>
            </div>
            <div className="container mx-auto p-4">
              <h1 className="text-2xl font-bold mb-6">Attendance Records</h1>
              <div className="max-h-96 overflow-y-auto">
                {attendanceData.map((attendance, index) => (
                  <AttendanceCard key={index} attendance={attendance} />
                ))}
              </div>
            </div>

          </CardContent>
        </Card>
      </div>

    </div>
  );
}



