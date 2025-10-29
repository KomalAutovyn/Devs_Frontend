"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaClipboardCheck, FaUsers } from "react-icons/fa";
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
import Eselect from "@/components/atoms/Eselect";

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
      value: "2",
      label: "Pending",
    },
    {
      value: "1",
      label: "Approved",
    },
    {
      value: "0",
      label: "Reject",
    },
  ];
  const [tabledata, setTabledata] = useState([]);

  const columns1 = [
    { Header: "SRNO", accessor: "UTD" },
    { Header: "Booking ID", accessor: "Booking_ID" },
    { Header: "Variant Name", accessor: "ModelName" },
    { Header: "Color", accessor: "Color" },
    { Header: "Requested Chassis", accessor: "ChasNo" },
    {
      Header: "Requested Date",
      accessor: "Created_At",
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
    { Header: "Creator Remark", accessor: "Alottment_Rem" },
    {
      Header: "Approver 1 Status",
      accessor: "Appr_1_Stat",
      Cell: ({ value }) => {
        let statusText = "";
        let color = "";
  
        if (value === 1) {
          statusText = "Approved";
          color = "#4ade80";
        } else if (value === 0) {
          statusText = "Rejected";
          color = "#f87171";
        } else {
          statusText = "Pending";
          color = "yellow";
        }
  
        return <span style={{ background:color }}>{statusText}</span>;
      },
    },
    { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
    {
      Header: "Approver 1 Date",
      accessor: "Appr_1_Date",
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
      Header: "Approver 2 Status",
      accessor: "Appr_2_Stat",
      Cell: ({ value }) => {
        let statusText = "";
        let color = "";
  
        if (value === 1) {
          statusText = "Approved";
          color = "#4ade80";
        } else if (value === 0) {
          statusText = "Rejected";
          color = "#f87171";
        } else {
          statusText = "Pending";
          color = "yellow";
        }
  
        return <span style={{ background:color }}>{statusText}</span>;
      },
    },
    { Header: "Approver 2 Remark", accessor: "Appr_2_Rem" },
    {
      Header: "Approver 2 Date",
      accessor: "Appr_2_Date",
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
      Header: "Approver 3 Status",
      accessor: "Appr_3_Stat",
      Cell: ({ value }) => {
        let statusText = "";
        let color = "";
  
        if (value === 1) {
          statusText = "Approved";
          color = "#4ade80";
        } else if (value === 0) {
          statusText = "Rejected";
          color = "#f87171";
        } else {
          statusText = "Pending";
          color = "yellow";
        }
  
        return <span style={{ background:color }}>{statusText}</span>;
      },
    },
    { Header: "Approver 3 Remark", accessor: "Appr_3_Rem" },
    {
      Header: "Approver 3 Date",
      accessor: "Appr_3_Date",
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
      Header: "Final Approval Status",
      accessor: "Fin_Appr_Stat",
      Cell: ({ value }) => {
        let statusText = "";
        let color = "";
  
        if (value === 1) {
          statusText = "Approved";
          color = "#4ade80";
        } else if (value === 0) {
          statusText = "Rejected";
          color = "#f87171";
        } else {
          statusText = "Pending";
          color = "yellow";
        }
  
        return <span style={{ background:color }}>{statusText}</span>;
      },
    },
  ];
  

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate() + 1;
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: "2024-04-01",
    DATE_TO: currentDate,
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
      title: `${selectedrowdata.length} Entries Are Selected To Approve`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      setIsClicked(true);
      const tran_id = selectedrowdata;
      console.log(tran_id, "tran_id");
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/BookAlot/ApprovalSystem`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        Swal.fire({
          icon: "success",
          title: `${selectedrowdata.length} Approved Successfully`,
          text: " ...",
        });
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
      title: `${selectedrowdata.length} Entries Are Selected To Reject`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setIsClicked(true);
      //reject button
      const tran_id = selectedrowdata;

      console.log(tran_id);
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/BookAlot/RejectSystem`,
          {
            tran_id: tran_id,
            Appr_Code: user?.EMPCODE,
            Remark: remark,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        Swal.fire({
          icon: "success",
          title: `${selectedrowdata.length} Rejected Successfully`,
          text: " ...",
        });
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
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row) => {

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
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };
  useEffect(() => {
    api();
    showdata();
  }, []);

  const showdata = async () => {
    setFiltereddata([]);
    // setTabledata([]);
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
          `${process.env.NEXT_PUBLIC_URL}/BookAlot/ApprovalDataView`,
          {
            username: user?.name,
            dateFrom: dates.DATE_FROM,
            dateto: dates.DATE_TO,
            loc_code: dates?.branch,
            status: dates.status,
            Appr_Code: user?.EMPCODE,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );

        setCriteria(result.data.criteria);
        setTabledata(result.data.branch);
        // let status;
        // if (dates.status == 2) {
        //   status = null;
        // } else {
        //   status = dates.status;
        // }
        // setFiltereddata(filterByStatus(result.data.branch, status))
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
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
          <div className="flex flex-col md:flex-row md:items-center justify-between  gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty capitalize items-center ">
                 <FaClipboardCheck size={30} className="" title="Presale" />
                <div>APPROVER GRID</div>
              </div>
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
            <Ainput
              title="Date From"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Ainput
              title="Date To"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-3">
            <Eselect
              title="Branch"
              option={branch}
              name={"branch"}
              handleInputChange={handleDateChange}
              initialValue={dates.branch?.toString()}
              h={9}
            />
          </div>
          <div className="md:col-span-3">
            <Eselect
              title="Status"
              option={Status}
              name="status"
              handleInputChange={handleDateChange}
              initialValue={dates.status?.toString()}
              h={9}
            />
          </div>
          <div className="md:col-span-2 mt-6">
            <Button onClick={showdata} variant={"save"}>
              Show
            </Button>
          </div>
          {dates.status == 2 && (
            <div className="md:col-span-3 px-4 text-yellow font-bold">
              {tabledata?.length} - Pending Entries
            </div>
          )}
          {dates.status == 0 && (
            <div className="md:col-span-3 px-4 text-exit font-bold">
              {tabledata?.length} - Rejected Entries
            </div>
          )}
          {dates.status == 1 && (
            <div className="md:col-span-3 px-4 text-save font-bold">
              {tabledata?.length} - Approved Entries
            </div>
          )}

          <div className="md:col-span-12">
            <DataTable
              status={dates.status}
              columns={columns1}
              check={check}
              selectValue="UTD"
              data={tabledata}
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
