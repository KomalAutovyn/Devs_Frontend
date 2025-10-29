 

// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import { Button } from "@/components/ui/button";
// import axios from "axios";
// import { useCurrentUser } from "@/app/hooks/use-current-user";
// import { FaUsers } from "react-icons/fa";
// import Swal from "sweetalert2";
// import MediumTitle from "@/components/atoms/MediumTitle";
// import SmallTitle from "@/components/atoms/smallTitle";
// import Fselect from "@/components/atoms/Fselect";
// import HashloaderComponent from "@/components/Templates/hashloader";

// function showSideAlert(message, type) {
//   const Toast = Swal.mixin({
//     toast: true,
//     position: "top-end",
//     showConfirmButton: false,
//     timer: 5000,
//     timerProgressBar: true,
//     customClass: {
//       container: "side-alert-container",
//       popup: `side-alert-${type}`,
//       title: "side-alert-title",
//       icon: "side-alert-icon",
//     },
//   });

//   Toast.fire({
//     icon: type,
//     title: message,
//   });
// }

// const Approver2 = () => {
//   const user = useCurrentUser();
//   const showdata = async () => {
//     try {
//       window.location.href = `${process.env.NEXT_PUBLIC_URL}/BodyShop/BodyShopDownload?compcode=${user?.Comp_Code}`;
//     } catch (error) {
//       console.error("Error occurred while making the get request:", error);
//     }
//   };

//   const [excelfile, setFile] = useState();
//   const [Batches, setBatches] = useState();
//   const [selectedBatches, setselectedBatches] = useState();
//   const [isLoadingonpage, setisLoadingonpage] = useState(false);

//   const [files, setFiles] = useState({
//     BI_Part_Issue: null,
//     Extranet_Allocation_Status: null,
//     Extranet_Back_Order_Status: null,
//     Extranet_Dispatch_Status: null,
//     Extranet_Invoice_Status: null,
//     Extranet_Order_Received_Status: null,
//     Extranet_Under_Picking_Status: null,
//     Hold_Up_report: null,
//     Part_Requisition_Details: null,
//     Extranet_Under_Invoicing_Status: null,
//     Order_Part_Error_Details: null,
//     ETA_Order_Report: null
//   });

//   let fileInputRef = useRef(null);

//   const fnRemove = (fileType) => {
//     setFiles((prev) => ({ ...prev, [fileType]: null }));
//   };

//   const handleDragOver1 = (event) => {
//     event.preventDefault();
//   };

//   const handleFileChange = (file, name) => {
//     const validTypes = [
//       "application/vnd.ms-excel",
//       "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     ];

//     if (!validTypes.includes(file.type)) {
//       showSideAlert("Please upload a valid Excel file (.xls or .xlsx).", "warning");
//       return;
//     }

//     setFiles((prev) => ({ ...prev, [name]: file }));
//   };

//   const handleButtonClick = async () => {
//     try {
//       setisLoadingonpage(true);
//       const formData = new FormData();

//       Object.entries(files).forEach(([key, file]) => {
//         if (file) {
//           formData.append(key, file);
//         } else {
//           showSideAlert(`${key} file is missing`, "warning");
//         }
//       });

//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_URL}/BodyShop/BodyShopReports`,
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//             compcode: user?.Comp_Code,name:user?.name,
//           },
//         }
//       );
//       if (response.status === 200) {
//         setisLoadingonpage(false);
//       }
//       showSideAlert(response.data.Message, "success");
//     } catch (error) {
//       showSideAlert(
//         error?.response?.data?.Message || "Error! Invalid Format",
//         "error"
//       );
//       setisLoadingonpage(false);

//       console.error("Error uploading file:", error);
//     }
//   };

//   useEffect(() => {
//     const fetchBatches = async () => {
//       try {
//         setisLoadingonpage(true);
//         const response = await axios.post(
//           `${process.env.NEXT_PUBLIC_URL}/BodyShop/GetBtachAndCount`,
//           {},
//           {
//             headers: {
//               compcode: user?.Comp_Code,name:user?.name,
//             },
//           }
//         );

//         setBatches(response.data.batches);
//         if (response.status === 200) {
//           setisLoadingonpage(false);
//         }
//         showSideAlert(response.data.Message, "success");
//       } catch (error) {
//         showSideAlert(
//           error?.response?.data?.Message || "Error! Invalid Format",
//           "error"
//         );
//         setisLoadingonpage(false);

//         console.error("Error fetching batches:", error);
//       }
//     };
//     fetchBatches();
//   }, []);

//   const handleInputForm = (name, value) => {
//     setselectedBatches(value);
//   };
//   const [droppedFiles, setDroppedFiles] = useState([]);
//   const [mappedFiles, setMappedFiles] = useState({});

//   // Function to handle file drop
//   const handleDrop = (e) => {
//     e.preventDefault();
//     const files = Array.from(e.dataTransfer.files);

//     // Example function to map files based on their names
//     const fileMappings = {
//       "bi_part_issue.xlsx": "BI_Part_Issue",
//       "extranet_allocation_status.xlsx": "Extranet_Allocation_Status",
//       "extranet_back_order_status.xlsx": "Extranet_Back_Order_Status",
//       "extranet_dispatch_status.xlsx": "Extranet_Dispatch_Status",
//       "extranet_invoice_status.xlsx": "Extranet_Invoice_Status",
//       "extranet_order_received_status.xlsx": "Extranet_Order_Received_Status",
//       "extranet_under_picking_status.xlsx": "Extranet_Under_Picking_Status",
//       "hold_up_report.xlsx": "Hold_Up_report",
//       "part_requisition_details.xlsx": "Part_Requisition_Details",
//       "extranet_under_invoicing_status.xlsx": "Extranet_Under_Invoicing_Status",
//       "order_part_error_details.xlsx": "Order_Part_Error_Details",
//     };
//     const newMappedFiles = { ...mappedFiles };

//     files.forEach((file) => {
//       const fileName = file.name.toLowerCase();

//       if (fileMappings[fileName]) {
//         handleFileChange(file, fileMappings[fileName]);
//         // newMappedFiles[fileMappings[fileName]] = file;
//       } else {
//         console.warn(`File ${fileName} does not match any field.`);
//       }
//     });

//     setMappedFiles(newMappedFiles);
//   };

//   // Prevent default behavior for drag over event
//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };
//   return (
//     <div className="grid grid-cols-12 gap-2 w-full">
//       <div
//         className="col-span-12"
//         onDrop={handleDrop}
//         onDragOver={handleDragOver}
//         style={{
//           border: "2px dashed #aaa",
//           padding: "20px",
//           borderRadius: "10px",
//           textAlign: "center",
//           marginBottom: "20px",
//         }}
//       >
//         <div className="col-span-12 gap-2 shadow-lg rounded-xl">
//           <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
//             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//               <div className="flex">
//                 <FaUsers size={34} className="mt-1" title="Payroll" />
//                 <MediumTitle text="Hold Up vehicle Report" />
//               </div>
//               <div className="flex gap-4">
//                 <Button variant={"save"} onClick={handleButtonClick}>
//                   Import
//                 </Button>
//                 <Button variant={"save"} onClick={showdata}>
//                   DOWNLOAD Report
//                 </Button>
//               </div>
//             </div>
//           </div>

//           <div className="p-3 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
//             <SmallTitle text="Upload Excel File" />
             

//             <div className="grid grid-cols-6 gap-4">
//               {Object.keys(files).map((fileKey, index) => (
//                 <div key={index} className="lg:col-span-2 col-span-6 w-full">

//                   <label htmlFor="Extranet_Under_Invoicing_Status" className="font-semibold">{fileKey.replace(/_/g, " ")}</label>

//                   {!files[fileKey] ? (
//                     <>
//                       <input
//                         type="file"
//                         className="flex h-8 pt-1 w-full  rounded-md dark:bg-input bg-white px-3 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
//                         accept=".xlsx, .xls"
//                         name={fileKey}
//                         onChange={(e) => handleFileChange(e.target.files[0], fileKey)}
//                         ref={fileInputRef}
//                       />
//                     </>

//                   ) : (
//                     <div className="flex justify-between h-8 items-center w-full  rounded-md dark:bg-input bg-white px-3 text-sm shadow-sm transition-colors file:border-0 file:bg-trans file:text-sm file:font-medium placeholder:text-[#64748b] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#020617] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#1e293b] dark:placeholder:text-[#94a3b8] dark:focus-visible:ring-[#cbd5e1]">
//                       <span>{files[fileKey].name}  </span>
//                       <span className="text-exit text-xl pb-1 font-bold hover:cursor-pointer w-1/12" onClick={() => { fnRemove(fileKey) }}>
//                         &times;
//                       </span>
//                     </div>
//                   )}

//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <p>Drag and drop files here</p>
//         {Object.keys(mappedFiles).length > 0 && (
//           <div>
//             <h4>Mapped Files:</h4>
//             <ul>
//               {Object.keys(mappedFiles).map((key) => (
//                 <li key={key}>
//                   {key}: {mappedFiles[key].name}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>
//       <HashloaderComponent isLoading={isLoadingonpage} />

//     </div>
//   );
// };

// export default Approver2;














"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { FaTools, FaUsers } from "react-icons/fa";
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
      window.location.href = `${process.env.NEXT_PUBLIC_URL}/BodyShop/BodyShopDownload?compcode=${user?.Comp_Code}`;
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
      showSideAlert("Failed to download report", "error");
    }
  };

  const [files, setFiles] = useState({
    BI_Part_Issue: null,
    Extranet_Allocation_Status: null,
    Extranet_Back_Order_Status: null,
    Extranet_Dispatch_Status: null,
    Extranet_Invoice_Status: null,
    Extranet_Order_Received_Status: null,
    Extranet_Under_Picking_Status: null,
    Hold_Up_report: null,
    Part_Requisition_Details: null,
    Extranet_Under_Invoicing_Status: null,
    Order_Part_Error_Details: null,
    ETA_Order_Report: null
  });

  const [isLoading, setIsLoading] = useState(false);

  const fnRemove = (fileType) => {
    setFiles(prev => ({ ...prev, [fileType]: null }));
  };

  const isValidExcelFile = (file) => {
    if (!file) return false;
    
    const validExtensions = ['.xlsx', '.xls'];
    const fileName = file.name.toLowerCase();
    
    return validExtensions.some(ext => fileName.endsWith(ext));
  };

  const handleFileChange = (file, name) => {
    if (!isValidExcelFile(file)) {
      showSideAlert("Please upload a valid Excel file (.xls or .xlsx)", "warning");
      return;
    }

    setFiles(prev => ({ ...prev, [name]: file }));
  };

  const handleButtonClick = async () => {
    try {
      // Check if at least one file is selected
      const hasFiles = Object.values(files).some(file => file !== null);
      if (!hasFiles) {
        showSideAlert("Please upload at least one file", "warning");
        return;
      }

      setIsLoading(true);
      const formData = new FormData();

      // Only append files that exist
      Object.entries(files).forEach(([key, file]) => {
        if (file) {
          formData.append(key, file);
        }
      });

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/BodyShop/BodyShopReports`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.data?.Status === false) {
        throw new Error(response.data.Message);
      }

      showSideAlert(response.data.Message || "Files imported successfully", "success");
    } catch (error) {
      console.error("Upload error:", error);
      showSideAlert(
        error.response?.data?.Message || 
        error.message || 
        "An error occurred during file import",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Drag and drop handlers
  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    
    // Simple mapping based on partial filename matching
    const fileMappings = {
      "bi_part": "BI_Part_Issue",
      "allocation": "Extranet_Allocation_Status",
      "back_order": "Extranet_Back_Order_Status",
      "dispatch": "Extranet_Dispatch_Status",
      "invoice": "Extranet_Invoice_Status",
      "order_received": "Extranet_Order_Received_Status",
      "under_picking": "Extranet_Under_Picking_Status",
      "hold_up": "Hold_Up_report",
      "requisition": "Part_Requisition_Details",
      "under_invoicing": "Extranet_Under_Invoicing_Status",
      "error_details": "Order_Part_Error_Details",
      "eta": "ETA_Order_Report"
    };

    droppedFiles.forEach(file => {
      if (!isValidExcelFile(file)) {
        showSideAlert(`Skipped ${file.name} - not an Excel file`, "warning");
        return;
      }

      const fileName = file.name.toLowerCase();
      const matchedKey = Object.keys(fileMappings).find(key => fileName.includes(key));
      
      if (matchedKey) {
        handleFileChange(file, fileMappings[matchedKey]);
      } else {
        showSideAlert(`Could not determine type for ${file.name}`, "warning");
      }
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div
        className="col-span-12"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        style={{
          border: "2px dashed #aaa",
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        <div className="col-span-12 gap-2 shadow-lg rounded-xl">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex">
                <FaTools size={34} className="mt-1" title="Payroll"/>
                <MediumTitle text="Hold Up vehicle Report" />
              </div>
              <div className="flex gap-4">
                <Button
                  variant={"save"}
                  onClick={handleButtonClick}
                  disabled={isLoading}
                >
                  {isLoading ? "Importing..." : "Import"}
                </Button>
                <Button variant={"save"} onClick={showdata}>
                  Download Report
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                                  back
                                </Button>
              </div>
            </div>
          </div>

          <div className="p-3 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-xl">
            <SmallTitle text="Upload Excel File" />
             
            <div className="grid grid-cols-6 gap-4">
              {Object.keys(files).map((fileKey, index) => (
                <div key={index} className="lg:col-span-2 col-span-6 w-full">
                  <label htmlFor={fileKey} className="font-semibold">
                    {fileKey.replace(/_/g, " ")}
                  </label>

                  {!files[fileKey] ? (
                    <input
                      type="file"
                      id={fileKey}
                      className="flex h-8 pt-1 w-full rounded-md dark:bg-input bg-white px-3 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      accept=".xlsx, .xls"
                      onChange={(e) => handleFileChange(e.target.files[0], fileKey)}
                    />
                  ) : (
                    <div className="flex justify-between h-8 items-center w-full rounded-md dark:bg-input bg-white px-3 text-sm shadow-sm transition-colors">
                      <span className="truncate">{files[fileKey].name}</span>
                      <span 
                        className="text-exit text-xl pb-1 font-bold hover:cursor-pointer" 
                        onClick={() => fnRemove(fileKey)}
                      >
                        &times;
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 text-gray-500">Drag and drop Excel files here</p>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Approver2;
