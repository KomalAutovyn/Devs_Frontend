"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { CheckCircle, XCircle } from "lucide-react";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useToast } from "@/components/ui/use-toast";
import FselectMulti from "@/components/atoms/Fselectmulti";
import AinputDate from '@/components/atoms/dateInput';
const XLSX = require('xlsx');
import StatusBar from "@/components/atoms/StatusBar";
import SmallTitle from "@/components/atoms/smallTitle";
const option1 = [
    { value: "GD_FDI_TRANS", label: "Import New Car Sales" },
    { value: "RTO_IMPORT", label: "Import Vahan Report" },
    { value: "Consumer_Offer_MSIL", label: "Maruti Offers" },
    { value: "TCN", label: "TCN" },
    { value: "Consumer_Receable", label: "Consumer Receable Report" },

];
export default function Page() {
    const user = useCurrentUser();

    const [state, setState] = useState([]);
    const [Branches, setBranches] = useState([]);

    const [TCN, SetTCN] = useState(0)

    const [sign1, setSign1] = useState("+");
    const [windowshow1, setWindowshow1] = useState(false);

    const windowbutton1 = () => {
        setWindowshow1(!windowshow1);
        if (windowshow1 == false) {
            setSign1("-");
        } else {
            setSign1("+");
        }
    };

    const [sign2, setSign2] = useState("+");
    const [windowshow2, setWindowshow2] = useState(false);

    const windowbutton2 = () => {
        setWindowshow2(!windowshow2);
        if (windowshow2 == false) {
            setSign2("-");
        } else {
            setSign2("+");
        }
    };

    const [trackingStatus, setTrackingStatus] = useState(0);
    const [currentStep, setCurrentStep] = useState(0);

    const { toast } = useToast();
    const [isClicked, setIsClicked] = useState(false);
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
        State: null,
        Valid_From: firstDayOfCurrentMonth,
        Valid_Upto: LastDayOfCurrentMonth,
        Created_by: user?.name
    })
    const handleInputChange1 = (name, value) => {
        setOther((prev) => ({
            ...prev,
            [name]: value,
        }));
    }
    const rearrangedSteps = option1.map((step, index) => ({
        ...step,
        completed: index < trackingStatus, // Mark steps as completed based on tracking status
    }));




    useEffect(() => {
        findMaster();
    }, []);

    const findMaster = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/findMasters`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setState(response.data.Region);
            setBranches(response.data.Branch)
            setIsClicked(false)
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };

    useEffect(() => {
        const findMaster1 = async () => {
            setIsClicked(true)
            const Region = other.State?.map((Item) => Item.value)
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/msil_receivable/findMasters`,
                    {
                        multi_loc: user?.branch,
                        Region: Region
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setBranches(response.data.Branch)
                setIsClicked(false)
            } catch (err) {
                console.log(err);
                setIsClicked(false)
            }
        };
        if (other?.State?.length > 0) {
            findMaster1()
        }
    }, [other.State])

    const SalesdataImport = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/AddSalesData`,
                {
                    multi_loc: user?.branch,
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    user: user?.name
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false)
            toast({
                title: "New Car Sales Data Imported Successfully",
                variant: "default",
            });
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };
    const showdata = async () => {
        const Region = other.State?.map((Item) => Item.value)
        const Branch = other.Branch?.map((Item) => Item.value)
  
        setIsClicked(true)
        
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/ShowTrackingStatus`,
                {
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    Region: Region,
                    Branch: Branch,
                    user: user?.name
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false)
            if (response.data.TRACKING_STATUS) {
                toast({
                    title: "Data Fetched Successfully",
                    variant: "default",
                });
                const statusNumber = parseInt(response.data.TRACKING_STATUS.TRACKING_STATUS, 10);
                setTrackingStatus(statusNumber);
                // Ensure currentStep does not exceed the available steps
                setCurrentStep(statusNumber);
            } else {
                setTrackingStatus(0);
                setCurrentStep(0);
            }
            if (response.data.TCN) {
                SetTCN(response.data.TCN.TCN)
            } else {
                SetTCN(0)
            }


        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };
    // 2. vahan excel import
    const [erroredData, setErroredData] = useState([]);
    const [correctData, setCorrectData] = useState([]);
    const [excelfile, setFile] = useState();
    let fileInputRef = useRef(null);

    const getRowCount = (file, callback) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const data = new Uint8Array(event.target.result);
            const workbook = XLSX.read(data, { type: 'array' });

            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });

            callback(json.length);
        };

        reader.readAsArrayBuffer(file);
    };
    const handleChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const extension = file.name.split(".").pop().toLowerCase();
            if (extension === "xlsx" || extension === "xls") {
                setFile(file);
                getRowCount(file, setGetcount);

            } else {
                setFile(null);
                fileInputRef.current.value = "";
                alert("Please select a valid Excel file.");
            }
        }
    };
    const handleButtonClick = async () => {
        if (typeof user?.branch === "string") {
            return;
        }
        try {
            setIsClicked(true)

            const formData = new FormData();
            formData.append("excel", excelfile, excelfile.name);
            formData.append("user", user?.name);
            formData.append("branch", user?.branch);

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/dashboards/excelimportmini`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data", // Set the content type for Excel files
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setErroredData(response.data.ErroredData);
            setCorrectData(response.data.CorrectData);
            setIsClicked(false)
            const FileName = response.data.FileName;
            const File = response.data.File;
            const binaryData = atob(File); // Decode Base64
            const uint8Array = new Uint8Array(binaryData.length);
            for (let i = 0; i < binaryData.length; i++) {
                uint8Array[i] = binaryData.charCodeAt(i);
            }
            const blob = new Blob([uint8Array], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });
            // Trigger file download
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = FileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link)

            toast({
                title: "Vahan Report Imported Successfully",
                variant: "default",
            });

        } catch (error) {
            setIsClicked(false)
            console.error("Error uploading file:", error);
        }
    };
    const [getcount, setGetcount] = useState(0);
    const downloadvahanexcel = async () => {
        try {
            window.location.href = `${process.env.NEXT_PUBLIC_URL}/dashboards/importformatmini?compcode=${user?.Comp_Code}`;
        } catch (error) {
            console.error("Error occurred while making the get request:", error);
        }
    };
    //marutioffer
    let fileInputRef1 = useRef(null);
    const [excelfile1, setFile1] = useState();
    const [getcount1, setGetcount1] = useState(0);
    const [erroredData1, setErroredData1] = useState([]);
    const [correctData1, setCorrectData1] = useState([]);
    const handleChange1 = (event) => {
        const file = event.target.files[0];
        if (file) {
            const extension = file.name.split(".").pop().toLowerCase();
            if (extension === "xlsx" || extension === "xls") {
                setFile1(file);
                getRowCount(file, setGetcount1);
            } else {
                setFile1(null);
                fileInputRef1.current.value = "";
                alert("Please select a valid Excel file.");
            }
        }
    };
    const Downloadmarutioffer = async () => {
        try {
            window.location.href = `${process.env.NEXT_PUBLIC_URL}/msil_receivable/importformatmini?compcode=${user?.Comp_Code}`;
        } catch (error) {
            console.error("Error occurred while making the get request:", error);
        }
    };

    const handleButtonClick1 = async () => {

        if (typeof user?.branch === "string") {

            return;
        }
        try {
            setIsClicked(true)
            const formData = new FormData();
            formData.append("excel", excelfile1, excelfile1.name);
            formData.append("user", user?.name);
            formData.append("branch", user?.branch);
            formData.append("Date_From", other.Valid_From);
            formData.append("Date_Upto", other.Valid_Upto);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/excelimportmini`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data", // Set the content type for Excel files
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            if (response.status == 200) {
                console.log(response.data)
                // setTabledata(response.data.CorrectData);
                setErroredData1(response.data.ErroredData);
                setCorrectData1(response.data.CorrectData);
                const FileName = response.data.FileName;
                const File = response.data.File;
                const binaryData = atob(File); // Decode Base64
                const uint8Array = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    uint8Array[i] = binaryData.charCodeAt(i);
                }
                const blob = new Blob([uint8Array], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                });
                // Trigger file download
                const link = document.createElement('a');
                link.href = window.URL.createObjectURL(blob);
                link.download = FileName;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link)
                setIsClicked(false)

                toast({
                    title: "Maruti Offers Imported Successfully",
                    variant: "default",
                });
                await showdata()
            }
            console.log("File uploaded successfully:", response.data);
        } catch (error) {
            setIsClicked(false)
            console.error("Error uploading file:", error);
        }
    };

    const updatemarutioffer = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/updatemarutioffer`,
                {
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    user: user?.name
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false)
            toast({
                title: "Offers Updated Successfully",
                variant: "default",
            });
            setIsClicked(false)
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };


    //TCN Update

    const TCNUPDATE = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/updatetcn`,
                {
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    user: user?.name
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false)
            toast({
                title: "TCN Updated Successfully",
                variant: "default",
            });
            await showdata()


        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };


    const DownloadConsumerReport = async () => {
        setIsClicked(true)
        const Region = other.State?.map((Item) => Item.value)
        const Branch = other.Branch?.map((Item) => Item.value)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/msil_receivable/DownloadConsumerReport`,
                {
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    Region: Region,
                    Branch: Branch,
                    user: user?.name
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false)
            const FileName = response.data.FileName;
            const File = response.data.File;
            const binaryData = atob(File); // Decode Base64
            const uint8Array = new Uint8Array(binaryData.length);
            for (let i = 0; i < binaryData.length; i++) {
                uint8Array[i] = binaryData.charCodeAt(i);
            }
            const blob = new Blob([uint8Array], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });
            // Trigger file download
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = FileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link)

            toast({
                title: "Report Downloaded Successfully",
                variant: "default",
            });

            await showdata()


        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };
    function isFirstDayOfMonth(date) {
        return date.getDate() === 1;
    }
    
    function isLastDayOfMonth(date) {
        return date.getDate() === new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    }
    
    function isNotCurrentMonth(date) {
        const now = new Date();
        return date.getFullYear() !== now.getFullYear() || date.getMonth() !== now.getMonth();
    }

    return (
        <main className="grid grid-cols-12 w-full">
            <div className="col-span-12 xl:col-span-12 bg-off dark:bg-primary dark:bg-opacity-10 shadow">
                <div className="animate-pulse-2s  rounded-t bg-white dark:bg-dark mb-0 px-6 w-full ">
                    <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                        <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0">
                            Consumer Receivable Tracker
                        </h1>
                        <div className="flex">
                            <Button variant={"print"} onClick={() => window.history.back()}>
                                BACK
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12 w-full my-2 gap-x-4 px-2">
                    <div className="col-span-3">

                        <FselectMulti
                            initialValue={other.State}
                            name={"State"}
                            option={state}
                            handleInputChange={handleInputChange1}
                            title="Region"
                            errorMsg={!state.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div>
                    <div className="col-span-3">

                        <FselectMulti
                            initialValue={other.Branch}
                            name={"Branch"}
                            option={Branches}
                            handleInputChange={handleInputChange1}
                            title="Branch"
                            errorMsg={!Branches.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        />
                    </div>
                    <div className="col-span-3 gap-x-2 flex">
                        <AinputDate
                            title="Retail From"
                            type="date"
                            name='Valid_From'
                            value={other.Valid_From}
                            handleInputChange={handleInputChange1}
                        />
                        <AinputDate
                            title="Retail Upto"
                            type="date"
                            name='Valid_Upto'
                            value={other.Valid_Upto}
                            handleInputChange={handleInputChange1}
                        />
                        <Button variant={"outline"} className='mt-6'
                            onClick={showdata}
                        >
                            Show
                        </Button>

                    </div>

                </div>
                <div className="col-span-12 mt-10 px-2 mx-auto">
                    <StatusBar
                        steps={rearrangedSteps}
                        currentStep={currentStep}
                        showLabel={true}
                    />
                </div>
                <div className="flex justify-between uppercase rounded bg-white dark:bg-dark text-xs font-bold p-1 mt-4">
                    <h6 className="uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3 mx-2 flex items-center">
                        {trackingStatus !== 0 ? (
                            <CheckCircle className="text-green w-8 h-8 mr-2" />
                        ) : (
                            <XCircle className="text-exit w-8 h-8 mr-2" />
                        )}
                        <span>Import New Car Sales</span>
                    </h6>

                    <Button variant={"save"} className="uppercase"
                        disabled={trackingStatus != 0}
                        onClick={SalesdataImport}
                    >
                        Click To Import
                    </Button>
                </div>
                <div className="grid grid-cols-12 w-full ">
                    <div className="col-span-12 w-full justify-between flex items-center bg-white dark:bg-dark mt-4 py-1 px-2">
                        <h6 className="uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3 mx-2 flex items-center">
                            {trackingStatus > 1 ? (
                                <CheckCircle className="text-green w-8 h-8 mr-2" />
                            ) : (
                                <XCircle className="text-exit w-8 h-8 mr-2" />
                            )}
                            <span>Import Vahan Report</span>
                        </h6>
                        <Button
                            variant={"save"}
                            onClick={windowbutton1}
                            className=""
                        >
                            {sign1}
                        </Button>
                    </div>
                    <div className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${windowshow1
                        ? "min-h-[220px] max-h-[1200px] opacity-100"
                        : "max-h-0 opacity-0"
                        }`}>
                        <div className="p-3 grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 rounded-xl">
                            <div className="col-span-12 flex w-full justify-between">
                                <div className="w-full">
                                    <SmallTitle text="Upload Excel File" />
                                    <div className="flex gap-4">
                                        <input
                                            type="file"
                                            className="lg:w-1/4 md:w-1/2 flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                            accept=".xlsx, .xls"
                                            onChange={handleChange}
                                            ref={fileInputRef}
                                        />
                                        <Button variant={"save"} onClick={handleButtonClick}>
                                            Import
                                        </Button>
                                    </div>
                                </div>
                                <div className="">
                                    <Button variant={"save"} onClick={downloadvahanexcel}>
                                        DOWNLOAD SAMPLE
                                    </Button>
                                </div>
                            </div>
                            <div className="flex items-center w-full  whitespace-nowrap  text-ellipsis mt-2">
                                <div className="  font-bold px-4">
                                    Total Rows :- {getcount}
                                </div>

                                <div className="  font-bold px-4 text-save">
                                    Imported Rows :-
                                    {correctData.length}
                                </div>


                                <div className="  font-bold px-4 text-exit">
                                    Non-Imported Rows :-
                                    {erroredData.length}
                                </div>


                            </div>

                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12 w-full ">
                    <div className="col-span-12 w-full justify-between flex items-center bg-white dark:bg-dark mt-4 py-1 px-2">
                        <h6 className="uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3 mx-2 flex items-center">
                            {trackingStatus > 2 ? (
                                <CheckCircle className="text-green w-8 h-8 mr-2" />
                            ) : (
                                <XCircle className="text-exit w-8 h-8 mr-2" />
                            )}
                            <span>Import Maruti Offers</span>
                        </h6>
                        <Button
                            variant={"save"}
                            onClick={windowbutton2}
                            className=""
                        >
                            {sign2}
                        </Button>
                    </div>
                    <div className={`col-span-12 dark:bg-primary dark:bg-opacity-10 rounded-b shadow transition-all duration-500 ease-in-out overflow-hidden ${windowshow2
                        ? "min-h-[220px] max-h-[1200px] opacity-100"
                        : "max-h-0 opacity-0"
                        }`}>
                        <div className="p-3 grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 rounded-xl">
                            <div className="col-span-12 flex w-full justify-between">
                                <div className="w-full">
                                    <SmallTitle text="Upload Excel File" />
                                    <div className="flex gap-4">
                                        <input
                                            type="file"
                                            className="lg:w-1/4 md:w-1/2 flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                            accept=".xlsx, .xls"
                                            onChange={handleChange1}
                                            ref={fileInputRef1}
                                        />
                                        <Button variant={"save"} onClick={handleButtonClick1}>
                                            Import & Update Offers
                                        </Button>
                                    </div>
                                </div>
                                <div className="">
                                    <Button variant={"save"} onClick={Downloadmarutioffer}>
                                        DOWNLOAD SAMPLE
                                    </Button>
                                </div>
                            </div>
                            <div className="col-span-12 w-full justify-between flex items-center">
                                <div className="flex items-center w-full col-span-10  whitespace-nowrap  text-ellipsis mt-2">
                                    <div className="  font-bold px-4">
                                        Total Rows :- {getcount1}
                                    </div>

                                    <div className="  font-bold px-4 text-save">
                                        Imported Rows :-
                                        {correctData1.length}
                                    </div>


                                    <div className="  font-bold px-4 text-exit">
                                        Non-Imported Rows :-
                                        {erroredData1.length}
                                    </div>
                                </div>
                                {/* <div className=" justify-end">
                                    <Button variant={"update"} onClick={updatemarutioffer} className="uppercase">
                                        Update Maruti Offers
                                    </Button>
                                </div> */}
                            </div>
                        </div>


                    </div>
                </div>
                <div className="grid grid-cols-12 w-full ">
                    <div className="col-span-12 w-full justify-between flex items-center bg-white dark:bg-dark mt-4 py-1 px-2">
                        <h6 className="uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3 mx-2 flex items-center">
                            {trackingStatus > 3 ? (
                                <CheckCircle className="text-green w-8 h-8 mr-2" />
                            ) : (
                                <XCircle className="text-exit w-8 h-8 mr-2" />
                            )}
                            <span >TCN

                                <span className="sm:text-sm font-bold md:mt-2 mt-3 mx-2">( Total Rows : {TCN} )</span>

                            </span>
                        </h6>

                        <Button variant={"save"} size={"sm"} className="uppercase"
                            onClick={TCNUPDATE}
                        >
                            Click To Calculate TCN
                        </Button>
                    </div>
                </div>
                <div className="flex justify-between uppercase rounded bg-white dark:bg-dark text-xs font-bold p-1 mt-4">
                    <h6 className="uppercase text-xs sm:text-sm font-bold md:mt-2 mt-3 mx-2 flex items-center">
                        {trackingStatus > 4 ? (
                            <CheckCircle className="text-green w-8 h-8 mr-2" />
                        ) : (
                            <XCircle className="text-exit w-8 h-8 mr-2" />
                        )}
                        <span>  Consumer Receivable Report</span>
                    </h6>
                    <Button variant={"save"} className="uppercase"
                        onClick={DownloadConsumerReport}
                    >
                        Click To Download
                    </Button>
                </div>
            </div>
            <HashloaderComponent isLoading={isClicked} />
        </main>
    );
}
