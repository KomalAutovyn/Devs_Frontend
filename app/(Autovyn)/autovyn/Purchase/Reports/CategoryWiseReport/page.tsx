"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
 
 
import HashloaderComponent from "@/components/Templates/hashloader";
import { IoCart } from "react-icons/io5";
 

 


const PurchaseReport = ({ isUser, isReport = false }) => {
    const [tabledata, setTabledata] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const user = useCurrentUser();

    useEffect(() => {
        if (isUser) {
            // showdatafortable();
        } else {
            showdataforApprvertable();
        }
    }, [])



 
    const columns1 = [
        { Header: "category", accessor: "CategoryName" },
        { Header: "Total Req Reisd", accessor: "Total_Requests" },
        { Header: "Total Pending ", accessor: "Total_Pending" },
        { Header: "Total Approved ", accessor: "Total_Approved" },
        { Header: "Total Rejected ", accessor: "Total_Rejected" },
         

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

    const showdataforApprvertable = async () => {
        setIsLoading(false);
        console.log(dates, "dates")
        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/CategoryWiseReport`,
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
             
        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between  gap-4">
                            <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase items-center ">
                                <IoCart size={38} className="-mt-1" title="Purchase" />
                                <div>Category Wise Report</div>

                            </div>
                            <Button variant={"print"} onClick={() => window.history.back()}>
                                Back
                            </Button>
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
                        <div className="h-full flex items-end">

                            <Button onClick={showdataforApprvertable} variant={"save"}>
                                Show
                            </Button>

                            
                        </div>
                    </div>
                      
                    
                    <div className="md:col-span-12 col-span-2">


                        <DataTable
                            columns={columns1}
                            data={tabledata}
                            onRowDoubleClick={doubleclicked}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>

                </div>
            </div>

            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
};

export default PurchaseReport;
