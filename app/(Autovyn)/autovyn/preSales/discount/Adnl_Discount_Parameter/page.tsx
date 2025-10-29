"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import AinputDate from "@/components/atoms/dateInput";
import SelectSearch from "@/components/atoms/Select";
import { FaClipboardCheck } from "react-icons/fa";
import Ainput from "@/components/atoms/Input";

const Payoutpendingdata = () => {
    const [amounts, setAmounts] = useState([]);
    const user = useCurrentUser();
    const [isClicked, setIsClicked] = useState(false);
    const [location, setLocation] = useState([])
    const [branches, setBranches] = useState([

    ]);
    useEffect(() => {
        const fetchData = async () => {
            setIsClicked(true);
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/dashboards/Predata`,
                    {
                        dateFrom: dates.DATE_FROM,
                        dateto: dates.DATE_TO,
                        branch: user?.branch,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setLocation(response.data.Locations)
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
    const handleAmountChange = (branch, event) => {
        const amount = event.target.value; // Get the input value
        setBranches((prev) => {
            const index = prev.findIndex((entry) => entry.value == branch.value); // Find by name
            if (index !== -1) {
                // If the branch name exists, update its amount
                const updatedAmounts = [...prev];
                updatedAmounts[index].amount = amount;
                return updatedAmounts;
            }
        })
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

        const updatedAmounts = [...branches].map(item => ({
            ...item,  // Spread the existing properties of the item
            CREATED_BY: user?.name,
            validfrom: dates.DATE_FROM,
            validTo: dates.DATE_TO,
            Branch: dates.Branch
        }));
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/findadnldiscountsave`,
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
        const updatedAmounts = [...branches].map(item => ({
            ...item,  // Spread the existing properties of the item
            CREATED_BY: user?.name,
            validfrom: dates.DATE_FROM,
            validTo: dates.DATE_TO,
            Branch: dates.Branch
        }));
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/findadnldiscountupdate`,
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

    const fetchBranches = async () => {
        setAmounts([])
        setDefaultAmount("")
        setDefaultUTD("")
        setSaveDis(false)
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/findadnldiscount`,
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
            setBranches(response.data)
            if (response.data[0].UTD) {
                setSaveDis(true)
            }
            Swal.fire({
                icon: "success",
                title: "Parameters",
                text: "Data Fetch Successfull",
            });
            console.log(response.data[0])
            setDates((prevData) => ({
                ...prevData,
                DATE_FROM: response.data[0].validfrom,
                DATE_TO: response.data[0].validTo,
            }));
            setIsClicked(false);
        } catch (err) {
            setIsClicked(false);
            console.log(err);
        }
    };


    return (
        <div className="grid grid-cols-12 gap-3 w-full rounded-lg">
            <div className="col-span-12 lg:col-span-8 shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded p-2">
                <div className="rounded-t bg-white dark:bg-dark px-6 py-0.5 mt-2">
                <div className=" items-center w-full justify-between flex">
                        <div className="px-1 flex gap-x-2 font-semibold text-base w-full lg:text-xl text-pretty uppercase col-span-6 py-2 whitespace-nowrap text-ellipsis">
                            <FaClipboardCheck size={30} className="" title="Presale" />
                            Discount  Parameters
                        </div>
                        <div className="flex gap-x-2">
                            {!saveDis ? <Button
                                className="px-4 py-2.5 rounded-md w-full"
                                variant={"update"}
                                onClick={save}
                            >
                                Save
                            </Button> : <Button
                                className="px-4 py-2.5 rounded-md w-full "
                                variant={"update"}
                                onClick={update}
                            >
                                Update
                            </Button>}

                            <Button variant={"print"} onClick={() => window.history.back()}>
                                Back
                            </Button>

                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-12  w-full space-x-2">
                    <div className="col-span-12  xl:col-span-6 items-center justify-center text-xl font-bold mt-4">
                       Set Model Wise Maximum Additonal Discount Allowed
                    </div>
                    <div className="col-span-12  xl:col-span-3">
                        {/* <FselectMulti
                            initialValue={dates.Branch?.toString()}
                            name={"Branch"}
                            option={location}
                            handleInputChange={handleDateChange}
                            title="Branch"
                            errorMsg={!Location.length ? "No options Found" : ""}
                            isMulti={true}
                            setFirst={true}
                        /> */}


                        <SelectSearch
                            selectedValue={dates.Branch}
                            title={"Branch"}
                            name={"Branch"}
                            options={location}
                            handleInputChange={handleDateChange}
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-3 flex gap-x-2 mx-2">
                        <Ainput
                            title="Valid From"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleDateChange}
                        />
                        <Ainput
                            title="Valid Upto"
                            type="date"
                            name="DATE_TO"
                            value={dates.DATE_TO}
                            handleInputChange={handleDateChange}
                        />
                        <Button onClick={fetchBranches} variant={"save"} className="mt-6">
                            Show
                        </Button>
                    </div>
                </div>
                <hr className="p-2 text-body-color mt-2" />
                <div className="overflow-y-scroll h-[700px] w-full">
                    <div className="p-2">
                        {branches.map((branch, index) => (
                            <div
                                key={branch.name} // Use name as the unique key
                                className="mb-2 grid grid-cols-12 items-center"
                            >
                                <label className="text-ellipsis whitespace-nowrap col-span-6">
                                    {index + 1}. - {branch.label}
                                </label>
                                <input
                                    className="flex h-9 mb-1 text-start w-full col-span-6 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                                    type="number"
                                    value={branch.amount}
                                    onChange={(e) => handleAmountChange(branch, e)}
                                    placeholder="Enter Additional Discount"
                                />
                                <hr className="col-span-12 text-body-color" />
                            </div>
                        ))}

                    </div>

                </div>

            </div>
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
};

export default Payoutpendingdata;
