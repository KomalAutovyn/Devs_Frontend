"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

const columns1 = [
  { Header: "Month", accessor: "MonthName" },
  { Header: "Opening Balance", accessor: "OpeningBalance",align:"center" },
  { Header: "Employees Joined", accessor: "EmployeesJoined" ,align:"center" },
  { Header: "Employees Left", accessor: "EmployeesLeft" ,align:"center" },
  { Header: "Closing Balance", accessor: "ClosingBalance" ,align:"center" },
  { Header: "Attrition Rate %", accessor: "AttritionRate",align:"center"  },
];

const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false)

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
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dateRange, setDateRange] = useDateRange()
  const today = new Date(); // Current date
  const oneYearBack = new Date();
  oneYearBack.setFullYear(today.getFullYear() - 1);
  const [dates, setDates] = useState({
    DATE_FROM: dateRange.from || oneYearBack.toISOString().split('T')[0],
    DATE_TO: dateRange.to || currentDate,
  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsClicked(true)
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/attritionratio`,
        {
          multi_loc: user?.branch,
          DATEFROM: dates.DATE_FROM,
          DATETO: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setTabledata(result.data);
      setIsClicked(false)

    } catch (err) {
      console.log(err)
      setIsClicked(false)
    }
  };
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark   px-6 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <div className="flex items-center justify-between uppercase">
                  <FaUsers size={34} title="Payroll" />
                  <MediumTitle text={"Employee Attrition Ratio"} />

                </div>
              </div>
              <Button
                variant={"print"}
                onClick={() => {
                  history.back()
                }}
              >
                Back
              </Button>
            </div>
          </div>

        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3 flex gap-x-1">
            <AinputDate
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
            <AinputDate
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>
          <div className="md:col-span-12">
            <div>
              <DataTable
              height={"780px"}
              size={"text-lg"}
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={() => {
                  console.log("okk");
                }}
                filterPosition="FilterData"
                            numericFilterColumns={[]}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isClicked} />

    </div>
  );
};

export default Discountreport;
