"use client";
import React, { useEffect, useState } from "react";
import SmallTitle from "@/components/atoms/smallTitle";
// import TableComponent from "@/components/atoms/DynamicTable";
import YNDynamicTable from "@/components/atoms/YNDynamicTable";
import { useFormData } from "./Context/FormDataContext";
interface RowData {
  Emp_Company: string;
  Emp_Designation: string;
  Emp_Responsibility: string;
  Emp_From_Date: string;
  Emp_To_Date: string;
  Emp_Settlement_Done: string;
  Emp_Drawn_Salary: string;
  Emp_Leaving_Reason: string;
}

const Page: React.FC = ({flag}) => {
  const { formData, setFormData } = useFormData();
  const [tableData, setTableData] = useState(formData.EmpExperience || [{}]);

  const [flageData, setflageDataData] = useState<boolean>(false); // Initialize state as false

  useEffect(() => {
    // Check if flageData is equal to 'true'
    if (flag == "true") {
      console.log("run if condition");
      setflageDataData(false); // Convert flageData value to true if it's 'true'
    } else {
      console.log("run else condition");
      setflageDataData(true); // Otherwise, set it to false
    }
  }, [flag]); // Dependency array, rerun when flageData changes

  // Log flageData after it updates
  useEffect(() => {
    console.log(flageData, "flageData", typeof flageData); // Log the updated flageData
  }, [flageData]); // Runs when flageData changes


  useEffect(() => {
    setFormData((prevData: any) => ({
      ...prevData,
      EmpExperience: tableData,
    }));
  }, [tableData]);
  const columnsShow = [
    "Company",
    "Designation",
    "Responsibilities",
    "From",
    "To",
    "Settlement Done",
    "Salary",
    "Reason of leaving",
  ];
  const columns = [
    "Emp_Company",
    "Emp_Designation",
    "Emp_Responsibility",
    "Emp_From_Date",
    "Emp_To_Date",
    "Emp_Settlement_Done",
    "Emp_Drawn_Salary",
    "Emp_Leaving_Reason",
  ];
  const constraints = {
    Emp_Company: { type: "TEXT", required: true,max:30, disabled:true },
    Emp_Designation: { type: 'TEXT', required: true,max:30,disabled:true  },
    Emp_Responsibility: { type: "TEXT",max:30,disabled:true },
    Emp_From_Date: { type: "DATE", required: true ,disabled:true},
    Emp_To_Date: { type: "DATE" ,disabled:true},
    Emp_Settlement_Done: { type: "TEXT",max:30 ,disabled:true},
    Emp_Drawn_Salary: { type: "NUMBER",max:9 ,disabled:true},
    Emp_Leaving_Reason: { type: "TEXT",max:30 ,disabled:true},
  };

  return (
    <>
      <div className="p-2 mt-2 shadow rounded-lg dark:bg-primary dark:bg-opacity-10">
        <div className="overflow-x-scroll mt-2">
          <SmallTitle text="Work Details" />
          <div className="overflow-x-auto w-full h-[400px]  bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">

        <YNDynamicTable
          columns={columns}
          tableData={tableData}
          setTableData={setTableData}
          constraints={constraints}
          columnsShow={columnsShow}
          disabledProp={flageData}
        />
      </div>
        </div>
      </div>
    </>
  );
};
export default Page;
