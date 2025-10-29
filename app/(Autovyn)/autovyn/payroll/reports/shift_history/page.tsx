"use client";
import DataTable from "@/components/Templates/reactTable2";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import { FaUsers } from "react-icons/fa";

export default function page() {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);

  const formatDateToDDMMYYYY = (dateString: any) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};
const formatDateTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}-${month}-${year} ${hours}:${minutes}`;
};

const columns = [
  {
    Header: "EMPLOYEE CODE",
    accessor: "EMPCODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "Attendance Date",
    accessor: "Atn_Date",
    Cell: ({ value }) => (value ? formatDateToDDMMYYYY(value) : ""),
  },
  {
    Header: "Shift",
    accessor: "Shift",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "Created By",
    accessor: "Created_By",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
      Header: "Created At",
      accessor: "Created_At",
      Cell: ({ value }) => {
        if (value) {
          const date = new Date(value);
    
          const formattedDate = `${("0" + date.getUTCDate()).slice(-2)}-${(
            "0" + (date.getUTCMonth() + 1)
          ).slice(-2)}-${date.getUTCFullYear()} ${("0" + date.getUTCHours()).slice(
            -2
          )}:${("0" + date.getUTCMinutes()).slice(-2)}`;
    
          return formattedDate;
        } else return "";
      },
    },
  {
    Header: "Modification Date",
    accessor: "MOD_DATE",
    Cell: ({ value }) => (value ? formatDateToDDMMYYYY(value) : ""),
  },
  {
    Header: "Modification By",
    accessor: "MOD_USER",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "Location",
    accessor: "Location_Name",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
];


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

  const [isLoading, setIsLoading] = useState(false);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    ShowShiftChangeData();
  }, []);

const ShowShiftChangeData = async () => {
  setIsLoading(true);
  console.log(dates, "date");

  try {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/employee/Shift_Change_History_Report`,
      {
        Loc_code: user?.branch,
        DateFrom: dates?.DATE_FROM,
        DateTo: dates?.DATE_TO,
      },
      {
        headers: { compcode: user?.Comp_Code },
      }
    );

    console.log(result, "Shift Change History Data");
    setTabledata(result?.data?.result);
  } catch (error) {
    console.error("Error fetching Shift Change History Report:", error);
  } finally {
    setIsLoading(false);
  }
};


    const [count, setCount] = useState<number>(0);

 

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase justify-between flex gap-x-2">
                <FaUsers size={30} className="" title="Payroll" /> Shift History Report
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="lg:col-span-1 md:col-span-2 lg:mt-5 mt-2 md:mt-5">
            <Button
              variant={"save"}
              className="mt-1 w-full"
              color="primary"
              onClick={ShowShiftChangeData}
            >
              show
            </Button>
          </div>
          <div className="col-span-12 lg:col-span-7 md:col-span-6 sm:col-span-6 font-bold px-4"></div>
          <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4">
            Total Rows :- {count}
          </div>
          <div className="col-span-12 -mt-0 md:-mt-11">
            <DataTable
              columns={columns}
              data={tabledata}
             onRowDoubleClick={()=>{console.log("hello")}}
              filterPosition="FilterData"
              numericFilterColumns={[]}
              onRowCountChange={setCount}
            />
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
