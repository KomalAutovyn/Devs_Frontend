"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import FileDownloader from "@/components/atoms/FileDownloader";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card1";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaBoxOpen } from "react-icons/fa";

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
    if (currentDate.getMonth() < financialYearStartMonth) {
      return currentYear - 1;
    }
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
              compcode: user?.Comp_Code,
              name: user?.name,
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

  function calculateDates(year, monthStart, monthEnd, month) {
    const parsedYear = parseInt(year, 10);
    const fiscalYearstart =
      parseInt(monthStart) >= month ? parsedYear : parsedYear + 1;
    const fiscalYearend =
      parseInt(monthEnd) >= month ? parsedYear : parsedYear + 1;
    const startDate = new Date(fiscalYearstart, parseInt(monthStart) - 1, 2);
    const yearStart = new Date(year, parseInt(month) - 1, 2);
    const endDate = new Date(fiscalYearend, parseInt(monthEnd), 1);
    return {
      start: startDate.toISOString().slice(0, 10),
      end: endDate.toISOString().slice(0, 10),
      yearStart: yearStart.toISOString().slice(0, 10),
    };
  }

  const [DATE_FROM, setDATE_FROM] = useState("");
  const [DATE_TO, setDATE_TO] = useState("");
  const [dates, setDates] = useState({
    MONTH: new Date().getMonth() + 1,
    YEAR: new Date().getFullYear() - 1,
    region: null,
    location: null,
    department: null,
  });

  const getActualMonthYear = (
    selectedMonth: number,
    selectedYearLabel: string | number
  ) => {
    const yearLabel = selectedYearLabel?.toString?.();

    let startYear: number;
    let endYear: number;

    if (yearLabel?.includes("-")) {
      [startYear, endYear] = yearLabel.split("-").map(Number);
    } else {
      // Fallback: assume it's a single year like 2025, so derive end year
      startYear = parseInt(yearLabel);
      endYear = startYear + 1;
    }

    const actualYear = selectedMonth >= 4 ? startYear : endYear;

    return {
      month: selectedMonth,
      year: actualYear,
    };
  };

  const { month, year } = getActualMonthYear(parseInt(dates.MONTH), dates.YEAR);

  useEffect(() => {
    const dates1 = calculateDates(dates.YEAR, dates.MONTH, dates.MONTH, 4);
    setDATE_FROM(dates1.start);
    setDATE_TO(dates1.end);
  }, [dates]);

  const handleSingleLine = `${
    process.env.NEXT_PUBLIC_URL
  }/incentive/makeInsentive?compcode=${
    user?.Comp_Code
  }&DateFrom=${DATE_FROM}&DateUpto=${DATE_TO}&IOS=true&LocString=${
    dates.location ? dates.location : user?.branch
  }&yr=${year}&mnth=${month}`;

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const Inc_policy = () => {
    console.log(handleSingleLine, "handleSingleLine");
  };

  return (
    <div className="grid grid-cols-12 p-2 rounded-md  gap-4">
      <div className="col-span-12 xl:col-span-4  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="flex">
              <FaBoxOpen size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Incentive Reports" />
            </div>
            <Button variant={"print"} onClick={()=>history.back()}>
              Back
            </Button>
          </div>
        </div>
        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 my-2  p-2 items-center">
              <div className="col-span-6">
                <SelectSearch
                  selectedValue={dates?.MONTH?.toString()}
                  options={monthsArray}
                  title={"Month From"}
                  name={"MONTH"}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="col-span-6">
                <SelectSearch
                  selectedValue={dates?.YEAR?.toString()}
                  options={yearoptions}
                  title={"YEAR"}
                  name={"YEAR"}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="col-span-12">
                <SelectSearch
                  title={"Region"}
                  name={"region"}
                  options={Region}
                  selectedValue={dates.region}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="col-span-12">
                <SelectSearch
                  title={"Location"}
                  name={"location"}
                  options={Location}
                  selectedValue={dates.location}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="col-span-12">
                <SelectSearch
                  options={Division}
                  title={"Department"}
                  name={"department"}
                  selectedValue={dates.department}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="col-span-12 flex justify-center">
                <FileDownloader
                  className="lg:w-3/4 w-full"
                  url={handleSingleLine}
                  text="Incentive Report"
                  fileName="Incentive Report"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
