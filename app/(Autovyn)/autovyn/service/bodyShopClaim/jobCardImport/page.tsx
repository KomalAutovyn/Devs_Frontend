"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "./table";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTools, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import Ainput from "@/components/atoms/Input";
import { formatTimeStr } from "antd/es/statistic/utils";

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
      window.location.href = `https://erp.autovyn.com/backend/fetch?filePath=COMPLOGOS/JobCardImportFormat.xlsx`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const [excelfile, setFile] = useState();
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [ErrorData, setErrorData] = useState([]);
  const [CorrectData, setCorrectData] = useState([]);
  const formatDate = (dateString: string) => {
    if (!dateString) {
      return null;
    }
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return null;
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  const [formData1, setFormData1] = useState({
    IMPORT_DATE: formatDate(new Date()),
  });
  let fileInputRef = useRef(null);
  const columns1 = [
    {
      Header: "Rejection Reasons",
      accessor: "rejectionReasons",
      Cell: ({ value }) => {
        return <span className="text-exit">{value}</span>;
      },
    },
    { Header: "SrlNo", accessor: "SrlNo" },
    { Header: "Dealer Name", accessor: "DealerName" },
    { Header: "Dealer City", accessor: "DealerCity" },
    { Header: "Location", accessor: "Location" },
    { Header: "Job Card No", accessor: "JobCardNo" },
    { Header: "JC Date Time", accessor: "JCDateTime" },
    { Header: "Service Type", accessor: "ServiceType" },
    { Header: "Repeat/Revisit", accessor: "RepeatRevisit" },
    { Header: "Customer Name", accessor: "CustomerName" },
    { Header: "Phone", accessor: "Phone" },
    { Header: "Mobile No", accessor: "MobileNo" },
    { Header: "Customer Category", accessor: "CustomerCatg" },
    { Header: "PSF Status", accessor: "Psf_status" },
    { Header: "Registration No", accessor: "RegistrationNo" },
    { Header: "Chassis", accessor: "CHASSIS" },
    { Header: "Engine Number", accessor: "ENGINENUM" },
    { Header: "Color", accessor: "Color" },
    { Header: "Variant", accessor: "Variant" },
    { Header: "Model", accessor: "Model" },
    { Header: "MI_YN", accessor: "Mi_yn" },
    { Header: "Sale Date", accessor: "SaleDate" },
    { Header: "Group", accessor: "Group" },
    { Header: "SA", accessor: "SA" },
    { Header: "Technician", accessor: "Technician" },
    { Header: "Circular No", accessor: "CircularNo" },
    { Header: "Mileage", accessor: "Mileage" },
    { Header: "Estimated Labor Amount", accessor: "EstLabAmt" },
    { Header: "Estimated Part Amount", accessor: "EstPartAmt" },
    { Header: "Promised Date", accessor: "PromisedDt" },
    { Header: "Revised Promised Date", accessor: "RevPromisedDt" },
    { Header: "Ready Date Time", accessor: "ReadyDateTime" },
    { Header: "Revised Estimated Part Amount", accessor: "RevEstPartAmt" },
    { Header: "Revised Estimated Labor Amount", accessor: "RevEstLabAmt" },
    { Header: "Job Card Source", accessor: "JCSource" },
    { Header: "Approval Sent Date", accessor: "App_sent_date" },
    { Header: "Approval Rejected Date", accessor: "App_REJ_date" },
    { Header: "Approval Status", accessor: "ApprovalStatus" },
    { Header: "Customer Remarks", accessor: "CustRemarks" },
    { Header: "Dealer Remarks", accessor: "DlrRemarks" },
    { Header: "Status", accessor: "Status" },
    { Header: "Bill No", accessor: "BillNo" },
    { Header: "Bill Date", accessor: "BillDate" },
    { Header: "Labor Amount", accessor: "LabourAmt" },
    { Header: "Part Amount", accessor: "PartAmt" },
    { Header: "Pickup Required", accessor: "PickupRequired" },
    { Header: "Pickup Date", accessor: "PickupDate" },
    { Header: "Pickup Location", accessor: "PickupLocation" },
    { Header: "Bill Amount", accessor: "BillAmount" },
    { Header: "Address1", accessor: "Address1" },
    { Header: "Address2", accessor: "Address2" },
    { Header: "Address3", accessor: "Address3" },
    { Header: "City", accessor: "City" },
    { Header: "Pin", accessor: "Pin" },
    { Header: "Date of Birth", accessor: "Dob" },
    { Header: "Date of Anniversary", accessor: "DOA" },
    { Header: "Email", accessor: "Email" },
    { Header: "Check-in Date", accessor: "CHKIN_DT" },
    { Header: "Check-out Date", accessor: "CHKOUT_DT" },
    { Header: "Created By", accessor: "Created_by" },
  ];

  const handleButtonClick = async () => {
    if (formData1.IMPORT_DATE == "") {
      showSideAlert("Import Date is Manadatory", "warning");
      return;
    }
    if (!excelfile) {
      showSideAlert("Please select Excel File", "warning");
      return;
    }
    try {
      setTabledata([]);
      setisLoadingonpage(true);
      const formData = new FormData();
      formData.append("excel", excelfile, excelfile.name);
      formData.append("created_by", user?.name);
      formData.append("Loc_Code", user?.branch);
      formData.append("IMPORT_DATE", formData1.IMPORT_DATE);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/DMSImportExcel`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response, "response");
      if (response.status == 200) {
        setErrorData(response?.data?.ErroredData || []);
        setCorrectData(response?.data?.CorrectData || []);
        setisLoadingonpage(false);
      }
      showSideAlert(response.data.Message, response.data.Type);
    } catch (error) {
      showSideAlert(
        error?.response?.data?.Message || "Error! Invalid Format",
        "error"
      );
      setisLoadingonpage(false);

      console.error("Error uploading file:", error);
    }
  };
  // const handleChange = (event) => {
  //   const file = event.target.files[0];
  //   setFile(file);
  // };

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
  const handleErrorDataClick = () => {
    setTabledata(ErrorData);
  };

  const handleCorrectDataClick = () => {
    setTabledata(CorrectData);
  };
  const handleInputChange = (name: any, value: any) => {
    setFormData1((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleBack = () => {
    history.back();
  };
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {" "}
            <div className="flex">
              <FaTools size={34} className="mt-2" />
              <MediumTitle text="DMS Sheet Import" />
            </div>
            <div className="flex gap-2">
            <Button variant={"save"} onClick={showdata}>
              Download Sample
            </Button>
              <Button size={"default"} variant={"print"} onClick={handleBack}>
                back
              </Button>
            </div>
          </div>
        </div>
        <div className="p-4 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
          <div className="grid grid-cols-12 gap-4">
            {/* Month Select */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4">
              <Ainput
                title={"Date"}
                type={"date"}
                name={"IMPORT_DATE"}
                value={formData1.IMPORT_DATE}
                handleInputChange={handleInputChange}
                redlabel="*"
                required={true}
              />
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-4 mt-5">
              <div className="flex flex-wrap items-center gap-4 mt-1">
                <input
                  type="file"
                  className="h-9 w-full md:w-auto flex-1 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus:ring-indigo-400"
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
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-center gap-0">
        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button
            variant={"outline"}
            className="mt-0 ml-3"
            onClick={handleCorrectDataClick}
          >
            Imported Data
          </Button>
        </div>

        <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
          <Button
            variant={"outline"}
            className="mt-0 ml-3"
            onClick={handleErrorDataClick}
          >
            Non-Imported Data
          </Button>
        </div>
      </div>
      <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div className="">
          <DataTable
            onRowDoubleClick={abcd}
            columns={columns1}
            data={tabledata}
            height="350px"
            title={"Data View"}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
