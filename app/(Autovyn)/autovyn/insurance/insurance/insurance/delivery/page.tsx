"use client";
import { Button } from "@/components/ui/button";
import Ainput from "../../Input";
import SelectSearch from "../../Select";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import DataTable from "../../reactTable";
import { useToast } from "@/components/ui/use-toast";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
function showSideAlert(message, type) {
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

const options = [
    { label: "Pending", value: 0 },
    { label: "Delivered", value: 1 },
];
const statusoption = [
    { label: "Yes", value: '1' },
    { label: "No", value: '0' },
];

const page = () => {
    const user = useCurrentUser();
    const { toast } = useToast();
    const [tabledata, setTabledata] = useState([]);
    const [filter, setFilter] = useState([])
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [LoanData, setLoandata] = useState({})
    const [Del, setDel] = useState({
        Remark: null,
        status: null
    })
    const [dates, setDates] = useState({
        Image: null
    });

    const columns = [
        { Header: "Sr.", accessor: "SRNo" },
        { Header: "Mobile No", accessor: "MobileNo" },
        { Header: "Policy No", accessor: "Policy_No" },
        { Header: "Customer Name", accessor: "Customer_Name" },
        { Header: "Customer City", accessor: "Cust_City" },
        { Header: "PinCode", accessor: "PinCode" },

        {
            Header: "Delivery Date",
            accessor: "Delivery_Date",
            Cell: ({ value }) => {
                if (!value) return ""; // Check for null or undefined value and return empty string

                const dateObj = new Date(value);

                if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

                const day = dateObj.getDate();
                const month = dateObj.toLocaleString("default", { month: "long" });
                const year = dateObj.getFullYear();
                const formattedDate = `${day} ${month} ${year}`;

                return formattedDate;
            },
        },
        { Header: "Address1", accessor: "Address1" }
    ];

    const [FROMDATE, setCirrentdate] = useState(
        new Date().toISOString().substring(0, 10)
    );


    const [TODATE, setOneMonthAgo] = useState(
        new Date(new Date().setMonth(new Date().getMonth() - 1))
            .toISOString()
            .substring(0, 10)
    );
    const [status, setStatus] = useState("0");
    useEffect(() => {
        fetchData();
    }, []);
    function filterData(dataArray, status) {
        if (status === '0') {
            // Filter where Cre_Code is null
            return dataArray.filter(item => item.Delivered === null);
        } else if (status === '1') {
            // Filter where Cre_Code is not null
            return dataArray.filter(item => item.Delivered !== null);
        }
    }
    const fetchData = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/insurance/deliveryview`,
                {
                    dateFrom: TODATE,
                    dateto: FROMDATE,
                    status: status,
                    user_code: user?.name,
                },

                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setTabledata(response?.data);
            setFilter(filterData(response?.data, status))
        } catch (err) {
            console.log(err);
        }
    };
    const handlecurrentdate = (name: string, value: string) => {
        setCirrentdate(value);
    };
    const OneMonthagodate = (name: string, value: string) => {
        setOneMonthAgo(value);
    };

    const handleclick = async () => {
        setTabledata([]);
        await fetchData();
    };

    const handleRowDoubleClick = (rowData) => {
        setLoandata(rowData)
        setIsDialogOpen(true)
    };
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setDates((prevData) => ({
            ...prevData,
            Image: file,
        }));
    };

    const handleselectchange = (name: string, value: number) => {
        setStatus(value);
        setFilter(filterData(tabledata, value))
    };
    const handleInputChange = (name: string, value: string) => {
        setDel((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    const updateArrayWithNewObject = (array, updatedObject, identifierKey) => {
        return array.map(item => {
            if (item[identifierKey] === updatedObject[identifierKey]) {
                return { ...item, ...updatedObject };
            }
            return item;
        });
    };
    const handleDelivery = async (SRNo) => {
        console.log("smdfkndfkndfdfmk")
        if (Del.status === null) {
            showSideAlert("Please Select Delivery Status ", "info");
            return;
        }
        if (Del.status === '0' && (Del.Remark === null || Del.Remark === '')) {
            showSideAlert("Please Enter Remark ", "info");
            return;
        }
        try {
            const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/insurance/updatedelivery`, {
                SRNo: SRNo,
                Delivered: Del.status,
                Remark: Del.Remark
            }, {
                headers: {
                    compcode: user?.Comp_Code,name:user?.name,
                },
            })

            showSideAlert("Delivery Status Updated Successfully", "success");
            const updatedTabledata = updateArrayWithNewObject(tabledata, result.data, 'SRNo');
            setTabledata(updatedTabledata);
            setFilter(filterData(updatedTabledata, status))
            setIsDialogOpen(false);
            setDel({
                Remark: null,
                status: null
            })
        } catch (err) {
            console.log(err)
        }
    }

    const updatedata = async (Image_Index) => {
        if (!dates.Image) {
            toast({
                title: "Select  Image To Upload",
                variant: "destructive",
            });
            return;
        }
        try {
            const formdata1 = new FormData()
            formdata1.append("SRNo", LoanData?.SRNo);
            formdata1.append("name", user?.name);
            formdata1.append("Image", dates.Image);
            const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/insurance/deliverycopy`,
                formdata1,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            const data = updateArrayWithNewObject(tabledata, result.data, 'SRNo');
            setTabledata(data)
            setFilter(filterData(data, status))
            toast({
                title: `Document Uploaded Successfully`,
                variant: "default",
            });
        } catch (error) {
            toast({
                title: `${error.response?.data.Message}`,
                variant: "destructive",
            });
            console.error("Error fetching data:", error);
        }
    }
    return (
        <div className="">
            <div className="rounded-t bg-white dark:bg-dark mb-0  py-1">
                <div className="flex items-center justify-start  px-2 md:col-span-3  ">
                    <div className="">
                        <FaUsers size={34} className="" title="Payroll" />
                    </div>
                    <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                        DELIVERY VIEW
                    </h1>
                </div>
            </div>
            <div className="grid grid-cols-12 gap-6  p-3 dark:bg-primary dark:bg-opacity-10 shadow rounded-b">
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <Ainput
                        value={TODATE}
                        name="TODATE"
                        type={"date"}
                        title={"date from"}
                        handleInputChange={OneMonthagodate}
                    />
                </div>
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <Ainput
                        value={FROMDATE}
                        name="FROMDATE"
                        type={"date"}
                        title={"date to"}
                        handleInputChange={handlecurrentdate}
                    />
                </div>

                <div className="col-span-12 md:col-span-3 sm:col-span-6">
                    <SelectSearch
                        title={"status"}
                        options={options}
                        name={"status"}
                        selectedValue={status}
                        handleInputChange={handleselectchange}
                    />
                </div>
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <Button variant={"save"} className="mt-5" onClick={handleclick}>
                        show data
                    </Button>
                </div>
            </div>

            <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
                <div className="p-2">
                    <DataTable
                        columns={columns}
                        data={filter}
                        height="350px"
                        selectValue={"UTD"}
                        showRejectButton={true}
                        onRowDoubleClick={handleRowDoubleClick}
                    />
                </div>
            </div>
            <div className="col-span-12 mt-2 items-center">
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[500px]" style={{ overflow: 'hidden' }}>
                        <DialogHeader>
                            <DialogTitle>{LoanData?.Customer_Name} ' s Details</DialogTitle>
                            <hr className="bg-body-color" />
                            <DialogDescription>
                                <div className="grid grid-cols-12 gap-1 h-full">
                                    <div className="col-span-12 items-center ">
                                        Transaction Id :{"   " + LoanData?.SRNo}
                                    </div>
                                    <div className="col-span-12 items-center ">
                                        Customer name :{"   " + LoanData?.Customer_Name}
                                    </div>
                                    <div className="col-span-12 items-center ">
                                        Mobile No :{"   " + LoanData?.MobileNo}
                                    </div>
                                    <div className="col-span-12 items-center ">
                                        Policy No :{"   " + LoanData?.Policy_No}
                                    </div>
                                    <div className="col-span-12 items-center ">
                                        Address  :{"   " + LoanData?.Address1}
                                    </div>
                                    <div className="col-span-12  flex py-0.5 lg:py-2 gap-x-2">
                                        <input type="file"
                                            title="upload Document"
                                            name="uploadDoc"
                                            onChange={(event) => handleFileChange(event)}
                                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" />
                                        <Button variant={"outline"} onClick={() => updatedata(1)} className="mx-auto text-xs">
                                            Upload Document
                                        </Button>

                                    </div>
                                    <div className="col-span-12">
                                        <SelectSearch
                                            title={"Delivery Status?"}
                                            options={statusoption}
                                            name={"status"}
                                            selectedValue={Del.statu}
                                            handleInputChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="col-span-12">
                                        <Ainput
                                            type="text"
                                            title="Remark"
                                            name="Remark"
                                            value={Del.Remark}
                                            handleInputChange={handleInputChange} // Ensure proper handling
                                        />
                                    </div>
                                    <div className="col-span-12 justify-center items-center">
                                        <Button variant={"update"} onClick={() => handleDelivery(LoanData?.SRNo)}>
                                            Update
                                        </Button>
                                    </div>
                                </div>
                            </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
};

export default page;
