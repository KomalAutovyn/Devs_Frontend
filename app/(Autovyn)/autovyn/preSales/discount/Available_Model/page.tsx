"use client";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import HashloaderComponent from '@/components/Templates/hashloader';
import FselectMulti from "@/components/atoms/Fselectmulti";
import Swal from 'sweetalert2';

function ModelForm() {
    const user = useCurrentUser();
    const [Models, setModels] = useState([]);
    const [Channel, setChannel] = useState([]);
    const [models, setmodels] = useState([]);
    const [isClicked, setIsClicked] = useState(false)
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
            setModels(response.data.Models);
            setChannel(response.data.Channel)
            setIsClicked(false)
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    };
    const data = async () => {
        setIsClicked(true)
        const Modl_Grp = other?.Modl_Grp?.map((Item) => Item.value)
        const Channel = other?.Channel?.map((Item) => Item.value)
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/Available_Models`,
                {
                    Modl_Grp: Modl_Grp,
                    Channel: Channel,
                    username: user?.name,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email
                    },
                }
            );
            setIsClicked(false)
            setmodels(result.data)
        } catch (err) {
            console.log(err)
            setIsClicked(false)

        }
    };
    const handleInputChange1 = (name, value) => {
        setOther((prev) => ({
            ...prev,
            [name]: value,
        }));
    }
    useEffect(() => {
        const findModel = async () => {
            setIsClicked(true)
            const Channel = other?.Channel?.map((Item) => Item.value)
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/discount/findModelgroup`,
                    {
                        Channel: Channel,
                        Region: 1,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setModels(response.data.Models);
                setIsClicked(false)
            } catch (err) {
                console.log(err);
                setIsClicked(false)
            }
        };
        if (other?.Channel) {
            findModel()
        }
    }, [other?.Channel, other?.State])

    const handleCheckboxChange = (index, value) => {
        setmodels(prevModels => {
            const updatedModels = [...prevModels];
            updatedModels[index].isActive = value; // Set isActive to 1 for active, 0 for inactive
            return updatedModels;
        });
    };
    const savedata = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/discount/activemodels`,
                {
                    models
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            Swal
                .fire({
                    icon: "success",
                    title: `Model Updated Successfully`,
                    text: " ...",
                });
            await data()
            setIsClicked(false)
        } catch (err) {
            console.log(err);
            setIsClicked(false)
        }
    }

    return (
        <div className="p-1">
            <div className="mb-2 grid grid-cols-12 gap-2 w-full">
                <div className="col-span-12  xl:col-span-6  md:gap-2 flex">
                    <FselectMulti
                        initialValue={other.Channel}
                        name={"Channel"}
                        option={Channel}
                        handleInputChange={handleInputChange1}
                        title="Segment"
                        errorMsg={!Channel.length ? "No options Found" : ""}
                        isMulti={true}
                        setFirst={true}
                    />
                    <FselectMulti
                        initialValue={other.Modl_Grp}
                        name={"Modl_Grp"}
                        option={Models}
                        handleInputChange={handleInputChange1}
                        title="Model Group"
                        errorMsg={!Models.length ? "No options Found" : ""}
                        isMulti={true}
                        setFirst={true}
                    />

                </div>
                <div className="col-span-12  xl:col-span-1 md:gap-2 flex">
                    <Button variant={"outline"} className='mt-5 w-full' onClick={data} >
                        Show
                    </Button>
                </div>
                <div className="col-span-12  xl:col-span-1 md:gap-2 flex">
                    <Button variant={"save"} className='mt-5 w-full' onClick={savedata} >
                        save
                    </Button>
                </div>

                <div className="col-span-12 xl:col-span-12 bg-white dark:bg-primary dark:bg-opacity-10 shadow rounded-lg p-2 h-[500px] overflow-y-scroll">
                    <table className="w-full border-collapse border border-gray-300 mt-2">
                        <thead className="bg-white dark:bg-primary dark:bg-opacity-20 sticky top-0 z-1">
                            <tr>
                                <th className="border border-gray-300 px-4 py-2 text-left text-gray-600 font-medium">Model Name</th>
                                <th className="border border-gray-300 px-4 py-2 text-gray-600 font-medium">Active</th>
                                <th className="border border-gray-300 px-4 py-2 text-gray-600 font-medium">Inactive</th>
                            </tr>
                        </thead>

                        <tbody>
                            {models.map((model, index) => (
                                <tr key={index} className={`border-b `}>
                                    <td className="border border-gray-300 px-4 py-2 text-gray-700">{model.Modl_Name}</td>
                                    <td className="border border-gray-300 px-4 py-2 text-center">
                                        <input
                                            type="radio"
                                            name={`active-${index}`}
                                            className="form-radio text-blue-600"
                                            checked={model.isActive == 1}
                                            onChange={() => handleCheckboxChange(index, 1)}
                                        />
                                    </td>
                                    <td className="border border-gray-300 px-4 py-2 text-center">
                                        <input
                                            type="radio"
                                            name={`active-${index}`}
                                            className="form-radio text-red-600"
                                            checked={model.isActive == 0}
                                            onChange={() => handleCheckboxChange(index, 0)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
}

export default ModelForm;
