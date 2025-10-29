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
import Swal from "sweetalert2";
import { FaTools } from "react-icons/fa";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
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
    { Header: "Sr No", accessor: "UTD" },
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
    { Header: "Customer MobileNo", accessor: "Cust_Mob" },
    { Header: "Purpose of Visit", accessor: "Visit_Purpose" },
    { Header: "From Branch", accessor: "From_Branch" },
    { Header: "Service Type", accessor: "Service_Type" },
    { Header: "Vehicle InBy", accessor: "Vehicle_InBy" },
    { Header: "Driver Name", accessor: "Driver_Name" },
    {
      Header: "Location",
      accessor: "Loc_Code",
    },
    {
      Header: "InTime",
      accessor: "InTime",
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
    {
      Header: "OutTime",
      accessor: "OutTime",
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
    { label: "Already Out", value: "2" },
    { label: "All", value: "3" },
  ];

  const user = useCurrentUser();

  useEffect(() => {
    employeeview();
  }, []);

  const employeeview = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/InServiceView`,
        {
          Location: user?.branch,
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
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
    console.log(row.Veh_Req, "row.Veh_Req");
    const a = btoa(row.Veh_Req);
    const I = btoa(row.UTD);
    if (row.OutTime == null) {
      router.push(
        `/autovyn/service/PicknDropCollection/Formsection?kjhvc=${a}&djf=${I}`
      );
    } else {
      showSideAlert("Already Out", "info");
      return;
    }
  };

  function filterData(dataArray, status) {
    if (status == "1") {
      return dataArray.filter((item) => item.OutTime == null);
    } else if (status == "2") {
      // Filter where Cre_Code is not null
      return dataArray.filter((item) => item.OutTime != null);
    } else if (status == "3") {
      return dataArray;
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
                <FaTools className="text-blue-600" /> {/* icon before text */}
                IN SERVICE VIEW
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
          <div className="font-bold  text-sm">TOTAL ROWS: {filter.length}</div>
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
