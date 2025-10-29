"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "./_BookingTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Discount1 from "../_bookingform";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaClipboardCheck } from "react-icons/fa";


const Bookingdetails = () => {
    const { toast } = useToast();
    const [isClicked, setIsClicked] = useState(false)
    const Router = useRouter()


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


    const columns1 = [
        { Header: "Sr No", accessor: "tran_id" },
        { Header: "Booking Id", accessor: "booking_id" },
        { Header: "Model Variant", accessor: "Modl_Name" },
        { Header: "Model Color", accessor: "Color" },
        { Header: "Customer Name", accessor: "Cust_Name" },
        { Header: "Branch", accessor: "godw_name" },
        { Header: "Req Gen", accessor: "isgd" },
        { Header: "Requested Amount", accessor: "Dise_Amt" },
        { Header: "Approved Amount", accessor: "Approved_amt" },
        {
            Header: "Approver 1",
            accessor: "status1",
            Cell: ({ value, row }) => {
                if (row.original.isgd === "Yes") {
                    switch (value) {
                        case null:
                            return "Pending";
                        case 1:
                            return "Approved";
                        case 0:
                            return "Rejected";
                        default:
                            return "";
                    }
                } else {
                    return ""; // Return an empty string if isgd is not "Yes"
                }
            },
        },
        {
            Header: "Approver 2",
            accessor: "status2",
            Cell: ({ value, row }) => {
                if (row.original.isgd === "Yes" && row.original.status1 == 1) {
                    switch (value) {
                        case null:
                            return "Pending";
                        case 1:
                            return "Approved";
                        case 0:
                            return "Rejected";
                        default:
                            return "";
                    }
                } else {
                    return ""; // Return an empty string if isgd is not "Yes"
                }
            },
        },
        // {
        //   Header: "Approver 3",
        //   accessor: "status3",
        //   Cell: ({ value }) => {
        //     switch (value) {
        //       case null:
        //         return "Pending";
        //       case 1:
        //         return "Approved";
        //       case 2:
        //         return "Rejected";
        //       default:
        //         return "";
        //     }
        //   },
        // },
    ];

    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());


    const [dateRange, setDateRange] = useDateRange()
    const [dates, setDates] = useState({
        DATE_FROM: dateRange.from || todayOneMonthBackDate,
        DATE_TO: dateRange.to || currentDate,
        branch: "",
    });
    const [tabledata, setTabledata] = useState([]);
    const [showtable, setShowtable] = useState(true);
    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const user = useCurrentUser();

    useEffect(() => {
        data()
    }, [showtable])

    const data = async () => {
        //show button data
        setIsClicked(true)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/manualdiscount/viewgdapproaldata`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates.DATE_FROM,
                    dateto: dates.DATE_TO,
                    EMPCODE: user?.EMPCODE,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            if (result?.data?.length == 0) {
                toast({
                    title: "No Data Found",
                    variant: "destructive",
                });
                setTabledata([]);
            } else {
                console.log(result.data)
                toast({
                    title: "Fetch Successfull",
                    variant: "default",
                });
                setTabledata(result.data);
            }
            setIsClicked(false)
        } catch (err) {
            console.log(err)
        }
    };

    const findgdfdidata = async (row) => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/findgdfdidata`,
                {
                    UTD: row.UTD,
                    username: user?.name,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setRowdata(result.data.booking);
            setShowform(true);
            setShowtable(false);
        } catch (err) {
            console.log(err);
            toast({
                title: "Error in Fetching Data",
                variant: "destructive",
            });

        }
    };

    const onRowDoubleClick = async (row) => {
        if (row.isgd) {
            if (row.status2 == 2 || row.status1 == 2) {

                toast({
                    title: "Request  Rejected",
                    variant: "default",
                });

            } else if (row.status2 == 1) {

                toast({
                    title: "Request  Approved",
                    variant: "default",
                });

            } else if (row.status1 == 0 || row.status2 == 0) {
                toast({
                    title: "Request  Pending",
                    variant: "default",
                });

            }
        } else {
            setIsClicked(true)
            await findgdfdidata(row);
            setIsClicked(false)
        }
    };

    const back = () => {
        setShowform(false);
        setShowtable(true);
    };

    return (
        <div>

            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="px-1 flex gap-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                                <FaClipboardCheck size={30} className="" title="Presale" />
                                DISCOUNT DETAILS
                            </div>
                            <Button variant={"print"} onClick={() => window.history.back()}>
                                Back
                            </Button>
                        </div>
                    </div>
                </div>
                <div
                    className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
                    id="pdfContent"
                >
                    <div className="md:col-span-2">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Ainput
                            title="DATE TO"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="md:col-span-2 mt-6">
                        <Button variant={"save"} onClick={data}>
                            show
                        </Button>
                    </div>

                    <div className="md:col-span-3"></div>
                    <div className="md:col-span-12">
                        <div>
                            <DataTable
                                columns={columns1}
                                data={tabledata}
                                onRowDoubleClick={onRowDoubleClick}
                               
                            />
                        </div>
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isClicked} />

        </div>
    );
};

export default Bookingdetails;