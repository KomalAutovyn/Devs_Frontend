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
    { Header: "Req. Shift", accessor: "Req_SHIFT" },
    { Header: "Employee Designation", accessor: "EMPLOYEEDESIGNATION" },

    {
      Header: "Attn. Date From",
      accessor: "ATN_DATE_FROM",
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
      Header: "Attn. Date To",
      accessor: "ATN_DATE_TO",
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
    // { Header: "Approved Salary", accessor: "Approver_Salary" },
    { Header: "Created by", accessor: "Created_by" },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${row.original.Appr_1_Stat == 1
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
          className={` border-2 p-1  ${row.original.Appr_2_Stat == 1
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
  ];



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
          `${process.env.NEXT_PUBLIC_URL}/ars/Shiftapproveby2`,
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
          `${process.env.NEXT_PUBLIC_URL}/ars/Shiftrejectby2`,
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
          `${process.env.NEXT_PUBLIC_URL}/ars/ShiftApproverView`,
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



          <HashloaderComponent isLoading={isClicked} />
        </div>
      </div>
    </div>
  );
};

export default Approver2;
