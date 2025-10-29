"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";

const ManpowerBudgetForm = () => {
  const user = useCurrentUser()
  const [selectedOption, setSelectedOption] = useState("branch"); // Track selected option
  const [tableData, setTableData] = useState([]); // Start with one default row
  const [branches, setBranches] = useState([]); // Mock branch data
  const [departments, setDepartments] = useState([]); // Mock department data
  const { toast } = useToast();

  // Handle option selection
  const handleOptionChange = (event) => {
    setTableData([])
    setSelectedOption(event.target.value);
    if (event.target.value === "branch") {
      setTableData(branches);  // Use branches if 'branch' is selected
    } else {
      setTableData(departments);  // Use departments if 'department' is selected
    }
  };


  // Update a row in the table
  const updateRow = (index, field, value) => {
    // Update table data
    const updatedTableData = [...tableData];
    updatedTableData[index][field] = value;
    setTableData(updatedTableData);
    // Separate updates for branches and departments
    if (selectedOption == "branch") {
      const updatedBranches = [...branches];
      updatedBranches[index][field] = value;
      setBranches(updatedBranches);
    } else if (selectedOption == "department") {
      const updatedDepartments = [...departments];
      updatedDepartments[index][field] = value;
      setDepartments(updatedDepartments);
    }
  };

  const hasValidRow = (dataArray, keyFields) => {
    return dataArray.some(item =>
      keyFields.some((field) => {
        const value = item[field];
        return value !== null && value !== undefined && String(value).trim() !== "" && value !== 0;
      })
    );
  };


  // Save data to the database (mocked here)
  const handleSave = async () => {
    const branchesData = branches.map((item) => ({
      ...item,
      Created_by: user?.id, // Add the Created_by field to each branch item
    }));

    const departmentsData = departments.map((item) => ({
      ...item,
      Created_by: user?.id, // Add the Created_by field to each department item
    }));

       // Define validation criteria: fields to check
       const branchKeyFields = ['positions', 'salary'];
       const departmentKeyFields = ['salary', 'positions']; // or whatever fields are relevant
   
       // Validate at least one row with data in branches
       const isBranchValid = hasValidRow(branchesData, branchKeyFields);
       // Validate at least one row with data in departments
       const isDepartmentValid = hasValidRow(departmentsData, departmentKeyFields);
       console.log(isBranchValid, isDepartmentValid)
       if (!isBranchValid && !isDepartmentValid) {
         toast({
           title: "Please enter data in at least one row of branches or departments",
           variant: "destructive",
         });
         return; // Exit without saving
       }

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/savemanpowerbudget`,
        {
          branches: branchesData,
          departments: departmentsData,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      toast({
        title: "Data Saved Successfully",
        variant: "default",
      });
      setTableData(result.data.branches)
      setBranches(result.data.branches)
      setDepartments(result.data.Department)
    } catch (err) {
      console.log(err)
    }
  };



  useEffect(() => {
    BudgetPredata()
  }, [])
  const BudgetPredata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/BudgetPredata`,
        {
          multi_loc: user?.branch,
          username: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email
          },
        }
      );
      setTableData(result.data.branches)
      setBranches(result.data.branches)
      setDepartments(result.data.Department)
    } catch (err) {
      console.log(err)
    }
  };

  return (

    <div className="grid grid-cols-12 w-full">
      <div className="col-span-12 lg:col-span-6 shadow p-1 items-center justify-center text-center dark:bg-primary dark:bg-opacity-10">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 justify-between flex">
          <div className="flex items-center justify-between uppercase">
            <FaUsers size={34} title="Payroll" />
            <MediumTitle text={"ManPower Budget Creation"} />

          </div>
          <div className="mt-1 flex ms-auto gap-2">
            <Button
              variant={"save"}
              onClick={handleSave}
              className=""
            >
              Save
            </Button>
            <Button
              variant={"print"}
              onClick={() => {
                history.back()
              }}
            >
              Back
            </Button>
          </div>
        </div>
        <div className="my-2">
          <label className="mr-4">
            <input
              type="radio"
              value="branch"
              name="branch"
              checked={selectedOption == "branch"}
              onChange={handleOptionChange}
              className="mr-2"
            />
            Branch Wise
          </label>
          <label>
            <input
              type="radio"
              value="department"
              name="department"
              checked={selectedOption == "department"}
              onChange={handleOptionChange}
              className="mr-2"
            />
            Department Wise
          </label>
        </div>

        {/* Input Table */}
        {selectedOption && (
          <div className="h-[780px] overflow-y-scroll">
            <table className="table-auto  w-full uppercase text-xs font-bold shadow rounded-lg p-2 ">
              <thead
                className="sticky top-0 z-1 border-b border-body-color h-6 bg-white dark:bg-input text-black dark:text-white"
                style={{ borderRadius: "5px" }}
              >
                <tr
                  className="border-b border-body-color"
                >
                  <th

                    className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap "
                  >
                    {selectedOption === "branch" ? "Branch" : "Department"}
                  </th>
                  <th className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap ">No. of Positions</th>
                  <th className=" border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap ">Salary Budget</th>
                </tr>
              </thead>
              <tbody
                className=" bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10  rounded-lg text-black dark:text-white"
              >
                {tableData.map((row, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-4 py-2">
                      <input
                        disabled
                        type="text"
                        value={row.name || ""}
                        onChange={(e) => updateRow(index, "name", e.target.value)}
                        className="flex h-9 w-full   rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed  dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      />

                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <input
                        type="number"
                        value={row.positions || ""}
                        onChange={(e) => updateRow(index, "positions", e.target.value)}
                        className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed  dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        placeholder="Enter positions"
                      />
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <input
                        type="number"
                        value={row.salary || ""}
                        onChange={(e) => updateRow(index, "salary", e.target.value)}
                        className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed  dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        placeholder="Enter salary"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>

  );
};

export default ManpowerBudgetForm;
