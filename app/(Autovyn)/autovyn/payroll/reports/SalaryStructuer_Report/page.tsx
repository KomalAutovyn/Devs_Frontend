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

  const formatDate = (dateString: any) => {
    if (!dateString) return "";
  
    const date = new Date(dateString);
  
    const day = String(date.getDate()).padStart(2, "0");
    const month = date.toLocaleString("en-US", { month: "short" }); // 👉 Sep, Oct, etc.
    const year = date.getFullYear();
  
    return `${day} ${month} ${year}`;
  };
  

  const columns = [
    {
      Header: "EMPLOYEE CODE",
      accessor: "Emp_Code",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "EMPLOYEE NAME",
      accessor: "EMPLOYEENAME",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "GENDER",
      accessor: "GENDER",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "EMPLOYEE TYPE",
      accessor: "EmployeeType",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "DEPARTMENT",
      accessor: "Department",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "SECTION",
      accessor: "SECTION",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "EMPLOYEE DESIGNATION",
      accessor: "EMPLOYEEDESIGNATION",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "LOCATION",
      accessor: "Location",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    { Header: "GROSS SALARY", accessor: "Gross_Salary" },
    { Header: "BASIC", accessor: "Basic" },

    { Header: "HRA", accessor: "HRA" },
    { Header: "CONVEYANCE ", accessor: "Conveyance" },
    { Header: "MEDICAL", accessor: "Medical" },
    { Header: "OTHER", accessor: "Other" },
    { Header: "SALARY DIFF.", accessor: "Salary_Difference" },
    {
      Header: "LOCATION CODE",
      accessor: "Loc_Code",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    { Header: "SERVER ID", accessor: "ServerId" },
    {
      Header: "REC DATE",
      accessor: "Rec_date",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    {
      Header: "EFFECTIVE DATE",
      accessor: "Effective_date",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    { Header: "UNIFORM", accessor: "Uniform" },
    { Header: "WASHING", accessor: "Washing" },
    { Header: "EXPORT TYPE", accessor: "Export_Type" },
    {
      Header: "ENTR USER",
      accessor: "ENTR_USER",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "ENTR DATE",
      accessor: "ENTR_DATE",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    { Header: "ENTR_ IME", accessor: "ENTR_TIME" },
    {
      Header: "ENTR PC",
      accessor: "ENTR_PC",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "MODIFIED USER",
      accessor: "Mod_User",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "MODIFIED DATE",
      accessor: "MOD_DATE",
      Cell: ({ value }) => (value ? formatDate(value) : ""),
    },
    { Header: "MODIFIED TIME", accessor: "MOD_TIME" },
    { Header: "MODIFIED PC", accessor: "MOD_PC" },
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
    ShowData();
  }, []);

  const ShowData = async () => {
    setIsLoading(true);
    console.log(dates, "date");

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/SalaryStructerReport`,
        {
          Loc_code: user?.branch,
          DateFrom: dates?.DATE_FROM,
          DateTo: dates?.DATE_TO,
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      console.log(result, "ViewData");
      console.log(result.data.result);
      setTabledata(result?.data?.result);
    } catch (error) {
      console.error("Error", error);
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
                <FaUsers size={30} className="" title="Payroll" /> Salary Structure Report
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
              onRowDoubleClick={() => {
                console.log("hello");
              }}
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
