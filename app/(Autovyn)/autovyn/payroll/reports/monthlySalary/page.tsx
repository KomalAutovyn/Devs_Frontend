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
import { FaUsers } from "react-icons/fa";
import { useEffect, useState } from "react";
import ReportsRights from "@/components/Templates/ReportsRights";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaFilePdf } from "react-icons/fa";
import { useSearchParams, usePathname } from "next/navigation";

import { FiDownload } from "react-icons/fi";
import Swal from "sweetalert2";




export default function Attendance_Summary_Report() {

  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 5000,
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




  const pathname = usePathname(); // This gets the current URL pathname

  const activeRoute = '/autovyn/payroll/reports/Salary_Report';

  const isActive = pathname == activeRoute;



  const user = useCurrentUser();

  const [Location, setLocation] = useState([]);


  const [options, setOptions] = useState(null);
  const [UserCode, setUserCode] = useState(null);
  const [isClicked, setisClicked] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customTemplateName, setCustomTemplateName] = useState("");


  const currentDate = new Date();

  const [dates, setDates] = useState({
    branch: user?.branch,
    SalMnth: currentDate.getMonth() + 1,
    monthTo: currentDate.getMonth() + 2,
    salyear: currentDate.getFullYear(),
    Report_Type: null,
    DATE_FROM: null,
    DATE_TO: null,
    EMPLOYEE: [],
    SALARY: [],
    EARN: [],
    DAYS: [],
    DEDUCTION: [],
    PF: [],
    location: [],
    BANKDETAILS: [],
    empType: "both",
  });

  const employeeTypes = [
    { label: "Both", value: "both" },
    { label: "Regular", value: "regular" },
    { label: "Casual", value: "casual" },
  ];



  const EMLPOYEE = [
    { label: "REGION", value: 1 },
    { label: "LOCATION", value: 2 },
    { label: "DIVISION", value: 3 },
    { label: "DEPARTMENT", value: 4 },
    { label: "DESIGNATION", value: 5 },
    { label: "EmpCode", value: 6 },
    { label: "GENDER", value: 7 },
    { label: "Last Working Date", value: 8 },
    { label: "DOJ", value: 9 },
    { label: "PayCode", value: 10 },
    { label: "DOB", value: 11 },
    { label: "Father Name", value: 13 },
    { label: "EmpName", value: 12 },
    { label: "Mode of Pay", value: 14 },
    { label: "Bank Name", value: 15 },
    { label: "Bank Account No", value: 16 },
    { label: "IFSC Code", value: 17 },
    { label: "Emp AC Name", value: 18 },
    { label: "Final Amount", value: 63 },

  ];
  const BANKDETAILS = [
    { label: "Mode of Pay", value: 14 },
    { label: "Bank Name", value: 15 },
    { label: "Bank Account No", value: 16 },
    { label: "IFSC Code", value: 17 },
    { label: "Emp AC Name", value: 18 },
    { label: "Final Amount", value: 63 },
  ];

  const SALARY = [
    { label: "GROSS", value: 19 },
    { label: "BASIC", value: 20 },
    { label: "HRA", value: 21 },
    { label: "Conveyance", value: 22 },
    { label: "Medical", value: 23 },
    { label: "Washing", value: 38 },
    { label: "Other", value: 24 },

  ];
  const DAYS = [
    { label: "Month Day", value: 25 },
    { label: "Present Day", value: 26 },
    { label: "Off Day", value: 27 },
    // { label: "W off", value: 28 },
    { label: "PD", value: 29 },
    { label: "Leave", value: 56 },
    { label: "Holiday Leave", value: 60 },
    { label: "Absent Value", value: 61 },
  ];

  const EARN = [
    { label: " Earn Basic", value: 30 },
    { label: " Earn HRA", value: 31 },
    { label: " Earn Conveyance", value: 32 },
    { label: " Earn Medical All", value: 33 },
    { label: " Other Earn", value: 34 },
    { label: " Washing Earn", value: 62 },
  ];
  const DEDUCTION = [
    { value: 35, label: "TDS" },
    { value: 36, label: "MOB DED" },
    { value: 37, label: "ADVANCE" },
    // { value: 38, label: "UNIFORM" },
    // { value: 39, label: "OTHER" },
    { value: 40, label: "IPAD" },
    { value: 41, label: "ARREAR" },
    { value: 42, label: "MISC DED" },
    { value: 43, label: "MED CLAIM" },
    { value: 44, label: "NEW UNIFORM" },
    { value: 45, label: "LOAN ADVANCE" },
    // { value: 46, label: "OTHER ADVANCE" },
    { value: 47, label: "PENULTY" },
    { value: 48, label: "OUTSTANDING" },
    // { value: 49, label: "INCENTIVE" },
  ];
  const PF = [
    { label: " PF Employee", value: 50 },
    { label: "ESIC Employee", value: 51 },
    { label: "LWF Employee", value: 52 },
    { label: "PF Employer", value: 53 },
    { label: "Esic Employer", value: 54 },
    { label: "LWF Employer", value: 55 },
    { label: " PF EDLI ", value: 57 },
    { label: " PF Employer Admin ", value: 58 },
    { label: " Emplr Pension Scheme ", value: 59 },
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

        console.log(response.data?.data?.Location[0], "shivam")
        console.log(response.data?.data?.Location, "gaur")

        setLocation(response.data?.data?.Location[0] || []);



      } catch (err) {
        console.log(err);
      }
    };
    fetch();
  }, [user?.branch]);

  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);





  const saveUserData1 = async () => {
    setisClicked(true);

    const selectFields = [
      ...(dates.EMPLOYEE || []),
      ...(dates.SALARY || []),
      ...(dates.DAYS || []),
      ...(dates.EARN || []),
      ...(dates.DEDUCTION || []),
      ...(dates.PF || []),
    ];



    const formData = {
      salyear: dates?.salyear,
      SalMnth: dates?.SalMnth,
      location: dates?.location?.length ? dates.location : null,
      empType: dates?.empType,
      selectFields: selectFields,
    };

    console.log(location, "location")



    try {

      console.log(formData, "shivam")
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/hrmsreport/MonthlySalaryReport`,
        formData,
        {
          responseType: "blob",
          headers: {
            "Content-Type": "application/json",
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );

      const blob = new Blob([result.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Monthly_Salary_Report.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
      showSideAlert("Report downloaded successfully", "success");

      await axios.post(`${process.env.NEXT_PUBLIC_URL}/hrmsreport/saveSalaryTemplate`, {
        user_code: user?.name,
        template_name: `AutoTemplate_${formData.salyear}_${formData.SalMnth}`,
        selectedFields: selectFields,
        location: formData.location,
      }, {
        headers: { compcode: user?.Comp_Code },
      });
    } catch (error) {
      console.error("Download failed:", error);

      showSideAlert("Failed to generate salary report.", "error");

    } finally {
      setisClicked(false);
    }
  };


  const handleDownloadAndSave = async (selectedTemplate, templateName) => {
    if (!dates?.location?.length) {
      showSideAlert("Location is required.", "error");
      return
    }

    setisClicked(true);

    const selectFields = [
      ...(dates.EMPLOYEE || []),
      ...(dates.SALARY || []),
      ...(dates.DAYS || []),
      ...(dates.EARN || []),
      ...(dates.DEDUCTION || []),
      ...(dates.PF || []),
    ];

    const formData = {
      salyear: dates?.salyear,
      SalMnth: dates?.SalMnth,
      location: dates?.location?.length ? dates.location : null,
      empType: dates?.empType,
      selectFields: selectFields,
    };

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/hrmsreport/MonthlySalaryReport`,
        formData,
        {
          responseType: "blob",
          headers: {
            "Content-Type": "application/json",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const blob = new Blob([result.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Monthly_Salary_Report.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
      showSideAlert("Report downloaded successfully", "success");

      // Save template
      await axios.post(`${process.env.NEXT_PUBLIC_URL}/hrmsreport/saveSalaryTemplate`, {
        user_code: user?.name,
        template_name: templateName,
        selectedTemplate: selectedTemplate || "",
        selectedFields: selectFields,
        location: formData.location,
      }, {
        headers: { compcode: user?.Comp_Code },
      });

    } catch (error) {
      console.error("Download failed:", error);
      showSideAlert("Failed to generate salary report.", "error");
    } finally {
      setisClicked(false);
    }
  };


  useEffect(() => {
    const fetchTemplates = async () => {
      const result = await axios.get(`${process.env.NEXT_PUBLIC_URL}/hrmsreport/getSalaryTemplates`, {
        params: { user_code: user?.name },
        headers: { compcode: user?.Comp_Code },
      });
      setTemplates(result.data);
    };
    fetchTemplates();
  }, []);


  const loadTemplateData = async (templateId) => {
    try {
      const result = await axios.get(`${process.env.NEXT_PUBLIC_URL}/hrmsreport/getTemplateById`, {
        params: { id: templateId },
        headers: { compcode: user?.Comp_Code },
      });

      const data = result.data;
      const selectedFields = JSON.parse(data.selected_fields || "[]");
      const location = JSON.parse(data.location_fields || "[]");

      const EMPLOYEE = selectedFields.filter(val => val >= 1 && val <= 18);
      const SALARY = selectedFields.filter(val => val >= 19 && val <= 24);
      const DAYS = selectedFields.filter(val => (val >= 25 && val <= 29) || [56, 60, 61].includes(val));
      const EARN = selectedFields.filter(val => val >= 30 && val <= 33);
      const DEDUCTION = selectedFields.filter(val => val >= 35 && val <= 48);
      const PF = selectedFields.filter(val => val >= 50 && val <= 59);

      setDates((prev) => ({
        ...prev,
        EMPLOYEE,
        SALARY,
        DAYS,
        EARN,
        DEDUCTION,
        PF,
        location,
      }));

      // ✅ Show success message
      showSideAlert("Template data fetched successfully", "success"); // ← You can change this to toast or alert
    } catch (error) {
      console.error("Failed to load template:", error);
      showSideAlert("Failed to fetch template data", "error");
    }
  };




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

  const handleCheckboxChange = (field, value) => {
    const updated = dates[field].includes(value)
      ? dates[field].filter((v) => v !== value)
      : [...dates[field], value];
    handleDateChange(field, updated);
  };

  const handleSelectAllChange = (field, options) => {
    const allValues = options?.map((opt) => opt.value);
    const isAllSelected = dates[field]?.length === allValues?.length;
    handleDateChange(field, isAllSelected ? [] : allValues);
  };







  return (
    <div className="grid grid-cols-12 p-2 rounded-md gap-4">
      <div className="col-span-12 shadow rounded-lg">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 items-center flex justify-between">
          <div className="flex items-center justify-between w-full gap-4">
            <div className="flex items-center gap-2">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <MediumTitle text={"Monthly Salary Register"} />
            </div>

            <Button variant={"print"} onClick={() => history.back()}>Back</Button>
          </div>

        </div>

        <Card>
          <CardContent>
            <div className="grid grid-cols-12 gap-2 px-0 p-2 rounded-md">
              {/* Left Section - All Input Filters */}
              <div className="lg:col-span-12 md:col-span-12 col-span-12">
                <div className="flex flex-wrap gap-4 items-end">
                  {/* Year */}
                  <div className="w-full md:w-[20%]">
                    <SelectSearch
                      selectedValue={dates.salyear?.toString()}
                      options={yearoptions}
                      title={"Year"}
                      name={"salyear"}
                      handleInputChange={handleDateChange}
                    />
                  </div>

                  {/* Month */}
                  <div className="w-full md:w-[20%]">
                    <SelectSearch
                      selectedValue={dates.SalMnth?.toString()}
                      options={monthsArray}
                      title={"Month"}
                      name={"SalMnth"}
                      handleInputChange={handleDateChange}
                    />
                  </div>

                  <div className="w-full md:w-[20%]">
                    <SelectSearch
                      selectedValue={selectedTemplate}
                      options={templates.map(t => ({ label: t.template_name, value: t.id }))}
                      title="Saved Templates"
                      name="template"
                      handleInputChange={(name, value) => {
                        setSelectedTemplate(value);
                        const label = templates.find(t => t.id == value)?.template_name || "";
                        setCustomTemplateName(label); // save label (template_name)
                        loadTemplateData(value);
                      }}
                    />

                  </div>
                  <div className="w-full md:w-[20%]">
                    <SelectSearch
                      selectedValue={dates.empType}
                      options={employeeTypes}
                      title="Employee Type"
                      name="empType"
                      handleInputChange={handleDateChange}
                    />
                  </div>



                  {/* Download Button */}
                  <div className="w-full md:w-[10%]">
                    <Button
                      variant="save"
                      onClick={() => setIsModalOpen(true)}
                      className="text-xs w-full flex items-center justify-center gap-2"
                    >
                      <FiDownload className="text-lg" />
                    </Button>
                  </div>
                </div>

                {/* Filters */}
                {/* Row 1: EMPLOYEE, SALARY, DAYS, LOCATIONS */}
                <div className="grid grid-cols-12 gap-4 mt-4">
                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={EMLPOYEE}
                      selected={dates.EMPLOYEE}
                      handleCheckbox={(val) => handleCheckboxChange("EMPLOYEE", val)}
                      SelectAllChange={() => handleSelectAllChange("EMPLOYEE", EMLPOYEE)}
                      Title={"EMPLOYEE"}
                    />
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={SALARY}
                      selected={dates.SALARY}
                      handleCheckbox={(val) => handleCheckboxChange("SALARY", val)}
                      SelectAllChange={() => handleSelectAllChange("SALARY", SALARY)}
                      Title={"SALARY"}
                    />
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={DAYS}
                      selected={dates.DAYS}
                      handleCheckbox={(val) => handleCheckboxChange("DAYS", val)}
                      SelectAllChange={() => handleSelectAllChange("DAYS", DAYS)}
                      Title={"DAYS"}
                    />
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={Location}
                      selected={dates.location}
                      handleCheckbox={(val) => handleCheckboxChange("location", val)}
                      SelectAllChange={() => handleSelectAllChange("location", Location)}
                      Title={"Locations"}
                    />
                  </div>

                  {/* Row 2: EARN, DEDUCTION, PF, BANK DETAILS */}
                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={EARN}
                      selected={dates.EARN}
                      handleCheckbox={(val) => handleCheckboxChange("EARN", val)}
                      SelectAllChange={() => handleSelectAllChange("EARN", EARN)}
                      Title={"EARN"}
                    />
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={DEDUCTION}
                      selected={dates.DEDUCTION}
                      handleCheckbox={(val) => handleCheckboxChange("DEDUCTION", val)}
                      SelectAllChange={() => handleSelectAllChange("DEDUCTION", DEDUCTION)}
                      Title={"DEDUCTION"}
                    />
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={PF}
                      selected={dates.PF}
                      handleCheckbox={(val) => handleCheckboxChange("PF", val)}
                      SelectAllChange={() => handleSelectAllChange("PF", PF)}
                      Title={"PF"}
                    />
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    <ReportsRights
                      data={BANKDETAILS}
                      selected={dates.BANKDETAILS || []}
                      handleCheckbox={(val) => handleCheckboxChange("BANKDETAILS", val)}
                      SelectAllChange={() => handleSelectAllChange("BANKDETAILS", BANKDETAILS)}
                      Title={"BANK DETAILS"}
                    />
                  </div>
                </div>

              </div>

              {isModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                  <div className="bg-white dark:bg-dark p-6 rounded-md shadow-md w-full max-w-md">
                    <h2 className="text-lg font-semibold mb-4">Save Template</h2>

                    <input
                      type="text"
                      placeholder="Enter template name"
                      value={customTemplateName}
                      onChange={(e) => setCustomTemplateName(e.target.value)}
                      className="w-full p-2 border rounded-md mb-4"
                    />

                    <div className="flex justify-end gap-2">
                      <Button
                        variant="cancel"
                        onClick={() => {
                          setIsModalOpen(false);
                          setCustomTemplateName("");
                        }}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="save"
                        onClick={() => {
                          handleDownloadAndSave(selectedTemplate, customTemplateName);
                          setIsModalOpen(false);
                          setCustomTemplateName("");
                        }}
                      >
                        Save & Download
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>

  );



}
