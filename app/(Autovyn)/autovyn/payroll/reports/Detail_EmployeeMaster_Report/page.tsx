"use client";

import React, { useState, useEffect } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import SmallTitle from "@/components/atoms/smallTitle";
import DataTable from "@/components/Templates/reactTable";
import HashloaderComponent from "@/components/Templates/hashloader";
import PaginatedTable from "@/components/Templates/PaginatedTable2";

const formatDate = (dateString: any) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" }); // 👉 Sep, Oct, etc.
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
};
// Define your columns
 
const columns = [
  {
    Header: "EMPCODE",
    accessor: "EMPCODE",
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
    Header: "DESIGNATION",
    accessor: "EMPLOYEEDESIGNATION",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "LOCATION",
    accessor: "Location",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "REGION",
    accessor: "region1",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PUNCH CODE",
    accessor: "PUNCHCODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  { Header: "OFFICIAL MOBILE NO", accessor: "MOBILENO" },
  { Header: "PERSONAL MOBILE NO", accessor: "PERMOBILENO" },
  {
    Header: "JOINING DATE",
    accessor: "JOININGDATE",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "DATE OF BIRTH",
    accessor: "DATEOFBIRTH",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "PAN NO",
    accessor: "PANNO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "AADHAR NO",
    accessor: "AADHARNO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PF NO",
    accessor: "PFNO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  { Header: "PF PER", accessor: "PFPER" },
  {
    Header: "PF NUMBER",
    accessor: "PFNUMBER",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "ESI NO",
    accessor: "ESINO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "ESI NUMBER",
    accessor: "ESINUMBER",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "LWFNO",
    accessor: "LWFNO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PRO TAX",
    accessor: "pro_tax",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "FATHER NAME",
    accessor: "FATHERNAME",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "MOTHER NAME",
    accessor: "MOTHERNAME",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "SPOUSE NAME",
    accessor: "SPOUSENAME",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PERMANENT ADDRESS",
    accessor: "PERMANENTADDRESS1",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PINCODE",
    accessor: "PINCODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "CITY",
    accessor: "CITY",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "STATE",
    accessor: "STATE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "BANK NAME",
    accessor: "BANKNAME",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "ACCOUNT TYPE",
    accessor: "ACCOUNT_TYPE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "BANK ACCOUNT NO",
    accessor: "BANKACCOUNTNO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "IFSC CODE",
    accessor: "IFSC_CODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PAYMENT CODE",
    accessor: "PAYMENTMODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "ACCOUNT HOLDER NAME",
    accessor: "Emp_Ac_Name",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "SALARY HOLD",
    accessor: "SALARYHOLD",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "EMPLOYEE SHIFT",
    accessor: "EMPPLOYEESHIFT",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "WEEKLY OFF",
    accessor: "WEEKLYOFF",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "ANDROID ID",
    accessor: "Android_id",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "IMEI",
    accessor: "IEMI",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "CATEGORY",
    accessor: "CATEGORY",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "CLUSTER",
    accessor: "CLUSTER",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "CHANNEL",
    accessor: "CHANNEL",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "COSTCENTRE",
    accessor: "COSTCENTRE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "INTERVIEW DATE",
    accessor: "Interview_NEWDate",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "EMPLOYEE STATUS",
    accessor: "EMP_STATUS",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PROBATION PERIOD",
    accessor: "PROBATIONPERIOD",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PROBATION PERIOD DATE",
    accessor: "Prob_period",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "OFFICIAL EMAIL",
    accessor: "CORPORATEMAILID",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "SKILLS",
    accessor: "SKILLS",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PASSPORT NO",
    accessor: "PASSPORTNO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PASSPORT EXPIRY DATE",
    accessor: "PASSEXPIRYNEWDATE",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "DRIVING LICENCE",
    accessor: "DRIVINGLIC_ISSUEPALACE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "DRIVING LICENCE ISSUE DATE",
    accessor: "DRIVINGLIC_NEWISSUEDATE",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "FATHER MOBILE NO",
    accessor: "Father_Mob",
  },
  {
    Header: "MOTHER MOBILE NO",
    accessor: "MOTHERCONTACTNO",
  },
  {
    Header: "RELIGION",
    accessor: "RELNEWCODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PERSONAL EMAIL",
    accessor: "ALTERNET_MAIL",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "ANNIVERSARY DATE",
    accessor: "DOMDATE",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "BLOOD GROUP",
    accessor: "BLOODGROUP",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "HEIGHT",
    accessor: "EMPHEIGHT",
  },
  {
    Header: "WEIGHT",
    accessor: "EMPWEIGHT",
  },
  {
    Header: "LAST WORK DATE",
    accessor: "LASTWOR_NEWDATE",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "EFFECTIVE DATE",
    accessor: "Effective_date",
    Cell: ({ value }) => (value ? formatDate(value) : ""),
  },
  {
    Header: "BASIC",
    accessor: "BASICSALARY",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "HRA",
    accessor: "HRA",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "CONVEYANCE",
    accessor: "Conveyance",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "MEDICAL",
    accessor: "Medical",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "OTHER",
    accessor: "OTHER",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "UNIFORM",
    accessor: "Uniform",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "WASHING",
    accessor: "Washing",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "GROSS SALARY",
    accessor: "Gross_Salary",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
  {
    Header: "ANNUAL SALARY",
    accessor: "ANNUAL_GROSS",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0.00"),
  },
];

const EmployeePage = () => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();

  useEffect(() => {
    // Fetch your data from an API or use a static array
    // Replace this with your actual data fetching logic
    const showapi = async () => {
      setIsLoading(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/employee/EmployeeMasterDetailedView`,
          {
            Loc_code: user?.branch,
          },
          {
            headers: { compcode: user?.Comp_Code, name: user?.name },
          }
        );
        console.log(result.data.Result, "result.data.Result");
        setData(result.data.Result);
      } catch (error) {
        console.error("Error", error);
      } finally {
        setIsLoading(false);
      }
    };

    showapi();
  }, []);

  const router = useRouter();



  const [showLeftEmployees, setShowLeftEmployees] = useState(false);

  const filteredData = data.filter((emp) => {
    const isLeft = emp.LASTWOR_NEWDATE !== null && emp.LASTWOR_NEWDATE !== "";
    return showLeftEmployees ? isLeft : !isLeft;
  });

  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
      <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase justify-between flex gap-x-2">
                            <FaUsers size={30} className="" title="Payroll" /> Employee Details View
                        </div>
                        <Button variant={"print"} onClick={() => window.history.back()}>
                            Back
                        </Button>
                    </div>
                </div>
      </div>
      <div className="col-span-12 mt-2 p-2 rounded bg-white items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div>
          <Button
            variant="save"
            onClick={() => setShowLeftEmployees((prev) => !prev)}
          >
            {showLeftEmployees
              ? "View Active Employees"
              : "View Left Employees"}
          </Button>
          {/* <PaginatedTable columns={columns} data={data} onRowDoubleClick={doubleclick} /> */}
          <div className="md:col-span-12 -mt-0 md:-mt-10">
<PaginatedTable columns={columns} data={filteredData}
              onRowDoubleClick={() => console.log('komal')}
             
            />
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default EmployeePage;
