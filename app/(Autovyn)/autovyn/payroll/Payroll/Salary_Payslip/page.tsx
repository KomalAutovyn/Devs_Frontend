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
import EselectAll from "./EselectAll";
import SelectSearch from "@/components/atoms/Select";
import { FaUsers } from "react-icons/fa";


export default function SalarySilp() {


  function showSideAlert(message, type) {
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


  const user = useCurrentUser();

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const EmpTypeOption = [
    {value: "1", label: "Regular"},
    {value: "2", label: "Casual"},
  ]


  const [divisionoption, setDivisionoption] = useState([]);
  const [loc_code, setloc_code] = useState([])
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    Month: "",
    Year: "",
    EmpCode: "",
    tran_id: null,
    loc_code: null,
    EMPLOYEETYPE: "",
    DIVISION: "",
    EmpType: "",
  });

  const [Data, setData] = useState<any>();
  const [empcode, setEmpcode] = useState([]);
  const [companyName, setCompanyName] = useState({})

  useEffect(() => {
    if (formData.loc_code) {
      fetchData();
    }
  }, [formData.loc_code]);
  const fetchData = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/employee/findAllForSalary`,
      {
        Loc_code: `${formData.loc_code}`,
      },
      {
        headers: {
          compcode: user?.Comp_Code, name: user?.name,
        },
      }
    );
    setEmpcode(response.data?.data);
  };



  useEffect(() => {
    fetchData1();
  }, []);
  const fetchData1 = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/masters`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      setloc_code(response?.data?.data?.LOCATION)
      setDivisionoption(response?.data?.data?.SECTION)
      console.log("Data fetched successfully:", response);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };





  const PaySlip = async () => {
    const { Month, Year, EmpCode, loc_code, DIVISION, EMPLOYEETYPE, EmpType } = formData || {};

    // Input validation
    const validationMap = [
      { field: Month, message: "Please select a Month" },
      { field: Year, message: "Please select a Year" },
      { field: EmpCode, message: "Please select an Employee Code" },
      { field: loc_code, message: "Please select a Location Code" },
      // { field: DIVISION, message: "Please select a Department" },
    ];

    for (const { field, message } of validationMap) {
      if (!field) {
        showSideAlert(message, "warning");
        return;
      }
    }

    try {
      setIsLoading(true);
      const { start, end } = calculateDates(Year, Month, Month, 1);
      const empCodes = Array.isArray(EmpCode) ? EmpCode : [EmpCode];
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/mobile/PaySlipDataWeb`,
        {
          location: loc_code,
          department: DIVISION,
          empcode: empCodes,
          dateFrom: start,
          dateto: end,
          employeeType: EMPLOYEETYPE,
          EmpType: EmpType,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log("Response from PaySlipDataWeb:", response);
      const resData = response.data?.data;

      if (resData?.length > 0) {
        setData(resData);
        setCompanyName(resData[0]?.comp_name || "N/A");
        showSideAlert("Data fetched successfully", "success");
      } else {
        setData([]);
        setCompanyName("N/A");
        showSideAlert("No Data Found", "warning");
      }

    } catch (error) {
      console.log("Error fetching payslip data:", error);
      Swal.fire("Error", "Failed to fetch salary slip data. Please check inputs.", "error");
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
      const scale = 2; // Adjust scale for high-resolution canvas
      const canvas = await html2canvas(input, {
        logging: true,
        useCORS: true,
        scale, // Higher resolution
        backgroundColor: null,
      });

      // Compress the image further by reducing the quality
      const imgData = canvas.toDataURL("image/png", 0.95); // High-quality image
      const pdf = new jsPDF("l", "mm", "a4");

      const imgWidth = 287; // A4 landscape width in mm
      const pageHeight = 210; // A4 landscape height in mm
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

      // Prepare form data for email API
      const newformData = new FormData();
      newformData.append("file", pdfBlob, `Salary_Register_${formData.Month}_${formData.Year}.pdf`);
      newformData.append("month", formData.Month);
      newformData.append("year", formData.Year);
      newformData.append("empcode", formData.EmpCode);

      // Send the PDF as an email attachment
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

      console.log("PDF uploaded successfully:", response.data);
    } catch (error) {
      console.error("Error generating or sending PDF:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to send email. Please try again.",
      });
    }
  };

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

  const [message, setmessage] = useState(false)

  const generatePDF = async () => {
    const input = componentRef.current;

    if (!input) {
      console.error("Reference to the component is null or undefined.");
      return;
    }

    const originalStyle = input.style.color;
    input.style.color = "black";

    try {
      setmessage(true);
      const canvas = await html2canvas(input, {
        scale: 0.80,
        useCORS: true,
        backgroundColor: "#ffffff",
        windowWidth: input.scrollWidth,
        windowHeight: input.scrollHeight
      });

      const imgData = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Handle multiple pages
      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Dynamic filename
      const month = formData?.Month || "UnknownMonth";
      const year = formData?.Year || "UnknownYear";
      pdf.save(`Salary_Register_${month}_${year}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setmessage(false)
      input.style.color = originalStyle;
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

  return (
    <div>
      <div className=" w-full mt-0 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10">

      <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase flex gap-x-2 justify-between">

              <FaUsers size={34} className="" title="Payroll" /> Employee Salary Slip
            </div>
            <Button variant={"print"} onClick={() => window.history.back()}>
              Back
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2 p-3">
          <div className="col-span-12 md:col-span-6 lg:col-span-1">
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


          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <SelectSearch
              title={"Location"}
              options={loc_code}
              name={"loc_code"}
              selectedValue={formData?.loc_code}
              handleInputChange={handleInputChange}
            />
          </div>


          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <EselectAll
              h={"9"}
              title={"Employee Name"}
              option={empcode}
              name={"EmpCode"}
              initialValue={formData.EmpCode}
              isMulti={true}
              handleInputChange={handleInputChange}
            />
          </div>




          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <SelectSearch
              options={divisionoption}
              title="Department"
              name="DIVISION"
              selectedValue={formData?.DIVISION?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <SelectSearch
              options={EmpTypeOption}
              title="Employee Type"
              name="EmpType"
              selectedValue={formData?.EmpType?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12 md:col-span-3 lg:col-span-3 flex mt-5 gap-x-2">
            <Button className="mr-1 mt-1" variant={"update"} onClick={PaySlip}>show</Button>
            <Button className="mr-1 mt-1" variant={"save"} disabled={message} onClick={generatePDF}>Download PDF</Button>

            {message && (
              <div style={{ marginTop: "10px", color: "blue" }}>
                Downloading your PDF in progress...

              </div>
            )}
            {/* <Button className="mr-1 mt-1" variant={"print"} onClick={handlePrint}>PrintOut</Button> */}


          </div>
        </div>
      </div>
      <div className="overflow-auto max-w-full mt-20" ref={componentRef}>
        {Data?.map((employeeData: any, index: any) => {
          const netSalary = parseFloat(employeeData?.["Net Salary"] || "0");
          const netSalaryInWords = convertAmountToWords(netSalary);

          return (
            <div key={index}>
              <div className="grid grid-cols-12 justify-between ml-1 mr-1 mt-[112px]">
                <div className="col-span-12 md:col-span-5">
                  <p className="flex ml-10 uppercase text-end font-bold text-[20px]">{companyName}</p>
                </div>
                <div className="col-span-12 md:col-span-7 flex justify-center items-center">
                  <p className="flex uppercase justify-center font-medium">SALARY REGISTER FOR THE MONTH OF {Month.find((m) => m.value === formData.Month)?.label?.toUpperCase()}-{formData.Year}</p>
                </div>
              </div>

              <div className="grid grid-cols-12 border-t border-l border-r border-b border-gray-300 ml-4 mr-4 mt-3 overflow-x-auto min-w-[1100px]">
                <div className="col-span-12 grid grid-cols-12">
                  <div className="col-span-4">
                    <div className="grid grid-cols-12">
                      <div className="col-span-12"><p className="ml-[5px]">Employee Particulars</p></div>
                      <div className="col-span-12 mt-2"><p className="border-b"></p></div>

                      <div className="col-span-4 ml-[5px]">Employee Code</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.["Employee Code"] || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">Employee Name</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.["Employee Name"] || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">Father's Name</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.["FATHERNAME"] || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">Designation</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.Designation || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">Location</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.Branch || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">Department</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.Department || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">BANK</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.["Bank Name"] || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">A/c No.</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.["Account No"] || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">IFSC.</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.["IFSC Code"] || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">Date of Joining</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{new Date(employeeData?.["Joining Date"]).toLocaleDateString("en-GB") || "N/A"}</div>

                      <div className="col-span-4 ml-[5px]">PF No.</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.pfnumber || "0.00"}</div>

                      <div className="col-span-4 ml-[5px]">ESI No.</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.esinumber || "0.00"}</div>

                      <div className="col-span-4 ml-[5px]">UAN No.</div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-7">{employeeData?.UAN_NO || "0.00"}</div>
                    </div>
                  </div>

                  <div className="col-span-2 border-l border-r">
                    <div className="grid grid-cols-12">
                      <div className="col-span-12"><p className="ml-[5px]">Days</p></div>
                      <div className="col-span-12 mt-2"> <p className="border-b"></p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Present</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.Present_days || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Absent</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.ABSENTVALUE || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Holiday</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.Holiday_Leaves || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Leave</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.LEAVEVALUE || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">W.Off</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.off_days || "0.00"}</p></div>
                    </div>
                  </div>

                  <div className="col-span-2 border-r">
                    <div className="grid grid-cols-12">
                      <div className="col-span-12"><p className="ml-[5px]">Basic</p></div>
                      <div className="col-span-12 mt-2"><p className="border-b"></p></div>

                      <div className="col-span-6"><p className="ml-[5px]">Basic</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.["Basic DA"] || "0.00"}</p></div>

                      <div className="col-span-6"><p className="ml-[5px]">DA</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.DA || "0.00"}</p></div>

                      <div className="col-span-6"><p className="ml-[5px]">HRA</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.HRA || "0.00"}</p></div>

                      <div className="col-span-6"><p className="ml-[5px]">Conv.</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.CONVEN || "0.00"}</p></div>

                      <div className="col-span-6"><p className="ml-[5px]">Washing</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.wa || "0.00"}</p></div>

                      <div className="col-span-6"><p className="ml-[5px]">Medical</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.medical || "0.00"}</p></div>
                    </div>
                  </div>

                  <div className="col-span-2 border-r">
                    <div className="grid grid-cols-12">
                      <div className="col-span-12"> <p className="ml-[5px]">Earning</p> </div>
                      <div className="col-span-12 mt-2"><p className="border-b"></p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Basic</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.["Basic DA Calc"] || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">DA</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">0.00</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">HRA</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.["HRA Calc"] || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Conv.</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.["CONVEN_Earn"] || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Washing</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.WaCalc || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Medical</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.medical_Calc || "0.00"}</p></div>
                    </div>
                  </div>

                  <div className="col-span-2">
                    <div className="grid grid-cols-12">
                      <div className="col-span-12"> <p className="ml-[5px]">Deductions</p></div>
                      <div className="col-span-12 mt-2">  <p className="border-b"></p></div>
                      <div className="col-span-6"><p className="ml-[5px]">ESI</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.esic || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">PF</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.["PROV. FUND"] || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Loan</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.Loan || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">TDS.</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.tds || "0.00"}</p></div>

                      <div className="col-span-6"><p className="ml-[5px]">Other</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.["Other ded."] || "0.00"}</p></div>
                      <div className="col-span-6"><p className="ml-[5px]">Prof. Tax</p></div>
                      <div className="col-span-1">:</div>
                      <div className="col-span-5"><p className="ml-[5px]">{employeeData?.["P.Tax"] || "0.00"}</p></div>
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
                      <p>{employeeData?.["Days Paid"] || "0.00"}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="flex justify-center">{employeeData?.["Salary Monthly Rate"]}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="flex justify-center">{employeeData?.["total Wages"]}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="flex justify-center">{employeeData?.["Total Deductions"]}</p>
                    </div>
                  </div>
                </div>

                <div className="col-span-12 w-full border-b border-dashed mt-2"></div>
                <div className="col-span-9">
                  <p className="ml-3">(Rupees {netSalaryInWords} Only)</p>
                </div>
                <div className="col-span-3 flex justify-around pb-2">
                  <p>Amount Paid:</p>
                  <p>₹{netSalary}</p>
                </div>
                <div className="col-span-12 flex justify-center border-t mb-2">
                  <p className="text-[20px]">This is a computer generated statement, hence no signature required.</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  )
}