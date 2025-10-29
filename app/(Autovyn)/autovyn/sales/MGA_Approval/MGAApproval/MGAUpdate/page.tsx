"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Swal from "sweetalert2";
import { useToast } from "@/components/ui/use-toast";
import { IoIdCard } from "react-icons/io5";
import { FaTag } from "react-icons/fa";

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

const columns1 = [
  {
    Header: "Request Id",
    accessor: "UTD",
    width: 10,
  },
  {
    Header: "Request Date",
    accessor: "Req_Date",
    width: 10,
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
    Header: "Employee Name",
    accessor: "EmpName",
    width: 10,
  },
  {
    Header: "Customer Id",
    accessor: "Cust_Id",
    width: 10,
  },
  {
    Header: "Customer Name",
    accessor: "Cust_Name",
    width: 10,
  },
  {
    Header: "Customer Mobile",
    accessor: "Cust_Mobile",
    width: 10,
  },
  {
    Header: "VIN No",
    accessor: "VIN",
    width: 10,
  },
  {
    Header: "Invoice No",
    accessor: "Invoice_No",
    width: 10,
  },
  {
    Header: "MGA Promised Amt",
    accessor: "MGAPromisedAmt",
    width: 10,
  },
  {
    Header: "MGA Issued Amt",
    accessor: "MGAIssuedDMS",
    width: 10,
  },
  {
    Header: "Location",
    accessor: "Location",
    width: 10,
  },
  {
    Header: "Customer Status",
    accessor: "Cust_Status",
    width: 10,
  },
];

const Discountreport = ({ back }) => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [isClicked, setIsClicked] = useState(false);
  const [IsDialogBox, setIsDialogBox] = useState(false);
  const [popupdata, setPopupdata] = useState([]);
  interface ProductIssue {
    UTD: number | null;
    Cust_Id: string | null;
    Invoice_No: string | null;
    Location: string | null;
    Created_By: string | null;
  }
  const initialProductIssue: ProductIssue = {
    UTD: null,
    Cust_Id: null,
    Invoice_No: null,
    Location: user?.branch,
    Created_By: user?.name,
  };

  const [selectedRow, setSelectedRow] =
    useState<ProductIssue>(initialProductIssue);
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
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    Invoice_No: null,
    Bill_No: null,
  });
  const [tabledata, setTabledata] = useState([]);
  const [TotalAmt, setTotalAmt] = useState([]);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsClicked(true);
    //show button data
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/MGAUpdate`,
        {
          Location: user?.branch,
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "dkdk");
      setTabledata(result.data);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const Updatedata = async () => {
    if (!dates.Invoice_No) {
      showSideAlert("Please Enter Invoice No", "info");
      return;
    }
    console.log(TotalAmt, dates.Bill_No, "komalnuwal");

    if (TotalAmt !== dates.Bill_No) {
      showSideAlert("Cannot Update", "info");
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/Updatedata`,
        {
          Invoice_No: dates.Invoice_No,
          UTD: selectedRow.UTD,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "dkdk");
      Swal.fire({
        icon: "success",
        title: `Invoice Updated Successfully`,
      });
      setDates((prev) => ({
        ...prev,
        Invoice_No: null,
        Bill_No: null,
      }));
      setIsClicked(false);
      setIsDialogBox(false);
      await data();
    } catch (err) {
      console.log(err);
      showSideAlert(`${err.response?.data.message}`, "error");
      setIsClicked(false);
    }
  };

  const onRowDoubleClick = async (row) => {
    setSelectedRow(initialProductIssue);
    setSelectedRow(row);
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

      // Assuming the result data structure based on your sample
      setIsClicked(false);
      setPopupdata(result.data);

      // Set total amount from the result
      if (result.data && result.data.length > 0) {
        setTotalAmt(result.data[0].TotalAmount); // Set the TotalAmount
      }

      console.log(result, "result");
    } catch (err) {
      setIsClicked(false);
      console.log(err);
    }

    setIsDialogBox(true);
  };

  useEffect(() => {
    data();
  }, []);

  const BillAmt = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/MGABillAmt`,
        {
          Invoice_No: dates.Invoice_No,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "result.data");
      setDates((prev) => ({
        ...prev,
        Bill_No: result.data.Inv_Amt,
      }));
    } catch (err) {
      toast({
        title: `${err.response?.data}`,
        variant: "destructive",
      });
      console.log(err);
    }
  };

  useEffect(() => {
    BillAmt();
  }, [dates.Invoice_No]);

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty">
                <FaTag size={20} className="" title="MGA" />
                <span>MGA UPDATE FORM</span>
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
          <div className="md:col-span-2 mt-6">
            <Button onClick={data} variant={"update"}>
              show
            </Button>
          </div>

          <div className="md:col-span-3"></div>
          <div className="md:col-span-12 ">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={onRowDoubleClick}
                filterPosition="FilterData"
                numericFilterColumns={[]}
              />
            </div>
          </div>
        </div>
      </div>

      <Dialog open={IsDialogBox} onOpenChange={setIsDialogBox}>
        <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-[600px]">
          <DialogHeader>
            <DialogTitle>Item Details</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 w-full h-[300px] text-xs lg:text-sm items-start overflow-auto">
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
                <div className="col-span-6 md:col-span-5 xl:col-span-5 mr-3">
                  <Ainput
                    title="Invoice No"
                    type="text"
                    name="Invoice_No"
                    value={dates.Invoice_No}
                    handleInputChange={handleDateChange}
                  />
                </div>
                <div className="col-span-6 md:col-span-3 xl:col-span-3">
                  <div className="mr-3">
                    <Ainput
                      title="Bill Amount"
                      type="text"
                      name="Bill_No"
                      value={dates.Bill_No}
                      disabled
                      handleInputChange={handleDateChange}
                      className="font-semibold"
                    />
                  </div>
                </div>

                <div className="col-span-12 md:col-span-2 xl:col-span-2 mt-6">
                  <Button
                    onClick={Updatedata}
                    variant={"update"}
                    className="w-52"
                  >
                    Update
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Discountreport;
