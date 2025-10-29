"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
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
import { useRouter } from "next/navigation";
import { FaTools } from "react-icons/fa";

const Bookingdetails = () => {
  const [isClicked, setIsClicked] = useState(false);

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
    { Header: "Vehicle RegNo", accessor: "Veh_Req" },
    {
      Header: "Date",
      accessor: "Req_Date",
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
    { Header: "Customer Name", accessor: "Customer_Name" },
    { Header: "Customer MobileNo", accessor: "Customer_Mob" },
    { Header: "Invoice No", accessor: "Bill_No" },
    { Header: "Performa Invoice No", accessor: "Performa_Inv" },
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
    { Header: "Invoice Amount", accessor: "Inv_Amt" },
    { Header: "Payment Status", accessor: "Mode_Payment" },
    { Header: "Amount Paid", accessor: "Amount_Paid" },
    { Header: "Remark", accessor: "Remark" },
    { Header: "Driver Name", accessor: "Driver_Name" },
    {
      Header: "Location",
      accessor: "Loc_Code",
    },
    {
      Header: "To Branch",
      accessor: "To_Branch",
    },
  ];

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(1),
    DATE_TO: getCurrentDate(),
    branch: "",
  });

  const [tabledata, setTabledata] = useState([]);
  const [status, setStatus] = useState("1");
  const [filter, setFilter] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const IssueOption = [
    { label: "Pending", value: "1" },
    { label: "Update", value: "2" },
  ];

  const user = useCurrentUser();

  useEffect(() => {
    OutServiceView();
  }, []);

  const OutServiceView = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/OutServiceView`,
        {
          Location: user?.branch,
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsClicked(false);
      console.log(result.data, "result.data?.Result");
      setTabledata(result.data);
      setFilter(filterData(result?.data, status));
    } catch (error) {
      setIsClicked(false);
      console.error("Error occurred while making the get request:", error);
    }
  };

  const router = useRouter();
  const onRowDoubleClick = async (row) => {
    console.log(row, "komalnuwal");
   
  };

  function filterData(dataArray, status) {
    if (status == "1") {
      return dataArray.filter((item) => item.IsUpdate == null);
    } else if (status == "2") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.IsUpdate != null);
    }
  }

  const handleselectchange = (name: string, value: number) => {
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
        <div className="flex flex-col sm:flex-row items-center justify-between py-1">
          <h1 className="flex items-center gap-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
            <FaTools className="text-gray-700 dark:text-white" />
             OUT SERVICE VIEW
          </h1>
          <div className="flex flex-wrap gap-x-2">
            <Button variant={"print"} onClick={() => window.history.back()}>
              Back
            </Button>
     
            {/*
            <Button variant={"save"}>Apply Purchase Request</Button>
            <Button variant={"update"} onClick={Printdata}>
              Print
            </Button>
            */}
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
          {/* <div className="md:col-span-2">
            <SelectSearch
              title={"status"}
              options={IssueOption}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div> */}
          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={OutServiceView}>
              show
            </Button>
          </div>

          <div className="md:col-span-6"></div>
          <div className="font-bold  text-sm mt-2">TOTAL ROWS: {filter.length}</div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={filter}
                onRowDoubleClick={onRowDoubleClick}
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

export default Bookingdetails;
