"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import SmallTitle from "@/components/atoms/smallTitle";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { HandleSaveEMPloyeded, FindMasters } from "@/action/EmpDed";
import axios from "axios";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
import { FaUsers } from "react-icons/fa";

type EmployeeData = {
  Ded_Type: number | null;
  Emp_Id: number | null;
  Emp_Name: string | null;
  Mnth: number | null;
  Rec_Date: string;
  Ded_Amt: number | null;
  Basic_Arr: number | null;
  HRA_ARR: number | null;
  Conv_Arr: number | null;
  Medical_Arr: number | null;
  Washing_Arr: number | null;
  Yr: number | null;
  Loc_Code: number | null;
  Ded_Rem: string;
  Created_by: string | null;
  status: string | null;

};

type FormData = {
  Created_by: string;
  employeeData: EmployeeData | null;
};

export default function page({ }) {
  const user = useCurrentUser();

  const [empcode, setEmpCode] = useState([]);
  // const [DedType, setDedType] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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

  const months = [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
    { value: "4", label: "4" },
    { value: "5", label: "5" },
    { value: "6", label: "6" },
    { value: "7", label: "7" },
    { value: "8", label: "8" },
    { value: "9", label: "9" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
  ];

  const year = [
    { value: "2023", label: "2023" },
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
    { value: "2028", label: "2028" },
  ];


  const DedType = [
    { value: "1", label: "TDS" },
    { value: "2", label: "MOB DED" },
    { value: "3", label: "ADVANCE" },
    { value: "4", label: "UNIFORM" },
    { value: "5", label: "OTHER" },
    { value: "6", label: "IPAD" },
    { value: "7", label: "ARREAR" },
    { value: "8", label: "MISC DED" },
    { value: "9", label: "MED CLAIM" },
    { value: "10", label: "NEW UNIFORM" },
    { value: "11", label: "LOAN ADVANCE" },
    { value: "12", label: "OTHER ADVANCE" },
    { value: "13", label: "PENULTY" },
    { value: "14", label: "OUTSTANDING" },
    { value: "15", label: "INCENTIVE" },
  ];



  useEffect(() => {
    findMasters();
  }, []);
  const findMasters = async () => {
    setIsLoading(true);
    const response = await FindMasters(user);
    setEmpCode(response.data?.Employees);
    setIsLoading(false);
  };
  function calculateDates(year: any, monthStart: any, monthEnd: any, month: any) {
    const fiscalYearstart = parseInt(monthStart) >= 4 ? year : year + 1;
    const fiscalYearend = parseInt(monthEnd) >= 4 ? year : year + 1;
    const startDate = new Date(fiscalYearstart, parseInt(monthStart) - 1, 2);
    const yearStart = new Date(year, parseInt(month) - 1, 2);
    const endDate = new Date(fiscalYearend, parseInt(monthEnd), 1);
    return {
      start: startDate.toISOString().slice(0, 10),
      end: endDate.toISOString().slice(0, 10),
      yearStart: yearStart.toISOString().slice(0, 10),
    };
  }

  // const handleInputChange = (name, value) => {
  //   setFormData((prevData) => {
  //     const updatedData = {
  //       ...prevData.employeeData,
  //       [name]: value,
  //     };

  //     let recDate = updatedData.Rec_Date;

  //     // Set Rec_Date when both Yr and Mnth are selected
  //     if (updatedData.Yr && updatedData.Mnth) {
  //       const year = parseInt(updatedData.Yr); // Get the selected year
  //       const month = parseInt(updatedData.Mnth); // Get the selected month
  //       const day = "01";

  //       recDate = `${year}-${month.toString().padStart(2, "0")}-${day}`;
  //     }

  //     return {
  //       ...prevData,
  //       employeeData: {
  //         ...updatedData,
  //         Rec_Date: recDate,
  //       },
  //     };
  //   });
  // };


  const GetBalanceByDedType = async (user, dedType, month, year, Emp_Id) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/empded/getbalancebyded_type`,
        {
          Emp_Id: Emp_Id,
          Ded_Type: dedType,
          Mnth: month,
          Yr: year,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      return response?.data;
    } catch (error) {
      console.error("Error fetching balance by Ded Type:", error);
      throw error;
    }
  };
  const [balanceMessage, setBalanceMessage] = useState('')


  const handleInputChange = async (name, value) => {
    setFormData((prevData) => {
      const updatedData = {
        ...prevData.employeeData,
        [name]: value,
      };

      let recDate = updatedData.Rec_Date;

      // Set Rec_Date automatically when both Yr and Mnth are selected
      if (updatedData.Yr && updatedData.Mnth) {
        const year = parseInt(updatedData.Yr);
        const month = parseInt(updatedData.Mnth);
        recDate = `${year}-${month.toString().padStart(2, "0")}-01`;
      }

      return {
        ...prevData,
        employeeData: {
          ...updatedData,
          Rec_Date: recDate,
        },
      };
    });

    // ✅ Check if we can call the API
    if (
      (name === "Mnth" || name === "Yr" || name === "Ded_Type") &&
      (formdata.employeeData?.Mnth || name === "Mnth" && value) &&
      (formdata.employeeData?.Yr || name === "Yr" && value) &&
      (formdata.employeeData?.Ded_Type || name === "Ded_Type" && value) &&
      (formdata.employeeData?.Emp_Id || name === "Emp_Id" && value)
    ) {
      const Mnth = name === "Mnth" ? value : formdata.employeeData?.Mnth;
      const Yr = name === "Yr" ? value : formdata.employeeData?.Yr;
      const Ded_Type = name === "Ded_Type" ? value : formdata.employeeData?.Ded_Type;
      const Emp_Id = name === "Emp_Id" ? value : formdata.employeeData?.Emp_Id;

      if (Mnth && Yr && Ded_Type && Emp_Id) {
        try {
          setIsLoading(true);
          const res = await GetBalanceByDedType(user, Ded_Type, Mnth, Yr, Emp_Id);
          setIsLoading(false);
          console.log(res, "resssss")
          if (res.success && res?.data) {
            const amount = res.data || res.data || 0;
            setFormData((prevData) => ({
              ...prevData,
              employeeData: {
                ...prevData.employeeData,
                Ded_Amt: amount,
              },
            }));

            const empCode = formdata.employeeData?.Emp_Id;
            const dedTypeLabel =
              DedType.find((d) => d.value === Ded_Type)?.label || Ded_Type;

            const message = `Employee: ${empCode || "N/A"} | Deduction Type: ${dedTypeLabel} | Deduction Amount: ₹${amount}`;
            setBalanceMessage(message);
          } else {
            console.log("No Data Found")
            setBalanceMessage('');
          }
        } catch (error) {
          setIsLoading(false);
          console.log("Unable to fetch balance data. Please try again later.")
          setBalanceMessage('');
        }
      }
    }
  };





  const handledata = async () => {
    if (!formdata.employeeData?.Emp_Id) {
      Swal.fire({
        icon: "warning",
        title: "Please Select Employee",
        text: "Name Cannot be empty...!",
      });
      return;
    }
    if (!formdata.employeeData?.Rec_Date) {
      Swal.fire({
        icon: "warning",
        title: "Please Select Deduction Date",
        text: "Date Cannot be empty...!",
      });
      return;
    }

    if (!formdata.employeeData?.Ded_Type) {
      Swal.fire({
        icon: "warning",
        title: "Please Select deduction type",
        text: "deduction type Cannot be empty...!",
      });
      return;
    }


    if (!formdata.employeeData?.Ded_Amt) {
      Swal.fire({
        icon: "warning",
        title: "Please Select Deduction Amount",
        text: "Deduction Amount Cannot be empty...!",
      });
      return;
    }

    else {
      setIsLoading(true);

      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/empded/insertData`,
          formdata,
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );

        setIsLoading(false);
        if (response.data.success === false && response.data.message === "Record already exists") {
          const existing = response.data.data;

          // 🔔 Ask user for confirmation before overwriting
          const result = await Swal.fire({
            icon: "warning",
            title: "Record Already Exists",
            text: "Do you want to load and update existing record?",
            showCancelButton: true,
            confirmButtonText: "Yes, update",
            cancelButtonText: "No, keep current",
          });

          if (result.isConfirmed) {
            // ✅ Load existing data into form
            setFormData({
              Created_by: user?.name || "",
              employeeData: {
                Ded_Type: existing.Ded_Type?.toString() ?? null,
                Emp_Id: existing.Emp_Id ?? null,
                Emp_Name: existing.Emp_Name ?? null,
                Mnth: existing.Mnth?.toString() ?? null,
                Rec_Date: existing.Rec_Date?.split("T")[0] || "",
                Ded_Amt: existing.Ded_Amt ?? null,
                Basic_Arr: existing.Basic_Arr ?? null,
                HRA_ARR: existing.HRA_ARR ?? null,
                Conv_Arr: existing.Conv_Arr ?? null,
                Medical_Arr: existing.Medical_Arr ?? null,
                Washing_Arr: existing.Washing_Arr ?? null,
                Yr: existing.Yr?.toString() ?? null,
                Loc_Code: existing.Loc_Code ?? user?.branch,
                Ded_Rem: existing.Ded_Rem ?? "",
                Created_by: user?.name || null,
                status: 1
              },
            });

            Swal.fire({
              icon: "info",
              title: "Loaded Existing Data",
              text: "You can now update and save changes.",
            });
          } else {
            Swal.fire({
              icon: "info",
              title: "Cancelled",
              text: "Existing data was not loaded. You can change your input and try again.",
            });
          }
        }




        else if (response.data.success === true) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: "Deduction Added..!",
          });

          // ✅ Now reset only if insertion was successful
          setFormData({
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
              status: null
            },
          });
        }
      } catch (err) {
        console.error("Insert Error:", err.response.data.message);
        const errrorMessage = err?.response?.data?.message || "error:"
        setIsLoading(false);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: `${errrorMessage}` || "Something went wrong while saving the deduction.",
        });
      }
    }


  }


  const formatDateToYYYYMMDD = (dateString) => {
    if (!dateString) return ""; // Handle empty or undefined date
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };


  return (
    <div className="grid grid-cols-12 md:col-span-12 lg:col-span-5 p-4 ">
      <div className="col-span-12 md:col-span-3"></div>
      <div className="col-span-12 md:col-span-6 shadow-signUp rounded-2xl bg-gray dark:bg-primary dark:bg-opacity-10">
        <div className="p-2">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 ">
            <div className="flex items-center justify-between py-1 gap-1">
              <FaUsers size={34} title="Payroll" />
              <SmallTitle text={"Employee Deduction"} />
              <div className="flex ">
                <Button variant={"save"} onClick={handledata}>
                  Save
                </Button>
              </div>
              <Button
                size="default"
                variant="print"
                onClick={() => history.back()}
              >
                Back
              </Button>
            </div>

          </div>

          <div className="grid grid-cols-12 mt-2 gap-2 px-2 ">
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

          <div className="grid grid-cols-12 mt-2 gap-2 px-2">
            <div className="col-span-12 sm:col-span-4">
              <Eselect
                title={"Select a Month:"}
                name={"Mnth"}
                option={months}
                initialValue={formdata.employeeData?.Mnth}
                handleInputChange={handleInputChange}
                h={9}
              />
            </div>
            <div className="col-span-12 sm:col-span-4">
              <Eselect
                title={"Year"}
                name={"Yr"}
                option={year}
                initialValue={formdata.employeeData?.Yr}
                handleInputChange={handleInputChange}
                h={9}
              />
            </div>
            <div className="col-span-12 sm:col-span-4">
              <AinputDate
                type={"date"}
                title={"Deduction Date"}
                name={"Rec_Date"}
                handleInputChange={handleInputChange}
                value={formatDateToYYYYMMDD(formdata.employeeData?.Rec_Date)}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 mt-1 px-2">
            <div className="col-span-12 sm:col-span-4">
              <Ainput
                type={"number"}
                title={"Deduction Amount"}
                handleInputChange={handleInputChange}
                value={formdata.employeeData?.Ded_Amt}
                name={"Ded_Amt"}
              />
            </div>
            {/* <div className="col-span-12 sm:col-span-4">
              <Ainput
                type={"date"}
                title={"A/C Expiry Date"}
                name={"A/C_Expiry_Date"}
                handleInputChange={handleInputChange}
                value={formdata}
              />
            </div> */}
            <div className="col-span-12 sm:col-span-4">
              <Eselect
                title={"Deduction Type"}
                name={"Ded_Type"}
                initialValue={formdata.employeeData?.Ded_Type}
                option={DedType}
                handleInputChange={handleInputChange}
                h={9}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 mt-2 px-2">
            <div className="col-span-12">
              <Ainput
                type={"text"}
                title={"Deduction Remark"}
                name={"Ded_Rem"}
                handleInputChange={handleInputChange}
                value={formdata.employeeData?.Ded_Rem}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 mt-2 px-2">
            <div className="col-span-12 flex justify-center">
              {balanceMessage && (
                <div className="text-sm font-medium p-2 rounded-lg shadow-sm bg-green-100 text-green-800">
                  <span className="bg-green-100 text-green-800"> {balanceMessage}</span>
                </div>
              )}
            </div>
          </div>


        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
