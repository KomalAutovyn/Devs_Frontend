"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import Swal from "sweetalert2";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { FaUsers } from "react-icons/fa";


export default function SalarySilp() {
    const user = useCurrentUser();
    function showSideAlert(message: any, type: any) {
        const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            customClass: {
                container: "side-alert-container",
                popup: `side-alert-${type}`,
                title: "side-alert-title",
                icon: "side-alert-icon",
            },
        });

        Toast.fire({
            icon: type,
            title: message,
        });
    }

    const handleInputChange = (name: any, value: any) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        Month: "",
        Year: "",
        EmpCode: user?.EMPCODE,
        tran_id: null,
        loc_code: null,
    });

    const [Data, setData] = useState<any>();
    const [empcode, setEmpcode] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/employee/all`,
                {
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setEmpcode(response.data?.data);
        };
        fetchData();
    }, []);


    const PaySlip = async () => {
        console.log(formData, "formData");

        const { Month, Year } = formData || {};

        if (!Month) {
            showSideAlert("Please select a month", "warning");
            return;
        }

        if (!Year) {
            showSideAlert("Please select a year", "warning");
            return;
        }

        try {
            setIsLoading(true)
            const dates = calculateDates(Year, Month, Month, 1);
            console.log(dates, "Date Range");

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/mobile/PaySlipDataWeb`,
                {
                    empcode: user?.EMPCODE,
                    dateFrom: dates.start,
                    dateto: dates.end,
                    location: user?.branch
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(response, "PaySlipData");

            const paySlipData = response.data?.data?.[0];

            if (paySlipData) {
                setData(paySlipData);
                showSideAlert("Payslip data loaded", "success");
            } else {
                setData(null);
                showSideAlert("No payslip data found for selected period", "warning");
            }

        } catch (error) {
            console.error("Error fetching payslip:", error);
            Swal.fire("Error", "Failed to fetch salary slip data. Please check inputs or try again later.", "error");
        } finally {
            setIsLoading(false);
        }
    };


    const calculateDates = (year: any, monthStart: any, monthEnd: any, month: any) => {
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
    };


    const generateFinancialYearsArray = () => {
        const currentYear = new Date().getFullYear();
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

    const Year = generateFinancialYearsArray();



    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });


    const SendEmail = async () => {
        const input = componentRef.current;
        try {
            const dpi = 300;
            const scale = 2;
            const canvas = await html2canvas(input, {
                logging: true,
                useCORS: true,
                scale,
                backgroundColor: null,
            });
            const imgData = canvas.toDataURL("image/png", 0.95);
            const pdf = new jsPDF("l", "mm", "a4");

            const imgWidth = 287;
            const pageHeight = 210;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            let position = 5;

            pdf.addImage(imgData, "PNG", 5, position, imgWidth, imgHeight, undefined, "FAST");
            heightLeft -= pageHeight;

            while (heightLeft > 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, "PNG", 5, position, imgWidth, imgHeight, undefined, "FAST");
                heightLeft -= pageHeight;
            }
            const pdfBlob = pdf.output("blob");
            const newformData = new FormData();
            newformData.append("file", pdfBlob, `Salary_Register_${formData.Month}_${formData.Year}.pdf`);
            newformData.append("month", formData.Month);
            newformData.append("year", formData.Year);
            newformData.append("empcode", formData.EmpCode);

            const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/sendEmailSalary/sendEmailSalary`, newformData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    compcode: user?.Comp_Code, name: user?.name,
                },
            });

            Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Email sent successfully.",
            });

        } catch (error) {
            console.error("Error generating or sending PDF:", error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to send email. Please try again.",
            });
        }
    };


    function convertAmountToWords(amount: number): string {
        const ones = [
            "", "One", "Two", "Three", "Four", "Five", "Six",
            "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
            "Thirteen", "Fourteen", "Fifteen", "Sixteen",
            "Seventeen", "Eighteen", "Nineteen"
        ];

        const tens = [
            "", "", "Twenty", "Thirty", "Forty", "Fifty",
            "Sixty", "Seventy", "Eighty", "Ninety"
        ];

        const numToWords = (num: number): string => {
            if (num < 20) return ones[num];
            if (num < 100)
                return tens[Math.floor(num / 10)] + (num % 10 ? " " + ones[num % 10] : "");
            if (num < 1000)
                return ones[Math.floor(num / 100)] + " Hundred" + (num % 100 ? " " + numToWords(num % 100) : "");
            if (num < 100000)
                return numToWords(Math.floor(num / 1000)) + " Thousand" + (num % 1000 ? " " + numToWords(num % 1000) : "");
            if (num < 10000000)
                return numToWords(Math.floor(num / 100000)) + " Lakh" + (num % 100000 ? " " + numToWords(num % 100000) : "");
            return numToWords(Math.floor(num / 10000000)) + " Crore" + (num % 10000000 ? " " + numToWords(num % 10000000) : "");
        };

        const amountFixed = amount.toFixed(2);
        const [rupeesStr, paiseStr] = amountFixed.split(".");
        const rupees = parseInt(rupeesStr, 10);
        const paise = parseInt(paiseStr, 10);

        let result = "";
        if (rupees > 0) {
            result += numToWords(rupees) + " Rupees";
        }
        if (paise > 0) {
            result += (rupees > 0 ? " And " : "") + numToWords(paise) + " Paise";
        }

        return result || "Zero";
    }

    const netSalary = Data?.["Net Salary"] || 0;
    const netSalaryInWords = netSalary ? convertAmountToWords(netSalary) : "";

    const Month = [
        { value: "1", label: "January" },
        { value: "2", label: "February" },
        { value: "3", label: "March" },
        { value: "4", label: "April" },
        { value: "5", label: "May" },
        { value: "6", label: "June" },
        { value: "7", label: "July" },
        { value: "8", label: "August" },
        { value: "9", label: "September" },
        { value: "10", label: "October" },
        { value: "11", label: "November" },
        { value: "12", label: "December" },
    ];


    const generatePDF = () => {
        const input = componentRef.current;

        if (!input) {
            console.error("Reference to the component is null or undefined.");
            return;
        }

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

                // Add the first page
                pdf.addImage(imgData, "PNG", 5, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;

                // Add additional pages if necessary
                while (heightLeft > 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, "PNG", 5, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;
                }

                // Save the PDF file
                const month = formData?.Month || "UnknownMonth";
                const year = formData?.Year || "UnknownYear";

                pdf.save(`Salary_Register_${month}_${year}.pdf`);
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
                            <FaUsers size={30} className="" title="Payroll" />  Self Salary Slip
                        </div>
                        <Button variant={"print"} onClick={() => window.history.back()}>
                            Back
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-2 p-3">
                    <div className="col-span-12 md:col-span-6 lg:col-span-2">
                        <Eselect
                            h={"9"}
                            title={"Month"}
                            option={Month}
                            name={"Month"}
                            initialValue={formData.Month}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 md:col-span-6 lg:col-span-2">
                        <Eselect
                            h={"9"}
                            title={"Year"}
                            option={Year}
                            name={"Year"}
                            initialValue={formData.Year}
                            handleInputChange={handleInputChange}

                        />
                    </div>
                    {/* <div className="col-span-12 md:col-span-6 lg:col-span-3">

                        <Ainput
                            title="Employee Code"
                            type="text"
                            name="EmpCode"
                            value={user?.EMPCODE}
                            handleInputChange={handleInputChange}
                            readOnly
                        />
                    </div> */}
                    <div className="col-span-12 md:col-span-3 lg:col-span-3 flex mt-5 gap-x-2">
                        <Button className="mr-1 mt-1" variant={"outline"} onClick={PaySlip}>Show</Button>
                        <Button className="mr-1 mt-1 hidden md:block" variant={"update"} onClick={SendEmail}>
                            Send Email
                        </Button>
                        <Button className="mr-1 mt-1 hidden md:block" variant={"save"} onClick={generatePDF}>
                            Download PDF
                        </Button>
                        {/* <Button className="mr-1 mt-1" variant={"print"} onClick={handlePrint}>PrintOut</Button> */}
                    </div>
                </div>
            </div>



            {/* hidden print:block */}
            <div className="overflow-auto max-w-full" ref={componentRef}>
                <div className="grid grid-cols-12 justify-between ml-1 mr-1">
                    <div className="col-span-12 md:col-span-5">
                        <p className="flex ml-10 uppercase text-end font-bold text-[20px]">{Data?.comp_name}</p>
                    </div>
                    <div className="col-span-12 md:col-span-7">
                        <p className="flex uppercase justify-center font-medium">SALARY REGISTER FOR THE MONTH OF {Month.find((m) => m.value === formData.Month)?.label?.toUpperCase()}-{formData.Year}</p>
                    </div>
                </div>

                <div className="grid grid-cols-12 border-t border-l border-r border-b border-gray-300 ml-4 mr-4 mt-3 overflow-x-auto min-w-[1200px]">
                    <div className="col-span-12 grid grid-cols-12">
                        <div className="col-span-4">
                            <div className="grid grid-cols-12">
                                <div className="col-span-12">
                                    <p className="ml-[5px]">Employee Particulars</p>
                                </div>
                                <div className="col-span-12 mt-2">
                                    <p className="border-b"></p>
                                </div>

                                <div className="col-span-4 ml-[5px]">Employee Code</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.["Employee Code"] || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">Employee Name</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.["Employee Name"] || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">Father's Name</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.["FATHERNAME"] || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">Designation</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.Designation || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">Location</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.Branch || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">Department</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.Department || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">BANK</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.["Bank Name"] || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">A/c No.</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.["Account No"] || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">IFSC.</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.["IFSC Code"] || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">Date of Joining</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{new Date(Data?.["Joining Date"]).toLocaleDateString("en-GB") || "N/A"}</div>

                                <div className="col-span-4 ml-[5px]">PF No.</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.pfnumber || "0.00"}</div>

                                <div className="col-span-4 ml-[5px]">ESI No.</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.esinumber || "0.00"}</div>

                                <div className="col-span-4 ml-[5px]">UAN No.</div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-7">{Data?.UAN_NO || "0.00"}</div>
                            </div>
                        </div>

                        <div className="col-span-2 border-l border-r">
                            <div className="grid grid-cols-12">
                                <div className="col-span-12">
                                    <p className="ml-[5px]">Days</p>
                                </div>

                                <div className="col-span-12 mt-2">
                                    <p className="border-b"></p>
                                </div>
                                <div className="col-span-6"><p className="ml-[5px]">Present</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.Present_days || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Absent</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.ABSENTVALUE || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Holiday</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.Holiday_Leaves || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Leave</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.LEAVEVALUE || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">W.Off</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.off_days || "0.00"}</p></div>
                            </div>
                        </div>

                        <div className="col-span-2 border-r">
                            <div className="grid grid-cols-12">
                                <div className="col-span-12">
                                    <p className="ml-[5px]">Basic</p>
                                </div>
                                <div className="col-span-12 mt-2">
                                    <p className="border-b"></p>
                                </div>
                                <div className="col-span-6"><p className="ml-[5px]">Basic</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.["Basic DA"] || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">DA</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.DA || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">HRA</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.HRA || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Conv.</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.CONVEN || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Washing</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.wa || "0.00"}</p></div>

                                <div className="col-span-6"><p className="ml-[5px]">Medical</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.medical || "0.00"}</p></div>
                            </div>
                        </div>

                        <div className="col-span-2 border-r">
                            <div className="grid grid-cols-12">
                                <div className="col-span-12">
                                    <p className="ml-[5px]">Earning</p>
                                </div>

                                <div className="col-span-12 mt-2">
                                    <p className="border-b"></p>
                                </div>
                                <div className="col-span-6"><p className="ml-[5px]">Basic</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.["Basic DA Calc"] || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">DA</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">0.00</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">HRA</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.["HRA Calc"] || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Conv.</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.["CONVEN_Earn"] || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Washing</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.WaCalc || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Medical</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.medical_Calc || "0.00"}</p></div>
                            </div>
                        </div>

                        <div className="col-span-2">
                            <div className="grid grid-cols-12">
                                <div className="col-span-12">
                                    <p className="ml-[5px]">Deductions</p>
                                </div>

                                <div className="col-span-12 mt-2">
                                    <p className="border-b"></p>
                                </div>
                                <div className="col-span-6"><p className="ml-[5px]">ESI</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.esic || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">PF</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.["PROV. FUND"] || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">Loan</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.Loan || "0.00"}</p></div>
                                <div className="col-span-6"><p className="ml-[5px]">TDS.</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.tds || "0.00"}</p></div>

                                <div className="col-span-6"><p className="ml-[5px]">Other</p></div>
                                <div className="col-span-1">:</div>
                                <div className="col-span-5"><p className="ml-[5px]">{Data?.["Other ded."] || "0.00"}</p></div>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 border-t border-dotted mt-1">
                        <div className="grid grid-cols-12">
                            <div className="col-span-4">
                                <p className="flex justify-around">TOTAL--></p>
                            </div>

                            <div className="col-span-2 flex justify-around">
                                <p>Paid Days:</p>
                                <p>{Data?.["Days Paid"] || "0.00"}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="flex justify-center">{Data?.["Salary Monthly Rate"]}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="flex justify-center">{Data?.["total Wages"]}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="flex justify-center">{Data?.["Total Deductions"]}</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 w-full border-b border-dashed mt-2"></div>
                    <div className="col-span-9">
                        <p className="ml-3">(RUPEES {netSalaryInWords} ONLY)</p>
                    </div>
                    <div className="col-span-3 flex justify-around pb-2">
                        <p>Amount Paid:</p>
                        <p>{netSalary}</p>
                    </div>
                    <div className="col-span-12 flex justify-center border-t mb-2">
                        <p className="text-[20px]">This is a computer generated statement, hence no signature required.</p>
                    </div>
                </div>
            </div>

            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}