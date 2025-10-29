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
import { Scanner } from '@yudiel/react-qr-scanner';
import CarJourneyTimeline from './CarJourneyTimeline';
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
                            {audit.status && (
                                <div className="text-sm text-gray-500">
                                    Status: <span className='font-bold'>
                                        {audit.status}
                                    </span>
                                </div>
                            )}

                        </div>
                        {/* Mini map iframe */}
                        <div
                            className="mt-2 cursor-pointer flex justify-end mr-2  w-1/4"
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
const QRScannerPage = () => {
    const [qrResult, setQrResult] = useState('');
    const [file, setFile] = useState(null);
    const [carDetails, setCarDetails] = useState([]);
    const [latitude, setLatitude] = useState(null);
    const [Location, setLocation] = useState("");
    const [Remark, setRemark] = useState("");
    const [branchOptions, setBranchOptions] = useState(null);
    const [auditHistory, setauditHistory] = useState([]);
    const [InternalHistory, setInternalHistory] = useState([]);
    const [externalHistory, setexternalHistory] = useState([]);
    const [Journey, setJourney] = useState([]);
    const [currentLocation, setCurrentLocation] = useState('0')
    const [internal, setinternal] = useState([]);
    const [showaudit, setshowaudit] = useState(false);
    const [showinternal, setshowinternal] = useState(false);
    const [showexternal, setshowexternal] = useState(false);
    const [longitude, setLongitude] = useState(null);
    const [accuracy, setAccuracy] = useState(null);
    const [Error, setError] = useState(null);
    const [QrData, setQrData] = useState("");
    const [retry, setRetry] = useState(false);
    const [isLoadingonpage, setisLoadingonpage] = useState(false);
    const [isViewJourneyOpen, setViewJourneyOpen] = useState(false);
    const [isVehicleAuditOpen, setVehicleAuditOpen] = useState(false);
    const [isInternalStockOpen, setInternalStockOpen] = useState(false);
    const [isExternalStockOpen, setExternalStockOpen] = useState(false);
    const [isDelivery, setisDelivery] = useState(false);
    const toggleSection = (setState, currentState) => {
        setState(!currentState);
    };
    const user = useCurrentUser();
    // Process QR code from camera
    const handleScan = (data) => {
        if (data) {
            const token = data.split("/NewCarAudit/GetVechileData/")[1].split("?compcode")[0];
            setQrResult(token); // Save the QR code data
            setQrData(token);
            setCarDetails(JSON.parse(atob(token)));
            const Data = JSON.parse(atob(token))
            handleShowButton(Data.VIN)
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
    const handleButtonClick = async (Type, Status) => {
        console.log(user?.id, "user?.EMPCODE")
        try {
            if (!QrData) {
                return;
            }

            // setisLoadingonpage(true);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/NewCarAudit/AddAuditOfCar`,
                { QrData, Loc_Code: Location, User_Code: user?.id,EMPCODE: user?.EMPCODE, Latitude: latitude, Longitude: longitude, Type: Type, status: Status, Remark: Remark },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            if (response.status == 200) {
                handleShowButton(carDetails.VIN)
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
    const handleShowButton = async (vin) => {
        setCurrentLocation(0)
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
            console.log(response.data,'response.statusresponse.statusresponse.status')
            if (response.status == 200) {
                setinternal(response.data.Result.result1)
                setCarDetails(response.data.Result.CarData);
                setauditHistory(response.data.Result.auditHistory);
                setInternalHistory(response.data.Result.InternalHistory)
                setexternalHistory(response.data.Result.externalHistory)
                setJourney(response.data.Result.Journey)
                setCurrentLocation(response.data.Result.current_location)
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
    return (
        <div className="grid grid-cols-12 gap-2 items-center">
            <div className="lg:col-span-3 col-span-12 bg-white dark:bg-dark rounded-lg shadow-lg p-4 h-full">
                <Scanner onScan={(result) => handleScan(result[0].rawValue)} />
                {/* <p className="text-gray-600 text-center mt-2 uppercase">Place your QR code within the frame.</p> */}
            </div>

            <div className='lg:col-span-4 col-span-12 bg-white dark:bg-dark rounded-lg shadow-lg p-4 h-full'>
                <div
                >
                    <h3 className="text-xl font-bold border-b border-gray-300 hover:text-primary dark:border-gray-600 pb-2 text-gray-800 dark:text-gray-100 uppercase">
                        Vehicle Journey
                    </h3>

                    <CarJourneyTimeline journeyData={Journey} />

                </div>
            </div>
            {carDetails && (
                <div className="p-4 rounded-lg shadow-md h-full lg:col-span-5 md:col-span-6 bg-white dark:bg-dark col-span-12">
                    <h3 className="text-xl font-bold border-b border-gray-300 dark:border-gray-600 pb-2 mb-4 text-gray-800 dark:text-gray-100 uppercase">
                        vehicle Details
                    </h3>
                    {[
                        { label: "Vin No", value: carDetails.VIN },
                        { label: "Model Name", value: carDetails.Modl_Name },
                        { label: "Model Code", value: carDetails.Modl_Code },
                        { label: "Model Color", value: carDetails.Modl_Clr },
                        { label: "Location", value: carDetails.Location }
                    ].map((item, index) => (
                        <div key={index} className="col-span-12 text-start flex uppercase">
                            <span className="w-1/3 md:1/6 font-semibold">{item.label}</span>
                            <span className="w-1/12 text-center">:</span>
                            <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                        </div>
                    ))}

                </div>
            )}
            <div className="col-span-12">
                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-2">
                    {/* Vehicle Audit Section */}
                    <div className="">
                        <div
                            className="p-2 rounded-lg shadow-md bg-white dark:bg-dark cursor-pointer h-full"
                        >
                            <h3 className="text-lg font-bold z-50 hover:text-primary dark:border-gray-600 pb-2 text-gray-800 dark:text-gray-100 uppercase flex justify-between">
                                <span onClick={() => toggleSection(setVehicleAuditOpen, isVehicleAuditOpen)}>
                                    Vehicle Audit
                                </span>
                                {auditHistory.length > 0 && (
                                    <Button
                                        onClick={() => setshowaudit(!showaudit)}
                                        variant={"print"}
                                        size={"sm"}
                                        className='z-50'
                                    >
                                        {showaudit ? 'Hide History' : 'View History'}
                                    </Button>
                                )}
                            </h3>
                            {isVehicleAuditOpen && (
                                <>
                                    {showaudit && (
                                        <div className="max-h-64 overflow-scroll">
                                            <AuditHistoryList data={auditHistory} />
                                        </div>
                                    )}
                                    <div className='p-2 flex flex-wrap justify-end sm:justify-start  items-end gap-2'>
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
                                                className='bg-off'
                                                title="Audit Remark"
                                                type="text"
                                                name="Remark"
                                                value={Remark}
                                                handleInputChange={handleRemark}
                                            />
                                        </div>
                                        <Button
                                            onClick={() => handleButtonClick(1, null)}
                                            variant={"save"}
                                            className='w-full'
                                            disabled={currentLocation != Location}
                                        >
                                            SUBMIT
                                        </Button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                    {/* Internal Stock Movement Section */}
                    <div className="">
                        <div
                            className="p-2 rounded-lg shadow-md bg-white dark:bg-dark cursor-pointer h-full"
                        >
                            <h3 className="text-lg font-bold hover:text-primary dark:border-gray-600 pb-2 text-gray-800 dark:text-gray-100 uppercase flex justify-between">
                                <span onClick={() => toggleSection(setInternalStockOpen, isInternalStockOpen)}>
                                    Internal Movement
                                </span>
                                {InternalHistory.length > 0 && (
                                    <Button
                                        onClick={() => setshowinternal(!showinternal)}
                                        variant={"print"}
                                        size={"sm"}
                                        className='z-50'
                                    >
                                        {showinternal ? 'Hide History' : 'View History'}
                                    </Button>
                                )}
                            </h3>
                            {isInternalStockOpen && (
                                <>
                                    {showinternal && (
                                        <div className="max-h-64 overflow-scroll">
                                            <AuditHistoryList data={InternalHistory} />
                                        </div>
                                    )}
                                    <div className='p-2 flex flex-wrap justify-end sm:justify-start  items-end gap-2'>
                                        {(InternalHistory.length == 0 || InternalHistory[0].status === 'In') ? (
                                            <div className="w-full max-w-md">
                                                <Fselect
                                                    title="Transfer To"
                                                    redlabel={"*"}
                                                    h={9}
                                                    isMulti={false}
                                                    name="Location"
                                                    handleInputChange={handleInputForm}
                                                    option={internal}
                                                    initialValue={Location?.toString()}
                                                />
                                            </div>
                                        ) :
                                            <div className="w-full max-w-md">
                                                {/* <Fselect
                                                    title="In Location"
                                                    redlabel={"*"}
                                                    h={9}
                                                    isMulti={false}
                                                    name="Location"
                                                    handleInputChange={handleInputForm}
                                                    option={internal}
                                                    initialValue={Location?.toString()}
                                                /> */}
                                            </div>
                                        }

                                        <div className="w-full max-w-md">
                                            <Ainput
                                                className='bg-off'
                                                title="Internal Movement Remark"
                                                type="text"
                                                name="Remark"
                                                value={Remark}
                                                handleInputChange={handleRemark}
                                            />
                                        </div>
                                        {(InternalHistory.length == 0 || InternalHistory[0].status === 'In') ? (
                                            <Button
                                                onClick={() => handleButtonClick(2, 'Out')}
                                                variant={"print"}
                                                className='w-full'
                                                disabled={InternalHistory[0]?.Loc_Code == Location && InternalHistory[0]?.status == 'Out'}
                                            >
                                                OUT
                                            </Button>
                                        ) : <Button
                                            onClick={() => handleButtonClick(2, 'In')}
                                            variant={"save"}
                                            className='w-full'
                                            disabled={InternalHistory[0]?.Loc_Code == Location}
                                        >
                                            In
                                        </Button>}
                                    </div>
                                </>

                            )}
                        </div>
                    </div>

                    {/* External Stock Movement Section */}
                    <div className="">
                        <div
                            className="p-2 rounded-lg shadow-md bg-white dark:bg-dark cursor-pointer h-full"
                        >
                            <h3 className="text-lg font-bold hover:text-primary dark:border-gray-600 pb-2 text-gray-800 dark:text-gray-100 uppercase flex justify-between">
                                <span onClick={() => toggleSection(setExternalStockOpen, isExternalStockOpen)}>
                                    Branch Transfer
                                </span>
                                {externalHistory.length > 0 && (
                                    <Button
                                        onClick={() => setshowexternal(!showexternal)}
                                        variant={"print"}
                                        size={"sm"}
                                        className='z-50'
                                    >
                                        {showexternal ? 'Hide History' : 'View History'}
                                    </Button>
                                )}
                            </h3>
                            {isExternalStockOpen && (
                                <>
                                    {showexternal && (
                                        <div className="max-h-64 overflow-scroll">
                                            <AuditHistoryList data={externalHistory} />
                                        </div>
                                    )}
                                    <div className='p-2 flex flex-wrap justify-end sm:justify-start  items-end gap-2'>
                                        {(externalHistory.length == 0 || externalHistory[0].status === 'In') && (
                                            <div className="w-full max-w-md">
                                                <Fselect
                                                    title="Transfer To Branch"
                                                    redlabel={"*"}
                                                    h={9}
                                                    isMulti={false}
                                                    name="Location"
                                                    handleInputChange={handleInputForm}
                                                    option={branchOptions}
                                                    initialValue={Location?.toString()}
                                                />
                                            </div>
                                        )}

                                        <div className="w-full max-w-md">
                                            <Ainput
                                                className='bg-off'
                                                title="Transfer Remark"
                                                type="text"
                                                name="Remark"
                                                value={Remark}
                                                handleInputChange={handleRemark}
                                            />
                                        </div>
                                        {(externalHistory.length == 0 || externalHistory[0].status === 'In') ? (
                                            <Button
                                                onClick={() => handleButtonClick(3, 'Out')}
                                                variant={"print"}
                                                className='w-full'
                                                disabled={currentLocation == Location}
                                            >
                                                OUT
                                            </Button>
                                        ) : <Button
                                            onClick={() => handleButtonClick(3, 'In')}
                                            variant={"save"}
                                            className='w-full'
                                            disabled={currentLocation == Location}
                                        >
                                            In
                                        </Button>}


                                    </div>
                                </>

                            )}
                        </div>
                    </div>
                    <div
                        className=" p-2 rounded-lg shadow-md bg-white dark:bg-dark cursor-pointer h-full"
                    >
                        <h3 className="text-lg font-bold z-50 hover:text-primary dark:border-gray-600 pb-2 text-gray-800 dark:text-gray-100 uppercase flex justify-between">
                            <span onClick={() => toggleSection(setisDelivery, isDelivery)}>
                                Vehicle Delivery
                            </span>

                        </h3>
                        {isDelivery && (
                            <div className='p-2 flex flex-wrap justify-end sm:justify-start  items-end gap-2'>
                                <div className="w-full max-w-md">
                                    <Fselect
                                        title="Delivery Location"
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
                                        className='bg-off'
                                        title="Delivery Remark"
                                        type="text"
                                        name="Remark"
                                        value={Remark}
                                        handleInputChange={handleRemark}
                                    />
                                </div>
                                <Button
                                    onClick={() => handleButtonClick(4, null)}
                                    variant={"save"}
                                    className='w-full'
                                    disabled={currentLocation != Location}
                                >
                                    Delivered
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {/* <div className="p-4 rounded-lg shadow-md h-full lg:col-span-3 md:col-span-6 bg-white dark:bg-dark col-span-12">
                <h3 className="text-xl font-bold  dark:border-gray-600 pb-2 mb-4 text-gray-800 dark:text-gray-100 uppercase text-ellipsis whitespace-nowrap">
                    View journey
                </h3>
                {[
                    { label: "Vin No", value: carDetails.VIN },
                    { label: "Model Name", value: carDetails.Modl_Name },
                    { label: "Model Code", value: carDetails.Modl_Code },
                    { label: "Model Color", value: carDetails.Modl_Clr },
                    { label: "Location", value: carDetails.Location }
                ].map((item, index) => (
                    <div key={index} className="col-span-12 text-start flex">
                        <span className="w-1/3 md:1/6 font-semibold">{item.label}</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                    </div>
                ))}
            </div>
            <div className="p-4 rounded-lg shadow-md h-full lg:col-span-3 md:col-span-6 bg-white dark:bg-dark col-span-12">
                <h3 className="text-xl font-bold border-b border-gray-300 dark:border-gray-600 pb-2 mb-4 text-gray-800 dark:text-gray-100 uppercase text-ellipsis whitespace-nowrap">
                    vehicle Audit
                </h3>
                {[
                    { label: "Vin No", value: carDetails.VIN },
                    { label: "Model Name", value: carDetails.Modl_Name },
                    { label: "Model Code", value: carDetails.Modl_Code },
                    { label: "Model Color", value: carDetails.Modl_Clr },
                    { label: "Location", value: carDetails.Location }
                ].map((item, index) => (
                    <div key={index} className="col-span-12 text-start flex">
                        <span className="w-1/3 md:1/6 font-semibold">{item.label}</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                    </div>
                ))}
            </div>
            <div className="p-4 rounded-lg shadow-md h-full lg:col-span-3 md:col-span-6 bg-white dark:bg-dark col-span-12">
                <h3 className="text-xl font-bold border-b border-gray-300 dark:border-gray-600 pb-2 mb-4 text-gray-800 dark:text-gray-100 uppercase text-ellipsis whitespace-nowrap">
                    Internal Stock Movement
                </h3>
                {[
                    { label: "Vin No", value: carDetails.VIN },
                    { label: "Model Name", value: carDetails.Modl_Name },
                    { label: "Model Code", value: carDetails.Modl_Code },
                    { label: "Model Color", value: carDetails.Modl_Clr },
                    { label: "Location", value: carDetails.Location }
                ].map((item, index) => (
                    <div key={index} className="col-span-12 text-start flex">
                        <span className="w-1/3 md:1/6 font-semibold">{item.label}</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                    </div>
                ))}
            </div>
            <div className="p-4 rounded-lg shadow-md h-full lg:col-span-3 md:col-span-6 bg-white dark:bg-dark col-span-12">
                <h3 className="text-xl font-bold border-b border-gray-300 dark:border-gray-600 pb-2 mb-4 text-gray-800 dark:text-gray-100 uppercase text-ellipsis whitespace-nowrap">
                    External Stock Movement
                </h3>
                {[
                    { label: "Vin No", value: carDetails.VIN },
                    { label: "Model Name", value: carDetails.Modl_Name },
                    { label: "Model Code", value: carDetails.Modl_Code },
                    { label: "Model Color", value: carDetails.Modl_Clr },
                    { label: "Location", value: carDetails.Location }
                ].map((item, index) => (
                    <div key={index} className="col-span-12 text-start flex">
                        <span className="w-1/3 md:1/6 font-semibold">{item.label}</span>
                        <span className="w-1/12 text-center">:</span>
                        <span className={`w-7/12 ${item.bold ? 'font-bold' : ''}`}>{item.value}</span>
                    </div>
                ))}
            </div> */}


            <HashloaderComponent isLoading={isLoadingonpage} />

        </div>

    );
};

export default QRScannerPage;

