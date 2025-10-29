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
import { Car, BadgeCheck, Wallet } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Fselect from "@/components/atoms/Fselect";
import AinputDate from "@/components/atoms/dateInput";

const Approver2 = ({ back }) => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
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

  const columns1 = [
    { Header: "S. No.", accessor: "utd" },
    { Header: "Department Type", accessor: "Department_Type" },
    { Header: "Gatepass Type", accessor: "Gp_Type" },
    { Header: "EmpCode", accessor: "emp_name" },
    { Header: "Customer Name", accessor: "customer_name" },
    { Header: "Customer Moble No.", accessor: "customer_mobile" },
    { Header: "Remark", accessor: "Remark" },
    { Header: "Model Name", accessor: "Model_Name" },
    { Header: "Veh. Reg. No.", accessor: "veh_reg" },
    { Header: "Last KM", accessor: "last_km" },
    { Header: "Driver Name", accessor: "driver_name" },

    {
      Header: "Time",
      accessor: "OUT_TIME",
      Cell: ({ value }) => {
        if (value === null) {
          return <span>-</span>;
        }
        const date = new Date(value);
        const formattedTime = date?.toISOString()?.split("T")[1].slice(0, 5);
        return <span>{formattedTime}</span>;
      },
    },
    {
      Header: "Request Date",
      accessor: "REQ_DATE",
      Cell: ({ value }) => {
        if (!value) return "waiting"; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    { Header: "From Branch", accessor: "From_Loc" },
    { Header: "To Branch", accessor: "InterBranch_Loc" },
    {
      Header: "Fuel Amount",
      accessor: "Amount",
      width: 10,
    },
    {
      Header: "Fuel Quantity",
      accessor: "Quantity",
      width: 10,
    },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${
            row.original.APPR_1_STAT == 1
              ? "border-save"
              : row.original.APPR_1_STAT == 0
              ? "border-exit"
              : "border-yellow"
          }`}
        >
          {row.original.apr1_name}
        </div>
      ),
    },
    { Header: "Approver1 Remark", accessor: "Appr_1_rem" },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ row }) => (
        <div
          className={` border-2 p-1  ${
            row.original.APPR_2_STAT == 1
              ? "border-save"
              : row.original.APPR_2_STAT == 0
              ? "border-exit"
              : "border-yellow"
          }`}
        >
          {row.original.apr2_name}
        </div>
      ),
    },
    { Header: "Approver2 Remark", accessor: "Appr_2_rem" },
    {
      Header: "Document",
      Cell: ({ row }) => {
        const { DOCUMENT_PATH } = row.original;
        const fileLink = `https://erp.autovyn.com/backend/fetch?filePath=${DOCUMENT_PATH}`;

        if (!DOCUMENT_PATH) return null;

        const [_, forceUpdate] = React.useState(0);
        if (!window.__openModals) window.__openModals = {};
        const isOpen = window.__openModals[fileLink] || false;

        const toggleModal = () => {
          window.__openModals[fileLink] = !isOpen;
          forceUpdate((n) => n + 1);
        };

        return (
          <>
            <span
              className="text-b600 underline cursor-pointer text-sm"
              onClick={toggleModal}
            >
              View Image
            </span>

            {isOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
                onClick={toggleModal}
              >
                <img
                  src={fileLink}
                  alt="Full"
                  className="max-w-[80vw] max-h-[80vh] rounded shadow-lg"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
          </>
        );
      },
    },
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

  const [criteria, setCriteria] = useState([]);
  const [check, setCheck] = useState(true);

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
      const utd = selectedrowdata;
      console.log(utd, "tranid");
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/DemoCar/approveby2`,
          {
            tran_id: utd,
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
          `${process.env.NEXT_PUBLIC_URL}/DemoCar/rejectby2`,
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

  const doubleclicked = () => {};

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
          `${process.env.NEXT_PUBLIC_URL}/DemoCar/demogetpassapr1`,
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
            <div className="flex items-center justify-between">
              {/* Left: Icon + Text */}
              <div className="flex items-center gap-2">
                <Car size={34} title="Payroll" />
                <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  APPROVER GRID
                </div>
              </div>

              {/* Right: Back Button */}
              <Button variant={"print"} onClick={() => window.history.back()}>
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
          <div className="md:col-span-3">
            <SelectSearch
              title="branch"
              options={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              selectedValue={dates.branch?.toString()}
              isSelectAll={true}
            />
          </div>
          <div className="md:col-span-3">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="utd"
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
