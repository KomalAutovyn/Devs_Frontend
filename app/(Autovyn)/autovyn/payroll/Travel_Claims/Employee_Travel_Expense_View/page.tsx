"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import AButton from "@/components/atoms/Buttton";
import DataTable from "@/components/Templates/reactTable";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog2";
import Swal from "sweetalert2";
import { Cross2Icon } from "@radix-ui/react-icons";
import AinputDate from "@/components/atoms/dateInput";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";

const columns1 = [
    { Header: "Sr No.", accessor: "tran_id" },
    { Header: "EMPNAME", accessor: "Emp_Name" },
    // { Header: "DATE", accessor: "Inv_Date" },
    { Header: "total expenses", accessor: "exp_count" },
    { Header: "total approved", accessor: "total_approved" },
    { Header: "total amount", accessor: "exp_sum", align: "right" },
    {
        Header: "pending_At",
        accessor: "stat",
        Cell: ({ row }) => {
            switch (row.original.stat) {
                case 1:
                    return row.original.Reporting_1;
                case 2:
                    return row.original.Reporting_2;
                case 3:
                    return row.original.Reporting_3;
                case 4:
                    return "completed";
                default:
                    return "Unknown";
            }
        },
    },
];

const MySelf = () => {

    function showSideAlert(message:any, type:any) {
        const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            customClass: {
                container: "side-alert-container",
                popup: `side-alert-${type}`,
                title: "side-alert-title",
                icon: "side-alert-icon",
            },
        });

        Toast.fire({
            icon: type,
            title: message,
        });
    }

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
    });
    const [tabledata, setTabledata] = useState([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [model, setModel] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [clickedImage, setClickedImage] = useState("");


    const handleDateChange = (name:any, value:any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const doubleclicked = (row: any) => {
        // console.log(row);
        setModel(row.TRAVEL_DTL);
        setIsModalVisible(true);
    };

    const handleModalOk = () => {
        setIsModalVisible(false);
        setClickedImage("");
    };

    const user = useCurrentUser();

    const showdata = async () => {
        setIsLoading(true);
        try {
            const response = await axios.get(
                `${process.env.NEXT_PUBLIC_URL}/mobile/viewTravelExpence`,
                {
                    params: {
                        Comp_Code: user?.Comp_Code,
                        EMPCODE: user?.EMPCODE,
                    },
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            const processedData = response.data.Result.map((item:any) => {
                let total_approved = 0;
                if (item.TRAVEL_DTL && item.TRAVEL_DTL.length > 0) {
                    total_approved = item.TRAVEL_DTL.filter(
                        (detail) => detail.act_status === 1
                    ).reduce((acc:any, detail:any) => acc + parseFloat(detail.Expenses), 0);
                }
                return {
                    ...item,
                    total_approved,
                };
            });

            setTabledata(processedData);
        } catch (error) {
            console.error("Error fetching travel expenses:", error);
        } finally {
            setIsLoading(false);
        }
    };
    const handleImageClick = (imageUrl:any) => {
        setClickedImage(imageUrl);
        setIsModalVisible(true);
    };

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex">
                                <FaUsers size={34} className="mt-1" title="Payroll" />
                                <MediumTitle text="TRAVEL EXPENSE MySelf" />
                            </div>
                            <div className="flex justify-between gap-x-2">

                                <Button variant={"print"} onClick={() => window.history.back()}>
                                    Back
                                </Button>

                            </div>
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
                        <Button variant={"save"} onClick={showdata}>
                        Show
                                </Button>

                    </div>
                    <div className="md:col-span-3"></div>
                    <div className="md:col-span-12 ">
                        <DataTable columns={columns1} data={tabledata} onRowDoubleClick={doubleclicked}  filterPosition="FilterData"
            numericFilterColumns={[]}/>

                    </div>

                    <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
                        <DialogContent className="w-full max-w-screen-md xs:h-[600px]">
                            <DialogHeader>
                                <DialogTitle className="mt-2 ml-3">Customer Details</DialogTitle>
                                <hr className="bg-body-color mx-2" />
                                <DialogDescription>
                                    <div style={{ maxHeight: "490px", overflowY: "scroll" }}>
                                        {model.map((item, index) => {
                                            return (
                                                <div key={index} className="grid grid-cols-1 md:grid-cols-12  md:h-[220px] p-2">
                                                    <div className="md:col-span-8">
                                                        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-1">
                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">Tran_Id:</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">{item.Tran_Id}</div>
                                                            </div>
                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">SrNo:</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">{item.SrNo}</div>
                                                            </div>

                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">Exp_Limit</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">{item.Exp_Limit}</div>
                                                            </div>

                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">Exp_Type</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">{item.Exp_Type}</div>
                                                            </div>

                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">Expenses</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">{item.Expenses}</div>
                                                            </div>

                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">Remark</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">{item.Remark}</div>
                                                            </div>

                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">LOCATION:</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">{item.loc_name}</div>
                                                            </div>

                                                            <div className="col-span-6 flex">
                                                                <div className="text-sm font-bold uppercase">status:</div>
                                                                <div className="uppercase ml-2 md:ml-9 flex">
                                                                    {item.act_status === null ? (
                                                                        <span style={{ color: 'orange' }} className="font-bold text-lg">pending</span>
                                                                    ) : item.act_status === 1 ? (
                                                                        <span style={{ color: 'green' }} className="font-bold text-lg">approved</span>
                                                                    ) : (
                                                                        <span style={{ color: 'red' }} className="font-bold text-lg">rejected</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="md:col-span-4">
                                                        <div className="text-sm font-bold uppercase justify-center flex">Image:</div>
                                                        <img
                                                            src={`https://erp.autovyn.com/backend/fetch?filePath=${item.image}`}
                                                            alt={`Image ${index}`}
                                                            className="h-[150px] w-full md:w-[250px] mt-3 rounded-lg shadow-sm border-grey object-contain"
                                                            onClick={() => handleImageClick(`https://erp.autovyn.com/backend/fetch?filePath=${item.image}`)}
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {clickedImage && (
                                        <div className="fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center z-50 bg-black bg-opacity-75">
                                            <div className="max-w-screen-2xl mx-4 sm:mx-auto">
                                                <img src={clickedImage} alt="Clicked Image" className="max-h-screen max-w-full py-3" />
                                                <button
                                                    className="absolute top-2 right-2 text-white text-lg bg-yellow px-3 py-1 rounded-md hover:bg-red-600 focus:outline-none"
                                                    onClick={() => setClickedImage("")}
                                                >
                                                     <Cross2Icon className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>

                                    )}
                                </DialogDescription>
                            </DialogHeader>
                        </DialogContent>
                    </Dialog>

                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />

        </div>
    );
};

export default MySelf;
