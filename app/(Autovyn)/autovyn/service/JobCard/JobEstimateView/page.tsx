"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import { FaTools } from "react-icons/fa";




export default function page() {
    const user = useCurrentUser();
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

    const [tabledata, setTabledata] = useState([]);
    const { formData, setFormData } = useFormData();
    const [tableCount, setTableCount] = useState(0)


 


    const columns = [
        { Header: "Estimate No.", accessor: "EstimateNo" },
        { Header: "Estimate Date", accessor: "EstimateDate" },
        { Header: "Customer Name", accessor: "CustomerName" },
        { Header: "Chassis No.", accessor: "ChassisNo" },
        { Header: "Registration No.", accessor: "RegistrationNo" },
        { Header: "Invoice Total", accessor: "JobInvoiceTotal",
               Cell: ({ value }) => {
                let num = Number(value) || 0;
                const formatted = num.toFixed(2);
                return <div style={{ textAlign: "right" }}>{formatted}</div>;
            }

         },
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
        showapi()
    }, [])


    const showapi = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/ViewEstimateInvoices`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateTo: dates?.DATE_TO,

                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                    
                }
            );

            console.log(result, "ViewEstimateInvoices")
            setTabledata(result.data.data)
            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            console.error("Error", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching invoice data.";
            showSideAlert(errMessage, "error");
        }
        finally {
            setIsLoading(false);
        }
    };


    const router = useRouter()
    const handleBack = () => {
        history.back();
    };


    const onRowDoubleClick = async (row: any) => {
        setIsLoading(true)
        console.log(row, "row")
        const a = btoa(row.tran_id);
        setFormData((prevData) => ({
            ...prevData,
            tran_id_JobEstimate: row.tran_id,
        }));
         router.push(
        `/autovyn/service/JobCard/JobEstimate/?t3ht=${a}`
      );
        console.log(row);
        setIsLoading(false)
    };



    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex px-1 gap-x-2 font-medium  text-base lg:text-xl text-pretty uppercase">
                                <FaTools size={30} className="" title="Service" />
                                <div className="ml-2">Job Estimate View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button variant="print" onClick={handleBack} >back</Button>

                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
                    <div className="md:col-span-4 lg:col-span-2 col-span-12">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="md:col-span-4 lg:col-span-2 col-span-12">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="md:col-span-2 lg:col-span-2 col-span-2 lg:mt-5 md:mt-5 mt-2">
                        <Button variant={"save"} className="mt-1" color="primary" onClick={showapi} >show</Button>
                    </div>

                    <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
                        Total Rows :- {tableCount}
                    </div>
                    <div className="col-span-12 -mt-7">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                            onRowCountChange={setTableCount}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}

