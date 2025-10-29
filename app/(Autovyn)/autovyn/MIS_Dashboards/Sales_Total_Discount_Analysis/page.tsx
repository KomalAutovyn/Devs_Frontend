"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import HashloaderComponent from '@/components/Templates/hashloader';
import AinputDate from '@/components/atoms/dateInput';
import FselectMulti from "@/components/atoms/Fselectmulti";
import MediumTitle from '@/components/atoms/MediumTitle';
import SelectSearch from '@/components/atoms/Select';
import * as XLSX from "xlsx";

function ModelForm() {
    const user = useCurrentUser();
    const tableRef = useRef();

    const [Year, setYear] = useState([
        { value: "2025,2024,2023", label: 'All' },
        { value: '2025', label: '2025' },
        { value: '2024', label: '2024' },
        { value: '2023', label: '2023' },
    ]);
    const [isClicked, setIsClicked] = useState(false)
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
        type: 2
    })
    useEffect(() => {
        findMaster();
    }, []);
    const initialValue = {
        "Retail": 0.00,
        "Exchnage_Count": 0.00,
        "Zero_MSIL_Disc_Count": 0.00,
        "MSIL_Disc_Count": 0.00,

        "Consumer_Count": 0.00,
        "Scrap_Count": 0.00,
        "MSSF_Count": 0.00,
        "ISLK_Count": 0.00,
        "RMK_Count": 0.00,

        "Total_Discount": 0.00,
        "Total_Discount_NOGst": 0.00,
        "Total_Discount_PV": 0.00,
        "Total_Discount_NOGst_PV": 0.00,
        "Consumer": 0.00,
        "Consumer_NOGST": 0.00,
        "Consumer_PV": 0.00,
        "Consumer_NOGST_PV": 0.00,
        "MSSF_Disc": 0.00,
        "MSSF_Disc_NOgst": 0.00,
        "MSSF_Disc_PV": 0.00,
        "MSSF_Disc_NOgst_PV": 0.00,
        "Exchange_Disc": 0.00,
        "Exchange_Disc_NOgst": 0.00,
        "Exchange_Disc_PV": 0.00,
        "Exchange_Disc_NOgst_PV": 0.00,
        "Scrap_Disc": 0.00,
        "Scrap_Disc_NOgst": 0.00,
        "Scrap_Disc_PV": 0.00,
        "Scrap_Disc_NOgst_PV": 0.00,
        "ISLK_Disc": 0.00,
        "ISLK_Disc_gst": 0.00,
        "ISLK_Disc_PV": 0.00,
        "ISLK_Disc_gst_PV": 0.00,
        "RMK_Disc": 0.00,
        "RMK_Disc_GSt": 0.00,
        "RMK_Disc_PV": 0.00,
        "RMK_Disc_GSt_PV": 0.00,
        "Total_Additional_Disc": 0.00,
        "Total_Additional_Disc_Gst": 0.00,
        "Total_Additional_Disc_PV": 0.00,
        "Total_Additional_Disc_Gst_PV": 0.00,
        "Total_DealerShare": 0.00,
        "Total_DealerShare_noGst": 0.00,
        "Total_DealerShare_Pv": 0.00,
        "Total_DealerShare_Pv_NoGst": 0.00,
        "Total_Dealer_Discount": 0.00,
        "Total_Dealer_Discount_noGst": 0.00,
        "Total_Dealer_Discount_Pv": 0.00,
        "Total_Dealer_Discount_Pv_Nogst": 0.00
    }

    const [org, setOrg] = useState(initialValue)
    const [result, setResult] = useState(initialValue)
    const [detailed, setDetailed] = useState([])

    const [state, setState] = useState([]);
    const [Region, setRegion] = useState([]);
    const [type, settype] = useState([
        { label: "in Thousands", value: 0 },
        { label: "in Hundreds", value: 1 },
        { label: "in Rupees", value: 2 },
    ]);
    const [Branch, setBranch] = useState([]);
    const [City, setCity] = useState([]);
    const [Model_Group, setModel_Group] = useState([]);
    const [Channel, setChannel] = useState([]);
    const data = async () => {
        setIsClicked(true)
        other.Valid_From, other.Valid_Upto
        const Channel = other.Channel.map((item) => item.value)
        const Region = other.Region.map((item) => item.value)
        const State = other.State.map((item) => item.value)
        const City = other.City.map((item) => item.value)
        const Branch = other.Branch.map((item) => item.value)
        const Modl_Grp = other.Modl_Grp.map((item) => item.value)
        const Year = other.Year.map((item) => item.value)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/sales_total_discount`,
                {
                    Channel, Region, State, City, Branch, Modl_Grp, Year,
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            setOrg(result.data.result)
            setResult(convertValuesToThousands(result.data.result, other.type))
            setDetailed(result.data.result1)
            setIsClicked(false)

        } catch (err) {
            console.log(err)
            setIsClicked(false)
            setOrg(initialValue)
            setResult(initialValue)
        }
    };
    const handleExceldetailed = async () => {
        setIsClicked(true)
        other.Valid_From, other.Valid_Upto
        const Channel = other.Channel.map((item) => item.value)
        const Region = other.Region.map((item) => item.value)
        const State = other.State.map((item) => item.value)
        const City = other.City.map((item) => item.value)
        const Branch = other.Branch.map((item) => item.value)
        const Modl_Grp = other.Modl_Grp.map((item) => item.value)
        const Year = other.Year.map((item) => item.value)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/sales_total_discount_detailed`,
                {
                    Channel, Region, State, City, Branch, Modl_Grp, Year,
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            setIsClicked(false)
            handleExceldetailedExport(result.data)

        } catch (err) {
            console.log(err)
            setIsClicked(false)
            setOrg(initialValue)
            setResult(initialValue)
        }
    };

    const handleExceldetailedExport = (detailed) => {
        if (!detailed || detailed.length === 0) {
            console.error("No detailed data available.");
            return;
        }
    
        // Create a new workbook
        const wb = XLSX.utils.book_new();
    
        // Create the first worksheet from the detailed data
        const detailedSheet = XLSX.utils.json_to_sheet(detailed);
    
        // Apply auto-fit columns
        const detailedRange = XLSX.utils.decode_range(detailedSheet['!ref']);
        const detailedWsCols = [];
        for (let col = detailedRange.s.c; col <= detailedRange.e.c; col++) {
            let maxWidth = 0;
            for (let row = detailedRange.s.r; row <= detailedRange.e.r; row++) {
                const cellAddress = { c: col, r: row };
                const cell = detailedSheet[XLSX.utils.encode_cell(cellAddress)];
                if (cell && cell.v) {
                    const cellValue = String(cell.v);
                    maxWidth = Math.max(maxWidth, cellValue.length);
                }
            }
            detailedWsCols.push({ wch: maxWidth + 5 });
        }
        detailedSheet['!cols'] = detailedWsCols;
    
        // Append the detailed data sheet
        XLSX.utils.book_append_sheet(wb, detailedSheet, "Discount Analysis Detailed");
    
        // Trigger the download of the Excel file
        XLSX.writeFile(wb, "Sales_Total_Discount_Analysis.xlsx");
    };
    


    const findMaster = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/findMasters`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            const data = response.data
            setChannel(data.Channel)
            setRegion(data.Region)
            setState(data.State)
            setCity(data.City)
            setBranch(data.Branch)
            setModel_Group(data.Model_Group)
            await data()

            setIsClicked(false)
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };


    const handleInputChange1 = (name, value) => {
        setOther((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function convertValuesToThousands(obj, type) {
        const excludedKeys = ["Retail", "Exchnage_Count", "Zero_MSIL_Disc_Count", "MSIL_Disc_Count", "Consumer_Count", "Scrap_Count", "MSSF_Count", "ISLK_Count", "RMK_Count"];
        const result = {};
        // Function to format number in Indian numbering system (lakh, crore, etc.)
        function formatIndianCurrency(num) {
            let formatted = num.toString();
            const lastThree = formatted.slice(-3);
            const otherNumbers = formatted.slice(0, formatted.length - 3);

            if (otherNumbers !== "") {
                formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
            } else {
                formatted = lastThree;
            }

            return formatted;
        }

        for (const key in obj) {
            if (excludedKeys.includes(key)) {
                result[key] = obj[key]; // Skip conversion for excluded keys
            } else if ((obj[key] !== null && obj[key] !== undefined && typeof obj[key] === "number")) {
                let formattedValue;
                if (type == 0) {
                    formattedValue = (obj[key] / 1000).toFixed(0); // Convert to thousands
                } else if (type == 1) {
                    formattedValue = (obj[key] / 100).toFixed(0);
                } else {
                    formattedValue = (obj[key]).toFixed(0);
                }

                // Format the value using the Indian numbering system
                result[key] = formatIndianCurrency(Number(formattedValue));
            } else {
                result[key] = (0).toFixed(0); // Keep non-numeric values unchanged
            }
        }
        return result;
    }


    // function convertValuesToThousands(obj, type) {
    //     const excludedKeys = ["Retail", "Exchnage_Count", "Zero_MSIL_Disc_Count", "MSIL_Disc_Count"];
    //     const result = {};

    //     for (const key in obj) {
    //         if (excludedKeys.includes(key)) {
    //             result[key] = obj[key]; // Skip conversion for excluded keys
    //         } else if ((obj[key] !== null && obj[key] !== undefined && typeof obj[key] === "number")) {
    //             if (type == 0) {
    //                 result[key] = (obj[key] / 1000).toFixed(0);; // Convert to thousands
    //             } else if (type == 1) {
    //                 result[key] = (obj[key] / 100).toFixed(0);
    //             } else {
    //                 result[key] = (obj[key]).toFixed(0);
    //             }
    //         } else {
    //             result[key] = (0).toFixed(0); // Keep non-numeric values unchanged
    //         }
    //     }
    //     return result;
    // }
    useEffect(() => {
        if (other.type) {
            setResult(convertValuesToThousands(org, other.type))
        }
    }, [other.type])

    useEffect(() => {
        const findMastersOnChange = async () => {
            other.Valid_From, other.Valid_Upto
            const Channel = other.Channel.map((item) => item.value)
            const Region = other.Region.map((item) => item.value)
            const State = other.State.map((item) => item.value)
            const City = other.City.map((item) => item.value)
            const Branch = other.Branch.map((item) => item.value)
            const Modl_Grp = other.Modl_Grp.map((item) => item.value)
            const Year = other.Year.map((item) => item.value)
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/findMastersOnChange`,
                    {
                        Channel, Region, State, City, Branch, Modl_Grp, Year,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                const data = response.data
                setRegion(data.Region)
                setState(data.State)
                setCity(data.City)
                setBranch(data.Branch)
                setModel_Group(data.Model_Group)
            } catch (err) {
                console.log(err);
            }
        }
        if (other.Channel) {
            findMastersOnChange()
        }
    }, [other.Channel, other.Region, other.State, other.City, other.Branch])

    const handleExcel = () => {
        const table = tableRef.current;
    
        if (!table) {
            console.error("Table is not available!");
            return;
        }
    
        // Create the worksheet from the first table's HTML
        const ws = XLSX.utils.table_to_sheet(table);
    
        // Get column widths based on the content length
        const wscols = [];
        const range = XLSX.utils.decode_range(ws['!ref']); // Get the range of the sheet
    
        for (let col = range.s.c; col <= range.e.c; col++) {
            let maxWidth = 0;
            for (let row = range.s.r; row <= range.e.r; row++) {
                const cellAddress = { c: col, r: row };
                const cell = ws[XLSX.utils.encode_cell(cellAddress)];
                if (cell && cell.v) {
                    const cellValue = String(cell.v);
                    maxWidth = Math.max(maxWidth, cellValue.length);
                }
            }
            wscols.push({ wch: maxWidth+5 });
        }
    
        // Apply column widths to the sheet
        ws['!cols'] = wscols;
    
        // Style the headers (make them green)
        const headerRange = range.s.r;
        for (let col = range.s.c; col <= range.e.c; col++) {
            const cellAddress = { c: col, r: headerRange };
            const headerCell = ws[XLSX.utils.encode_cell(cellAddress)];
            if (headerCell) {
                headerCell.s = {
                    fill: {
                        fgColor: { rgb: "00FF00" }  // Green color
                    },
                    font: {
                        bold: true
                    }
                };
            }
        }
    
        // Create a new workbook
        const wb = XLSX.utils.book_new();
    
        // Add the first sheet with table data
        XLSX.utils.book_append_sheet(wb, ws, "Discount Analysis Summary");
    
        // Check if detailed data is available and create the second sheet
        if (detailed && detailed.length > 0) {
            // Directly use the detailed array to create the second sheet
            const detailedSheet = XLSX.utils.json_to_sheet(detailed);
    
            // Apply auto-fit columns to detailed sheet
            const detailedRange = XLSX.utils.decode_range(detailedSheet['!ref']);
            const detailedWsCols = [];
            for (let col = detailedRange.s.c; col <= detailedRange.e.c; col++) {
                let maxWidth = 0;
                for (let row = detailedRange.s.r; row <= detailedRange.e.r; row++) {
                    const cellAddress = { c: col, r: row };
                    const cell = detailedSheet[XLSX.utils.encode_cell(cellAddress)];
                    if (cell && cell.v) {
                        const cellValue = String(cell.v);
                        maxWidth = Math.max(maxWidth, cellValue.length);
                    }
                }
                detailedWsCols.push({ wch: maxWidth+5 });
            }
    
            // Apply column widths to the detailed sheet
            detailedSheet['!cols'] = detailedWsCols;
    
            // Style the headers of the detailed sheet (make them green)
            const detailedHeaderRange = detailedRange.s.r;
            for (let col = detailedRange.s.c; col <= detailedRange.e.c; col++) {
                const cellAddress = { c: col, r: detailedHeaderRange };
                const headerCell = detailedSheet[XLSX.utils.encode_cell(cellAddress)];
                if (headerCell) {
                    headerCell.s = {
                        fill: {
                            fgColor: { rgb: "00FF00" }  // Green color
                        },
                        font: {
                            bold: true
                        }
                    };
                }
            }
    
            // Append the detailed data sheet
            XLSX.utils.book_append_sheet(wb, detailedSheet, "Sheet2");
        } else {
            console.error("No detailed data available.");
        }
        // Trigger the download of the Excel file
        XLSX.writeFile(wb, "Sales_Total_Discount_Analysis.xlsx");
    };
    
    
    return (
        <div className="p-1">
            <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col shadow  break-words w-full  bg-blueGray-100 p-2">
                <div className="rounded-t bg-white dark:bg-dark  px-6 rounded-lg shadow">
                    <div className="flex items-center justify-between py-1">
                        <MediumTitle text={"Sales Total Discount Analysis"} />
                        <div className="flex gap-x-2">
                            <Button variant={"print"} onClick={handleExcel}>Excel Export Summary</Button>
                            <Button variant={"print"} onClick={handleExceldetailed}>Excel Export Detailed</Button>
                        </div>

                    </div>
                </div>
                <div className="mb-2 grid grid-cols-12 gap-2 w-full  ">
                    <div className="col-span-12   md:gap-2 flex">
                        <FselectMulti
                            initialValue={other.Channel}
                            name={"Channel"}
                            option={Channel}
                            handleInputChange={handleInputChange1}
                            title="Channel"
                            errorMsg={!Channel.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                        <FselectMulti
                            initialValue={other.Region}
                            name={"Region"}
                            option={Region}
                            handleInputChange={handleInputChange1}
                            title="Region"
                            errorMsg={!Region.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                        <FselectMulti
                            initialValue={other.State}
                            name={"State"}
                            option={state}
                            handleInputChange={handleInputChange1}
                            title="State"
                            errorMsg={!state.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                        <FselectMulti
                            initialValue={other.City}
                            name={"City"}
                            option={City}
                            handleInputChange={handleInputChange1}
                            title="City"
                            errorMsg={!City.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div>

                    <div className="col-span-12  md:gap-2 flex">
                        <div className="grid grid-cols-12 md:gap-2">
                            <div className="col-span-3 flex ">
                                <FselectMulti
                                    initialValue={other.Branch}
                                    name={"Branch"}
                                    option={Branch}
                                    handleInputChange={handleInputChange1}
                                    title="Outlet"
                                    errorMsg={!Branch.length ? "No options Found" : ""}
                                    isMulti={true}
                                    setFirst={true}
                                />
                            </div>

                            <div className="col-span-3 flex ">

                                <FselectMulti
                                    initialValue={other.Modl_Grp}
                                    name={"Modl_Grp"}
                                    option={Model_Group}
                                    handleInputChange={handleInputChange1}
                                    title="Model Group"
                                    errorMsg={!Model_Group.length ? "No options Found" : ""}
                                    isMulti={true}
                                    setFirst={true}
                                />
                            </div>

                            <div className="col-span-3 flex ">
                                <FselectMulti
                                    initialValue={other.Year}
                                    name={"Year"}
                                    option={Year}
                                    handleInputChange={handleInputChange1}
                                    title="Manufacturing Year"
                                    errorMsg={!Year.length ? "No options Found" : ""}
                                    isMulti={true}
                                    setFirst={true}
                                />
                            </div>
                            <div className="col-span-3 flex gap-x-2">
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
                                <Button variant={"outline"} className='mt-6' onClick={data} >
                                    Show
                                </Button>
                            </div>
                        </div>


                    </div>

                    <div className="col-span-12  rounded dark:bg-primary dark:bg-opacity-10" >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-2">
                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 flex gap-x-4  text-ellipsis whitespace-nowrap  justify-between">
                                <h2 className=" font-medium text-lg text-gray-700">Retail</h2>
                                <div className="font-semibold text-blue-600 text-2xl">{result.Retail}</div>
                            </div>
                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 flex gap-x-4  text-ellipsis whitespace-nowrap  justify-between">
                                <h2 className="text-lg font-medium text-gray-700">Consumer Discount </h2>
                                <div className="text-2xl font-semibold text-yellow-600">{result.Consumer_Count}</div>
                            </div>
                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 flex gap-x-4  text-ellipsis whitespace-nowrap  justify-between">
                                <h2 className=" font-medium text-lg text-gray-700">Exchange Discount</h2>
                                <div className="text-2xl font-semibold text-green-600">{result.Exchnage_Count}</div>
                            </div>
                            <div className="flex gap-x-1  text-ellipsis whitespace-nowrap">
                                <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 w-full whitespace-nowrap text-ellipsis flex justify-between">
                                    <h2 className="text-lg font-medium text-gray-700">ISL Discount </h2>
                                    <div className="text-2xl font-semibold text-yellow-600">{result.ISLK_Count}</div>
                                </div>
                                <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 w-full whitespace-nowrap text-ellipsis flex justify-between">
                                    <h2 className="text-lg font-medium text-gray-700">RMK Discount </h2>
                                    <div className="text-2xl font-semibold text-yellow-600">{result.RMK_Count}</div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 flex gap-x-4  text-ellipsis whitespace-nowrap  justify-between">
                                <h2 className="text-lg font-medium text-gray-700">Zero Additional Discount Cars</h2>
                                <div className="text-2xl font-semibold text-red-600">{result.Zero_MSIL_Disc_Count}</div>
                            </div>
                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 flex gap-x-4  text-ellipsis whitespace-nowrap  justify-between">
                                <h2 className="text-lg font-medium text-gray-700">Additional Discount Cars</h2>
                                <div className="text-2xl font-semibold text-yellow-600">{result.MSIL_Disc_Count}</div>
                            </div>

                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 flex gap-x-4  text-ellipsis whitespace-nowrap  justify-between">
                                <h2 className="text-lg font-medium text-gray-700">Scrap Discount </h2>
                                <div className="text-2xl font-semibold text-yellow-600">{result.Scrap_Count}</div>
                            </div>
                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3 flex gap-x-4  text-ellipsis whitespace-nowrap  justify-between">
                                <h2 className="text-lg font-medium text-gray-700">MSSF Discount </h2>
                                <div className="text-2xl font-semibold text-yellow-600">{result.MSSF_Count}</div>
                            </div>
                        </div>
                        {/* Report Table */}
                        <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg  p-2 ">
                            <div className="justify-between flex">
                                <h2 className="text-lg font-semibold text-gray-700 mb-6 uppercase mt-6 px-4">Detailed Report</h2>
                                <h2 className="text-lg font-semibold text-gray-700 mb-6 w-60 flex gap-x-2">
                                    <SelectSearch
                                        selectedValue={other.type?.toString()}
                                        name={"type"}
                                        options={type}
                                        handleInputChange={handleInputChange1}
                                        title="Figures"
                                        errorMsg={!type.length ? "No options Found" : ""}
                                        className={"bg-off text-lg"}
                                    /></h2>
                            </div>

                            <table className="min-w-full table-auto text-sm text-gray-700" ref={tableRef}>
                                <thead
                                    className="sticky top-0 z-1 border-b border-body-color h-6 bg-[#D1D5DB] dark:bg-input text-black dark:text-white"
                                >
                                    <tr className="bg-gray-100  border-b-2">
                                        <th className="px-6 py-3 font-medium text-lg text-start">PARTICULAR</th>
                                        <th className="px-6 py-3 font-medium text-lg text-end hidden">No Of Cases</th>
                                        <th className="px-6 py-3 font-medium text-lg text-end">With GST ({type.filter((item) => item.value == other.type) // Find matching items
                                            .map((item) => item.label)})</th>
                                        <th className="px-6 py-3 font-medium text-lg text-end">Without GST ({type.filter((item) => item.value == other.type) // Find matching items
                                            .map((item) => item.label)})</th>
                                        <th className="px-6 py-3 font-medium text-lg text-end">With GST (Per Car)</th>
                                        <th className="px-6 py-3 font-medium text-lg text-end">Without GST (Per Car)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {/* Total Discount Row */}
                                    <tr className="border-b-2 bg-[#EEF2FF]">
                                        <td className="px-6 py-2 font-medium text-lg text-gray-600 ">Total Discount on invoice</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Retail}</span>
                                        </td>
                                        <td className="px-6 py-2 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Discount}</span>
                                        </td>
                                        <td className="px-6 py-2 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Discount_NOGst}</span>
                                        </td>
                                        <td className="px-6 py-2 text-end justify-end" >
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Discount_PV}</span>
                                        </td>
                                        <td className="px-6 py-2 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Discount_NOGst_PV}</span>
                                        </td>
                                    </tr>

                                    {/* Total Consumer Offer Discount Row */}
                                    <tr className="border-b border-dotted bg-gray-50">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600 ">Total Consumer Offer Discount</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Consumer_Count}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Consumer}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Consumer_NOGST}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Consumer_PV}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Consumer_NOGST_PV}</span>
                                        </td>
                                    </tr>

                                    {/* Total MSSF Discount Row */}
                                    <tr className="border-b border-dotted">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Total MSSF Discount</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.MSSF_Count}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.MSSF_Disc}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.MSSF_Disc_NOgst}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.MSSF_Disc_PV}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.MSSF_Disc_NOgst_PV}</span>
                                        </td>
                                    </tr>

                                    {/* Total Exchange Discount Row */}
                                    <tr className="border-b border-dotted bg-gray-50">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Total Exchange Discount</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Exchnage_Count}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Exchange_Disc}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Exchange_Disc_NOgst}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Exchange_Disc_PV}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Exchange_Disc_NOgst_PV}</span>
                                        </td>
                                    </tr>
                                    {/* Total Exchange Discount Row */}
                                    <tr className="border-b border-dotted bg-gray-50">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Total Scrappage Discount</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Scrap_Count}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Scrap_Disc}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Scrap_Disc_NOgst}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Scrap_Disc_PV}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Scrap_Disc_NOgst_PV}</span>
                                        </td>
                                    </tr>
                                    <tr className="border-b border-dotted bg-gray-50">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Total ISL Discount</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.ISLK_Count}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.ISLK_Disc}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.ISLK_Disc_gst}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.ISLK_Disc_PV}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.ISLK_Disc_gst_PV}</span>
                                        </td>
                                    </tr>
                                    <tr className="border-b-2 bg-gray-50">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Total RMK Discount</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.RMK_Count}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.RMK_Disc}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.RMK_Disc_GSt}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.RMK_Disc_PV}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.RMK_Disc_GSt_PV}</span>
                                        </td>
                                    </tr>
                                    <tr className="border-b border-dotted bg-gray-50">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Total Additional Discount</td>

                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg">{result.MSIL_Disc_Count}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Additional_Disc}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Additional_Disc_Gst}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Additional_Disc_PV}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Additional_Disc_Gst_PV}</span>
                                        </td>
                                    </tr>
                                    <tr className="border-b border-dotted bg-gray-50">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Dealer Share in MSIL offer</td>

                                        <span className="font-semibold text-blue-600 text-lg hidden"></span>

                                        <td className="px-6 py-1 text-end justify-end ">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_DealerShare}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_DealerShare_noGst}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_DealerShare_Pv}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_DealerShare_Pv_NoGst}</span>
                                        </td>
                                    </tr>
                                    <tr className="border-b-2 bg-[#EEF2FF]">
                                        <td className="px-6 py-1 font-medium text-lg text-gray-600">Total Dealer Discount</td>
                                        <td className="px-6 py-2 text-end justify-end hidden">
                                            <span className="font-semibold text-blue-600 text-lg"></span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Dealer_Discount}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Dealer_Discount_noGst}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Dealer_Discount_Pv}</span>
                                        </td>
                                        <td className="px-6 py-1 text-end justify-end">
                                            <span className="font-semibold text-blue-600 text-lg">{result.Total_Dealer_Discount_Pv_Nogst}</span>
                                        </td>
                                    </tr>

                                    {/* Add more rows as required */}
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
