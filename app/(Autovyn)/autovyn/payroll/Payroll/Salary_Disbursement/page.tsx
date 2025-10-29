"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import Fselect from "@/components/atoms/Fselect";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState, useMemo } from "react";
import Swal from "sweetalert2";
import SelectSearch from "@/components/atoms/Select";
import { useSearchParams } from "next/navigation";
import DataTable1 from "./approverGrid";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaUsers } from "react-icons/fa";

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

interface PurchaseReq {
  EMPCODE: string | null;
  month: string | null;
  EMPLOYEETYPE: string | null;
  UPIPayment: string | null;
  Created_By: string | null;
  Location: string | null;
  year: string | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const Tran_id1 = searchParams.get("Tran_id1");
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

  const getCurrentMonth = () => {
    const currentMonth = new Date().getMonth() + 1; // getMonth() is zero-based
    return currentMonth < 10 ? `0${currentMonth}` : `${currentMonth}`;
  };

  const initialPurchaseReq: PurchaseReq = {
    month: getCurrentMonth(),
    EMPCODE: null,
    year: null,
    EMPLOYEETYPE: null,
    UPIPayment: null,
    Created_By: user?.EMPCODE,
    Location: null,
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
      const year = currentYear - i;
      financialYears.push({
        value: `${year}`,
        label: `${year}`, // Only display the start year
      });
    }
    return financialYears;
  };

  const yearoptions = generateFinancialYearsArray();

  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [branch, setBranch] = useState([]);
  const [errors, setErrors] = useState({});
  const [empcode, setEmpcode] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [check, setCheck] = useState(true);
  const [isClicked, setIsClicked] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [UPIPaymentMode, setUPIPaymentMode] = useState([]);

  const months = [
    { value: "01", label: "01" },
    { value: "02", label: "02" },
    { value: "03", label: "03" },
    { value: "04", label: "04" },
    { value: "05", label: "05" },
    { value: "06", label: "06" },
    { value: "07", label: "07" },
    { value: "08", label: "08" },
    { value: "09", label: "09" },
    { value: "10", label: "10" },
    { value: "11", label: "11" },
    { value: "12", label: "12" },
  ];

  const Type = [
    { value: "regular", label: "Regular" },
    { value: "casual", label: "Casual" },
  ];

  const columns1 = [
    { Header: "Sr No", accessor: "SRNO" },
    { Header: "Loc Code", accessor: "LOCATION" },
    { Header: "Location", accessor: "Loc_code" },
    { Header: "DIVISION", accessor: "SectionName" },
    { Header: "Department", accessor: "DivisionName" },
    { Header: "Designation", accessor: "EMPLOYEEDESIGNATION" },
    { Header: "EmpCode", accessor: "EMPCODE" },
    { Header: "Emp Name", accessor: "EmpName" },
    { Header: "Father Name", accessor: "FATHERNAME" },
    { Header: "Gender", accessor: "GENDER" },
    {
      Header: "Date of Birth",
      accessor: "DOB",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    {
      Header: "Date Of Joining",
      accessor: "CURRENTJOINDATE",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    { Header: "PF", accessor: "PFNONew" },
    { Header: "ESIC", accessor: "ESINONew" },
    { Header: "Category", accessor: "CATEGORY" },
    { Header: "Month Day", accessor: "Monthdays" },
    { Header: "Present Day", accessor: "Present_days" },
    { Header: "Late Coming Leave", accessor: "Late_Coming_Leave" },
    { Header: "Net Present Days", accessor: "Net_Present_Days" },
    { Header: "W off", accessor: "Off_days" },
    { Header: "HD", accessor: "Holiday_Leaves" },
    { Header: "Leave", accessor: "Leave" },
    { Header: "Total Leave", accessor: "Total_Leave" },
    { Header: "Absent due to SD", accessor: "Absent_due_to_SD" },
    { Header: "Loss of Pay", accessor: "Loss_of_Pay" },
    { Header: "PD", accessor: "Total_Days" },
    { Header: "Gross Salary", accessor: "Gross_Salary" },
    { Header: "Basic 50Perc of Gross", accessor: "Basic" },
    { Header: "HRA 30Perc of Basic", accessor: "HRA" },
    { Header: "Conveyance", accessor: "CONVEN" },
    { Header: "Medical All", accessor: "Medical" },
    { Header: "Washing Allow", accessor: "Washing" },
    { Header: "Other", accessor: "Other" },
    { Header: "Gross Sal", accessor: "Gross" },
    { Header: "Earn Basic", accessor: "Basic_Earn" },
    { Header: "Basic Arear", accessor: "Arrear" },
    { Header: "Earn HRA", accessor: "HRA_Earn" },
    { Header: "HRA Arear", accessor: "HRA_Arr" },
    { Header: "Earn Conveyance", accessor: "CONVEN_Earn" },
    { Header: "Coneyance Arear", accessor: "Conv_Arr" },
    { Header: "Earn Medical All", accessor: "Medical_Earn" },
    { Header: "Medical Arear", accessor: "Medical_Arr" },
    { Header: "Washing Allw", accessor: "Washing_Earn" },
    { Header: "Washing Allw Arear", accessor: "Washing_Arr" },
    { Header: "Misc Earning", accessor: "MISC_EARN" },
    { Header: "Earn Gross Salary", accessor: "Total_Earn" },
    { Header: "ESIC WAGES", accessor: "ESIC_WAGES" },
    { Header: "PF Employee", accessor: "pf_employee" },
    { Header: "Esic Employee", accessor: "esic_employee" },
    { Header: "LWF Employee", accessor: "lwf_employee" },
    { Header: "EWF", accessor: "EWF" },
    { Header: "Loan Advance", accessor: "Loan" },
    { Header: "Mobile Ded", accessor: "mob_ded" },
    { Header: "Employee Contribution", accessor: "Employee_Contribution" },
    { Header: "New Uniform Issued", accessor: "New_Uniform" },
    { Header: "Misc WithoutUniform", accessor: "Uni_Ded" },
    { Header: "TDS", accessor: "TDS" },
    { Header: "Advance", accessor: "Advance" },
    { Header: "Misc Ded", accessor: "MISC_DED" },
    { Header: "Discipline Ded", accessor: "Discipline_Ded" },
    { Header: "iPad ded", accessor: "iPad_ded" },
    { Header: "Mediclaim ded", accessor: "Mediclaim_ded" },
    { Header: "P1P2 Ded", accessor: "P1P2_Ded" },
    { Header: "Prof Tax", accessor: "PROF_TAX" },
    { Header: "Total Deduction", accessor: "Deducation" },
    { Header: "Net Pay", accessor: "Final_Payment" },
    { Header: "Disb Pay", accessor: "Disb_Pay" },
    { Header: "Emplr PF PERC", accessor: "Emplr_PF_PERC" },
    { Header: "Emplr Pension Scheme", accessor: "pf_emplpension" },
    { Header: "Admin Chargs", accessor: "Admin_Chargs" },
    { Header: "Esic Employer", accessor: "esic_employer" },
    { Header: "LWF Employer", accessor: "lwf_employer" },
    { Header: "PF Employer", accessor: "pf_employer" },
    { Header: "PF Employer Admin", accessor: "pf_employer_admin" },
    { Header: "PF EDLI", accessor: "PF_EDLI" },
    { Header: "Bonus", accessor: "Bonus" },
    { Header: "CTC", accessor: "CTC" },
    { Header: "Remarks", accessor: "Remarks" },
    { Header: "Mode of Pay", accessor: "PAYMENTMODE" },
    { Header: "Bank Name", accessor: "BANKNAME" },
    { Header: "Bank Account No", accessor: "Account_No" },
    { Header: "IFSC Code", accessor: "ifsc_code" },
    { Header: "Amount Paid", accessor: "AmountPaid" },
  ];

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const AddBranch = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/fuel/Masters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setBranch(result.data.branch);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const PaymentMode = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/PaymentMode`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "kkkk");
      setUPIPaymentMode(result.data.Branch);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const EmpDisburshmentData = async () => {
    try {
      setIsClicked(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/EmpDisburshmentData`,
        {
          month: formData.month,
          year: formData.year,
          Location: formData.Location,
          EMPCODE: formData.EMPCODE,
          EMPLOYEETYPE: formData.EMPLOYEETYPE,
          UPIPayment: formData.UPIPayment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "aassa");
      setTabledata(result.data.Result);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
    setIsClicked(false);
  };

  useEffect(() => {
    AddBranch();
    PaymentMode();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setEmpcode(response.data?.data);
    };
    fetchData();
  }, []);

  const approver = async () => {
    console.log(selectedrowdata, "selectedrowdata");

    if (!selectedrowdata || selectedrowdata.length == 0) {
      toast({
        title: "Please Select the entry to Update",
        variant: "destructive",
      });
      return;
    }
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "This action is irreversible and cannot be undone. Do you want to proceed?",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button
      const utd = selectedrowdata.map((item) => item.id);
      const payload = {
        tran_id: utd, // Sends "4604,3071,3009"
        Month: formData.month,
        year: formData.year,
      };

      console.log(payload);
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/employee/UpdateDisbushment`,
          payload,
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        if ((result.data.status = true)) {
          toast({
            title: "Updated Successfully",
            variant: "default",
          });
        }
        setsellectedrowdata([]);
        setCheck(false);
        setIsClicked(true);
      } catch (err) {
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setsellectedrowdata([]);
        setCheck(false);
      }
      setIsClicked(false);
    }
  };

  const doubleclicked = async (row) => {};

  const reset = () => {
    setFormData((prev) => ({
      ...prev,
      month: getCurrentMonth(),
      EMPCODE: null,
      year: null,
      EMPLOYEETYPE: null,
      UPIPayment: null,
      Created_By: user?.EMPCODE,
      Location: null,
    }));
  };

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl justify-between flex gap-x-2">
                <FaUsers size={34} className="" title="Payroll" /> EMPLOYEE DISBURSHMENT
              </h1>
              <div className="flex  flex-wrap gap-x-2">
                <Button variant={"save"} onClick={EmpDisburshmentData}>
                  save
                </Button>
                <Button onClick={reset} variant={"outline"}>
                  Reset
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>

              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-1  md:col-span-6">
              <Eselect
                option={months}
                name="month"
                title="month"
                initialValue={formData.month}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12  lg:col-span-2  md:col-span-6">
              <Eselect
                option={yearoptions}
                name="year"
                title="Year"
                initialValue={formData.year}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12  lg:col-span-2  md:col-span-6">
              <SelectSearch
                title="Location"
                options={branch}
                name={"Location"}
                className={`h-7 -mt-3`}
                selectedValue={formData.Location?.toString()}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Eselect
                option={empcode}
                name="EMPCODE"
                title="EMPCODE"
                initialValue={formData.EMPCODE}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12  lg:col-span-2  md:col-span-6">
              <Eselect
                title="Employee Type"
                option={Type}
                name={"EMPLOYEETYPE"}
                initialValue={formData.EMPLOYEETYPE?.toString()?.toLowerCase()}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="col-span-12  lg:col-span-2  md:col-span-6">
              <SelectSearch
                title="Payment Mode"
                options={UPIPaymentMode}
                name={"UPIPayment"}
                className={`h-7 -mt-3`}
                selectedValue={formData.UPIPayment?.toString()}
                handleInputChange={handleInputChange}
              />
            </div>
          </div>

          <div className="md:col-span-12 mt-2">
            <DataTable1
              columns={columns1}
              check={check}
              selectValue="SRNO"
              data={tabledata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              onRowDoubleClick={doubleclicked}
              handleapprove={approver}
            />
          </div>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
