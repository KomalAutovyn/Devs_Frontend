"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import FileDownloader from "@/components/atoms/FileDownloader";
import Ainput from "@/components/atoms/Input";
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
import { FaFilePdf } from "react-icons/fa";
import { useSearchParams } from "next/navigation";

export default function Attendance_Summary_Report() {
    const searchParams = useSearchParams();
    const Path = searchParams.get("path");
    let activeRoute, activeRoute1, activeRoute2, activeRoute3, activeRoute4, activeRoute5, activeRoute6, activeRoute7

    if (Path == "attendance_single_line_report") {
        activeRoute = true
    }
    else if (Path == "Multi_Line_Attendance_Report") {
        activeRoute1 = true
    }
    else if (Path == "Over_Time_Report") {
        activeRoute2 = true
    } else if (Path == "GatePass_Report") {
        activeRoute3 = true
    } else if (Path == "Mobile_Attdence_Report") {
        activeRoute4 = true
    }
    else if (Path == "Salary_Report") {
        activeRoute5 = true
    } else if (Path == "Salary_Report_With_All_status") {
        activeRoute6 = true
    }
    else if (Path == "Daily_Machine_Punching_Report") {
        activeRoute7 = true
    }


    const user = useCurrentUser();
    const [Division, setDivision] = useState([]);
    const [Location, setLocation] = useState([]);
    const [Region, setRegion] = useState([]);
    const [Section, setSection] = useState([]);
    const [selectedRegion, setselectedRegion] = useState([]);
    const [selectedLocation, setselectedLocation] = useState([]);
    const [selectedDivision, setselectedDivision] = useState([]);
    const [selectedSection, setselectedSection] = useState([]);
    const [options, setOptions] = useState(null);
    const [UserCode, setUserCode] = useState(null);
    const [isClicked, setisClicked] = useState(false);
    const currentDate = new Date();
    const [dates, setDates] = useState({
        branch: user?.branch,
        monthFrom: currentDate.getMonth() + 1,
        monthTo: currentDate.getMonth() + 2,
        year: currentDate.getFullYear(),
        Report_Type: null,
        DATE_FROM: null,
        DATE_TO: null,
        region: "",
        location: "",
        department: "",
        section: "",
        EMPCODE: null
    });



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
                value: `${startYear + 1}`,
                label: `${startYear + 1}`,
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

    function calculateDates(year, monthStart, monthEnd, month) {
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
            dates.year.toString(),
            dates.monthFrom.toString(),
            dates.monthFrom.toString(),
            1
        );
        console.log(result);
        handleDateChange("DATE_FROM", result.start);
        handleDateChange("DATE_TO", result.end);
    }, [dates.monthFrom, dates.year]);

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
                            compcode: user?.Comp_Code, name: user?.name,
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

    const handleSingleLine = `${process.env.NEXT_PUBLIC_URL}/hrmsreport/attendanceReport?reporttype=1&dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;

    const handleSalaryReport = `${process.env.NEXT_PUBLIC_URL
        }/hrmsreport/SalaryReport?dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
        }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;
    const handleSalaryReportWithStatus = `${process.env.NEXT_PUBLIC_URL
        }/hrmsreport/SalaryReportWithStatus?dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
        }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;

    const handlePunchingReport = `${process.env.NEXT_PUBLIC_URL
        }/hrmsreport/PunchingReport?dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
        }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;

    const handleMultiLine = `${process.env.NEXT_PUBLIC_URL
        }/hrmsreport/attendanceReport?reporttype=2&dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO}&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;

    const handleOverTime = `${process.env.NEXT_PUBLIC_URL
        }/hrmsreport/OtDaysReport?reporttype=2&dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
        }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;

    const handleGatePass = `${process.env.NEXT_PUBLIC_URL
        }/hrmsreport/digitalgatepass?dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
        }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;

    const handleMobileAttdence = `${process.env.NEXT_PUBLIC_URL
        }/hrmsreport/MobileAttdenceReport?dateFrom=${dates.DATE_FROM}&dateto=${dates.DATE_TO
        }&compcode=${user?.Comp_Code}
    &region=${dates.region ? dates.region : ""}&location=${dates.location.length ? dates.location : user?.branch
        }&user_location=${dates.location.length}&empcode=${dates.EMPCODE}&department=${dates.department ? dates.department : ""}&section=${dates.section ? dates.section : ""}`;

    const handleCheckboxChangeRegion = (Code) => {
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
    const handleCheckboxChangeLocation = (Code) => {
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

    const handleCheckboxChangeDivision = (Code) => {
        const updatedSelection = dates.department.includes(Code)
            ? dates.department.filter((code) => code !== Code)
            : [...dates.department, Code];
        handleDateChange('department', updatedSelection);
    };

    const handleSelectAllChangeDivision = () => {
        const allGodwCodes = Division.map((branch) => branch.value);
        handleDateChange("department",
            dates.department.length === allGodwCodes.length ? [] : allGodwCodes
        );
    };

    const handleCheckboxChangeSection = (Code) => {
        const updatedSelection = dates.section.includes(Code)
            ? dates.section.filter((code) => code !== Code)
            : [...dates.section, Code];
        handleDateChange("section", updatedSelection);
    };

    const handleSelectAllChangeSection = () => {
        const allGodwCodes = Section.map((branch) => branch.value);
        handleDateChange("section",
            dates.section.length === allGodwCodes.length ? [] : allGodwCodes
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
                        compcode: user?.Comp_Code, name: user?.name,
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

    const handleSelectChange = async (name, value) => {

    };

    return (
        <div className="grid grid-cols-12 p-2 rounded-md  gap-4">
            <div className="col-span-12 shadow rounded-lg">
                <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 items-center flex justify-between ">
                    <div className="grid grid-cols-12  rounded-md gap-4">
                        <div className="col-span-12">
                            <MediumTitle text={"Attendance Reports"} />
                        </div>
                    </div>
                </div>
                <Card>
                    <CardContent>
                        <div className="grid grid-cols-12 gap-2 px-0 p-2 rounded-md">
                            <div className="lg:col-span-9 md:col-span-12 col-span-12  rounded-lg">
                                <div className="grid grid-cols-12 gap-2">
                                    {/* <div className="col-span-12 md:col-span-3 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 dark:border-gray-700"> */}
                                    <div className="col-span-12 md:col-span-3 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input rounded-xl px-4 py-3 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
                                        <SelectSearch
                                            selectedValue={dates.year?.toString()}
                                            options={yearoptions}
                                            title={"Year"}
                                            name={"year"}
                                            handleInputChange={handleDateChange}
                                        />
                                    </div>
                                    <div className="col-span-12 md:col-span-3 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 dark:border-gray-700">
                                        {/* <div className="col-span-12 md:col-span-3 sm:col-span-12 xs:col-span-12 bg-white rounded px-2 pb-1 dark:bg-input"> */}
                                        <SelectSearch
                                            selectedValue={dates.monthFrom?.toString()}
                                            options={monthsArray}
                                            title={"Month"}
                                            name={"monthFrom"}
                                            handleInputChange={handleDateChange}
                                        />
                                    </div>
                                    <div className="col-span-12 md:col-span-3 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 dark:border-gray-700">
                                        <AinputDate
                                            value={dates.DATE_FROM}
                                            name="DATE_FROM"
                                            type={"date"}
                                            title={"Date From"}
                                            handleInputChange={handleDateChange}
                                            attenDtl="text-[15px]"
                                        />
                                    </div>

                                    <div className="col-span-12 md:col-span-3 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 dark:border-gray-700">
                                        <AinputDate
                                            value={dates.DATE_TO}
                                            name="DATE_TO"
                                            type={"date"}
                                            title={"Date To"}
                                            handleInputChange={handleDateChange}
                                            attenDtl="text-[15px]"
                                        />
                                    </div>

                                    <div className="col-span-12 md:col-span-4 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-all duration-200">
                                        <ReportsRights
                                            data={Region}
                                            selected={dates.region}
                                            handleCheckbox={handleCheckboxChangeRegion}
                                            SelectAllChange={handleSelectAllChangeRegion}
                                            Title={"Regions"}
                                        />
                                    </div>
                                    <div className="col-span-12 md:col-span-4 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-all duration-200">
                                        <ReportsRights
                                            data={Division}
                                            selected={dates.department}
                                            handleCheckbox={handleCheckboxChangeDivision}
                                            SelectAllChange={handleSelectAllChangeDivision}
                                            Title={"Department"}
                                        />
                                    </div>
                                    <div className="col-span-12 md:col-span-4 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input border border-gray-300 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 ease-in-out">
                                        <ReportsRights
                                            data={Location}
                                            selected={dates.location}
                                            handleCheckbox={handleCheckboxChangeLocation}
                                            SelectAllChange={handleSelectAllChangeLocation}
                                            Title={"Locations"}
                                        />
                                    </div>
                                    <div className="col-span-12 md:col-span-4 sm:col-span-12 xs:col-span-12 bg-white dark:bg-input border border-gray-300 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 ease-in-out">
                                        <ReportsRights
                                            data={Section}
                                            selected={dates.section}
                                            handleCheckbox={handleCheckboxChangeSection}
                                            SelectAllChange={handleSelectAllChangeSection}
                                            Title={"Sections"}
                                        />
                                    </div>

                                    {/* <div className="col-span-12 md:col-span-4 sm:col-span-12 xs:col-span-12">
                    <ReportsRights
                      data={Location}
                      selected={selectedLocation}
                      handleCheckbox={handleCheckboxChangeLocation}
                      SelectAllChange={handleSelectAllChangeLocation}
                      Title={"Employee Type"}
                    />
                  </div> */}
                                    <div className="col-span-12 md:col-span-4 sm:col-span-12 xs:col-span-12 rounded-xl shadow-lg bg-white dark:bg-primary dark:bg-opacity-10 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl p-4">
                                        <div className="rounded-t bg-[#F0F1F2]  shadow-lg dark:bg-dark mb-0 px-6 py-1 pt-2 uppercase">
                                            <p className="text-center font-semibold flex justify-between my-1">
                                                Search By Employee
                                            </p>
                                        </div>
                                        {/* <div className="p-2">

                      <div>
                        <CustomInputWithDatalist
                          className={"ring-1 focus-visible:ring-2"}
                          idPrefix="EMPCODE"
                          name="EMPCODE"
                          title="Find Employee"
                          options={options}
                          selectedValue={dates.EMPCODE}
                          handleInputChange={handleDateChange}
                        />
                      </div>
                      <div>
                        <p className="pt-2 capitalize">
                          Employee Name:- {options?.find((i) => i.value == dates.EMPCODE)?.label.toLowerCase()}
                        </p>
                      </div>
                    </div> */}
                                        <div className="bg-white dark:bg-primary dark:bg-opacity-10 shadow-md rounded-lg p-4">
                                            {/* Title with icon */}
                                            <div className="flex items-center gap-2 mb-2">
                                                <MdAccountCircle className="text-blue-600 text-xl" />
                                                <h3 className="text-lg font-semibold">Find Employee</h3>
                                            </div>

                                            {/* Input field */}
                                            <CustomInputWithDatalist
                                                className="ring-1 ring-gray-300 focus:ring-2 focus:ring-blue-500 rounded-md px-3 py-2 w-full"
                                                idPrefix="EMPCODE"
                                                name="EMPCODE"
                                                title=""
                                                options={options}
                                                selectedValue={dates.EMPCODE}
                                                handleInputChange={handleDateChange}
                                            />

                                            {/* Display Name */}
                                            <p className="pt-2 text-sm text-gray-600 dark:text-gray-200">
                                                <span className="font-medium">Employee Name:</span>{' '}
                                                <span className="capitalize">
                                                    {options?.find((i) => i.value == dates.EMPCODE)?.label.toLowerCase() || 'N/A'}
                                                </span>
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-3 col-span-12 bg-white  dark:bg-opacity-10 dark:bg-primary rounded-lg ">
                                <div className="rounded-t bg-[#F0F1F2] shadow-lg dark:bg-dark mb-0 px-6 py-1 uppercase">
                                    <div className="text-center flex justify-between my-1 font-semibold">
                                        Reports
                                    </div>
                                </div>
                                <div className="grid grid-cols-12 gap-2 my-2  p-2 items-center">
                                    {user?.role1.includes('12.1.2') || user?.role.includes('2.8.7') && (<div className={`col-span-12 flex justify-center`}>
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="Download Attendance (Single Line)"
                                            fileName="Attendance"
                                            url={handleSingleLine}
                                            IsActive={activeRoute}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"

                                        />
                                    </div>)}
                                    {user?.role1.includes('12.1.2') || user?.role.includes('2.8.7') && (<div className="col-span-12 flex justify-center">
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="Multi Line Attendance Report"
                                            fileName="Attendance Multiline"
                                            url={handleMultiLine}
                                            IsActive={activeRoute1}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"

                                        />
                                    </div>)}
                                    {user?.role1.includes('12.1.3') || user?.role.includes('2.8.7') && (<div className="col-span-12 flex justify-center">
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="Over Time Report"
                                            fileName="Over Time Report"
                                            url={handleOverTime}
                                            IsActive={activeRoute2}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"
                                        />
                                    </div>)}
                                    {user?.role1.includes('12.1.4') || user?.role.includes('2.8.7') && (<div className="col-span-12 flex justify-center">
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="GatePass Report"
                                            fileName="GatePass Report"
                                            url={handleGatePass}
                                            IsActive={activeRoute3}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"
                                        />
                                    </div>)}
                                    {user?.role1.includes('12.1.5') || user?.role.includes('2.8.7') && (<div className="col-span-12 flex justify-center">
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="Mobile Attendance Report"
                                            fileName="Mobile Attdence Report"
                                            url={handleMobileAttdence}
                                            IsActive={activeRoute4}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"
                                        />
                                    </div>)}
                                    {user?.role1.includes('12.1.6') || user?.role.includes('2.8.7') && (<div className="col-span-12 flex justify-center">
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="Salary Report"
                                            fileName="Salary Report"
                                            url={handleSalaryReport}
                                            IsActive={activeRoute5}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"
                                        />
                                    </div>)}
                                    {user?.role1.includes('12.1.7') || user?.role.includes('2.8.7') && (<div className="col-span-12 flex justify-center">
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="Salary Report With All status"
                                            fileName="Salary Report With All status"
                                            url={handleSalaryReportWithStatus}
                                            IsActive={activeRoute6}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"
                                        />
                                    </div>)}
                                    {user?.role1.includes('12.1.8') || user?.role.includes('2.8.7') && (<div className="col-span-12 flex justify-center">
                                        <FileDownloader
                                            icon={<FaFilePdf />}
                                            text="Daily Machine Punching Report"
                                            fileName="Daily Machine Punching Report"
                                            url={handlePunchingReport}
                                            IsActive={activeRoute7}
                                            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded"
                                        />
                                    </div>)}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
}
