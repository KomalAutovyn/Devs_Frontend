"use client";
import React, { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import FselectMulti from "@/components/atoms/Fselectmulti";
import { LuRefreshCcwDot } from "react-icons/lu";
import axios from "axios";
import * as XLSX from 'xlsx';
import { Button } from "@/components/ui/button";
import useExcelDownload from "@/app/hooks/excel-download";
import FileDownloader from "@/components/atoms/FileDownloader";


const App = () => {
    const user = useCurrentUser();
    const [dateRange, setDateRange] = useDateRange()
    const [isClicked, setIsClicked] = useState(false);
    // const { handleExcelDownload, isLoading } = useExcelDownload();
    const tableRef = useRef(null);


    const [Br_Location, setBr_Location] = useState([]);
    const [Br_Segment, setBr_Segment] = useState([]);
    const [Location, setLocation] = useState([]);
    const [data, setdata] = useState([])
    const [excel, setexcel] = useState([])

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
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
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
    const [dashbord, setDashboard] = useState({
        branch: user?.branch,
        // monthFrom: 4,
        // monthTo: 3,
        discount: "Cons_Disc + Exch_Disc + Corp_Disc + MSIL_Disc",
        DATE_FROM: dateRange.from || firstDayOfCurrentMonth,
        DATE_TO: dateRange.to || currentDate,
        // year: currentDate.getFullYear(),
    });
    const PreData = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/Predata`,
                {
                    branch: user?.branch,
                    DATE_FROM: dashbord.DATE_FROM,
                    DATE_TO: dashbord.DATE_TO,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setBr_Location(response.data.Br_Location)
            setBr_Segment(response.data.Br_Segment)
            setLocation(response.data.Locations)
        } catch (err) {
            setIsClicked(false);

            console.log(err);
        }
    };
    useEffect(() => {
        PreData();
    }, []);
    const [visibleColumns, setVisibleColumns] = useState([
        "Closing_Amt",
        "Closing_Qty",
    ]);
    const toggleColumn = (column) => {
        setVisibleColumns((prev) => {
            const updatedColumns = prev.includes(column)
                ? prev.filter((col) => col !== column)
                : [...prev, column];

            // Sort the columns based on predefinedColumns order
            return updatedColumns.sort((a, b) =>
                predefinedColumns.indexOf(a) - predefinedColumns.indexOf(b)
            );
        });
    };

    const predefinedColumns = [
        "Opening_Amt",
        "Opening_Qty",
        "Purchase_Amt",
        "Purchase_Qty",
        "Sale_Amt",
        "Sale_Qty",
        "Purchase_Return_Amt",
        "Purchase_Return_Qty",
        "Sale_Return_Amt",
        "Sale_Return_Qty",
        "Trf_In_Amt",
        "Trf_In_Qty",
        "Trf_Out_Amt",
        "Trf_Out_Qty",
        "Closing_Amt",
        "Closing_Qty"
    ];
    const handleSelectAll = () => {
        // If "Select All" is checked, we will include Closing_Amt and Closing_Qty
        if (visibleColumns.length === predefinedColumns.length) {
            setVisibleColumns(["Closing_Amt",
                "Closing_Qty",]); // Unselect all columns
        } else {
            setVisibleColumns(predefinedColumns); // Select all columns
        }
    };
    const handleInputchange = (name, value) => {
        setDashboard((prev) => ({
            ...prev,
            [name]: value,
            branch: user?.branch,
        }));
    };
    const handleDashboard = async () => {
        setIsClicked(true);
        const Br_Segment = dashbord.Br_Segment.map((item) => item.value)
        const Br_Location = dashbord.Br_Location.map((item) => item.value)
        const Location = dashbord.Location.map((item) => item.value)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/stockview`,
                {
                    branch: Location.length > 0 ? Location : user?.branch,
                    DATE_FROM: dashbord.DATE_FROM,
                    DATE_TO: dashbord.DATE_TO,
                    Br_Segment: Br_Segment,
                    Br_Location: Br_Location,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setdata(response.data.formattedData)
            setexcel(response.data.data)
            setIsClicked(false);
            console.log(response.data.formattedData)
        } catch (err) {
            setIsClicked(false);

            console.log(err);
        }
    };
    const columnLabels = {
        Opening_Amt: "Op. Amt",
        Opening_Qty: "Op. Qty",
        Purchase_Amt: "Pur. Amt",
        Purchase_Qty: "Pur. Qty",
        Sale_Amt: "Sale Amt",
        Sale_Qty: "Sale Qty",
        Purchase_Return_Amt: "Pur. Ret. Amt",
        Purchase_Return_Qty: "Pur. Ret. Qty",
        Sale_Return_Amt: "Sale Ret. Amt",
        Sale_Return_Qty: "Sale Ret. Qty",
        Trf_In_Amt: "Trf In Amt",
        Trf_In_Qty: "Trf In Qty",
        Trf_Out_Amt: "Trf Out Amt",
        Trf_Out_Qty: "Trf Out Qty",
        Closing_Amt: "Cl. Amt",
        Closing_Qty: "Cl. Qty",
    };
    const longestMonthArray = data.reduce((longest, row) => {
        return row.Months.length > longest.length ? row.Months : longest;
    }, []);

    const exportToExcel = () => {
        const ws = XLSX.utils.table_to_sheet(tableRef.current); // Convert table to worksheet
        const range = ws['!ref']; // Get the range (e.g., "A1:C10")

        // Extract rows and columns from the range
        const rowCount = parseInt(range.split(':')[1].replace(/[A-Z]/g, ''), 10);
        const colCount = range.split(':')[1].replace(/[0-9]/g, ''); // Extract column letters (e.g., 'A', 'B', 'C')

        // Loop through each row and apply alternating row colors and other styles
        for (let rowIndex = 1; rowIndex <= rowCount; rowIndex++) {
            for (let colIndex = 0; colIndex < colCount.length; colIndex++) {
                const cellRef = `${colCount[colIndex]}${rowIndex + 1}`;
                const currentCell = ws[cellRef];

                // If the cell doesn't exist, create it
                if (!currentCell) {
                    ws[cellRef] = {};
                }

                // Apply alternating row colors (even = gray, odd = light gray)
                if (rowIndex % 2 === 0) {
                    ws[cellRef].s = { fill: { fgColor: { rgb: "D3D3D3" } } }; // Light Gray (Even)
                } else {
                    ws[cellRef].s = { fill: { fgColor: { rgb: "F0F0F0" } } }; // Slightly Darker Gray (Odd)
                }

                // Apply bold font for the header row (first row)
                if (rowIndex === 1) {
                    ws[cellRef].s = {
                        ...ws[cellRef].s,
                        font: { bold: true, color: { rgb: "000000" }, size: 12 }, // Bold headers
                        alignment: { horizontal: "center", vertical: "center" },
                        border: {
                            top: { style: "thin", color: { rgb: "000000" } },
                            left: { style: "thin", color: { rgb: "000000" } },
                            right: { style: "thin", color: { rgb: "000000" } },
                            bottom: { style: "thin", color: { rgb: "000000" } }
                        }
                    };
                }

                // Apply border for all cells
                if (rowIndex !== 1) { // Skip first row to not double apply the border
                    ws[cellRef].s = {
                        ...ws[cellRef].s,
                        border: {
                            top: { style: "thin", color: { rgb: "000000" } },
                            left: { style: "thin", color: { rgb: "000000" } },
                            right: { style: "thin", color: { rgb: "000000" } },
                            bottom: { style: "thin", color: { rgb: "000000" } }
                        }
                    };
                }
            }
        }

        // Create a new workbook and append the modified worksheet
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Data");

        // Trigger the download of the file with styling
        XLSX.writeFile(wb, "table_data.xlsx");
    };
    return (
        <div className="grid grid-cols-12 w-full">
            <div className="col-span-12">
                <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-3 flex gap-x-2">
                        <div className="">
                            <label className="flex  text-xs font-bold mt-1 mb-1" >
                                DATE FROM
                            </label>
                            <DatePicker
                                selected={dashbord.DATE_FROM}
                                onChange={(date) => handleInputchange('DATE_FROM', date)}
                                dateFormat="dd/MM/yyyy"
                                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            />
                        </div>
                        <div className="">
                            <label className="flex text-xs font-bold mt-1 mb-1" >
                                DATE TO
                            </label>
                            <DatePicker
                                selected={dashbord.DATE_TO}
                                onChange={(date) => handleInputchange('DATE_TO', date)}
                                dateFormat="dd/MM/yyyy"
                                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            />
                        </div>

                    </div>
                    <div className="col-span-12 lg:col-span-2 mt-1">
                        <FselectMulti
                            initialValue={dashbord.Br_Segment?.toString()}
                            name={"Br_Segment"}
                            option={Br_Segment}
                            handleInputChange={handleInputchange}
                            title="Segment"
                            errorMsg={!Br_Segment.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div>
                    <div className="col-span-12 lg:col-span-2 mt-1">
                        <FselectMulti
                            initialValue={dashbord.Br_Location?.toString()}
                            name={"Br_Location"}
                            option={Br_Location}
                            handleInputChange={handleInputchange}
                            title="Cluster"
                            errorMsg={!Br_Location.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div>
                    <div className="col-span-12 lg:col-span-2 mt-1">
                        <FselectMulti
                            initialValue={dashbord.Location?.toString()}
                            name={"Location"}
                            option={Location}
                            handleInputChange={handleInputchange}
                            title="Branch"
                            errorMsg={!Location.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div>
                    <div className="col-span-12 lg:col-span-1 mt-1" onClick={handleDashboard}>
                        <div className="bg-primary  text-center font-bold text-white h-9 w-full flex justify-center mt-5  rounded-md relative bg-sky-500">
                            <LuRefreshCcwDot
                                className={`absolute  h-5 w-8 mt-2   ${isClicked ? "animate-spin" : ""
                                    }`}
                            />
                        </div>
                    </div>
                    <div className="col-span-12 lg:col-span-1 mt-6 mx-auto">
                        <Button variant={"print"} onClick={exportToExcel} size={"default"}>Export to Excel</Button>
                    </div>

                </div>
            </div>
            {/* Checkboxes */}
            <div className="col-span-12">
                <div className="flex flex-wrap gap-x-2 text-xs mt-4 p-2 shadow bg-white dark:bg-input rounded">
                    <label className="flex items-center gap-2 font-bold">
                        <input
                            type="checkbox"
                            checked={visibleColumns.length === predefinedColumns.length}
                            onChange={handleSelectAll}
                        />
                        Select All
                    </label>
                    {[
                        "Opening_Amt",
                        "Opening_Qty",
                        "Purchase_Amt",
                        "Purchase_Qty",
                        "Sale_Amt",
                        "Sale_Qty",
                        "Purchase_Return_Amt",
                        "Purchase_Return_Qty",
                        "Sale_Return_Amt",
                        "Sale_Return_Qty",
                        "Trf_In_Amt",
                        "Trf_In_Qty",
                        "Trf_Out_Amt",
                        "Trf_Out_Qty",
                        "Closing_Amt",
                        "Closing_Qty",
                    ].map((column) => (
                        <label key={column} className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={visibleColumns.includes(column)}
                                onChange={() => toggleColumn(column)}
                            />
                            {columnLabels[column]} {/* Display abbreviated column names */}
                        </label>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="col-span-12 overflow-x-auto w-full">
                <table ref={tableRef} className="min-w-full border border-body-color text-xs mt-2">
                    <thead className="whitespace-nowrap text-ellipsis bg-white dark:bg-input">
                        {/* First Header Row: Months */}
                        <tr>
                            <th
                                rowSpan="2"
                                className="border border-body-color p-2 text-start font-semibold sticky left-0 bg-white dark:bg-input z-1"
                            >
                                Model Group
                            </th>
                            {longestMonthArray.map((month, index) => (
                                <th
                                    key={index}
                                    colSpan={visibleColumns.length}
                                    className="border border-body-color p-2 text-center font-semibold"
                                >
                                    {month.Tran_Month_Name}
                                </th>
                            ))}
                        </tr>

                        {/* Second Header Row: Visible Columns with Abbreviated Names */}
                        <tr>
                            {longestMonthArray.map((month, index) =>
                                visibleColumns.map((column) => (
                                    <th
                                        key={`${index}-${column}`}
                                        className={`border border-body-color p-2 font-semibold text-center ${index % 2 === 0 ? 'bg-front bg-opacity-50 dark:bg-front dark:bg-opacity-50' : 'bg-b300 bg-opacity-50 dark:bg-b300 dark:bg-opacity-50'}`}
                                    >
                                        {columnLabels[column] || column} {/* Display the abbreviated name */}
                                    </th>
                                ))
                            )}
                        </tr>
                    </thead>
                    {/* Table Body */}
                    <tbody className="whitespace-nowrap text-ellipsis text-xs">
                        {data.map((row) => (
                            <tr key={row.Modl_Grp} className="hover:bg-body-color">
                                <td className="border border-body-color p-2 text-start font-semibold  dark:bg-input sticky left-0 bg-white z-1">
                                    {row.Modl_Grp}
                                </td>
                                {row.Months.map((month, index) =>
                                    visibleColumns.map((column) => (
                                        <td
                                            key={`${index}-${column}`}
                                            className={`border border-body-color p-2 text-center ${index % 2 === 0 ? 'bg-front bg-opacity-20 dark:bg-front dark:bg-opacity-20' : 'bg-b300 bg-opacity-20 dark:bg-b300 dark:bg-opacity-20'}`}
                                        >
                                            {month[column]?.toFixed(2)}
                                        </td>
                                    ))
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>


        </div>
    );
};

export default App;
