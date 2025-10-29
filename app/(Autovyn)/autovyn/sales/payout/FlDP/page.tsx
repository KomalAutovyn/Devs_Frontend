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
    { Header: "Dealer Location", accessor: "Dealer Location" },
    { Header: "Model", accessor: "Model" },
    { Header: "Invoice No", accessor: "Inv_Number" },
    {
        Header: "Invoice Date", accessor: "Invoice Date",
        Cell: ({ value }) => {
            if (value) {
                const date = new Date(value); // Handle different formats
                const formattedDate = `${("0" + date.getDate()).slice(-2)}/${("0" + (date.getMonth() + 1)).slice(-2)}/${date.getFullYear()}`;
                return formattedDate;
            } else return ""
        },
    },
    { Header: "Customer Id", accessor: "Customer Id" },
    { Header: "Ledger Name", accessor: "Ledger Name" },
    { Header: "Mobile no", accessor: "Mobile no" },
    { Header: "Chas No", accessor: "Chas No" },
    { Header: "Engine No", accessor: "Engine No" },
    { Header: "Financier", accessor: "Financier" },
    { Header: "DSE", accessor: "DSE" },
    { Header: "TL", accessor: "TL" },
    { Header: "Channel", accessor: "Channel" },
    { Header: "Source", accessor: "Source" },
    { Header: "FDSE", accessor: "FDSE" },
    {
        Header: "Disb Date", accessor: "Disb Date",
        Cell: ({ value }) => {
            if (value) {
                const date = new Date(value); // Handle different formats
                const formattedDate = `${("0" + date.getDate()).slice(-2)}/${("0" + (date.getMonth() + 1)).slice(-2)}/${date.getFullYear()}`;
                return formattedDate;
            } else return ""
        },
    },
    { Header: "Disb Amt For Payout", accessor: "Disb Amt For Payout", align: 'right' },
    { Header: "MSSF ID", accessor: "MSSF ID" },
    { Header: "Seva Payout Invoice No.", accessor: "invoice_num" },
    {
        Header: "Seva Payout Invoice date", accessor: "Seva Payout Invoice date",
        Cell: ({ value }) => {
            if (value) {
                const date = new Date(value); // Handle different formats
                const formattedDate = `${("0" + date.getDate()).slice(-2)}/${("0" + (date.getMonth() + 1)).slice(-2)}/${date.getFullYear()}`;
                return formattedDate;
            } else return ""
        },
    },
    { Header: "Payout Recd Yes / No", accessor: "Payout Recd Yes / No" },
    { Header: "Dealer Payout before GST", accessor: "Dealer Payout before GST" },
    { Header: "GST @ 18%(CGST+SGST)", accessor: "GST @ 18%(CGST+SGST)" },
    { Header: "Payout Including GST", accessor: "Payout Including GST" },
    { Header: "TDS", accessor: "TDS" },
    { Header: "Recd Amount", accessor: "Recd Amount" },
    { Header: "Receipt No.", accessor: "Receipt No." },
    {
        Header: "Receipt Date", accessor: "Receipt Date",
        Cell: ({ value }) => {
            if (value) {
                const date = new Date(value); // Handle different formats
                const formattedDate = `${("0" + date.getDate()).slice(-2)}/${("0" + (date.getMonth() + 1)).slice(-2)}/${date.getFullYear()}`;
                return formattedDate;
            } else return ""
        },
    },
    { Header: "Payout %", accessor: "Payout %" },
    { Header: "Remark", accessor: "Remark" },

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
        DATE_FROM: dateRange.from || firstDayOfCurrentMonth,
        // DATE_FROM: '2024-04-01',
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
                `${process.env.NEXT_PUBLIC_URL}/payout/payoutFLDPreport`,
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
                                FlDP REPORT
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
