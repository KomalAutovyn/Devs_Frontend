"use client"
// import React, { useState, useEffect } from 'react';
import { QrReader } from 'react-qr-reader';  // Direct import
import { useEffect, useState } from 'react';
import QrScanner from 'qr-scanner';
import axios from 'axios';
import { useCurrentUser } from '@/app/hooks/use-current-user';
import Fselect from '@/components/atoms/Fselect';
import { Button } from '@/components/ui/button';
import HashloaderComponent from '@/components/Templates/hashloader';
import Swal from 'sweetalert2';
import Ainput from '@/components/atoms/Input';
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
// Dynamically import the QR code reader for client-side only rendering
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
const AuditHistoryList = ({ data }) => {
    return (
        <ul className=" shadow-md rounded-lg p-4 space-y-4 ">
            {data.map((audit, index) => (
                <li key={index} className="border-b pb-3 bg-white dark:bg-dark p-2 roun">
                    <div className="text-lg font-semibold text-gray-800">Location: {audit.Location}</div>
                    <div className="text-sm text-gray-600">
                        {audit.User_Code
                            ? `Audit By: ${audit.user_name} (Login From Website)`
                            : `Employee Code: ${audit.EmployeeName} (Login From Mobile App)`}
                    </div>
                    {/* <div className="text-sm text-gray-600">Latitude: {audit.Latitude}</div> */}
                    <div className="text-sm text-gray-600">Remark: {audit.Remark}</div>
                    <div className="text-sm text-gray-500">
                        Date & Time: {
                            dateformat(audit.AuditTime)
                        }

                    </div>
                </li>
            ))}
        </ul>
    );
};
const QRScannerPage = () => {
    const [qrResult, setQrResult] = useState('');
    const [file, setFile] = useState(null);
    const [carDetails, setCarDetails] = useState([]);
    const [latitude, setLatitude] = useState(null);
    const [Location, setLocation] = useState("");
    const [Remark, setRemark] = useState("");
    const [branchOptions, setBranchOptions] = useState(null);
    const [auditHistory, setauditHistory] = useState([]);
    const [longitude, setLongitude] = useState(null);
    const [accuracy, setAccuracy] = useState(null);
    const [Error, setError] = useState(null);
    const [QrData, setQrData] = useState("");
    const [retry, setRetry] = useState(false);
    const [isLoadingonpage, setisLoadingonpage] = useState(false);
    const user = useCurrentUser();
    useEffect(() => {
        console.log(Location)
    }, [Location])
    // Process QR code from camera
    const handleScan = (data) => {
        if (data) {
            // setQrResult(data);
            // setLoading(true);
            const token = data.split("/NewCarAudit/GetVechileData/")[1].split("?compcode")[0];

            setQrResult(token); // Save the QR code data
            setQrData(token);
            setCarDetails(JSON.parse(atob(token)));
            handleShowButton(token)
            console.log("Extracted Token:",);
        }
    };

    const handleError = (error) => {
        console.error(error);
    };
    const handleInputForm = (name, value) => {
        setLocation(value?.toString())
    };
    const handleRemark = (name, value) => {
        setRemark(value?.toString())
    };
    useEffect(() => {
        // Get user's location
        const getLocation = () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        console.log(position)
                        setLatitude(position.coords.latitude);
                        setLongitude(position.coords.longitude);
                        setAccuracy(position.coords.accuracy);
                        setError(null);
                    },
                    (err) => {
                        setError('Failed to retrieve location. Please enable location services.');
                        console.error(err);
                    },
                    { enableHighAccuracy: true, timeout: 10000 }
                );
            } else {
                setError("Geolocation is not supported by your browser.");
            }
        };

        getLocation();
    }, [retry]);
    useEffect(() => {
        // Get user's location
        const getLocation = async () => {
            try {

                setisLoadingonpage(true);

                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/branch/onlybranch`,
                    {},
                    {
                        headers: {
                            compcode: user?.Comp_Code,name:user?.name,
                        },
                    }
                );
                if (response.status == 200) {
                    setBranchOptions(response.data.data);
                    setisLoadingonpage(false);


                }
                // showSideAlert(response.data.Message, "success");
            } catch (error) {
                showSideAlert(
                    error?.response?.data?.Message || "Error! Invalid Format",
                    "error"
                );
                setisLoadingonpage(false);
                console.error("Error uploading file:", error);
            }
        };

        getLocation();
    }, []);
    // Trigger retry to get location again
    const handleRetry = () => {
        setRetry(!retry);
    };
    const handleButtonClick = async () => {
        try {

            if (!QrData) {
                return;
            }

            if (!Location || Location.includes(',')) {
                showSideAlert(
                    "Please select current vechile location", "error"
                )
                return;
            }
            setisLoadingonpage(true);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/AddAuditOfCar`,
                { QrData, Loc_Code: Location, User_Code: user?.id, Latitude: latitude, Longitude: longitude, x },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            if (response.status == 200) {
                // setCarDetails(response.data.Result.CarData);
                setisLoadingonpage(false);


            }
            // showSideAlert(response.data.Message, "success");
        } catch (error) {
            showSideAlert(
                error?.response?.data?.Message || "Error! Invalid Format",
                "error"
            );
            setisLoadingonpage(false);
            console.error("Error uploading file:", error);
        }
    };
    const handleShowButton = async (vin) => {
        try {

            setisLoadingonpage(true);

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
                setCarDetails(response.data.Result.CarData);
                setauditHistory(response.data.Result.auditHistory);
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
    // Handle uploaded file
    const handleFileUpload = async (event) => {
        const file = event.target.files[0];
        if (file) {
            setFile(URL.createObjectURL(file));

            try {
                setQrResult("");

                const result = await QrScanner.scanImage(file);
                const token = result.split("/NewCarAudit/GetVechileData/")[1].split("?compcode")[0];

                setQrResult(atob(token));
                setQrData(token);
                setCarDetails(JSON.parse(atob(token)));
                handleShowButton(token)
            } catch (error) {
                console.error("QR code could not be read from the image.", error);
            }
        }
    };

    return (
        <div className="grid grid-cols-12 gap-2 items-center p-4 ">

            <div className="lg:col-span-3 col-span-12 bg-white dark:bg-dark rounded-lg shadow-lg p-4">
                <QrReader
                    delay={300}
                    onError={handleError}
                    onScan={handleScan}
                    constraints={{ facingMode: 'environment' }}
                    style={{ maxWidth: '100px' }}
                    className='max-w-full'
                />
                <p className="text-gray-600 text-center">Place your QR code within the frame.</p>
            </div>

            {/* OR Upload Image */}
            {/* <div className="col-span-12 flex flex-col w-full">
              
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="border rounded-md p-2 w-full max-w-xs text-gray-700"
                />
                {file && <img src={file} alt="QR Code Preview" className="mt-2 w-48 h-auto rounded border border-gray-300" />}
            </div> */}


            {carDetails && (
                <div className="p-4  rounded-lg shadow-md h-full lg:col-span-6 md:col-span-6 bg-white dark:bg-dark col-span-12">
                    <h3 className="text-xl font-semibold">Car Details</h3>
                    {[
                        { label: "Vin No", value: carDetails.VIN },
                        { label: "Modl_Name", value: carDetails.Modl_Name },
                        { label: "Modl_Code", value: carDetails.Modl_Code },
                        { label: "Modl_Clr", value: carDetails.Modl_Clr },
                        { label: "Location", value: carDetails.Location }
                    ].map((item, index) => (
                        <div key={index} className="col-span-12 xl:col-span-6 md:col-span-6 text-start flex">
                            <span className="w-1/3 font-semibold">{item.label}</span>
                            <span className="w-1/12 text-center">:</span>
                            <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                        </div>
                    ))}
                    <div className='p-2 flex flex-wrap justify-end sm:justify-start  items-end gap-2 '>

                        <div className="w-full max-w-md">
                            <Fselect
                                title="Location"
                                redlabel={"*"}
                                h={9}
                                isMulti={false}
                                name="Location"
                                handleInputChange={handleInputForm}
                                option={branchOptions}
                                initialValue={Location?.toString()}
                            />
                        </div>
                        <div className="w-full max-w-md">
                            <Ainput
                                title="Remark"
                                type="text"
                                name="Remark"
                                value={Remark}
                                handleInputChange={handleRemark}
                            />
                        </div>

                        <Button
                            onClick={handleButtonClick}
                            variant={"save"}
                        >
                            Submit Audit
                        </Button>
                    </div>
                </div>
            )}



            <div className="col-span-12">
                <div className="max-h-64 overflow-y-auto">
                    <AuditHistoryList data={auditHistory} />
                </div>
            </div>

            <HashloaderComponent isLoading={isLoadingonpage} />

        </div>

    );
};

export default QRScannerPage;
// {latitude && longitude ? (
//     <>
//         {/* Show location accuracy info */}
//         <p className="text-gray-600">
//             Accuracy: {accuracy} meters
//         </p>

//         {/* Check accuracy and show map if within range */}
//         {accuracy >= 100 ? (
//             <iframe
//                 src={`https://www.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
//                 width="100%"
//                 height="400"
//                 className="rounded-md shadow-lg border"
//                 allowFullScreen
//             ></iframe>
//         ) : (
//             <>
//                 <p className="text-yellow-600">Location accuracy is more than 10 meters.</p>

//             </>
//         )}
//     </>
// ) : (
//     <p>Fetching location...</p>
// )}
