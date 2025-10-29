"use client";
import React, { useEffect, useState } from "react";
import AinputDate from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import Eselect from "@/components/atoms/Eselect";
import Acheckbox from "@/components/atoms/Checkbox";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import DataTable from "@/components/Templates/reactTable";
import { BiSolidHand } from "react-icons/bi";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import Einput from "@/components/atoms/Einput";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";

export default function Attendance_Tracking() {

    

   
    const [table, setTable] = useState([]);


    const columns = [
        { Header: "EmpCode", accessor: "Emp_Code" },
        { Header: "Name", accessor: "Emp_Name" },
        { Header: "Designation", accessor: "EMPLOYEEDESIGNATION" },
        { Header: "Department", accessor: "DIVISION_NAME" },
        {
            Header: "Attendance Date",
            accessor: "Attendance_Date",
            
        },
        {
            Header: "Time",
            accessor: "EmpTime",

        },
        { Header: "Mispunch Reason", accessor: "mispuch_name" },


    ];
    const user = useCurrentUser();
 
    const [formData, setFormdata] = useState({
        EmpCode: "",
        EmpName: "",
        EMPLOYEEDESIGNATION: "",
        DIVISION: "",
        Attendance_Date: "",
        EmpTime: "",
        Mispunch_Reason: "",
    })


 

const save = ()=>{
    console.log("")
}


    const handleChange = async (name: any, value: any) => {
        setFormdata((prevData) => ({
            ...prevData,
            [name]: value,
        }));

       
    };

    return (
        <div>
            <div className="grid grid-cols-12 gap-2 rounded-md shadow-md dark:bg-primary/10 dark:bg-opacity-10 p-2 ">

            <div className="col-span-12 bg-white rounded-md dark:bg-dark">
                    <div className="flex justify-between  p-2">
                        <p className=" text-xl font-bold text-start  dark:bg-primary/10 flex gap-x-2">
                             <FaUsers size={34} title="Payroll" /> Attendance Tracking
                        </p>
                        <Button variant="print" onClick={() => { window.history.back() }}>Back</Button>
                    </div>
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <SelectSearch
                        title="Employee Code"
                        name="EmpCode"
                        options={[]}
                        value={formData.EmpCode}
                        handleInputChange={handleChange}
                    />
                </div>

                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <Ainput
                        type="text"
                        name="EmpName"
                        title="Employee Name:"
                        value={formData?.EmpName}
                        handleInputChange={handleChange}

                    />
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <Eselect
                        option={[]}
                        title="EMPLOYEE DESIGNATION"
                        name="EMPLOYEEDESIGNATION"
                        initialValue={formData?.EMPLOYEEDESIGNATION?.toString()}
                        handleInputChange={handleChange}
                        h={9}
                    />
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <Eselect
                        option={[]}
                        title="Department"
                        name="DIVISION"
                        initialValue={formData?.DIVISION?.toString()}
                        handleInputChange={handleChange}
                        h={9}
                    />
                </div>


                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <AinputDate
                        title="Attendance Date"
                        type="date"
                        name="Attendance_Date"
                        value={formData?.Attendance_Date}
                        handleInputChange={handleChange}
                    />
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <Ainput
                        title={"Time"}
                        type={"time"}
                        name={"EmpTime"}
                        value={formData?.EmpTime}
                        handleInputChange={handleChange}
                    />
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <SelectSearch
                        title="Mispunch Reason"
                        options={[]}
                        name="Mispunch_Reason"
                        selectedValue={formData?.Mispunch_Reason?.toString()}
                        handleInputChange={handleChange}
                    />
                </div>

                <div className="col-span-12 md:col-span-6 lg:col-span-3 mt-6">
                    <Button variant="update" onClick={save} className="">Save</Button>
                </div>


                <div className="col-span-12 mt-2">
                    <DataTable
                        columns={columns}
                        data={table}
                        onRowDoubleClick={""}
                        filterPosition="FilterData"
                            numericFilterColumns={[]}
                    />
                </div>

            </div>
        </div>
    );
}
