/* eslint-disable react/jsx-key */
"use client";

import React, { useEffect, useState } from "react";

import TableComponent from "@/components/atoms/DynamicTable";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import YNDynamicTable from "@/components/atoms/YNDynamicTable";
interface RowData1 {
  Emp_Degree: string;
  Emp_Board: string;
  Emp_College: string;
  Emp_Passing_year: string;
  Emp_Percentage: string;
  Created_by: string;
}

interface RowData2 {
  Emp_Tool: string;
  Emp_Version: string;
  Emp_Proficiency: string;
  Emp_Last_Used: string;
  Emp_Experience: string;
}

interface RowData3 {
  Emp_Language: string;
  Emp_Language_Understand: string;
  Emp_Language_Speak: string;
  Emp_Language_Read: string;
  Emp_Language_Write: string;
}


const columnsShow = [
  "Degree/Certification",
  "Board/University",
  "School/College",
  "Year of passing",
  "Percentage",

];
const columns = [
  "Emp_Degree",
  "Emp_Board",
  "Emp_College",
  "Emp_Passing_year",
  "Emp_Percentage",
];
const constraints = {
  Emp_Degree: { type: "TEXT", required: true, max: 30,disabled:true },
  Emp_Board: { type: 'TEXT', max: 30,disabled:true },
  Emp_College: { type: "TEXT", max: 30 ,disabled:true},
  Emp_Passing_year: { type: "NUMBER", max: 4 ,disabled:true},
  Emp_Percentage: { type: "NUMBER", max: 4 ,disabled:true},
};
const columnsShow1 = [
  "Technology/Tools",
  "Version",
  "Proeficiency level",
  "Last Used",
  "Experience",
];
const columns1 = [
  "Emp_Tool",
  "Emp_Version",
  "Emp_Proficiency",
  "Emp_Last_Used",
  "Emp_Experience",
];
const constraints1 = {
  Emp_Tool: { type: "TEXT", required: true, max: 30 ,disabled:true},
  Emp_Version: { type: 'TEXT', max: 30,disabled:true },
  Emp_Proficiency: { type: "TEXT", max: 30,disabled:true },
  Emp_Last_Used: { type: "NUMBER", max: 4 ,disabled:true},
  Emp_Experience: { type: "NUMBER", max: 4 ,disabled:true},
};
const columnsShow2 = ["Language", "Understand (Y/N)", "Speak (Y/N)", "Read (Y/N)", "Write (Y/N)"];
  const columns2 = [
    "Emp_Language",
    "Emp_Language_Understand",
    "Emp_Language_Speak",
    "Emp_Language_Read",
    "Emp_Language_Write",
  ];
  const constraints2 = {
    Emp_Language: { type: "TEXT", required: true, disabled: true, max: 25 },
    Emp_Language_Understand: { type: "Y/N", max: 1 },
    Emp_Language_Speak: { type: "Y/N", max: 1 },
    Emp_Language_Read: { type: "Y/N", max: 1 },
    Emp_Language_Write: { type: "Y/N", max: 1 },
  };
const YourComponent: React.FC = ({flag}) => {
  const user = useCurrentUser()
  const { formData, setFormData } = useFormData();
  const [tableData, setTableData] = useState(formData.EmpEdu || [{}]);
  const [tableData1, setTableData1] = useState(formData.EmpItSkill || [{}]);
  const [tableData2, setTableData2] = useState(formData.EmpLang || [{}]);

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
      EmpEdu: tableData,
    }));
  }, [tableData]);

  //2nd Table Function  

  useEffect(() => {
    setFormData((prevData: any) => {
      return {
        ...prevData,
        EmpItSkill: tableData1,
      };
    });
  }, [tableData1]);


  //3rd Table Function
  useEffect(() => {
    setFormData((prevData: any) => {
      return {
        ...prevData,
        EmpLang: tableData2,
      };
    });
  }, [tableData2]);




  return (
    <div className="mb-4  mt-2">
      <div className="grid grid-cols-12">
        <div className="col-span-12">
          <div className="overflow-x-auto mb-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            <YNDynamicTable
              columns={columns2}
              tableData={tableData2}
              setTableData={setTableData2}
              constraints={constraints2}
              columnsShow={columnsShow2}
              disabledProp={flageData}
            />
          </div>
          <div className="overflow-x-auto mb-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            <YNDynamicTable
              columns={columns}
              tableData={tableData}
              setTableData={setTableData}
              constraints={constraints}
              columnsShow={columnsShow}
              disabledProp={flageData}
            />
          </div>
          <div className="overflow-x-auto mb-2 w-full   bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            <YNDynamicTable
              columns={columns1}
              tableData={tableData1}
              setTableData={setTableData1}
              constraints={constraints1}
              columnsShow={columnsShow1}
              disabledProp={flageData}
            />
          </div>


        </div>
      </div>
    </div>
  );
};

export default YourComponent;
