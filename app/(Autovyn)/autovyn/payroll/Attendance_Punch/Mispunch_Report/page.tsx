"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";




export default function page() {


    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);


    const formatDate = (dateString: any) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const columns = [
        { Header: "Region", accessor: "Region" },
        { Header: "Location", accessor: "Location" },
        { Header: "Division", accessor: "Division" },
        { Header: "Department", accessor: "Department" },
        { Header: "Designation", accessor: "Designation" },
        { Header: "EmpCode", accessor: "EmpCode" },
        { Header: "EmployeeName", accessor: "EmployeeName" },
        { Header: "AttendanceDate", accessor: "AttendanceDate", Cell: ({ value }) => formatDate(value) },
        { Header: "ShiftStartTime", accessor: "ShiftStartTime" },
        { Header: "ShiftEndTime", accessor: "ShiftEndTime" },
        {
            Header: "InTime",
            accessor: "InTime",
            Cell: ({ value }) => {
                const date = new Date(value);
                const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
                return <span>{formattedTime}</span>;
            },

        },
        {
            Header: "OutTime", accessor: "OutTime", Cell: ({ value }) => {
                const date = new Date(value);
                const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
                return <span>{formattedTime}</span>;
            },
        },
        { Header: "Status", accessor: "Status" },
        { Header: "InManual", accessor: "InManual" },
        { Header: "OutManual", accessor: "OutManual" },
        { Header: "IsMobilePunch", accessor: "IsMobilePunch" },
        { Header: "Mispunch Reason", accessor: "MispunchReason" },
        { Header: "Mispunch Remark", accessor: "MispunchRemark" },
        { Header: "SPL Remark", accessor: "SPLRemark" },
    ];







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


    const [isLoading, setIsLoading] = useState(false);
    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dates, setDates] = useState({
        DATE_FROM: todayOneMonthBackDate,
        DATE_TO: currentDate,

    });

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        ShowData()
    }, [])





    const ShowData = async () => {
        // setIsLoading(true);
        console.log(dates, "date")

        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/mispunchReport`,
                {
                    EmpLoc: user?.branch,
                    DateFrom: dates?.DATE_FROM,
                    DateTo: dates?.DATE_TO,

                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "ViewData")
            setTabledata(result?.data?.result ? result.data.result : []);
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };




    const onRowDoubleClick = async (row: any) => {
        console.log(row, "rowData");
    };



    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <div className="ml-2">Mispunch Report</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant={"print"} onClick={() => { history.back() }}>Back</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">

                    <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="lg:col-span-2 md:col-span-6 col-span-12">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>



                    <div className="md:col-span-2 lg:mt-5 mt-2 md:mt-5">
                        <Button variant={"save"} className="mt-1" color="primary" onClick={ShowData}>show</Button>
                    </div>

                    <div className="col-span-12">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            height={"400px"}
                             
                            
                            
                        />
                    </div>

                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}