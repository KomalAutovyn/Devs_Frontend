"use client";
import React, { MouseEventHandler, useEffect, useState } from "react";
import Employeemini from "@/components/Templates/Employeemini";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const EmpTabs = ({ }) => {
  const [activeTab, setActiveTab] = useState<number>(1);
  const user = useCurrentUser();
  const [table, setTable] = useState([]);

  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    // Extract the tab number from the dataset if available, otherwise default to  1
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };
  const fetchdata = async () => {
    const data = {
      multi_loc12: user?.branch,
      Created_by: user?.name,
    };
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/SmEmplData`,
        data,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response.data.data);
      setTable(response.data.data);
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
    }
  };

  useEffect(() => {
    if (activeTab === 2) {
      fetchdata(); // fetch data when "Update" tab is active
    }
  }, [activeTab]);

  const columns1 = [
    { Header: "SR. No.", accessor: "SRNO", align: "left" },
    { Header: "EMPCODE", accessor: "EMPCODE", align: "left" },
    { Header: "First Name", accessor: "EMPFIRSTNAME", align: "left" },
    { Header: "Last Name", accessor: "EMPLASTNAME", align: "left" },
    { Header: "Mobile No", accessor: "MOBILE_NO", align: "left" },
    {
      Header: "DOB",
      accessor: "DOB",
      align: "left",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    {
      Header: "DESIGNATION",
      accessor: "EMPLOYEEDESIGNATION",
      align: "left",
    },
    {
      Header: "Branch",
      accessor: "LOCATION",
      align: "left",
    },
  ];

  const [showForm, setShowForm] = useState(false);
  const [showTable, setShowTable] = useState(true);

  const [employeeupdate, setEmployeeUpdate] = useState({});

  const DoubleClick = (rowdata) => {
    setEmployeeUpdate(rowdata);
    setShowForm(true);
    setShowTable(false);
  };

  return (
    <div className="">
      <div>
        <div className="">
          <div className="flex justify-start w-fit bg-white rounded-lg dark:bg-primary px-1 py-0.5">
            <button
              className={`px-4 py-2 text-sm font-bold rounded uppercase ${activeTab === 1
                ? "bg-primary  text-white"
                : "bg-off dark:bg-dark"
                }`}
              data-tab-number="1"
              onClick={handleTabClick}
            >
              Save Employee
            </button>
            <button
              className={`px-4 py-2 text-sm font-bold rounded uppercase ml-2 ${activeTab === 2
                ? "bg-primary   text-white"
                : "bg-off dark:bg-dark"
                }`}
              data-tab-number="2"
              onClick={handleTabClick}
            >
              Update Employee
            </button>
          </div>
        </div>
        <div className="">
          {activeTab === 1 && <Employeemini update={null} />}
          {activeTab === 2 && showTable && (
            <DataTable
              title={""}
              columns={columns1}
              data={table}
              onRowDoubleClick={DoubleClick}
              filterPosition="FilterData"
                            numericFilterColumns={[]}
            />
          )}
          {activeTab === 2 && showForm && (
            <Employeemini
              setShowTable={setShowTable}
              setShowForm={setShowForm}
              update={employeeupdate}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default EmpTabs;
