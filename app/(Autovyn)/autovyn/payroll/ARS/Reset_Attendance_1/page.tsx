"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import { HandleSaveEMPloyeded, FindMasters } from "@/action/EmpDed";
import axios from "axios";
import HashloaderComponent from "@/components/Templates/hashloader";

const ARS = () => {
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
  });

  const handleDateChange = async (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const [empcode, setEmpCode] = useState([]);
  const user = useCurrentUser();

  const [formdata, setFormData] = useState<FormData>({
    Created_by: user?.name || "",
    employeeData: {
      Ded_Type: null,
      Emp_Id: null,
      Emp_Name: null,
      Mnth: null,
      Rec_Date: "",
      Ded_Amt: null,
      Basic_Arr: null,
      HRA_ARR: null,
      Conv_Arr: null,
      Medical_Arr: null,
      Washing_Arr: null,
      Yr: null,
      Loc_Code: user?.branch,
      Ded_Rem: "",
      Created_by: user?.name || null,
    },
  });

  type FormData = {
    Created_by: string;
    employeeData: EmployeeData | null;
  };

  const handleInputChange = (name, value) => {
    setFormData((prevData) => {
      const updatedData = {
        ...prevData.employeeData,
        [name]: value,
      };

      let recDate = updatedData.Rec_Date;

      // Set Rec_Date when both Yr and Mnth are selected
      if (updatedData.Yr && updatedData.Mnth) {
        const year = parseInt(updatedData.Yr); // Get the selected year
        const month = parseInt(updatedData.Mnth); // Get the selected month
        const day = "01";

        recDate = `${year}-${month.toString().padStart(2, "0")}-${day}`;
      }

      return {
        ...prevData,
        employeeData: {
          ...updatedData,
          Rec_Date: recDate,
        },
      };
    });
  };

  useEffect(() => {
    findMasters();
  }, []);
  const findMasters = async () => {
    const response = await FindMasters(user);
    setEmpCode(response.data?.Employees);
  };

  const update = async () => {
    const Emp_Id = formdata.employeeData?.Emp_Id;
    const Comp_Code = user?.Comp_Code;
    const fromDate = new Date(dates?.DATE_FROM);
    const toDate = new Date(dates?.DATE_TO);

    const diffTime = toDate.getTime() - fromDate.getTime();
    const diffDays = diffTime / (1000 * 3600 * 24);

    if (diffDays > 32) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Date Range",
        text: "The date difference cannot be more than 31 days.",
      });
      return;
    }

    try {
      const month = fromDate.getMonth() + 1;
      const year = fromDate.getFullYear();

      const dateRangeRes = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/getOnlyFormattedDates`,
        {
          empcode: Emp_Id,
          month,
          year,
        },
        {
          headers: {
            compcode: Comp_Code,
          },
        }
      );

      const dateList = dateRangeRes?.data?.Dates || [];

      const formatToDDMMYYYY = (dateObj) => {
        const dd = String(dateObj.getDate()).padStart(2, "0");
        const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
        const yyyy = dateObj.getFullYear();
        return `${dd}/${mm}/${yyyy}`;
      };

      const formattedFromDate = formatToDDMMYYYY(fromDate);
      const formattedToDate = formatToDDMMYYYY(toDate);

      if (
        !dateList.includes(formattedFromDate) ||
        !dateList.includes(formattedToDate)
      ) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Date Selection",
          text: "Selected dates must be within the employee's attendance range.",
        });
        return;
      }

      const checkDate = toDate.toISOString().split("T")[0];

      const lockStatusRes = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/attandancelockedOrNot`,
        {
          checkDate,
          selectedLocations: 1,
          regionCode: 1,
        },
        {
          headers: {
            compcode: Comp_Code,
          },
        }
      );

      const lockResult = lockStatusRes?.data;
      if (!lockResult?.Status) {
        Swal.fire({
          icon: "error",
          title: "Attendance Locked",
          text: lockResult?.Message || "Salary is locked for this date.",
        });
        return;
      }

      // ✅ All checks passed — now update raw punch import
      const updateRes = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/updateRawPunchImport `,
        {
          Emp_Id,
          DATE_FROM: fromDate.toISOString().split("T")[0],
          DATE_TO: toDate.toISOString().split("T")[0],
        },
        {
          headers: {
            compcode: Comp_Code,
          },
        }
      );

      const updateResult = updateRes?.data;
      if (updateResult?.Status) {
        Swal.fire({
          icon: "success",
          title: "Update Successful",
          text: updateResult.Message,
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: updateResult.Message || "Could not update raw punch records.",
        });
      }
    } catch (error) {
      console.error("Error in update:", error);
      const errorMsg = error.response.data.Message;
      Swal.fire({
        icon: "error",
        title: "Error Occurred",
        text: `${errorMsg}` || "Error occurred while processing the update.",
      });
    }
  };

  return (
    <div className="grid grid-cols-12 md:col-span-12 lg:col-span-5 p-4 ">
      <div className="col-span-12 md:col-span-3"></div>
      <div className="col-span-12 md:col-span-6 shadow-signUp rounded-2xl bg-gray dark:bg-primary dark:bg-opacity-10">
        <div className="p-2">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 ">
            <div className="flex items-center justify-between py-1 gap-1">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <SmallTitle text={"RESET ATTENDANCE"} />
              <div className="flex ">
                <Button
                  size={"default"}
                  variant={"print"}
                  onClick={() => {
                    history.back();
                  }}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 mt-3 gap-2 px-2 ">
            <div className="col-span-12">
              <Eselect
                title={"Select Employee"}
                name={"Emp_Id"}
                initialValue={formdata.employeeData?.Emp_Id}
                option={empcode}
                handleInputChange={handleInputChange}
                h={9}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 mt-4 gap-2 px-2">
            <div className="col-span-12 sm:col-span-4">
              <Ainput
                title="DATE FROM"
                type="date"
                name="DATE_FROM"
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>

            <div className="col-span-12 sm:col-span-4">
              <Ainput
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 mt-4 px-2">
            <div className="col-span-12 sm:col-span-4">
              <Button variant={"update"} onClick={update}>
                Update
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ARS;
