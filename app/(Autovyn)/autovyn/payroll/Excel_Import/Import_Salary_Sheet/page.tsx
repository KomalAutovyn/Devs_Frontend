"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
const XLSX = require("xlsx");
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";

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
      const workbook = XLSX.read(data, { type: "array" });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      callback(json.length);
    };

    reader.readAsArrayBuffer(file);
  };

  const showdata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/EmpMaster/importformatminiforSalarySheet?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const [excelfile, setFile] = useState();
  const [getcount, setGetcount] = useState(0);
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [erroredData, setErroredData] = useState([]);
  const [correctData, setCorrectData] = useState([]);
  let fileInputRef = useRef(null);
  const columns1 = [
    {
      Header: "Import Status",
      accessor: "rejectionReasons",
      Cell: ({ value }) => {
        return <span className="text-exit">{value}</span>;
      },
    },
    { Header: "Emp_Code", accessor: "Emp_Code" },
    { Header: "Monthdays", accessor: "Monthdays" },
    { Header: "Present_days", accessor: "Present_days" },
    { Header: "Off_days", accessor: "Off_days" },
    { Header: "Holiday_Leaves", accessor: "Holiday_Leaves" },
    { Header: "Total_Days", accessor: "Total_Days" },
    { Header: "Gross", accessor: "Gross" },
    { Header: "Basic", accessor: "Basic" },
    { Header: "HRA", accessor: "HRA" },
    { Header: "Medical", accessor: "Medical" },
    { Header: "CONVEN", accessor: "CONVEN" },
    { Header: "Other", accessor: "Other" },
    { Header: "Total", accessor: "Total" },
    { Header: "Gross_Earn", accessor: "Gross_Earn" },
    { Header: "Basic_Earn", accessor: "Basic_Earn" },
    { Header: "HRA_Earn", accessor: "HRA_Earn" },
    { Header: "CONVEN_Earn", accessor: "CONVEN_Earn" },
    { Header: "Medical_Earn", accessor: "Medical_Earn" },
    { Header: "Other_Earn", accessor: "Other_Earn" },
    { Header: "Total_Earn", accessor: "Total_Earn" },
    { Header: "Arrear", accessor: "Arrear" },
    { Header: "Deducation", accessor: "Deducation" },
    { Header: "Advance", accessor: "Advance" },
    { Header: "Final_Payment", accessor: "Final_Payment" },
    { Header: "Loc_Code", accessor: "Loc_Code" },
    { Header: "pf_employee", accessor: "pf_employee" },
    { Header: "esic_employee", accessor: "esic_employee" },
    { Header: "lwf_employee", accessor: "lwf_employee" },
    { Header: "pf_employer", accessor: "pf_employer" },
    { Header: "esic_employer", accessor: "esic_employer" },
    { Header: "lwf_employer", accessor: "lwf_employer" },
    { Header: "PROF_TAX", accessor: "PROF_TAX" },
    { Header: "TDS", accessor: "TDS" },
    { Header: "Penulty", accessor: "Penulty" },
    { Header: "Outstanding", accessor: "Outstanding" },
    { Header: "Loan", accessor: "Loan" },
    { Header: "Mob_ded", accessor: "Mob_ded" },
    { Header: "Sal_Unpaid", accessor: "Sal_Unpaid" },
    { Header: "SalMnth", accessor: "SalMnth" },
    { Header: "SalYear", accessor: "SalYear" },
  ];

  const handleButtonClick = async () => {
    if (typeof user?.branch === "string") {
      showSideAlert("Cannot Import Data in MultiLocation", "info");
      return;
    }
    try {
      //   setTabledata([]);
      setisLoadingonpage(true);
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("user", user?.id);
      formData.append("branch", user?.branch);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/EmpMaster/excelimportminiforSalarySheet`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the content type for Excel files
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      console.log(response, "response");

      if (response.status == 200) {
        setTabledata(response.data.CorrectData);
        showSideAlert(response?.data?.Message, "success");
        setisLoadingonpage(false);
      }

      console.log("File uploaded successfully:", response.data);
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);

      console.error("Error uploading file:", error);
    }
  };

  const handleErrorDataClick = () => {
    setTabledata(erroredData);
  };

  const handleCorrectDataClick = () => {
    setTabledata(correctData);
  };

  const handleChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const extension = file.name.split(".").pop().toLowerCase();
      if (extension === "xlsx" || extension === "xls") {
        setFile(file);
        getRowCount(file, setGetcount);
      } else {
        setFile(null);
        fileInputRef.current.value = "";
        alert("Please select a valid Excel file.");
      }
    }
  };

  const abcd = () => {};
  return (
    <div>
      <div className="col-span-12 gap-2 rounded-xl">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
              <FaUsers size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Employee Salary Sheet Excel Import" />
            </div>
                <div className="flex justify-between gap-x-2">

                <Button variant={"save"} onClick={showdata}>
                  Download Sample
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>

              </div>
          </div>
        </div>
        <div className="p-3 dark:bg-primary dark:bg-opacity-10 ">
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
      {/* <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-save">
          Imported Rows :- {correctData.length}
        </div>

        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-exit">
          Non-Imported Rows :- {erroredData.length}
        </div>
      </div> */}
      {/* <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button
            variant={"outline"}
            className="mt-5 ml-3"
            onClick={handleCorrectDataClick}
          >
            Imported Data
          </Button>
        </div>

        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button
            variant={"outline"}
            className="mt-5 ml-3"
            onClick={handleErrorDataClick}
          >
            Non-Imported Data
          </Button>
        </div>
      </div> */}
      <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div className="">
          <DataTable
            onRowDoubleClick={abcd}
            columns={columns1}
            selectValue="UTD"
            data={tabledata}
            height="350px"
            excelname={"Asset Data"} 
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
