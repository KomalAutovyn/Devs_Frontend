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

    const getCurrentTime = () => {
        const now = new Date();
        return now.toTimeString().slice(0, 5); // Get time in HH:MM format
    };

    function showSideAlert(message, type) {
        const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            customClass: {
                container: "side-alert-container",
                popup: `side-alert-${type}`,
                title: "side-alert-title",
                icon: "side-alert-icon",
            },
        });

        Toast.fire({
            icon: type,
            title: message,
        });
    }



    const columns = [
        { Header: "EmpCode", accessor: "Emp_Code" },
        { Header: "Name", accessor: "Emp_Name" },
        { Header: "Designation", accessor: "EMPLOYEEDESIGNATION" },
        { Header: "Department", accessor: "DIVISION_NAME" },
        {
            Header: "Attendance Date",
            accessor: "Attendance_Date",
            Cell: ({ value }) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-GB").replace(/\//g, "-"); // Replace "/" with "-"
            },
        },
        {
            Header: "Time",
            accessor: "EmpTime",
            Cell: ({ value }) => {
                const dateObj = new Date(value);
                const hours = dateObj.getUTCHours().toString().padStart(2, "0");
                const minutes = dateObj.getUTCMinutes().toString().padStart(2, "0");
                return `${hours}:${minutes}`;
            }
        },
        { Header: "Mispunch Reason", accessor: "mispuch_name" },


    ];
    const user = useCurrentUser();

    const [empcode, setEmpcode] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [divisionoption, setDivisionoption] = useState([]);
    const [EMPLOYEEDESIGNATIONoption, setEMPLOYEEDESIGNATIONoption] = useState([]);
    const [tabledata, setTabledata] = useState([]);


    useEffect(() => {

        const fetchData = async () => {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/all`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            const data = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/masters`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            const convertValuesToString = (array) => {
                return array.map((obj) => {
                    return {
                        label: obj.label,
                        value: String(obj.value),
                    };
                });
            };
            const masters = data.data.data;
            console.log(masters, "data");
            setDivisionoption(convertValuesToString(masters.DIVISION));
            setEMPLOYEEDESIGNATIONoption(convertValuesToString(masters.EMPLOYEEDESIGNATION));
            setEmpcode(response.data?.data);
        };
        fetchData();
    }, []);


    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [formData, setFormdata] = useState({
        EmpCode: "",
        EmpName: "",
        EMPLOYEEDESIGNATION: "",
        DIVISION: "",
        Attendance_Date: currentDate,
        EmpTime: getCurrentTime(),
        Mispunch_Reason: "",
    })


    const [MispuchReason, setMispuchReason] = useState([])
    useEffect(() => {
        const fetchData1 = async () => {
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/employee/EmpMispuchReason`,
                    {

                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );

                console.log(response.data, "response")
                setMispuchReason(response.data)

            } catch (error) {
                console.error("Error fetching attendance data:", error);
            }
        };
        fetchData1()
    }, [])


    const handleSubmit = async () => {

        if (!formData?.EmpCode) {
            showSideAlert("Please Select a EmpCode", "warning");
            return;
        }

        if (!formData?.EmpName) {
            showSideAlert("Please Enter a Nmae", "warning");
            return;
        }
        if (!formData?.EMPLOYEEDESIGNATION) {
            showSideAlert("Please Enter a EMPLOYEEDESIGNATION", "warning");
            return;
        }

        if (!formData?.Mispunch_Reason) {
            showSideAlert("Please Select a Mispunch_Reason", "warning");
            return;
        }
        setIsLoading(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/saveAttendanceTracking`,
                formData,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "  Attendance Tracking Data saved successfully.",
            });
            setFormdata({
                EmpCode: "",
                EmpName: "",
                EMPLOYEEDESIGNATION: "",
                DIVISION: "",
                Mispunch_Reason: "",
                Attendance_Date: currentDate,
                EmpTime: getCurrentTime(),
            })
            getAttendanceRecords()
            getCurrentTime()
            getCurrentDate()
        } catch (error) {
            console.error("Error saving attendance:", error);
            showSideAlert("Failed to save attendance data", "warning");
        } finally {
            setIsLoading(false)
        }
    };




    useEffect(() => {
        getAttendanceRecords()
    }, [])
    const getAttendanceRecords = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/getAttendanceRecords`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            console.log(response.data, "getAttendanceRecords")
            setTabledata(response.data)

        } catch (error) {
            console.error("Error fetching attendance data:", error);
        }
    };

    const handleChange = async (name: any, value: any) => {
        setFormdata((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/${value}`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response.data.data?.EmpMst, 'response.data.data');
            const data = response.data.data?.EmpMst;
            setFormdata((prevData) => ({
                ...prevData,
                EmpName: data?.EMPFIRSTNAME,
                EMPLOYEEDESIGNATION: data?.EMPLOYEEDESIGNATION,
                DIVISION: data?.DIVISION,
            }));
        } catch (error) {
            console.error("Error fetching employee data:", error);
        }
        
    };

    const formatTime = (value: string) => {
        if (!value) return ""; // Handle empty values
        const dateObj = new Date(value);
        const hours = dateObj.getUTCHours().toString().padStart(2, "0");
        const minutes = dateObj.getUTCMinutes().toString().padStart(2, "0");
        return `${hours}:${minutes}`;
    };
    

    const onRowDoubleClick = (row:any)=>{
      console.log(row)
      return;
      setFormdata((prvs)=>({
          ...prvs,
          EmpName:row?.Emp_Name,
          EmpCode:row?.Emp_Code,
          EMPLOYEEDESIGNATION:row?.EMPLOYEEDESIGNATION,
          DIVISION:row?.DIVISION,
          Mispunch_Reason:row?.Mispunch_Reason?.toString(),
          Attendance_Date:row?.Attendance_Date,
          EmpTime: formatTime(row?.EmpTime),

      }))
    }

    return (
        <div>
            <div className="grid grid-cols-12 gap-2 rounded-md shadow-md dark:bg-primary/10 dark:bg-opacity-10 p-2 ">

            <div className="col-span-12 bg-white rounded-md dark:bg-dark">
                    <div className="flex justify-between  p-2 px-2">
                        <p className=" text-xl font-bold text-start  dark:bg-primary/10 flex gap-x-2">
                            <FaUsers size={34} title="Payroll" /> Attendance Tracking
                        </p>
                        <Button variant={"print"} onClick={() => { window.history.back() }}>Back</Button>
                    </div>
                </div>


                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <Eselect
                        title="Employee Code"
                        name="EmpCode"
                        option={empcode}
                        initialValue={formData.EmpCode}
                        handleInputChange={handleChange}
                        h={9}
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
                        option={EMPLOYEEDESIGNATIONoption}
                        title="EMPLOYEE DESIGNATION"
                        name="EMPLOYEEDESIGNATION"
                        initialValue={formData?.EMPLOYEEDESIGNATION?.toString()}
                        handleInputChange={handleChange}
                        h={9}
                    />
                </div>
                <div className="col-span-12 md:col-span-6 lg:col-span-3">
                    <Eselect
                        option={divisionoption}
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
                        options={MispuchReason}
                        name="Mispunch_Reason"
                        selectedValue={formData?.Mispunch_Reason?.toString()}
                        handleInputChange={handleChange}
                    />
                </div>

                <div className="col-span-12 md:col-span-6 lg:col-span-3 mt-6">
                    <Button variant="update" onClick={handleSubmit} className="">Save</Button>
                </div>


                <div className="col-span-12 mt-2">
                    <DataTable
                        columns={columns}
                        data={tabledata}
                        onRowDoubleClick={onRowDoubleClick}
                        filterPosition="FilterData"
                            numericFilterColumns={[]}
                    />
                </div>

            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}
