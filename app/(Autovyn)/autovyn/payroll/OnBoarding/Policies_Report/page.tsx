"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import Swal from "sweetalert2";
import { FaFilePdf, FaUsers } from "react-icons/fa";
import FileViewer from "@/components/atoms/FileviewerBank";


export default function page() {

    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);


    const formatDate = (dateString: any) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${day}-${month}-${year}   ${hours}:${minutes}`;
    };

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

    const columns = [
        { Header: "SR No.", accessor: (row, i) => i + 1 },
        { Header: "EMPLOYEE NAME", accessor: "Empname" },
        { Header: "DOCUMENT NAME", accessor: "DOC_NAME" },
        { Header: "DATE", accessor: "Created_At", Cell: ({ value }) => formatDate(value), },
        {
            Header: "IMAGE",
            Cell: ({ row }: { row: any }) => {
                const { path, DOC_NAME } = row.original;
                const filePath = path && DOC_NAME ? `${path}/${DOC_NAME}` : null;
                const publicUrl = filePath ? `https://erp.autovyn.com/backend/fetch?filePath=${filePath}` : null;
                const isPDF = DOC_NAME?.toLowerCase().endsWith(".pdf");

                return publicUrl ? (
                    <div className="flex items-center space-x-2">
                        {isPDF ? (
                            <a
                                href={publicUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="View PDF"
                                className="text-red-600"
                            >
                                <FaFilePdf className="w-14 h-6 object-cover" />
                            </a>
                        ) : (
                            <img
                                src={publicUrl}
                                alt="Uploaded"
                                className="w-14 h-8 object-cover"
                            />
                        )}
                        <FileViewer fileLink={publicUrl} />

                    </div>
                ) : null;
            },
        },
        {
            Header: "View/Download",
            accessor: "POLICY_VIEW_FLAG", // 👈 ya "" bhi chalega, lekin yahan data access ho jaye
            Cell: ({ row }: { row: any }) => {
                const flag = row.original?.POLICY_VIEW_FLAG;

                if (flag == 1) {
                    return <span className="text-green-600 font-medium">Policy Viewed By Employee</span>;
                } else if (flag == 2) {
                    return <span className="text-blue-600 font-medium">Policy Downloaded By Employee</span>;
                } else {
                    return <span className="text-gray-500 italic">Not Viewed Yet</span>;
                }
            },
        },
    ];


    function getCurrentDate(monthsBack = 0) {
        const today = new Date();
        today.setMonth(today.getMonth() - monthsBack);
        const year = today.getFullYear();
        let month = today.getMonth() + 1;
        let day = today.getDate() + 1;
        if (month < 10) {
            month = "0" + month;
        }
        if (day < 10) {
            day = "0" + day;
        }
        return `${year}-${month}-${day}`;
    }


    const [isLoading, setIsLoading] = useState(false);
    const [EmpCode, setEmpCode] = useState([])
    const [HrPolicies, setHrPolicies] = useState([])
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const todayOneMonthBackDate = getCurrentDate(1);
    const [dates, setDates] = useState({
        DATE_FROM: todayOneMonthBackDate,
        DATE_TO: currentDate,
        EmpCode: "",
        HrPolicies: "",

    });

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        Dropdown()
    }, [])
    const Dropdown = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Payrollpolicies/dropdown`,
                {
                    loc_code: user?.branch,
                    Login_Empcode: user?.EMPCODE,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "hhh")
            setEmpCode(result?.data?.data?.Employees)
            setHrPolicies(result?.data?.data?.Policies)
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };



    const View = async () => {

        if (!dates?.DATE_FROM) {
            showSideAlert("Please select Date Form.", "warning");
            return;
        }

        if (!dates?.DATE_TO) {
            showSideAlert("Please select Date To.", "warning");
            return;
        }

        const dateFrom = new Date(dates.DATE_FROM);
        const dateTo = new Date(dates.DATE_TO);
        const timeDiff = dateTo.getTime() - dateFrom.getTime();
        const dayDiff = timeDiff / (1000 * 3600 * 24);

        if (dayDiff > 31) {
            showSideAlert("Date range must not exceed 1 month.", "warning");
            return;
        }

        if (!dates?.EmpCode && !dates?.HrPolicies) {
            showSideAlert("Please select either Employee Code or Policy (any one).", "warning");
            return;
        }

        try {
            setIsLoading(true);
            const Data = {
                loc_code: user?.branch,
                dateFrom: dates?.DATE_FROM,
                dateTo: dates?.DATE_TO,
                empcode: dates?.EmpCode,
                policies: dates?.HrPolicies,
            }

            console.log(Data, "Data")
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Payrollpolicies/getpolicyLogsbyEmpcode`,
                {
                    Data,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );
            console.log(result, "resgetMissedFollowUpApprViewDataults");
            setTabledata(result?.data?.Result);
        } catch (error) {
            console.error("Error", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handelRefres = () => {
        setDates((prevDates) => ({
            ...prevDates,        // Keep previous DATE_FROM and DATE_TO
            EmpCode: "",         // Reset EmpCode
            HrPolicies: "",      // Reset HrPolicies
        }));
        Dropdown(); // Call to reload dropdown data if needed
    };


    const onRowDoubleClick = async (row: any) => {
        console.log(row, "row");

    };

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <FaUsers size={34} className="" title="Payroll" />
                                <div className="ml-2">Policies Logs Report</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant={"print"} onClick={() => { history.back() }}>Back</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                            redlabel="*"
                        />
                    </div>
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                            redlabel="*"
                        />
                    </div>
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Eselect
                            h={"9"}
                            title="Employee Code"
                            name="EmpCode"
                            initialValue={dates.EmpCode}
                            option={EmpCode}
                            handleInputChange={handleDateChange}
                            redlabel="*"
                        />
                    </div>
                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Eselect
                            h={"9"}
                            title="Policies"
                            name="HrPolicies"
                            initialValue={dates.HrPolicies}
                            option={HrPolicies}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="md:col-span-2 lg:mt-5 mt-2 md:mt-5 flex gap-2">
                        <Button variant={"save"} className="mt-1" color="primary" onClick={View}>show</Button>
                        <Button variant={"update"} className="mt-1" color="primary" onClick={handelRefres}>Refresh</Button>
                    </div>


                    <div className="col-span-12">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>
                </div>
            </div>




            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}