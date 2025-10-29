"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { IoIdCard } from "react-icons/io5";
import { FaTag } from "react-icons/fa";

const Bookingdetails = () => {
  const [isClicked, setIsClicked] = useState(false);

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
  const columns1 = [
    { Header: "Sr No", accessor: "UTD" },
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
    { Header: "VIN No", accessor: "VIN" },
    { Header: "Invoice No", accessor: "Invoice_No" },
    { Header: "Customer Name", accessor: "Cust_Name" },
    { Header: "Customer Mobile", accessor: "Cust_Mobile" },
    { Header: "Issued MGA", accessor: "MGAIssuedDMS" },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
    },
    {
      Header: "Approver 1 Remark",
      accessor: "Appr_1_Rem",
    },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
    },
    {
      Header: "Approver 2 Remark",
      accessor: "Appr_2_Rem",
    },
    {
      Header: "Approver 3",
      accessor: "apr3_name",
    },
    {
      Header: "Approver 3 Remark",
      accessor: "Appr_3_Rem",
    },
  ];

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getCurrentDate(),
    DATE_TO: getCurrentDate(-1),
    branch: "",
  });

  const [tabledata, setTabledata] = useState([]);
  const [IsDialogBox, setIsDialogBox] = useState(false);
  const [popupdata, setPopupdata] = useState([]);
  const [status, setStatus] = useState("2");
  const [filter, setFilter] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const IssueOption = [
    { label: "Pending", value: "2" },
    { label: "Final Approved", value: "1" },
    { label: "Rejected", value: "3" },
  ];

  const user = useCurrentUser();

  useEffect(() => {
    employeeview();
  }, []);

  const employeeview = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/EmployeeView`,
        {
          empcode: user?.EMPCODE,
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsClicked(false);
      console.log(result.data?.Result, "result.data?.Result");
      setTabledata(result.data?.Result);
      // setFilter(filterData(result?.data.Result, status));
    } catch (error) {
      setIsClicked(false);
      console.error("Error occurred while making the get request:", error);
    }
  };

  const onRowDoubleClick = async (row) => {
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

  // function filterData(dataArray, status) {
  //   if (status == "1") {
  //     return dataArray.filter((item) => item.fin_appr !== null);
  //   } else if (status == "2") {
  //     // Filter where Cre_Code is not null
  //     return dataArray.filter((item) => item.Appr_1_Stat === null );
  //   }
  //   else if (status == "3") {
  //     // Filter where Cre_Code is not null
  //     return dataArray.filter((item) => item.Appr_1_Stat === 0 || item.Appr_2_Stat === 0 || item.Appr_3_Stat === 0);
  //   }
  // }

  // const handleselectchange = (name: string, value: number) => {
  //   setStatus(value);
  //   setFilter(filterData(tabledata, value));
  // };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty">
                <FaTag size={20} className="" title="MGA" />
                <span>MGA DETAILS</span>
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
          {/* <div className="md:col-span-2">
            <SelectSearch
              title={"status"}
              options={IssueOption}
              name={"status"}
              selectedValue={status}
              handleInputChange={handleselectchange}
            />
          </div> */}
          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={employeeview}>
              show
            </Button>
          </div>

          <div className="md:col-span-4"></div>
          <div className="md:col-span-6 flex">
            <div className="bg-yellow bg-opacity-40  w-5 h-5 rounded-md mr-1"></div>
            <div className="text-xs font-semibold mr-4">Pending Request</div>
            <div className="bg-exit  w-5 h-5 rounded-md  mr-1"></div>
            <div className="text-xs font-semibold mr-4">Rejected Request</div>
            <div className="bg-save  w-5 h-5 rounded-md  mr-1"></div>
            <div className="text-xs font-semibold mr-4">Approve Request</div>
          </div>

          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={onRowDoubleClick}
              />
            </div>
          </div>
        </div>
      </div>
      <Dialog open={IsDialogBox} onOpenChange={setIsDialogBox}>
        <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-lg xs:h-[600px]">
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

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Bookingdetails;
