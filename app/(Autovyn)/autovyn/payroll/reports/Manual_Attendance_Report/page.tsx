"use client";
import DataTable from "@/components/Templates/reactTable2";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import { FaUsers } from "react-icons/fa";

export default function page() {
  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    const monthStr = month < 10 ? "0" + month : String(month);
    const dayStr = day < 10 ? "0" + day : String(day);
    return `${year}-${monthStr}-${dayStr}`;
  }

  const formatDate = (dateString: any) => {
    if (!dateString) return "";
  
    const date = new Date(dateString);
  
    const day = String(date.getDate()).padStart(2, "0");
    const month = date.toLocaleString("en-US", { month: "short" }); // 👉 Sep, Oct, etc.
    const year = date.getFullYear();
  
    return `${day} ${month} ${year}`;
  };

  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });

  const columns = [
    {
      Header: "REGION",
      accessor: "Region",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "LOCATION",
      accessor: "Location",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "DIVISION",
      accessor: "Division",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "DEPARTMENT",
      accessor: "Department",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "DESIGNATION",
      accessor: "Designation",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "EMPCODE",
      accessor: "EmpCode",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "EMPLOYEE NAME",
      accessor: "EmployeeName",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "ATTENDANCE DATE",
      accessor: "AttendanceDate",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    { Header: "SHIFT START TIME", accessor: "ShiftStartTime" },
    { Header: "SHIFT END TIME", accessor: "ShiftEndTime" },
    {
      Header: "IN TIME",
      accessor: "InTime",
      Cell: ({ value }: { value: any }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "OUT TIME",
      accessor: "OutTime",
      Cell: ({ value }: { value: any }) => {
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "STATUS",
      accessor: "Status",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "IN MANUAL",
      accessor: "InManual",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "OUT MANUAL",
      accessor: "OutManual",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "IS MOBILE PUNCH",
      accessor: "IsMobilePunch",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "MISPUNCH REASON",
      accessor: "MispunchReason",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "MISCPUNCH REMARK",
      accessor: "MispunchRemark",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "SPL REMARK",
      accessor: "SPLRemark",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "APPROVER1 NAME",
      accessor: "Approver1",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "APPROVER1 REMARK",
      accessor: "Appr_1_Rem",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "APPROVER2 NAME",
      accessor: "Approver2",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "APPROVER2 REMARK",
      accessor: "Appr_2_Rem",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "APPROVER3 NAME",
      accessor: "Approver3",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "APPROVER3 REMARK",
      accessor: "Appr_3_Rem",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
  ];

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    ShowData();
  }, []);

  const ShowData = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/mispunchReport`,
        {
          EmpLoc: user?.branch,
          DateFrom: dates?.DATE_FROM,
          DateTo: dates?.DATE_TO,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      console.log(result, "ViewData");
      setTabledata(result?.data?.result ? result.data.result : []);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onRowDoubleClick = async (row: any) => {
    console.log(row, "rowData");
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase justify-between flex gap-x-2">
                <FaUsers size={30} className="" title="Payroll" />Mispunch Report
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
              onClick={ShowData}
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
              onRowDoubleClick={onRowDoubleClick}
              height={"400px"}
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
