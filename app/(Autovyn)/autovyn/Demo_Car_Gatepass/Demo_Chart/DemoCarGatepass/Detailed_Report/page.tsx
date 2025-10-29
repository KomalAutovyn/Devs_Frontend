"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import AinputDate from "@/components/atoms/dateInput";
import FileViewer from "@/components/atoms/FileviewerBank";
import { Car, BadgeCheck, Wallet } from "lucide-react";

const columns1 = [
  {
    Header: "SRNo.",
    accessor: "UTD",
    width: 10,
  },
  {
    Header: "Veh Reg No.",
    accessor: "VEH_REG",
    width: 10,
  },
  {
    Header: "Request Date",
    accessor: "Req_NewDate",
    width: 10,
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
    Header: "Requestor Name",
    accessor: "EmployeeName",
    width: 10,
  },
  {
    Header: "Requestor Code",
    accessor: "EMPCODE",
    width: 10,
  },
  {
    Header: "Department Type",
    accessor: "Department_Type",
    width: 10,
  },
  {
    Header: "GP Type",
    accessor: "GP_TYPE",
    width: 10,
  },
  {
    Header: "Sub GP Type",
    accessor: "test_drive_type",
    width: 10,
  },
  {
    Header: "Location",
    accessor: "test_drive_location",
    width: 10,
  },
  { Header: "FromBranch", accessor: "From_Loc" },
  {
    Header: "ToBranch",
    accessor: "InterBranch_Loc",
    width: 10,
  },
  {
    Header: "Model Name",
    accessor: "Model_Name",
    width: 10,
  },
  {
    Header: "Customer Name",
    accessor: "CUSTOMER_NAME",
    width: 10,
  },
  {
    Header: "Customer MobileNo",
    accessor: "CUSTOMER_MOBILE",
    width: 10,
  },
  {
    Header: "Driver Name",
    accessor: "DRIVER_NAME",
    width: 10,
  },
  {
    Header: "Driver Number",
    accessor: "DRIVER_NUMBER",
    width: 10,
  },
  {
    Header: "Fuel Amount",
    accessor: "Amount",
    width: 10,
  },
  {
    Header: "Fuel Quantity",
    accessor: "Quantity",
    width: 10,
  },
  {
    Header: "Out Date",
    accessor: "OUT_DATE",
    width: 10,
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
    Header: "Out Time",
    accessor: "ACT_OUT_TIME",
    width: 10,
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
    Header: "In Date",
    accessor: "IN_DATE",
    width: 10,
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
    Header: "IN Time",
    accessor: "ACT_IN_TIME",
    width: 10,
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
    Header: "Time Duration",
    accessor: "TIME_DURATION",
    width: 10,
  },
  {
    Header: "Out KM",
    accessor: "LAST_KM",
    width: 10,
  },
  {
    Header: "In KM",
    accessor: "KM",
    width: 10,
  },
  {
    Header: "KM Range",
    accessor: "KM_DRIVEN",
    width: 10,
  },
  {
    Header: "Remark",
    accessor: "REMARK",
    width: 10,
  },
  {
    Header: "Approver1 Name",
    accessor: "Appr1_Name",
    width: 10,
  },
  {
    Header: "Approver1 Remark",
    accessor: "Appr_1_Rem",
    width: 10,
  },
  {
    Header: "Approver Status",
    accessor: "Approver_Status",
    width: 10,
  },
  {
    Header: "Guard Name",
    accessor: "Guard_Name",
    width: 10,
  },
  {
    Header: "Guard Status",
    accessor: "Guard_Status",
    width: 10,
  },
  {
    Header: "Out Doc Status",
    accessor: "OUT_DOC",
    width: 10,
  },
  {
    Header: "In Doc Status",
    accessor: "IN_DOC",
    width: 10,
  },
  {
    Header: "Out Document",
    Cell: ({ row }) => {
      const { Out_Image } = row.original; // Access SMBPath directly from the row data
      return Out_Image ? (
        <div className="">
          <FileViewer
            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${Out_Image}`}
          />
        </div>
      ) : null; // Don't render anything if SMBPath is missing
    },
  },
  {
    Header: "IN Document",
    Cell: ({ row }) => {
      const { In_Image } = row.original; // Access SMBPath directly from the row data
      return In_Image ? (
        <div className="">
          <FileViewer
            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${In_Image}`}
          />
        </div>
      ) : null; // Don't render anything if SMBPath is missing
    },
  },
  {
    Header: "Activate Status",
    accessor: "activate_status",
    width: 10,
  },
  {
    Header: "Document",
    Cell: ({ row }) => {
      const { DOCUMENT_PATH } = row.original;

      console.log(
        `https://erp.autovyn.com/backend/fetch?filePath=${DOCUMENT_PATH}`,
        "komal"
      );

      return DOCUMENT_PATH ? (
        <div className="">
          <FileViewer
            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${DOCUMENT_PATH}`}
          />
        </div>
      ) : null;
    },
  },
];

const Discountreport1 = ({ back }) => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [status, setStatus] = useState(1);
  const [Filter, setFilter] = useState([]);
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
    status: 1,
  });
  const [tabledata, setTabledata] = useState([]);
  const [count, setcount] = useState(0);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const Statusop = [
    { value: 1, label: "Out" },
    { value: 2, label: "In" },
    { value: 3, label: "Complete" },
  ];
  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DemoCar/DetailedReport`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "dkdk");
      setTabledata(result.data.Result);
      console.log(result?.data.Result, status, "status");
      // setFilter(filterData(result?.data.Result, status));
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  useEffect(() => {
    data();
  }, []);

  function filterData(dataArray, status) {
    console.log(dataArray, status, "dataarray");
    if (status == "1") {
      return dataArray.filter(
        (item) => item.ACT_OUT_TIME != null && item.ACT_IN_TIME == null
      );
    } else if (status == "2") {
      return dataArray.filter(
        (item) => item.ACT_OUT_TIME != null && item.ACT_IN_TIME != null
      );
    } else if (status == "3") {
      return dataArray;
    }
  }

  const handleselectchange = (name: string, value: number) => {
    console.log(value, "komalnuwal");
    setStatus(value);
    setFilter(filterData(tabledata, value));
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex items-center justify-between">
              {/* Left: Icon + Text */}
              <div className="flex items-center gap-2">
                <Car size={34} />
                <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  DETAILED REPORT
                </div>
              </div>

              {/* Right: Back Button */}
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <AinputDate
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2">
            <AinputDate
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          {/* <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Statusop}
              name="status"
              handleInputChange={handleselectchange}
              selectedValue={status.toString()}
            />
          </div> */}
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="md:col-span-12 "></div>
          <div className="md:col-span-3 font-semibold text-exit">
            No. of Entries: {count}
          </div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                onRowCountChange={setcount}
                columns={columns1}
                data={tabledata}
                selectValue="UTD"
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

export default Discountreport1;
