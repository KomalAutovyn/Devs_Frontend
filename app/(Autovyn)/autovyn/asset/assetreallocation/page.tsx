"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import { AiOutlineAudit } from "react-icons/ai";

const Approver2 = () => {
    const [isClicked, setIsClicked] = useState(false);
    const user = useCurrentUser();
    const { toast } = useToast();
    const router = useRouter();
    const [tabledata, setTabledata] = useState([]);
    const columns1 = [
        { Header: "Srno", accessor: "UTD" },
        {
            Header: "Transfer Date", accessor: "Transfer_Date",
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
        { Header: "Asset Name", accessor: "Asset_Name" },
        { Header: "Asset Model", accessor: "Asset_Model" },
        { Header: "Asset Description", accessor: "Asset_Description" },
        { Header: "Asset Category", accessor: "Category_Name" },
        { Header: "Asset SUBCategory", accessor: "SubCategory_Name" },
        { Header: "Branch Name", accessor: "Branch_Name" },
        { Header: "Total Transfer Items", accessor: "Items_Pooled", align: "right" },
        {
            Header: "Revoke Date", accessor: "Revoke_Date",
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
        { Header: "Created By", accessor: "Created_By" },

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
    function getDateOneMonthAgo() {
        const currentDate = new Date();
        currentDate.setMonth(currentDate.getMonth() - 1); // Subtract one month
        return currentDate.toISOString().split("T")[0];
    }
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [dateRange, setDateRange] = useDateRange()
    const [dates, setDates] = useState({
        DATE_FROM: dateRange.from || getDateOneMonthAgo(),
        DATE_TO: dateRange.to || currentDate,
        branch: user?.branch,
        status: 0,
    });
    const [selectedrowdata, setsellectedrowdata] = useState([]);
    const [branch, setBranch] = useState([]);
    const [check, setCheck] = useState(true);
    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    const doubleclicked = async (row) => {
        router.push(`/autovyn/asset/assetreallocationform?UTD=${row.UTD}`)
    };

    const api = async () => {
        setIsClicked(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
                {
                    dateFrom: dates.DATE_FROM,
                    dateto: dates.DATE_TO,
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email,
                    },
                }
            );
            setBranch(result.data.branch);
            setIsClicked(false);
        } catch (err) {
            console.log(err);
        }
        //show branch
    };
    useEffect(() => {
        api();
        showdata();
    }, []);

    const showdata = async () => {
        setTabledata([])
        if (dates.branch == "") {
            toast({
                title: `Please Select Branch`,
                variant: "destructive",
            });
        } else {
            setIsClicked(true);
            try {
                const result = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/Asset/ViewAssetReallocation`,
                    {
                        username: user?.name,
                        dateFrom: dates.DATE_FROM,
                        dateto: dates.DATE_TO,
                        loc_code: dates?.branch,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setTabledata(result.data.Result);
                setIsClicked(false);
            } catch (err) {
                console.log(err);
                setIsClicked(false);
            }
        }
    };

    return (
        <div>
            <div>
                <div className="md:col-span-12 gap-2">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
                        <div className="flex flex-col md:flex-row md:items-center  gap-4 justify-between">
                            <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                                <AiOutlineAudit size={34} className="" />
                                <div>ASSET REALLOCATION VIEW</div>
                            </div>
                            <Button
                                variant={"print"}
                                onClick={() => window.history.back()}
                            >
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
                    <div className="md:col-span-3">
                        <SelectSearch
                            title="branch"
                            options={branch}
                            name={"branch"}
                            handleInputChange={handleDateChange}
                            selectedValue={dates.branch?.toString()}
                            isSelectAll={true}
                        />
                    </div>
                    <div className="md:col-span-2 mt-6">
                        <Button onClick={showdata} variant={"save"}>
                            Show
                        </Button>
                    </div>
                    <div className="md:col-span-12">
                        <DataTable
                            status={dates.status}
                            columns={columns1}
                            check={check}
                            selectValue="UTD"
                            data={tabledata}
                            setsellectedrowdata={setsellectedrowdata}
                            height="400px"
                            texta="Approve"
                            textr="Reject"
                            onRowDoubleClick={doubleclicked}
                            filterPosition="FilterData"
              numericFilterColumns={[]}
                        />
                    </div>
                    <HashloaderComponent isLoading={isClicked} />
                </div>
            </div>
        </div>
    );
};

export default Approver2;
