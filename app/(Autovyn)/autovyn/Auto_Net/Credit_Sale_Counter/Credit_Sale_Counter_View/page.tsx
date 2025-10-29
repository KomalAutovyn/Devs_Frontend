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

import { FaTools } from "react-icons/fa";
import { MdAutoMode } from "react-icons/md";



export default function page() {


    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);
    const [tableCount, setTableCount] = useState(0)




    const columns = [
        { Header: "Invoice No", accessor: "INV_No" },
        { Header: "Book Name", accessor: "Book_Label" },
        {
            Header: "Invoice Date",
            accessor: "INV_Date",
            Cell: ({ value }) => {
                if (!value) return ""; // empty case
                const date = new Date(value);
                const day = String(date.getDate()).padStart(2, "0");
                const month = String(date.getMonth() + 1).padStart(2, "0");
                const year = date.getFullYear();
                return `${day}/${month}/${year}`;
            },
        },

        { Header: "Customer Name", accessor: "Ledg_Name" },
        { Header: "Place Of Supply", accessor: "StateName" },
        {
            Header: "Invoice Total",
            accessor: "Bill_Amt",
            Cell: ({ value }) => (
                <div className="text-right">{value?.toFixed(2)}</div>
            ),
        }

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
                `${process.env.NEXT_PUBLIC_URL}/Service/getCreditCounterDataVIEW`,
                {
                    loc_code: user?.branch,
                    DATE_FROM: dates?.DATE_FROM,
                    DATE_TO: dates?.DATE_TO,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },

                }
            );
            console.log(result, "getCreditCounterDataVIEW");
            setTabledata(result?.data.getCashCounterDataVIEW || [])
            setIsLoading(false);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const router = useRouter()

    const onRowDoubleClick = async (row: any) => {
        const encodedId = btoa(String(row.Tran_id)); // encode to Base64
        router.push(`/autovyn/Auto_Net/Credit_Sale_Counter?Tran_id=${encodedId}`);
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
                                <MdAutoMode size={30} className="" title="Service" />
                                <div className="ml-2">Credit Sale Counter View</div>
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