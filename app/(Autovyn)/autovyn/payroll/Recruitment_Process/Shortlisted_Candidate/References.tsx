import React, { useEffect, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import YNDynamicTable from "@/components/atoms/YNDynamicTable";


interface RowData1 {
  Emp_Ref_Name: string;
  Emp_Ref_Occup: string;
  Emp_Ref_Address: string;
  Emp_Ref_Mobile: string;
  Emp_Ref_emailid: string;
  Emp_Ref_relation: string;
}

interface RowData2 {
  Emp_Family_name: string;
  Emp_Family_DOB: string;
  Emp_Family_Relation: string;
  Emp_Family_Address: string;
  Emp_Family_Bloodgroup: string;
  Emp_Family_Gender: string;
  Emp_Family_Mobileno: string;
  Emp_Family_emailid: string;
  Emp_Family_Profession: string;
}

interface RowData3 {
  Nominee_Name: string;
  Member_Name: string;
  Relation: string;
  Percentage: string;
  Is_Minor: string;
}


const columnsShow1 = [
  "Reference Name",
  "Occupation",
  "Address",
  "Mobile",
  "Email",
  "Relation",
];

const columns1 = [
  "Emp_Ref_Name",
  "Emp_Ref_Occup",
  "Emp_Ref_Address",
  "Emp_Ref_Mobile",
  "Emp_Ref_emailid",
  "Emp_Ref_relation",
];

const constraints1 = {
  Emp_Ref_Name: { type: "TEXT", max: 30 ,disabled:true},
  Emp_Ref_Occup: { type: "TEXT", max: 30 ,disabled:true},
  Emp_Ref_Address: { type: "TEXT", max: 30,disabled:true },
  Emp_Ref_Mobile: { type: "NUMBER", max: 10,disabled:true },
  Emp_Ref_emailid: { type: "TEXT", max: 30 ,disabled:true},
  Emp_Ref_relation: { type: "TEXT", max: 30,disabled:true },
};

const columnsShow2 = [
  "Person Name",
  "DOB",
  "Relation",
  "Address",
  "Blood Group",
  "Gender",
  "Mobile No",
  "Email",
  "Profession",
];

const columns2 = [
  "Emp_Family_name",
  "Emp_Family_DOB",
  "Emp_Family_Relation",
  "Emp_Family_Address",
  "Emp_Family_Bloodgroup",
  "Emp_Family_Gender",
  "Emp_Family_Mobileno",
  "Emp_Family_emailid",
  "Emp_Family_Profession",
];

const constraints2 = {
  Emp_Family_name: { type: "TEXT" },
  Emp_Family_DOB: { type: "TEXT" },
  Emp_Family_Relation: { type: "TEXT" },
  Emp_Family_Address: { type: "TEXT" },
  Emp_Family_Bloodgroup: { type: "TEXT" },
  Emp_Family_Gender: { type: "TEXT" },
  Emp_Family_Mobileno: { type: "TEXT" },
  Emp_Family_emailid: { type: "TEXT" },
  Emp_Family_Profession: { type: "TEXT" },
};


const columnsShow3 = [
  "Relation",
  "Member Name",
  "Qualification",
  "Profession",
  "Department",
];
const columns3 = [
  "Relation",
  "Nominee_Name",
  "Member_Name",
  "Percentage",
  "Is_Minor",
];
const constraints3 = {
  Relation: { type: "TEXT", required: true, max: 50 ,disabled:true},
  Nominee_Name: { type: "TEXT", required: true, max: 50 ,disabled:true},
  Member_Name: { type: "TEXT", max: 50 ,disabled:true},
  Percentage: { type: "TEXT", max: 50 ,disabled:true},
  Is_Minor: { type: "TEXT", max: 50 ,disabled:true},
};



const YourComponent: React.FC = ({flag}) => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [tableData, setTableData] = useState<RowData1[]>(formData.References || [{}]);
  const [tableData1, setTableData1] = useState<RowData2[]>(formData.EmpFamily || [{}]);
  const [tableData2, setTableData2] = useState<RowData3[]>(formData.EmpNominee || [{}]);

  // useEffect(() => {
  //   setFormData((prevData: any) => ({
  //     ...prevData,
  //     References: tableData,
  //   }));
  // }, [tableData]);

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
    setFormData((prevData: any) => {
      const updatedTableData = tableData.map(item => ({
        ...item,
        Loc_Code: user?.branch,
        Emp_Code: user?.EMPCODE
      }));

      return {
        ...prevData,
        References: updatedTableData,
      };
    });
  }, [tableData]);


  useEffect(() => {
    setFormData((prevData: any) => {
      const updatedTableData1 = tableData1.map(item => ({
        ...item,
        Loc_Code: user?.branch,
        Emp_Code: user?.EMPCODE
      }));

      return {
        ...prevData,
        EmpFamily: updatedTableData1,
      };
    });
  }, [tableData1]);

  useEffect(() => {
    setFormData((prevData: any) => {
      const updatedTableData2 = tableData2.map(item => ({
        ...item,
        Loc_Code: user?.branch,
        Emp_Code: user?.EMPCODE
      }));
      return {
        ...prevData,
        EmpNominee: updatedTableData2,
      };
    });
  }, [tableData2]);

  return (
    <div className="mb-4 mt-2">
      <div className="grid grid-cols-12">
        <div className="col-span-12">
          <div className="overflow-x-auto mb-2 w-full min-h-[150px] bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            Employee Reference
<YNDynamicTable
              columns={columns1}
              tableData={tableData}
              setTableData={setTableData}
              constraints={constraints1}
              columnsShow={columnsShow1}
              disabledProp={flageData}
            />
          </div>
          {/* <div className="overflow-x-auto mb-2 w-full bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            <TableComponent
              columns={columns2}
              tableData={tableData1}
              setTableData={setTableData1}
              constraints={constraints2}
              columnsShow={columnsShow2}
            />
          </div> */}
          <div className="overflow-x-auto mb-2 w-full min-h-[150px] bg-white shadow-md rounded-lg shadow-primary dark:bg-dark px-6 py-2">
            Nominee Details
            <YNDynamicTable
              columns={columns3}
              tableData={tableData2}
              setTableData={setTableData2}
              constraints={constraints3}
              columnsShow={columnsShow3}
              disabledProp={flageData}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default YourComponent;
