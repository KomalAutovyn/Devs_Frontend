"use client";
import { useEffect, useRef, useState } from "react";

// import { QRCode } from "qrcode.react";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import { Button } from "@/components/ui/button";
import { FaDownload, FaFolderOpen, FaSpinner, FaUsers } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";
import { useDebounce } from "use-debounce";
import { useToast } from "@/components/ui/use-toast";
import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useQRCode } from "next-qrcode";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import * as XLSX from "xlsx";
import FileDownloader from "@/components/atoms/FileDownloader";
import { CameraIcon } from "lucide-react";
import Fselect from "@/components/atoms/Fselect";
import { CiCircleRemove } from "react-icons/ci";
import { LuFolderOpen } from "react-icons/lu";
import FileViewer from "@/components/atoms/FileviewerBank";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SelectSearch from "@/components/atoms/Select";
import { MdAccountCircle } from "react-icons/md";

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
const FileUploader = ({ files, fileKeywords, setFileKeywords, removeFile }) => {
  const handleKeywordChange = (index, keyword) => {
    setFileKeywords((prevKeywords) => {
      const updatedKeywords = [...prevKeywords];
      updatedKeywords[index] = keyword;
      return updatedKeywords;
    });
  };

  return (
    <div className="max-h-[450px]">
      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((file, index) => (
            <li
              key={index}
              className="grid grid-cols-12 gap-2 items-center bg-white dark:bg-[#1d2144] p-2 rounded-lg border border-[#9ca3af] dark:border-[#3C455C]"
            >
              {/* File Icon and Name */}
              <div className="col-span-12">
                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-10 flex items-center gap-2">
                    <svg
                      viewBox="0 0 64 64"
                      fill="currentColor"
                      height="2em"
                      width="2em"
                      className=" text-[#9ca3af] p-1 rounded-md"
                    >
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeMiterlimit={10}
                        strokeWidth={2}
                        d="M63 18v36H1V10h21l8 8z"
                      />
                    </svg>{" "}
                    {/* File Name */}
                    <span className="text-[#1f2937] dark:text-[#E4E7EC] font-medium truncate">
                      {file.name}
                    </span>
                  </div>
                  <div className="col-span-2 flex items-center justify-end">
                    <button
                      className="text-[#dc2626] hover:text-[#991b1b] dark:text-[#A6B6C6] dark:hover:text-[#E4E7EC] focus:outline-none"
                      onClick={() => removeFile(index)}
                    >
                      <CiCircleRemove className="w-8 h-8 font-bold" />
                    </button>
                  </div>
                </div>

                <div className="flex">
                  <Ainput
                    type="text"
                    name={index}
                    value={fileKeywords[index] || ""}
                    handleInputChange={handleKeywordChange}
                    className="transition duration-200 w-full ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102"
                  />
                </div>
              </div>

              {/* Remove Button */}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default function DocManagement() {
  const { toast } = useToast();
  const [MastersOption, setMastersOption] = useState([]);
  const [ViewPrevious, setViewPrevious] = useState([]);
  const [vin, setVin] = useState("");
  const [RefNum, setRefNum] = useState("");
  const [selectedDealer, setSelectedDealer] = useState("");
  const [dealerOptions, setDealerOptions] = useState([]);
  const [tranId, setTranId] = useState<number | null>(null);
  const [files, setFiles] = useState([]);
  const [docType, setDocType] = useState("");
  const [refId, setRefId] = useState("");
  const fileInputRef = useRef(null);
  const captureInputRef = useRef(null);
  const [fileKeywords, setFileKeywords] = useState([]);
  const [isUploaded, setIsUploaded] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoadingonpage, setisLoadingonpage] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [docManageData, setDocManageData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const user = useCurrentUser();
  const [isLoading, setIsLoading] = useState({
    Reset: false,
    Show: false,
    Print: false,
    ShowQr: false,
    Excel: false,
    ExcelLocaton: false,
  });

  const uploadFiles = async () => {
    try {
      setIsLoading((prev) => ({
        ...prev,
        Show: true,
      }));
      if (!vin) {
        showSideAlert("please select the Document Type", "error");
        return;
      }
      if (!RefNum) {
        showSideAlert("please select the Reference Number", "error");
        return;
      }

      if (!files.length) {
        showSideAlert("please select document to upload", "error");
        return;
      }

      const other = MastersOption.filter((item) => item.value == vin)
      console.log(other[0], 'skdd')
      const formData = new FormData();

      // Append files and their associated keywords
      files.forEach((file, index) => {
        formData.append("files", file); // Append each file
        const keywords = Array.isArray(fileKeywords[index])
          ? fileKeywords[index]
          : [fileKeywords[index]];

        keywords.forEach((keyword) => {
          formData.append("keywords[]", keyword);
        });
      });

      console.log(fileKeywords, "lsls")

      // Append additional metadata
      formData.append("refId", RefNum);
      // formData.append("user_id", user.id);
      formData.append("doc_type", vin);
      formData.append("EmpCode", user?.EMPCODE);
      formData.append("tran_id", tranId?.toString() || "");
      // formData.append("Field", other[0].Field);
      // formData.append("From_Field", other[0].From_Field);
      formData.append("Table_Name", other[0].Table_Name);
      formData.append("Misc_Abbr", other[0].Misc_Abbr);

      // Send request to backend
      console.log(formData, "formdata to save")

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DocManage/Save`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code, name: user?.name,
            token: user?.email,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Document Uploaded successfully.",
      })


      await ViewPreviousData(vin, RefNum);
      setFiles([]);
      setFileKeywords([]);
      setRefNum("");
      setVin("");
      setSelectedDealer("");
      setMessage("");
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.data || // just in case message is inside `data`
        error?.message ||
        "Unknown error occurred during file upload";

      Swal.fire({
        icon: "error",
        title: "Upload Failed!",
        text: message,
      });

      // Optionally show in side alert too
      showSideAlert(message, "error");
      console.error("Error uploading files:", error);
      throw error;
    } finally {
      setIsLoading((prev) => ({
        ...prev,
        Show: false,
      }));
    }
  };



  useEffect(() => {
  }, [vin])
  const handlesetRefNumChange = (name, value) => {
    setRefNum(value);
  };
  const handleFiles = (newFiles) => {

    const validExtensions = ["png", "jpeg", "jpg", "pdf", "xls", "xlsx"];
    const validFiles = Array.from(newFiles).filter((file) => {
      const extension = file.name.split(".").pop().toLowerCase(); // Extract the file extension
      return validExtensions.includes(extension);
    });

    if ([...validFiles, ...files].length > 20) {
      showSideAlert(
        "More than 20 documents are selected, can't proceed",
        "error"
      );
      return;
    }

    // Append new files to the existing ones
    setFiles((prevFiles) => [...prevFiles, ...validFiles]);
    setFileKeywords((prevKeywords) => [
      ...prevKeywords,
      ...Array(validFiles.length).fill(null),
    ]);
    setIsUploaded(true); // Files uploaded, toggle to show the uploaded files section
  };

  // Handle drag over event
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true); // Set the state when dragging over the div
  };

  // Handle drag leave event
  const handleDragLeave = () => {
    setIsDragOver(false); // Reset the state when leaving the div
  };

  // Handle the drop event
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false); // Reset the state after drop
    handleFiles(e.dataTransfer.files); // Handle the dropped files
  };


  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
    setFileKeywords(fileKeywords.filter((_, i) => i !== index));
  };

  useEffect(() => {
    const HandleMasters = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/DocManage/Masters`,
          {},
          {
            headers: {
              compcode: user?.Comp_Code, name: user?.name,
            },
          }
        );
        console.log(response.data, "Masters Data");
        const result = response.data.Result;
        setMastersOption(result);

        const filteredData = result.filter((item: any) => item.Misc_Hod == 2);
        console.log(filteredData);
      } catch (error) {
        console.error("Error in getting loan approvers data:", error);
        throw error; // Re-throw the error to be caught by the caller or handle it appropriately
      }
    };
    HandleMasters();
  }, []);


  const [Messsage, setMessage] = useState("");
  const ViewPreviousData = async (vin: any, RefNum: any) => {

    if (!RefNum) {
      showSideAlert("Please Select Reference No", "info");
      return;
    }
    if (!vin) {
      showSideAlert("Please select Doc Reference", "info");
      return;
    }

    // Get the selected dealer details
    const selectedDealerObj = dealerOptions.find(dealer => dealer.value === selectedDealer);
    const Ledger_Name = selectedDealerObj?.Ledger_Name || '';
    const Bill_Date = selectedDealerObj?.Bill_Date || '';

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DocManage/ViewPreviousData`,
        {
          RefNum: RefNum,
          vin: vin,
          ledger_name: Ledger_Name,
          bill_date: Bill_Date,

        },
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      console.log(response.data, "ViewPreviousData");
      setTranId(response.data.TranId);

      // Check if dealer_details exists and format it for Eselect
      if (response.data?.Result?.dealer_details && response.data.Result?.dealer_details.length > 0) {
        const formattedDealerOptions = response.data.Result.dealer_details.map((dealer) => ({
          value: dealer.TRAN_ID.toString(),
          label: dealer.dealer_details,
          Ledger_Name: dealer.Ledger_Name,
          Bill_Date: dealer.Bill_Date,
        }));
        setDealerOptions(formattedDealerOptions); // Update dealerOptions state
      } else {
        setDealerOptions([]); // Clear if no dealer details
        toast({
          title: `No Data Funds`,
          variant: "destructive",
        });
      }

      // Rest of your existing logic...
      if (response.data?.Result?.MI_REASON && response.data.Result?.MI_REASON.length > 0) {
        setViewPrevious(response.data.Result?.MI_REASON);
      } else {
        setViewPrevious([]);
        toast({
          title: `No Previous Files`,
          variant: "destructive",
        });
      }
      setMessage(response.data?.Message|| "");
    } catch (error) {
      const message = error?.response?.data || "Unknown error occurred during file upload";
      Swal.fire({
        icon: "error",
        title: "No Data Funds",
        text: message,
      });
      console.error("Error in getting loan approvers data:", error);
      throw error;
    }
  };

  const [debouncedRefNum] = useDebounce(RefNum, 500);

  useEffect(() => {
    if (debouncedRefNum && RefNum && vin) {
      ViewPreviousData(vin, RefNum);
    }
  }, [debouncedRefNum, RefNum, vin, selectedDealer]);

  const handleDealerChange = async (name: any, value: any) => {
    setSelectedDealer(value);
    if (vin && RefNum) {
      await ViewPreviousData(vin, RefNum);
    }
  };


  const DeleteFile = async (item) => {
    try {
      const confirmed = await Swal.fire({
        icon: "info",
        title: `${item.OriginalName}`,
        text: `Do You Really Want to Delete This File?`,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        showCancelButton: true,
      });
      if (confirmed.isConfirmed) {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/DocManage/Deletedata`,
          {
            Utd: item.Utd,
            TRAN_ID: item.TRAN_ID,
            SRNO: item.SRNO,
            Doc_Type: item.Doc_Type
          },
          {
            headers: {
              compcode: user?.Comp_Code, name: user?.name,
            },
          }
        );
        await ViewPreviousData(vin, RefNum);
        console.log(response.data, "lalalaal");
      }
    } catch (error) {
      console.error("Error in getting loan approvers data:", error);
      throw error; // Re-throw the error to be caught by the caller or handle it appropriately
    }
  };


  const handleSearch = async (e) => {
    const query = e.target.value; // Get the search query
    setSearchQuery(query); // Update local state

    if (!query) {
      setFilteredData([]); // Clear results if input is empty
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/DocManage/SearchingView`,
        { EmpCode: user?.EMPCODE, searchQuery: query }, // Pass the query as is
        {
          headers: {
            compcode: user?.Comp_Code, name: user?.name,
          },
        }
      );
      setFilteredData(response.data.Result || []); // Update filtered data
    } catch (error) {
      console.error("Error fetching search results:", error);
      setFilteredData([]); // Handle errors gracefully
    }
  };

  const handleDialogOpen = (isOpen) => {
    setIsDialogOpen(isOpen);
    if (isOpen) {
      setFilteredData([]); // Clear previous search results
      setSearchQuery(""); // Clear search input
    }
  };

  const escapeRegExp = (string) =>
    string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const highlightText = (text, query) => {
    if (!query) return text;
    const escapedQuery = escapeRegExp(query);
    const parts = text?.split(new RegExp(`(${escapedQuery})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} style={{ backgroundColor: "yellow" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const handleCardClick = async (item) => {
    // Assuming 'DocumentType' and 'RefId' are keys in your data
    const documentType = item.DocType || ""; // Adjust the field names as per your data
    const refId = item.RefId || ""; // Adjust the field names as per your data

    // Update the inputs with the selected card's data
    setVin(documentType);
    setRefNum(refId);
    handleDialogOpen(false);

    await ViewPreviousData(documentType, refId);
  };


  const [selectedMaster, setSelectedMaster] = useState(null);

  const handleVinChange = (name, value) => {
    setVin(value);
    const master = MastersOption.find((m) => m.value === value);
    setSelectedMaster(master);
  };









  return (
    <>
      <div className="grid grid-cols-12 mb-2 gap-2 rounded-xl">
        <div className="col-span-12 rounded-t bg-white shadow-md dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex">
              <FaFolderOpen size={34} className="mt-1" />
              <MediumTitle text="Document Management" />
            </div>
            <div className="ml-auto">
              {/* Search Input */}
              <input
                type="text"
                placeholder="Search..."
                className="py-2 px-3 rounded-lg shadow w-full bg-off dark:bg-input cursor-pointer"
                onClick={() => handleDialogOpen(true)}
              />
            </div>
          </div>
        </div>

        <div className="col-span-12 grid grid-cols-12 p-2 shadow-md bg-white dark:bg-dark rounded-md gap-2">
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Eselect
              className="transition duration-200 ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102"
              h={"9"}
              title="Doc Refrence"
              name="VIN"
              option={MastersOption}
              initialValue={vin}
              handleInputChange={handleVinChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title={selectedMaster?.Misc_Dtl1 || "Reference No"}
              type="text"
              name="RefNum"
              value={RefNum}
              handleInputChange={handlesetRefNumChange}
             
              className="transition duration-200 ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102"
            />
          </div>

          {selectedMaster?.Misc_Hod == 2 && (
            <div className="lg:col-span-3 md:col-span-6 col-span-12">
              <Eselect
                className="transition duration-200 ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102"
                h={"9"}
                title="Dealer Details"
                name="dealer_details"
                option={dealerOptions}
                initialValue={selectedDealer}
                handleInputChange={handleDealerChange}
              />
            </div>
          )}

          <div className="md:col-span-2  col-span-12 mt-2 md:mt-6 gap-x-1">
            <Button
              onClick={() => ViewPreviousData(vin, RefNum)}
              variant="print"
              className="transition duration-300 w-[200px] ease-in-out transform hover:scale-102 ml-auto"
              disabled={isLoading.Reset}
            >
              {isLoading.Reset ? (
                <CgSpinner className="animate-spin text-xl text-white" />
              ) : (
                "View Previous Files"
              )}
            </Button>
          </div>

          <div className="col-span-12 flex"><p className="text-[12px] text-exit">{Messsage}</p></div>

          
        
        </div>
        

        <div
          className="lg:col-span-6 md:col-span-12 col-span-12  dark:bg-dark rounded shadow-lg flex items-center h-[500px]"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div
            className={` dark:bg-dark rounded-lg p-2 w-full h-full ${isUploaded ? "flex flex-col" : "flex justify-center items-center"
              }`}
          >
            {isUploaded ? (
              // Uploaded Files Section
              <div className="w-full h-full dark:bg-dark rounded-lg p-2 overflow-y-auto">
                {/* <div className="flex items-center justify-between mr-2">
                  <h2 className="text-lg font-medium">Uploaded Files</h2>
                  <button
                    className="transition-transform duration-300 transform active:scale-95 mt-2 px-4 py-1 bg-[#4f46e5] text-white rounded-lg shadow hover:bg-[#1d4ed8] focus:outline-none"
                    onClick={() => fileInputRef.current.click()}
                  >
                    Browse Files
                  </button>
                </div> */}

                <div className="col-span-12">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex">

                      <MediumTitle text="Uploaded Files" />


                    </div>
                    <div className="ml-auto ">
                      <button
                        className="mr-2 transition-transform duration-300 transform active:scale-95 mt-2 px-4 py-1 bg-[#4f46e5] text-white rounded-lg shadow hover:bg-[#1d4ed8] focus:outline-none"
                        onClick={() => fileInputRef.current.click()}
                      >
                        Browse Files
                      </button>

                      <Button
                        onClick={uploadFiles}
                        variant="update"
                        className="transition duration-300 w-[100px] ease-in-out transform hover:scale-102"
                        disabled={isLoading.Show}
                      >
                        {isLoading.Show ? (
                          <CgSpinner className="animate-spin text-xl text-white" />
                        ) : (
                          "Upload"
                        )}
                      </Button>

                    </div>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".png,.jpg,.jpeg,.pdf,.xls,.xlsx"
                  multiple
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />

                <div className="rounded-lg p-2 bg-gray-100 dark:bg-gray-800 h-full">
                  <FileUploader
                    files={files}
                    fileKeywords={fileKeywords}
                    setFileKeywords={setFileKeywords}
                    removeFile={removeFile}
                  />
                </div>
              </div>
            ) : (
              // Upload Document Section
              <div
                className={`border-2 border-dashed shadow-lg rounded-lg p-6 text-center bg-[#f9fafb] dark:bg-[#374151] hover:bg-[#f3f4f6] dark:hover:bg-[#4b5563] transition ${isDragOver ? "border-blue-500" : ""
                  } w-full `}
              >
                <h1 className="text-2xl font-bold mb-4">Upload Documents</h1>
                <div

                // style={{  minHeight: "200px" }}
                >
                  <p className="text-sm">Drag and drop files here or</p>
                  <button
                    className="transition-transform duration-300 transform active:scale-95 mt-2 px-4 py-2 bg-[#4f46e5] text-white rounded-lg shadow hover:bg-[#1d4ed8] focus:outline-none"
                    onClick={() => {
                      if (!vin) {
                        showSideAlert("please select the Document Type", "error");
                        return;
                      }
                      if (!RefNum) {
                        showSideAlert("please select the Reference Number", "error");
                        return;
                      }
                      fileInputRef.current.click();
                    }}
                  >
                    Browse Files
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".png,.jpg,.jpeg,.pdf,.xls,.xlsx"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFiles(e.target.files)}
                  />
                </div>
                <p className="text-sm mt-3">
                  {files.length} files selected for the reference
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 col-span-12 p-4 dark:bg-dark rounded shadow-lg overflow-y-auto h-[500px]">
          <h2 className="text-lg font-medium mb-2">
            Previously Uploaded Files
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-4">
            {ViewPrevious.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-lg shadow-md bg-white dark:bg-primary dark:bg-opacity-10"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-lg font-semibold text-[#D97706] dark:text-[#FACC15]">
                    <LuFolderOpen
                      className="mr-2 text-[#D97706] dark:text-[#FACC15]"
                      size={24}
                    />
                    <span className="truncate">{item.OriginalName}</span>
                  </div>

                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    <button
                      className="text-[#dc2626] hover:text-[#991b1b] dark:text-[#A6B6C6] dark:hover:text-[#E4E7EC] focus:outline-none"
                      onClick={() => DeleteFile(item)}
                    >
                      <CiCircleRemove className="w-8 h-8 font-bold" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1">
                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Created At:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {new Date(item.CreatedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Document Type:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {item.DocumentType}
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Reference No.:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {item.RefId}
                    </span>
                  </div>

                  <div className="text-sm font-medium text-[#4B5563] dark:text-[#E4E7EC]">
                    Remark:{" "}
                    <span className="text-sm text-[#1f2937] dark:text-[#A6B6C6]">
                      {item.Keywords}
                    </span>
                  </div>
                </div>

                {item?.SMBPath && (
                  <div className="mt-4 bg-save p-2 rounded-md text-white text-center font-bold ">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${item?.SMBPath} `}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 mt-4 items-center">
          <Dialog open={isDialogOpen} onOpenChange={handleDialogOpen}>
            <DialogContent className="w-full max-w-screen-md xs:h-[600px] dark:bg-dark rounded-lg shadow-xl">
              <DialogHeader className="border-b-2 border-gray-300 dark:border-gray-700">
                <DialogTitle className="text-xl font-semibold text-gray-800 dark:text-white">
                  Details
                </DialogTitle>
              </DialogHeader>

              <DialogDescription className="space-y-4">
                {/* Search Input */}
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearch}
                  placeholder="Search in DocManage..."
                  className="py-2 px-4 rounded-lg shadow-sm w-full bg-off dark:bg-input text-lg dark:text-white focus:ring-2 focus:ring-blue-500"
                />

                {/* Search Results */}
                <div className="grid grid-cols-1 gap-2 mt-4">
                  {searchQuery && filteredData.length > 0 ? (
                    filteredData.map((item, index) => (
                      <div
                        key={index}
                        className="bg-gray-100 dark:bg-dark-input p-4 rounded-lg shadow hover:bg-off cursor-pointer"
                        onClick={() => handleCardClick(item)}
                      >
                        {Object.entries(item).map(([key, value]) => {
                          // Format 'CreatedAt' field to 'dd-mm-yyyy'
                          if (key === "CreatedAt" && value) {
                            const date = new Date(value);
                            value = `${String(date.getDate()).padStart(
                              2,
                              "0"
                            )}-${String(date.getMonth() + 1).padStart(
                              2,
                              "0"
                            )}-${date.getFullYear()}`;
                          }

                          return (
                            <div
                              key={key}
                              className="text-sm text-gray-600 dark:text-gray-300"
                            >
                              <strong className="font-semibold">{key}:</strong>{" "}
                              {highlightText(
                                value?.toString() || "",
                                searchQuery
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))
                  ) : searchQuery ? (
                    <p className="text-center col-span-12 text-lg text-gray-500 dark:text-gray-300">
                      No results found.
                    </p>
                  ) : (
                    <p className="text-center col-span-12 text-lg text-gray-500 dark:text-gray-300">
                      Start typing to search...
                    </p>
                  )}
                </div>
              </DialogDescription>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <HashloaderComponent isLoading={isLoadingonpage} />
    </>
  );
}
