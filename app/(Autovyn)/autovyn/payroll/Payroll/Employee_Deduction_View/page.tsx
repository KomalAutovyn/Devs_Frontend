"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog2";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input";
import SmallTitle from "@/components/atoms/smallTitle";
import Swal from "sweetalert2";
import { HandleUpdateEMPloyeded, findAll, FindMasters } from "@/action/EmpDed";
import axios from "axios";
import AinputDate from "@/components/atoms/dateInput";
import SelectSearch from "@/components/atoms/Select";
import { FaUsers } from "react-icons/fa";


type EmployeeData = {
  Ded_Type: number | null;
  Emp_Id: string | null;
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
  Ded_Rem: string;
  Created_by: string | null;
};

type FormData = {
  Created_by: string;
  UTD: string | null;
  employeeData: EmployeeData | null;
};

const EMP = () => {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [empcode, setEmpCode] = useState([]);
      const [tableCount, setTableCount] = useState(0)
  // const [DedType, setDedType] = useState(deductionTypes);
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
  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(1),
    DATE_TO: getCurrentDate(),
    DedType: ""
  });
  const [formdata, setFormData] = useState<FormData>({
    Created_by: user?.name || "",
    UTD: null,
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

  const year = [
    { value: "2023", label: "2023" },
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
    { value: "2028", label: "2028" },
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






  useEffect(() => {
    findMasters();
  }, []);
  const findMasters = async () => {
    setIsLoading(true);
    const response = await FindMasters(user);
    setEmpCode(response.data?.Employees);
    // setDedType(response.data?.DeductionType);
    setIsLoading(false);
  };

  const router = useRouter();

  const columns = [
    { Header: "SrNo", accessor: "UTD", width: 20, align: "center" },
    {
      Header: "Employee Id",
      accessor: "Emp_Id",
      width: 20,
      align: "center",
    },
    {
      Header: "Employee Name",
      accessor: "Emp_Name",
      width: 20,
      align: "center",
    },
    {
      Header: "Department",
      accessor: "Department",
      width: 20,
      align: "center",
    },
    {
      Header: "Section",
      accessor: "Section",
      width: 20,
      align: "center",
    },
    {
      Header: "Designation  ",
      accessor: "EMPLOYEEDESIGNATION",
      width: 20,
      align: "center",
    },
    {
      Header: "Location",
      accessor: "Location",
      width: 20,
      align: "center",
    },
    {
      Header: "Region",
      accessor: "Region",
      width: 20,
      align: "Region",
    },


    {
      Header: "Deduction Type",
      accessor: "DedName",
      width: 10,
      align: "center",
    },
    {
      Header: "Amount",
      accessor: "Amount",
      width: 10,
      align: "center",
    },
    {
      Header: "Deduction MONTH",
      accessor: "Mnth",
      width: 10,
      align: "center",
    },

    {
      Header: "Year",
      accessor: "Yr",
      width: 10,
      align: "center",
    },
    {
      Header: "Deduction Remark",
      accessor: "Ded_Rem",
      width: 10,
      align: "center",
    },
  ];

  useEffect(() => {
    const fetchdata = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      setEmpCode(response.data?.data);
    };
    fetchdata();
  }, []);

  const fetchdata = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/empded/findAllbyfilter`,
        {
          Created_by: user?.name,
          filterData: dates
        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );

      setTabledata(response.data.data[0] || [{}]);
      // Assuming you want to return the data received from the API call
    } catch (error) {
      console.error("Error fetching advanced deductions for user:", error);
      return { error: "Unknown Error Found" }; // Return a meaningful error message
    }


  };
  useEffect(() => {
    fetchdata();
  }, []);
  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      employeeData: {
        ...prevData.employeeData,
        [name]: value,
      },
    }));
  };

  // new code 
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };




  const handleRowDoubleClick = (rowData) => {
    setFormData((prevData) => ({
      ...prevData,
      UTD: rowData.UTD,
      employeeData: {
        ...prevData.employeeData,
        Ded_Type: rowData.Ded_Type?.toString() ?? null,
        Emp_Id: rowData.Emp_Id?.toString() ?? null,
        Emp_Name: rowData.Emp_Name ?? null,
        Mnth: rowData.Mnth?.toString() ?? null,
        Rec_Date: rowData.Rec_Date,
        Ded_Amt: rowData.Amount ?? null,
        Basic_Arr: rowData.Basic_Arr ?? null,
        HRA_ARR: rowData.HRA_ARR ?? null,
        Conv_Arr: rowData.Conv_Arr ?? null,
        Medical_Arr: rowData.Medical_Arr ?? null,
        Washing_Arr: rowData.Washing_Arr ?? null,
        Yr: rowData.Yr?.toString() ?? null,
        Ded_Rem: rowData.Ded_Rem,
        Created_by: user?.name ?? null,
      },
    }));

    setIsDialogOpen(true);
  };

  const handledata = async () => {
    if (formdata.employeeData?.Emp_Id == null) {
      Swal.fire({
        icon: "warning",
        title: "",
        text: "Name Cannot be empty",
      });

    } if (formdata.employeeData?.Ded_Rem == null) {
      Swal.fire({
        icon: "warning",
        title: "",
        text: "Remark Cannot be empty",
      });

    }
    else {
      const response = await HandleUpdateEMPloyeded(formdata, user);
      setIsDialogOpen(false);
      if (response == 200) {
        await fetchdata();
      }
    }
  };
  return (
    <main>
      <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">

      <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty  capitalize items-center justify-between gap-x-2 flex ">
                <FaUsers size={34} className="" title="Payroll" />
                <div>EMPLOYEE DEDUCTION VIEW</div>

              </div>
              <div className="ms-auto flex">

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

        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          {/* <div className="md:col-span-2">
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

          </div> */}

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



          <div className="md:col-span-3">
            <SelectSearch
              title="Ded Type"
              options={DedType}
              name={"DedType"}
              handleInputChange={handleDateChange}
              selectedValue={dates.DedType?.toString()}
              isSelectAll={true}
            />
          </div>

          <div className="md:col-span-2 mt-6 mr-5">
            <Button onClick={fetchdata} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
        </div>
     <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
            Total Rows :- {tableCount}
          </div>
        <div className="p-2">
          <DataTable
            onRowDoubleClick={handleRowDoubleClick}
            columns={columns}
            data={tabledata}
            title={"employee deduction"}
            onRowCountChange={setTableCount}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-md xs:h-[550px] bg-off dark:bg-dark ">
            <DialogHeader>
              <DialogDescription>
                <div className="p-2">
                  <div className="rounded-t bg-white  dark:bg-dark mb-0 px-6 py-1  mt-8">
                    <div className="flex items-center justify-between py-1 gap-1">
                      <SmallTitle text={"Employee Deduction Update"} />
                      <div className="flex ">
                        <Button variant={"save"} onClick={handledata}>
                          Update
                        </Button>
                      </div>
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
                        disabled={true}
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
                        disabled={true}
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
                        disabled={true}
                      />
                    </div>
                    <div className="col-span-12 sm:col-span-4">
                      <AinputDate
                        type={"date"}
                        title={"Deduction Date"}
                        name={"Rec_Date"}
                        handleInputChange={handleInputChange}
                        value={formdata.employeeData?.Rec_Date?.slice(0, 10)}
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
                        max={1000000}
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

                  <div className="grid grid-cols-12 gap-4 mt-2 px-2 ">
                    <div className="col-span-12 sm:col-span-3"></div>
                    <div className="col-span-12 sm:col-span-6 "></div>
                    <div className="col-span-12 sm:col-span-3"></div>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
};

export default EMP;
