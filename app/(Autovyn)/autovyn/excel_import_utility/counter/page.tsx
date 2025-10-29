"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "../reactTable";
const XLSX = require('xlsx');
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import { MdFileUpload } from "react-icons/md";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 5000,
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

const Approver2 = () => {
  const user = useCurrentUser();


const getRowCount = (file, callback) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      callback(json.length);
    };

    reader.readAsArrayBuffer(file);
  };


  

  const [excelfile, setFile] = useState();
  const [getcount, setGetcount] = useState(0);
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [erroredData, setErroredData] = useState([]);
  const [correctData, setCorrectData] = useState([]);
  let fileInputRef = useRef(null);

  const handleChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    const extension = file.name.split(".").pop().toLowerCase();
    if (extension === "xlsx" || extension === "xls") {
      setFile(file);
      getRowCount(file, setGetcount);
    } else {
      showSideAlert("Please select a valid Excel file.", "error");
      setFile(null);
      fileInputRef.current.value = "";
      setGetcount(0);
    }
  }
};

const validateHeaders = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      const headers = json[0];

      const expectedHeaders = [
        "Invoice No RO Bill No",
        "Sales Date",
        "Sales Type",
        "Invoice Type",
        "Ro Type",
        "Cash / Credit",
        "Customer Code",
        "Veh. Reg No",
        "VIN No",
        "Part Cat",
        "GST NO",
        "Rate(%)",
        "UQC",
        "Place of Supply",
        "Part No",
        "HSN CODE",
        "Part Name",
        "BATCH CD",
        "BATCH DT",
        "Qty",
        "Unit Price",
        "Discount Amount",
        "Value",
        "PART TAX",
        "K CESS Amount",
        "PART TAX SGST",
        "PART TAX CGST",
        "PART TAX IGST",
        "PART TAX TGST",
        "FRG & INS TAX SGST",
        "FRG & INS TAX CGST",
        "FRG & INS TAX IGST",
        "FRG & INS TAX TGST",
        "INVOICE VALUE",
        "IRN NO",
        "IRN DT",
        "EWB",
        "EWB DT",
        "PROMO NO",
        "SALES CAT.",
        "MEMBER CD",
        
      ];

      const headersMatch =
        expectedHeaders.length === headers.length &&
        expectedHeaders.every((h, i) => h === headers[i]);

      if (!headersMatch) showSideAlert("Excel headers do not match the expected format.");
      else resolve(true);
      setisLoadingonpage(false);
    };
    reader.readAsArrayBuffer(file);
  });
};

 const [message, setmessage] = useState({
     Inserted: '',
     NonInserted: '',
     Total: ''
   })

  const handleButtonClick = async () => {

   
    try {
      
      

       await validateHeaders(excelfile);
       setisLoadingonpage(true);
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("user", user?.name);
      formData.append("branch", user?.branch);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AccData/importsale`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the content type for Excel files
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

        const { Type, Message, File, FileName, Inserted, NonInserted, Total } = response.data;
      setmessage({
        Inserted: Inserted,
        NonInserted: NonInserted,
        Total: Total
      })
      showSideAlert(Message, Type);

      console.log(response, "response");
 const binaryData = atob(File); // Decode Base64
      const uint8Array = new Uint8Array(binaryData.length);
      for (let i = 0; i < binaryData.length; i++) {
        uint8Array[i] = binaryData.charCodeAt(i);
      }
      const blob = new Blob([uint8Array], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = FileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link)
      setisLoadingonpage(false);
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);
      console.error("Error uploading file:", error);
    }
  };

  const showdata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/AccData/importformatmini?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  


  

  const abcd = () => { };
  return (
    <div>
      <div className="col-span-12 gap-2 rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
               <MdFileUpload size={30} className="mt-2" title="excel_import_utility" />
              <MediumTitle text="COUNTER SALE REGISTER" />
            </div>
            <div className="flex gap-x-2">

              <Button variant={"save"} onClick={showdata} >
                Download Sample
              </Button>

              <Button
                variant={"print"}
                onClick={() => window.history.back()}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="p-3 dark:bg-primary dark:bg-opacity-10 rounded-xl">
          <div className="flex gap-4">
            <input
              type="file"
              className="lg:w-1/4 md:w-1/2 flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              accept=".xlsx, .xls"
              onChange={handleChange}
              ref={fileInputRef}
            />
            <Button variant={"save"} onClick={handleButtonClick}>
              Import
            </Button>
          </div>
        </div>
      </div>
        <div className="flex flex-col md:flex-row md:items-center gap-0 mt-10">
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4">
              Total Rows :- {message?.Total}
            </div>

            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-save">
              Imported Rows :- {message.Inserted}
            </div>
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-exit">
              Non-Imported Rows :- {message.NonInserted}
            </div>
          </div>
     
      
      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
