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
import HashloaderComponent from '@/components/Templates/hashloader';



const App = () => {
    const user = useCurrentUser();
    const [fatchdata, setFatchdata] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const {formData,setFormData}=useFormData()
     


    const coloum = [
        { Header: "Employee NO.", accessor: "Emp_Code" },
        { Header: "Employee name", accessor: "Emp_Name" },
        { Header: "mobile", accessor: "Mobile_no" },
        { Header: "Designation", accessor: "Designation" },
        { Header: "Department", accessor: "Department_label" },
        { Header: "joining date", accessor: "Joining_Date" },
        { Header: "left date", accessor: "Left_Date" },
        { Header: "reason", accessor: "Emp_Reason" },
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
                `${process.env.NEXT_PUBLIC_URL}/Emp_Exit/getExitempforhod`,
                {
                    Loc_Code: user?.branch
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log('Fetched  Data:', response);
            setFatchdata(response.data.Result)

        } catch (error) {
            console.log("Error fetching ledger data:", error.response?.data || error.message);
        }
    };

    
    const router =useRouter()
    const onRowDoubleClick = (row:any)=>{
        setFormData({ ...row, flag: true });
        console.log(row,"rowData");
        setIsLoading(true)
        router.push("/autovyn/payroll/Employee_Exit_Process/HOD_approval")
        flag:1
        setIsLoading(false)
    }
    const  NewEmployeeExit =()=>{
        router.push("/autovyn/payroll/Employee_Exit_Process/Employee_Exit_by_HOD")
        setFormData({})
    
    }

    return (
        <>
           <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex">
                        <FaUsers size={34} className="mt-1" title="Payroll" />
                        <MediumTitle text=" HOD View" />
                    </div>
                    <div className="flex justify-between gap-x-2">
                        <Button className="mr-1 mt-1" variant={"save"} onClick={NewEmployeeExit}>Employee Exit By HOD</Button>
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
            <HashloaderComponent isLoading={isLoading} />
        </>
    );
};

export default App;

