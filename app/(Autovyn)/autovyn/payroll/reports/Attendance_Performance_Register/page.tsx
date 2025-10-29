
"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { FaUsers } from "react-icons/fa";



export default function SalarySilp() {
    const user = useCurrentUser();

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const year = date.getFullYear();

        return `${day}-${month}-${year}`;
    };

    const handleInputChange = (name: any, value: any) => {
        setDates((prevData: any) => ({
            ...prevData,
            [name]: value,
        }));
    };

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

    const [isLoading, setIsLoading] = useState(false);
    const todayOneMonthBackDate = getCurrentDate(1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [formData, setFormData] = useState<any>({});

    const [dates, setDates] = useState({
        DATE_FROM: todayOneMonthBackDate,
        DATE_TO: currentDate,
        EmpCode: "",
        tran_id: null,
        loc_code: null,
    });


    const [empcode, setEmpcode] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/all`,
                {
                    empcode: user?.EMPCODE,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(response, "datatatatta");
            setEmpcode(response.data?.data);
        };
        fetchData();
    }, []);



    const [Data, setData] = useState<any>({})
    const [apiData, setApiData] = useState([]);
    const transformDataToArray = (rawData: Record<string, any>) => {
        const data: any[] = [];
        const monthDays = Object.keys(rawData).filter((key) => key.match(/^\d{2}-[A-Za-z]{3}$/));

        // Sorting the monthDays array based on the day part of the date
        monthDays.sort((a, b) => {
            const dayA = parseInt(a.split("-")[0], 10);
            const dayB = parseInt(b.split("-")[0], 10);
            return dayA - dayB;
        });

        for (const dateKey of monthDays) {
            const date = dateKey;
            const inTimeKey = `${date}_in1`;
            const outTimeKey = `${date}_out1`;

            // Only parse the day part (no month abbreviation)
            const [day] = date.split("-");  // Take only the day part (remove month abbreviation)

            // Get the day of the week using the current year (to ensure valid Date parsing)
            const year = new Date().getFullYear(); // Default to the current year
            const fullDate = new Date(`${date.split("-")[1]} ${day}, ${year}`);  // Use full month for date
            const dayOfWeek = fullDate.toLocaleDateString("en-US", { weekday: "short" });

            // Parse inTime and outTime
            let inTime = rawData[inTimeKey] || "0.00";
            let outTime = rawData[outTimeKey] || "0.00";

            // Format inTime and outTime to HH:mm (removing seconds)
            const formatTime = (time: string) => {
                if (time === "0.00") return time;
                const [hours, minutes] = time.split(":");
                return `${hours}:${minutes}`; // Exclude seconds
            };

            inTime = formatTime(inTime);
            outTime = formatTime(outTime);

            let workingHours = "0.00";

            if (inTime !== "0.00" && outTime !== "0.00") {
                // Parse time strings to Date objects
                const inTimeDate = new Date(`1970-01-01T${inTime}`);
                const outTimeDate = new Date(`1970-01-01T${outTime}`);

                if (!isNaN(inTimeDate.getTime()) && !isNaN(outTimeDate.getTime())) {
                    const diffMs = outTimeDate.getTime() - inTimeDate.getTime();
                    if (diffMs > 0) {
                        const diffHrs = diffMs / (1000 * 60 * 60); // Total hours (decimal)
                        const hours = Math.floor(diffHrs);
                        const minutes = Math.round((diffHrs - hours) * 60);
                        workingHours = `${hours}.${minutes.toString().padStart(2, "0")}`;
                    }
                }
            }

            // Push data with day only (no month abbreviation)
            data.push({
                date: day,  // Only showing day part (01, 02, ...)
                day: dayOfWeek,
                inTime,
                outTime,
                status: rawData[dateKey],
                workingHours,
            });
        }

        return data;
    };



    useEffect(() => {
        if (dates.EmpCode) {
            showapi();
        }
    }, [dates]);

    const showapi = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/sendEmailSalary/attdencedata`,
                {
                    loc_code: user?.branch,
                    dateFrom: dates?.DATE_FROM,
                    dateto: dates?.DATE_TO,
                    empcode: dates?.EmpCode,
                },
                {
                    headers: { compcode: user?.Comp_Code,name:user?.name},
                }
            );

            console.log(result, "resultDataaaaaaaa");
            setFormData(result.data[0])
            setData(result.data[1])
            setApiData([])
            const result1 = transformDataToArray(result.data[0]);
            setApiData(result1);
            console.log(result1, "result1");

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    const [company, setCompany] = useState({});
    useEffect(() => {
        printapi()
    }, [])

    const printapi = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/interview/PrintHeader`,
                {
                    multi_loc: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(result, "PrintHeader");
            setCompany(result.data.company[0]);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const componentRef = useRef();
    const componentRef1 = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef1.current,
    });

    const generatePDF = () => {

        const input = componentRef.current;


        const originalStyle = input.style.color;
        input.style.color = "black";

        html2canvas(input, {
            scale: 2,
            logging: false,
            useCORS: true,
            backgroundColor: "#ffffff",
        })
            .then((canvas) => {
                const imgData = canvas.toDataURL("image/png", 0.8);

                const pdf = new jsPDF("l", "mm", "a4");
                const imgWidth = 287;
                const pageHeight = 210;
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                let heightLeft = imgHeight;
                let position = 5;


                pdf.addImage(imgData, "PNG", 5, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;


                while (heightLeft > 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, "PNG", 5, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;
                }

                const formatDate = (date) => {
                    const day = String(date.getDate()).padStart(2, '0');
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const year = date.getFullYear();
                    return `${day}-${month}-${year}`;
                };

                const dateFrom = new Date(dates?.DATE_FROM);
                const dateto = new Date(dates?.DATE_TO);
                const EmpCode = dates?.EmpCode;

                if (dateFrom && dateto && EmpCode) {
                    const formattedDateFrom = formatDate(dateFrom);
                    const formattedDateTo = formatDate(dateto);

                    // Save the PDF with formatted dates
                    pdf.save(`Day_Attendance_${formattedDateFrom}_${formattedDateTo}_${EmpCode}.pdf`);
                }
            })
            .catch((error) => {
                console.error("Error generating PDF:", error);
            })
            .finally(() => {
                // Restore original text color
                input.style.color = originalStyle;
            });
    };





    return (
        <div>
            <div className=" w-full mt-0 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10">

            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase justify-between flex gap-x-2">
                            <FaUsers size={30} className="" title="Payroll" /> Employee Day Attendance
                        </div>
                        <Button variant={"print"} onClick={() => window.history.back()}>
                            Back
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-2 p-3">
                    <div className="col-span-12 md:col-span-6 lg:col-span-2">
                        <Ainput
                            title="DATE FROM"
                            type="date"
                            name="DATE_FROM"
                            value={dates.DATE_FROM}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-2">
                        <Ainput
                            type="date"
                            title={"Date To"}
                            name={"DATE_TO"}
                            value={dates.DATE_TO}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                    <div className="col-span-12 md:col-span-6 lg:col-span-3">
                        <Eselect
                            h={"9"}
                            title={"Employee Name"}
                            option={empcode}
                            name={"EmpCode"}
                            initialValue={dates.EmpCode}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-2  lg:col-span-2 flex mt-5 gap-x-2">
                        <Button className="mr-1 mt-1" variant={"update"} onClick={showapi}>Show</Button>
                        <Button className="mr-1 mt-1" variant={"save"} onClick={generatePDF}>Download PDF</Button>
                        {/* <Button className="mr-1 mt-1" variant={"print"} onClick={handlePrint}>PrintOut</Button> */}
                    </div>

                </div>
            </div>


            <div className="p-1" ref={componentRef}>
                {/* Company Name */}
                <div className="grid grid-cols-12 justify-between items-center mt-2">
                    <div className="col-span-5">
                        <p className="ml-10 uppercase font-bold text-lg">{company?.Comp_Name}</p>
                    </div>
                    <div className="col-span-7">
                        <p className=" flex  uppercase justify-center font-medium">
                            Performance Report From {formatDate(dates?.DATE_FROM || "N/A")} To {formatDate(dates?.DATE_TO || "N/A")}
                        </p>
                    </div>
                </div>

                {/* Table */}
                <div className="mt-1 mx-3 border border-gray-300">
                    <div className="grid grid-cols-12 border-b border-gray-300 py-1">
                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Emp Code</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Empcode}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Pay Code</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.PAY_CODE}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">EmpName</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.EmployeeName}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold ">Emp Shift</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.EMP_SHIFT}</div>
                            </div>
                        </div>



                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Region</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Region}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Department</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Department}</div>
                            </div>
                        </div>


                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Location</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Location}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Designation</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Designation}</div>
                            </div>
                        </div>
                    </div>

                    <table className="table-auto   w-full text-[12px] border-b">
                        <tbody>
                            <tr>
                                <td className="  px-1 py-2 text-left">Date</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="px-1 py-2 text-start">
                                        {Item.date}
                                    </td>
                                ))}
                            </tr>


                            <tr>
                                <td className="  px-1 py-2 text-left">week Day</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="px-1 py-2 text-start">
                                        {Item.day}
                                    </td>
                                ))}
                            </tr>

                        </tbody>
                    </table>

                    <div className="grid grid-cols-12 p-1 border-b py-2">
                        {/* First Row */}
                        <div className="col-span-2  ">Present</div>
                        <div className="col-span-1 "> {Data?.Presents}</div>

                        <div className="col-span-2  ">Over Time</div>
                        <div className="col-span-1  ">{Data?.OT_Duration}</div>
                        <div className="col-span-2 ">Leave</div>
                        <div className="col-span-1 ">{Data?.Leave}</div>
                        <div className="col-span-2 ">Late Hours</div>
                        <div className="col-span-1 ">{Data?.LateHour}</div>

                        {/* Second Row */}

                        <div className="col-span-2  ">Absent</div>
                        <div className="col-span-1  ">{Data?.Absents}</div>
                        <div className="col-span-2  ">Week Off</div>
                        <div className="col-span-1  ">{Data?.WO}</div>
                        <div className="col-span-2  ">Paid Days</div>
                        <div className="col-span-1  ">{Data?.PaidDays}</div>
                        <div className="col-span-2  ">Hours Work</div>
                        <div className="col-span-1  ">{Data?.HoursWorked}</div>

                        {/* Third Row */}


                        <div className="col-span-2 ">Holiday</div>
                        <div className="col-span-1 ">{Data?.Holidays?.toString()}</div>
                        <div className="col-span-2  ">Month Day</div>
                        <div className="col-span-1  ">{Data?.["Month Day"]}</div>
                        <div className="col-span-2  ">Salary Lock By</div>
                        <div className="col-span-1   break-words">{user?.name}</div>
                        <div className="col-span-2  ">Salary Lock Date</div>
                        <div className="col-span-1   break-words">{Data?.["Salary Lock Date"]}</div>
                    </div>

                    <table className="table-auto   w-full text-[12px] ">
                        <tbody>
                            <tr>
                                <td className="  px-1 py-2 text-left">In Time</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.inTime || "0.00"}
                                    </td>
                                ))}
                            </tr>

                            {/* Out Time Row */}
                            <tr>
                                <td className="  px-1 py-2 text-left">Out Time</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.outTime || "0.00"}
                                    </td>
                                ))}
                            </tr>

                            {/* Late (Minutes) Row */}
                            <tr>
                                <td className="  px-1 py-2 text-left">Late (Minutes)</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.lateMinutes || "0.00"}
                                    </td>
                                ))}
                            </tr>

                            {/* Working Hours Row */}
                            <tr>
                                <td className="  px-1 py-2 text-left">Working Hrs</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.workingHours || "0.00"}
                                    </td>
                                ))}
                            </tr>

                            {/* Status Row */}
                            <tr>
                                <td className="  px-1 py-2 text-left">Status</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.status}
                                    </td>
                                ))}
                            </tr>

                            {/* Mispunch Row */}
                            <tr>
                                <td className="  px-1 py-2 text-left">Mispunch</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.mispunch}
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>

                </div>
            </div>




            <div className="hidden print:block" ref={componentRef1}>
                {/* Company Name */}
                <div className="grid grid-cols-12 justify-between items-center mt-2">
                    <div className="col-span-5">
                        <p className="ml-10 uppercase font-bold text-[15px]">{company?.Comp_Name}</p>
                    </div>
                    <div className="col-span-7">
                        <p className=" flex  uppercase justify-center font-medium">
                            Performance Report From {formatDate(dates?.DATE_FROM)} To {formatDate(dates?.DATE_TO )}
                        </p>
                    </div>
                </div>

                {/* Table */}
                <div className="mt-1 mx-3 border border-gray-300">
                    <div className="grid grid-cols-12 border-b border-gray-300 py-1">
                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Emp Code</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Empcode}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Pay Code</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.PAY_CODE}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">EmpName</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.EmployeeName}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold ">Emp Shift</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.EMP_SHIFT}</div>
                            </div>
                        </div>



                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Region</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Region}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Department</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Department}</div>
                            </div>
                        </div>


                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Location</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Location}</div>
                            </div>
                        </div>

                        <div className="col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-4 p-1 font-bold">Designation</div>
                                <div className="col-span-1 p-1">:</div>
                                <div className="col-span-7 p-1">{formData?.Designation}</div>
                            </div>
                        </div>
                    </div>



                    <table className="table-auto   w-full text-[11px] border-b">
                        <tbody>
                            <tr>
                                <td className=" px-1 py-2 text-left">Date</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="px-1 py-2 text-start">
                                        {Item.date}
                                    </td>
                                ))}
                            </tr>

                            <tr>
                                <td className="  px-1 py-2 text-left">week Day</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="px-1 py-2 text-start">
                                        {Item.day}
                                    </td>
                                ))}
                            </tr>

                        </tbody>
                    </table>


                    <div className="grid grid-cols-12 p-1 border-b py-2">
                        
                        <div className="col-span-2  ">Present</div>
                        <div className="col-span-1 "> {Data?.Presents}</div>
                        <div className="col-span-2  ">Over Time</div>
                        <div className="col-span-1  ">{Data?.OT_Duration}</div>
                        <div className="col-span-2 ">Leave</div>
                        <div className="col-span-1 ">{Data?.Leave}</div>
                        <div className="col-span-2 ">Late Hours</div>
                        <div className="col-span-1 ">{Data?.LateHour}</div>

                        <div className="col-span-2  ">Absent</div>
                        <div className="col-span-1  ">{Data?.Absents}</div>
                        <div className="col-span-2  ">Week Off</div>
                        <div className="col-span-1  ">{Data?.WO}</div>
                        <div className="col-span-2  ">Paid Days</div>
                        <div className="col-span-1  ">{Data?.PaidDays}</div>
                        <div className="col-span-2  ">Hours Work</div>
                        <div className="col-span-1  ">{Data?.HoursWorked}</div>

                         
                        <div className="col-span-2 ">Holiday</div>
                        <div className="col-span-1 ">{Data?.Holidays?.toString()}</div>
                        <div className="col-span-2  ">Month Day</div>
                        <div className="col-span-1  ">{Data?.["Month Day"]}</div>
                        <div className="col-span-2  ">Salary Lock By</div>
                        <div className="col-span-1   break-words">{user?.name}</div>
                        <div className="col-span-2  ">Salary Lock Date</div>
                        <div className="col-span-1   break-words">{Data?.["Salary Lock Date"]}</div>

                    </div>


                    <table className="table-auto   w-full text-[10px]">

                        <tbody>

                            <tr>
                                <td className="  px-1 py-2 text-left">In Time</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.inTime}
                                    </td>
                                ))}
                            </tr>

                            <tr>
                                <td className="  px-1 py-2 text-left">Out Time</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.outTime}
                                    </td>
                                ))}
                            </tr>

                            <tr>
                                <td className=" px-1 py-2 text-left">Late (Mint)</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.lateMinutes || "0.00"}
                                    </td>
                                ))}
                            </tr>

                            <tr>
                                <td className="  px-1 py-2 text-left">Working Hrs</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.workingHours}
                                    </td>
                                ))}
                            </tr>

                            {/* Status Row */}
                            <tr>
                                <td className="  px-1 py-2 text-left">Status</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.status}
                                    </td>
                                ))}
                            </tr>

                            {/* Mispunch Row */}
                            <tr>
                                <td className="  px-1 py-2 text-left">Mispunch</td>
                                {apiData?.map((Item: any, index) => (
                                    <td key={index} className="  px-1 py-2 text-start">
                                        {Item.mispunch}
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>



                </div>
            </div>

            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}