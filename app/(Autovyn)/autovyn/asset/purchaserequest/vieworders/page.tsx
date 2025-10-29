"use client";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import DataTable from "@/components/Templates/reactTable";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";

const options = [
    { label: "Pending", value: '2' },
    { label: "Filled", value: '1' },
    { label: "Not Filled", value: '0' },
];


const columns = [
    { Header: "PO Number", accessor: "SRNo" },
    { Header: "Order Date", accessor: "Policy_No" },
    { Header: "Total Amount", accessor: "Customer_Name" },
    { Header: "Asset Category", accessor: "Web_Policy" },
    { Header: "Number of Items", accessor: "CRE_NAME" },
    { Header: "Expected Delivery Date", accessor: "Chassis_No" },
    { Header: "Requested By", accessor: "Engine_No" },
    { Header: "Approval Status", accessor: "Registration_No" },
];
const page = () => {
    const user = useCurrentUser();
    const Router = useRouter();
    const { toast } = useToast();
    const [tabledata, setTabledata] = useState([]);
    const [filter, setFilter] = useState([]);

    const [FROMDATE, setCirrentdate] = useState(
        new Date().toISOString().substring(0, 10)
    );

    const [TODATE, setOneMonthAgo] = useState(
        new Date(new Date().setMonth(new Date().getMonth() - 1))
            .toISOString()
            .substring(0, 10)
    );
    const [status, setStatus] = useState("2");
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/insurance/PaymentData`,
                {
                    dateFrom: TODATE,
                    dateto: FROMDATE,
                    user_code: user?.name,
                    branch: user?.branch,
                },

                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            )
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

    function filterData(dataArray, status) {
        if (status === '0') {
            // Filter where Cre_Code is null
            return dataArray.filter(item => item.Payment_Status === '0');
        } else if (status === '1') {
            // Filter where Cre_Code is not null
            return dataArray.filter(item => item.Payment_Status === '1');
        } else if (status === '2') {
            // Filter where Cre_Code is not null
            return dataArray.filter(item => item.Payment_Status === null);
        }
    }
    const handleclick = async () => {
        setTabledata([]);
        await fetchData();
    };

    const handleRowDoubleClick = (rowData) => {
        Router.push(`/autovyn/asset/purchaseorder`);
    };

    const handleselectchange = (name: string, value: number) => {
        setStatus(value);
        setFilter(filterData(tabledata, value))
    };
    return (
        <div className="grid grid-cols-12">
            <div className="col-span-12">
                <div className="rounded-t bg-white dark:bg-dark mb-0  py-1">
                    <div className="flex items-center justify-start  px-2 md:col-span-3  ">
                        <div className="">
                            <FaUsers size={34} className="" title="Payroll" />
                        </div>
                        <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                            Inventory Issue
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
            </div>
        </div>
    );
};

export default page;
