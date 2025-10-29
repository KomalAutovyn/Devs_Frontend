"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card1";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import { cn } from "@/lib/utils";
import HashloaderComponent from "@/components/Templates/hashloader";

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

export default function App() {
  const user = useCurrentUser();
  const [Mssage, setMssage] = useState(0);
  const [tabledata, setTabledata] = useState([]);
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

  const columns = [
    {
      Header: "Empcode",
      accessor: "EmpCode",
      width: 10,
    },
    {
      Header: "Employee Name",
      accessor: "EmpName",
      width: 10,
    },
    {
      Header: "Month",
      accessor: "Month",
      width: 10,
    },
    {
      Header: "Year",
      accessor: "Year",
      width: 10,
    },
    {
      Header: "Create Roster",
      accessor: "Yaear",
      width: 20,
      Cell: ({ row }) => {
        const handleClick = () => {
          CheckRoasterForEmp({
            empcode: row.original.EmpCode,
            month: row.original.Month,
            year: row.original.Year,
          });
        };

        return (
          <Button
            variant={"save"}
            className="w-full md:w-8/12 md:text-xs"
            onClick={handleClick}
          >
            Create Roster
          </Button>
        );
      },
    },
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

    for (let i = 0; i < 6; i++) {
      // Increase loop to 6 to include 2025
      const year = currentYear - i + 1; // +1 ensures 2025 is included
      financialYears.push({
        value: `${year}`,
        label: `${year}`, // Only display the start year
      });
    }
    return financialYears;
  };

  const yearoptions = generateFinancialYearsArray();

 

  const getCurrentMonth = () => {
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-based
    return currentMonth < 10 ? `0${currentMonth}` : `${currentMonth}`;
  };
  const currentDate = new Date();
  const [isClicked, setIsClicked] = useState(false);
  const [dates, setDates] = useState({
    month: getCurrentMonth(),
    year: currentDate.getFullYear(),
  });
  const handleAssetEMpReport = async () => {
    if (!dates.month) {
      showSideAlert("Please select Month", "info");
      return;
    }
    if (!dates.year) {
      showSideAlert("Please select year", "info");
      return;
    }
    if (Mssage === 1) {
      showSideAlert("Already Created", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/CreateRoaster`,
        {
          month: dates.month,
          year: dates.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      // const colorData = response.data?.Result;
      console.log(response.data, "aa");
   
      if (response.data.success == true) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Roster Created Successfully",
        });
      }
      // window.location.reload();
    } catch (error) {
      console.error("Error fetching attendance data:", error);
    }
  };

  const CheckRoaster = async () => {
    if (!dates.month) {
      showSideAlert("Please select Month", "info");
      return;
    }
    if (!dates.year) {
      showSideAlert("Please select year", "info");
      return;
    }
    try {
      setIsClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/CheckRoastercreated`,
        {
          month: dates.month,
          year: dates.year,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      // const colorData = response.data?.Result;
      console.log(response.data, "aa");
      if (!response.data.Result || response.data.Result.length === 0) {
        showSideAlert(
          "Roster already Created for the selected month and year.",
          "info"
        );
        setTabledata([]);
        setIsClicked(false);
        setMssage(1)
        return;
      }
      setTabledata(response.data.Result);
      setIsClicked(false);
    } catch (error) {
      console.error("Error fetching attendance data:", error);
      setIsClicked(false);
    }
  };

  const CheckRoasterForEmp = async ({ empcode, month, year }) => {
    console.log("Selected Employee:", empcode, month, year);
  
    try {
      const confirmed = await Swal.fire({
        icon: "question",
        title: `Create Roster`,
        text: `Do you want to create the Roster for EmpCode: ${empcode}?`,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        showCancelButton: true,
      });
  
      if (confirmed.isConfirmed) {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/CreateRoaster`,
          {
            empcode,
            month,
            year,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
  
        if (response.data.success) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: `Roster created successfully for EmpCode: ${empcode}`,
          });
        }
      }
      await CheckRoaster()
    } catch (error) {
      console.error("Error creating Roster:", error);
    }
  };
  
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    CheckRoaster();
  }, []);

  const handleTableClick = (row) => {};

  return (
    <div className="grid grid-cols-12 p-2 rounded-md  gap-3">
      <div className="col-span-12 xl:col-span-4 bg-grey bg-opacity-10 dark:bg-opacity-10 dark:bg-primary shadow-lg rounded">
        <div className="rounded-t shadow bg-white dark:bg-dark mb-0 px-6 py-1 items-center flex justify-between ">
          <div className="grid grid-cols-12  rounded-md gap-4">
            <div className="col-span-12">
              <MediumTitle text={"All Roster Creation"} />
            </div>
          </div>
        </div>
        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 my-2  p-2 items-center">
              <div className="col-span-12">
                <SelectSearch
                  selectedValue={dates.month}
                  options={months}
                  title={"month"}
                  name={"month"}
                  handleInputChange={handleDateChange}
                />
              </div>

              <div className="col-span-12">
                <SelectSearch
                  selectedValue={dates.year?.toString()}
                  options={yearoptions}
                  title={"year"}
                  name={"year"}
                  handleInputChange={handleDateChange}
                />
              </div>

              <div className="col-span-12 my-2">
                <Button
                  variant={"update"}
                  className="w-full "
                  onClick={handleAssetEMpReport}
                >
                  Creater Roster For All
                </Button>
              </div>
              <div className="col-span-12">
                <Button
                  variant={"save"}
                  className="w-full "
                  onClick={CheckRoaster}
                >
                  Roster not created
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="col-span-12 xl:col-span-8 bg-grey bg-opacity-10 dark:bg-opacity-10 dark:bg-primary shadow-lg rounded">
        <div className="justify-center ">
          <Card className={cn("w-full")}>
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase justify-between flex gap-x-2">
                  <FaUsers size={30} className="" title="Payroll" /> Roster Not Created
                </div>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 px-2 rounded-md  w-full">
              <div className="col-span-12 xl:col-span-12">
                <div className="py-2"></div>

                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={handleTableClick}
                  filterPosition="FilterData"
                  numericFilterColumns={[]}
                />
              </div>
              <div className="py-6"></div>
            </CardContent>
            <HashloaderComponent isLoading={isClicked} />
          </Card>
        </div>
      </div>
    </div>
  );
}
