"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Fselect from "@/components/atoms/Fselect";
import AinputDate from "@/components/atoms/dateInput";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import { FaEllipsisH } from "react-icons/fa";
import AButton from "@/components/atoms/Buttton";
import MediumTitle from "@/components/atoms/MediumTitle";

const Approver2 = ({ back }) => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [Tran_id, setTran_id] = useState(null);

  const [isClicked, setIsClicked] = useState(false);
  const [approvedSalary, setApprovedSalary] = useState("");
  const user = useCurrentUser();
  const { toast } = useToast();
  const Router = useRouter();

  const Status = [
    {
      value: 2,
      label: "Pending",
    },
    {
      value: 1,
      label: "Approved",
    },
    {
      value: 0,
      label: "Reject",
    },
  ];
  const [tabledata, setTabledata] = useState([]);
  const [SalaryData, setSalaryData] = useState([]);

  const formatDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);
    if (isNaN(date)) return dateString; // fallback to original if invalid

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const columns1 = [
    { Header: "S. No.", accessor: "Tran_id" },
    { Header: "Employee Name", accessor: "NewEmpName" },
    { Header: "Salary Type", accessor: "NewSalary_Type" },
    { Header: "Employee Designation", accessor: "EMPLOYEEDESIGNATION" },
    {
      Header: "Current Salary",
      accessor: "Basic",
      Cell: ({ row }) => {
        const { Salary_Type, Gross_Salary } = row.original;
        // Show Basic only if SALARY_TYPE == 1
        return Salary_Type == 1 ? Gross_Salary : "";
      },
    },
    {
      Header: "Effective Date",
      accessor: "NewEffective_Date",
      Cell: ({ value }) => {
        if (!value) return "waiting";
    
        const dateObj = new Date(value);
        if (isNaN(dateObj)) return "";
    
        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);
    
        // Format to dd Mon yyyy (e.g., 11 Sep 2025)
        const day = String(dateObj.getDate()).padStart(2, "0");
        const month = dateObj.toLocaleString("en-US", { month: "short" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;
    
        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};
    
        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },    
    {
      Header: "Proposed Salary",
      accessor: "Proposed_Salary",
      Cell: ({ row }) => {
        const { Salary_Type, Gross_Salary, Proposed_Salary } = row.original;
        // Show Basic if SALARY_TYPE == 0 else show Proposed_Salary
        return Salary_Type == 0 ? Gross_Salary : Proposed_Salary;
      },
    },

    // { Header: "Approved Salary", accessor: "Approver_Salary" },
    { Header: "Proposed By", accessor: "Created_by" },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${
            row.original.Appr_1_Stat == 1
              ? "border-save"
              : row.original.Appr_1_Stat == 0
              ? "border-exit"
              : "border-yellow"
          }`}
        >
          {row.original.apr1_name}
        </div>
      ),
    },
    { Header: "Approver1 Remark", accessor: "Appr_1_Rem" },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${
            row.original.Appr_2_Stat == 1
              ? "border-save"
              : row.original.Appr_2_Stat == 0
              ? "border-exit"
              : "border-yellow"
          }`}
        >
          {row.original.apr2_name}
        </div>
      ),
    },
    { Header: "Approver2 Remark", accessor: "Appr_2_Rem" },
    {
      Header: "Action",
      accessor: "Emp_Code",
      Cell: ({ row }) => {
        const { Emp_Code } = row.original;
        return (
          <Button variant={"save"} onClick={() => OutServiceView(Emp_Code)}>
            See History
          </Button>
        );
      },
    },
  ];

  const OutServiceView = async (Emp_Code) => {
    console.log(Emp_Code, "dates.EmpCode");
    setIsDialogOpen1(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpMaster/SalaryStrReport`,
        {
          EmpCode: Emp_Code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const sortedData = result.data.Result.sort(
        (a, b) => new Date(a.Effective_date) - new Date(b.Effective_date)
      );
      setSalaryData(sortedData);
    } catch (error) {
      console.error("Error occurred while making the request:", error);
    }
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

  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(),
    DATE_TO: getCurrentDate(-1),
    branch: user?.branch,
    status: 2,
  });
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setBranch] = useState([]);
  const [options, setOptions] = useState(null);
  const [criteria, setCriteria] = useState([]);
  const [empcode, setempcode] = useState([]);
  const [check, setCheck] = useState(true);
  const [salaryType, setSalaryType] = useState("");
  const [grossSalaryTooLow, setGrossSalaryTooLow] = useState(false);
  const [apiMonthlyGrossSalary, setApiMonthlyGrossSalary] = useState(null);

  const [Salary, setSalary] = useState({
    EmpCode: "",
  });

  const handleMispunchData = (name, value) => {
    setSalary((prevData) => ({ ...prevData, [name]: value }));
  };

  const approver = async () => {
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
      const tran_id = selectedrowdata;
      console.log(tran_id, "tranid");
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/EmpMaster/approveby2`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        if ((result.data.status = true)) {
          toast({
            title: "Approve Successfully",
            variant: "default",
          });
        }
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        setIsClicked(true);
        await showdata();
      } catch (err) {
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
      }
      setIsClicked(false);
    }
  };

  const reject = async () => {
    const confirmed = await Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "This action is irreversible and cannot be undone. Do you want to proceed?",
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setIsClicked(true);
      //reject button
      const tran_id = selectedrowdata;
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/EmpMaster/rejectby2`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        if ((result.data.status = true)) {
          toast({
            title: "Rejected Successfully",
            variant: "default",
          });
        }
        setsellectedrowdata([]);
        setCheck(false);
        setRemark(null);
        await showdata();
      } catch (err) {
        console.log(err);
        toast({
          title: `${err.response.data.Message}`,
          variant: "destructive",
        });
        setCheck(false);
        setRemark(null);
      }
      setIsClicked(false);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    if (name == "status") {
      setIsClicked(true);
      setFiltereddata([]);
      let newVlaue = value;
      if (value == 2) {
        newVlaue = null;
      }
      setFiltereddata(filterByStatus(tabledata, newVlaue));
      setIsClicked(false);
    }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row) => {
    console.log(row, "komalll");

    // Block user from opening if they already approved
    if (
      row.Appr_1_Code === user?.EMPCODE ||
      row.Appr_2_Code === user?.EMPCODE ||
      row.Appr_3_Code === user?.EMPCODE
    ) {
      return;
    }

    // setIsDialogOpen(true);
    setIsDialogOpen2(true);
    setempcode(row.Emp_Code);
    setTran_id(row.Tran_id);

    if (row.Salary_Type == 0) {
      setApprovedSalary(row?.Approver_Salary ?? row?.Basic ?? 0);
      setProposedSalaryInput(row?.Basic ?? 0);
    }

    if (row.Salary_Type == 1) {
      setApprovedSalary(row?.Approver_Salary ?? row?.Proposed_Salary ?? 0);
      setProposedSalaryInput(row?.Proposed_Salary ?? 0);
    }
  };

  const api = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "sgsyc");
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  useEffect(() => {
    showdata();
    api();
  }, [dates.status]);

  useEffect(() => {
    const fetchData1 = async () => {
      if (options) return;
      setIsClicked(true);
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/users/findAllEmployee`,
          {
            branch: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        setOptions(response.data.data);
        setIsClicked(false);
      } catch (e) {
        setIsClicked(false);
        console.log(e);
      }
    };
    fetchData1();
  }, []);

  function filterByStatus(data, status) {
    return data.filter((item) => item.status_khud_ka == status);
  }
  const showdata = async () => {
    setFiltereddata([]);
    setTabledata([]);
    setCriteria([]);
    setsellectedrowdata([]);

    if (dates.branch == "") {
      toast({
        title: `Please Select Branch`,
        variant: "destructive",
      });
    } else if (dates.status == "") {
      toast({
        title: `Please Select Status`,
        variant: "destructive",
      });
    } else {
      setIsClicked(true);

      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/EmpMaster/SalaryApproverView`,
          {
            username: user?.name,
            loc_code: dates?.branch,
            status: dates.status,
            Appr_Code: user?.EMPCODE,
            DateFrom: dates.DATE_FROM,
            DateTo: dates.DATE_TO,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(result.data.Result, "result.data");

        setTabledata(result.data.Result);
        let status;
        if (dates.status == 2) {
          status = null;
        } else {
          status = dates.status;
        }
        setFiltereddata(filterByStatus(result.data.Result, status));
      } catch (err) {
        console.log(err);
      }
      setIsClicked(false);
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };

  const handleApprovelSave = async () => {
    setIsClicked(true);
    try {
      const approvedVal = parseFloat(approvedSalary);
      const proposedVal = parseFloat(proposedSalaryInput);
      if (approvedVal > proposedVal) {
        toast({
          variant: "destructive", // or "warning" if your system supports it
          title: "Validation Error",
          description: "Approved salary must be less than Proposed salary.",
        });
        return;
      }

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpMaster/UpdateApproverSalaryByAprover`,
        {
          loc_code: dates?.branch,
          Appr_Code: user?.EMPCODE,
          approvedSalary: approvedSalary,
          Empcode: empcode,
          Tran_id: Tran_id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const { data } = result;
      console.log(data, "datadatadatadata");
      await showdata();
      setIsClicked(false);
      if (data?.Status) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: data.Message || "Employee salary updated successfully!",
          confirmButtonColor: "#3085d6",
        });
      } else {
        setIsClicked(false);
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: data.Message || "Could not update employee salary.",
        });
      }
    } catch (error) {
      console.error("Error saving salary update:", error);
      setIsClicked(false);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong while saving.",
      });
    }
  };

  const DialogDiasbled = () => {
    setIsDialogOpen(false);
    setApprovedSalary(null);
  };

  const [proposedSalaryInput, setProposedSalaryInput] = useState(0); // or fetch this from props or data

  const handleInputChange = (name, value) => {
    if (name === "approved_salary") {
      setApprovedSalary(value);
    }
    if (name === "Salary_Type") {
      setSalaryType(value); // Track selected salary type
    }

    setFormData1((prevData) => {
      const updatedData = {
        ...prevData,
        [name]: value,
      };
      const { Basic, HRA, Conveyance, Medical, Other, Washing, Uniform } =
        updatedData;
      console.log(updatedData);
      if (
        [
          "Basic",
          "HRA",
          "Conveyance",
          "Medical",
          "Other",
          "Washing",
          "Uniform",
        ].includes(name)
      ) {
        const monthlyGross =
          Number(Basic || 0) +
          Number(HRA || 0) +
          Number(Conveyance || 0) +
          Number(Medical || 0) +
          Number(Other || 0) +
          Number(Washing || 0) +
          Number(Uniform || 0);

        if (monthlyGross > 833333) {
          alert(
            "Monthly gross salary cannot exceed ₹8,33,333 (₹1 crore annually). Please enter valid values."
          );
          return prevData; // reject the update
        }

        console.log(monthlyGross, "monthlyGross");
        console.log(
          monthlyGross,
          "monthlyGross",
          Number(apiMonthlyGrossSalary),
          " Number(apiMonthlyGrossSalary)"
        );
        setGrossSalaryTooLow(monthlyGross > Number(apiMonthlyGrossSalary));
        updatedData.Gross_Salary = monthlyGross || 0; // Monthly Gross Salary
        updatedData.ANNUAL_CTC = monthlyGross * 12 || 0; // Annual Gross Salary
        return updatedData;
      }
    });

    // setFormData((prevData) => ({
    //   ...prevData,
    //   EmpMst: {
    //     ...prevData.EmpMst,
    //     [name]: value,
    //   },
    // }));
  };

  // const handleChangeSalaryDetails = async () => {
  //   await ViewData()
  //   setIsDialogOpen2(true);
  // };

  const [formData1, setFormData1] = useState({
    Salary_Type: null,
    Proposed_Salary: null,
    PF_Date: null, //
    PFNO: null, //
    UAN_No: null,
    pfnumber: null,
    PF: null,
    pfper: null,
    ESI_Date: null,
    esinumber: null,
    ESINO: null,
    LWFNO: null,
    WEEKLYOFF: null,
    BONUS: null,
    pro_tax: null,
    EMP_SHIFT: null,

    BANKNAME: null,
    BANKACCOUNTNO: null,
    ACCOUNT_TYPE: null,
    BRANCH: null,
    PAYMENTMODE: null,
    ifsc_code: null,
    Emp_Ac_Name: null,
    account_verified: null,
    Sal_Hold: null,
    Sal_Region: null,
    Punch_Type: null,
    ANNUAL_CTC: null,
    LWF: null,
    PFSALARY_LIMIT: null,
    BONUS_AMOUNT: null,
    Effective_date: null,
    Basic: null,
    HRA: null,
    Conveyance: null,
    Medical: null,
    Other: null,
    DA: null,
    Washing: null,
    EMP_SALARY: null,
    SALARYLWF: null,
    CTC: null,
    Uniform: null,
    OTP: null,
    Gross_Salary: null,
  });

  const SLTY = [
    { value: "0", label: "NEW JOINING" },
    { value: "1", label: "INCREMENT" },
  ];

  const updateData = async () => {
    try {
      if (grossSalaryTooLow) {
        toast({
          variant: "destructive", // or "warning" if your system supports it
          title: "Validation Error",
          description:
            "🚫 New Gross Salary must be less than the original salary .",
        });
        return;
      }
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpMaster/UpdateApproverSalaryStructure`,
        {
          formData1,
          Empcode: empcode,
          Appr_Code: user?.EMPCODE,
          Rec_date: getCurrentDate(),
          Created_by: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "response");
      setIsDialogOpen(false);
      setIsDialogOpen2(false);
      await showdata();
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Salary Data Save successfully.",
      });
    } catch (error) {
      console.log("Error Response", error);
    } finally {
      // setIsLoading(false);
      await showdata();
    }
  };

  useEffect(() => {
    ViewData();
  }, [Tran_id]);

  const ViewData = async () => {
    console.log(Tran_id, "Tran_id");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpMaster/viewExportedSalaryData`,
        { Tran_id },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.data?.Status && response.data?.Result?.length > 0) {
        const fetchedData = response.data.Result[0];

        // Calculate Monthly Gross & Annual CTC
        const {
          Basic = 0,
          HRA = 0,
          Conveyance = 0,
          Medical = 0,
          Other = 0,
          Washing = 0,
          Uniform = 0,
        } = fetchedData;

        const monthlyGross =
          Number(Basic) +
          Number(HRA) +
          Number(Conveyance) +
          Number(Medical) +
          Number(Other) +
          Number(Washing) +
          Number(Uniform);

        const updatedData = {
          ...fetchedData,
          Effective_date: new Date(fetchedData.Effective_date)
            .toISOString()
            .split("T")[0],
          Gross_Salary: monthlyGross.toFixed(2),
          ANNUAL_CTC: (monthlyGross * 12).toFixed(2),
        };

        console.log(updatedData, "updatedData");
        setApiMonthlyGrossSalary(Number(updatedData?.Gross_Salary));
        setFormData1(updatedData);
      } else {
        console.warn("No data found for this Tran_id.");
      }
    } catch (error) {
      console.error("Error fetching exported salary data:", error);
    }
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center  gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty  capitalize items-center ">
                <div className="flex">
                  <FaUsers size={34} className="mt-1" title="Payroll" />
                  <MediumTitle text="APPROVER GRID" />
                </div>
              </div>
              <Button
                variant={"print"}
                onClick={() => history.back()}
                className="flex ms-auto"
              // disabled={SaveDisable}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <AinputDate
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="md:col-span-2">
            <AinputDate
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="md:col-span-2 mt-6 ">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12  -mt-0 md:-mt-10">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="Tran_id"
              data={filtereddata}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Approve"
              textr="Reject"
              onRowDoubleClick={doubleclicked}
              handlereject={reject}
              handleapprove={approver}
              remark={remark}
              handleRemark={handleRemark}
            />
          </div>

          <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
            <DialogContent className="w-[4000px] max-w-screen-lg px-8 h-[750px] dark:bg-input">
              <DialogHeader>
                EMPLOYEE SALARY REVIEW
                <hr className="bg-body-color" />
                <DialogDescription>
                  <div className="container mx-auto p-6">
                    <div className="rounded-lg shadow-lg">
                      <div
                        className="grid grid-cols-1 md:grid-cols-12 gap-2 dark:bg-primary dark:bg-opacity-10 pb-2 rounded-lg p-2"
                        id="pdfContent"
                      >
                        <div className="md:col-span-6">
                          <div className="shadow-lg rounded uppercase whitespace-nowrap text-ellipsis">
                            <div className="bg-white dark:bg-primary dark:bg-opacity-10 col-span-12 h-9 flex items-center justify-between rounded px-3 font-medium shadow-lg mt-6">
                              {SalaryData.length > 0 && (
                                <p className="font-bold text-gray-500 dark:text-white whitespace-nowrap text-ellipsis">
                                  {SalaryData[0].EMPLOYEEDESIGNATION} -{" "}
                                  {SalaryData[0].DEPARTMENT}{" "}
                                  {SalaryData[0].EMPLOYEENAME}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 px-3">
                        {SalaryData.map((item, index) => (
                          <div
                            key={index}
                            className="relative bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
                 text-black dark:text-white p-4 rounded-md shadow-md transition-transform 
                 duration-300 hover:shadow-xl bg-white dark:bg-primary dark:bg-opacity-10 
                 hover:translate-y-[-3px]"
                          >
                            <div className="relative">
                              <FaEllipsisH
                                className="absolute top-2 right-2 text-black dark:text-white"
                                size={30}
                              />
                            </div>

                            <h3 className="text-lg font-extrabold mb-3 uppercase whitespace-nowrap text-ellipsis">
                              {index < SalaryData.length - 1 ? (
                                <>
                                  {new Date(
                                    item.Effective_date
                                  ).toLocaleDateString("en-GB", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })}{" "}
                                  -{" "}
                                  {new Date(
                                    SalaryData[index + 1].Effective_date
                                  ).toLocaleDateString("en-GB", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  })}
                                </>
                              ) : (
                                <>
                                  {new Date(
                                    item.Effective_date
                                  ).toLocaleDateString("en-GB", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })}{" "}
                                  - Ongoing
                                </>
                              )}
                            </h3>

                            <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                              <p className="text-sm">
                                <span className="font-semibold">Emp Code:</span>{" "}
                                {item.Emp_Code}
                              </p>
                              <p className="text-sm border border-green p-1">
                                <span className="font-semibold">
                                  Gross Salary:
                                </span>{" "}
                                {item.Gross_Salary}
                              </p>

                              <p className="text-sm">
                                <span className="font-semibold">Basic:</span>{" "}
                                {item.Basic}
                              </p>
                              <p className="text-sm">
                                <span className="font-semibold">HRA:</span>{" "}
                                {item.HRA}
                              </p>

                              <p className="text-sm">
                                <span className="font-semibold">
                                  Conveyance:
                                </span>{" "}
                                {item.Conveyance}
                              </p>
                              <p className="text-sm">
                                <span className="font-semibold">
                                  Washing Allowance:
                                </span>{" "}
                                {item.Washing}
                              </p>
                              <p className="text-sm">
                                <span className="font-semibold">Medical:</span>{" "}
                                {item.Medical}
                              </p>
                              <p className="text-sm">
                                <span className="font-semibold">Other:</span>{" "}
                                {item.Other}
                              </p>

                              <p className="text-sm">
                                <span className="font-semibold">
                                  Modified User:
                                </span>{" "}
                                {item.MODIFIED_USER}
                              </p>
                              <p className="text-sm">
                                <span className="font-semibold">
                                  Modified Date:
                                </span>{" "}
                                {item.MOD_DATE
                                  ? item.MOD_DATE.split("-").reverse().join("-")
                                  : ""}
                              </p>
                              <p className="text-sm">
                                <span className="font-semibold">
                                  Modified Time:
                                </span>{" "}
                                {item.MOD_TIME}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 text-center font-bold text-lg text-black dark:text-white">
                        TOTAL ROWS: {SalaryData.length}
                      </div>
                    </div>

                    <HashloaderComponent isLoading={isClicked} />
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="max-w-4xl w-full lg:h-[200px] md:h-[200px] -mt-9">
              <DialogHeader>
                {/* Title + View Button on the same row */}
                <DialogTitle className="mt-2 ml-3 flex justify-between items-center">
                  <div>Approved Salary Details</div>
                  <div className="mr-3">
                    {/* <Button
                      variant={"save"}
                      onClick={handleChangeSalaryDetails}
                      className="text-sm"
                    >
                      VIEW FULL SALARY DETAIL
                    </Button> */}
                  </div>
                </DialogTitle>

                <hr className="bg-body-color mx-2" />

                <DialogDescription>
                  <div
                    className="p-2"
                    style={{ maxHeight: "150px", overflowY: "scroll" }}
                  >
                    {/* Proposed Salary + Approved Salary + Save Button in one row */}
                    <div className="grid grid-cols-12 gap-2 mt-3">
                      {/* Proposed Salary */}
                      <div className="col-span-12 md:col-span-4 bg-yellow-100 rounded shadow-sm px-4 py-2">
                        <div className="text-sm font-bold mb-1">
                          PROPOSED SALARY
                        </div>
                        <div className="text-sm font-semibold">
                          ₹{proposedSalaryInput}
                        </div>
                      </div>

                      {/* Approved Salary Input */}
                      <div className="col-span-12 md:col-span-4">
                        <Ainput
                          className="w-full dark:bg-primary dark:bg-opacity-10"
                          title="APPROVED SALARY"
                          type="number"
                          name="approved_salary"
                          value={approvedSalary}
                          handleInputChange={handleInputChange}
                        />
                      </div>

                      {/* Save Button */}
                      <div className="col-span-12 md:col-span-2 mt-6 ">
                        <Button
                          variant={"update"}
                          onClick={handleApprovelSave}
                          className="w-full"
                        >
                          UPDATE
                        </Button>{" "}
                      </div>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
            <DialogContent className="w-auto dark:bg-primaryop bg-off  max-w-screen-xl xs:h-auto  overflow-y-scroll">
              <DialogHeader>
                <DialogTitle className="mt-2 ml-3 flex ">
                  {" "}
                  <DialogTitle>Update Salary Details </DialogTitle>
                </DialogTitle>
                <hr className="bg-body-color mx-2" />
                <DialogDescription>
                  <div className="grid grid-cols-12  gap-2 p-4">
                    <div className="flex col-span-12 justify-between">
                      <div className="col-span-12 text-exit">{Error}</div>
                    </div>
                    <div className="col-span-12 ">
                      <div className="grid grid-cols-12 gap-x-2 p-2 m-2  rounded-b shadow dark:bg-primary dark:bg-opacity-10">
                        <div className="col-span-6">
                          <SelectSearch
                            title="Salary Type"
                            name="Salary_Type"
                            options={SLTY}
                            selectedValue={formData1?.Salary_Type}
                            handleInputChange={handleInputChange}
                            className="text-right"
                          />
                        </div>

                        {formData1?.Salary_Type == "1" && ( // INCREMENT
                          <div className="col-span-6">
                            <Ainput
                              type="text"
                              title="Proposed salary "
                              name="Proposed_Salary"
                              handleInputChange={handleInputChange}
                              value={formData1?.Proposed_Salary}
                              className="text-right"
                              disabled={true}
                            />
                          </div>
                        )}

                        <div className="col-span-6">
                          <Ainput
                            type="date"
                            title="Effective from (date)"
                            name="Effective_date"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Effective_date}
                            className="text-right"
                          />
                        </div>

                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="EMP Basic:"
                            name="Basic"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Basic?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="HRA:"
                            name="HRA"
                            id="HRA"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.HRA?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="Conveyance:"
                            name="Conveyance"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Conveyance?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="Medical:"
                            name="Medical"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Medical?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="DA:"
                            name="Other"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Other?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="Washing:"
                            name="Washing"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Washing?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="Uniform Amt:"
                            name="Uniform"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Uniform?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          {/* <Ainput
                            type="text"
                            title="Monthly Gross:"
                            name="Gross_Salary"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.Gross_Salary?.toString()}
                            className="text-right"
                          /> */}

                          <Ainput
                            type="text"
                            title="Monthly Gross:"
                            name="Gross_Salary"
                            value={formData1?.Gross_Salary?.toString()}
                            className="text-right"
                            readOnly
                          />

                          {grossSalaryTooLow && (
                            <p className="text-sm text-red-600 mt-1">
                              🚫 New Gross Salary must be less than the original
                              salary ({apiMonthlyGrossSalary})
                            </p>
                          )}
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="Annual Gross:"
                            name="ANNUAL_CTC"
                            readOnly
                            // disabled={falg1}
                            value={formData1?.ANNUAL_CTC?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="EMP Salary:"
                            name="Gross_Salary"
                            readOnly
                            // disabled={falg1}
                            value={formData1?.Gross_Salary?.toString()}
                            className="text-right"
                          />
                        </div>

                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="PF Salary Limit:"
                            name="PFSALARY_LIMIT"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.PFSALARY_LIMIT?.toString()}
                            className="text-right"
                          />
                        </div>
                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="Bonus:"
                            name="BONUS_AMOUNT"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.BONUS_AMOUNT?.toString()}
                            className="text-right"
                          />
                        </div>

                        <div className="col-span-6">
                          <Ainput
                            type="text"
                            title="CTC:"
                            name="CTC"
                            handleInputChange={handleInputChange}
                            // disabled={falg1}
                            value={formData1?.CTC?.toString()}
                            className="text-right"
                          />
                        </div>

                        {/* <div className="col-span-6 mt-5 gap-y-2">
                          <Button
                            className="mr-1 mt-1"
                            variant={"update"}
                            onClick={updateData}
                            // disabled={falg1}
                          >
                            update salary Details
                          </Button>
                        </div> */}
                      </div>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default Approver2;
