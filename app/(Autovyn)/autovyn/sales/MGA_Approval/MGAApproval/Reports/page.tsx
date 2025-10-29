"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "./_reprotsection";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RowSpacingIcon } from "@radix-ui/react-icons";
import { IoIdCard } from "react-icons/io5";
import { FaTag } from "react-icons/fa";

const Bookingdetails = () => {
  const [isClicked, setIsClicked] = useState(false);
  const [check, setCheck] = useState(true);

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
  const columns1 = [
    { Header: "Sr No", accessor: "tran_id" },
    {
      Header: "Bill Date",
      accessor: "Bill_Date",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    {
      Header: "Customer Id",
      accessor: "Ledger_Id",
    },
    { Header: "Customer Name", accessor: "Ledger_Name" },
    { Header: "Bill No", accessor: "Bill_No" },
    { Header: "Customer Mobile", accessor: "Mobile2" },
    { Header: "MGA Promised Amt", accessor: "MGAPromisedAmt" },
    { Header: "Issued MGA amount", accessor: "Inv_Amt" },
    { Header: "Requested MGA amount", accessor: "MGARequestedAmt" },
    { Header: "Location", accessor: "Location" },
    { Header: "Customer Status", accessor: "Cust_Status" },
    {
      Header: "Approver 1 Status",
      accessor: "Approval_1_Status",
    },
    {
      Header: "Approver 2 status",
      accessor: "Approval_2_Status",
    },
  ];

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(),
    DATE_TO: getCurrentDate(-1),
    branch: user?.branch,
  });

  const [tabledata, setTabledata] = useState([]);
  const [status, setStatus] = useState("4");
  const [filter, setFilter] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const IssueOption = [
    { label: "Pending", value: "1" },
    { label: "Approved", value: "2" },
    { label: "Rejected", value: "3" },
    { label: "No Cases", value: "4" },
  ];

  useEffect(() => {
    employeeview();
  }, []);

  const employeeview = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/MGAReport`,
        {
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      console.log(result?.data, "resul");
      setTabledata(result.data);

      if (status === "4") {
        setFilter(result?.data);
      } else {
        setFilter(filterData(result?.data, status));
      }
    } catch (error) {
      setIsClicked(false);
      console.error("Error occurred while making the get request:", error);
    }
  };

  const onRowDoubleClick = async (row) => {
    console.log(row);
  };

  function filterData(dataArray, status) {
    if (status == "1") {
      return dataArray.filter(
        (item) => item.Fin_Appr === null && item.utd != null
      );
    } else if (status == "2") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.Fin_Appr === 1);
    } else if (status == "3") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.Fin_Appr === 0);
    } else if (status == "4") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.utd === null);
    }
  }

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  const reset = () => {
    setStatus("4");
    setFilter(tabledata);
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty">
                <FaTag size={20} className="" title="MGA" />
                <span>REPORT SECTION</span>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title={"status"}
              options={IssueOption}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div>
          <div className=" mt-6 flex gap-x-2">
            <Button onClick={employeeview} variant={"update"} className="ml-2">
              show
            </Button>
            <Button onClick={reset} variant={"save"}>
              Reset
            </Button>
          </div>

          <div className="md:col-span-4"></div>
          <div className="md:col-span-6 flex">
            <div className="bg-[rgb(255,255,100)] bg-opacity-40 w-5 h-5 rounded-md mr-1"></div>
            <div className="text-xs font-semibold mr-4">Pending Cases</div>
            <div className="bg-[rgb(200,255,200)] w-5 h-5 rounded-md mr-1"></div>
            <div className="text-xs font-semibold mr-4">Approve Cases</div>
            <div className="bg-[rgb(150,150,255)] w-5 h-5 rounded-md mr-1"></div>
            <div className="text-xs font-semibold mr-4">Rejected Cases</div>
            <div className="bg-[rgb(255,150,150)] w-5 h-5 rounded-md mr-1"></div>
            <div className="text-xs font-semibold mr-4">No Cases</div>
          </div>

          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                check={check}
                selectValue="UTD"
                data={filter}
                onRowDoubleClick={onRowDoubleClick}
              />
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
