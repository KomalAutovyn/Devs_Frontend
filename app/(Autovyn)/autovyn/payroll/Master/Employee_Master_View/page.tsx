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
    Header: "Employee Type",
    accessor: "EmployeeType",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "Department",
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
    Header: "Location",
    accessor: "Location",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "Region",
    accessor: "region1",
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
    Header: "MSPIN",
    accessor: "MSPN_Id",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "UAN NO",
    accessor: "UAN_No",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "LWF NO",
    accessor: "LWFNO",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "Pro Tax",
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
    Header: "PIN CODE",
    accessor: "PINCODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "STATE",
    accessor: "STATE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "PAYMENT MODE",
    accessor: "PAYMENTMODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "BANK NAME",
    accessor: "BANKNAME",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "IFSC CODE",
    accessor: "IFSC_CODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "BANK ACCOUNT NO",
    accessor: "BANKACCOUNTNO",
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
    Header: "PUNCH CODE",
    accessor: "PUNCHCODE",
    Cell: ({ value }) => (value ? String(value).toUpperCase() : ""),
  },
  {
    Header: "Android Id",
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
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "HRA",
    accessor: "HRA",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "CONVEYANCE",
    accessor: "Conveyance",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "MEDICAL",
    accessor: "Medical",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "OTHER",
    accessor: "OTHER",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "UNIFORM",
    accessor: "Uniform",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "WASHING",
    accessor: "Washing",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "GROSS SALARY",
    accessor: "Gross_Salary",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
  {
    Header: "ANNUAL SALARY",
    accessor: "ANNUAL_GROSS",
    align: "right",
    Cell: ({ value }) => (value != null ? Number(value).toFixed(2) : "0"),
  },
];

const EmployeePage = () => {
  const [data, setData] = useState([]);
  const [tableCount, setTableCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();

  useEffect(() => {
    // Fetch your data from an API or use a static array
    // Replace this with your actual data fetching logic
    const showapi = async () => {
      setIsLoading(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/employee/EmployeeMasterView`,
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

  const doubleclick = async (row) => {
    setIsLoading(true);
    console.log(row, "rowww");
    router.push(`/autovyn/payroll/Master/Employee_Master?UTD=${row?.EMPCODE}`);
  };

  const [showLeftEmployees, setShowLeftEmployees] = useState(false);

  const filteredData = data.filter((emp) => {
    const isLeft = emp.LASTWOR_NEWDATE !== null && emp.LASTWOR_NEWDATE !== "";
    return showLeftEmployees ? isLeft : !isLeft;
  });

  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {" "}
            <div className="flex">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Employee Master View" />
            </div>
               <Button
            variant={"print"}
            onClick={() => history.back()}
          // disabled={SaveDisable}
          >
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
          {/* <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
            Total Rows :- {tableCount}
          </div> */}

          <div className="md:col-span-12 -mt-0 md:-mt-10">
            {/* <DataTable
              columns={columns}
              data={filteredData}
              onRowDoubleClick={doubleclick}
              filterPosition="FilterData"
              numericFilterColumns={[]}
                onRowCountChange={setTableCount}
            /> */}

            <PaginatedTable
              onRowDoubleClick={doubleclick}
              columns={columns}
              data={filteredData}
            />
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default EmployeePage;
