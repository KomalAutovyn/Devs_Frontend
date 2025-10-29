"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

const transformData = (header, ladger) => {
    return ladger.flatMap(row =>
        header.map(col => ({
            Exp_Ledg_Code: row.ledg_code,
            Br_code: col.code,
            Exp_perc: ''
        }))
    );
};

const App = () => {
    const user = useCurrentUser();
    const [branch, setBranch] = useState([]);
    const [ladger, setLadger] = useState([]);
    const [data, setData] = useState([]);
    const [fatchdata, setFatchdata] = useState([]);


    useEffect(() => {
        const fetchLedgerData = async () => {
            console.log("Fetching ledger data");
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
             
                setLadger(response.data.Result.Ledgre);
                setBranch(response.data.Result.Branch);
                getdata(response.data.Result.Ledgre,response.data.Result.Branch)
            } catch (error) {
                console.log("Error fetching ledger data:", error.response?.data || error.message);
            }
        };

        fetchLedgerData();
    }, [user?.Comp_Code]);


    useEffect(() => {
        if (branch.length && ladger.length) {
            setData(transformData(branch, ladger));
        }
    }, [branch, ladger]);



    const handleChange = (Exp_Ledg_Code, Br_code, value) => {
        // console.log('Handling Change:', Exp_Ledg_Code, Br_code, value);
        if (value === '') {
            const newData = data.map(item =>
                item.Exp_Ledg_Code === Exp_Ledg_Code && item.Br_code === Br_code
                    ? { ...item, Exp_perc:'' }
                    : item
            );
            setData(newData);
            return; // Exit early
        }
    
        const numericValue = parseFloat(value);
      
        if (numericValue > 0 && numericValue <= 100) {
            const newData = data.map(item =>
                item.Exp_Ledg_Code === Exp_Ledg_Code && item.Br_code === Br_code
                    ? { ...item, Exp_perc: numericValue }
                    : item
            );
            setData(newData);
        } else {
            console.warn("Value must be greater than 0 and less than or equal to 100");
        }
    };
    


    const getCellValue = (Exp_Ledg_Code, Br_code) => {
        const item = data.find(d => d.Exp_Ledg_Code === Exp_Ledg_Code && d.Br_code === Br_code);
        return item ? item?.Exp_perc : '';
    };



    const savedata = async () => {
        console.log(data,"data")
        const data1 = data.filter(item => item.Exp_perc !== "" && item.Exp_perc != null);

        try {
        const a=    await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/expense_allocation/updateexpense`,
                {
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
                text: "Data Submit successfully.",
            });
            console.log(a,"aaaaaaaaa")
        } catch (error) {
            console.log("Error saving data:", error.response?.data || error.message);
        }
    };


    const getdata = async (a,b) => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/expense_allocation/ExpAllotdata`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            const fetchedData = response.data.Result;
            console.log('Fetched Data:', fetchedData);
            const dataMap = new Map();
            fetchedData.forEach(item => {
                dataMap.set(`${item.Exp_Ledg_Code}-${item.Br_code}`, item.Exp_perc);
            });
            const newData = transformData(b, a).map(item => ({
                ...item,
                Exp_perc: dataMap.get(`${item.Exp_Ledg_Code}-${item.Br_code}`) || ''
            }));
            console.log(newData,"newdata")
            setFatchdata(fetchedData);
            setData(newData);
        } catch (error) {
            console.log("Error fetching data:", error.response?.data || error.message);
        }
    };

 


    return (
        <>
            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                        Expense Allocation
                    </div>
                    <div>
                        <Button className="mr-1 mt-1" variant={"update"} onClick={savedata}>submit</Button>
                        <Button className="mr-1 mt-1" variant={"print"} onClick={()=>{history.back()}}>back</Button>
                        {/* <Button className="mr-1 mt-1" variant={"save"} onClick={AssetApi}>check</Button> */}
                    </div>
                </div>
            </div>
            <div className='mt-2  overflow-y-scroll h-[500px]'>
                <table className='' border="2" style={{ borderCollapse: 'collapse' }}>
                    <thead className="border-b border-body-color  h-6   dark:bg-dark   bg-grey    text-black dark:text-white"
                        style={{
                            position: "sticky",
                            top: 0,
                            zIndex: 1,
                        }}>
                        <tr className='py-2 '>
                            <th style={{ border: '1px solid black' }}>Expense Name</th>
                            {branch.map(col => (
                                <th className='py-2 px-2 min-w-40' key={col.code} style={{ border: '1px solid black' }}>{col.name}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {ladger.map(item => (
                            <tr key={item.ledg_code}>
                                <td className='text-sm px-1 bg-grey dark:bg-dark  font-semibold whitespace-nowrap overflow-hidden text-ellipsis  text-black dark:text-white' style={{ border: '1px solid black' }}>
                                    {item.ledg_name}
                                </td>
                                {branch.map(col => (
                                    <td key={col.code} className='border-1' style={{ border: '1px solid black' }}>
                                        <input
                                            type="number" // Use number type for better validation support
                                            className='w-full min-w-20 bg-white dark:bg-input text-black dark:text-white'
                                            value={getCellValue(item.ledg_code, col.code)}
                                            onChange={(e) => handleChange(item.ledg_code, col.code, e.target.value)}
                                            style={{ border: 'none' }} // Remove the border from input to avoid double borders
                                            min="0.01" // Restrict the minimum value to slightly above zero
                                            max="100" // Restrict the maximum value
                                            step="0.01" // Optional: Allows for decimal values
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

