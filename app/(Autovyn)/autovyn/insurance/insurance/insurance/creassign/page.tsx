"use client";
import { Button } from "@/components/ui/button";
import Ainput from "../../Input";
import React, { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import DataTable from "./_approvaltable";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/app/hooks/use-current-user"
import axios from "axios";
import SelectSearch from "../../Select";
import Swal from "sweetalert2";

const columns = [
    { Header: "Sr.", accessor: "SRNo" },
    { Header: "Policy No", accessor: "Policy_No" },
    { Header: "Customer Name", accessor: "Customer_Name" },
    { Header: "CRENAME", accessor: "CRE_NAME" },
    {
        Header: "Policy Due",
        accessor: "Policy_Due",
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
    { Header: "Registration No", accessor: "Registration_No" },
    { Header: "Chassis No", accessor: "Chassis_No" },
    { Header: "Engine No", accessor: "Engine_No" },
    { Header: "Year of Manufacture", accessor: "Year_Manufacture" },
    { Header: "Sub Model", accessor: "Sub_Model" },
    { Header: "Address1", accessor: "Address1" },
    { Header: "Customer City", accessor: "Cust_City" },
    { Header: "PinCode", accessor: "PinCode" },
    { Header: "MobileNo", accessor: "MobileNo" },
    { Header: "Policy Renewal Type", accessor: "Policy_Ren_Type" },
    { Header: "Policy Sub Type", accessor: "Policy_Sub_Type" },
   
    

];
const statusoptions = [
    { value: "2", label: "Pending" },
    { value: "1", label: "Assigned" },
]
const page = () => {
    const user = useCurrentUser();
    const { toast } = useToast();
    const [status, setStatus] = useState("1")
    const [tabledata, setTabledata] = useState([]);
    const [filter, setFilter] = useState([])
    const [FROMDATE, setCirrentdate] = useState(
        new Date(new Date().setMonth(new Date().getMonth() + 1))
            .toISOString()
            .substring(0, 10)
    );
    const [check, setCheck] = useState(true);
    const [selectedrowdata, setsellectedrowdata] = useState([]);
    const [TODATE, setOneMonthAgo] = useState(
        new Date(new Date().setMonth(new Date().getMonth() ))
            .toISOString()
            .substring(0, 10)
    );
    const [usersoptions, setUsersOptions] = useState([])
    const [users, setUsers] = useState(null)
    function filterData(dataArray, status) {
        if (status === '2') {
            // Filter where Cre_Code is null
            return dataArray.filter(item => item.CRE_NAME === null);
        } else if (status === '1') {
            // Filter where Cre_Code is not null
            return dataArray.filter(item => item.CRE_NAME !== null);
        }
    }
    useEffect(() => {
        fetchData();
    }, []);
    const fetchData = async () => {
        setFilter([])
        setTabledata([])
        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/insurance/fetchData`, {
                dateFrom: TODATE,
                dateto: FROMDATE,
                user_code: user?.id,
                branch: user?.branch,
                
            },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name:user?.name,
                    }
                }
            )
            
            setTabledata(response?.data)
            setFilter(filterData(response?.data, status))
            try {
                const result = await axios.get(`${process.env.NEXT_PUBLIC_URL}/insurance/findallCre`, {
                    headers: {
                        compcode: user?.Comp_Code,
                        name:user?.name,
                    },
                    params: {
                        branch: user?.branch
                    }
                })
                setUsersOptions(result.data.result)
            } catch (err) {
                console.log(err)
            }

        } catch (err) {
            console.log(err)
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

    const handleRowDoubleClick = (rowData: LoanDetails) => {
        console.log(rowData.SRNo, 's', usersoptions)

    };
    const handleselectchange = (name: string, value: number) => {
        setUsers(value);
    };
    function updateTableData(tableData, newData) {
        const updatedTableData = tableData.map(entry => {
            const updatedEntry = newData.find(newEntry => newEntry.SRNo === entry.SRNo);
            return updatedEntry ? updatedEntry : entry;
        });

        // Add any new entries that weren't in the original tableData
        newData.forEach(newEntry => {
            if (!updatedTableData.find(entry => entry.SRNo === newEntry.SRNo)) {
                updatedTableData.push(newEntry);
            }
        });

        return updatedTableData;
    }
    const handleapprove = async () => {
     
        setCheck(true)
        const UTDArray = selectedrowdata?.map(item => item.id);
        try {
            const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/insurance/addcrecode`, {
                SRNo: UTDArray,
                Cre_Code: users
            }, {
                headers: {
                    compcode: user?.Comp_Code,name:user?.name,
                }
            })
            toast({
                title: "Successfully Assign To CRE",
                variant: "default",
            });
            const data = updateTableData(tabledata, result.data)
            setTabledata(data)
            setFilter(filterData(data, status))


        } catch (err) {
            console.log(err)
            toast({
                title: "Error in Assigning",
                variant: "destructive",
            });
        }
        setsellectedrowdata([])
        setCheck(false)
    };
    const handleInputChange = (name, value) => {
        setStatus(value)
        setFilter(filterData(tabledata, value))
    }
    return (
        <div className="">
            <div className="rounded-t bg-white dark:bg-dark mb-0  py-1">
                <div className="flex items-center justify-start  px-2 md:col-span-3  ">
                    <div className="">
                        <FaUsers size={34} className="" title="Payroll" />
                    </div>
                    <h1 className="px-6 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                        Assign CRE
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
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <SelectSearch
                        selectedValue={status}
                        options={statusoptions}
                        title="Status"
                        name={"status"}
                        handleInputChange={handleInputChange}
                    />
                </div>
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <Button variant={"save"} className="mt-5" onClick={handleclick}>
                        show data
                    </Button>
                </div>
            </div>

<div className="font-bold  text-sm ml-3">
                TOTAL LEADS: {filter.length}
            </div>
            <div className="col-span-12 w-full items-center shadow dark:bg-primary dark:bg-opacity-10">
                <DataTable
                    columns={columns}
                    data={filter}
                    onRowDoubleClick={handleRowDoubleClick}
                    selectValue="SRNo"
                    setsellectedrowdata={setsellectedrowdata}
                    height="350px"
                    texta="Assign To CRE"
                    usersoptions={usersoptions}
                    users={users}
                    handleselectchange={handleselectchange}
                    check={check}
                    handleapprove={handleapprove}
                />


            </div>

        </div>
    );
};

export default page;
