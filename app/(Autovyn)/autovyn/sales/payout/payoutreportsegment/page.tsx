"use client";
import React, { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import FselectMulti from "@/components/atoms/Fselectmulti";
import AinputDate from "@/components/atoms/dateInput";
import { FaTag } from "react-icons/fa";
import Ainput from "@/components/atoms/Input";

const columns1 = [
  { Header: "Branch Name", accessor: "loc_code" },
  { Header: "Apr", accessor: "April", align: "right" },
  { Header: "May", accessor: "May", align: "right" },
  { Header: "Jun", accessor: "June", align: "right" },
  { Header: "Jul", accessor: "July", align: "right" },
  { Header: "Aug", accessor: "August", align: "right" },
  { Header: "Sep", accessor: "September", align: "right" },
  { Header: "Oct", accessor: "October", align: "right" },
  { Header: "Nov", accessor: "November", align: "right" },
  { Header: "Dec", accessor: "December", align: "right" },
  { Header: "Jan", accessor: "January", align: "right" },
  { Header: "Feb", accessor: "February", align: "right" },
  { Header: "March", accessor: "March", align: "right" },
  { Header: "Total", accessor: "Total", align: "right" },
];
const options = [
  { label: "All", value: "All" },
  { label: "Arena", value: "Arena" },
  { label: "Nexa", value: "Nexa" },
  { label: "Commercial", value: "Commercial" },
];
const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [status, setStatus] = useState(null);
  const [filter, setFilter] = useState([]);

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

  function getFinancialYearStartDate() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = month >= 4 ? today.getFullYear() : today.getFullYear() - 1;
    return `${year}-04-01`;
  }

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getFinancialYearStartDate(),
    DATE_TO: currentDate,
  });
  const [tabledata, setTabledata] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  function filterData(dataArray, status) {
    if (status === "All") {
      // Filter where Cre_Code is null
      return dataArray;
    } else if (status === "Arena") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) =>
        item.branch_name.toLowerCase().includes("arena")
      );
    } else if (status === "Nexa") {
      return dataArray.filter((item) =>
        item.branch_name.toLowerCase().includes("nexa")
      );
    } else if (status === "Commercial") {
      return dataArray.filter((item) =>
        item.branch_name.toLowerCase().includes("commercial")
      );
    } else {
      return dataArray;
    }
  }
  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };
  const data = async () => {
    const Br_Segment = dates.Br_Segment.map((item) => item.value);
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutfinancersegmenteport`,
        {
          multi_loc: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          Br_Segment: Br_Segment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result?.data, "slsl");
      setTabledata(result?.data);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };
  const [Br_Segment, setBr_Segment] = useState([]);
  useEffect(() => {
    PreData();
  }, []);
  const PreData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/Predata`,
        {
          branch: user?.branch,
          DATE_FROM: dates.DATE_FROM,
          DATE_TO: dates.DATE_TO,
          // monthFrom: dashbord.monthFrom,
          // monthTo: dashbord.monthTo,
          // year: dashbord.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // setBr_Location(response.data.Br_Location)
      setBr_Segment(response.data.Br_Segment);
      // setLocation(response.data.Locations)
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaTag size={20} className="" />
                  <span>FINANCE PAYOUT REPORT (CHANNEL WISE)</span>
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
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
<div className="md:col-span-3 flex gap-x-2">
              {/* DATE FROM */}
              <div className="w-1/2">
                <Ainput
                  title="Date From"
                  type="date"
                  name="DATE_FROM"
                  value={dates.DATE_FROM}
                  handleInputChange={handleDateChange}
                />
              </div>
              <div className="w-1/2">
                <Ainput
                  title="Date To"
                  type="date"
                  name="DATE_TO"
                  value={dates.DATE_TO}
                  handleInputChange={handleDateChange}
                />
              </div>
            </div>
          <div className="col-span-12 md:col-span-3 sm:col-span-6">
            <div className="col-span-12 lg:col-span-2 mt-1">
              <FselectMulti
                initialValue={dates.Br_Segment?.toString()}
                name={"Br_Segment"}
                option={Br_Segment}
                handleInputChange={handleDateChange}
                title="Segment"
                errorMsg={!Br_Segment.length ? "No options Found" : ""}
                isMulti={true}
                setFirst={true}
              />
            </div>
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <div>
              <DataTable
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
