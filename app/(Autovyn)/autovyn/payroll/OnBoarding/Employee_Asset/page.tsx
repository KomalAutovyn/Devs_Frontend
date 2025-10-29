"use client";
import React, { useEffect, useState } from "react";
import { useFormData } from "../empmaster/Context/FormDataContext";
import EmpTabs from "../empmaster/EmpTabs";
import Asset from "../empmaster/Asset";
import MediumTitle from "@/components/atoms/MediumTitle";
import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog2";
import { v4 as uuidv4 } from "uuid";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import EmployeeInfoCard from "@/components/atoms/EmployeeInfoCard";
import { toast, useToast } from "@/components/ui/use-toast";
import FileViewer from "@/components/atoms/FileviewerBank";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { FaUsers } from "react-icons/fa";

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

// Example usage:

export default function Home() {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [Subcategory, setSubcategory] = useState([]);
  const [isUTDPresent, setIsUTDPresent] = useState(false);
  const [services, setServices] = useState([{


    created_at_time: new Date()
      .toLocaleTimeString("en-US", { hour12: false })
      .slice(0, 5),

       created_at_date: new Date().toISOString().split('T')[0],

      Created_by:user?.name,

  }]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedEmpCode, setSelectedEmpCode] = useState<string>("");
  const [showAddNewItemButton, setShowAddNewItemButton] = useState(false);

// const exportToExcel = async (data, filename = "AssetDetails.xlsx") => {
//   const workbook = new ExcelJS.Workbook();
//   const worksheet = workbook.addWorksheet("Asset Details");

//   // Define headers based on your table columns
//   worksheet.columns = [
//     { header: "Asset Category", key: "Asset_category", width: 20 },
//     { header: "IT Category", key: "It_category", width: 20 },
//     { header: "Serial No", key: "Asset_Serial_no", width: 20 },
//     { header: "Asset Code", key: "Aset_Code", width: 20 },
//     { header: "Asset Name", key: "Aset_Name", width: 25 },
//     { header: "Asset TYPE", key: "Asset_Type", width: 25 },
//     { header: "Issue Date", key: "Issue_Date", width: 25 },
//     { header: "Return Date", key: "Revoke_Date", width: 25 },
//     { header: "Lost Date", key: "Lost_Date", width: 25 },
//     { header: "Remark", key: "Revoke_Rem", width: 25 },
//     { header: "Created By", key: "Created_by", width: 25 },
//     { header: "Created At", key: "created_at_date", width: 25 },
//     { header: "Time", key: "created_at_time", width: 25 },
//     { header: "Upload Image", key: "uploadDoc", width: 40 },
//   ];

//   // Add rows from data
//   data.forEach((item) => {
//     worksheet.addRow({
//       Asset_Category: item.Asset_category ,
//       It_category: item.It_category || "",
//       Asset_Serial_no: item.Asset_Serial_no || "",
//       Aset_Code: item.Aset_Code || "",
//       Aset_Name: item.Aset_Name || "",
//       Asset_Type: item.Asset_Type || "",
//       Issue_Date: item.Issue_Date || "",
//       Revoke_Date: item.Revoke_Date || "",
//       Lost_Date: item.Lost_Date || "",
//       Revoke_Rem: item.Revoke_Rem || "",
// Created_by: item.Created_by || "",
// created_at_date: item.created_at_date || "",
// created_at_time: item.created_at_time || "",


//       uploadDoc: item.uploaded_document || "",
//     });
//   });

//   // Export the file
//   const buffer = await workbook.xlsx.writeBuffer();
//   const blob = new Blob([buffer], {
//     type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//   });
//   saveAs(blob, filename);
// };




  const handleEmpCodeSelect = (empcode: string) => {
    setSelectedEmpCode(empcode); // Update the selected empcode
  };

  const itemtype = [
    { value: "Fixed", label: "Fixed" },
    { value: "Consumable", label: "Consumable" },
  ];

  const assettype = [
    { value: "IT", label: "IT" },
    { value: "NONIT", label: "NON-IT" },
  ];

  // const ittype = [
  //   { value: "Assembled_Desktop", label: "Assembled Desktop" },
  //   { value: "Desktop_Set", label: "Desktop Set" },
  //    { value: "Monitor", label: "Monitor" },
  //     { value: "CPU", label: "CPU" },
  //     { value: "Laptop", label: "Laptop" },
  //      { value: "Tablet", label: "Tablet" },
  //       { value: "Computer", label: " Computer Peripheral(s)" },
  //       { value: "Scanner", label: "Scanner" },
  //       { value: "Printer", label: "Printer" },
  //         { value: "iPad", label: "iPad" },
  //            { value: "HardDisk", label: "HardDisk" },
  //              { value: "Camera", label: "Camera" },
  //               { value: "Gimbal", label: "Gimbal" },
  //                 { value: "Other", label: "Other" },

  // ];

  const removeRow = (index: number) => {
    const updatedServices = services.filter((_, i) => i !== index);
    setServices(updatedServices);
  
    // Check: Are there any non-issued rows left?
    const hasEditableRow = updatedServices.some((row) => !row.isIssued);
  
    // If no editable rows left, show Add New Item button
    if (!hasEditableRow) {
      setShowAddNewItemButton(true);
    }
  };

  const addRow = () => {
    setServices([
      ...services,
      {
        Product_Code: "",
        Item: "",
        Item_Description: "",
        SubCategory: "",
        Vendor: "",
        Quantity: "",
        Unit_Price: "",
        Total_Price: "",
        Discount: "",
        isIssued: false,
      },
    ]);
    setShowAddNewItemButton(false); 
  };

  const handleChange = (index, e) => {
    console.log(e, index, "e, index");
    const { name, value } = e.target;
    const newServices = services.map((service, i) =>
      i === index ? { ...service, [name]: value } : service
    );
    console.log("Updated services:", newServices);
    setServices(newServices);
  };

  const handleChangesubcategory = (name, value, index) => {
    console.log(name, value, index, "name, value, index");
    handleChange(index, { target: { name, value } });
  };



const handleEmpChange = async (selectedEmpCode) => {
  setServices([]);
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/employee/AssetDetailsEmp/${selectedEmpCode}`,
      {},
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );
console.log(response?.data?.data,"dhe")
    const fetchedAssets =
      response?.data?.data?.AssetIssue?.map((item) => {
        const createdAt = new Date(item.created_at);
        const date = createdAt.toISOString().split("T")[0];
        const time = createdAt.toTimeString().split(" ")[0].slice(0, 5);
        
        

        return {
          ...item,
          created_at_date: date,
          created_at_time: time,
          isIssued: true,
          It_category: item.It_category?.trim() || "",

          
          
        };
      }) || [];

    // ✅ Include defaults in the new empty row
    const emptyRow = {
      created_at_time: new Date().toLocaleTimeString("en-US", { hour12: false }).slice(0, 5),
      created_at_date: new Date().toISOString().split("T")[0],
      Created_by: user?.name,
      isIssued: false,
      It_category: "",
       
    };

    setServices([...fetchedAssets, emptyRow]);
  } catch (e) {
    const fallbackRow = {
      created_at_time: new Date().toLocaleTimeString("en-US", { hour12: false }).slice(0, 5),
      created_at_date: new Date().toISOString().split("T")[0],
      Created_by: user?.name,
      isIssued: false,
      It_category: "",
    };
    setServices([fallbackRow]); // Show only fallback row on error
    showSideAlert(e.response.data.message, "warning");
  }
};


  useEffect(() => {
    if (selectedEmpCode) {
      handleEmpChange(selectedEmpCode);
    }
  }, [selectedEmpCode]);

  

  const SaveAssets = async () => {
    if (!selectedEmpCode) {
      showSideAlert("Please select Employee Code", "info");
      return;
    }
    console.log(selectedEmpCode, "selectedEmpCode");

    const today = new Date();
  const created_at_date = today.toISOString().split("T")[0]; // YYYY-MM-DD
  const created_at_time = today.toTimeString().split(" ")[0]; // HH:mm:ss

    setIsLoading(true);
    console.log(services, "tableData");
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/AssetDetailsSave`,
        {
          AssetIssue: services,
          Created_by: user?.name,
          EMPCODE: selectedEmpCode,
          
          created_at_date,
          created_at_time,
          
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response);
      showSideAlert(response.data.Message, "success");
      handleEmpChange(selectedEmpCode);
      await exportToExcel(services);
    } catch (e) {
      showSideAlert(e.response.data.message, "warning");
    } finally {
      setIsLoading(false);
    }
  };

  const UpdateAssets = async () => {
    setIsLoading(true);
    console.log(services, "tableData");

    const updatedServices = services.map((service) => {
      const { UTD, ...serviceWithoutUTD } = service; // This creates a new object without the 'UTD' field
      return serviceWithoutUTD;
    });

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/UpdateAssets`,
        {
          AssetIssue: updatedServices,
          Created_by: user?.name,
          EMPCODE: selectedEmpCode,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response);
      handleEmpChange(selectedEmpCode);

      
      // await exportToExcel(updatedServices);
      showSideAlert("Asset updated successfully", "success");
    } catch (e) {
      showSideAlert(e.response.data.message, "warning");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
   
    const utdFound = services.some((row) => row.UTD != null);
    setIsUTDPresent(utdFound);
  }, [services]);

  const [dates, setDates] = useState({
    Image: null,
  });

  const handleFileChange2 = async (event, index) => {
    const file = event.target.files[0];
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formdata1 = new FormData();
      formdata1.append("index", index); // index pass kar rahe ho
      formdata1.append("name", user?.name);
      formdata1.append("Image", file);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/uploadeddocument`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "result.data");
      // API response se image path mil gaya — set karo usi index me
      setServices((prev) =>
        prev.map((item, i) =>
          i === index ? { ...item, uploaded_document: result.data } : item
        )
      );

      Swal.fire({
        icon: "success",
        title: "Document Uploaded Successfully",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response?.data?.Message || "Upload failed"}`,
      });
      console.error("Upload error:", error);
    }
  };



  
const [ittype, setIttype] = useState([]);

useEffect(() => {
  if (!user?.Comp_Code) return;

  const fetchITCategories = async () => {
    
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/getItCategoryOptions`, // ✅ fixed string template
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
console.log(response.data,"sss")
      
        setIttype(response.data.data); // response.data.data should be [{ value, label }]
        console.log(response.data.data, "shivam");
      
    } catch (error) {
      console.error("Error fetching IT categories:", error);
    }
  };

  fetchITCategories();
}, [user?.Comp_Code]);


  return (
    <div className="w-full">
      <div className="grid grid-cols-12 gap-4 w-full">
        <div className="lg:col-span-12 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12 w-full">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">

              <div className="flex">
                <FaUsers size={34} className="mt-1" title="Payroll" />
                <MediumTitle text=" EMPLOYEE ASSET ISSUE" />
              </div>
              <div className="flex  flex-wrap gap-x-2">
                {user?.role1.includes("10.1.1") && (
                  <Button
                    variant={"save"}
                    onClick={SaveAssets}
                    disabled={isUTDPresent}
                  >
                    Save
                  </Button>
                )}
                {user?.role1.includes("10.1.2") && (
                  <Button
                    variant={"update"}
                    onClick={UpdateAssets}
                    disabled={!isUTDPresent}
                  >
                    update
                  </Button>
                )}
                <Button
                  variant={"outline"}
                  onClick={() => {
                    const url = `${process.env.NEXT_PUBLIC_URL}/asset/AssetViewEmployeeMaster?compcode=${user?.Comp_Code}&EmpCode=${selectedEmpCode}`;
                    window.open(url, "_blank"); // Opens the URL in a new tab/window
                  }}
                >
                  View Asset
                </Button>


                <Button className="ml-1" variant={"print"} onClick={() => {
                  history.back()
                }} >Back</Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-12 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12 w-full mb-7 ">
            <EmployeeInfoCard onEmpCodeSelect={handleEmpCodeSelect} />
          </div>

          <div className="w-full mt-4">
            <MediumTitle text="Asset DETAILS" />
            <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className="text-body-color m-3" />
            </div>
          </div>
          <div className="mt-4 w-full">
            <div className="overflow-y-scroll h-[1000px] w-full">
              <table className="table-auto text-xs shadow-signUp rounded-lg w-full">
                <thead className="top-0 sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white uppercase">
                  <tr>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-28">
                      Asset Category 
                    </th>
                    
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-64">
                      IT Category 
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-64">
                      Serial no
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-64">
                      Asset Code
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-64">
                      Asset Name
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-40">
                      Asset Type
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis">
                      Issue Date
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis">
                      Return Date
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis">
                      Lost Date
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-80">
                      Remark
                    </th>
                      <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-48">
                      Created By
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-40">
                      Created At
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-40">
                      Time
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-72">
                      Upload Image
                    </th>
                   
                    {user?.role1.includes("10.1.3") && (
                      <th className="py-3 border-t border-b border-body-color text-start whitespace-nowrap text-ellipsis">
                        Add
                      </th>
                    )}
                    {user?.role1.includes("10.1.4") && (
                      <th className="py-3 border-t border-b border-body-color text-start whitespace-nowrap text-ellipsis">
                        Remove
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {services.length === 0 && !showAddNewItemButton && (
                    <tr>
                      <td colSpan="11" className="text-center m-2">
                        <Button
                          type="button"
                          onClick={addRow}
                          variant={"update"}
                        >
                          Add New Item
                        </Button>
                      </td>
                    </tr>
                  )}
                  {services.map((service, index) => (
                    <tr
                      key={index}
                      className="border-t border-b border-body-color"
                    >
<td className="py-2 px-1 ">
                        <Eselect
                          h={"9"}
                          width={"150px"}
                          index={index}
                          className={
                            "flex h-10 w-full rounded -mt-1 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          }
                          name={"Asset_category"}
                          option={assettype}
                          handleInputChange={(name, value) =>
                            handleChangesubcategory(name, value, index)
                          }
                          initialValue={service.Asset_category}
                          
                        />
                      </td>

<td className="py-2 px-1 ">
  {service.Asset_category =="IT" ? (
    <Eselect
      h={"9"}
      width={"150px"}
      index={index}
      className={
        "flex h-10 w-full rounded -mt-1 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
      }
      name={"It_category"}
      option={ittype}
      handleInputChange={(name, value) =>
        handleChangesubcategory(name, value, index)
      }
      initialValue={service.It_category || ""}

    />
  ) : (
    <div className="text-center text-gray-400"></div>
  )}
</td>


                      <td className="py-2 px-1 ">
                        <input
                          type="text"
                          name="Asset_Serial_no"
                          value={service.Asset_Serial_no}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={service.isIssued}
                        />
                      </td>
                      <td className="py-2 px-1 ">
                        <input
                          type="text"
                          name="Aset_Code"
                          value={service.Aset_Code}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={service.isIssued}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="text"
                          name="Aset_Name"
                          value={service.Aset_Name}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:bg-dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={service.isIssued}
                        />
                      </td>
                      <td className="py-2 px-1 ">
                        <Eselect
                          h={"9"}
                          width={"150px"}
                          index={index}
                          className={
                            "flex h-10 w-full rounded -mt-1 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          }
                          name={"Asset_Type"}
                          option={itemtype}
                          handleInputChange={(name, value) =>
                            handleChangesubcategory(name, value, index)
                          }
                          initialValue={service.Asset_Type}
                          disabled={service.isIssued}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="date"
                          name="Issue_Date"
                          value={service.Issue_Date}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={service.isIssued}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="date"
                          name="Revoke_Date"
                          value={service.Revoke_Date}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          // disabled={service.isIssued}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="date"
                          name="Lost_Date"
                          value={service.Lost_Date}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          // disabled={service.isIssued}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="text"
                          name="Revoke_Rem"
                          value={service.Revoke_Rem}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          // disabled={service.isIssued}
                        />
                      </td>
                       <td className="py-2 px-1">
                        <input
                          type="text"
                          name="Created_by"
                          value={service.Created_by}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        readOnly
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="date"
                          name="created_at_date"
                          value={service.created_at_date}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                         readOnly
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="time"
                          name="created_at_time"
                          value={service.created_at_time}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-full  h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          readOnly
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="file"
                          name="uploadDoc"
                          id={`imageInput${index}`}
                          // value={service.uploaded_document}
                          onChange={(event) => handleFileChange2(event, index)}
                          className="flex w-full h-9 -mt-2 disabled:dark:bg-input rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled={service.isIssued}
                        />
                        {service?.uploaded_document && (
                          <div className="lg:col-span-2 md:col-span-6 col-span-12">
                            <FileViewer
                              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${service?.uploaded_document}`}
                            />
                          </div>
                        )}
                      </td>
                      
                      {!service.isIssued && user?.role1.includes("10.1.3") && (
                        <td className="py-2 px-1">
                          <Button
                            type="button"
                            onClick={() => addRow(service)}
                            variant={"update"}
                            className="-mt-2 w-full"
                          >
                            Add
                          </Button>
                        </td>
                      )}
                      {!service.isIssued && user?.role1.includes("10.1.4") &&(
                        <td className="py-2 ">
                          <Button
                            type="button"
                            onClick={() => removeRow(index)}
                            variant={"print"}
                            className="-mt-2"
                          >
                            Remove
                          </Button>
                        </td>
                      )}
                    </tr>
                  ))}
                  {showAddNewItemButton && (
                    <tr>
                      <td colSpan="11" className="text-center m-2">
                        <Button
                          type="button"
                          onClick={() => {
                            addRow(); // Add a fresh empty row
                            setShowAddNewItemButton(false); // Hide button once added
                          }}
                          variant={"update"}
                        >
                          Add New Item
                        </Button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
