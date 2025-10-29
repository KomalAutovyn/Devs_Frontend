"use client";
import React, { useEffect, useState } from "react";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "../../Select";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ChartCard from "../dashboard/chartcard";
import axios from "axios";
import { LuTarget, LuUserPlus, LuFileText, LuCircleX, LuDollarSign, LuClipboardCheck, LuRefreshCcwDot, LuTrendingDown, LuTrendingUp, LuClock, LuFolderOpen } from 'react-icons/lu';
import { FiMinus } from "react-icons/fi";


const monthsArray = [
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 },
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
];
interface DashboardData {
    Total_Target: number | null
    Total_Assign: number | null
    Total_Pending: number | null
    Total_Open: number | null
    Total_Lost: number | null
    Total_Closed: number | null
}
const initialDashboardData: DashboardData = {
    Total_Target: null,
    Total_Assign: null,
    Total_Pending: null,
    Total_Open: null,
    Total_Lost: null,
    Total_Closed: null,
};
const page = ({ monthFrom, year }) => {
    const [isClicked, setIsClicked] = useState(false);
    const [chartData, setChartData] = useState([]);
    const user = useCurrentUser();
    const currentDate = new Date();
    const [dashboardData, setDashboardData] = useState(initialDashboardData);
    const [dashboardDataPrev, setDashboardDataPrev] =
        useState(initialDashboardData);
    let {
        Total_Target,
        Total_Assign,
        Total_Pending,
        Total_Open,
        Total_Lost,
        Total_Closed
    } = dashboardData;
    const [dashbord, setDashboard] = useState({
        branch: user?.branch,
        monthFrom: currentDate.getMonth() + 1,
        monthTo: currentDate.getMonth() + 1,
        year: currentDate.getFullYear(),
    });
    const handleInputchange = (name, value) => {
        setDashboard((prev) => ({
            ...prev,
            [name]: value,
            branch: user?.branch,
        }));
    };



    const getCurrentFinancialYear = () => {
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();
        const financialYearStartMonth = 3; // April (0-indexed)

        // Check if the current month is before April
        if (currentDate.getMonth() < financialYearStartMonth) {
            // If so, return the previous year as the start year of the financial year
            return currentYear - 1;
        }

        // Otherwise, return the current year as the start year of the financial year
        return currentYear;
    };

    // Function to generate the array of financial years
    const generateFinancialYearsArray = () => {
        const currentYear = getCurrentFinancialYear();
        const financialYears = [];

        for (let i = 0; i < 5; i++) {
            const startYear = currentYear - i;
            const endYear = startYear + 1;
            financialYears.push({
                value: `${startYear}`,
                label: `${startYear}-${endYear}`,
            });
        }
        return financialYears;
    };
    const yearoptions = generateFinancialYearsArray();
    useEffect(() => {
        handleDashboard();
    }, []);

    const handleDashboard = async () => {
        setDashboardData(initialDashboardData);
        setIsClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/insurance/credashboard`,
                {
                    monthFrom: dashbord.monthFrom,
                    monthTo: dashbord.monthTo,
                    year: dashbord.year,
                    branch: user?.branch,
                    user_code: user?.name
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response, "sksks")
            setChartData(response.data.dashboard);
            setDashboardData(response?.data?.current);
            setDashboardDataPrev(response?.data?.previous);
            setIsClicked(false);
        } catch (err) {
            setIsClicked(false);
            console.log(err);
        }
    };



    const renderChangeIcon = (current, previous) => {
        if (current > previous) {
            return <LuTrendingUp className="text-save" size={30} />;
        } else if (current < previous) {
            return <LuTrendingDown className="text-exit" size={30} />;
        } else {
            return <FiMinus className="text-yellow" size={30} />;
        }
    };

    const renderDataCard = (title, icon, currentValue, previousValue, color) => {

        const changeIcon = renderChangeIcon(currentValue, previousValue);


        return (
            <div className="col-span-12 lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
                <div className="w-3/4 ">

                    <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
                        {icon}
                        <p className={`text-2xl text-${color}`}>
                            {currentValue}
                        </p>
                    </p>
                    <p className="text-gray-600  font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
                        {title}
                    </p>

                </div>
                <div className="w-1/4 flex items-center gap-x-2">
                    {changeIcon}
                    <div>
                    </div>
                </div>
            </div>
        );
    };

    const renderDataCard1 = (title, icon, currentValue, previousValue, color) => {


        return (
            <div className="col-span-12 lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4">
                <div className="w-3/4 ">

                    <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
                        {icon}
                        <p className={`text-2xl text-${color}`}>
                            {currentValue}
                        </p>
                    </p>
                    <p className="text-gray-600  font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
                        {title}
                    </p>

                </div>
                <div className="w-1/4 flex items-center gap-x-2">


                </div>
            </div>
        );
    };

    return (
        <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
            <section className="bg-blueGray-50 col-span-12">
                <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
                    <div className="rounded-t bg-white dark:bg-dark px-6 rounded-lg shadow">
                        <div className="flex items-center justify-start py-1">
                            <MediumTitle text={"CRE Dashboard"} />
                        </div>
                    </div>
                </div>
            </section>
            <div className="col-span-12 lg:col-span-2">
                <SelectSearch
                    selectedValue={dashbord.year?.toString()}
                    options={yearoptions}
                    title={"Financial Year"}
                    name={"year"}
                    handleInputChange={handleInputchange}
                />
            </div>
            <div className="col-span-12 lg:col-span-2">
                <SelectSearch
                    selectedValue={dashbord.monthFrom?.toString()}
                    options={monthsArray}
                    title={"Month"}
                    name={"monthFrom"}
                    handleInputChange={handleInputchange}
                />
            </div>
            <div className="col-span-12 lg:col-span-2 md:col-span-6" onClick={handleDashboard}>
                <div className="bg-primary text-center font-bold text-white h-9 w-full flex justify-center mt-5 rounded-md relative bg-sky-500">
                    <LuRefreshCcwDot
                        className={`absolute h-5 w-full mt-2 ${isClicked ? "animate-spin" : ""
                            }`}
                    />
                </div>
            </div>
            <div
                className="col-span-12 lg:col-span-6"

            ></div>
            {renderDataCard(
                "TARGET ASSIGN",
                <LuTarget className="text-primary" size={24} />,
                Total_Target,
                dashboardDataPrev?.Total_Target,
                'primary'
            )}
            {renderDataCard(
                "LEADS ASSIGN",
                <LuUserPlus className="text-primary" size={24} />,
                Total_Assign,
                dashboardDataPrev?.Total_Assign,
                'primary'
            )}
            {renderDataCard(
                "PENDING ENTRY",
                <LuClock className="text-yellow" size={24} />, // Assuming a clock or pending icon
                Total_Pending,
                dashboardDataPrev?.Total_Pending,
                'yellow'
            )}
            {renderDataCard(
                "OPEN ENTRY",
                <LuFolderOpen className="text-yellow" size={24} />, // Assuming an open folder icon
                Total_Open,
                dashboardDataPrev?.Total_Open,
                'yellow'

            )}
            {renderDataCard(
                "LOST ENTRY",
                <LuCircleX className="text-exit" size={24} />, // Lost entries could use a cross icon
                Total_Lost,
                dashboardDataPrev?.Total_Lost,
                'exit'

            )}
            {renderDataCard(
                "CLOSED ENTRY",
                <LuClipboardCheck className="text-save" size={24} />,
                Total_Closed,
                dashboardDataPrev?.Total_Closed,
                'save'

            )}
            {renderDataCard1(
                "PREVIOUS TARGET ASSIGN",
                <LuTarget className="text-primary" size={24} />,
                dashboardDataPrev?.Total_Target,
                Total_Target,
                'primary'
            )}
            {renderDataCard1(
                "PREVIOUS LEADS ASSIGN",
                <LuUserPlus className="text-primary" size={24} />,
                dashboardDataPrev?.Total_Assign,
                Total_Assign,
                'primary'
            )}
            {renderDataCard1(
                "PREVIOUS PENDING ENTRY",
                <LuClock className="text-yellow" size={24} />, // Assuming a clock or pending icon
                dashboardDataPrev?.Total_Pending,
                Total_Pending,
                'yellow'
            )}
            {renderDataCard1(
                "PREVIOUS OPEN ENTRY",
                <LuFolderOpen className="text-yellow" size={24} />, // Assuming an open folder icon
                dashboardDataPrev?.Total_Open,
                Total_Open,
                'yellow'

            )}
            {renderDataCard1(
                "PREVIOUS LOST ENTRY",
                <LuCircleX className="text-exit" size={24} />, // Lost entries could use a cross icon
                dashboardDataPrev?.Total_Lost,
                Total_Lost,
                'exit'

            )}
            {renderDataCard1(
                "PREVIOUS CLOSED ENTRY",
                <LuClipboardCheck className="text-save" size={24} />,
                dashboardDataPrev?.Total_Closed,
                Total_Closed,
                'save'

            )}
            <div className={` col-span-12 lg:col-span-12 md:col-span-12`}>
                <div className="w-full  px-1 bg-white dark:bg-primary dark:bg-opacity-10 rounded-lg shadow p-1">
                    <ChartCard data={chartData} title={"CRE Performance"} height={"h-80"} />
                </div>
            </div>

        </main>
    );
};

export default page;
