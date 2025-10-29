"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
 
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import { LuClipboardCheck, LuTrendingDown, LuTrendingUp, LuClock, LuFolderOpen, LuClipboardX } from 'react-icons/lu';
import { FiMinus } from "react-icons/fi";

 


const PurchaseReport = ({ isUser, isReport = false }) => {
    const [tabledata, setTabledata] = useState([]);
    // const [popupdata, setPopupdata] = useState<OrderBooking>(intialpop);
    const [loader, setloader] = useState(false);
    const [D1, setD1] = useState(0);
    const [D2, setD2] = useState(0);
    const [D3, setD3] = useState(0);
    const [D4, setD4] = useState(0);

    const [status, setStatus] = useState(3);
    const [filter, setFilter] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const user = useCurrentUser();

    useEffect(() => {
        if (isUser) {
            // showdatafortable();
        } else {
            showdataforApprvertable();
        }
    }, [])



    const StatusOption = [
        {
            value: 2,
            label: "Pending",
        },
        {
            value: 1,
            label: "Approved",
        },
        {
            value: 0,
            label: "Reject",
        },
        {
            value: 3,
            label: "All",
        },
    ];
    const columns1 = [
        { Header: "purchas Number", accessor: "PrNumber" },
        { Header: "Req Date", accessor: "REQ_DATE" },
        { Header: "category", accessor: "CategoryName" },
        { Header: "Subcategory", accessor: "SubcategoryName", },
        { Header: "Department", accessor: "Department", },
        { Header: "preferred quotation", accessor: "PreferedQuotationName" },
        { Header: "Location", accessor: "LocationName" },
        { Header: "Pending At", accessor: "Approval_Status" },
        { Header: "Quantity", accessor: "Quantity" },
        { Header: "Total Price", accessor: "Total_Price" },

    ];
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



    const changeTableData = (option: any) => {
        handleDateChange("status", option)
    };

    const renderDataCard = (title: any, icon: any, currentValue: any, previousValue: any, color: any, value: any) => {
        return (
            <div onClick={() => changeTableData(value)} className="cursor-pointer  col-span-12 lg:col-span-2 bg-white hover:dark:bg-[#090E34] hover:bg-[#F5F5F5] dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
                <div className="w-3/4 ">

                    <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
                        {icon}
                        <p className={`text-2xl text-${color}`}>
                            {currentValue}
                        </p>
                    </p>
                    <p className="hover:underline font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
                        {title}
                    </p>

                </div>
                <div className="w-1/4 flex items-center gap-x-2">
                    {previousValue}
                    <div>
                    </div>
                </div>
            </div>
        );
    };
    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dates, setDates] = useState({
        DATE_FROM: todayOneMonthBackDate,
        DATE_TO: currentDate,
        branch: user?.branch,
        status: "",
        DRIVE: false
    });




    const handleDateChange = (name: any, value: any) => {
        
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    const doubleclicked = (row, index) => {
         console.log(row,"row");
         
    };






    useEffect(()=>{
        TotalCountRequestReport()
    },[])

    const showdataforApprvertable = async () => {
        setIsLoading(false);
        console.log(dates, "dates")
        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/TotalRequestReport`,
                {
                    // Loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateto: dates?.DATE_TO,

                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );

            console.log(result?.data.result, "ViewData")
            setTabledata(result?.data.result);
            setFilter(filterData(result?.data.result, status));
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };






    const TotalCountRequestReport = async () => {
        setIsLoading(false);
        console.log(dates, "dates")
        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/TotalCountRequestReport`,
                {
                    // Loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateto: dates?.DATE_TO,

                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );

            console.log(result, "TotalCountRequestReport")
            setD1(result?.data.result[0]?.Total_Requests
            );
            setD2(result?.data.result[0]?.Total_Pending);
            setD3(result?.data.result[0]?.
                Total_Approved
            );
            setD4(result?.data.result[0]?.
                Total_Rejected

            );
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };



    function filterData(dataArray, status) {
        if (status == "1") {
            return dataArray.filter((item) => item.Fin_Appr == '1');
        } else if (status == "0") {
            // Filter where Cre_Code is not null
            return dataArray.filter((item) => item.Fin_Appr == '0');
        }
        else if (status == "2") {
            // Filter where Cre_Code is not null
            return dataArray.filter((item) => item.Fin_Appr == null);
        }else if(status == "3"){
            return dataArray
        }
    }

    const handleselectchange = (name: string, value: number) => {
        setStatus(value);
        setFilter(filterData(tabledata, value));
    };


    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center  gap-4">
                            <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase items-center ">
                                <FaUsers size={34} className="" title="Payroll" />
                                <div>Purchase Report</div>

                            </div>
                        </div>
                    </div>
                </div>
                <div
                    className="grid grid-cols-2 md:grid-cols-12 lg:gap-3 gap-1  shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded-lg p-2"
                    id="pdfContent"
                >
                    <div className="md:col-span-2 ">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="md:col-span-2 ">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <SelectSearch
                            title="Status"
                            options={StatusOption}
                            name="status"
                            handleInputChange={handleselectchange}
                            selectedValue={dates.status?.toString()}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <div className="h-full flex items-end">

                            <Button onClick={showdataforApprvertable} variant={"save"}>
                                Show
                            </Button>

                            
                        </div>
                    </div>
                    {/* <div className="md:col-span-3"></div> */}
                    <div className="md:col-span-12 col-span-2">
                        <div className='md:flex gap-2 mt-2'>
                            <div className='mt-1'>

                                {renderDataCard(
                                    "Total Request",
                                    <LuClock className="text-primary" size={24} />,
                                    D1,
                                    <FiMinus className="text-save" size={30} />,
                                    'yellow',
                                    "2"
                                )}
                            </div>
                            <div className='mt-1'>
                                {renderDataCard(
                                    "Total PENDING",
                                    <LuClipboardCheck className="text-yellow" size={24} />,
                                    D2,
                                    <LuTrendingUp className="text-yellow" size={30} />,
                                    'primary',
                                    "1"
                                )}
                            </div>
                            <div className='mt-1'>
                                {renderDataCard(
                                    "Total Approver",
                                    <LuClipboardCheck className="text-primary" size={24} />,
                                    D3,
                                    <LuTrendingUp className="text-primary" size={30} />,
                                    'exit',
                                    "0"
                                )}
                            </div>

                            <div className='mt-1'>
                                {renderDataCard(
                                    "Total Reject",
                                    <LuClipboardX className="text-exit" size={24} />,
                                    D4,
                                    <LuTrendingDown className="text-exit" size={30} />,
                                    'exit',
                                    "0"
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-12 col-span-2">


                        <DataTable
                            columns={columns1}
                            data={filter}
                            onRowDoubleClick={doubleclicked}
                            key={dates.status}
                        />
                    </div>

                </div>
            </div>

            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
};

export default PurchaseReport;
