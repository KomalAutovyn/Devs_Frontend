"use client";
import React, { useEffect, useRef, useState } from "react";
import ATextArea from "@/components/atoms/textArea";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import DataTable from "@/components/Templates/interviewtable2";
import FileViewer from "@/components/atoms/Fileviewer";
import { useReactToPrint } from "react-to-print";
import Printout from "../printout";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import HindiPrintout from "../hindiPrint";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

const NewApplicationForm = () => {
  const { formData1, setFormData1 } = useFormData();
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-{type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }

  useEffect(() => {
    setFormData1({});
  }, []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rowData, setRowData] = useState({});
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [sendMsg, SetSendMsg] = useState(0);
  const user = useCurrentUser();
  const religionMapping = {
    "1": "Hindu",
    "2": "Muslim",
    "3": "Sikh",
    "4": "Christian",
    "5": "Jain",
    "6": "Buddhist",
    "7": "Persians",
  };

  const formatDate = (value) => {
    if (!value) return "";
  
    let dateObj;
  
    // Case 1: value is in dd-MM-yyyy format (e.g., 18-09-2025)
    if (/^\d{2}-\d{2}-\d{4}$/.test(value)) {
      const [day, month, year] = value.split("-");
      dateObj = new Date(`${year}-${month}-${day}`); // convert to yyyy-MM-dd
    } else {
      // Case 2: ISO / valid date string
      dateObj = new Date(value);
    }
  
    if (isNaN(dateObj)) return value; // fallback if still invalid
  
    return dateObj.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).toUpperCase();
  };
  

  const columns = [
    { Header: "SR", accessor: "TRAN_ID", align: "center" },
    {
      Header: "ViewExperience",
      accessor: "view",
      align: "center",
      Cell: ({ row }) => (
        <Button
          variant={"outline"}
          onClick={() => gotodata(row.original)}
          className="h-6  w-16"
        >
          view
        </Button>
      ),
    },
    {
      Header: "ApplicationDate",
      accessor: "APPLICATION_DATE1",
      align: "center",
      Cell: ({ value }) => formatDate(value),
    },
    { Header: "Name", accessor: "NAME", align: "center" },

    { Header: "Email", accessor: "EMAIL", align: "center" },
    { Header: "MobileNo", accessor: "MOB_NO", align: "center" },
    { Header: "HighestQualification", accessor: "HIGH_QUAL", align: "center" },
    { Header: "PassingPercentage", accessor: "PASSING_PER", align: "center" },
    { Header: "YearsofExperience", accessor: "EXP_IN_YEAR", align: "center" },
    { Header: "Skills", accessor: "SKILLS", align: "center" },
    { Header: "Designation", accessor: "DESIGNATION", align: "center" },
    { Header: "Location", accessor: "LOC_CODE1", align: "center" },
    {
      Header: "Dob",
      accessor: "DOB",
      align: "center",
      Cell: ({ value }) => formatDate(value),
    },  
    { Header: "Address", accessor: "ADDRESS", align: "center" },
    // { Header: "Pincode", accessor: "PINCODE", align: "center" },
    { Header: "State", accessor: "STATE1", align: "center" },
    { Header: "City", accessor: "CITY1", align: "center" },

    { Header: "Gender", accessor: "GENDER", align: "center" },
    { Header: "AadharNumber", accessor: "AADHAR_NO", align: "center" },
    {
      Header: "CurrentCTC",
      accessor: "CURRENT_CTC",
      align: "right",
      Cell: ({ value }) => (value ? value.toFixed(2) : ""), // Format to 2 decimal places
    },
    { Header: "FatherName", accessor: "FATHERS_NAME", align: "center" },
    { Header: "MotherName", accessor: "MOTHERS_NAME", align: "center" },
    // { Header: "DateofMarriage", accessor: "DOM1", align: "center" },
    {
      Header: "Religion",
      accessor: "RELIGION",
      align: "center",
      Cell: ({ value }) => {
        if (value) {
          return religionMapping[value.trim()] || "Unknown";
        }
        return "Unknown";
      },
    },
  ];

  function calculateDateDifference(empFromDate, empToDate) {
    const fromDate = new Date(empFromDate);
    const toDate = new Date(empToDate);

    let years = toDate.getFullYear() - fromDate.getFullYear();
    let months = toDate.getMonth() - fromDate.getMonth();
    let days = toDate.getDate() - fromDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(toDate.getFullYear(), toDate.getMonth(), 0).getDate(); // Days in previous month
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const parts = [];
    if (years > 0) parts.push(`${years} years`);
    if (months > 0) parts.push(`${months} months`);
    if (days > 0) parts.push(`${days} days`);
    const formattedDiff = parts.length > 0 ? parts.join(" ") : "0 days";
    return formattedDiff;
  }
  function processEmployeeDates(employeeExperiences) {
    return employeeExperiences?.map((employee) => {
      const { Emp_From_Date, Emp_To_Date } = employee;
      const diff = calculateDateDifference(Emp_From_Date, Emp_To_Date);
      return {
        ...employee,
        DateDifference: diff,
      };
    });
  }
  const employeeExperiences = formData1?.EmpExperience;
  const updatedEmployeeExperiences = processEmployeeDates(employeeExperiences);

  const gotodata = (rowData) => {
    console.log(rowData, "rowData");
    setIsDialogOpen(true);
  };

  const [DorpDownDataWithTable, setDorpDownDataWithTable] = useState({
    Skills: "",
    Designation: "",
    EXP_IN_YEAR: "",
    CURRENT_CTC: "",
  });

  const [SkillsData, setSkillsData] = useState([]);
  const [DesignationData, setDesignationData] = useState([]);
  const [ExpYearData, setExpYearData] = useState([]);
  const [CurrentCtcData, setCurrentCtcData] = useState([]);
  const [originalTableData, setOriginalTableData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/interviewcanidates`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response.data, "response");
      const resData = response.data;
      const sortedData = resData?.sort((a, b) => b.TRAN_ID - a.TRAN_ID);
      setTabledata(sortedData);

      // Extract unique SKILLS
      const uniqueSkills = [...new Set(resData.map((item) => item.SKILLS))];
      const skillOptions = uniqueSkills.map((skill) => ({
        label: skill,
        value: skill,
      }));
      setSkillsData(skillOptions);

      // Extract unique DESIGNATION
      const uniqueDesignations = [
        ...new Set(resData.map((item) => item.DESIGNATION)),
      ];
      const designationOptions = uniqueDesignations.map((des) => ({
        label: des,
        value: des,
      }));
      setDesignationData(designationOptions);

      const uniqueExp = [...new Set(resData.map((item) => item.EXP_IN_YEAR))];
      const expOptions = uniqueExp.map((exp) => ({ label: exp, value: exp }));
      setExpYearData(expOptions);

      const uniqueCTCs = [...new Set(resData.map((item) => item.CURRENT_CTC))];
      const ctcOptions = uniqueCTCs.map((ctc) => ({
        label: String(ctc),
        value: String(ctc),
      }));
      setCurrentCtcData(ctcOptions);

      setOriginalTableData(sortedData); // store full data
      setTabledata(sortedData);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const DataFilter = () => {
    const { Skills, Designation, EXP_IN_YEAR, CURRENT_CTC } =
      DorpDownDataWithTable;
    const filtered = originalTableData.filter((item) => {
      const skillMatch = Skills ? item.SKILLS === Skills : true;
      const designationMatch = Designation
        ? item.DESIGNATION === Designation
        : true;
      const expMatch = EXP_IN_YEAR
        ? String(item.EXP_IN_YEAR) === String(EXP_IN_YEAR)
        : true;
      const ctcMatch = CURRENT_CTC
        ? String(item.CURRENT_CTC) === String(CURRENT_CTC)
        : true;
      return skillMatch && designationMatch && expMatch && ctcMatch;
    });

    setTabledata(filtered);
  };

  const handlereject = async () => {
    if (!rowData.reason) {
      showSideAlert("Please enter a reason for rejection.", "warning");
      return;
    }
    console.log("reject");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/rejectcanidates`,
        {
          tran_id: rowData.TRAN_ID,
          msg: rowData.reason,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Data Reject successfully.",
      });
      fetchData();
      setRowData({});
      // console.log(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleapprove = async () => {
    if (!rowData || Object.keys(rowData).length === 0) {
      showSideAlert("Please select an item to approve.", "warning");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/shortlistcandidate`,
        {
          tran_id: rowData.TRAN_ID,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Data Approved successfully.",
      });
      fetchData();
      setRowData({});
    } catch (error) {
      console.log("Response Data:", error.response.data);
    }
  };

  const handleRowClick = (rowId, rowData) => {
    console.log("Row Data:", rowData);
    setRowData(rowData);
    setFormData1(rowData);
  };

  const handleInputChange = (name: any, value: any) => {
    setRowData((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    setDorpDownDataWithTable((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });
  const componentRef1 = useRef();

  const handlePrinthindi = useReactToPrint({
    content: () => componentRef1.current,
  });

  const onRowDoubleClick = () => {};
  return (
    <div className="w-full  ">
      <div className="grid grid-cols-12 dark:bg-primary dark:bg-opacity-10 shadow gap-x-2">
        <div className="col-span-12 ">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="md:flex sm:flex  items-center justify-between">
              <div className="md:text-xl sm:text-base md:flex text font-bold">
                <div className="flex">
                  <FaUsers size={34} className="mt-1" title="Payroll" />
                  <MediumTitle text="Resume Bank" />
                </div>
              </div>
              <Button
                size={"default"}
                variant={"print"}
                onClick={() => {
                  history.back();
                }}
                className="mr-3"
              >
                back
              </Button>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-2">
          <SelectSearch
            title={"Skills"}
            name="Skills"
            options={SkillsData}
            selectedValue={DorpDownDataWithTable.Skills}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-2">
          <SelectSearch
            title={"Designation"}
            name="Designation"
            options={DesignationData}
            selectedValue={DorpDownDataWithTable?.Designation}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-2">
          <SelectSearch
            title={"Experience (Years)"}
            name="EXP_IN_YEAR"
            options={ExpYearData}
            selectedValue={DorpDownDataWithTable.EXP_IN_YEAR}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-2">
          <SelectSearch
            title={"Current CTC"}
            name="CURRENT_CTC"
            options={CurrentCtcData}
            selectedValue={DorpDownDataWithTable.CURRENT_CTC}
            handleInputChange={handleInputChange}
          />
        </div>

        <div className="col-span-12 md:col-span-1 flex items-end">
          <Button variant={"save"} onClick={DataFilter}>
            Show
          </Button>
        </div>

        <div className="col-span-12">
          <div className="p-1">
            <DataTable
              selectValue="TRAN_ID"
              onRowClick={handleRowClick}
              onRowDoubleClick={onRowDoubleClick}
              setSelectedRows={setsellectedrowdata}
              selectedRows={selectedrowdata}
              columns={columns}
              data={tabledata || []}
              handleapprove={handleapprove}
              handlereject={handlereject}
              onlyOnecheck={true}
              height={"300px"}
              ischeckbox={1}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 dark:bg-primary dark:bg-opacity-10 shadow mt-2">
        <div className="col-span-12 h-[250px] p-1 md:col-span-7     w-full   overflow-y-auto ">
          <div className="grid grid-cols-12   ">
            <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
              <p className="font-semibold w-32">Profile Image</p>:
              <FileViewer
                fileLink={`${process.env.NEXT_PUBLIC_imagepath}${
                  rowData?.IMAGES?.find((img) => img.SRNO === 1)?.path || ""
                }`}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
              <p className="font-semibold w-32">Aadhar Card</p>:
              <FileViewer
                fileLink={`${process.env.NEXT_PUBLIC_imagepath}${
                  rowData?.IMAGES?.find((img) => img.SRNO === 3)?.path || ""
                }`}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
              <p className="font-semibold w-32">PAN Card</p>:
              <FileViewer
                fileLink={`${process.env.NEXT_PUBLIC_imagepath}${
                  rowData?.IMAGES?.find((img) => img.SRNO === 4)?.path || ""
                }`}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
              <p className="font-semibold w-32">Salary Slip</p>:
              <FileViewer
                fileLink={`${process.env.NEXT_PUBLIC_imagepath}${
                  rowData?.IMAGES?.find((img) => img.SRNO === 5)?.path || ""
                }`}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
              <p className="font-semibold w-32">Update CV (PDF)</p>:
              <FileViewer
                fileLink={`${process.env.NEXT_PUBLIC_imagepath}${
                  rowData?.IMAGES?.find((img) => img.SRNO === 2)?.path || ""
                }`}
              />
            </div>
            <div className="lg:col-span-6 md:col-span-12 col-span-12 flex">
              <p className="font-semibold w-32">Exp. Letter (PDF)</p>:
              <FileViewer
                fileLink={`${process.env.NEXT_PUBLIC_imagepath}${
                  rowData?.IMAGES?.find((img) => img.SRNO === 6)?.path || ""
                }`}
              />
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">SR. NO.</div>
              <div className="">: {rowData.TRAN_ID || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Name</div>
              <div className="">: {rowData.NAME || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Gender </div>
              <div className="">: {rowData.GENDER || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">DOB</div>
              <div className="">: {rowData.DOB || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Email</div>
              <div className="">: {rowData.EMAIL || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Mobile No.</div>
              <div className="">: {rowData.MOB_NO || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">WhatsApp No.</div>
              <div className="">: {rowData.WHATSAPP_NO || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Address</div>
              <div className="">: {rowData.ADDRESS || ""}</div>
            </div>

            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">State</div>
              <div className="">: {rowData.STATE1 || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">City</div>
              <div className="">: {rowData.CITY1 || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Designation</div>
              <div className="">: {rowData.DESIGNATION || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Location</div>
              <div className="">: {rowData.LOC_CODE1 || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Qualification</div>
              <div className="">: {rowData.HIGH_QUAL || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32"> Percentage</div>
              <div className="">: {rowData.PASSING_PER || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32"> Experience(yr) </div>
              <div className="">: {rowData.EXP_IN_YEAR || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Aadhar Number</div>
              <div className="">: {rowData.AADHAR_NO || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Current CTC</div>
              <div className="">: {rowData.CURRENT_CTC || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Father Name</div>
              <div className="">: {rowData.FATHERS_NAME || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Mother Name</div>
              <div className="">: {rowData.MOTHERS_NAME || ""}</div>
            </div>
            <div className="flex lg:col-span-6 md:col-span-12 col-span-12">
              <div className="font-semibold w-32">Religion</div>
              <div className="">
                : {religionMapping[rowData.RELIGION?.trim()] || "Unknown"}
              </div>
            </div>
          </div>

          <div className="text-sm font-semibold ">Language</div>

          <div className="flex col-span-12  w-full auto-x-scroll">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="dark:bg-primary bg-white dark:bg-opacity-10 shadow">
                <tr>
                  <th className="border border-gray-300 text-xs p-2">
                    Language
                  </th>
                  <th className="border border-gray-300 text-xs p-2">
                    Understand
                  </th>
                  <th className="border border-gray-300 text-xs p-2">Speak</th>
                  <th className="border border-gray-300 text-xs p-2">Read</th>
                  <th className="border border-gray-300 text-xs p-2">Write</th>
                </tr>
              </thead>
              <tbody>
                {formData1?.EmpLang &&
                  formData1?.EmpLang.map((item, index) => (
                    <tr key={index}>
                      <td className="border border-gray-300 text-[14px] px-1">
                        {item.Emp_Language}
                      </td>
                      <td className="border border-gray-300 text-[14px] px-1">
                        {item.Emp_Language_Understand}
                      </td>
                      <td className="border border-gray-300 text-[14px] px-1">
                        {item.Emp_Language_Speak}
                      </td>
                      <td className="border border-gray-300 text-[14px] px-1">
                        {item.Emp_Language_Read}
                      </td>
                      <td className="border border-gray-300 text-[14px] px-1">
                        {item.Emp_Language_Write}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 md:col-span-5 w-full p-2">
          {/* Reason TextArea */}
          <ATextArea
            rows={3}
            className="w-full dark:bg-primary dark:bg-opacity-10"
            title="Reason"
            name="reason"
            value={rowData.reason}
            handleInputChange={handleInputChange}
          />

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 mt-3 sm:items-center sm:justify-between">
            {/* Left side buttons */}
            <div className="flex flex-col sm:flex-row gap-2">
              <Button variant="print" onClick={handlereject}>
                Reject
              </Button>
              <Button variant="update" onClick={handleapprove}>
                Short List
              </Button>
            </div>

            {/* Right side buttons */}
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                className="font-bold text-base rounded-md text-white bg-primary px-3 py-1 transition-transform transform hover:-rotate-1 hover:scale-105"
                onClick={handlePrint}
              >
                English Print
              </button>
              <button
                className="font-bold text-base rounded-md text-white bg-primary px-3 py-1 transition-transform transform hover:-rotate-1 hover:scale-105"
                onClick={handlePrinthindi}
              >
                Hindi Print
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden print:block" ref={componentRef}>
        <Printout formData1={rowData}></Printout>
      </div>
      <div className="hidden print:block" ref={componentRef1}>
        <HindiPrintout formData1={rowData}></HindiPrintout>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent
          className="w-full dark:bg-primaryop backdrop-blur-sm bg-off max-w-screen-md xs:h-[600px] p-5"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle>{formData1?.NAME}'s Details</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 ">
                <div className="border-t border-l border-b border-black dark:border-white text-[14px] font-bold px-2 py-1 col-span-3">
                  Company Name
                </div>
                <div className="border-t border-l border-b border-black dark:border-white text-[14px] font-bold px-2 py-1 col-span-4 text-center">
                  {" "}
                  Job Profile{" "}
                </div>
                <div className="border-t border-l border-b border-black dark:border-white text-[14px] font-bold px-2 py-1 col-span-3">
                  {" "}
                  Reason For Leaving{" "}
                </div>
                <div className="border-t border-l border-b border-r border-black dark:border-white text-[14px] font-bold px-2 py-1 col-span-2">
                  {" "}
                  Salary Drawn{" "}
                </div>
                {updatedEmployeeExperiences?.map((item, index) => (
                  <React.Fragment key={index}>
                    <div className="border-l border-b border-black dark:border-white  text-[12px] px-2 col-span-3 break-words pt-1">
                      <span className="font-semibold">{`${index + 1})`}</span>
                      <span className="ml-2">{item?.Emp_Company || ""}</span>
                    </div>
                    <div className="border-l border-b border-black dark:border-white text-[12px] px-2 col-span-4">
                      <p className="mt-1">
                        <span className="font-semibold">Designation : </span>
                        <span> {item?.Emp_Designation || ""}</span>
                      </p>
                      <p className="">
                        <span className="font-semibold">Duties : </span>
                        <span>{item?.Emp_Responsibility || ""}</span>
                      </p>
                      <p className="">
                        <span className="font-semibold">Tenure : </span>
                        <span>{item?.DateDifference}</span>
                      </p>
                    </div>
                    <div className="border-l border-b border-black dark:border-white text-[12px] pt-1 px-2 col-span-3 break-words">
                      {item?.Emp_Leaving_Reason || ""}
                    </div>
                    <div className="border-l border-r border-b border-black dark:border-white text-[14px] pt-1 text-end px-1 col-span-2">
                      {item?.Emp_Drawn_Salary
                        ? item?.Emp_Drawn_Salary.toFixed(2)
                        : ""}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default NewApplicationForm;
