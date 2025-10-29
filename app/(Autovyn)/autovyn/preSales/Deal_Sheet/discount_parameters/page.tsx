"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselect";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import Acheckbox from "@/components/atoms/Checkbox";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
import SelectSearch from "@/components/atoms/Select";

const Payoutpendingdata = () => {
    const [amounts, setAmounts] = useState([]);
    const user = useCurrentUser();
    const [isClicked, setIsClicked] = useState(false);
    const [location, setLocation] = useState([])
    const [branches, setBranches] = useState([
        { name: 'MGA_Amount', value: 1 },
        { name: 'Loan_Amount', value: 2 },
        { name: 'RTO_Amount', value: 3 },
        { name: 'EW_Amount', value: 4 },
        { name: 'Ccp_Amount', value: 5 },
        { name: 'MCP_Amount', value: 6 },
        { name: 'VAS_Amount', value: 7 },
        { name: 'Insurance_Amount', value: 9 },
    ]);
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
                setLocation(response.data.branch)
                setIsClicked(false);
            } catch (err) {
                setIsClicked(false);
                console.log(err);
            }
        };
        fetchData();
    }, [])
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

    const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
    const currentDate = getCurrentDate();

    const [dates, setDates] = useState({
        DATE_FROM: firstDayOfCurrentMonth,  // First day of the current month
        DATE_TO: currentDate,  // Today's date
        ffin_code: null,
        Gst: null,
        Branch: user?.Branch?.toString()

    });

    const handleDateChange = (name: any, value: any) => {

        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const handleAmountChange = (name, event) => {
        const amount = event.target.value; // Get the input value
        setAmounts((prev) => {
            const index = prev.findIndex((entry) => entry.name === name); // Find by name
            if (index !== -1) {
                // If the branch name exists, update its amount
                const updatedAmounts = [...prev];
                updatedAmounts[index].amount = amount;
                return updatedAmounts;
            } else {
                // If not found, add a new entry
                return [...prev, { name, amount }];
            }
        });
    };


    const save = async () => {
        if (!dates.Branch || dates.Branch == '') {
            Swal.fire({
                icon: "warning",
                title: "Branch",
                text: "Please Select Branch",
            })
            return
        }
        const updatedAmounts = [...amounts].map(item => ({
            ...item,  // Spread the existing properties of the item
            CREATED_BY: user?.name,
            validfrom: dates.DATE_FROM,
            validTo: dates.DATE_TO,
            Branch: dates.Branch
        }));
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Dealsheet/SaveParameter`,
                {
                    amounts: updatedAmounts,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setAmounts([])
            setDates({
                DATE_FROM: firstDayOfCurrentMonth,  // First day of the current month
                DATE_TO: currentDate,  // Today's date
                ffin_code: null,
                Branch: user?.branch
            });
            setDefaultUTD("")
            setSaveDis(false)
            setIsClicked(false);
            Swal.fire({
                icon: "success",
                title: "Parameters",
                text: "Data Saved Successfully",
            })
        } catch (err) {
            setIsClicked(false);
            console.log(err);
        }
    };
    const update = async () => {
        if (!dates.Branch || dates.Branch == '') {
            Swal.fire({
                icon: "warning",
                title: "Branch",
                text: "Please Select Branch",
            })
            return
        }
        const updatedAmounts = [...amounts].map(item => ({
            ...item,  // Spread the existing properties of the item
            CREATED_BY: user?.name,
            validfrom: dates.DATE_FROM,
            validTo: dates.DATE_TO,
        }));
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/DealSheet/UpdateParameter`,
                {
                    amounts: updatedAmounts,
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
                title: "Parameters",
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
            setDefaultUTD("")
            setSaveDis(false)
            setIsClicked(true);
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/DealSheet/findMasterdata`,
                    {
                        validfrom: dates.DATE_FROM,
                        validTo: dates.DATE_TO,
                        Branch: dates.Branch

                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                if (response.data.result.length > 0) {
                    setAmounts(response.data.result)
                    setDates((prevData) => ({
                        ...prevData,
                        DATE_FROM: response.data.result[0].validfrom,
                        DATE_TO: response.data.result[0].validTo,
                    }));
                    setSaveDis(true)
                    Swal.fire({
                        icon: "success",
                        title: "Parameters",
                        text: "Data Fetch Successfull",
                    });

                }
                setIsClicked(false);
            } catch (err) {
                setIsClicked(false);
                console.log(err);
            }
        };
        if (dates.Branch && dates.Branch != '') {
            fetchBranches();
        }
    }, [dates.Branch])

    return (
        <div className="grid grid-cols-12 gap-3 w-full rounded-lg">
            <div className="col-span-12 lg:col-span-8 shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded p-2">
                <div className="rounded-t bg-white dark:bg-dark px-6 py-0.5 mt-2">
                    <div className=" items-center w-full">
                        <div className="px-1 font-semibold text-base w-full lg:text-xl text-pretty uppercase col-span-6 py-2 whitespace-nowrap text-ellipsis">
                            Discount  Parameters
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12  w-full space-x-2">
                    <div className="col-span-12  xl:col-span-6"></div>
                    <div className="col-span-12  xl:col-span-3">
                        <SelectSearch
                            selectedValue={dates.Branch}
                            title={"Branch"}
                            name={"Branch"}
                            options={location}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-3 flex gap-x-2 mx-2">
                        <AinputDate
                            title="Valid From"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                        <AinputDate
                            title="Valid Upto"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                </div>
                <hr className="p-2 text-body-color mt-2" />
                <div className="p-2">
                    {branches.map((branch, index) => (
                        <div
                            key={branch.name} // Use name as the unique key
                            className="mb-2 grid grid-cols-12 items-center"
                        >
                            <label className="text-ellipsis whitespace-nowrap col-span-6">
                                {index + 1}. - {branch.name}
                            </label>
                            <input
                                className="flex h-9 mb-1 text-start w-full col-span-6 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                                type="number"
                                value={amounts.find(amount => amount.name == branch.name)?.amount || ''}
                                onChange={(e) => handleAmountChange(branch.name, e)}
                                placeholder="Enter Percentage"
                            />
                            <hr className="col-span-12 text-body-color" />
                        </div>
                    ))}

                </div>
                <div className="col-span-12  xl:col-span-2  gap-x-6 flex ">
                    {!saveDis ? <Button
                        className="px-4 py-2.5 rounded-md w-full uppercase"
                        variant={"update"}
                        onClick={save}
                    >
                        Save
                    </Button> : <Button
                        className="px-4 py-2.5 rounded-md w-full  uppercase"
                        variant={"update"}
                        onClick={update}
                    >
                        Update
                    </Button>}

                </div>
            </div>
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
};

export default Payoutpendingdata;
