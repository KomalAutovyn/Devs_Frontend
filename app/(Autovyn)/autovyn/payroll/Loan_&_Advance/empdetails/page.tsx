"use client";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";




const page = () => {
    const user = useCurrentUser()
    const [tabledata, setTabledata] = useState([]);
    const [FROMDATE, setCirrentdate] = useState(
        new Date().toISOString().substring(0, 10)
    );
    const [TODATE, setOneMonthAgo] = useState(
        new Date(new Date().setMonth(new Date().getMonth() - 1))
            .toISOString()
            .substring(0, 10)
    );

    const OneMonthagodate = (name: string, value: string) => {
        setOneMonthAgo(value);
    };
    const handlecurrentdate = (name: string, value: string) => {
        setCirrentdate(value);
    };
    useEffect(() => {
        fetchData();
    }, []);

    const handleclick = async () => {
        await fetchData()
    }

    const fetchData = async () => {
        setTabledata([])

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/AdvDeduction/LoanTableviewdata`, {
                dateFrom: TODATE,
                dateto: FROMDATE,
            },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name:user?.name,
                    }
                }
            )

            setTabledata(response?.data)
        } catch (err) {
            console.log(err)
        }

    };
    const columns = [
        { Header: "Empcode", accessor: "emp_code", width: 20, align: "left" },
        {
            Header: "Employee Name",
            accessor: "empname",
            width: 20,
            align: "left",
        },
        {
            Header: "Branch",
            accessor: "BranchName",
            width: 10,
            align: "left",
        },
        {
            Header: "Gross Salary",
            accessor: "Gross_Salary",
            width: 10,
            align: "left",
        },
        {
            Header: "Basic Salary",
            accessor: "Basic",
            width: 10,
            align: "left",
        },
        {
            Header: "Opening Balance",
            accessor: "Opening",
            width: 10,
            align: "left",
        },
        {
            Header: "Closing Balance",
            accessor: "Closing",
            width: 10,
            align: "left",
        },
        {
            Header: "Debit",
            accessor: "Debit",
            width: 10,
            align: "left",
        },
        {
            Header: "Credit",
            accessor: "Credit",
            width: 10,
            align: "left",
        },

    ];
    const handleRowDoubleClick = (rowData) => { };
    return (
        <div className="">
            <div className="rounded-t bg-white dark:bg-dark mb-0  py-1">
                <div className="flex items-center justify-start  px-2 md:col-span-3  ">
                    <div className="">
                        <FaUsers size={34} className="" title="Payroll" />
                    </div>
                    <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                        Employee Details
                    </h1>
                </div>
            </div>


            <div className="grid grid-cols-12 gap-6  p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <AinputDate
                        value={TODATE}
                        name="TODATE"
                        type={"date"}
                        title={"Date From"}
                        handleInputChange={OneMonthagodate}
                    />
                </div>
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <AinputDate
                        value={FROMDATE}
                        name="FROMDATE"
                        type={"date"}
                        title={"Date To"}
                        handleInputChange={handlecurrentdate}
                    />
                </div>
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <Button variant={"save"} className="mt-5" onClick={handleclick}>
                        Show Data
                    </Button>
                </div>
            </div>

            <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
                <div className="p-2">

                    <DataTable
                        columns={columns}
                        data={tabledata}

                        onRowDoubleClick={handleRowDoubleClick}
                    />

                </div>
            </div>

        </div>
    );
};

export default page;
