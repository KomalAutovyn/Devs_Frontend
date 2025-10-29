"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approvertable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaTag, FaUsers } from "react-icons/fa";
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
import SmallTitle from "@/components/atoms/smallTitle";
import MediumTitle from "@/components/atoms/MediumTitle";
import { truncate } from "fs";
import { IoIdCard } from "react-icons/io5";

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

const Approver2 = ({ back }) => {
  const user = useCurrentUser();
  const [filtereddata, setFiltereddata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [IsDialogBox, setIsDialogBox] = useState(false);
  const [popupdata, setPopupdata] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const { toast } = useToast();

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
    { Header: "Srno", accessor: "UTD" },
    {
      Header: "Request Date",
      accessor: "Req_Date",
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
    { Header: "Employee Name", accessor: "EmpName" },
    { Header: "Customer Id", accessor: "Cust_Id" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "VIN No", accessor: "VIN" },
    { Header: "Invoice No", accessor: "Invoice_No" },
    { Header: "Customer Mobile", accessor: "Cust_Mobile" },
    { Header: "Issued MGA", accessor: "MGAIssuedDMS" },
    { Header: "Customer Approval Status", accessor: "Cust_Status" },
    { Header: "Approver 1", accessor: "apr1_name" },
    { Header: "Approver 1 Remark", accessor: "Appr_1_Rem" },
    { Header: "Approver 2", accessor: "apr2_name" },
    { Header: "Approver 2 Remark", accessor: "Appr_2_Rem" },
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
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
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
      title: `${selectedrowdata.length} Entries Are Selected To Approve`,
      text: `This action is irreversible and cannot be undone. Do you want to proceed?`,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      showCancelButton: true,
    });

    if (confirmed.isConfirmed) {
      setCheck(true);
      //approve button
      console.log(selectedrowdata, "selectedrowdata");
      const tran_id = selectedrowdata;
      setIsClicked(true);
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/MGAApproval/approveby2MGA`,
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
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/MGAApproval/rejectby2forMGA`,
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
    console.log(value, name);
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = async (row) => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/MGAViewDtl`,
        {
          UTD: row.UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setIsClicked(false);
      setPopupdata(result.data);
      console.log(result, "result");
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
    setIsDialogBox(true);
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

  function filterByStatus(data, status) {
    return data.filter((item) => item.status_khud_ka == status);
  }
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
          `${process.env.NEXT_PUBLIC_URL}/MGAApproval/MGAApproverView`,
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
              compcode: user?.Comp_Code,
              name: user?.name,
            },
          }
        );
        console.log(result.data, "sksksk");
        setTabledata(result.data);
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
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty">
                <FaTag size={20} className="" title="MGA" />
                <span>MGA APPROVER GRID</span>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <Ainput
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
      <Dialog open={IsDialogBox} onOpenChange={setIsDialogBox}>
        <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-lg xs:h-[600px] p-6">
          <DialogHeader>
            <DialogTitle>Item Details</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 w-full h-full text-xs lg:text-sm items-start overflow-auto">
                <table className="col-span-12 table-auto w-full uppercase text-xs font-bold shadow rounded-lg">
                  <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                    <tr className="border-b border-body-color">
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        SRNo
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Customer Id
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        MGA Description
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Quantity
                      </th>
                      <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                    {popupdata &&
                      popupdata.map((vendor, index) => (
                        <tr
                          key={index}
                          className="hover:bg-grey cursor-pointer"
                        >
                          <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.UTD}
                          </td>
                          <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Cust_Id}
                          </td>
                          <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.MGA_Description}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Quantity}
                          </td>
                          <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                            {vendor.Amount}
                          </td>
                        </tr>
                      ))}

                    {/* Total Amount Row */}
                    <tr className="border-t-2 border-body-color">
                      <td className="border text-right px-2 py-2" colSpan="4">
                        Total Amount
                      </td>
                      <td className="border text-right px-2 py-2">
                        {/* Calculate the sum of amounts */}
                        {popupdata &&
                          popupdata
                            .reduce(
                              (acc, vendor) =>
                                acc + parseFloat(vendor.Amount || 0),
                              0
                            )
                            .toFixed(2)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Approver2;
