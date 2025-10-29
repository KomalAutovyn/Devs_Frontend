"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import DataTable from '@/components/Templates/reactTable';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useFormData } from "../Context/FormDataContext";
import { useRouter } from 'next/navigation';
import { FaUsers } from 'react-icons/fa';
import MediumTitle from '@/components/atoms/MediumTitle';



const App = () => {
    const user = useCurrentUser();
    const [fatchdata, setFatchdata] = useState([]);
    const {formData,setFormData}=useFormData()

    const formatDate = (dateTime:any) => {
        const date = new Date(dateTime);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };
     


    const coloum = [

        { Header: "Employee NO.", accessor: "Emp_Code" },
        { Header: "Employee name", accessor: "Emp_Name" },
        { Header: "mobile", accessor: "Mobile_no" },
        { Header: "Designation", accessor: "Designation" },
        { Header: "Department", accessor: "Department_label" },
        { Header: "joining date", accessor: "Joining_Date" },
        { Header: "left date", accessor: "Left_Date" },
        { Header: " Employee reason", accessor: "Emp_Reason" },
        { Header: "Hod reason", accessor: "HOD_Reason" },
        { Header: "Employee Feedback", accessor: "Exit_Feedback" },
        { Header: "Notice Period", accessor: "Notice_Period" },
    ]

    useEffect(() => {
        fetchLedgerData();
    }, []);

    const fetchLedgerData = async () => {
        console.log("Fetching ledger data");
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/GetHrViewData`,
                {
                    Loc_Code: user?.branch
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log('Fetched  Data:', response.data);
            setFatchdata(response.data.Result)

        } catch (error) {
            console.log("Error fetching ledger data:", error.response?.data || error.message);
        }
    };
    const router =useRouter()
    const onRowDoubleClick = (row:any)=>{
        const formattedRow = {
            ...row,
            HOD_Left_Date: formatDate(row.HOD_Left_Date) 
        };
        setFormData(formattedRow);
        console.log(formattedRow, "rowData with formatted date");
        router.push("/autovyn/payroll/Employee_Exit_Process/Employee_Exit_By_HR");
    }

    const  NewEmployeeExit =()=>{
        router.push("/autovyn/payroll/Employee_Exit_Process/New_Employee_Exit_(HR)")
    }

    return (
        <>
             <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex">
                        <FaUsers size={34} className="mt-1" title="Payroll" />
                        <MediumTitle text="HR View" />
                    </div>
                    <div className="flex justify-between gap-x-2">
                         <Button className="mr-1 mt-1" variant={"save"} onClick={NewEmployeeExit}>Employee Exit By HR</Button>
                        <Button variant={"print"} className="mr-1 mt-1" onClick={() => window.history.back()}>
                            Back
                        </Button>

                    </div>
                </div>
            </div>
            <div className='grid grid-cols-12'>
                <div className='col-span-12'>
                    <DataTable
                        columns={coloum}
                        data={fatchdata}
                        onRowDoubleClick={onRowDoubleClick}
                        filterPosition="FilterData"
                            numericFilterColumns={[]}
                    ></DataTable>
                </div>
            </div>

        </>
    );
};

export default App;

