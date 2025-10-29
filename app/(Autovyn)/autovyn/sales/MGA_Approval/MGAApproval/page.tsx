"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselectuser";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import HashloaderComponent from "@/components/Templates/hashloader";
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

interface PurchaseReq {
  Req_Date: string | null;
  Cust_Id: string | null;
  EmpCode: string | null;
  VIN: string | null;
  Invoice_No: string | null;
  Created_By: string | null;
  srm: string | null;
  Location: string | null;
  MGAIssuedDMS: string | null;
  Cust_Name: string | null;
  MGAPromisedAmt: string | null;
  Cust_Mobile: string | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [hasError, setHasError] = useState(false);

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

  const initialPurchaseReq: PurchaseReq = {
    Req_Date: getCurrentDate(),
    Cust_Id: null,
    EmpCode: user?.EMPCODE,
    srm: user?.EMPCODE,
    VIN: null,
    Invoice_No: null,
    MGAIssuedDMS: null,
    Cust_Name: null,
    Cust_Mobile: null,
    MGAPromisedAmt: null,
    Location: user?.branch,
    Created_By: user?.name,
  };

  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [errors, setErrors] = useState({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [popupdata, setPopupdata] = useState([]);
  const [services, setServices] = useState([
    {
      Amount: null,
      Quantity: null,
      MGA_Description: null,
      Created_By: user?.name,
    },
  ]);
  const [totals, setTotals] = useState({
    AmountValue: 0,
    QtyValue: 0,
  });

  const calculateTotalSum = () => {
    let AmountValue = 0;
    let QtyValue = 0;

    services.forEach((service) => {
      const quantity = parseFloat(service.Quantity) || 0;
      const amount = parseFloat(service.Amount) || 0;

      QtyValue += quantity;
      AmountValue += amount;
    });

    setTotals({
      AmountValue: AmountValue, // Already using toFixed() in display, no need here
      QtyValue: QtyValue,
    });
  };

  useEffect(() => {
    calculateTotalSum();
  }, [services]);

  const addRow = () => {
    setServices([
      ...services,
      { Amount: null, Quantity: null, MGA_Description: null },
    ]);
  };

  // Function to remove a row
  const removeRow = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setServices(newServices);
  };

  // Function to handle input change
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedServices = [...services];
    updatedServices[index][name] = value;
    setServices(updatedServices);
  };

  const AddData = async () => {
    if (services.length === 0) {
      toast({
        title: "Please add at least one row",
        variant: "destructive",
      });
      return;
    }

    const totalAmount = totals?.AmountValue || 0;
    // const promisedAmount = parseFloat(formData.MGAPromisedAmt) || 0;
    // const issuedAmount = parseFloat(formData.MGAIssuedDMS) || 0;
    // const remainingAmount = promisedAmount - issuedAmount;

    // if (totalAmount > remainingAmount) {
    //   toast({
    //     title: "Total amount exceeds the remaining amount",
    //     variant: "destructive",
    //   });
    //   return;
    // }

    if (totalAmount === 0) {
      toast({
        title: "Total amount cannot be zero",
        variant: "destructive",
      });
      return;
    }

    const isValidMobile = validateMobile(formData.Cust_Mobile);
    if (!isValidMobile) {
      showSideAlert("Invalid Mobile Number", "info");
      return;
    }

    const MGA_Description = services.filter(
      (item) => item.MGA_Description == null || item.MGA_Description == ""
    );
    const Quantity = services.filter(
      (item) => item.Quantity == null || item.Quantity == ""
    );
    const Amount = services.filter(
      (item) => item.Amount == null || item.Amount == ""
    );
    if (MGA_Description.length > 0) {
      toast({
        title: "Please Enter MGA Description",
        variant: "destructive",
      });
      return;
    }

    if (Quantity.length > 0) {
      toast({
        title: "Please Enter Quantity",
        variant: "destructive",
      });
      return;
    }

    if (Amount.length > 0) {
      toast({
        title: "Please Enter Amount",
        variant: "destructive",
      });
      return;
    }

    if (hasError) {
      showSideAlert("Your One Request is pending", "info");
      return; // Optionally, prevent further actions if needed
    }

    try {
      setisLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/InsertData`,
        {
          Formdata: formData,
          Service: services,
          Amount: totals?.AmountValue.toFixed(2),
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setisLoading(false);
      toast({
        title: `Request Raised Successfully`,
        variant: "default",
      });
      setFormData(initialPurchaseReq);
      setServices([]);
      //   setFormData((prev) => ({
      //     ...prev,
      //     UTD: result.data.data,
      //   }));
    } catch (err) {
      setisLoading(false);
      toast({
        title: `${err.response?.data.message}`,
        variant: "destructive",
      });
      console.log(err);
    }
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const handleInputChange = (name, value) => {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    let isValid = true;
    if (!value.trim()) {
      isValid = true;
    } else if (name === "Cust_Mobile") {
      isValid = validateMobile(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? !isValid : true,
    }));
  };

  const CustomerDtl = async () => {
    setFormData((prev) => ({
      ...prev,
      VIN: null,
      Invoice_No: null,
      Cust_Name: null,
      Cust_Mobile: null,
      MGAIssuedDMS: null,
      MGAPromisedAmt: null,
    }));
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/CustomerDetails`,
        {
          Cust_Id: formData.Cust_Id,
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
      setFormData((prev) => ({
        ...prev,
        ...result.data.Result[0],
      }));
      setHasError(false);
    } catch (err) {
      toast({
        title: `${err.response?.data}`,
        variant: "destructive",
      });
      console.log(err);
      setHasError(true);
    }
  };

  useEffect(() => {
    CustomerDtl();
  }, [formData.Cust_Id]);

  const SelectData = async () => {
    setIsDialogOpen(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/MGAApproval/ShowCustomerdtlAmt`,
        {
          Cust_Id: formData.Cust_Id,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result);
      setPopupdata(result.data.Result);
      setHasError(false);
    } catch (err) {
      toast({
        title: `${err.response?.data}`,
        variant: "destructive",
      });
      console.log(err);
      setHasError(true);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="flex items-center gap-2">
                <FaTag size={20} className="" title="MGA" />
                <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                  MGA REQUEST FORM
                </h1>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"save"} onClick={AddData}>
                  Send Approval Request
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
                {/* <Button variant={"update"}>Print</Button> */}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-2 md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Req_Date?.slice(0, 10)}
                type={"date"}
                title="Date"
                name={"Req_Date"}
              />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Id}
                type={"text"}
                title="Customer Id"
                name={"Cust_Id"}
              />
            </div>
            <div className="col-span-12  lg:col-span-1 mt-6 md:col-span-6">
              <Button variant={"save"} className="w-full" onClick={SelectData}>
                Show
              </Button>
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.VIN}
                type={"text"}
                title="VIN Number"
                name={"VIN"}
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Invoice_No}
                type={"text"}
                title="Invoice No"
                name={"Invoice_No"}
              />
            </div>
            <div className=" w-full col-span-12">
              <MediumTitle text="Customer DETAILS" />
              <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
                <hr className=" text-body-color m-3" />
              </div>
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Name}
                type={"text"}
                title="Customer Name"
                name={"Cust_Name"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Cust_Mobile}
                type={"number"}
                title="Customer MobileNo"
                name={"Cust_Mobile"}
                errorMessage={errors.Cust_Mobile ? "Invalid Number" : ""}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MGAPromisedAmt}
                type={"text"}
                disabled
                title="MGA Promissed Amt"
                name={"MGAPromisedAmt"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.MGAIssuedDMS}
                type={"text"}
                title="MGA Issued In DMS"
                name={"MGAIssuedDMS"}
              />
            </div>
          </div>
          <div className="">
            <MediumTitle text="MGA DETAILS" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="mt-4">
            <div className="">
              <table className="  table-auto w-full text-xs shadow-signUp rounded-lg">
                <thead className="top-0 z-1 sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
                  <tr>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-20">
                      Serial No
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      MGA Description
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Quantity
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Amount
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-32"></th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-32"></th>
                  </tr>
                </thead>
                <tbody>
                  {services.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center m-2">
                        <Button
                          type="button"
                          onClick={addRow}
                          variant={"update"}
                        >
                          Add New Row
                        </Button>
                      </td>
                    </tr>
                  )}
                  {services.map((service, index) => (
                    <tr
                      key={index}
                      className="border-t border-b border-body-color"
                    >
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          step="0.01"
                          name="UTD"
                          value={index + 1}
                          disabled
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-20 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="text"
                          name="MGA_Description"
                          value={service.MGA_Description}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="text"
                          name="Quantity"
                          value={service.Quantity}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="text"
                          name="Amount"
                          value={service.Amount}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>

                      <td className="py-2 ">
                        <Button
                          type="button"
                          onClick={addRow}
                          variant={"update"}
                          className="w-32 mr-1"
                        >
                          Add Row
                        </Button>
                      </td>
                      <td className="py-2 ">
                        <Button
                          type="button"
                          onClick={() => removeRow(index)}
                          variant={"print"}
                          className="w-32"
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="w-full bg-white flex">
              <table className="w-full">
                <tbody>
                  <tr>
                    <td className="py-2 px-36 text-left font-semibold"></td>
                    <td className="py-2 px-2 text-left font-semibold">
                      TOTAL QTY: {totals?.QtyValue.toFixed(2)}
                    </td>
                    <td className="py-2 px-4 text-left font-semibold">
                      TOTAL AMOUNT: {totals?.AmountValue.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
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
                            Customer Name
                          </th>

                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                            Invoice No
                          </th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                            VIN No
                          </th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                            MGA Promissed Amt
                          </th>
                          <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                            MGA Issued Amt
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                        {popupdata &&
                          popupdata.map((Item, index) => (
                            <tr
                              key={index}
                              className="hover:bg-grey cursor-pointer"
                            >
                              <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                {Item.Tran_Id}
                              </td>
                              <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                {Item.Cust_Name}
                              </td>

                              <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                {Item.Invoice_No}
                              </td>
                              <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                {Item.VIN}
                              </td>
                              <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                {Item.MGAPromisedAmt}
                              </td>
                              <td className="border text-right px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                {Item.MGAIssuedDMS}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default PurchaseOrder;
