"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import FileDownloader from "@/components/atoms/FileDownloader";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card1";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaTag } from "react-icons/fa";

export default function App() {
  const user = useCurrentUser();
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
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear(),
    region: null,
    location: null,
    department: null,
  });
  const handleSingleLine = `${process.env.NEXT_PUBLIC_URL
    }/payout/financeReport?dateFrom=${dates.DATE_FROM
    }&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &location=${user?.branch}`;

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  return (
    <div className="grid grid-cols-12 p-2 rounded-md  gap-4">
      <div className="col-span-12 xl:col-span-4  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
      <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaTag size={20} className="" />
                  <span>RAW FILE REPORT</span>
                </div>
                <Button
                  size={"default"}
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                  className="mr-3"
                >
                  back
                </Button>
              </div>
            </div>
        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 my-2  p-2 items-center">
              <div className="col-span-6">
                <Ainput
                  title="DATE FROM"
                  type="date"
                  name="DATE_FROM"
                  value={dates.DATE_FROM}
                  handleInputChange={handleDateChange}
                />
              </div>

              <div className="col-span-6">
                <Ainput
                  title="DATE TO"
                  type="date"
                  name="DATE_TO"
                  value={dates.DATE_TO}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="col-span-12 flex justify-center">
                <FileDownloader text="Download Report" fileName="Finance Payout Report" url={handleSingleLine} className="lg:w-3/4 w-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
