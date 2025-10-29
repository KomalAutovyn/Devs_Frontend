"use client"
import { useEffect, useRef, useState } from "react";

// import { QRCode } from "qrcode.react";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import { Button } from "@/components/ui/button";
import { FaDownload, FaSpinner, FaUsers } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";

import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useQRCode } from "next-qrcode";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import * as XLSX from 'xlsx';
import FileDownloader from "@/components/atoms/FileDownloader";
import { CameraIcon } from "lucide-react";
import Fselect from "@/components/atoms/Fselect";
import { CiCircleRemove } from "react-icons/ci";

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
const dateformat = (auditTimeString) => {

    // Get the date parts
    const [datePart, timePart] = auditTimeString.split('T');
    const [year, month, day] = datePart.split('-');
    const [hours, minutes] = timePart.split(':').map((t) => t.split('.')[0]); // Split and ignore seconds

    // Convert hours to 12-hour format and determine AM/PM
    let hours12 = parseInt(hours, 10);
    const ampm = hours12 >= 12 ? 'PM' : 'AM';
    hours12 = hours12 % 12 || 12; // Convert to 12-hour format, and make '0' into '12'

    // Format the final string
    const formattedDateTime = `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year} at ${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${ampm}`;

    return formattedDateTime;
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
        <div className="max-h-[450px] overflow-y-scroll">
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
                                        </svg>                                {/* File Name */}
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

                                <div className="flex" >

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
    const [MastersOption, setMastersOption] = useState([]);
    const [vin, setVin] = useState("");
    const [RefNum, setRefNum] = useState("");
    const [files, setFiles] = useState([]);
    const [docType, setDocType] = useState("");
    const [refId, setRefId] = useState("");
    const fileInputRef = useRef(null);
    const captureInputRef = useRef(null);
    const [fileKeywords, setFileKeywords] = useState([]);


    const [isLoadingonpage, setisLoadingonpage] = useState(false);
    const user = useCurrentUser();
    const [isLoading, setIsLoading] = useState({
        Reset: false,
        Show: false,
        Print: false,
        ShowQr: false,
        Excel: false,
        ExcelLocaton: false
    });
    const uploadFiles = async () => {
        try {
            setIsLoading((prev) => ({
                ...prev,
                Show: true
            }))
            if (!vin) {
                showSideAlert("please select the Document Type", "error")
                return;
            }
            if (!files.length) {
                showSideAlert("please select document to upload", "error");
                return;
            }
           
           
            const formData = new FormData();

            // Append files and their associated keywords
            files.forEach((file, index) => {
                formData.append('files', file); // Append each file
                formData.append('keywords', fileKeywords[index] || ''); // Append corresponding keyword
            });

            // Append additional metadata
            formData.append('refId', RefNum);
            formData.append('user_id', user.id);
            formData.append('doc_type', vin);

            // Send request to backend
            const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/DocManage/Save`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    compcode: user?.Comp_Code,name:user?.name,
                    token: user?.email
                },
            });

            setFiles([])
            setFileKeywords([])
            setRefNum("")
            setVin("")
        } catch (error) {
            console.error('Error uploading files:', error);
            throw error;
        } finally {
            setIsLoading((prev) => ({
                ...prev,
                Show: false
            }))
        }
    };


    const handleVinChange = (name, value) => {
        setVin(value);
    };
    const handlesetRefNumChange = (name, value) => {
        setRefNum(value);
    };
    const handleFiles = (newFiles) => {
        const validExtensions = ["png", "jpeg", "jpg", "pdf", "xls", "xlsx"]; // Allowed extensions
        const validFiles = Array.from(newFiles).filter((file) => {
            const extension = file.name.split(".").pop().toLowerCase(); // Extract the file extension
            return validExtensions.includes(extension);
        });
        if ([...validFiles, ...files].length > 20) {
            showSideAlert("more than 20 documents are selected can't proceed", "error");
            return;
        }
        setFiles([...validFiles, ...files]);
        setFileKeywords([null, ...fileKeywords])
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        handleFiles(e.dataTransfer.files);
    };

    const handleCapture = (e) => {
        const capturedFile = e.target.files[0];
        if (capturedFile) handleFiles([capturedFile]);
    };

    const removeFile = (index) => {
        setFiles(files.filter((_, i) => i !== index));
        setFileKeywords(fileKeywords.filter((_, i) => i !== index))
    };


    useEffect(() => {
        const HandleMasters = async () => {
            try {
                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/DocManage/Masters`,
                    {

                    },
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
               
                setMastersOption(response.data.Result); // Assuming you want to return the data received from the API call
            } catch (error) {
                console.error("Error in getting loan approvers data:", error);
                throw error; // Re-throw the error to be caught by the caller or handle it appropriately
            }
        };
        HandleMasters();
    }, []);
   





    return (
        <>
            <div className="grid grid-cols-12 mb-2 gap-2 rounded-xl">
                <div className="col-span-12 rounded-t bg-white shadow-md dark:bg-dark px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex">
                            <FaUsers size={34} className="mt-1" title="Payroll" />
                            <MediumTitle text="Document Management" />
                        </div>
                    </div>
                </div>
                <div className="col-span-12 grid grid-cols-12 p-2 shadow-md bg-white  dark:bg-dark rounded-md gap-2">

                    <div className="lg:col-span-3  md:col-span-6 col-span-12 ">
                        <Fselect
                            className={"ring-1"}
                            h={"9"}
                            title="Doc Refrence"
                            name="VIN"
                            option={MastersOption}
                            initialValue={vin}
                            handleInputChange={handleVinChange}
                        />
                    </div>
                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Ainput
                            title="Refrence Number"
                            type="text"
                            name="RefNum"
                            value={RefNum}
                            handleInputChange={handlesetRefNumChange}
                            className="transition duration-200  ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102" // Animation on input
                        />
                    </div>


                    <div className="lg:col-span-3 sm:justify-start justify-end md:col-span-6 col-span-12 flex items-end gap-2">

                        <Button
                            onClick={uploadFiles}
                            variant="save"
                            className="transition duration-300 w-[100px] ease-in-out transform hover:scale-102 mb-1"
                            disabled={isLoading.Show}
                        >
                            {isLoading.Show ? (
                                <CgSpinner className="animate-spin text-xl text-white" /> // Spinner icon
                            ) : (
                                'Upload'
                            )}
                        </Button>
                        {/* <Button
                            onClick={resetdata}
                            variant="save"
                            className="transition duration-300 w-[77px] ease-in-out transform hover:scale-102"
                            disabled={isLoading.Reset}

                        >
                            {isLoading.Reset ? (
                                <CgSpinner className="animate-spin text-xl text-white" /> // Spinner icon
                            ) : (
                                'Reset'
                            )}

                        </Button> */}
                    </div>

                </div>
                <div className="lg:col-span-6 col-span-12 bg-white dark:bg-dark rounded shadow-md">
                    <div className="max-w-3xl h-full mx-auto bg-white dark:bg-dark rounded-lg p-4">
                        <h1 className="text-2xl font-bold mb-4">Upload Documents</h1>
                        <div className="space-y-4">
                            <div
                                className="border-2 min-h-full border-dashed rounded-lg p-6 text-center bg-[#f9fafb] dark:bg-[#374151] hover:bg-[#f3f4f6] dark:hover:bg-[#4b5563] transition"
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                            >
                                <p className="text-sm">Drag and drop files here or</p>
                                <button
                                    className="transition-transform duration-300 transform active:scale-95 mt-2 px-4 py-2 bg-[#4f46e5] text-white rounded-lg shadow hover:bg-[#1d4ed8] focus:outline-none"
                                    onClick={() => fileInputRef.current.click()}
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
                            <p className="text-sm mt-3">{files.length}{" "} files selected for the refrence</p>

                        </div>
                    </div>
                </div>
                <div className="lg:col-span-6 col-span-12 bg-white dark:bg-dark rounded shadow-md">
                    <div className="max-w-3xl mx-auto bg-white dark:bg-dark rounded  p-6">

                        <h2 className="text-lg font-medium mb-2">Uploaded Files</h2>
                        <FileUploader files={files} fileKeywords={fileKeywords} setFileKeywords={setFileKeywords} removeFile={removeFile} />
                    </div>
                </div>
            </div >


            <HashloaderComponent isLoading={isLoadingonpage} />
        </>


    );
}

