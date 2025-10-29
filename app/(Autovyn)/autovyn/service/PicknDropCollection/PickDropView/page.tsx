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
      Header: "Time",
      accessor: "time",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value
        const dateObj = new Date(value);
        if (isNaN(dateObj)) return ""; // Check if the date is invalid
        const hours = dateObj.getUTCHours().toString().padStart(2, "0");
        const minutes = dateObj.getUTCMinutes().toString().padStart(2, "0");
        const formattedTime = `${hours}:${minutes}`;
        return formattedTime;
      },
    },

    { Header: "Vehicle RegNo", accessor: "Veh_Req" },
    { Header: "Customer Name", accessor: "Customer_Name" },
    { Header: "Customer MobileNo", accessor: "Customer_Mob" },
    { Header: "Bill No", accessor: "Bill_No" },
    { Header: "Performa Invoice No", accessor: "Performa_Inv" },
    { Header: "Invoice Amount", accessor: "Inv_Amt" },
    {
      Header: "Driver Name",
      accessor: "Driver_Name",
    },
    {
      Header: "Driver MobileNo",
      accessor: "Driver_Mob",
    },
    // {
    //   Header: "Payment Status",
    //   accessor: "Mode_Payment",
    // },
    {
      Header: "Amount Paid",
      accessor: "Amount_Paid",
      align: "right",
    },
    {
      Header: "Short/Access",
      accessor: "Short_Access",
      align: "right",
    },
    // {
    //   Header: "Location",
    //   accessor: "Loc_Code",
    // },
  ];

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(),
    DATE_TO: getCurrentDate(-1),
    branch: "",
  });

  const [tabledata, setTabledata] = useState([]);
  const [popupdata, setPopupdata] = useState([]);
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
    { label: "Closed", value: "2" },
  ];

  const user = useCurrentUser();

  useEffect(() => {
    employeeview();
  }, []);

  const employeeview = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/PickDropView`,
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
    console.log(row.tran_id, "row.tran_id");
    if (status == "1") {
      router.push(
        `/autovyn/service/PicknDropCollection/Formsection?Tran_id1=${row.tran_id}`
      );
    }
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
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty">
      <FaTools className="" /> {/* icon before text */}
      PICK AND DROP COLLECTION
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
          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={employeeview}>
              show
            </Button>
          </div>

          <div className="md:col-span-4"></div>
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
