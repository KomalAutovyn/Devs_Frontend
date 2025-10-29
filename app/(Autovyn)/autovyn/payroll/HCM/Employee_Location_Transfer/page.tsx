"use client"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useState } from "react";
import Swal from "sweetalert2";
import DataTable from "@/components/Templates/reactTable";
import MediumTitle from "@/components/atoms/MediumTitle";
import { FaUsers } from "react-icons/fa";


export default function EmpLocTranshfr() {
    const formatDate = (date) => {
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


    const columns = [
        { Header: "SRNO", accessor: "UTD", Cell: (row: any) => row.row.index + 1, },
        { Header: "EmpCode", accessor: "EmpCode", },
        { Header: "Employee Name", accessor: "Emp_Name", },
        { Header: "Current Branch", accessor: "CurrtBranch_name", },
        { Header: "Transfer To", accessor: "TransferTo_name", },
        { Header: "CreatedAt", accessor: "NewCreatedAt", Cell: ({ value }) => formatDate(value) },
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
    const [Transfer, setTransfer] = useState([])
    const [branch, setBranch] = useState([])
    const [Formdata, setFormData] = useState({
        EmpCode: "",
        EmpName: "",
        CurrtBranch: "",
        TransferTo: "",
        CreatedBy: user?.name
    })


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

            const transferData = result?.data?.result || [];
            const branchData = result?.data?.result2 || [];
            const employeeData = result?.data?.result1;
            const ViewDataTable = result?.data?.result3

            setTransfer(transferData);
            setBranch(branchData);
            setTable(ViewDataTable)

            if (!employeeData) {
                Swal.fire({
                    icon: "info",
                    title: "Information",
                    text: "Employee Code does not match.",
                });
                setFormData({
                    EmpCode: "",
                    EmpName: "",
                    CurrtBranch: "",
                    TransferTo: "",
                    CreatedBy: user?.name
                })
                return;
            }
            setFormData((prev) => ({
                ...prev,
                EmpName: employeeData.FullName || "Unknown",
                CurrtBranch: employeeData.LOCATION || "Unknown",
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

        if (!Formdata?.CurrtBranch) {
            showSideAlert("Please Fill Employee Name", "warning");
            return;
        }

        if (!Formdata?.TransferTo) {
            showSideAlert("Please Select Transfer To", "warning");
            return;
        }

        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/GetEmployeeSave`,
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
            console.log(result, "data");

            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Employee Transfer Saved successfully.',
            });
             
            setFormData({
                EmpCode: "",
                EmpName: "",
                CurrtBranch: "",
                TransferTo: "",
                CreatedBy: user?.name
            })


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


    return (
        <div className="p-1">
            <div className=" w-full mt-2 p-1 ">
                <div className="grid grid-cols-1 md:grid-cols-12 mt-2 gap-3">
                    <div className="col-span-1 shadow-signUp  rounded-b md:col-span-5">
                    <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                                    <div className="flex ">
                                        <FaUsers size={34} className="mt-1" title="Payroll" />
                                        <MediumTitle text="Employee Location Transfer" />

                                    </div>

                                </div>
                                <Button
                                    variant={"print"}
                                    onClick={() => {
                                        history.back()
                                    }}
                                    className="flex ms-auto"
                                >
                                    Back
                                </Button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3    dark:bg-primary dark:bg-opacity-10">

                            <div className="col-span-12 md:col-span-6">
                                <Ainput
                                    title={"Employee Code"}
                                    type={"text"}
                                    handleInputChange={handleInputChange}
                                    name={"EmpCode"}
                                    value={Formdata?.EmpCode}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6  mt-6">
                                <Button className="mr-1" variant={"update"} onClick={ShowData} className={"w-full"}>Click To Get Details </Button>
                            </div>

                            <div className="col-span-12 md:col-span-6">
                                <Ainput
                                    title={"Employee Name"}
                                    type={"text"}
                                    handleInputChange={handleInputChange}
                                    name={"EmpName"}
                                    value={Formdata?.EmpName}
                                    disabled
                                />
                            </div>

                            <div className="col-span-12 md:col-span-6">

                                <SelectSearch
                                    title={"Current Branch"}
                                    handleInputChange={handleInputChange}
                                    name={"CurrtBranch"}
                                    options={branch}
                                    selectedValue={Formdata?.CurrtBranch}
                                    disabled
                                />
                            </div>

                            <div className="col-span-12 md:col-span-12">
                                <SelectSearch
                                    title={"Transfer To"}
                                    handleInputChange={handleInputChange}
                                    name={"TransferTo"}
                                    options={Transfer}
                                    selectedValue={Formdata?.TransferTo}
                                />
                            </div>

                            <div className="col-span-12 md:col-span-12 gap-x-2 flex justify-center pb-2">
                                <Button className="mr-1" variant={"save"} onClick={DataSave}>Save</Button>
                                {/* <Button className="mr-1" variant={"update"}  >Update</Button> */}
                            </div>

                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-7 shadow-signUp pb-5 px-1   rounded-lg  dark:bg-primary dark:bg-opacity-10">

                        <div className="w-full text-center">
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
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}


