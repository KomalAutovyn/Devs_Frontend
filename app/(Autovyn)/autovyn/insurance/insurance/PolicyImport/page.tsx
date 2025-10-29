"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "../../reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaShieldAlt, FaUsers } from "react-icons/fa";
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

  const showdata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/insurance/importformatpolicy?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const executivedata = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/insurance/executivedata?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  const [excelfile, setFile] = useState();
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
    { Header: "New Policy No", accessor: "NewPolicy_No" },
    { Header: "Customer Name", accessor: "Customer_Name" },
    { Header: "Engine No", accessor: "Engine_No" },
    { Header: "Chassis No", accessor: "Chassis_No" },
    { Header: "Registration No", accessor: "Registration_No" },
    { Header: "Policy Issued Date", accessor: "Policy_Issued_Date" },
    { Header: "Delivery Executive", accessor: "Delivery_Executive" },
    { Header: "Delivery Date", accessor: "Delivery_Date" },
    { Header: "Delivered", accessor: "Delivered" },
    { Header: "Conveyance Applicable", accessor: "Conveyance_Applicable" },
    { Header: "Status", accessor: "Status" },
  ];

  const handleButtonClick = async () => {
    if (typeof user?.branch === "string") {
      showSideAlert("Cannot Import Data in MultiLocation", "info");
      return;
    }
    try {
      setTabledata([]);
      setisLoadingonpage(true);
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("user", user?.name);
      formData.append("branch", user?.branch);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/insurance/excelimportpolicy`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set the content type for Excel files
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response, "sl");
      setTabledata(response.data.ErroredData);
      setErroredData(response.data.ErroredData);
      setCorrectData(response.data.CorrectData);
      showSideAlert(response?.data?.Message, "success");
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

  const handleErrorDataClick = () => {
    setTabledata(erroredData);
  };

  const handleCorrectDataClick = () => {
    console.log(correctData, "correctdata");
    setTabledata(correctData);
  };

  const handleChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const extension = file.name.split(".").pop().toLowerCase();
      if (extension === "xlsx" || extension === "xls") {
        setFile(file);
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
            {/* Left Section */}
            <div className="flex">
              <FaShieldAlt size={34} className="mt-2" title="Payroll" />
              <MediumTitle text="Policy Excel Import" />
            </div>

            {/* Right Section */}
            <div className="flex gap-2">
              <Button variant={"save"} onClick={showdata}>
                Download Sample
              </Button>
              <Button
                variant="print"
                onClick={() => window.history.back()}
                className="ml-auto"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="p-3 dark:bg-primary dark:bg-opacity-10 rounded-xl font-semibold">
          <span>Upload Excel File</span>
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
      <div className="flex px-4 gap-x-8 font-bold">
        <div className="flex gap-x-4">
          Updated Rows:
          <span className="text-save px-4">{correctData.length}</span>
        </div>
        <div className="flex gap-x-4">
          Non Updated Rows:
          <span className="text-exit px-4">{erroredData.length}</span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button
            variant={"outline"}
            className="mt-2  ml-3"
            onClick={handleCorrectDataClick}
          >
            Updated Data
          </Button>
        </div>

        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button
            variant={"outline"}
            className="mt-2 ml-3"
            onClick={handleErrorDataClick}
          >
            Non-Updated Data
          </Button>
        </div>
      </div>
      <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div className="">
          <DataTable
            onRowDoubleClick={abcd}
            columns={columns1}
            selectValue="UTD"
            data={tabledata}
            height="350px"
            excelname={"Executive_Import"}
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
