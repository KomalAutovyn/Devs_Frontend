"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTools, FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";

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
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/Service/CustomerImportFormat?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const [excelfile, setFile] = useState();
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [ErrorData, setErrorData] = useState([]);
  const [CorrectData, setCorrectData] = useState([]);
  const [formData1, setFormData1] = useState({
    Month: "",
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
    { Header: "CUSTOMER NAME", accessor: "CUSTOMER_NAME" },
    { Header: "MOBILE", accessor: "MOBILE" },
    { Header: "EMAIL", accessor: "EMAIL" },
    { Header: "Vehicle Reg. No.", accessor: "VEH_REG_NO" },
    { Header: "VIN Number", accessor: "VIN_NO" },
    { Header: "MODEL", accessor: "MODEL" },
    { Header: "CUSTOMER ID", accessor: "CUST_ID" },
  ];
  const monthsArray = [
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 },
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
  ];
  const handleButtonClick = async () => {
    if (formData1.Month == "") {
      showSideAlert("Import Month is Manadatory", "warning");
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
      formData.append("ImportMonth", formData1.Month);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Service/CustomerImportExcel`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status == 200) {
        setErrorData(response?.data?.ErroredData || []);
        setCorrectData(response?.data?.CorrectData || []);
        setisLoadingonpage(false);
      }
      showSideAlert(response.data.Message, "success");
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
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {" "}
            <div className="flex">
              <FaTools size={34} className="mt-1" title="Payroll" />
              <MediumTitle text="Customer Import" />
            </div>
            <div className="flex gap-2 ">
              <Button variant={"save"} onClick={showdata}>
                Download Sample
              </Button>
              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div className="p-4 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
          <div className="grid grid-cols-12 gap-4">
            {/* Month Select */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4">
              <SelectSearch
                title="Month"
                options={monthsArray}
                name={"Month"}
                selectedValue={formData1.Month}
                handleInputChange={handleInputChange}
                redlabel={"*"}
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
