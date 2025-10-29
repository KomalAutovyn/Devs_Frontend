
"use client"

import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import DataTable from "@/components/Templates/reactTable";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import SmallTitle from "@/components/atoms/smallTitle";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
const XLSX = require('xlsx');
// import {Button} from "@nextui-org/react";



export default function EmpLocTranshfr() {

    const formatDate = (date: any) => {
        if (!date) return '';
        const formattedDate = new Date(date).toLocaleString('en-GB', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        });

        return formattedDate.replace(/[/]/g, '-').replace(',', '');
    };
    const formatDate1 = (date: any) => date ? new Date(date).toLocaleDateString('en-GB').replace(/\//g, '-') : '';


    const columns = [
        { Header: "SRNO", accessor: "UTD", Cell: (row: any) => row.row.index + 1, },
        { Header: "EmpCode", accessor: "EmpCode", },
        { Header: "Employee Name", accessor: "Emp_Name", },
        { Header: "Left Date", accessor: "Laft_Date", Cell: ({ value }) => formatDate(value) },
        { Header: "CreatedAt", accessor: "CreatedAt", Cell: ({ value }) => formatDate1(value) },

    ];

    function showSideAlert(message: any, type: any) {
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



    const user = useCurrentUser();
    const [table, setTable] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [location, setLocation] = useState([])
    const [department, setDepartment] = useState([])
    const [Designation, setDesignation] = useState([])
    const [EmpCode, setEmpCode] = useState([])


    const [Formdata, setFormData] = useState({
        Laft_Date: "",
        EmpCode: "",
        EmpName: "",
        Location: "",
        department: "",
        Designation: "",
        OTP: null,
        CreatedBy: user?.name
    })

    useEffect(() => {
        fetchData()
    }, [])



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
        // console.log(response.data.data, "response");
        setEmpCode(response.data.data)
        const result = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/employee/masters`,
            {},
            {
                headers: {
                    compcode: user?.Comp_Code,name:user?.name,
                },
            }
        );
        setLocation(result.data.data.LOCATION)
        setDepartment(result.data.data.DIVISION)
        setDesignation(result.data.data.EMPLOYEEDESIGNATION)
    };

    const ShowData = async () => {
        if (!Formdata?.EmpCode) {
            showSideAlert("Please Fill Employee Code", "warning");
            return;
        }
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/GetEmployeeLocation`,
                {
                    empCode: Formdata?.EmpCode,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(result, "GetEmployeeLocation");
            const employeeData = result?.data?.result1;
            setTable(result?.data?.result4)

            if (!employeeData) {
                Swal.fire({
                    icon: "info",
                    title: "Information",
                    text: "Employee Code does not match.",
                });
                setFormData({
                    Laft_Date: "",
                    EmpCode: "",
                    EmpName: "",
                    Location: "",
                    department: "",
                    Designation: "",
                    OTP: null,
                    CreatedBy: user?.name
                })
                return;
            }

            setFormData((prev) => ({
                ...prev,
                EmpName: employeeData.FullName,
                Location: employeeData.LOCATION,
                department: employeeData.DIVISION,
                Designation: employeeData.EMPLOYEEDESIGNATION,
                Laft_Date: employeeData.LASTWOR_DATE,
            }));

            showSideAlert("Fetch completed successfully.", "success");
        } catch (error) {
            console.error("Error", error);
            showSideAlert("An error occurred while fetching data.", "error");
        } finally {
            setIsLoading(false);
        }
    };


    const DataSave = async () => {

        if (!Formdata?.EmpCode) {
            showSideAlert("Please Fill Employee Code", "warning");
            return;
        }

        if (!Formdata?.EmpName) {
            showSideAlert("Please Fill Employee Name", "warning");
            return;
        }


        if (!Formdata?.Laft_Date) {
            showSideAlert("Please Fill Laft_Date", "warning");
            return;
        }

        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/SeparationSave`,
                {
                    Formdata
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name:user?.name,
                    },
                }
            );
            // console.log(result, "data");
            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Employee Saved successfully.',
            });
            setFormData({
                Laft_Date: "",
                EmpCode: "",
                EmpName: "",
                Location: "",
                department: "",
                OTP: null,
                Designation: "",
                CreatedBy: user?.name
            })
            setFalg(false)

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    const handleInputChange = (name: any, value: any) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    const handleRowDoubleClick = (rowData: any) => {
        console.log(rowData, "rowData");
    };


    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [falg, setFalg] = useState(false)
    const [otp, setOtp] = useState("")
    const [timeRemaining, setTimeRemaining] = useState(60);
    const [Error, setError] = useState("")
    const [timerId, setTimerId] = useState(null);
    const [excelfile, setFile] = useState();


    const SendOtp = async () => {

        if (!Formdata?.EmpCode) {
            showSideAlert("Please Fill Employee Code  And Click To Get Details Button", "warning");
            return;
        }
        setIsDialogOpen(true);
        setTimeRemaining(60);
        setError('');

        if (timerId) {
            clearInterval(timerId);
        }
        try {

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/sendOtp`,
                {
                    Formdata,
                    empcode: user?.EMPCODE,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            if (response.data.Status === 'false') {
                setIsDialogOpen(false);
                Swal.fire({
                    icon: "warning",
                    title: "Warning!",
                    text: `${response.data.Message}`,
                });
            } else {
                setOtp(response.data.Otp);
                // console.log(response, "Data saved successfully.");
                const timerId = setInterval(() => {
                    setTimeRemaining((prev) => {
                        if (prev <= 1) {
                            clearInterval(timerId);
                            setOtp(null);
                            setError("OTP has expired. Please request a new OTP.");
                            return 0;
                        }
                        return prev - 1;
                    });
                }, 1000);
                setTimerId(timerId);
            }
        } catch (error) {
            console.log("Error saving data:", error.response?.data || error.message);
        }
    };

    const disebal = () => {
        if (Formdata?.OTP != otp) {
            setFalg(true);
            showSideAlert("Wrong OTP Typed", "info");
            return;
        } else {
            setFalg(true);
            setIsDialogOpen(false);
            setFormData((prevData) => ({
                ...prevData,
                OTP: "",
            }));
        }
    };



    const handleButtonClick = async () => {
        try {

            const formData = new FormData();
            formData.append("excel", excelfile, excelfile.name);
            formData.append("user", user?.name);
            formData.append("branch", user?.branch);

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/excelimportSep`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            console.log(response, "response");

            if (response.status == 200) {
                showSideAlert(response.data.Message, "success");
            } else {
                showSideAlert(response.data.Message, "Wrong");
            }
        } catch (error) {
            showSideAlert(
                error?.response?.data?.Message || "Error! Invalid Format",
                "error"
            );
            console.error("Error uploading file:", error);
        }
    };







    let fileInputRef = useRef(null);
    const handleChange = (event: any) => {
        console.log(event);
        const file = event.target.files[0];
        if (file) {
            const extension = file.name.split(".").pop().toLowerCase();
            if (extension === "xlsx" || extension === "xls") {
                setFile(file);
                // getRowCount(file, setGetcount);
            } else {
                setFile(null);
                fileInputRef.current.value = "";
                alert("Please select a valid Excel file.");
            }
        }
    };


    return (
        <div className="p-1">
            <div className="w-full mt-2 p-1">
                <div className="grid grid-cols-1 lg:grid-cols-12 mt-2 gap-3">
                    {/* Left Panel */}
                    <div className="col-span-1 shadow-signUp rounded-b lg:col-span-5 ">

                    <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase ">
                                    <FaUsers size={34} title="Payroll" className="mt-2"/>
                                    <MediumTitle text={"Separation"} />
                                </div>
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

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 dark:bg-primary dark:bg-opacity-10">

                            <div className="col-span-12 md:col-span-6">
                                <CustomInputWithDatalist
                                    className=""
                                    idPrefix="EmpCode"
                                    name="EmpCode"
                                    title="Employee Code"
                                    options={EmpCode}
                                    selectedValue={Formdata?.EmpCode}
                                    handleInputChange={handleInputChange}
                                    disabled={falg}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6 mt-5 ">
                                <Button
                                    className="mr-1 w-full"
                                    variant="update"
                                    onClick={ShowData}
                                    disabled={falg}
                                >
                                    Click To Get Details
                                </Button>
                            </div>

                            <div className="col-span-12">
                                <Ainput
                                    title="Employee Name"
                                    type="text"
                                    handleInputChange={handleInputChange}
                                    name="EmpName"
                                    value={Formdata?.EmpName?.toString()}
                                    disabled={falg}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <SelectSearch
                                    title="Location"
                                    handleInputChange={handleInputChange}
                                    name="Location"
                                    options={location}
                                    selectedValue={Formdata?.Location}
                                    disabled={falg}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <SelectSearch
                                    title="Department"
                                    handleInputChange={handleInputChange}
                                    name="department"
                                    options={department}
                                    selectedValue={Formdata?.department}
                                    disabled={falg}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <SelectSearch
                                    title="Employee Designation"
                                    handleInputChange={handleInputChange}
                                    name="Designation"
                                    options={Designation}
                                    selectedValue={Formdata?.Designation}
                                    disabled={falg}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <Ainput
                                    title="Left Date"
                                    type="date"
                                    handleInputChange={handleInputChange}
                                    name="Laft_Date"
                                    value={Formdata?.Laft_Date}
                                    disabled={falg}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-7">
                                <SmallTitle text="Upload Excel File" />
                                <div className="flex flex-col md:flex-row gap-4">
                                    <input
                                        type="file"
                                        className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                        accept=".xlsx, .xls"
                                        onChange={handleChange}
                                        ref={fileInputRef}
                                        disabled={falg}
                                    />
                                    <Button variant="save" onClick={handleButtonClick} disabled={falg}>
                                        Import
                                    </Button>
                                </div>
                            </div>

                            <div className="col-span-12 md:col-span-5 flex pb-2 mt-9 w-full">
                                <Button className="mr-1 w-full" variant="update" onClick={DataSave} disabled={!falg}>
                                    Save
                                </Button>
                            </div>

                            <div className="col-span-12 xl:col-span-4 mt-1">
                                <span className="block uppercase text-xs font-bold mb-1">
                                    Verify with OTP To Open
                                </span>
                                <Button variant="outline" type="submit" size="sm" onClick={SendOtp}>
                                    SEND OTP
                                </Button>
                            </div>

                        </div>
                    </div>

                    <div className="col-span-1 lg:col-span-7 shadow-signUp pb-5 px-1 rounded-lg dark:bg-primary dark:bg-opacity-10">
                        <div className="w-full text-center overflow-x-auto">
                            <DataTable
                                columns={columns}
                                data={table}
                                onRowDoubleClick={handleRowDoubleClick}
                                filterPosition="FilterData"
                            numericFilterColumns={[]}
                            />
                        </div>
                    </div>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-auto overflow-y-scroll">
                        <DialogHeader>
                            <DialogTitle className="mt-2 ml-3 flex">
                                <DialogTitle>Please Fill the OTP</DialogTitle>
                            </DialogTitle>
                            <hr className="bg-body-color mx-2" />
                            <DialogDescription>
                                <div className="grid grid-cols-12 gap-2 p-4">
                                    <div className="flex col-span-12 justify-between">
                                        <div className="col-span-12 text-exit">{Error}</div>
                                        <div className="col-span-12 text-lg text-exit">
                                            {Math.floor(timeRemaining / 60)}:
                                            {('0' + (timeRemaining % 60)).slice(-2)}
                                        </div>
                                    </div>

                                    <div className="lg:col-span-6 md:col-span-6 col-span-12">
                                        <Ainput
                                            title="OTP"
                                            type="text"
                                            name="OTP"
                                            value={Formdata?.OTP}
                                            handleInputChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="lg:col-span-6 md:col-span-6 col-span-12 gap-x-2">
                                        <Button className="lg:mt-6 md:mt-6 mt-2" variant="update" onClick={disebal}>
                                            Submit
                                        </Button>
                                    </div>
                                </div>
                            </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>

                <HashloaderComponent isLoading={isLoading} />
            </div>
        </div>

    )
}









