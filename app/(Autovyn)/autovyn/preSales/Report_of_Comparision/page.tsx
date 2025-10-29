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

export default function App() {
  const user = useCurrentUser();
  const [Division, setDivision] = useState([]);
  const [Location, setLocation] = useState([]);
  const [Region, setRegion] = useState([]);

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
  const yearoptions = generateFinancialYearsArray();

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/hrmsreport/findMasters`,
          {
            multiloc: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setDivision(response.data?.data?.DIVISION);
        setLocation(response.data?.data?.Location[0]);
        setRegion(response.data?.data?.Region);
      } catch (err) {
        console.log(err);
      }
    };
    fetch();
  }, []);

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
    }/hrmsreport/attendanceReport?reporttype=1&dateFrom=${dates.DATE_FROM
    }&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location ? dates.location : user?.branch
    }&department=${dates.department ? dates.department : ""}`;

  const handleSalaryReport = `${process.env.NEXT_PUBLIC_URL
    }/hrmsreport/SalaryReport?dateFrom=${dates.DATE_FROM
    }&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location ? dates.location : user?.branch
    }&department=${dates.department ? dates.department : ""}`;



  const handlePunchingReport = `${process.env.NEXT_PUBLIC_URL
    }/hrmsreport/PunchingReport?dateFrom=${dates.DATE_FROM
    }&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location ? dates.location : user?.branch
    }&department=${dates.department ? dates.department : ""}`;



  const handlePerformaReport = `${process.env.NEXT_PUBLIC_URL
    }/hrmsreport/parfoma_report?compcode=${user?.Comp_Code}`;


  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleMultiLine = `${process.env.NEXT_PUBLIC_URL
    }/hrmsreport/attendanceReport?reporttype=2&dateFrom=${dates.DATE_FROM
    }&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location ? dates.location : user?.branch
    }&department=${dates.department ? dates.department : ""}`;

  const handleOverTime = `${process.env.NEXT_PUBLIC_URL
    }/hrmsreport/OtDaysReport?reporttype=2&dateFrom=${dates.DATE_FROM
    }&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location ? dates.location : user?.branch
    }&department=${dates.department ? dates.department : ""}`;

  const handleGatePass = `${process.env.NEXT_PUBLIC_URL
    }/hrmsreport/digitalgatepass?dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
    }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location ? dates.location : user?.branch
    }&department=${dates.department ? dates.department : ""}`;

  const handleMobileAttdence = `${process.env.NEXT_PUBLIC_URL
    }/hrmsreport/MobileAttdenceReport?dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
    }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location ? dates.location : user?.branch
    }&department=${dates.department ? dates.department : ""}`;


  return (
    <div className="grid grid-cols-12 p-2 rounded-md  gap-4">
      <div className="col-span-12 xl:col-span-4  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 items-center flex justify-between ">
          <div className="grid grid-cols-12  rounded-md gap-4">
            <div className="col-span-12">
              <MediumTitle text={"Comparision Reports"} />
            </div>
          </div>
        </div>
        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 my-2  p-2 items-center">
              <div className="col-span-12 flex justify-center">
                <FileDownloader text="Download Report" fileName="Comparision  Report" url={handlePerformaReport} className="lg:w-3/4 w-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
