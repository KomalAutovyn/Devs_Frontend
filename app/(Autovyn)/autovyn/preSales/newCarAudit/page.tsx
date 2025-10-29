"use client"
import { useEffect, useRef, useState } from "react";

// import { QRCode } from "qrcode.react";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import { Button } from "@/components/ui/button";
import { FaClipboardCheck, FaDownload, FaSpinner, FaUsers } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";

import MediumTitle from "@/components/atoms/MediumTitle";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useQRCode } from "next-qrcode";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useReactToPrint } from "react-to-print";
import Printout from "./printout";
import * as XLSX from 'xlsx';
import FileDownloader from "@/components/atoms/FileDownloader";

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
// const AuditHistoryList = ({ data }) => {
//     return (
//         <ul className="rounded-lg space-y-4 ">
//             {data.map((audit, index) => (
//                 <li key={index} className="border-b pb-3 bg-white dark:bg-dark p-2 rounded shadow-md">
//                     <div className="text-lg font-semibold text-gray-800">{index + 1}. Location: {audit.Location}</div>
//                     <div className="text-sm text-gray-600">
//                         {audit.User_Code
//                             ? `Audit By: ${audit.user_name} (Login From Website)`
//                             : `Employee Code: ${audit.EmployeeName} (Login From Mobile App)`}
//                     </div>
//                     {/* <div className="text-sm text-gray-600">Latitude: {audit.Latitude}</div> */}
//                     <div className="text-sm text-gray-600">Remark: {audit.Remark}</div>
//                     <div className="text-sm text-gray-500">
//                         Date & Time: {
//                             dateformat(audit.AuditTime)
//                         }

//                     </div>
//                 </li>
//             ))}
//         </ul>
//     );
// };
const AuditHistoryList = ({ data }) => {
    return (
        <ul className="rounded-lg space-y-4">
            {data.map((audit, index) => (
                <li key={index} className="border-b pb-3 bg-white dark:bg-dark p-2 rounded shadow-md">
                    <div className="flex justify-between">
                        <div>

                            <div className="text-lg font-semibold text-gray-800">{index + 1}. Location: {audit.Location}</div>
                            <div className="text-sm text-gray-600">
                                {audit.User_Code
                                    ? `Audit By: ${audit.user_name} (Login From Website)`
                                    : `Employee Code: ${audit.EmployeeName} (Login From Mobile App)`}
                            </div>
                            <div className="text-sm text-gray-600">Remark: {audit.Remark}</div>
                            <div className="text-sm text-gray-500">
                                Date & Time: {dateformat(audit.AuditTime)}
                            </div>
                        </div>
                        {/* Mini map iframe */}
                        <div
                            className="mt-2 cursor-pointer flex justify-end mr-2  w-1/4"
                            onClick={() => handleMapClick(audit.Latitude, audit.Longitude)}
                        >
                            <iframe
                                title="Google Maps"
                                width="100%"
                                height="100px"
                                loading="lazy"
                                src={`https://www.google.com/maps?q=${audit.Latitude},${audit.Longitude}&hl=es;z=14&output=embed`}
                            />
                        </div>
                    </div>

                </li>
            ))}

        </ul>
    );
};

export default function CarDetailsForm() {
    const [vin, setVin] = useState("");
    const [carDetails, setCarDetails] = useState({});
    const [auditHistory, setauditHistory] = useState([]);
    const [qrCodeLink, setQrCodeLink] = useState('');

    const { Image } = useQRCode();
    const [error, setError] = useState("");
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

    const booknameoption = [
        { value: "book1", label: "Book 1" },
        { value: "book2", label: "Book 2" },
        // Add more options as needed
    ];

    const handleVinChange = (name, value) => {
        setVin(value);
    };

    const resetdata = () => {
        setIsLoading((prev) => ({
            ...prev,
            Reset: true
        }));
        setTimeout(() => {
            setCarDetails({});
            setVin("");
            setQrCodeLink("");
            setauditHistory([]);
            setShowTooltip(false); // Hide the tooltip after selecting
            setIsLoading((prev) => ({
                ...prev,
                Reset: false
            }));

        }, 500);
    };


    const handleButtonClick = async () => {
        try {
            setCarDetails({});
            setQrCodeLink("");
            setauditHistory([]);
            if (!vin) {
                showSideAlert("VIN number can not be blank", "warning");
                return;
            }
            // setisLoadingonpage(true);
            setIsLoading((prev) => ({
                ...prev,
                Show: true
            }));
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/GetVechileDatabyvin`,
                { VIN: vin },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            if (response.status == 200) {
                setTimeout(() => {
                    setCarDetails(response.data.Result.CarData ? response.data.Result.CarData : {});
                    setauditHistory(response.data.Result.auditHistory);
                    setIsLoading((prev) => ({
                        ...prev,
                        Show: false
                    }));
                    if(response.data.Result.CarData){
                        showSideAlert(response.data.Message, "success");
                    }else{
                        showSideAlert("Data Not found", "success");
                    }
                        
                }, 500);

            }
        } catch (error) {
            showSideAlert(
                error?.response?.data?.Message || "Error! Invalid VIN",
                "error"
            );
            setIsLoading((prev) => ({
                ...prev,
                Show: false
            }));

            console.error("Error uploading file:", error);
        } finally {

        }
    };
    const generateCode = async () => {
        try {

            // setisLoadingonpage(true);
            setIsLoading((prev) => ({
                ...prev,
                ShowQr: true
            }));
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/GenerateQr`,
                carDetails,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            if (response.status == 200) {
                setisLoadingonpage(false);
                const encrypteddata = btoa(JSON.stringify({ ...carDetails, qr_id: response.data.UTD }));
                const dynamicLink = `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/GetVechileData/${encrypteddata}?compcode=${user?.Comp_Code}`;
                setTimeout(() => {
                    setQrCodeLink(dynamicLink);
                    setIsLoading((prev) => ({
                        ...prev,
                        ShowQr: false
                    }));
                    showSideAlert(response.data.Message, "success");

                }, 500);
                console.log(dynamicLink, "hejjjjj");

            }
        } catch (error) {
            showSideAlert(
                error?.response?.data?.Message || "Error! Invalid Format",
                "error"
            );
            setIsLoading((prev) => ({
                ...prev,
                ShowQr: false
            }));
            setisLoadingonpage(false);
            console.error("Error uploading file:", error);
        }


    };
    const tooltipRef = useRef(null)
    const [showTooltip, setShowTooltip] = useState(false);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
                setShowTooltip(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [tooltipRef]);
    const [printPosition, setPrintPosition] = useState({
        '1': 0,
        '2': 0,
        '3': 0,
        '4': 0
    }); // Default position
    const qrCodesData = [
        { id: 1, label: 'T Left' },
        { id: 2, label: 'T Right' },
        { id: 3, label: 'B left' },
        { id: 4, label: 'B Right' },
    ];
    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });
    const handlePrintPosition = (value: string) => {
        setPrintPosition((prev) => ({
            ...prev,
            [value]: printPosition[value] == 0 ? 1 : 0
        }))
    };

    const formatAuditHistory = (auditHistory: any) => {
        return auditHistory.map((audit: any) => {
            const date = dateformat(audit.AuditTime);

            return {
                VIN: audit.VIN,
                ["Autovyn Loc code"]: audit.Loc_Code,
                Location: audit.Location,
                EMPCODE: audit.EMPCODE.trim(),
                EmployeeName: audit.EmployeeName.trim(),
                Remark: audit.Remark,
                Date: date,
                Latitude: audit.Latitude,
                Longitude: audit.Longitude,
            };
        });
    };
    const handleExcelDownload2 = async () => {
        try {
            setIsLoading((prev) => ({
                ...prev,
                ExcelLocaton: true
            }));
            setTimeout(async () => {

                const response = await axios.get(`${process.env.NEXT_PUBLIC_URL}/NewCarAudit/digitalgatepass`, {
                    responseType: 'blob', // Important for handling file download
                    headers: {
                        compcode: user?.Comp_Code,
                        name:user?.name,
                    }
                });

                // Create a URL for the blob
                const url = window.URL.createObjectURL(new Blob([response.data]));

                // Create a link and trigger the download
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `AuditHistory ${new Date()}.xlsx`); // Set the desired file name
                document.body.appendChild(link);
                link.click();

                // Cleanup
                link.remove();
                window.URL.revokeObjectURL(url);
                setIsLoading((prev) => ({
                    ...prev,
                    ExcelLocaton: false
                }));
            }, 1400);
        } catch (error) {
            setIsLoading((prev) => ({
                ...prev,
                ExcelLocaton: false
            }));
            console.error("Error downloading the Excel file:", error);
        }
    };
    const handleExcelDownload = () => {
        try {

            if (!vin) {
                return;
            }
            setIsLoading((prev) => ({
                ...prev,
                Excel: true
            }));
            setTimeout(() => {
                const formattedAuditHistory = formatAuditHistory(auditHistory);

                const worksheet = XLSX.utils.json_to_sheet(formattedAuditHistory);
                // Create a new workbook and append the worksheet
                const workbook = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(workbook, worksheet, "Audit History");

                // Create the Excel file and trigger the download
                XLSX.writeFile(workbook, `${vin} AuditHistory.xlsx`);
                setIsLoading((prev) => ({
                    ...prev,
                    Excel: false
                }));
            }, 750);

        } catch (e) {
            setIsLoading((prev) => ({
                ...prev,
                Excel: false
            }));
            console.log(e);
        } finally {

        }
    };

    return (
        <>
            <div className="grid grid-cols-12 mb-2 gap-2 shadow-lg rounded-xl">
                <div className="col-span-12 rounded-t bg-white dark:bg-dark px-6 py-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex">
                            <FaClipboardCheck size={30} className="mt-2" title="Presale" />
                            <MediumTitle text="New Car Stock Audit" />
                        </div>
                        <Button
                            variant={"print"}
                            onClick={() => window.history.back()}
                        >
                            Back
                        </Button>
                    </div>
                </div>
                <div className="col-span-12 grid grid-cols-12 p-2 bg-white dark:bg-dark rounded-md gap-2">

                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                        <Ainput
                            title="VIN Number"
                            type="text"
                            name="VIN"
                            value={vin}
                            handleInputChange={handleVinChange}
                            disabled={vin === carDetails?.VIN}
                            className="transition duration-200 ring-1 focus-visible:ring-2 ease-in-out transform hover:scale-102" // Animation on input
                        />
                    </div>

                    <div className="lg:col-span-3 sm:justify-start justify-end md:col-span-6 col-span-12 flex items-end gap-2">

                        <Button
                            onClick={handleButtonClick}
                            variant="save"
                            className="transition duration-300 w-[77px] ease-in-out transform hover:scale-102"
                            disabled={isLoading.Show}
                        >
                            {isLoading.Show ? (
                                <CgSpinner className="animate-spin text-xl text-white" /> // Spinner icon
                            ) : (
                                'Show'
                            )}
                        </Button>
                        <Button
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

                        </Button>
                    </div>
                    <div className="lg:col-span-6  justify-end col-span-12 flex items-end gap-2">
                        <FileDownloader className="" text="Download Location-wise Stock" fileName="Audit report" url={`${process.env.NEXT_PUBLIC_URL}/NewCarAudit/AuditReport?Loc_Code=${user?.branch}`} />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-12 gap-3">
                <div className="p-4 bg-white dark:bg-dark rounded-lg shadow-md flex flex-wrap sm:justify-start justify-center lg:col-span-3 md:col-span-6 col-span-12">
                    <div className="">
                        <h3 className="text-xl font-semibold">Car Details</h3>
                        {[
                            { label: "Modl_Name", value: carDetails.Modl_Name },
                            { label: "Modl_Code", value: carDetails.Modl_Code },
                            { label: "Modl_Clr", value: carDetails.Modl_Clr },
                            { label: "Location", value: carDetails.Location }
                        ].map((item, index) => (
                            <div key={index} className="col-span-12 xl:col-span-6 md:col-span-6 text-start flex transition duration-200 ease-in-out transform hover:bg-gray-100">
                                <span className="w-1/3 font-semibold">{item.label}</span>
                                <span className="w-1/12 text-center">:</span>
                                <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                            </div>
                        ))}
                        <div className="flex relative justify-end mt-2">

                            {Object.keys(carDetails).length > 0 && (
                                <Button
                                    onClick={qrCodeLink ? () => { setShowTooltip(!showTooltip) } : generateCode}
                                    variant={qrCodeLink ? "update" : "save"} // Change variant based on QR generation status
                                    className="transition duration-300 w-[100px] ease-in-out transform hover:scale-102"
                                    disabled={isLoading.ShowQr}
                                >
                                    {isLoading.ShowQr ? (
                                        <CgSpinner className="animate-spin text-xl text-white" /> // Spinner icon
                                    ) : (
                                        qrCodeLink ? "Print QR" : carDetails.IsQR ? "QR Code" : "QR Code"
                                    )}
                                </Button>
                            )}
                            {showTooltip && (
                                <div
                                    ref={tooltipRef}
                                    className={`absolute top-10 h-60 w-40 bg-white dark:bg-dark shadow-dark shadow-md border-dashed border rounded-md p-4 z-50 transition-all duration-300 transform ${showTooltip ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                                >
                                    <h4 className="text-sm mb-2">Select Print Position:</h4>

                                    <div className="grid grid-cols-2 gap-2">
                                        {qrCodesData.map((qr) => (
                                            <div
                                                key={qr.id}
                                                onClick={() => handlePrintPosition(qr.id)}
                                                className={`p-2 rounded-lg shadow-lg cursor-pointer transition-transform transform hover:scale-105 ${printPosition[qr.id] === 1 ? 'border-2 border-black dark:border-white' : ''
                                                    }`}
                                            >
                                                <Image
                                                    text={qrCodeLink}
                                                    options={{
                                                        type: 'image/jpeg',
                                                        quality: 2,
                                                        errorCorrectionLevel: 'M',
                                                        margin: 1,
                                                        scale: 4,
                                                        width: 48,
                                                        color: {
                                                            dark: '#000',
                                                            light: '#FFFFFF',
                                                        },
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-end">
                                        <Button
                                            onClick={handlePrint}
                                            variant={qrCodeLink ? "update" : "save"} // Change variant based on QR generation status
                                            className="transition mt-2 duration-300 w-[100px] ease-in-out transform hover:scale-102"
                                        >
                                            Print
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {/* {showTooltip && (
                                <div ref={tooltipRef} className="absolute top-10 h-60 w-40 bg-white dark:bg-dark shadow-dark shadow-md border-dashed border rounded-md p-4 z-50">
                                    <h4 className="text-sm mb-2">Select Print Position:</h4>

                                    <div className="grid grid-cols-2 gap-2">
                                        {qrCodesData.map((qr) => (
                                            <div
                                                key={qr.id}
                                                onClick={() => handlePrintPosition(qr.id)}
                                                className={`p-2 rounded-lg shadow-lg cursor-pointer transition-transform transform hover:scale-105 ${printPosition[qr.id] === 1 ? 'border-2 border-black dark:border-white' : ''
                                                    }`}
                                            >
                                                <Image
                                                    text={qrCodeLink}
                                                    options={{
                                                        type: 'image/jpeg',
                                                        quality: 2,
                                                        errorCorrectionLevel: 'M',
                                                        margin: 1,
                                                        scale: 4,
                                                        width: 48,
                                                        color: {
                                                            dark: '#000',
                                                            light: '#FFFFFF',
                                                        },
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-end">
                                        <Button
                                            onClick={handlePrint}
                                            variant={qrCodeLink ? "update" : "save"} // Change variant based on QR generation status
                                            className="transition mt-2 duration-300 w-[100px] ease-in-out transform hover:scale-102"
                                        >
                                            Print
                                        </Button>

                                    </div>
                                </div>
                            )} */}
                        </div>

                    </div>
                    <div className="mt-2 mx-auto flex justify-end">
                        {isLoading.ShowQr ? (
                            <div className="text-lg font-semibold">
                                Loading ...
                            </div>
                        ) : qrCodeLink ? (
                            <Image
                                text={qrCodeLink}
                                options={{
                                    type: 'image/jpeg',
                                    quality: 2,
                                    errorCorrectionLevel: 'M',
                                    margin: 1,
                                    scale: 4,
                                    width: 280,
                                    color: {
                                        dark: '#000',
                                        light: '#FFFFFF',
                                    },
                                }}
                            />
                        ) : (<></>)}
                    </div>
                </div>
                <div className="lg:col-span-9 md:col-span-6 col-span-12">
                    <div className="font-semibold relative h-8 flex bg-white dark:bg-dark mb-2 rounded justify-end shadow">
                        <h3 className="text-center w-full">
                            Audit History
                        </h3>
                        <Button onClick={handleExcelDownload} size={"sm"} className="w-[100px] absolute  end-0 bg-[#2b56f2d8] text-white p-2 rounded-none rounded-r ml-2">
                            {isLoading.Excel ? (
                                <CgSpinner className="animate-spin text-xl text-white" /> // Spinner icon
                            ) : (
                                "Export to excel"
                            )}
                        </Button>

                    </div>
                    <div className="max-h-[500px] overflow-y-auto">
                        {isLoading.Show ?
                            (<div className="text-lg font-semibold">
                                Loading ...
                            </div>) :
                            (
                                <AuditHistoryList data={auditHistory} />
                            )}
                    </div>
                </div>
            </div>
            <div className="hidden print:block" ref={componentRef}>
                <Printout carDetails={carDetails} qrCodeLink={qrCodeLink} printPosition={printPosition} />
            </div>
            <HashloaderComponent isLoading={isLoadingonpage} className="animate-bounce" /> {/* Add bounce animation to loader */}
        </>


    );
}

