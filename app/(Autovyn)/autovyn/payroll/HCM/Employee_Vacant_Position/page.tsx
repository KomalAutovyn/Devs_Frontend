"use client"
import React, { useEffect, useState } from 'react'
import DataTable from "@/components/Templates/reactTable";
import axios from 'axios';
import { useCurrentUser } from '@/app/hooks/use-current-user';
import MediumTitle from '@/components/atoms/MediumTitle';
import HashloaderComponent from '@/components/Templates/hashloader';
import { FaUsers } from 'react-icons/fa';
import { Button } from '@/components/ui/button';

const Employee_Vacant_Position = () => {
  const user = useCurrentUser()
  const [tableData, setTableData] = useState([]); // Start with one default row
  const [branches, setBranches] = useState([]); // Mock branch data
  const [departments, setDepartments] = useState([]); // Mock department data
  const [selectedOption, setSelectedOption] = useState("branch"); // Track selected option
  const [loading  , setLoading ] = useState (false)


  const handleOptionChange = (event) => {
    setTableData([])
    setSelectedOption(event.target.value);
    if (event.target.value === "branch") {
      setTableData(branches);  // Use branches if 'branch' is selected
    } else {
      setTableData(departments);  // Use departments if 'department' is selected
    }
  };

  const columns1 = [
    { Header: "Description", accessor: "Description" },
    { Header: "Budgeted Position", accessor: "Budgeted_Position",align:"center" },
    { Header: "Budgeted Salary", accessor: "Budgeted_Salary" ,align:"right" },
    { Header: "Actual Position", accessor: "Actual_Position" ,align:"center"},
    { Header: "Actual Salary", accessor: "Actual_Salary",align:"right" },
    { Header: "Short Position", accessor: "Short_Position",align:"center" },
    { Header: "Excess Position", accessor: "Excess_Position",align:"center" },
    { Header: "Short Salary", accessor: "Short_Salary",align:"right" },
    { Header: "Excess Salary", accessor: "Excess_Salary" ,align:"right"},
  ];

  const onRowDoubleClick = (row) => {
    console.log(row)
  };

  const api = async () => {
    setLoading(true)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/Vacant_postion`,
        {
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setLoading(false)
      console.log(result.data, "slslsl")
      setTableData(result.data.branches)
      setBranches(result.data.branches)
      setDepartments(result.data.Department)
    } catch (err) {
      console.log(err)
    }finally{
      setLoading(false)
 }

  };
  useEffect(() => {
    api();
  }, []);
  return (
    <div className='grid grid-col-12 w-full'>
      <div className="col-span-12 bg-off dark:bg-primary dark:bg-opacity-10 shadow">
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 justify-between flex">
          <div className="flex items-center justify-between  uppercase">
            <FaUsers size={34} title="Payroll" />
            <MediumTitle text={"Employee Vacant Positions"} />
          </div>
          <Button
            variant={"print"}
            onClick={() => {
              history.back()
            }}
            className='mt-1'
          >
            Back
          </Button>
        </div>

        <div className="my-4 p-4 bg-white dark:bg-primary-dark rounded-lg shadow-lg">
          <div className="flex items-center space-x-6">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="branch"
                name="option"
                checked={selectedOption === "branch"}
                onChange={handleOptionChange}
                className="w-5 h-5 text-blue-600 focus:ring-blue-500 focus:ring-2 cursor-pointer"
              />
              <span className="ml-3 text-lg font-medium text-gray-800 dark:text-gray-200">
                Branch Wise
              </span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="department"
                name="option"
                checked={selectedOption === "department"}
                onChange={handleOptionChange}
                className="w-5 h-5 text-blue-600 focus:ring-blue-500 focus:ring-2 cursor-pointer"
              />
              <span className="ml-3 text-lg font-medium text-gray-800 dark:text-gray-200">
                Department Wise
              </span>
            </label>
          </div>
        </div>
        <DataTable
          columns={columns1}
          data={tableData}
          onRowDoubleClick={onRowDoubleClick}
          height={"700px"}
          size={"text-sm"}
          filterPosition="FilterData"
          numericFilterColumns={[]}
        />

      </div>
      <HashloaderComponent isLoading={loading} />
    </div>
  )
}

export default Employee_Vacant_Position
