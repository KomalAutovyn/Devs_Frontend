"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card1";
import axios from "axios";
import { MdAccountCircle } from "react-icons/md";
import { useEffect, useState } from "react";
import ReportsRights from "@/components/Templates/ReportsRights";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/reactTable";
import { FaUsers } from "react-icons/fa";


export default function App() {

    const columns = [
        { Header: "Location", accessor: "Location" },
        { Header: "EmpCode", accessor: "EmpCode" },
        { Header: "EmpName", accessor: "EmpName", },
        { Header: "Mode Of Pay", accessor: "Mode_Of_Pay" },
        { Header: "Bank Name", accessor: "BankName" },
        { Header: "Bank Account No", accessor: "BankAccountNo" },
        { Header: "Ifsc Code", accessor: "IfscCode" },
        { Header: "Amount Paid", accessor: "Amount_Paid" },
    ]


    const user = useCurrentUser();
    const [Division, setDivision] = useState([]);
    const [Location, setLocation] = useState([]);
    const [Region, setRegion] = useState([]);
    const [Section, setSection] = useState([]);
    const [options, setOptions] = useState(null);
    const [isClicked, setisClicked] = useState(false);
    const currentDate = new Date();
    const [dates, setDates] = useState({
        branch: user?.branch,
        SalMnth: currentDate.getMonth() + 1,
        monthTo: currentDate.getMonth() + 2,
        salyear: currentDate.getFullYear(),
        Report_Type: null,
        DATE_FROM: null,
        DATE_TO: null,
        region: "",
        location: "",
        department: "",
        section: "",
        EMPCODE: null,
        PAYMENTMODES: "",


    });


    const PAYMENTMODE = [,
        { label: "Bank Transfer", value: "Bank Transfer" },
        { label: "NEEM", value: "NEEM" },
        { label: "Salary Hold", value: "Salary Hold" },
        { label: "BANK", value: "BANK" },
        { label: "CASH", value: "CASH" },
        { label: "NEFT", value: "NEFT" },
        { label: "Other", value: "Other" },
        { label: "ROLL", value: "ROLL" },
    ];


    const getCurrentFinancialYear = () => {
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();
        const financialYearStartMonth = 3;
        if (currentDate.getMonth() < financialYearStartMonth) {
            return currentYear - 1;
        }
        return currentYear;
    };

    const generateFinancialYearsArray = () => {
        const currentYear = getCurrentFinancialYear();
        const financialYears = [];

        for (let i = 0; i < 5; i++) {
            const startYear = currentYear - i;
            const endYear = startYear + 1;
            financialYears.push({
                value: `${startYear}`,
                label: `${startYear}`,
            });
        }
        return financialYears;
    };
    const yearoptions = generateFinancialYearsArray();


    const handleDateChange = (name: any, value: any) => {
        setDates((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    function calculateDates(year: any, monthStart: any, monthEnd: any, month: any) {
        const parsedYear = parseInt(year, 10);
        const fiscalYearstart =
            parseInt(monthStart) >= month ? parsedYear : parsedYear + 1;
        const fiscalYearend = parseInt(monthEnd) >= month ? parsedYear : parsedYear + 1;
        const startDate = new Date(fiscalYearstart, parseInt(monthStart) - 1, 2);
        const yearStart = new Date(year, parseInt(month) - 1, 2);
        const endDate = new Date(fiscalYearend, parseInt(monthEnd), 1);
        return {
            start: startDate.toISOString().slice(0, 10),
            end: endDate.toISOString().slice(0, 10),
            yearStart: yearStart.toISOString().slice(0, 10),
        };
    }

    useEffect(() => {
        const result = calculateDates(
            dates.salyear.toString(),
            dates.SalMnth.toString(),
            dates.SalMnth.toString(),
            1
        );
        console.log(result);
        handleDateChange("DATE_FROM", result.start);
        handleDateChange("DATE_TO", result.end);
    }, [dates.SalMnth, dates.salyear]);

    const monthsArray = [
        { label: "Jan", value: 1 },
        { label: "Feb", value: 2 },
        { label: "Mar", value: 3 },
        { label: "Apr", value: 4 },
        { label: "May", value: 5 },
        { label: "Jun", value: 6 },
        { label: "Jul", value: 7 },
        { label: "Aug", value: 8 },
        { label: "Sep", value: 9 },
        { label: "Oct", value: 10 },
        { label: "Nov", value: 11 },
        { label: "Dec", value: 12 },
    ];
    useEffect(() => {
        const fetch = async () => {
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/hrmsreport/findMasters`,
                    {
                        multiloc: user?.branch,
                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                setDivision(response.data?.data?.DIVISION);
                setLocation(response.data?.data?.Location[0]);
                setRegion(response.data?.data?.Region);
                setSection(response.data?.data?.SECTION);
            } catch (err) {
                console.log(err);
            }
        };
        fetch();
    }, [user?.branch]);



    const handleCheckboxChangeRegion = (Code: any) => {
        const updatedSelection = dates.region.includes(Code)
            ? dates.region.filter((code) => code !== Code)
            : [...dates.region, Code];
        handleDateChange("region", updatedSelection);
    };

    const handleSelectAllChangeRegion = () => {
        const allGodwCodes = Region.map((branch) => branch.value);
        handleDateChange("region",
            dates.region.length === allGodwCodes.length ? [] : allGodwCodes
        );
    };
    const handleCheckboxChangeLocation = (Code: any) => {
        const updatedSelection = dates.location.includes(Code)
            ? dates.location.filter((code) => code !== Code)
            : [...dates.location, Code];
        handleDateChange("location", updatedSelection);
    };

    const handleSelectAllChangeLocation = () => {
        const allGodwCodes = Location.map((branch) => branch.value);
        console.log((dates.location.length === allGodwCodes.length ? [] : allGodwCodes), "this is here ");
        handleDateChange("location",
            dates.location.length === allGodwCodes.length ? [] : allGodwCodes
        );
    };





    useEffect(() => {
        fetchData();
    }, [user?.branch]);

    const fetchData = async () => {
        setisClicked(true);
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/users/findAllEmployee`,
                {
                    branch: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setOptions(response.data.data);
            setisClicked(false);
        } catch (e) {
            setisClicked(false);
            console.log(e);
        }
    };



    useEffect(() => {
        if (
            dates?.location.length > 0 &&
            dates?.region.length > 0 &&
            dates?.salyear &&
            dates?.SalMnth &&
            dates?.PAYMENTMODES
        ) {
            ShowData();
        }
    }, [dates?.location, dates?.region, dates?.salyear, dates?.SalMnth, dates?.PAYMENTMODES]);



    const ShowData = async () => {
        // setIsLoading(true);
        console.log(dates, "date")
        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/BankTransferSheet`,
                {
                    location: dates.location,
                    region: dates?.region,
                    salyear: dates?.salyear,
                    SalMnth: dates?.SalMnth,
                    PAYMENTMODES: dates?.PAYMENTMODES,

                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );

            console.log(result, "BankTransferSheet")
            setTabledata(result?.data);
        } catch (error) {
            console.error("Error", error);
        }

    };



    const [tabledata, setTabledata] = useState([]);
    const onRowDoubleClick = async (row: any) => {
        console.log(row, "row")
        // router.push(`/autovyn/preSales/Manual_GetPass?UTD=${row.UTD}`);
    };







    return (
        <div className="grid grid-cols-1 md:grid-cols-12 p-2 rounded-md gap-4">
            <div className="col-span-12">
                <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex px-1 font-medium text-base lg:text-xl text-pretty uppercase">
                            <FaUsers size={34} title="Payroll" />
                            <div className="ml-2">Bank Transfer Sheet</div>
                        </div>
                        <div className="mt-2 sm:mt-0">
                            <Button variant={"print"} onClick={() => history.back()}>Back</Button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 p-2 rounded-md">
                    <div className="col-span-12 md:col-span-4 shadow rounded-lg p-2">
                        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 gap-2">
                            <div className="bg-white/55  rounded px-2 pb-1 dark:bg-input">
                                <SelectSearch
                                    selectedValue={dates.salyear?.toString()}
                                    options={yearoptions}
                                    title={"Year"}
                                    name={"salyear"}
                                    handleInputChange={handleDateChange}
                                    
                                />
                            </div>
                            <div className="bg-white/55 rounded px-2 pb-1 dark:bg-input">
                                <SelectSearch
                                    selectedValue={dates.SalMnth?.toString()}
                                    options={monthsArray}
                                    title={"Month"}
                                    name={"SalMnth"}
                                    handleInputChange={handleDateChange}
                                />
                            </div>
                            <div className="bg-white/55 rounded px-2 pb-1 dark:bg-input">
                                <SelectSearch
                                    selectedValue={dates.PAYMENTMODES?.toString()}
                                    options={PAYMENTMODE}
                                    title={"Payment Mode"}
                                    name={"PAYMENTMODES"}
                                    handleInputChange={handleDateChange}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                            <div className="bg-white rounded px-2 pb-1 dark:bg-input">
                                <ReportsRights
                                    data={Region}
                                    selected={dates.region}
                                    handleCheckbox={handleCheckboxChangeRegion}
                                    SelectAllChange={handleSelectAllChangeRegion}
                                    Title={"Regions"}
                                />
                            </div>
                            <div className="bg-white rounded px-2 pb-1 dark:bg-input">
                                <ReportsRights
                                    data={Location}
                                    selected={dates.location}
                                    handleCheckbox={handleCheckboxChangeLocation}
                                    SelectAllChange={handleSelectAllChangeLocation}
                                    Title={"Locations"}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 md:col-span-8 shadow rounded-lg p-2">
                        <DataTable
                            columns={columns}
                            data={tabledata}
                            onRowDoubleClick={onRowDoubleClick}
                            filterPosition="FilterData"
                            numericFilterColumns={[]}
                        />
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isClicked} />
        </div>

    );
}









