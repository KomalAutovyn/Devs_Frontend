"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import CustomCalendar from "@/components/atoms/calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card1";
import axios from "axios";
import { useEffect, useState } from "react";
import { TfiControlBackward } from "react-icons/tfi";

const Box = ({ heading, value, color }) => (
  <div
    className={`col-span-6 xl:col-span-12 gap-2  bg-opacity-65  rounded-lg  relative shadow-2xl bg-white dark:bg-primary dark:bg-opacity-10`}
  >
    <div className="flex text-center items-center justify-between md:px-12 px-2 py-2 md:py-4 ">
      <h5
        className={`${color} w-5 h-5 rounded-md col-span-6`}
        style={{ opacity: 0.99 }}
      ></h5>

      <p className="text-xs md:text-lg w-full text-center col-span-6">{heading}</p>
      <p className="text-xs w-10 text-center md:text-lg col-span-6">{value}</p>
    </div>
  </div>
);

export default function App({ }) {
  const user = useCurrentUser();
  const [summary, setSummary] = useState({
    PresentSum: 0,
    AbsentSum: 0,
    HalfDaySum: 0,
    WeekOffSum: 0,
    HolidaySum: 0,
    RelaxationSum: 0,
    PaidDaysSum: 0,
    UnAprMPSum: 0,
  });

  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();
  const [color, setColor] = useState([]);
  useEffect(() => {
    const MonthMaster = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/mobile/MonthMaster`,
          {
            Comp_Code: "TEST",
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setStartDate(response.data?.Result[0].Misc_Dtl1_Date);
        setEndDate(response.data?.Result[0].Misc_Dtl2_Date);
      } catch (error) {
        console.error("Error fetching MonthMaster data:", error);
      }
    };
    MonthMaster();
  }, []);

  useEffect(() => {
    if (startDate && endDate) {
      fetchData();
    }
  }, [startDate, endDate]);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL}/mobile/getAttendance1`,
        {
          params: {
            empCode: user?.EMPCODE,
            startDate: startDate,
            endDate: endDate,
          },
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      const colorData = response.data?.Result;
      const array = [];
      colorData.forEach((row) => {
        // Extracting only the day from the date
        const day = row.DateDisplay.split("/")[0];
        array.push({ day, colorCode: row.colorCode });
      });
      setColor(array);
      const summaryData = response.data?.summary;
      if (summaryData) {
        setSummary(summaryData);
      }
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  const colors = {
    Presents: "bg-[#22c55e]",
    Absents: "bg-[#c50e0b]",
    HalfDays: "bg-[#d7de0e]",
    WO: "bg-[#0fc1e0]",
    Holidays: "bg-[#7509da]",
    Relaxations: "bg-[#0f2ee0]",
    PaidDays: "bg-[#06870f]",
    UnAprMP: "bg-[#d50fe0]",
    Leave: "bg-[#FFC107]",
  };

  return (
    <div className="grid grid-cols-12 p-4 rounded-md pb-2 gap-4">
      <div className="col-span-12 xl:col-span-8  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
        <CustomCalendar
          startDate={startDate}
          endDate={endDate}
          setstartDate={setStartDate}
          setendDate={setEndDate}
          color={color}
          setColor={setColor}
        />
      </div>
      <div className="col-span-12 xl:col-span-4  p-2  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-2 items-center flex justify-between ">
          <Button className="text-lg font-semibold">
            <TfiControlBackward size={32} className="hidden" />
          </Button>
        </div>
        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 my-2 ">
              {Object.entries(summary).map(([key, value], index) => (
                <Box
                  key={index}
                  heading={key}
                  value={value}
                  color={colors[key]}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
