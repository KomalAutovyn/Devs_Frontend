"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "../../reactTable";
import axios from "axios";
const XLSX = require('xlsx');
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

    // const showdata = async () => {
    //     try {
    //         window.location.href = `${process.env.NEXT_PUBLIC_URL}/insurance/importformatexecutive?compcode=${user?.Comp_Code}`;
    //     } catch (error) {
    //         console.error("Error occurred while making the get request:", error);
    //     }
    // };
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
    const [isLoadingonpage, setisLoadingonpage] = useState(false);
    const [tabledata, setTabledata] = useState([]);
    const [erroredData, setErroredData] = useState([]);
    const [correctData, setCorrectData] = useState([]);
    const [getcount, setGetcount] = useState(0);
    let fileInputRef = useRef(null);
    const columns1 = [
        {
            Header: "Import Status",
            accessor: "rejectionReasons",
            Cell: ({ value }) => {
                return <span className="text-exit">{value}</span>;
            },
        },
        { Header: "Proposal No", accessor: "Exl_Fld1" },
        { Header: "Policy No", accessor: "Exl_Fld2" },
        { Header: "Policy Type", accessor: "Exl_Fld3" },
        { Header: "Policy Issue Date", accessor: "Exl_Fld4" },
        { Header: "Policy Issue Time", accessor: "Exl_Fld5" },
        { Header: "Risk Inception Date", accessor: "Exl_Fld6" },
        { Header: "Insurance Company", accessor: "Exl_Fld7" },
        { Header: "Policy Expiry Date", accessor: "Exl_Fld8" },
        { Header: "Auto Membership", accessor: "Exl_Fld9" },
        { Header: "Auto Membership Premium", accessor: "Exl_Fld10" },
        { Header: "PA No. Of Person", accessor: "Exl_Fld11" },
        { Header: "PA Sum Insured Per Person", accessor: "Exl_Fld12" },
        { Header: "PA Premium", accessor: "Exl_Fld13" },
        { Header: "OD Premium", accessor: "Exl_Fld14" },
        { Header: "TP Premium", accessor: "Exl_Fld15" },
        { Header: "TPPD Extn Sum Assured", accessor: "Exl_Fld16" },
        { Header: "TPPD Extn Premium", accessor: "Exl_Fld17" },
        { Header: "Voluntary Excess Limit", accessor: "Exl_Fld18" },
        { Header: "Voluntary Excess Premium", accessor: "Exl_Fld19" },
        { Header: "Geographic Extn Premium", accessor: "Exl_Fld20" },
        { Header: "Driver Cover", accessor: "Exl_Fld21" },
        { Header: "Legal Liability No. Of Person", accessor: "Exl_Fld22" },
        { Header: "Driver Cover Premium", accessor: "Exl_Fld23" },
        { Header: "Employer Liability No. Of Employees", accessor: "Exl_Fld24" },
        { Header: "Employer Liability Premium", accessor: "Exl_Fld25" },
        { Header: "Service Tax Amount", accessor: "Exl_Fld26" },
        { Header: "Electrical Accessories Value", accessor: "Exl_Fld27" },
        { Header: "Non-Electrical Accessories Value", accessor: "Exl_Fld28" },
        { Header: "Electrical Accessories Premium", accessor: "Exl_Fld29" },
        { Header: "Non-Electrical Accessories Premium", accessor: "Exl_Fld30" },
        { Header: "CNG Kit Value", accessor: "Exl_Fld31" },
        { Header: "CNG Premium", accessor: "Exl_Fld32" },
        { Header: "Part A Premium", accessor: "Exl_Fld33" },
        { Header: "Part B Premium", accessor: "Exl_Fld34" },
        { Header: "Premium", accessor: "Exl_Fld35" },
        { Header: "Gross Total Premium", accessor: "Exl_Fld36" },
        { Header: "Compulsory Excess", accessor: "Exl_Fld37" },
        { Header: "Previous Policy No.", accessor: "Exl_Fld38" },
        { Header: "Fresh / Renewal", accessor: "Exl_Fld39" },
        { Header: "Payment Status", accessor: "Exl_Fld40" },
        { Header: "Previous Insurer", accessor: "Exl_Fld41" },
        { Header: "Malus NCB Value", accessor: "Exl_Fld42" },
        { Header: "Malus Premium", accessor: "Exl_Fld43" },
        { Header: "Cancel Status", accessor: "Exl_Fld44" },
        { Header: "Cancelled Date", accessor: "Exl_Fld45" },
        { Header: "Cancelled Remarks", accessor: "Exl_Fld46" },
        { Header: "64VB Verified Status", accessor: "Exl_Fld47" },
        { Header: "RTI Status", accessor: "Exl_Fld48" },
        { Header: "EP Status", accessor: "Exl_Fld49" },
        { Header: "Zero Dep. Status", accessor: "Exl_Fld50" },
        { Header: "Consumable Status", accessor: "Exl_Fld51" },
        { Header: "RSA Status", accessor: "Exl_Fld52" },
        { Header: "KeyProtect Status", accessor: "Exl_Fld53" },
        { Header: "HEV Status", accessor: "Exl_Fld54" },
        { Header: "TyreProtect Status", accessor: "Exl_Fld55" },
        { Header: "PersonalBelonging Status", accessor: "Exl_Fld56" },
        { Header: "IMT43 Status", accessor: "Exl_Fld57" },
        { Header: "IMT44 Status", accessor: "Exl_Fld58" },
        { Header: "Zero Dep. Premium", accessor: "Exl_Fld59" },
        { Header: "Engine Cover Premium", accessor: "Exl_Fld60" },
        { Header: "RTI Premium", accessor: "Exl_Fld61" },
        { Header: "Consumable Premium", accessor: "Exl_Fld62" },
        { Header: "RSA Premium", accessor: "Exl_Fld63" },
        { Header: "KeyProtect Premium", accessor: "Exl_Fld64" },
        { Header: "HEV Premium", accessor: "Exl_Fld65" },
        { Header: "TyreProtect Premium", accessor: "Exl_Fld66" },
        { Header: "PersonalBelonging Premium", accessor: "Exl_Fld67" },
        { Header: "IMT43 Premium", accessor: "Exl_Fld68" },
        { Header: "IMT44 Premium", accessor: "Exl_Fld69" },
        { Header: "Expired Remarks", accessor: "Exl_Fld70" },
        { Header: "Free Scheme", accessor: "Exl_Fld71" },
        { Header: "Renewal Status(MI/NON MI)", accessor: "Exl_Fld72" },
        { Header: "MI Renewal Break Up", accessor: "Exl_Fld73" },
        { Header: "MI Renewal Status", accessor: "Exl_Fld74" },
        { Header: "Previous Policy Issue Date", accessor: "Exl_Fld75" },
        { Header: "Previous Policy Expiry Date", accessor: "Exl_Fld76" },
        { Header: "Cancellation Remarks by Dealer", accessor: "Exl_Fld77" },
        { Header: "Dealer's Cancellation Executive", accessor: "Exl_Fld78" },
        { Header: "Cancellation Time", accessor: "Exl_Fld79" },
        { Header: "Cheque Of", accessor: "Exl_Fld80" },
        { Header: "Remuneration Paid", accessor: "Exl_Fld81" },
        { Header: "Auto Debit Status", accessor: "Exl_Fld82" },
        { Header: "Blocked By", accessor: "Exl_Fld83" },
        { Header: "Blocked Date", accessor: "Exl_Fld84" },
        { Header: "Blocked Remarks", accessor: "Exl_Fld85" },
        { Header: "Request Submission Date", accessor: "Exl_Fld86" },
        { Header: "CCA Verified Date", accessor: "Exl_Fld87" },
        { Header: "OD Cancelled Remarks", accessor: "Exl_Fld88" },
        { Header: "Status Remarks", accessor: "Exl_Fld89" },
        { Header: "OD Cancellation Date", accessor: "Exl_Fld90" },
        { Header: "Web Policy Status(Y/N)", accessor: "Exl_Fld91" },
        { Header: "Payment Mode", accessor: "Exl_Fld92" },
        { Header: "Edit Payment Date", accessor: "Exl_Fld93" },
        { Header: "OD Expiry Date", accessor: "Exl_Fld94" },
        { Header: "NCB Previous Policy No.", accessor: "Exl_Fld95" },
        { Header: "NCB Previous Insurer", accessor: "Exl_Fld96" },
        { Header: "Previous Policy Issue Date", accessor: "Exl_Fld97" },
        { Header: "Previous Policy Expiry Date", accessor: "Exl_Fld98" },
        { Header: "CLAIM_COUNT", accessor: "Exl_Fld99" },
        { Header: "Customer Name", accessor: "Exl_Fld100" },
        { Header: "City", accessor: "Exl_Fld101" },
        { Header: "Date Of Birth", accessor: "Exl_Fld102" },
        { Header: "Customer Pin Code", accessor: "Exl_Fld103" },
        { Header: "Customer STATE", accessor: "Exl_Fld104" },
        { Header: "Sub Model", accessor: "Exl_Fld105" },
        { Header: "Dealer", accessor: "Exl_Fld106" },
        { Header: "Dealer Address", accessor: "Exl_Fld107" },
        { Header: "Dealer Phone No.", accessor: "Exl_Fld108" },
        { Header: "Vehicle Regn. No.", accessor: "Exl_Fld109" },
        { Header: "Vehicle Type", accessor: "Exl_Fld110" },
        { Header: "Engine No.", accessor: "Exl_Fld111" },
        { Header: "Chassis No.", accessor: "Exl_Fld112" },
        { Header: "Showroom Price(Rs)", accessor: "Exl_Fld113" },
        { Header: "Year of Manufacture", accessor: "Exl_Fld114" },
        { Header: "Dealer Outlet City", accessor: "Exl_Fld115" },
        { Header: "Mul Variant", accessor: "Exl_Fld116" },
        { Header: "Mul Color", accessor: "Exl_Fld117" },
        { Header: "Dealer's Executive", accessor: "Exl_Fld118" },
        { Header: "Dealer Code", accessor: "Exl_Fld119" },
        { Header: "For Code", accessor: "Exl_Fld120" },
        { Header: "Vehicle Sale Date", accessor: "Exl_Fld121" },
        { Header: "Insured Declared Value(Rs)", accessor: "Exl_Fld122" },
        { Header: "Anti-theft Device Installed", accessor: "Exl_Fld123" },
        { Header: "VIN", accessor: "Exl_Fld124" },
        { Header: "Region", accessor: "Exl_Fld125" },
        { Header: "Model Name", accessor: "Exl_Fld126" },
        { Header: "Financed", accessor: "Exl_Fld127" },
        { Header: "Finance Company", accessor: "Exl_Fld128" },
        { Header: "Other Finance Company", accessor: "Exl_Fld129" },
        { Header: "Payment Reconciliation", accessor: "Exl_Fld130" },
        { Header: "Reconciliation Instrument No", accessor: "Exl_Fld131" },
        { Header: "Reconciliation Instrument Drawn On", accessor: "Exl_Fld132" },
        { Header: "Reconciliation Instrument Date", accessor: "Exl_Fld133" },
        { Header: "Reconciliation Instrument Amount", accessor: "Exl_Fld134" },
        { Header: "Deposit No", accessor: "Exl_Fld135" },
        { Header: "MUL Deposit No", accessor: "Exl_Fld136" },
        { Header: "Reconciliation Date", accessor: "Exl_Fld137" },
        { Header: "64VB Deposit No", accessor: "Exl_Fld138" },
        { Header: "Cheque No 1", accessor: "Exl_Fld139" },
        { Header: "Cheque Amount 1", accessor: "Exl_Fld140" },
        { Header: "Credit Amount 1", accessor: "Exl_Fld141" },
        { Header: "Credit Date 1", accessor: "Exl_Fld142" },
        { Header: "Collection Date 1", accessor: "Exl_Fld143" },
        { Header: "Gross Premium Amount", accessor: "Exl_Fld144" },
        { Header: "Credit Note No", accessor: "Exl_Fld145" },
        { Header: "Confirmed Date", accessor: "Exl_Fld146" },
        { Header: "Remarks", accessor: "Exl_Fld147" },
        { Header: "MI Renewed Policy Number", accessor: "Exl_Fld148" },
        { Header: "MI Renewed INS Co", accessor: "Exl_Fld149" },
        { Header: "MI Renewed Dealer Name", accessor: "Exl_Fld150" },
        { Header: "MI Renewed Dealer City", accessor: "Exl_Fld151" },
        { Header: "MI Renewed 64 VB Status", accessor: "Exl_Fld152" },
        { Header: "MI Renewed Policy Issue Date", accessor: "Exl_Fld153" },
        { Header: "MI Renewed Policy Risk Inception Date", accessor: "Exl_Fld154" },
        { Header: "MI Renewed Policy Break In Status", accessor: "Exl_Fld155" },
        { Header: "CLAIMS", accessor: "Exl_Fld156" },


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
                `${process.env.NEXT_PUBLIC_URL}/insurance/paymentimport`,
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
                setTabledata(response.data.ErroredData);
                setErroredData(response.data.ErroredData);
                setCorrectData(response.data.CorrectData);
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

    const abcd = () => { };
    return (
        <div>
            <div className="col-span-12 gap-2 rounded-xl">
            <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
    {/* Left section with icon + title */}
    <div className="flex items-center">
      <FaShieldAlt size={34} className="mt-2" title="Payroll" />
      <MediumTitle text="Excel Import" />
    </div>

    {/* Right section with Back button */}
    <Button
      variant="print"
      onClick={() => window.history.back()}
      className="ml-auto"
    >
      Back
    </Button>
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
            <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4">
                    Total Rows :- {getcount}
                </div>

                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-save">
                    Imported Rows :- {correctData.length}
                </div>


                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-exit">
                    Non-Imported Rows :- {erroredData.length}
                </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-2">
                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <Button
                        variant={"outline"}
                        className=" ml-3"
                        onClick={handleCorrectDataClick}
                    >
                        Imported Data
                    </Button>
                </div>

                <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
                    <Button
                        variant={"outline"}
                        className=" ml-3"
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
                        selectValue="UTD"
                        data={tabledata}
                        height="350px"
                        excelname={"Web_Policy_Data"}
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
