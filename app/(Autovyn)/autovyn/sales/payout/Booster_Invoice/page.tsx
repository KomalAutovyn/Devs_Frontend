"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselect";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { IoIdCard } from "react-icons/io5";
import { FaTag } from "react-icons/fa";
import SelectSearch from "@/components/atoms/Select";
import { useDateRange } from "@/app/hooks/use-date-range";
import FileViewer from "@/components/atoms/FileviewerBank";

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

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();

  function getCurrentMonthFirstDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = 1; // First day of the current month

    // Ensure two-digit formatting for month and day
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${year}-${month}-${day}`;
  }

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

  const firstDayOfCurrentMonth = getCurrentMonthFirstDate();
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  const [dateRange, setDateRange] = useDateRange();

  const [formData, setFormData] = useState({
    DATE_FROM: dateRange.from || "2024-04-01",
    DATE_TO: dateRange.to || currentDate,
    InvoiceType: null,
    fin_code: null,
    DisbAmt: null,
    TaxableAmt: null,
    GSTAmt: null,
    TotalPayout: null,
    Description: null,
    Remark: null,
    InvNo: null,
    InvDate: null,
    EmpCode: user?.EMPCODE,
    Location: user?.branch,
    uploaded_document: null,
  });
  const [isLoading, setisLoading] = useState(false);
  const [FinancierData, setFinancierData] = useState([]);

  const handleInputChange = (name, value) => {
    if (name === "InvNo") {
      value = value.toUpperCase();

      const allowedPattern = /^[A-Z0-9-/]*$/;

      if (!allowedPattern.test(value)) {
        return;
      }
    }

    setFormData((prevState) => {
      let updatedData = {
        ...prevState,
        [name]: value,
      };

      // If taxable amount changes, calculate GST automatically
      if (name === "TaxableAmt") {
        const taxable = parseFloat(value) || 0;
        const gst = parseFloat((taxable * 0.18).toFixed(2)); // 18% GST
        updatedData.GSTAmt = gst;
        updatedData.TotalPayout = taxable + gst;
      } else if (name === "GSTAmt") {
        // If GST is manually changed (optional)
        const gst = parseFloat(value) || 0;
        const taxable = parseFloat(updatedData.TaxableAmt) || 0;
        updatedData.TotalPayout = taxable + gst;
      }

      return updatedData;
    });
  };

  const SelectData = async () => {
    if (!formData?.InvoiceType) {
      toast({
        title: "Please Enter Invoice Type",
        variant: "destructive",
      });
      return;
    }
    const driverNames = String(formData.fin_code || "")
      .split(",")
      .map((d) => d.trim())
      .filter(Boolean);

    if (driverNames.length > 1) {
      toast({
        title: "Please Enter Financiar",
        variant: "destructive",
      });
      console.log("Multiple Financiar entered:", driverNames);
      return;
    }

    const locations = String(formData.Location || "")
      .split(",")
      .map((l) => l.trim())
      .filter(Boolean);
    if (locations.length > 1) {
      toast({
        title: "Select only one Location and refresh",
        variant: "destructive",
      });
      return;
    }

    if (!formData?.DisbAmt) {
      toast({
        title: "Please Enter Disb. Amt",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.TaxableAmt) {
      toast({
        title: "Please Enter Taxable Amount",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.GSTAmt) {
      toast({
        title: "Please Enter GST Amount",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.TotalPayout) {
      toast({
        title: "Please Enter Total Payout",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Description) {
      toast({
        title: "Please Enter Description",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Remark) {
      toast({
        title: "Please Enter Remark",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.InvNo) {
      toast({
        title: "Please Enter Invoice Number",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.InvDate) {
      toast({
        title: "Please Enter Invoice Date",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.INVOICE_BRANCH) {
      toast({
        title: "Please Enter Branch",
        variant: "destructive",
      });
      return;
    }

    try {
      setisLoading(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/GenerateBoosterInvoice`,
        {
          Formdata: formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setisLoading(false);
      Swal.fire({
        icon: "success",
        title: "Invoice Generated Successfully",
        text: "",
      });
      window.location.reload();
      setFormData([]);
    } catch (err) {
      setisLoading(false);
      if (err.response && err.response.data && err.response.data.message) {
        Swal.fire({
          icon: "info",
          title: "Duplicate",
          text: err.response.data.message, // shows backend message (e.g. "Invoice number already exists")
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Something went wrong while saving invoice details.",
        });
      }
    }
  };
  const [InvoiceBranch, setInvoiceBranch] = useState([]);

  const [invoicenumdate, setInvoicnumdate] = useState({
    invoice_date: "",
    invoice_number: "",
    ffin_code: "",
    INVOICE_BRANCH: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: formData.DATE_FROM,
          dateto: formData.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response.data, "response.data");
      setFinancierData(response.data.financer);
      setInvoiceBranch(response.data.branch);
    };

    if (FinancierData) {
      fetchData();
    }
  }, []);

  const InvoiceTypeData = [
    { value: "1", label: "Booster" },
    { value: "2", label: "Additional" },
    { value: "3", label: "SE" },
  ];

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formdata = new FormData();
      formdata.append("Image", file);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/uploadeddocument1`,
        formdata,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "uploaded path");

      // ✅ Store uploaded path in formData
      setFormData((prev) => ({
        ...prev,
        uploaded_document: result.data,
      }));

      toast({
        title: "File Uploaded Successfully",
        variant: "success",
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload Failed",
        variant: "destructive",
      });
    }
  };

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <div className="flex items-center gap-2">
                <FaTag size={20} className="" title="MGA" />
                <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                  BOOSTER INVOICE
                </h1>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
                {/* <Button variant={"update"}>Print</Button> */}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                title="Invoice Type"
                options={InvoiceTypeData}
                name="InvoiceType"
                redlabel="*"
                handleInputChange={handleInputChange}
                selectedValue={formData.InvoiceType?.toString()}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6 ">
              <Fselect
                initialValue={formData.fin_code}
                name={"fin_code"}
                option={FinancierData}
                handleInputChange={handleInputChange}
                title="Financier/HYP"
                redlabel="*"
                errorMsg={!FinancierData.length ? "No options Found" : ""}
              />
            </div>
          </div>
          <div className="">
            <MediumTitle text="BOOSTER DETAILS" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="mt-4">
            <div className="">
              <table className="  table-auto w-full text-xs ">
                <thead className="top-0 z-1 sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
                  <tr>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-20">
                      Serial No <span className="text-exit">*</span>
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      Disb Amt <span className="text-exit">*</span>
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      Taxable Amount <span className="text-exit">*</span>
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      GST Amount <span className="text-exit">*</span>
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      Total Payout <span className="text-exit">*</span>
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Description <span className="text-exit">*</span>
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Remark <span className="text-exit">*</span>
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start w-60">
                      GST Invoice
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-b border-body-color">
                    <td className="py-2 px-1">
                      <input
                        type="number"
                        name="UTD"
                        value={1}
                        disabled
                        className="flex h-9 w-20 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                      />
                    </td>

                    <td className="py-2 px-1">
                      <input
                        type="number"
                        name="DisbAmt"
                        value={formData.DisbAmt || ""}
                        onChange={(e) =>
                          handleInputChange("DisbAmt", e.target.value)
                        }
                        className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                      />
                    </td>

                    <td className="py-2 px-1">
                      <input
                        type="number"
                        name="TaxableAmt"
                        value={formData.TaxableAmt || ""}
                        onChange={(e) =>
                          handleInputChange("TaxableAmt", e.target.value)
                        }
                        className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                      />
                    </td>

                    <td className="py-2 px-1">
                      <input
                        type="number"
                        name="GSTAmt"
                        value={formData.GSTAmt || ""}
                        onChange={(e) =>
                          handleInputChange("GSTAmt", e.target.value)
                        }
                        className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                        disabled
                      />
                    </td>

                    <td className="py-2 px-1">
                      <input
                        type="number"
                        name="TotalPayout"
                        value={formData.TotalPayout || ""}
                        onChange={(e) =>
                          handleInputChange("TotalPayout", e.target.value)
                        }
                        className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                        disabled
                      />
                    </td>

                    <td className="py-2 px-1">
                      <input
                        type="text"
                        name="Description"
                        value={formData.Description || ""}
                        onChange={(e) =>
                          handleInputChange("Description", e.target.value)
                        }
                        className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                      />
                    </td>

                    <td className="py-2 px-1">
                      <input
                        type="text"
                        name="Remark"
                        value={formData.Remark || ""}
                        onChange={(e) =>
                          handleInputChange("Remark", e.target.value)
                        }
                        className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                      />
                    </td>

                    <td className="py-2 px-1">
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => handleFileChange(e)}
                        className="flex h-9 w-96 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
                      />

                      {formData?.uploaded_document && (
                        <div className="mt-1">
                          <FileViewer
                            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData.uploaded_document}`}
                          />
                        </div>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2 mt-10">
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                title="Invoice Number"
                type="text"
                name="InvNo"
                handleInputChange={handleInputChange}
                value={formData.InvNo}
                redlabel="*"
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                title="Invoice Date"
                type="date"
                name="InvDate"
                handleInputChange={handleInputChange}
                value={formData.InvDate}
                redlabel="*"
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                title="Select Invoice Branch"
                name="INVOICE_BRANCH"
                options={InvoiceBranch}
                selectedValue={formData?.INVOICE_BRANCH}
                handleInputChange={handleInputChange}
                className="text-right"
                redlabel="*"
              />
            </div>
            <div className="col-span-12  lg:col-span-1 mt-6 md:col-span-6">
              <Button variant={"save"} className="w-full" onClick={SelectData}>
                Generate Invoice
              </Button>
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default PurchaseOrder;
