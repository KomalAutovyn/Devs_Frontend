"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import React, { useRef, useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import HashloaderComponent from '@/components/Templates/hashloader';
import AinputDate from '@/components/atoms/dateInput';
import MediumTitle from '@/components/atoms/MediumTitle';
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import CheckboxList from './CheckboxList';
import SelectSearch from '@/components/atoms/Select';
import Ainput from "@/components/atoms/Input";


const Incentive_Calculated = [
    { value: 1, label: 'Basic Amount' },
    { value: 2, label: 'NetLabour Amount' }
]
function ModelForm() {
    const user = useCurrentUser();
    const tableRef = useRef();
    const [isClicked, setIsClicked] = useState(false)
    const [table, setTable] = useState([])
    const [checkbox, setcheckbox] = useState([])
    const [selectedValues, setSelectedValues] = useState([])
    const [deduction, setdeduction] = useState([])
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

    function getCurrentMonthLastDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth(); // Current month (0-indexed)

        // Create a date object for the first day of the next month
        const firstDayOfNextMonth = new Date(year, month + 1, 1);

        // Subtract one day to get the last day of the current month
        const lastDate = new Date(firstDayOfNextMonth - 1);

        // Get the day, month, and year
        const lastDay = lastDate.getDate();
        const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
        const lastYear = lastDate.getFullYear();

        // Ensure two-digit formatting for month and day
        const formattedMonth = lastMonth < 10 ? '0' + lastMonth : lastMonth;
        const formattedDay = lastDay < 10 ? '0' + lastDay : lastDay;

        return `${lastYear}-${formattedMonth}-${formattedDay}`;
    }

    const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
    const LastDayOfCurrentMonth = getCurrentMonthLastDate();
    const [other, setOther] = useState({
        Valid_From: firstDayOfCurrentMonth,
        Valid_Upto: LastDayOfCurrentMonth,
        Created_by: user?.name,
        type: 2,
        Washing: 100,
        Incentive_Calculated:2
    })

    const data = async () => {
        setTable([])
        setIsClicked(true)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/workshop_incentive/incentive_download_Electrician`,
                {
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    Branch: user?.branch,
                    selectedValues: selectedValues,
                    // deduction: deduction,
                    Washing: other.Washing

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            console.log(result.data, "result")
            setTable(result.data)
            setIsClicked(false)
        } catch (err) {
            console.log(err)
            setIsClicked(false)
        }
    };
    const handleInputChange1 = (name, value) => {
        setOther((prev) => ({
            ...prev,
            [name]: value,
        }));
    }
    const exportToExcel = () => {
        const table = tableRef.current;
        const ws = XLSX.utils.table_to_sheet(table); // Convert table to worksheet
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Incentives");
        XLSX.writeFile(wb, "Incentive_Report.xlsx"); // Save file
    };
    useEffect(() => {
        const fetchdesc = async () => {
            setTable([])
            setIsClicked(true)
            try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/workshop_incentive/predata`,
                    {
                        Branch: user?.branch
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                            token: user?.email
                        },
                    }
                );
                setcheckbox(result.data)
                setIsClicked(false)
            } catch (err) {
                console.log(err)
                setIsClicked(false)
            }
        };
        fetchdesc()
    }, [])

    return (
        <div className="p-1">
            <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col shadow  break-words w-full  bg-blueGray-100 p-2">
                <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
                    <div className="flex items-center justify-between py-1">
                        <MediumTitle text={"Workshop Incentive (Electric)"} />
                        <Button variant={"print"} onClick={exportToExcel}>Excel Export Summary</Button>

                    </div>
                </div>
                <div className="mb-2 grid grid-cols-12 gap-2 w-full  ">
                    <div className="col-span-12  md:gap-2 flex">
                        <div className="grid grid-cols-12 md:gap-2">
                            <div className="col-span-6 flex gap-x-2 ml-5">
                                <AinputDate
                                    title="From Date"
                                    type="date"
                                    name='Valid_From'
                                    value={other.Valid_From}
                                    handleInputChange={handleInputChange1}
                                />
                                <AinputDate
                                    title="To Date"
                                    type="date"
                                    name='Valid_Upto'
                                    value={other.Valid_Upto}
                                    handleInputChange={handleInputChange1}
                                />
                                <SelectSearch
                                    selectedValue={other.Incentive_Calculated}
                                    title={"Base For Incentive"}
                                    name={"Incentive_Calculated"}
                                    options={Incentive_Calculated}
                                    handleInputChange={handleInputChange1}
                                    className={"w-60"}

                                />
                                {/* <Ainput
                                    value={other.Washing}
                                    name="Washing"
                                    type="number"
                                    handleInputChange={handleInputChange1}
                                    title="Washing Amount"
                                    // disabled={true}
                                    className='w-40'
                                /> */}
                                <Button variant={"outline"} className='mt-6' onClick={data} >
                                    Show
                                </Button>
                            </div>
                            <div className="col-span-12 ml-5">
                                <CheckboxList options={checkbox} selected={selectedValues} setSelected={setSelectedValues} title={'Incentive Calculated On :'} />
                                {/* <CheckboxList options={checkbox} selected={deduction} setSelected={setdeduction} title={'Washing Deduction On :'} /> */}
                            </div>


                        </div>
                    </div>

                    <div className="col-span-12 rounded dark:bg-primary dark:bg-opacity-10 ml-5">
                        {/* Report Table */}
                        <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-2 h-[750px] overflow-y-scroll">
                            <table className="min-w-full table-auto text-sm text-gray-700 dark:text-white" ref={tableRef}>
                                {/* Table Header */}
                                <thead className="sticky top-0 z-1 border-b border-body-color h-10 bg-gray-300 dark:bg-gray-800 text-black dark:text-white">
                                    <tr className="whitespace-nowrap text-ellipsis">
                                        {/* <th className="px-6 py-3 font-medium text-lg text-start">Main Group</th> */}
                                        <th className="px-4 py-2 font-semibold text-start">Sub Group</th>
                                        <th className="px-4 py-2 font-semibold text-start">Employee Code</th>
                                        <th className="px-4 py-2 font-semibold text-start">Ledger Code</th>
                                        <th className="px-4 py-2 font-semibold text-start">Designation</th>
                                        {/* <th className="px-4 py-2 font-semibold text-start">DMS Name</th> */}
                                        <th className="px-4 py-2 font-semibold text-start">ERP Name</th>
                                        {other.Incentive_Calculated == 1 && (
                                            <th className="px-4 py-2 font-semibold text-right">Incentive Amount (Basic)</th>
                                        )}
                                        {other.Incentive_Calculated == 2 && (
                                            <th className="px-4 py-2 font-semibold text-right">Incentive Amount (Net Labour)</th>
                                        )}
                                    </tr>
                                </thead>

                                {/* Table Body */}
                                <tbody>
                                    {Object.keys(table).map((mainGroup, index) => (
                                        <React.Fragment key={index}>
                                            {/* Group Header Row */}
                                            <tr>
                                                <td colSpan="12" className="px-6 py-3 font-bold text-center uppercase bg-grey bg-opacity-20 dark:bg-gray-700">
                                                    Group: {mainGroup}
                                                </td>
                                            </tr>

                                            {/* Data Rows */}
                                            {table[mainGroup].map((row, subIndex) => (
                                                <tr key={subIndex} className="border-b odd:bg-body-color odd:bg-opacity-10 dark:odd:bg-input even:bg-off even:bg-opacity-20 dark:even:bg-dark">
                                                    <td className="px-4 py-2 text-left">{row.Sub_Group || "-"}</td>
                                                    <td className="px-4 py-2 text-left">{row.Employee_Code || "-"}</td>
                                                    <td className="px-4 py-2 text-left">{row.Ledger_Code || "-"}</td>
                                                    <td className="px-4 py-2 text-left">{row.Designation || "-"}</td>
                                                    {/* <td className="px-4 py-2 text-left">{row.DMS_Name || "-"}</td> */}
                                                    <td className="px-4 py-2 text-left">{row.ERP_Name || "-"}</td>
                                                    {other.Incentive_Calculated == 1 && (
                                                        <td className="px-4 py-2 text-right">
                                                            {row.Incentive_On_Basic_Amount ? row.Incentive_On_Basic_Amount.toFixed(2) : "0.00"}
                                                        </td>
                                                    )}
                                                    {other.Incentive_Calculated == 2 && (
                                                        <td className="px-4 py-2 text-right">
                                                            {row.Incentive_On_NetLabour_Amount ? row.Incentive_On_NetLabour_Amount.toFixed(2) : "0.00"}
                                                        </td>
                                                    )}
                                                </tr>
                                            ))}
                                        </React.Fragment>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
}

export default ModelForm;
