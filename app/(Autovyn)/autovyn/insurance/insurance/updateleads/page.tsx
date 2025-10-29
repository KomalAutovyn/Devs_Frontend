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
            window.location.href = `${process.env.NEXT_PUBLIC_URL}/insurance/closeentries?compcode=${user?.Comp_Code}`;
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
        { Header: "Lead", accessor: "Lead" },
        {
            Header: "LeadDate", accessor: "LeadDate",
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
        { Header: "Chassis No", accessor: "Chassis_No" },
        { Header: "Engine No", accessor: "Engine_No" },
        { Header: "Registration No", accessor: "Registration_No" },
        { Header: "Customer Name", accessor: "Customer_Name" },
        { Header: "Status", accessor: "Status" },
        { Header: "Payment Mode", accessor: "Mode_Of_Payment" },
        { Header: "Premium", accessor: "Premium" },
        { Header: "Discount", accessor: "Discount" },
        { Header: "Format No", accessor: "Format_No" },
        { Header: "Cheque No", accessor: "Cheque_No" },
        { Header: "Cheque Date/Payment Recieved Date", accessor: "Cheque_Date" },
        { Header: "Bank Name", accessor: "Bank_Name" },
        { Header: "Field Executive Name", accessor: "Field_Executive" },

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
            console.log('FormData to be sent:', formData);
            console.log('excelfile:', excelfile);

            formData.append("branch", user?.branch);

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/insurance/closeentriesupdate`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data", // Set the content type for Excel files
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            setTabledata(response.data.updatedInsu_Data);
            showSideAlert(response?.data?.Message, "success");
            setisLoadingonpage(false);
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
            } else {
                setFile(null);
                fileInputRef.current.value = "";
                alert("Please select a valid Excel file.");
            }
        }
    };

    const abcd = () => { };
    return (
        <div>
            <div className="col-span-12 gap-2 rounded-xl">
            <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        {" "}
                        <div className="flex">
                            <FaShieldAlt size={34} className="mt-2" title="Payroll" />
                            <MediumTitle text="Lead Close Excel Import" />
                        </div>
                        <div className="flex gap-x-2">
                        <Button variant={"save"} onClick={showdata}>
                            Download Sample
                        </Button>
                        <Button variant={"print"} onClick={() => window.history.back()}>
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
            <div className="col-span-12 mt-2 items-center shadow dark:bg-primary dark:bg-opacity-10">
                <div className="">
                    <DataTable
                        onRowDoubleClick={abcd}
                        columns={columns1}
                        selectValue="UTD"
                        data={tabledata}
                        height="350px"
                        excelname={"Auto_Lead_Entry_Update"}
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
