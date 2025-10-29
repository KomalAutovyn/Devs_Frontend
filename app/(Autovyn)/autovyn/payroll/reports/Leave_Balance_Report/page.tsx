"use client";
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import SelectSearch from "@/components/atoms/Select";
import Swal from "sweetalert2";
import PaginatedTable from "@/components/Templates/PaginatedTable";
import { FaUsers } from "react-icons/fa";

export default function page() {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);

  function showSideAlert(message: any, type: any) {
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

  const months = [
    { value: "01", label: "01" },
    { value: "02", label: "02" },
    { value: "03", label: "03" },
    { value: "04", label: "04" },
    { value: "05", label: "05" },
    { value: "06", label: "06" },
    { value: "07", label: "07" },
    { value: "08", label: "08" },
    { value: "09", label: "09" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
  ];

  const getCurrentFinancialYear = () => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const financialYearStartMonth = 3;
    if (currentDate.getMonth() < financialYearStartMonth) {
      return currentYear - 1;
    }
    return currentYear;
  };

  const generateFinancialYearsArray = () => {
    const currentYear = getCurrentFinancialYear();
    const financialYears = [];

    for (let i = 0; i < 5; i++) {
      const startYear = currentYear - i;
      const endYear = startYear + 1;
      financialYears.push({
        value: `${startYear}`,
        label: `${startYear}`,
      });
    }
    return financialYears;
  };

  const yearoptions = generateFinancialYearsArray();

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
    {
      Header: "LEAVE TYPE",
      accessor: "Leave_Lable",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "LEAVE MONTH",
      accessor: "Leave_Mnth",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },

    {
      Header: "OPENING BALANCE",
      accessor: "Op_Bal",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "GEN LEAVE ",
      accessor: "Gen_Lev",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "AVAIL LEAVE",
      accessor: "Avail_Lev",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "CL BALANCE",
      accessor: "Cl_Bal",
      Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
    },
    {
      Header: "LEAVE YEAR",
      accessor: "Leave_Yr",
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
    DATE_FROM: "",
    DATE_TO: "",
  });

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const ShowData = async () => {
    if (!dates?.DATE_FROM) {
      showSideAlert("Please select month.", "warning");
      return;
    }

    if (!dates?.DATE_TO) {
      showSideAlert("Please select year.", "warning");
      return;
    }
    console.log(dates, "date");

    try {
      setIsLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/LeaveBalanceReport`,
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
                <FaUsers size={30} className="" title="Payroll" />  Leave Balance Report
              </div>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
          <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
            <SelectSearch
              selectedValue={dates.DATE_FROM}
              options={months}
              title={"month"}
              name={"DATE_FROM"}
              handleInputChange={handleDateChange}
              redlabel="*"
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <SelectSearch
              selectedValue={dates.DATE_TO?.toString()}
              options={yearoptions}
              title={"year"}
              name={"DATE_TO"}
              handleInputChange={handleDateChange}
              redlabel="*"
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
            <PaginatedTable
              onRowDoubleClick={() => {
                console.log("hello");
              }}
              columns={columns}
              data={tabledata}
            />
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
