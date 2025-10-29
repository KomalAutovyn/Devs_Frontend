"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { MdAdd, MdRemove } from 'react-icons/md';
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import HashloaderComponent from '@/components/Templates/hashloader';
import useExcelDownload from "@/app/hooks/excel-download";
import { CgSpinner } from 'react-icons/cg';
import DatePicker from "react-datepicker";
import { useRouter } from 'next/navigation';

function ModelForm() {
    const user = useCurrentUser();
    const [state, setState] = useState([]);
    const [isClicked, setIsClicked] = useState(false)
    const [formData, setFormData] = useState([]);
    const [result, setresult] = useState([]);
    const router = useRouter()
    const columns = [
        { Header: "Outlet", accessor: "Outlet" },
        { Header: "Model_Variant", accessor: "Model_Variant" },
        { Header: "Basic_Model", accessor: "Basic_Model" },
        { Header: "Model_Code", accessor: "Model_Code" },
        { Header: "Chassis", accessor: "Chassis" },
        { Header: "Engine", accessor: "Engine" },
        { Header: "Invoice Amount", accessor: "Purc_Amt", Cell: ({ value }) => value || "" },
        { Header: "MGA", accessor: "MGA", Cell: ({ value }) => value || "" },
        { Header: "Qty hold", accessor: "Qty", Cell: ({ value }) => value || "" },
        { Header: "Color", accessor: "Color", Cell: ({ value }) => value || "" },
        { Header: "Color_Code", accessor: "Color_Code", Cell: ({ value }) => value || "" },
        { Header: "Current Location", accessor: "St", Cell: ({ value }) => value || "" },
        { Header: "Desp. Date", accessor: "Desp_Date", Cell: ({ value }) => formatDate(value) || "" },
        { Header: "Vintage Days", accessor: "Vintage_Days", Cell: ({ value }) => value || "" },
        { Header: "Type", accessor: "type", Cell: ({ value }) => value || "" },
        { Header: "Status", accessor: "Status", Cell: ({ value }) => value || "" },
        { Header: "Customer Name", accessor: "Customer_Name", Cell: ({ value }) => value || "" },
        { Header: "RM", accessor: "RM", Cell: ({ value }) => value || "" },
        { Header: "SRM", accessor: "SRM", Cell: ({ value }) => value || "" },
        { Header: "Allotment Date", accessor: "Allotment_Date", Cell: ({ value }) => formatDate(value) || "" },
        { Header: "Allotment Vintage", accessor: "Allotment_Vintage", Cell: ({ value }) => value || "" },
        { Header: "SMS Inv No.", accessor: "SMS_Inv_No", Cell: ({ value }) => value || "" },
        { Header: "SMS Inv Date", accessor: "SMS_Inv_Date", Cell: ({ value }) => formatDate(value) || "" },
        { Header: "DMS Inv No.", accessor: "DMS_Inv_No", Cell: ({ value }) => value || "" },
        { Header: "DMS Inv Date", accessor: "DMS_Inv_Date", Cell: ({ value }) => formatDate(value) || "" },
        { Header: "FINANCIER", accessor: "Financier", Cell: ({ value }) => value || "" }
    ];

    const { handleExcelDownload, isLoading } = useExcelDownload();

    const onclickExceldownload = () => {
        handleExcelDownload(columns, result);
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
        Model_Group: null,
        Valid_From: null,
        Valid_Upto: null,
        Created_by: user?.name,
        firstDayOfCurrentMonth: firstDayOfCurrentMonth,
        LastDayOfCurrentMonth: LastDayOfCurrentMonth
    })

    useEffect(() => {
        findMaster();
    }, []);

    const findMaster = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/modelGroups`,
                {
                    branch: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setState(response.data);
            setIsClicked(false)
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };
    const data = async () => {
        setIsClicked(true)
        setFormData([])
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/MIS_Dashboards/liveStock`,
                {
                    State: other.State,
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    username: user?.name,
                    branch: user?.branch,
                    model_group: other.State,
                    firstDayOfCurrentMonth: other.firstDayOfCurrentMonth,
                    LastDayOfCurrentMonth: other.LastDayOfCurrentMonth
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            setFormData(result.data.transformedData)
            setresult(result.data.result)
            setOther((prevState) => ({
                ...prevState, // Keep the previous data
                total: result.data.total,
                transit: result.data.transit
            }));
            setIsClicked(false)
        } catch (err) {
            console.log(err)
            setIsClicked(false)
        }
    };

    useEffect(() => {
        data()
    }, [other.State])

    const [expandedGroups, setExpandedGroups] = useState([]);
    const toggleExpand = (group) => {
        if (expandedGroups.includes(group)) {
            setExpandedGroups(expandedGroups.filter(item => item !== group));
        } else {
            setExpandedGroups([...expandedGroups, group]);
        }
    };
    const expandAll = () => {
        const allGroups = formData.map(group => group.Model_Group);
        setExpandedGroups(allGroups);
    };

    const collapseAll = () => {
        setExpandedGroups([]);
    };
    const handleInputChange1 = (name, value) => {
        setOther((prev) => ({
            ...prev,
            [name]: value,
        }));
    }
    const RemoveFilter = () => {
        setOther((prevState) => ({
            ...prevState, // Keep the previous data
            State: null,
            Valid_From: "",
            Valid_Upto: null,
            Created_by: user?.name // Update specific fields
        }));
    };
    function formatDate(dateString) {
        if (!dateString) {
            return ''; // or return 'Invalid date' if you prefer a message
        }
        const date = new Date(dateString); // Convert string to Date object
        const day = String(date.getDate()).padStart(2, '0'); // Day with leading zero
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Month with leading zero
        const year = date.getFullYear(); // Year in 4 digits
        return `${day}/${month}/${year}`; // Format as dd/mm/yyyy
    }

    function printRowData(rowData) {
        router.push(`/autovyn/preSales/bookingAllotment/StockAllotment?Chas='${rowData.Chassis}'`)
    }

    return (
        <div className="grid grid-cols-12 gap-4 w-full">
            <div className="col-span-12 w-full">
                <div className="mb-4 grid grid-cols-12 gap-4 w-full  ">
                    <div className="col-span-12 lg:col-span-3 flex gap-x-4">
                        <div className="">
                            <label className="flex  text-xs font-bold mt-1 mb-1" >
                                DATE FROM
                            </label>
                            <DatePicker
                                selected={other.firstDayOfCurrentMonth}
                                onChange={(date) => handleInputChange1('firstDayOfCurrentMonth', date)}
                                dateFormat="dd/MM/yyyy"
                                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            />
                        </div>
                        <div className="">
                            <label className="flex  text-xs font-bold mt-1 mb-1" >
                                DATE TO
                            </label>
                            <DatePicker
                                selected={other.LastDayOfCurrentMonth}
                                onChange={(date) => handleInputChange1('LastDayOfCurrentMonth', date)}
                                dateFormat="dd/MM/yyyy"
                                className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            />
                        </div>
                    </div>
                    <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 flex">
                        <SelectSearch
                            title={"Model Group"}
                            name={"State"}
                            selectedValue={other.State}
                            options={state}
                            handleInputChange={handleInputChange1}
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 ">
                        <label className='flex capitalize font-bold text-xs mt-1 mb-1'>Vin</label>
                        <input type="text"
                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            placeholder="Search By Vin"
                            name='Valid_From'
                            value={other.Valid_From}
                            onChange={(e) =>
                                handleInputChange1('Valid_From', e.target.value)
                            }
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-1 md:col-span-6 md:gap-2 ">
                        <Button variant={"outline"} className='mt-6' onClick={data} >
                            Show
                        </Button>
                    </div>
                </div>
                <div className="mb-4 grid grid-cols-12 gap-4 w-full  ">
                    <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-4  flex">
                        <div className=" flex items-center justify-center gap-x-2 font-semibold">
                            Total Stock : <span className='font-bold'>
                                {other.total}
                            </span>
                        </div>
                        <div className=" flex items-center justify-center gap-x-2 font-semibold">
                            <span className="bg-primary bg-opacity-20  w-5 h-5 rounded-md"></span>
                            Transit Stock : <span className='font-bold'>
                                {other.transit}
                            </span>
                        </div>

                    </div>
                    <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-4 ">
                        <Button variant={"save"} className='mt-6 mx-4' onClick={expandAll} >
                            Expand All
                        </Button>
                        <Button variant={"update"} className='mt-6 mx-4' onClick={collapseAll} >
                            Collapse All
                        </Button>
                        <Button variant={"print"} className='mt-6 mx-4' onClick={RemoveFilter} >
                            Remove Filter
                        </Button>
                        <Button className=" " onClick={onclickExceldownload} variant={"print"}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
                            ) : (
                                'Export to Excel'
                            )}
                        </Button>
                    </div>
                </div>
                {/* Model Groups */}
                {formData.map((group, index) => (
                    <div key={index} className="mb-4">
                        {/* Collapsible Header */}
                        <div
                            onClick={() => toggleExpand(group.Model_Group)}
                            className={`cursor-pointer bg-white dark:bg-input p-2 flex justify-between items-center ${expandedGroups.includes(group.Model_Group) ? 'rounded-t border-t border-l border-r' : 'rounded border'}`}
                        >
                            <h2 className="font-semibold flex">
                                <span>{group.Model_Group_Name} - ({group.models.length})</span>
                            </h2>
                            {expandedGroups.includes(group.Model_Group) ? (
                                <MdRemove className="w-5 h-5 text-gray-600 mt-0.5" />
                            ) : (
                                <MdAdd className="w-5 h-5 text-gray-600 mt-0.5" />
                            )}
                        </div>
                        {expandedGroups.includes(group.Model_Group) && (
                            <div className="p-2 bg-gray-100 border border-gray-300 rounded-b overflow-scroll">
                                <table className="w-full text-sm border-collapse">
                                    <thead>
                                        <tr className="bg-white dark:bg-input text-ellipsis whitespace-nowrap">
                                            <th className="border px-2 py-1 text-left font-semibold">Outlet</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Sr No</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Model_Variant</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Basic_Model</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Model_Code</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Chassis</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Engine</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Invoice Amount</th>
                                            <th className="border px-2 py-1 text-left font-semibold">MGA</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Qty hold</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Color</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Color_Code</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Current Location</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Desp. Date</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Vintage Days</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Type</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Status</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Customer Name</th>
                                            <th className="border px-2 py-1 text-left font-semibold">RM</th>
                                            <th className="border px-2 py-1 text-left font-semibold">SRM</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Booking ID</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Allotment Date</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Allotment Vintage</th>
                                            <th className="border px-2 py-1 text-left font-semibold">SMS Inv No.</th>
                                            <th className="border px-2 py-1 text-left font-semibold">SMS Inv Date</th>
                                            <th className="border px-2 py-1 text-left font-semibold">DMS Inv No.</th>
                                            <th className="border px-2 py-1 text-left font-semibold">DMS Inv Date</th>
                                            <th className="border px-2 py-1 text-left font-semibold">FINANCIER</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {group.models.map((model, idx) => (
                                            <tr
                                                key={idx}
                                                className={`border-b text-ellipsis whitespace-nowrap hover:bg-body-color cursor-pointer ${model.entrystatus ? 'bg-primary bg-opacity-20' : ''}`}
                                                onDoubleClick={() => printRowData(model)}
                                            >
                                                <td className="border px-2 py-1">{model.Outlet}</td>
                                                <td className="border px-2 py-1">{idx + 1}</td>
                                                <td className="border px-2 py-1">{model.Model_Variant}</td>
                                                <td className="border px-2 py-1">{model.Basic_Model}</td>
                                                <td className="border px-2 py-1">{model.Model_Code}</td>
                                                <td className="border px-2 py-1">{model.Chassis}</td>
                                                <td className="border px-2 py-1">{model.Engine}</td>
                                                <td className="border px-2 py-1 text-right">{model.Purc_Amt}</td>
                                                <td className="border px-2 py-1 text-right">{model.MGA || ''}</td>
                                                <td className="border px-2 py-1 text-right">{model.Qty || ''}</td>
                                                <td className="border px-2 py-1">{model.Color || ''}</td>
                                                <td className="border px-2 py-1">{model.Color_Code || ''}</td>
                                                <td className="border px-2 py-1">{model.St || ''}</td>
                                                <td className="border px-2 py-1">{formatDate(model.Desp_Date) || ''}</td>
                                                <td className="border px-2 py-1 text-right">{model.Vintage_Days || ''}</td>
                                                <td className="border px-2 py-1">{model.type || ''}</td>
                                                <td className="border px-2 py-1">{model.Status || ''}</td>
                                                <td className="border px-2 py-1">{model.Customer_Name || ''}</td>
                                                <td className="border px-2 py-1">{model.RM || ''}</td>
                                                <td className="border px-2 py-1">{model.SRM || ''}</td>
                                                <td className="border px-2 py-1">{model.Booking_ID || ''}</td>
                                                <td className="border px-2 py-1">{formatDate(model.Allotment_Date) || ''}</td>
                                                <td className="border px-2 py-1">{model.Allotment_Vintage || ''}</td>
                                                <td className="border px-2 py-1">{model.SMS_Inv_No || ''}</td>
                                                <td className="border px-2 py-1">{formatDate(model.SMS_Inv_Date) || ''}</td>
                                                <td className="border px-2 py-1">{model.DMS_Inv_No || ''}</td>
                                                <td className="border px-2 py-1">{formatDate(model.DMS_Inv_Date) || ''}</td>
                                                <td className="border px-2 py-1">{model.Financier || ''}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                    </div>
                ))}
            </div>

            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
}

export default ModelForm;
