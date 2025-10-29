// this working properly---
"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import { toast } from "@/components/ui/use-toast";
import { useReactToPrint } from "react-to-print";
import Image from "next/image";

import ImageA from "@/components/atoms/Image";
import { GiCarWheel } from "react-icons/gi";

export default function ExcelImport() {
  const [dateData, setDateData] = useState({ dateFrom: "", dateTo: "" });

  const user = useCurrentUser();
  const [company, setCompany] = useState({});

  const getCurrentDate = (): string => {
    return new Intl.DateTimeFormat("en-GB").format(new Date()); // en-GB uses DD/MM/YYYY format
  };
  const componentRef = useRef();

  const [tabledata, setTabledata] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const [formData, setFormData] = useState({
    // dateFrom: "",
    // dateTo: "",
    POLICY_NO: "",
    // created_By: user?.name,
  });
  const handleChange2 = (name: string, value: string) => {
    setDateData((prev) => ({ ...prev, [name]: value }));
  };

  const handleChange1 = (name: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDownloadExcel = () => {
    const sampleData = [
      [
        "intermediarY_NAME",
        "policY_NUMBER",
        "chassiS_NUMBER",
        "producT_NAME",
        "transactioN_TYPE",
        "transactioN_DATE",
        "customeR_NAME",
        "totaL_PREMIUM",
        "taggeD_PAYMENTID",
        "taggeD_CHEQUE",
        "chequE_DATE",
        "make",
        "model",
        "paymenT_TYPE",
        "source",
        "issuancE_CODE",
        "VEHCAL NO",
      ],
      // Sample row with placeholder values
      [
        "Bhatia Autowheels Private Limited",
        "3005/O/377580056/00/000",
        "ME4JK131JNW053319",
        "TWO WHEELER",
        "Roll Over",
        "2025-01-25T13:56:40",
        "REKHA GOPALANI",
        "1033",
        "1227551110",
        "",
        "",
        "HONDA MOTORCYCLE",
        "ACTIVA 125 DRUM",
        "Razorpay",
        "DEALER",
        "NYSA-LITE",
        "RJ20BE6075",
      ],
    ];

    const ws = XLSX.utils.aoa_to_sheet(sampleData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sample");

    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(data, "Excel_Import_Sample.xlsx");
  };

  // const [isLoadingonpage, setisLoadingonpage] = useState(false);

  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);

  const columns = [
    { Header: "TRANSACTION OUTLET", accessor: "TRANSACTION_OUTLET" },
    { Header: "POLICY NO", accessor: "POLICY_NO" },
    { Header: "vin", accessor: "vin" },
    { Header: "DESCRIPTION", accessor: "DESCRIPTION", align: "right" },
    // { Header: "TRANCTION_TYPE", accessor: "TRANCTION_TYPE", align: "right" }
    {
      Header: "TRAN DATE",
      accessor: "TRAN_DATE",
      align: "right",
      Cell: ({ value }) =>
        new Date(value).toLocaleDateString("en-GB").replace(/\//g, "-"),
    },
    { Header: "Customer Name", accessor: "Customer_Name", align: "right" },
    { Header: "TRANSACTION AMOUNT", accessor: "TRANSACTION_AMOUNT" },
    { Header: "TRANSACTION ID", accessor: "TRANSACTION_ID" },
    { Header: "MODEL", accessor: "MODEL", align: "right" },
    { Header: "Registration No", accessor: "Registration_No", align: "right" },
  ];

  const handleChange = async (event) => {
    const selectedFile = event.target.files?.[0];
    console.log("Selected file:", selectedFile);

    if (!selectedFile) return;

    const extension = selectedFile.name.split(".").pop()?.toLowerCase();
    if (extension !== "xlsx" && extension !== "xls") {
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      alert("Please select a valid Excel file.");
      return;
    }

    // ✅ Step 1: Read Excel File
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });

      // ✅ Step 2: Convert Excel Data to JSON
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      let jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

      console.log("Raw Excel Data:", jsonData);

      // ✅ Step 3: Find the Correct Policy Number Column
      const firstRow = jsonData[0];
      const policyKey = Object.keys(firstRow).find((key) =>
        key.toLowerCase().includes("policy")
      );

      if (!policyKey) {
        alert("No column found for policy numbers.");
        return;
      }

      console.log("Detected Policy Number Column:", policyKey);

      // ✅ Step 4: Remove Duplicates Based on POLICY_NO
      const uniqueDataMap = new Map();
      jsonData.forEach((row) => {
        const policyNumber = String(row[policyKey]).trim(); // Ensure it's a string
        if (policyNumber && !uniqueDataMap.has(policyNumber)) {
          uniqueDataMap.set(policyNumber, row);
        }
      });

      const uniqueData = Array.from(uniqueDataMap.values());

      console.log("Filtered Data (No Duplicates):", uniqueData);

      // ✅ Step 5: Convert Back to Excel Format
      const newWorksheet = XLSX.utils.json_to_sheet(uniqueData);
      const newWorkbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(newWorkbook, newWorksheet, "FilteredData");

      // ✅ Step 6: Convert to Blob for Upload
      const excelBuffer = XLSX.write(newWorkbook, {
        bookType: "xlsx",
        type: "array",
      });
      const filteredFile = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      // ✅ Step 7: Create a new File object
      const finalFile = new File(
        [filteredFile],
        `filtered_${selectedFile.name}`,
        { type: selectedFile.type }
      );

      setFile(finalFile); // ✅ Set Cleaned File
    };

    reader.readAsArrayBuffer(selectedFile);
  };

  // handle upload for bike
  const handleUploadbike = async () => {
    if (!file) {
      toast({
        title: "Upload Failed",
        description: "Please select a valid Excel file before proceeding.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("excel", file);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AccData/excelimportbike`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("API Response:", response.data);

      toast({
        title: "Upload Successful",
        description: `${response.data.message}`,
        variant: "default",
      });
    } catch (error: any) {
      console.error("Error uploading file:", error);

      const errorMessage =
        error.response?.data?.message ||
        "An unexpected error occurred. Please try again.";

      toast({
        title: "Upload Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  /// for scooter
  const handleUpload = async () => {
    if (!file) {
      toast({
        title: "Upload Failed",
        description: "Please select a valid Excel file before proceeding.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("excel", file);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AccData/excelimportmini`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("API Response:", response.data);

      toast({
        title: "Upload Successful",
        description: `${response.data.message}`,
        variant: "default",
      });
    } catch (error: any) {
      console.error("Error uploading file:", error);

      const errorMessage =
        error.response?.data?.message ||
        "An unexpected error occurred. Please try again.";

      toast({
        title: "Upload Failed",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const fetchFilteredData = async (dateFrom: string, dateTo: string) => {
    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AccData/fetchFilteredData`,
        { dateFrom, dateTo },
        {
          headers: {
            "Content-Type": "application/json",
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("response data", response.data);

      // Ensure response.data.data is an array before setting state
      const fetchedData = Array.isArray(response.data.data)
        ? response.data.data
        : [];

      if (fetchedData.length === 0) {
        toast({
          title: "No data found",
          variant: "destructive",
        });
      } else {
        setTabledata(fetchedData); // Directly update the state

        toast({
          title: "Data Fetched Successfully",
          variant: "default",
        });
      }
    } catch (error: any) {
      toast({
        title: `Error while fetching data: ${
          error?.response?.data?.message || "Unknown error"
        }`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRowDoubleClick = async (rowData: any) => {
    console.log(" Row double clicked:", rowData);

    setFormData(rowData);
    setIsPrinting(true); // Enable printing

    try {
      await fetchCompanyDetails(); // Fetch company details first
    } catch (error) {
      console.error(" Error in print process:", error);
      setIsPrinting(false); // Reset flag if API fails
    }
  };

  const fetchCompanyDetails = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/interview/PrintHeader`,
        { multi_loc: user?.branch },
        { headers: { compcode: user?.Comp_Code } }
      );

      console.log(" Company data fetched:", result.data.company[0]);
      setCompany(result.data.company[0]);
    } catch (error) {
      console.error(" Error fetching company data:", error);
      setIsPrinting(false);
    }
  };

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  //  Only print when both `company` is updated AND `isPrinting` is `true`
  useEffect(() => {
    if (isPrinting && company) {
      console.log("Printing document...");
      handlePrint();
      setIsPrinting(false); // Reset flag after printing
    }
  }, [company]); // Triggers only when `company` updates

  const handleBack = () => {
    history.back();
  };

  return (
    <div>
      {/* Header Section */}
      <div className="col-span-12 gap-2 rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="flex">
              <GiCarWheel size={34} className="mt-2" title="Payroll" />
              <MediumTitle text="Policy Excel Import" />
            </div>
            <div className="m-2 md:flex gap-2">
              <Button variant="save" onClick={handleDownloadExcel}>
                Download Sample
              </Button>
              <Button size={"default"} variant={"print"} onClick={handleBack}>
                Back
              </Button>
            </div>
          </div>
        </div>

        <SmallTitle text="Upload Excel File" />

        {/* File Upload Section */}
        <div className=" dark:bg-primary dark:bg-opacity-10 rounded-xl flex flex-wrap items-center gap-[10px]">
          {/* Import Scooter */}
          <div className="flex items-center gap-[10px]">
            <input
              type="file"
              className="w-full md:w-[345px] h-10 rounded-md dark:bg-input bg-white px-3 py-1 text-sm border border-gray-300 dark:border-gray-600"
              accept=".xlsx, .xls"
              onChange={handleChange}
              ref={fileInputRef}
            />
            <Button variant="save" onClick={handleUpload} className="mr-6">
              Import Scooter
            </Button>
          </div>

          {/* Import Bike (Same Row, 10px Gap) */}
          <div className="flex items-center gap-[10px]">
            <input
              type="file"
              className="w-full md:w-[478px] h-10 rounded-md dark:bg-input bg-white px-3 py-1 text-sm border border-gray-300 dark:border-gray-600"
              accept=".xlsx, .xls"
              onChange={handleChange}
              ref={fileInputRef}
            />
            <Button variant="save" onClick={handleUploadbike}>
              Import Bike
            </Button>
          </div>
        </div>
      </div>

      {/* Date Filter Section */}
      <div className="col-span-12 mt-5 grid grid-cols-12 gap-6 mx-3">
        {/* Date From */}
        <div className="col-span-12 md:col-span-4 flex flex-col">
          <label className="text-md font-semibold">Date From</label>
          <input
            type="date"
            name="dateFrom"
            value={dateData.dateFrom}
            onChange={(e) => handleChange2(e.target.name, e.target.value)}
            className="w-full rounded-md shadow-md p-2 border border-gray-300 dark:border-gray-600 dark:bg-input"
          />
        </div>

        {/* Date To */}
        <div className="col-span-12 md:col-span-4 flex flex-col">
          <label className="text-md font-semibold">Date To</label>
          <input
            type="date"
            name="dateTo"
            value={dateData.dateTo}
            onChange={(e) => handleChange2(e.target.name, e.target.value)}
            className="w-full rounded-md shadow-md p-2 border border-gray-300 dark:border-gray-600 dark:bg-input"
          />
        </div>

        {/* Show Button */}
        <div className="col-span-12 md:col-span-4 flex items-end">
          <button
            className="bg-primary text-white h-10 px-6 rounded-md text-md font-medium w-full md:w-auto"
            onClick={() =>
              fetchFilteredData(dateData.dateFrom, dateData.dateTo)
            }
          >
            Show
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <DataTable
          columns={columns}
          data={tabledata}
          onRowDoubleClick={handleRowDoubleClick}
          filterPosition="FilterData"
          numericFilterColumns={[]}
        />
        <HashloaderComponent isLoading={loading} />
      </div>

      {/* Printout Section */}
      <div className="hidden print:block" ref={componentRef}>
        {/* Company Info */}
        <div className="grid grid-cols-12 justify-between ml-4 mr-4 mt-2">
          <div className="col-span-2 flex justify-center">
            <ImageA
              alt="Company Logo"
              src={`https://erp.autovyn.com/backend/fetch?filePath=${company?.Comp_Logo}`}
              height={80}
              width={100}
              className="h-16"
            />
          </div>
          <div className="col-span-8 text-center">
            <p className="uppercase text-2xl font-medium">
              {company?.Comp_Name}
            </p>
            <p className="uppercase font-serif">{company?.Godw_Add2}</p>
            <p className="uppercase font-serif">{company?.Godw_Add3}</p>
            <p className="uppercase font-serif">{company?.Godw_Name}</p>
            <p className="uppercase font-serif">{company?.Godw_Add1}</p>
          </div>
        </div>

        {/* CIN, PAN & GST Info */}
        <div className="grid grid-cols-12 justify-between ml-4 mr-4">
          <div className="col-span-3">
            <p className="ml-2">Cin: {company?.GST_No}</p>
            <p className="ml-2">Date: {getCurrentDate()}</p>
          </div>
          <div className="col-span-6 text-center"></div>
          <div className="col-span-3">
            <p>Pan: {company?.PAN_No}</p>
            <p>Gstin: {company?.GST_No}</p>
          </div>
        </div>

        <hr className="ml-4 mr-4 mt-2" />

        {/* Insurance Auto Debit Report */}
        <div className="p-1 max-w-2xl mx-auto border">
          <h2 className="text-xl font-bold text-center px-4 py-3">
            INSURANCE AUTO DEBIT REPORT
          </h2>
          <table className="min-w-full bg-white border border-gray-300">
            <tbody>
              {[
                { label: "POLICY NO", value: formData?.POLICY_NO },
                { label: "CUSTOMER NAME", value: formData?.Customer_Name },
                { label: "DESCRIPTION", value: formData?.DESCRIPTION },
                { label: "MODEL", value: formData?.MODEL },
                { label: "EXPORT TYPE", value: formData?.EXPORT_TYPE },
                { label: "HSBC AC", value: formData?.HSBC_AC },
                { label: "PAYABLE AC", value: formData?.PAYABLE_AC },
                {
                  label: "TRANSACTION AMOUNT",
                  value: formData?.TRANSACTION_AMOUNT,
                },
                { label: "TRANSACTION ID", value: formData?.TRANSACTION_ID },
                {
                  label: "TRANSACTION OUTLET",
                  value: formData?.TRANSACTION_OUTLET,
                },
                {
                  label: "TRANSACTION TYPE",
                  value: formData?.TRANSACTION_TYPE,
                },
                { label: "TRAN DATE", value: formData?.TRAN_DATE },
                { label: "TRAN TIME", value: formData?.TRAN_TIME },
                { label: "VIN", value: formData?.vin },
              ].map((item, index) => (
                <tr key={index}>
                  <td className="border px-4 py-3 font-semibold text-xl">
                    {item.label}
                  </td>
                  <td className="border px-4 py-3 font-semibold">
                    {item.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
