"use client";
import { cn } from "@/lib/utils";
import { FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Ainput from "@/components/atoms/Input";
import { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";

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


export default function CardDemo({ className, ...props }: CardProps) {
  const user = useCurrentUser();
  const { toast } = useToast();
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
  function getCurrentMonthFirstDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = 1; // First day of the current month

    // Ensure two-digit formatting for month and day
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return `${year}-${month}-${day}`;
  }
  function getCurrentMonthLastDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // Current month (0-indexed)

    // Create a date object for the first day of the next month
    const firstDayOfNextMonth = new Date(year, month + 1, 1);

    // Subtract one day to get the last day of the current month
    const lastDate = new Date(firstDayOfNextMonth - 1);

    // Get the day, month, and year
    const lastDay = lastDate.getDate();
    const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
    const lastYear = lastDate.getFullYear();

    // Ensure two-digit formatting for month and day
    const formattedMonth = lastMonth < 10 ? '0' + lastMonth : lastMonth;
    const formattedDay = lastDay < 10 ? '0' + lastDay : lastDay;

    return `${lastYear}-${formattedMonth}-${formattedDay}`;
  }
  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const LastDayOfCurrentMonth = getCurrentMonthLastDate();
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const initialCreTargets = {
    Loc_Code: user?.branch,
    Created_By: user?.name,
    Perferred: null,
    Insurance_Company: null,
    UTD: null,
    Valid_From: firstDayOfCurrentMonth,
    Valid_Upto: LastDayOfCurrentMonth
  };
  const [Formdata, setFormdata] = useState(initialCreTargets);
  const [tabledata1, setTabledata1] = useState([]);
  const [errors, setErrors] = useState({});
  const [showUpdateButton, setShowUpdateButton] = useState(false);

  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/ViewInsuranceCompany`,
        { branch: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setTabledata1(response.data.result);
    } catch (error) {
      // Handle the error here
      console.error(
        "An error occurred while fetching advanced deduction data:",
        error
      );
      // Optionally, show an error message to the user
    }
  };

  const saveData = async () => {
    if (!Formdata.Insurance_Company) {
      showSideAlert("Enter Insurance Company", "info");
      return;
    }
    if (!Formdata.Valid_From) {
      showSideAlert("Enter Valid From Date", "info");
      return;
    }
    if (!Formdata.Valid_Upto) {
      showSideAlert("Enter Valid Upto Date", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/SaveInsuranceCompany`,
        Formdata,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Saved successfully",
      });
      await fetchData();
      setFormdata(initialCreTargets);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error?.response.data.message,
      });
    }
  };

  const updateData = async () => {
    if (!Formdata.Insurance_Company) {
      showSideAlert("Enter Insurance Company", "info");
      return;
    }
    if (!Formdata.Valid_From) {
      showSideAlert("Enter Valid From Date", "info");
      return;
    }
    if (!Formdata.Valid_Upto) {
      showSideAlert("Enter Valid Upto Date", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Dealsheet/UpdateInsuranceCompany`,
        Formdata,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Updated successfully",
      });
      await fetchData();
      setFormdata(initialCreTargets);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error?.response.data.message,
      });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const columns1 = [
    { Header: "SRNo.", accessor: "UTD" },
    { Header: "Insurance Company", accessor: "Insurance_Company" },
    { Header: "Perferred", accessor: "Perferred" },
    { Header: "Valid From", accessor: "Valid_From" },
    { Header: "Valid Upto", accessor: "Valid_Upto" },
  ];

  const handleRowDoubleClick = (rowData) => {
    setFormdata((prev) => ({
      ...prev,
      Perferred: rowData.Perferred,
      Insurance_Company: rowData.Insurance_Company,
      UTD: rowData.UTD,
      Valid_From: rowData.Valid_From,
      Valid_Upto: rowData.Valid_Upto
    }));
    setShowUpdateButton(true);
  };
  const yesNo = [
    { value: 'Yes', label: 'Yes' },
    { value: 'No', label: 'No' }
  ]
  return (
    <main className="grid grid-cols-12 w-full gap-2">
      <div className="col-span-12 xl:col-span-4  md:col-span-12 ">
        <div className="justify-center p-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="col-span-6  md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <FaUsers size={34} className="" title="Payroll" />
                </div>
              </div>
              <div className="col-span-6  md:col-span-6 md:gap-2">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    back
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-3">
            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <Ainput
                value={Formdata?.Insurance_Company}
                handleInputChange={handleInputChange}
                title="Insurance Company"
                name={"Insurance_Company"}
                type="text"
              />
            </div>

            <div className="lg:col-span-12 md:col-span-12 col-span-12">
              <SelectSearch
                selectedValue={Formdata?.Perferred}
                options={yesNo}
                title="Perferred Insurance (Y/N)"
                name={"Perferred"}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="lg:col-span-12 md:col-span-12 col-span-12 flex gap-x-2">
              <Ainput
                value={Formdata?.Valid_From}
                handleInputChange={handleInputChange}
                title="Valid From"
                name={"Valid_From"}
                type="date"
              />

              <Ainput
                value={Formdata?.Valid_Upto}
                handleInputChange={handleInputChange}
                title="Valid Upto"
                name={"Valid_Upto"}
                type="date"
              />
            </div>

            <Button
              className="lg:col-span-12 md:col-span-12 col-span-12 mt-4"
              variant="save"
              onClick={saveData}
              disabled={showUpdateButton}
            >
              Save
            </Button>
            {showUpdateButton && (
              <Button
                className="lg:col-span-12 md:col-span-12 col-span-12 mt-4"
                variant="update"
                onClick={updateData}
              >
                Update
              </Button>
            )}

            <div className="py-28"></div>
            <div className="py-8"></div>
          </div>
        </div>
      </div>
      <div className="col-span-12 xl:col-span-8  md:col-span-12 mt-1">
        <div className="justify-center  ">
          <Card className={cn("w-full", className)} {...props}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6  ">
              <div className="flex items-center justify-start ">
                <FaUsers size={34} className="" title="Payroll" />
                <div className="p-1 ">
                  <MediumTitle text={`ALL Insurance Companies`} />
                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12 ">
                <DataTable
                  columns={columns1}
                  data={tabledata1}
                  onRowDoubleClick={handleRowDoubleClick}
                  filterPosition="FilterData"
                            numericFilterColumns={[]}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
