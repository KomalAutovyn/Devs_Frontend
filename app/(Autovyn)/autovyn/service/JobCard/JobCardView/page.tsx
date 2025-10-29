"use client"
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import { useFormData } from "../Context/FormDataContext";
import { FaTools } from "react-icons/fa";



export default function page() {


    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);
    const [tableCount, setTableCount] = useState(0)
    const { formData, setFormData } = useFormData();



    const columns = [
        { Header: "JOB NO", accessor: "JobNo" },
        { Header: "JOB DATE", accessor: "JobDate" },
        { Header: "CUSTOMER NAME", accessor: "CustomerName" },
        { Header: "REG NO", accessor: "RegistrationNo" },
        { Header: "SERVICE TYPE", accessor: "ServiceType" },
        { Header: "SERVICE ADVISOR", accessor: "ServiceAdvisor" },
        { Header: "MODEL", accessor: "Model" },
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
        TableData();
    }, []);

    const TableData = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/ViewJobCards`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateTo: dates?.DATE_TO,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },

                }
            );
            console.log(result, "ViewJobCards");
            setTabledata(result?.data || [])
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const router = useRouter()
    const onRowDoubleClick = async (row: any) => {
        setIsLoading(true)
        console.log(formData, "formDataformData")
const a = btoa(row.tran_id);
        setFormData((prevData) => ({
            ...prevData,
            tran_id_JobCard: row.tran_id,

        }));
       
         router.push(
        `/autovyn/service/JobCard/?t3ht=${a}`
      );
        setIsLoading(false)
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
                                <div className="ml-2">Job Card View</div>
                            </div>
                            <div className="mt-2 sm:mt-0">
                                <Button className="ml-1" onClick={handleBack} variant={"print"}>back</Button>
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
                        <Button variant={"save"} className="mt-1" color="primary" onClick={TableData}>show</Button>
                    </div>
                    <div className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-6 font-bold px-4 mt-7">
                        Total Rows :- {tableCount}
                    </div>
                    <div className="col-span-12 -mt-10">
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