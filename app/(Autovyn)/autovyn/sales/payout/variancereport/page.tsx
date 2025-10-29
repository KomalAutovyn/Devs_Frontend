"use client";
import React, { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";


const columns1 = [
    { Header: "Customer Name", accessor: "Ledg_Name" },
    { Header: "Invoice", accessor: "DMS_Inv" },
    {
        Header: "Invoice Date", accessor: "INV_Date",
        Cell: ({ value }) => {
            if (value) {
                const date = new Date(value); // Handle different formats
                const formattedDate = `${("0" + date.getDate()).slice(-2)}/${("0" + (date.getMonth() + 1)).slice(-2)}/${date.getFullYear()}`;
                return formattedDate;
            } else return ""
        },
    },
    { Header: "Engine No", accessor: "Engn_No" },
    { Header: "Chassis No", accessor: "Chas_No" },
    { Header: "Model Group", accessor: "Model_Group" },
    { Header: "Loan Account Number", accessor: "Loan_account_number" },
    { Header: "Financer", accessor: "Financer" },
    { Header: "Loan Type", accessor: "LoanType" },
    { Header: "Tentative %", accessor: "Tentative", align: "right" },
    { Header: "Tentative Amount", accessor: "TentativePayout", align: "right" },
    { Header: "Actual Amount", accessor: "ActualPayout", align: "right" },
    { Header: "Payout Difference", accessor: "PayoutDifference", align: "right" },
];

const Discountreport = ({ back }) => {
    const user = useCurrentUser();
    const [isClicked, setIsClicked] = useState(false)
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

    function getCurrentMonthFirstDate() {
        const today = new Date();
        const year = today.getFullYear();
        let month = today.getMonth() + 1;
        let day = 1; // First day of the current month

        // Ensure two-digit formatting for month and day
        if (month < 10) month = "0" + month;
        if (day < 10) day = "0" + day;

        return `${year}-${month}-${day}`;
    }
    const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
    const [currentDate, setCurrentDate] = useState(getCurrentDate());

    const [dateRange, setDateRange] = useDateRange()
    const [dates, setDates] = useState({
        // DATE_FROM: firstDayOfCurrentMonth,
        DATE_FROM: dateRange.from || '2024-04-01',
        DATE_TO: dateRange.to || currentDate,
    });
    const [tabledata, setTabledata] = useState([]);

    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const data = async () => {
        setIsClicked(true)
        //show button data
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/payout/payoutvariencereport`,
                {
                    multi_loc: user?.branch,
                    dateFrom: dates.DATE_FROM,
                    dateto: dates.DATE_TO,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            setTabledata(result?.data);
            setIsClicked(false)

        } catch (err) {
            console.log(err)
            setIsClicked(false)

        }

    };

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                                Finance Variance REPORT
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
                    id="pdfContent"
                >
                    <div className="md:col-span-2">
                        <label className="flex  text-xs font-bold mt-1 mb-1" >
                            DATE FROM
                        </label>
                        <DatePicker
                            selected={dates.DATE_FROM}
                            onChange={(date) => handleDateChange('DATE_FROM', date)}
                            dateFormat="dd/MM/yyyy"
                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                        {/* <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        /> */}
                    </div>

                    <div className="md:col-span-2">
                        <label className="flex  text-xs font-bold mt-1 mb-1" >
                            DATE TO
                        </label>
                        <DatePicker
                            selected={dates.DATE_TO}
                            onChange={(date) => handleDateChange('DATE_TO', date)}
                            dateFormat="dd/MM/yyyy"
                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                        {/* <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        /> */}
                    </div>
                    <div className="md:col-span-2 mt-6">
                        <Button onClick={data} variant={"update"}>
                            show
                        </Button>
                    </div>

                    <div className="md:col-span-3"></div>
                    <div className="md:col-span-12 ">
                        <div>
                            <DataTable
                                columns={columns1}
                                data={tabledata}
                                onRowDoubleClick={() => {
                                    console.log("okk");
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isClicked} />

        </div>
    );
};

export default Discountreport;
