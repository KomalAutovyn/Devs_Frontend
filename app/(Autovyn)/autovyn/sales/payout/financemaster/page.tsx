"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import Fselect from "@/components/atoms/Fselect";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import Acheckbox from "@/components/atoms/Checkbox";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";

const Payoutpendingdata = () => {
    const { formData, setFormData } = useFormData();
    const [amounts, setAmounts] = useState([]);
    const user = useCurrentUser();
    const [isClicked, setIsClicked] = useState(false);
    const [branches, setBranches] = useState([]);
    const [defaultAmount, setDefaultAmount] = useState(""); // State for default amount
    const [defaultUTD, setDefaultUTD] = useState(""); // State for default amount
    const [saveDis, setSaveDis] = useState(false)
    function getCurrentMonthFirstDate() {
        const today = new Date();
        const year = today.getFullYear();
        let month = today.getMonth() + 1;
        let day = 1; // First day of the current month

        // Ensure two-digit formatting for month and day
        if (month < 10) month = "0" + month;
        if (day < 10) day = "0" + day;

        return `${year}-${month}-${day}`;
    }


    function getCurrentDate() {
        const today = new Date();
        const year = today.getFullYear();
        let month = today.getMonth() + 1;
        let day = today.getDate(); // Current day of the month
        if (month < 10) month = 0 + month;
        if (day < 10) day = 0 + day;
        return `${year}-${month}-${day}`;
    }

    const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
    const currentDate = getCurrentDate();

    const [dates, setDates] = useState({
        DATE_FROM: firstDayOfCurrentMonth,  // First day of the current month
        DATE_TO: currentDate,  // Today's date
        ffin_code: null,
        Gst: null
    });

    const handleDateChange = (name: any, value: any) => {

        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    useEffect(() => {
        const fetchData = async () => {
            setIsClicked(true);
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
                    {
                        dateFrom: dates.DATE_FROM,
                        dateto: dates.DATE_TO,
                        multi_loc: user?.branch,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setFormData((prevData) => ({
                    ...prevData,
                    Financer: response.data.financer,
                    Branch: response.data.branch,
                    fintype: response.data.fintype,
                }));
                setIsClicked(false);
            } catch (err) {
                setIsClicked(false);
                console.log(err);
            }
        };

        if (formData.Financer.length === 0) {
            fetchData();
        }
    }, [formData.Financer]);

    useEffect(() => {
        const fetchBranches = async () => {
            setIsClicked(true);
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/payout/findallbranches`,
                    {
                        dateFrom: dates.DATE_FROM,
                        dateto: dates.DATE_TO,
                        multi_loc: user?.branch,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setBranches(response.data);
                setIsClicked(false);
            } catch (err) {
                setIsClicked(false);
                console.log(err);
            }
        };
        fetchBranches();
    }, []);

    const handleAmountChange = (code, event) => {
        const value = event.target.value;
        setAmounts((prev) => {
            const index = prev.findIndex((entry) => entry.godw_code == code);
            if (index !== -1) {
                // If the code is found, update the amount
                const updatedAmounts = [...prev];
                updatedAmounts[index].amount = value;
                return updatedAmounts;
            } else {
                // If the code is not found or the array is empty, add a new entry
                return [...prev, { godw_code: code, amount: value }];
            }
        });
    };

    const handleDefaultAmountChange = (event) => {
        setDefaultAmount(event.target.value);
    };

    const copyToAll = () => {
        if (!saveDis) {
            const updatedAmounts = branches.map((branch) => {
                // Find if an amount entry already exists for this branch
                const existingAmount = amounts.find(amt => amt.godw_code === branch.Godw_Code);
                // If an existing amount object is found, spread its properties and update the amount only
                return existingAmount
                    ? { ...existingAmount, amount: defaultAmount || existingAmount.amount }
                    : {
                        godw_code: branch.Godw_Code,
                        amount: defaultAmount, // Use defaultAmount if no existing amount is found
                        // Add other default properties or values here if needed
                    };
            });
            setAmounts(updatedAmounts);
        } else {
            const updatedAmounts = amounts.map((item) => ({
                ...item, // Spread all other properties of the item
                amount: defaultAmount // Override or set the 'amount' property
            }));
            setAmounts(updatedAmounts);
        }
    };



    const save = async () => {
        if (!dates.ffin_code || dates.ffin_code == '') {
            Swal.fire({
                icon: "warning",
                title: "Financer",
                text: "Please Select Financer",
            })
            return
        }
        if (!dates.DATE_FROM || dates.DATE_FROM == '' || !dates.DATE_TO || dates.DATE_TO == '') {
            Swal.fire({
                icon: "warning",
                title: "Financer",
                text: "Please Select ValidFrom And Valid To Date",
            })
            return
        }
        if (!defaultAmount || defaultAmount == '') {
            Swal.fire({
                icon: "warning",
                title: "Financer",
                text: "Please Enter default Payout Percentage",
            })
            return
        }
        const defaultObject = {
            Financer: dates.ffin_code,
            godw_code: 0,
            amount: defaultAmount, // Assuming defaultAmount is defined
            validfrom: dates.DATE_FROM, // Assuming dates.DATE_FROM is defined
            validTo: dates.DATE_TO, // Assuming dates.DATE_TO is defined
        }
        // Add the default object to the amounts array
        const updatedAmounts = [...amounts, defaultObject].map(item => ({
            ...item,  // Spread the existing properties of the item
            CREATED_BY: user?.name,
            Financer: dates.ffin_code,
            validfrom: dates.DATE_FROM,
            validTo: dates.DATE_TO,
            Gst: dates.Gst
        }));
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/payout/Savefinancer`,
                {
                    amounts: updatedAmounts
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setAmounts([])
            setDefaultAmount("")
            setDates({
                DATE_FROM: firstDayOfCurrentMonth,  // First day of the current month
                DATE_TO: currentDate,  // Today's date
                ffin_code: null,
            });
            setDefaultUTD("")
            setSaveDis(false)
            setIsClicked(false);
            Swal.fire({
                icon: "success",
                title: "Financer",
                text: "Data Saved Successfully",
            })
        } catch (err) {
            setIsClicked(false);
            console.log(err);
        }
    };
    const update = async () => {
        if (!dates.ffin_code || dates.ffin_code == '') {
            Swal.fire({
                icon: "warning",
                title: "Financer",
                text: "Please Select Financer",
            })
            return
        }
        if (!dates.DATE_FROM || dates.DATE_FROM == '' || !dates.DATE_TO || dates.DATE_TO == '') {
            Swal.fire({
                icon: "warning",
                title: "Financer",
                text: "Please Select ValidFrom And Valid To Date",
            })
            return
        }
        if (!defaultAmount || defaultAmount == '') {
            Swal.fire({
                icon: "warning",
                title: "Financer",
                text: "Please Enter default Payout Percentage",
            })
            return
        }
        const defaultObject = {
            Financer: dates.ffin_code,
            godw_code: 0,
            amount: defaultAmount, // Assuming defaultAmount is defined
            validfrom: dates.DATE_FROM, // Assuming dates.DATE_FROM is defined
            validTo: dates.DATE_TO, // Assuming dates.DATE_TO is defined

            UTD: defaultUTD
        }
        // Add the default object to the amounts array
        const updatedAmounts = [...amounts, defaultObject];
        updatedAmounts.map(item => {
            item.CREATED_BY = user?.name;  // Assign CREATED_BY with user name
            item.Gst = dates.Gst;          // Assign Gst with dates.Gst
            return item;                   // Ensure the new object is returned in the map function
        });
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/payout/Updatefinancer`,
                {
                    amounts: updatedAmounts,
                    defaultObject: defaultObject
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setIsClicked(false);
            Swal.fire({
                icon: "success",
                title: "Financer",
                text: "Data Updated Successfully",
            })
            setAmounts([])
            setDefaultAmount("")
            setDates({
                DATE_FROM: firstDayOfCurrentMonth,  // First day of the current month
                DATE_TO: currentDate,  // Today's date
                ffin_code: null,
            });
            setDefaultUTD("")
            setSaveDis(false)

        } catch (err) {
            setIsClicked(false);
            console.log(err);
        }
    };
    useEffect(() => {
        const fetchBranches = async () => {
            setAmounts([])
            setDefaultAmount("")
            setDates((prevData) => ({
                ...prevData,
                DATE_FROM: firstDayOfCurrentMonth,  // First day of the current month
                DATE_TO: currentDate,  // Today's date
            }));
            setDefaultUTD("")
            setSaveDis(false)
            setIsClicked(true);
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/payout/findMasterdata`,
                    {
                        ffin_code: dates.ffin_code
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                if (response.data.result.length > 0) {
                    setDefaultAmount(response.data.default.amount)
                    setAmounts(response.data.result)
                    setDates((prevData) => ({
                        ...prevData,
                        DATE_FROM: response.data.result[0].validfrom,
                        DATE_TO: response.data.result[0].validTo,
                        Gst: response.data.result[0].Gst
                    }));
                    setDefaultUTD(response.data.default.utd)
                    setSaveDis(true)
                    Swal.fire({
                        icon: "success",
                        title: "Financer",
                        text: "Data Fetch Successfull",
                    });

                }
                setIsClicked(false);
            } catch (err) {
                setIsClicked(false);
                console.log(err);
            }
        };
        fetchBranches();
    }, [dates.ffin_code])

    return (
        <div>
            <div className="md:col-span-12 gap-2"></div>
            <div className="grid grid-cols-12 gap-3 pb-4 rounded-lg">
                <div className="col-span-12 lg:col-span-4 shadow-signUp dark:bg-primary dark:bg-opacity-10 p-2 rounded">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                                Financer Master
                            </div>
                            {/* <button onClick={() => console.log(dates)}>click</button> */}
                        </div>
                    </div>
                    <Fselect
                        initialValue={dates.ffin_code}
                        name={"ffin_code"}
                        option={formData.Financer}
                        handleInputChange={handleDateChange}
                        title="Select Financer"
                        errorMsg={!formData.Financer.length ? "No options Found" : ""}
                    />
                    <div className="md:col-span-2">
                        <AinputDate
                            title="Valid From"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <AinputDate
                            title="Valid Upto"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="lg:col-span-3 col-span-12 mt-5">
                        <Acheckbox
                            name={"Gst"}
                            label={"GST INCLUDED"}
                            value={dates.Gst}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="md:col-span-2">
                        {!saveDis ? <Button
                            className="px-4 py-2.5 rounded-md w-full mt-2"
                            variant={"update"}
                            onClick={save}
                        >
                            Save Financer
                        </Button> : <Button
                            className="px-4 py-2.5 rounded-md w-full mt-2"
                            variant={"update"}
                            onClick={update}
                        >
                            Update Financer
                        </Button>}

                    </div>
                </div>
                <div className="col-span-12 lg:col-span-8 shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-0.5 mt-2">
                        <div className="grid grid-cols-12 items-center">
                            <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase col-span-6">
                                Branches
                            </div>
                            <div className="flex justify-between col-span-6 gap-x-2">
                                <input
                                    className="flex h-9 mb-1 w-full lg:col-span-6 rounded-md dark:bg-input bg-off px-3 py-1 text-sm shadow-sm"
                                    type="number"
                                    placeholder="Enter Default Percentage"
                                    value={defaultAmount}
                                    onChange={handleDefaultAmountChange}
                                />
                                <Button
                                    className="px-4 py-2 rounded-md"
                                    variant={"print"}
                                    onClick={copyToAll}
                                >
                                    Add to All Branches
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div className="p-2">
                        <div className="h-[550px] overflow-y-scroll">
                            {branches.map((branch) => (
                                <div
                                    key={branch.Godw_Code}
                                    className="mb-2 grid grid-cols-12 items-center"
                                >
                                    <label className="text-ellipsis whitespace-nowrap lg:col-span-6">
                                        {branch.Godw_Code} - {branch.Godw_Name}
                                    </label>
                                    <input
                                        className="flex h-9 mb-1 text-start w-full lg:col-span-6 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                                        type="number"
                                        value={amounts.find(amount => amount.godw_code == branch.Godw_Code)?.amount || ''}
                                        onChange={(e) => handleAmountChange(branch.Godw_Code, e)}
                                        placeholder="Enter Default Percentage"
                                    />
                                    <hr className="col-span-12 text-body-color" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <HashloaderComponent isLoading={isClicked} />
            </div>
        </div>
    );
};

export default Payoutpendingdata;
