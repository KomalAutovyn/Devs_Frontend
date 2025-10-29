"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { MdAdd, MdRemove } from 'react-icons/md';
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import HashloaderComponent from '@/components/Templates/hashloader';
import Swal from 'sweetalert2';


function ModelForm() {
    const user = useCurrentUser();
    const [state, setState] = useState([]);
    const [isClicked, setIsClicked] = useState(false)
    const [formData, setFormData] = useState([]);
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
    function getCurrentMonthLastDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth(); // Current month (0-indexed)

        // Create a date object for the first day of the next month
        const firstDayOfNextMonth = new Date(year, month + 1, 1);

        // Subtract one day to get the last day of the current month
        const lastDate = new Date(firstDayOfNextMonth - 1);

        // Get the day, month, and year
        const lastDay = lastDate.getDate();
        const lastMonth = lastDate.getMonth() + 1; // Months are 0-indexed
        const lastYear = lastDate.getFullYear();

        // Ensure two-digit formatting for month and day
        const formattedMonth = lastMonth < 10 ? '0' + lastMonth : lastMonth;
        const formattedDay = lastDay < 10 ? '0' + lastDay : lastDay;

        return `${lastYear}-${formattedMonth}-${formattedDay}`;
    }
    const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
    const LastDayOfCurrentMonth = getCurrentMonthLastDate();

    const [other, setOther] = useState({
        State: null,
        Valid_From: firstDayOfCurrentMonth,
        Valid_Upto: LastDayOfCurrentMonth,
        Created_by: user?.name
    })

    useEffect(() => {
        findMaster();
    }, []);

    const findMaster = async () => {
        setIsClicked(true)
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/findMasters`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setState(response.data.STATE);
            setIsClicked(false)

        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };
    const data = async () => {
        setIsClicked(true)
        setFormData([])
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/discountoffer`,
                {
                    State: other.State,
                    Valid_From: other.Valid_From,
                    Valid_Upto: other.Valid_Upto,
                    username: user?.name,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            Swal.fire({
                icon: "success",
                title: `Models Fetched Successfully`,
                text: " ...",
            });
            setFormData(result.data)
            setIsClicked(false)

        } catch (err) {
            console.log(err)
            setIsClicked(false)

        }
    };

    const [expandedGroup, setExpandedGroup] = useState(null);

    const toggleExpand = (group) => {
        setExpandedGroup(expandedGroup === group ? null : group);
    };

    const handleInputChange = (groupIndex, modelIndex, field, value) => {
        setFormData(prevData => {
            const updatedData = [...prevData];
            updatedData[groupIndex].models[modelIndex][field] = value;
            return updatedData;
        });
    };
    const handleInputChange1 = (name, value) => {
        setOther((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    const savedata = async () => {
        if (other.State == null || other.State == '') {
            Swal.fire({
                icon: "warning",
                title: `Select State`,
                text: " ...",
            });
            return
        }
        setIsClicked(true)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/savediscountoffer`,
                {
                    other: other,
                    formData: formData
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            setIsClicked(false)
            setFormData([])
            Swal.fire({
                icon: "success",
                title: `Saved Successfully`,
                text: " ...",
            });
        } catch (err) {
            console.log(err)
            setIsClicked(false)

        }
    };
    const updatedata = async () => {
        setIsClicked(true)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/updatediscountoffer`,
                {
                    other: other,
                    formData: formData
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            setFormData([])
            setIsClicked(false)
            Swal.fire({
                icon: "success",
                title: `Updated Successfully`,
                text: " ...",
            });
        } catch (err) {
            console.log(err)
            setIsClicked(false)
        }
    };

    const copyFirstRowToAll = (groupIndex) => {
        setFormData((prevFormData) => {
            const updatedFormData = [...prevFormData];
            const firstRowData = updatedFormData[groupIndex].models[0];

            updatedFormData[groupIndex].models = updatedFormData[groupIndex].models.map((model, idx) => {
                // Only update rows after the first row
                if (idx !== 0) {
                    return {
                        ...model,
                        Consumer: firstRowData.Consumer,
                        Exch: firstRowData.Exch,
                        Mssf: firstRowData.Mssf,
                        Corporate1: firstRowData.Corporate1,
                        Corporate2: firstRowData.Corporate2,
                        MI_Date: firstRowData.MI_Date
                    };
                }
                return model;
            });

            return updatedFormData;
        });
    };

    return (
        <div className="p-1">
            <div className="mb-4 grid grid-cols-12 gap-2 w-full  ">
                <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 flex">
                    <SelectSearch
                        title={"State"}
                        name={"State"}
                        selectedValue={other.State}
                        options={state}
                        handleInputChange={handleInputChange1}
                    />
                </div>
                <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 ">
                    <label className='flex capitalize font-bold text-xs mt-1 mb-1'>Valid From</label>
                    <input type="date"
                        className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        placeholder="Valid From"
                        name='Valid_From'
                        value={other.Valid_From}
                    />
                </div>
                <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 ">
                    <label className='flex capitalize font-bold text-xs mt-1 mb-1'>Valid Upto</label>
                    <input type="date"
                        className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        placeholder="Valid Upto"
                        name='Valid_Upto'
                        value={other.Valid_Upto}
                    />
                </div>
                <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 ">
                    <Button variant={"outline"} className='mt-6' onClick={data} >
                        Show
                    </Button>
                </div>
                <div className="col-span-12  xl:col-span-2 items-center md:col-span-6 md:gap-2">
                    &nbsp;
                </div>
                <div className="col-span-12  xl:col-span-2 items-center md:col-span-6">
                    {formData[0]?.models[0]?.UTD && (
                        <Button variant={"update"} className='mt-6 mx-2' onClick={updatedata} >
                            Update
                        </Button>
                    )}
                    {!formData[0]?.models[0]?.UTD && (
                        <Button variant={"save"} className='mt-6 mx-2' onClick={savedata} >
                            Save
                        </Button>
                    )}

                </div>

            </div>

            {/* Model Groups */}
            {formData.map((group, index) => (
                <div key={index} className="mb-4">
                    {/* Collapsible Header */}
                    <div
                        onClick={() => toggleExpand(group.Model_Group)}
                        className={`cursor-pointer bg-white dark:bg-input  bg-gray-200 p-2 flex justify-between items-center  ${expandedGroup === group.Model_Group ? 'rounded-t border-t border-l border-r' : 'rounded border'}`}
                    >
                        <h2 className="font-semibold flex"><span className=''>{group.Model_Group_Name} </span>

                        </h2>
                        {expandedGroup === group.Model_Group ? (
                            <MdRemove className="w-5 h-5 text-gray-600 mt-0.5" /> // Minus icon for collapse
                        ) : (
                            <MdAdd className="w-5 h-5 text-gray-600 mt-0.5" /> // Plus icon for expand
                        )}

                    </div>
                    {/* Collapsible Content */}
                    {expandedGroup === group.Model_Group && (
                        <div className={`p-2 bg-gray-100 border border-gray-300 rounded-b}`}>
                            <Button variant={"outline"} onClick={() => copyFirstRowToAll(index)} size={"sm"}>
                                Copy First Row to All
                            </Button>
                            {group?.models?.map((model, idx) => (
                                <div key={idx} className="grid grid-cols-12 gap-2 w-full">
                                    <div className='col-span-3'>
                                        <label className='whitespace-nowrap text-ellipsis'>
                                            Model Name
                                        </label>
                                        <input
                                            className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                            type='text' value={model.Model_Name} readOnly />
                                    </div>
                                    <div className='col-span-1 px-2'>
                                        <label className='whitespace-nowrap text-ellipsis'>Consumer </label>
                                        <input type='number' className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                            value={model.Consumer || ''}
                                            onChange={(e) =>
                                                handleInputChange(index, idx, 'Consumer', e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className='col-span-1 px-2'>
                                        <label className='whitespace-nowrap text-ellipsis'>Exchange </label>
                                        <input type='number' className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Exch || ''}
                                            onChange={(e) =>
                                                handleInputChange(index, idx, 'Exch', e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className='col-span-1 px-2'>
                                        <label className='whitespace-nowrap text-ellipsis'>Mssf </label>
                                        <input type='number' className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Mssf || ''}
                                            onChange={(e) =>
                                                handleInputChange(index, idx, 'Mssf', e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className='col-span-2  px-2'>
                                        <label className='whitespace-nowrap text-ellipsis'>Corporate (ISO)</label>
                                        <input type='number' className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Corporate1 || ''}
                                            onChange={(e) =>
                                                handleInputChange(index, idx, 'Corporate1', e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className='col-span-2 px-2'>
                                        <label className='whitespace-nowrap text-ellipsis'>Corporate (RSO)</label>
                                        <input type='number' className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.Corporate2 || ''}
                                            onChange={(e) =>
                                                handleInputChange(index, idx, 'Corporate2', e.target.value)
                                            } />
                                    </div>
                                    <div className='col-span-2 px-2'>
                                        <label className='whitespace-nowrap text-ellipsis'>MI Date Upto</label>
                                        <input type='date' className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" value={model.MI_Date || ''}
                                            onChange={(e) =>
                                                handleInputChange(index, idx, 'MI_Date', e.target.value)
                                            } />

                                    </div>

                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ))}
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
}

export default ModelForm;
