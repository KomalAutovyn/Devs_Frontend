"use client"
import PaginatedTable from "@/components/Templates/PaginatedTable"
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import { FaTools } from "react-icons/fa";
import Swal from "sweetalert2";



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

        { Header: "Labour Name.", accessor: "LabourDescription" },
        { Header: "Labour Code", accessor: "LabourCode" },
       {
            Header: "Labour Amount", accessor: "LabourAmount", Cell: ({ value }) => {
                return <div style={{ textAlign: "right" }}> {value || "0.00"} </div>;
            }
        },
        { Header: "Labour Time", accessor: "LabourTime" },
    ]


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
    const todayOneMonthBackDate = getCurrentDate(-1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dates, setDates] = useState({
        DATE_FROM: currentDate,
        DATE_TO: todayOneMonthBackDate,

    });

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    useEffect(() => {
        TableData();
    }, []);

    const TableData = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/ViewLabourData`,
                {
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "ViewLabourData");

            setTabledata(result?.data?.data || [])
        } catch (error) {
            console.error("Error fetching data:", error);
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Part Master.";

            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };





    const router = useRouter()
    const onRowDoubleClick = async (row: any) => {
        console.log(row, "row")
        router.push(`/autovyn/service/PartMaster/LabourMaster?Labr_Code=${row.Labr_Code}`);
    };

    const handleBack = () => {
        history.back();
    };

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex gap-x-2 px-1 font-medium text-base lg:text-xl text-pretty uppercase">
                                <FaTools size={30} className="" title="Service" />
                                <div className="ml-2">Labour Master View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button className="ml-1" onClick={handleBack} variant={"print"}>back</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
                    {/* <div className="lg:col-span-2 md:col-span-6 col-span-12">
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
                        <Button variant={"save"} className="mt-1" color="primary">show</Button>
                    </div> */}
                    <div className="col-span-12 -mt-10">
                        <PaginatedTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}