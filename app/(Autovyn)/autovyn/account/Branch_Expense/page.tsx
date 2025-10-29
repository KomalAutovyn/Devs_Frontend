"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Input } from "@/components/ui/input";
import Ainput from '@/components/atoms/Input';
import Eselect from '@/components/atoms/Eselect';
import Swal from 'sweetalert2';

const transformData = (branch, ladger) => {
    return branch.flatMap(col =>
        ladger.map(row => ({
            Exp_Ledg_Code: row.ledg_code,
            Br_code: col.code,
            Exp_Amt: ''
        }))
    );
};


function showSideAlert(message, type) {
    const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 5000,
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


const App = () => {
    const user = useCurrentUser();




    const ladger = [
        { ledg_code: 1, ledg_name: 'Manpower Expense' },
        { ledg_code: 2, ledg_name: 'Other Expense' }
    ];

    const months = [
        { label: "January", value: "1" },
        { label: "February", value: "2" },
        { label: "March", value: "3" },
        { label: "April", value: "4" },
        { label: "May", value: "5" },
        { label: "June", value: "6" },
        { label: "July", value: "7" },
        { label: "August", value: "8" },
        { label: "September", value: "9" },
        { label: "October", value: "10" },
        { label: "November", value: "11" },
        { label: "December", value: "12" }
    ];

    const years = [
        { label: "2024", value: "2024" },
        { label: "2025", value: "2025" },
        { label: "2026", value: "2026" },
        { label: "2027", value: "2027" },
        { label: "2028", value: "2028" },

    ];


    const [branch, setBranch] = useState([]);
    const [data, setData] = useState([]);
    const [monthyear, setMonthyear] = useState({
        Month:"",Year:"",TRAN_ID:null
    })
    const [flag,setFlag]=useState(true)
   


    const handleInputChange = (name: any, value: any) => {
        setMonthyear((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    useEffect(() => {
        const fetchLedgerData = async () => {
            // console.log("Fetching ledger data");
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/expense_allocation/expenseledger`,
                    {},
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );

                setBranch(response.data.Result.Branch);
                // getdata(response.data.Result.Ledgre, response.data.Result.Branch);
            } catch (error) {
                console.log("Error fetching ledger data:", error.response?.data || error.message);
            }
        };
        fetchLedgerData();
    }, [user?.Comp_Code]);


    useEffect(() => {
        if (branch.length) {
            setData(transformData(branch, ladger));
        }
    }, [branch]);


    const handleChange = (Exp_Ledg_Code, Br_code, value) => {
        if(!monthyear?.Month && !monthyear.Year){
            showSideAlert("Month and Year is mandatory. Please fill it out.", "warning");
            return;
        }
        
        setData(data.map(item =>
            item.Exp_Ledg_Code === Exp_Ledg_Code && item.Br_code === Br_code
                ? { ...item, Exp_Amt: value } // Store whatever value is input
                : item
        ));
    };

    const getCellValue = (Exp_Ledg_Code, Br_code) => {
        const item = data.find(d => d.Exp_Ledg_Code === Exp_Ledg_Code && d.Br_code === Br_code);
        return item ? item.Exp_Amt : '';
    };

    const submitdata = async () => {
        // console.log(monthyear, "data");
        if (!monthyear.Month) {
            showSideAlert("Month is mandatory. Please fill it out.", "warning");
            return;
          }else if (!monthyear.Year) {
            showSideAlert("Year is mandatory. Please fill it out.", "warning");
            return;
        }
        const data1 = data.filter(item => item.Exp_Amt !== "" && item.Exp_Amt != null);

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/expense_allocation/Brexpsubmit`,
                {
                    month:monthyear.Month,
                    year:monthyear.Year,
                    data1: data1,
                    user_code: user?.EMPCODE
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data Save successfully.",
            });
            setData([])
            setMonthyear({Month:"",Year:"",TRAN_ID:null} )
            setFlag(true)
            // console.log(response, "Data saved successfully.");
        } catch (error) {
            console.log("Error saving data:", error.response?.data || error.message);
        }
    };




    const submitdataupdate = async () => {
        // console.log(monthyear, "data");
        const data1 = data.filter(item => item.Exp_Amt !== "" && item.Exp_Amt != null);
        // console.log(data1, "data");
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/expense_allocation/Brexpupdate`,
                {
                    TRAN_ID:monthyear.TRAN_ID,
                    month:monthyear.Month,
                    year:monthyear.Year,
                    data1: data1,
                    user_code: user?.EMPCODE
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Data Save successfully.",
            });
          setData([])
          setMonthyear({Month:"",Year:"",TRAN_ID:null})
          setFlag(true)
            // console.log(response, "Data update successfully.");
        } catch (error) {
            Swal.fire({
                icon: "warning",
                title: "Warning!",
                text: "Please Enter a valid Expense.",
            });
            console.log("Error saving data:", error.response?.data || error.message);
        }
    };



    useEffect(()=>{
        if(monthyear.Year  && monthyear.Month){
        getdata(branch,ladger) 
        }
    },[monthyear.Year,monthyear.Month])

    const getdata = async (branch,ladger) => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/expense_allocation/BrExpData`,
                {
                    month:monthyear?.Month,
                    year:monthyear?.Year,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response,"responce")
            console.log(response?.data?.Result?.length,"length")
        

            if(response?.data?.Result?.length>0 ){
                setFlag(false)
             }else{
                setFlag(true)
             }
         if(response.data.Result[0]){
            setMonthyear((prevData) => ({
                ...prevData,
                TRAN_ID: response?.data?.Result[0].TRAN_ID,
            }));
         }
            const fetchedData = response.data.Result;
            // console.log('Fetched Data:', fetchedData);
            const dataMap = new Map();
            fetchedData.forEach(item => {
                dataMap.set(`${item.Exp_Ledg_Code}-${item.Br_code}`, item.Exp_Amt);
            });
            const newData = transformData(branch,ladger).map(item => ({
                ...item,
                Exp_Amt: dataMap.get(`${item.Exp_Ledg_Code}-${item.Br_code}`) || ''
            }));
            // console.log(newData, "newdata");
            setData(newData);
        } catch (error) {
            console.log("Error fetching data:", error.response?.data || error.message);
        }
    };


    const save=()=>{
        if(flag==true){
            submitdata()
        }else if(flag==false){
            submitdataupdate()
        }
    }

    const refresh=()=>{
               setData([])
          setMonthyear({Month:"",Year:"",TRAN_ID:null})
    }


    

 
    return (
        <>
            <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                        Branch Expense (Monthly)
                    </div>
                    <div>
                    <Button className="mr-1 mt-1" variant={"update"} onClick={save}>save</Button>
                    <Button className="mr-1 mt-1" variant={"save"} onClick={refresh}>refresh</Button>
                    <Button className="mr-1 mt-1" variant={"print"} onClick={()=>{history.back()}}>Back</Button>
                    {/* <Button className="mr-1 mt-1" variant={"save"} onClick={() => { console.log(flag,monthyear,data, "data") }}>Check</Button> */}
                    {/* <Button className="mr-1 mt-1" variant={"save"} onClick={() => { console.log(monthyear,data, "data") }}>Check</Button>  */}
                        {/* <Button className="mr-1 mt-1" variant={"update"} onClick={submitdata}>Submit</Button>
                        <Button className="mr-1 mt-1" variant={"update"} onClick={submitdataupdate}>update</Button>
                        <Button className="mr-1 mt-1" variant={"save"} onClick={() => { console.log(monthyear,data, "data") }}>Check</Button> */}
                    </div>
                </div>
            </div>
            <div className='grid  mt-1 rounded shadow dark:bg-dark grid-cols-12 gap-2 p-2  '>
                <div className='lg:col-span-3 md:col-span-4 col-span-12'>
                    <Eselect className="" h={"9"}
                        title='Month'
                        name={"Month"}
                        handleInputChange={handleInputChange}
                        initialValue={monthyear}
                        option={months}
                    />
                </div>
                <div className='lg:col-span-3 md:col-span-4 col-span-12 mb-2' >
                    <Eselect className="" h={"9"}
                        title='Year'
                        option={years}
                        name={"Year"}
                        handleInputChange={handleInputChange}
                        initialValue={monthyear} />
                </div>
            </div>
            <div className='mt-2 overflow-y-scroll overflow-x-scroll h-[440px] pl-2 pb-2 pr-2 shadow'>
                <table
                    className='w-full'
                    border="2"
                    style={{ borderCollapse: 'collapse', width: '100%' }}
                >
                    <thead
                        className="border-b  border-body-color h-6 bg-body-color   dark:bg-dark text-black dark:text-white"
                        style={{
                            position: "sticky",
                            top: 0,
                            zIndex: 1,
                        }}
                    >
                        <tr className='py-2'>
                            <th className='lg:w-[367px] md:w-[367px] ' style={{ border: '1px solid black' }}>Branch</th>
                            {ladger.map(item => (
                                <th className='py-2 text-base font-bold text-ellipsis whitespace-nowrap' key={item.ledg_code} style={{ border: '1px solid black' }}>{item.ledg_name}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className=''>
                        {branch.map(col => (
                            <tr key={col.code}>
                                <td className='bg-body-color  text-sm font-bold text-center px-1  dark:bg-dark  whitespace-nowrap overflow-hidden text-ellipsis text-black dark:text-white' style={{ border: '1px solid black' }}>
                                    {col.name} 
                                </td>
                                {ladger.map(item => (
                                    <td key={item.ledg_code} style={{ border: '1px solid black' }}>
                                        <Input
                                        
                                            type="text" // Changed to text to allow any input
                                            className='w-full text-right px-2 h-9 bg-white dark:bg-input text-black dark:text-white'
                                            value={getCellValue(item.ledg_code, col.code)}
                                            onChange={(e) => handleChange(item.ledg_code, col.code, e.target.value)}
                                            style={{ border: 'none' }}
                                        />
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </>
    );
};

export default App;
