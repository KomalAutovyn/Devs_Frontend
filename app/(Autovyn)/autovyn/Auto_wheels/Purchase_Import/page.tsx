"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import DataTable from "./table";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import Ainput from "@/components/atoms/Input";
import { formatTimeStr } from "antd/es/statistic/utils";
import { GiCarWheel } from "react-icons/gi";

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
      // window.location.href = `${process.env.NEXT_PUBLIC_URL}/AccData/importformatmini?compcode=${user?.Comp_Code}`;
      window.location.href = `https://erp.autovyn.com/backend/fetch?filePath=COMPLOGOS/AutoWheels_purchase_import.xlsx`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };


  const [excelfile, setFile] = useState();
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [tabledata, setTabledata] = useState([]);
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
    { Header: "Frame", accessor: "Frame" },
    { Header: "Engine No", accessor: "EngineNo" },
    { Header: "Model Variant", accessor: "ModelVariant" },
    { Header: "Taxable Value", accessor: "TAXABLEVALUE" },
    { Header: "HMSI Invoice Amount", accessor: "HMSIInvoiceAmount" },
    { Header: "HMSI Load Reference No", accessor: "HMSILoadReferenceNo" },
    { Header: "Dispatch Date", accessor: "DispatchDate" },
    { Header: "Color", accessor: "Color" },
    { Header: "Manufacturing Date", accessor: "ManufacturingDate" },
    { Header: "HMSI Invoice No", accessor: "HMSIInvoiceNo" },
    { Header: "Invoice Date", accessor: "InvoiceDate" },
    { Header: "Inventory Location", accessor: "InventoryLocation" },
    { Header: "HSN Code", accessor: "HSNCode" },
    { Header: "Key No", accessor: "KeyNo" },
    { Header: "GR No", accessor: "GRNo" },
    { Header: "GR Date", accessor: "GRDate" },
    { Header: "Reference Number", accessor: "ReferenceNumber" },
    { Header: "EW Start Date", accessor: "EWStartDate" },
    { Header: "EW End Date", accessor: "EWEndDate" },
    { Header: "AMC Dealer", accessor: "AMCDealer" },
    { Header: "AMC Start Date", accessor: "AMCStartDate" },
    { Header: "AMC End Date", accessor: "AMCEndDate" },
    { Header: "EHA Start Date", accessor: "EHAStartDate" },
    { Header: "EHA End Date", accessor: "EHAEndDate" },
    { Header: "RSA Start Date", accessor: "RSAStartDate" },
    { Header: "RSA End Date", accessor: "RSAEndDate" },
    { Header: "Pick Drop Dealer", accessor: "PickDropDealer" },
    { Header: "Pick Drop Start Date", accessor: "PickDropStartDate" },
    { Header: "Pick Drop End Date", accessor: "PickDropEndDate" },
    { Header: "Actual Delivery Date", accessor: "ActualDeliveryDate" },
    { Header: "Last Service Type", accessor: "LastServiceType" },
    { Header: "Dealer Invoice No", accessor: "DealerInvoiceNo" },
    { Header: "Dealer Invoice Date", accessor: "DlrInvoiceDate" },
    { Header: "Test Ride Vehicle", accessor: "TestRideVehicle" },
    { Header: "Division Region", accessor: "DivisionRegion" },
    { Header: "Division Zone", accessor: "DivisionZone" },
    { Header: "Dealer City", accessor: "DealerCity" },
    { Header: "State", accessor: "State" },
    { Header: "MRN Date", accessor: "MRNDate" },
    { Header: "Missed Service Date", accessor: "MissedServiceDate" },
    { Header: "Next Service Type", accessor: "NextServiceType" },
    { Header: "Current Main Dealer Code", accessor: "CurrentMainDealerCode" },
    { Header: "Dispatch Dealer Code", accessor: "DispatchDealerCode" },
    { Header: "Dispatch Dealer Name", accessor: "DispatchDealerName" },
    { Header: "Net Dealer Price", accessor: "NetDealerPrice" },
    { Header: "Credit of GST", accessor: "CreditOfGST" },
    { Header: "Dealer Billing Price", accessor: "DealerBillingPrice" },
    { Header: "CGST Amount", accessor: "CGSTAmount" },
    { Header: "SGST Amount", accessor: "SGSTAmount" },
    { Header: "IGST Amount", accessor: "IGSTAmount" },
    { Header: "Ex-Showroom Price", accessor: "EXShowroomPrice" },
    { Header: "GSTIN", accessor: "GSTIN" },
    { Header: "Loyalty ID", accessor: "LoyaltyID" },
    { Header: "Loyalty Registered Phone No", accessor: "LoyaltyRegisteredPhNo" },
    { Header: "Loyalty Flag", accessor: "LoyaltyFlag" },
    { Header: "Enroll Date", accessor: "EnrolDate" },
    { Header: "De-Enroll Date", accessor: "DeEnrolDate" },
    { Header: "Recall Flag", accessor: "RecallFlag" },
    { Header: "Current Network Code", accessor: "CurrentNetworkCode" },
    { Header: "Current Network Name", accessor: "CurrentNetworkName" },
    { Header: "Customer Flag", accessor: "CustomerFlag" },
    { Header: "Customer Category", accessor: "CustomerCategory" },
    { Header: "Current Network Type", accessor: "CurrentNetworkType" },
    { Header: "Current Main Dealer Name", accessor: "CurrentMainDealerName" },
    { Header: "Premium AMC Period", accessor: "PermiumAMCPeriod" },
    { Header: "EW PLUS Dealer", accessor: "EWPLUSDealer" },
    { Header: "EW PLUS Start Date", accessor: "EWPLUSStartDate" },
    { Header: "EW PLUS End Date", accessor: "EWPLUSEndDate" },
    { Header: "Data Mask", accessor: "DataMask" },



    // { Header: "Registration No", accessor: "RegistrationNo" },
    // { Header: "Model Category", accessor: "ModelCategory" },
    // { Header: "Model Name", accessor: "ModelName" },
    // { Header: "Physical Status", accessor: "PhysicalStatus" },
    // { Header: "Product Name", accessor: "ProductName" },
    // { Header: "Warranty End Date", accessor: "WarrantyEndDate" },
    // { Header: "Warranty Expiry Km", accessor: "WarrantyExpiryKm" },
    // { Header: "Selling Dealer Name", accessor: "SellingDealerName" },
    // { Header: "Last Service Dealer", accessor: "LastServiceDealer" },
    // { Header: "Last Service Date", accessor: "LastServiceDate" },
    // { Header: "Last Service Kms", accessor: "LastServiceKms" },
    // { Header: "Last Service Division", accessor: "LastServiceDivision" },
    // { Header: "Next Service Date", accessor: "NextServiceDate" },
    // { Header: "PDI Done", accessor: "PDIDone" },
    // { Header: "PDI Done Date", accessor: "PDIDoneDate" },
    // { Header: "Customer Name", accessor: "CustomerName" },
    // { Header: "Contact Number", accessor: "ContactNumber" },
    // { Header: "Account Name", accessor: "AccountName" },
    // { Header: "Plant Code", accessor: "PlantCode" },
    // { Header: "Transporter Code", accessor: "TransporterCode" },
    // { Header: "Transporter Name", accessor: "TransporterName" },
    // { Header: "Selling Dealer Code", accessor: "SellingDealerCode" },
    // { Header: "HMSI Invoice Amount", accessor: "HMSIInvoiceAmount" },
    // { Header: "HMSI Load Reference No", accessor: "HMSILoadReferenceNo" },
    // { Header: "Emission Norms", accessor: "EmissionNorms" },
    // { Header: "Truck Number", accessor: "TruckNumber" },
    // { Header: "Reference No", accessor: "ReferenceNo" },
    // { Header: "Purchase Order No", accessor: "PurchaseOrderNo" },
    // { Header: "Payment Amount", accessor: "PaymentAmount" },
    // { Header: "Destination Location", accessor: "DestinationLocation" },
    // { Header: "Model Code", accessor: "ModelCode" },
    // { Header: "Type Code", accessor: "TypeCode" },
    // { Header: "Order No", accessor: "OrderNo" },
    // { Header: "Color Code", accessor: "ColorCode" },
    // { Header: "Vehicle Status", accessor: "VehicleStatus" },
    // { Header: "Remarks", accessor: "Remarks" },
    // { Header: "Sales Certificate Date", accessor: "SalesCertificateDate" },
    // { Header: "MTOC", accessor: "MTOC" },
    // { Header: "Created At", accessor: "Created_At" },
    // { Header: "Created By", accessor: "Created_by" },
    // { Header: "Valid From", accessor: "ValidFrom" },
    // { Header: "Valid To", accessor: "ValidTo" }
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
      formData.append("created_by", user?.id);
      formData.append("Loc_code", user?.branch);
      formData.append("IMPORT_DATE", formData1.IMPORT_DATE);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/AccData/PurchaseListImport`,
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
        setisLoadingonpage(false)
        showSideAlert(response.data.message, "success");
      }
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
      <div className="col-span-12 gap-2  rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {" "}
            <div className="flex">
            <GiCarWheel size={30} className="mt-2" />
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
        <div className="p-4 dark:bg-primary dark:bg-opacity-10  rounded-xl">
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
                  className="h-9 w-full md:w-auto flex-1 rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus:ring-indigo-400"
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
      <div className="col-span-12 items-center shadow dark:bg-primary dark:bg-opacity-10">
        <div className="">
          <DataTable
            onRowDoubleClick={abcd}
            columns={columns1}
            data={tabledata}
            height="350px"
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoadingonpage} />
    </div>
  );
};

export default Approver2;
