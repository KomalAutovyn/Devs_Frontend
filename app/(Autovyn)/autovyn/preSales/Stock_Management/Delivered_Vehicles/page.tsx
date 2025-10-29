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
import MediumTitle from '@/components/atoms/MediumTitle';
import FselectMulti from "@/components/atoms/Fselectmulti";
import AinputDate from '@/components/atoms/dateInput';
import { useQRCode } from 'next-qrcode';
import { useToast } from "@/components/ui/use-toast";
import Swal from 'sweetalert2';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog2";
import Ainput from '@/components/atoms/Input';
import { FaClipboardCheck } from 'react-icons/fa';

const PrintQrPage = ({ qrCodeData }) => {
    const { Image } = useQRCode();

    return (
        <div id="print-section" className="hidden">
            <div className="grid grid-cols-12 gap-2 max-w-[794px]  text-xs">
                {qrCodeData?.map((item, index) => (
                    <div
                        key={index}
                        className="col-span-6 flex flex-col items-center justify-between border border-separate p-2"
                    >
                        <div className="text-center">
                            <h3 className="font-semibold mb-2 text-xs whitespace-nowrap text-ellipsis text-start broder border-b">Car Details</h3>
                            {[
                                { label: "VIN", value: item.All.VIN },
                                { label: "Model Name", value: item.All.Modl_Name },
                                { label: "Model Code", value: item.All.Modl_Code },
                                { label: "Model Color", value: item.All.Modl_Clr },
                            ].map((detail, idx) => (
                                <div key={idx} className="flex justify-start mb-1 text-xs text-start">
                                    <span className="font-semibold w-1/4 whitespace-nowrap text-ellipsis">{detail.label}</span>
                                    <span className="w-3/4 whitespace-nowrap text-ellipsis">: {detail.value}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-2">
                            {item.All.qrCodeLink && (
                                <Image
                                    text={item.All.qrCodeLink}
                                    options={{
                                        type: 'image/jpeg',
                                        quality: 1,
                                        errorCorrectionLevel: 'M',
                                        margin: 1,
                                        scale: 3, // Reduce scale for a smaller QR code
                                        width: 300, // Adjust width
                                        color: {
                                            dark: '#000',
                                            light: '#FFFFFF',
                                        },
                                    }}
                                />
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
function ModelForm() {
    const user = useCurrentUser();
    const { toast } = useToast();
    const [state, setState] = useState([]);
    const [isClicked, setIsClicked] = useState(false)
    const [formData, setFormData] = useState([]);
    const [result, setresult] = useState([]);
    const [selectedRows, setSelectedRows] = useState([]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [Br_Segment, setBr_Segment] = useState([]);
    const intialpopup = {
        Id: user?.id,
        LOC_CODE: user?.branch,
        DMS_CODE: user?.emp_dms_code,
        EMP_CODE: user?.EMPCODE,
    }
    const [popupdata, setPopupdata] = useState(intialpopup);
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
    const [other, setOther] = useState({
        Model_Group: null,
        Valid_From: null,
        Valid_Upto: null,
        Created_by: user?.name,
        firstDayOfCurrentMonth: firstDayOfCurrentMonth,
        LastDayOfCurrentMonth: getCurrentDate(),
        DRIVE: 'ALL'
    })

    useEffect(() => {
        findMaster();
    }, []);

    const findMaster = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/dashboards/modelGroups`,
                {
                    branch: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setState(response.data.Model);
            setBr_Segment(response.data.Br_Segment)

            setIsClicked(false)
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };
    const data = async () => {
        setIsClicked(true)
        setFormData([])
        const Br_Segment = other?.Br_Segment.map((item) => item.value)

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/dashboards/DeliveredStock`,
                {
                    State: other.State,
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    username: user?.name,
                    branch: user?.branch,
                    model_group: other.State,
                    firstDayOfCurrentMonth: other.firstDayOfCurrentMonth,
                    LastDayOfCurrentMonth: other.LastDayOfCurrentMonth,
                    Status: other.DRIVE,
                    Br_Segment: Br_Segment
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

    // useEffect(() => {
    //     if (other.DRIVE && other.DRIVE != '') {
    //         data()
    //     }
    // }, [other.DRIVE])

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
    const toggleRowSelection = (rowId, rowData) => {
        if (selectedRows.some((row) => row.id === rowId)) {
            setSelectedRows(selectedRows.filter((row) => row.id !== rowId));
        } else {
            const data = {
                VIN: rowData.Chasmstvin, // Accessing Qr from rowData
                Chassis: rowData.Chassis, // Accessing Chassis from rowData
                Engine: rowData.Engine, // Accessing Engine from rowData
                Modl_Clr: rowData.Color, // Accessing Color from rowData
                Modl_Name: rowData.Model_Variant, // Accessing Model_Variant from rowData
                Modl_Code: rowData.Model_Code, // Accessing Model_Code from rowData
                Location: rowData.St, // Accessing St from rowData,
                qr_id: rowData.UTDAudit
            };
            const encrypteddata = btoa(JSON.stringify(data));
            const dynamicLink = `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/GetVechileData/${encrypteddata}?compcode=${user?.Comp_Code}`;
            const All = {
                qrCodeLink: dynamicLink,
                VIN: rowData.Chasmstvin, // Accessing Qr from rowData
                Chassis: rowData.Chassis, // Accessing Chassis from rowData
                Engine: rowData.Engine, // Accessing Engine from rowData
                Modl_Clr: rowData.Color, // Accessing Color from rowData
                Modl_Name: rowData.Model_Variant, // Accessing Model_Variant from rowData
                Modl_Code: rowData.Model_Code,
            }
            setSelectedRows([...selectedRows, { id: rowId, All }]);
        }
    };
    const printqr = () => {
        if (selectedRows.length > 4) {
            Swal.fire({
                icon: "warning",
                title: `4 Qr`,
                text: "Cannot Generate More then 4 Qr ",
            });
            return
        }
        const printSection = document.getElementById("print-section");
        // Save the current body content
        const originalContent = document.body.innerHTML;
        // Replace the body content with the print section
        document.body.innerHTML = printSection.innerHTML;
        // Trigger print
        window.print();
        // Restore the original content
        document.body.innerHTML = originalContent;
        // Reapply scripts or event listeners if needed
        window.location.reload(); // Optional: Reload the page to restore interactivity
    };
    const generateCode = async (rowData, index, idx) => {
        const data = {
            VIN: rowData.Chasmstvin, // Accessing Qr from rowData
            Chassis: rowData.Chassis, // Accessing Chassis from rowData
            Engine: rowData.Engine, // Accessing Engine from rowData
            Modl_Clr: rowData.Color, // Accessing Color from rowData
            Modl_Name: rowData.Model_Variant, // Accessing Model_Variant from rowData
            Modl_Code: rowData.Model_Code, // Accessing Model_Code from rowData
            Loc_Code: rowData.Loc_Code, // Accessing St from rowData,
            qr_id: rowData.UTDAudit
        };
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/GenerateQr`,
                data,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setFormData((prevFormData) => {
                const updatedFormData = [...prevFormData];
                updatedFormData[index].models[idx] = {
                    ...updatedFormData[index].models[idx],
                    Qr: 1, // Update Qr value
                };
                return updatedFormData;
            });
        } catch (error) {
            // showSideAlert(
            //     error?.response?.data?.Message || "Error! Invalid Format",
            //     "error"
            // );
            // setIsLoading((prev) => ({
            //     ...prev,
            //     ShowQr: false
            // }));
        }


    };
    const printRowData = async (rowData) => {
        setPopupdata(intialpopup)
        setPopupdata((prev) => ({
            ...prev,
            CHAS_ID: rowData.Chas_Id,
        }));
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/BookAlot/ChasisViewStock`,
                {
                    Chas_Id: rowData.Chas_Id,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response.data)
            if (response.data) {
                setPopupdata((prev) => ({
                    ...prev,
                    ...response.data
                }));
            }
            setIsClicked(false)

        } catch (err) {
            setIsClicked(false)
            console.log(err);
        }
        // setPopupdata(rowData)
        setIsDialogOpen(true)
    }
    const handleupdateChange = (name: any, value: any) => {
        setPopupdata((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async () => {
        setIsClicked(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/BookAlot/AllotChassis`,
                {
                    formData: popupdata,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false);
            toast({
                title: `${result.data.Message}`,
                variant: "default",
            });

            setIsDialogOpen(false)

        } catch (err) {
            toast({
                title: err.response.data.message,
                variant: "destructive",
            });
            setIsClicked(false);
        }
    };
    const handleDeAllocation = async () => {
        setIsClicked(true);
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/BookAlot/DeAllotChassis`,
                {
                    DeAlot_Res: popupdata.DeAlot_Res,
                    UTD: popupdata.UTD,
                    DMS_CODE: user?.emp_dms_code,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false);
            toast({
                title: "De-Alloted Successfully",
                variant: "default",
            });

            setIsDialogOpen(false)

        } catch (err) {

            setIsClicked(false);
            toast({
                title: err.response.data.message,
                variant: "destructive",
            });
        }
    };
    return (
        <div className="grid grid-cols-12 gap-4 w-full">
            <div className="col-span-12 w-full bg-off dark:bg-primary dark:bg-opacity-10 shadow-lg">
                <div className="rounded-t bg-white dark:bg-dark px-2 py-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex">
                            <FaClipboardCheck size={30} className="mt-2" title="Presale" />
                            <MediumTitle text="Delivered Vehicles" />
                        </div>

                        <Button
                            className="mr-1 "
                            variant={"print"}
                            onClick={() => {
                                history.back();
                            }}
                        >
                            Back
                        </Button>
                    </div>
                </div>
                <div className="mb-4 grid grid-cols-12 gap-2 w-full px-4 ">
                    <div className="col-span-12 lg:col-span-3 flex gap-x-2 ">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name='firstDayOfCurrentMonth'
                            value={other.firstDayOfCurrentMonth}
                            handleInputChange={handleInputChange1}
                        />
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name='LastDayOfCurrentMonth'
                            value={other.LastDayOfCurrentMonth}
                            handleInputChange={handleInputChange1}
                        />

                    </div>
                    <div className="col-span-12 lg:col-span-3 flex gap-x-4 mt-1">
                        <FselectMulti
                            initialValue={other.Br_Segment?.toString()}
                            name={"Br_Segment"}
                            option={Br_Segment}
                            handleInputChange={handleInputChange1}
                            title="Channel"
                            errorMsg={!Br_Segment.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div>
                    <div className="col-span-12 lg:col-span-2 flex gap-x-4">

                        <SelectSearch
                            title={"Model Group"}
                            name={"State"}
                            selectedValue={other.State}
                            options={state}
                            handleInputChange={handleInputChange1}
                        />
                    </div>
                    {/* <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 flex">

                    </div> */}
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
                <div className="col-span-12  sm:col-span-12 flex justify-start items-center">
                    <div className="w-full flex flex-wrap justify-start items-start  gap-2 dark:bg-dark  rounded px-4 uppercase">
                        <h1 className='font-semibold text-lg'>
                            Total Delivered - {other.total}
                        </h1>
                    </div>
                    <div className="col-span-12  xl:col-span-6 md:col-span-6 gap-2 flex py-2">


                        <Button variant={"save"} className='mt-2 ' onClick={expandAll} size={"sm"}>
                            Expand All
                        </Button>
                        <Button variant={"update"} className='mt-2' onClick={collapseAll} size={"sm"}>
                            Collapse All
                        </Button>
                        <Button variant={"print"} className='mt-2' onClick={RemoveFilter} size={"sm"}>
                            Remove Filter
                        </Button>
                        <Button className=" " onClick={onclickExceldownload} variant={"print"}
                            size={"sm"}
                            disabled={isLoading}
                            className='mt-2 '
                        >
                            {isLoading ? (
                                <CgSpinner className="animate-spin text-xl mx-auto text-white" /> // Spinner icon
                            ) : (
                                'Export to Excel'
                            )}
                        </Button>
                    </div>
                </div>
                <div className='h-[550px] overflow-y-scroll'>
                {formData.map((group, index) => (
                    <div key={index} className="mb-4 mt-2 px-4">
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
                            <div className="p-0.5 bg-white dark:bg-primary dark:bg-opacity-10 border border-gray-300 rounded-b overflow-scroll">
                                <table className="w-full text-sm border-collapse rounded">
                                    <thead>
                                        <tr className="bg-white dark:bg-input text-ellipsis whitespace-nowrap">
                                            {/* <th className="border px-2 py-1 text-left font-semibold">Check</th> */}
                                            <th className="border px-2 py-1 text-left font-semibold">Outlet</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Sr No</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Model_Variant</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Basic_Model</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Model_Code</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Chassis</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Engine</th>
                                            {/* <th className="border px-2 py-1 text-left font-semibold">Invoice Amount</th> */}
                                            {/* <th className="border px-2 py-1 text-left font-semibold">MGA</th>
                                            <th className="border px-2 py-1 text-left font-semibold">Qty hold</th> */}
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
                                            {/* <th className="border px-2 py-1 text-left font-semibold">Qr Generated</th> */}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {group.models.map((model, idx) => (
                                            <tr
                                                key={idx}
                                                className={`border-b text-ellipsis whitespace-nowrap hover:bg-body-color cursor-pointer ${model.entrystatus ? 'bg-primary bg-opacity-20' : 'bg-white dark:bg-dark'}`}
                                            // onDoubleClick={() => printRowData(model)}
                                            >
                                                {/* <td className="border px-2 py-1 items-center justify-center">
                                                    {model.Qr ?
                                                        <Checkbox className='text-center px-2'
                                                            checked={selectedRows.some((row) => row.id == model.Chassis)}
                                                            onChange={() => toggleRowSelection(model.Chassis, model)}
                                                        ></Checkbox>
                                                        : (
                                                            <Button variant={"print"} className='' onClick={() => generateCode(model, index, idx)} size={"sm"}>
                                                                Qr
                                                            </Button>
                                                        )
                                                    }
                                                </td> */}
                                                <td className="border px-2 py-1">{model.Outlet}</td>
                                                <td className="border px-2 py-1">{idx + 1}</td>
                                                <td className="border px-2 py-1">{model.Model_Variant}</td>
                                                <td className="border px-2 py-1">{model.Basic_Model}</td>
                                                <td className="border px-2 py-1">{model.Model_Code}</td>
                                                <td className="border px-2 py-1">{model.Chassis}</td>
                                                <td className="border px-2 py-1">{model.Engine}</td>
                                                {/* <td className="border px-2 py-1 text-right">{model.Purc_Amt}</td> */}
                                                {/* <td className="border px-2 py-1 text-right"></td> */}
                                                {/* <td className="border px-2 py-1 text-right">{model.MGA || ''}</td>
                                                <td className="border px-2 py-1 text-right">{model.Qty || ''}</td> */}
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
                                                {/* <td className="border px-2 py-1">{model.Qr ? 'Yes' : 'No'}</td> */}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                    </div>
                ))}
            </div>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="w-8/12  items-start ">
                    <DialogHeader>
                        <DialogTitle>
                            Allotment
                        </DialogTitle>
                        <hr className="bg-body-color" />
                        <DialogDescription className='p-2'>
                            <div className="grid grid-cols-12 w-full  gap-2 lg:gap-2">
                                <div className="col-span-12 lg:col-span-4">
                                    <Ainput
                                        value={popupdata.Customer_Name}
                                        handleInputChange={handleupdateChange}
                                        title="Customer Name"
                                        name={"Customer_Name"}
                                        type="text"
                                        redlabel="*"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4">
                                    <Ainput
                                        value={popupdata.Booking_ID}
                                        handleInputChange={handleupdateChange}
                                        title="Booking Id"
                                        name={"Booking_ID"}
                                        type="text"
                                        redlabel="*"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4">
                                    <AinputDate
                                        title="Booking Date"
                                        type="date"
                                        name='Booking_Date'
                                        value={popupdata.Booking_Date}
                                        handleInputChange={handleupdateChange}
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-8">
                                    <Ainput
                                        value={popupdata.Alottment_Rem}
                                        handleInputChange={handleupdateChange}
                                        title="Alottment Remark"
                                        name={"Alottment_Rem"}
                                        type="text"
                                        redlabel="*"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4">
                                    <Button variant={"save"} onClick={handleSubmit} className="mt-6 w-full"
                                        disabled={popupdata.UTD}
                                    >
                                        Allocate Chassis
                                    </Button>
                                </div>
                                <div className="col-span-12 lg:col-span-8">
                                    <Ainput
                                        value={popupdata.DeAlot_Res}
                                        name="DeAlot_Res"
                                        type="text"
                                        handleInputChange={handleupdateChange}
                                        title="Remark for De-Allotment"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4">
                                    <Button variant={"print"} onClick={handleDeAllocation} className="mt-6 w-full"
                                        disabled={!popupdata.UTD}
                                    >
                                        De-Allocate Chassis
                                    </Button>
                                </div>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>

            <PrintQrPage qrCodeData={selectedRows} />
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
}

export default ModelForm;
