import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";

const BookingDetails = ({ bookingData, GotDeAlotData, isAlready, booking_id, setbooking_id
}) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const dateObj = new Date(dateStr);
        if (isNaN(dateObj)) return "";
        return `${dateObj.getDate()} ${dateObj.toLocaleString("default", {
            month: "long",
        })} ${dateObj.getFullYear()}`;
    };

    const statusText = (status) => {
        if (status === 5) return "De-Allocated";
        if (status === 1) return "Allocated";
        return "Un-Allocated";
    };
    return (
        <div className="flex flex-col items-center h-full">
            <div className="w-full max-w-4xl h-full bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded p-2">
                {!isAlready && (
                    <h2 className="text-sm px-2 font-semibold text-start text-gray-800 mb-6 uppercase">
                        <div className="flex items-center gap-4 col-span-12 whitespace-nowrap text-ellipsis justify-between">
                            <div className="">
                                Search Booking Details
                            </div>
                            <div className="flex gap-x-4 items-center justify-center">
                                <input
                                    type="text"
                                    className=
                                    "flex h-9 w-48  rounded-md dark:bg-input bg-off px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300" placeholder="Enter Booking ID"
                                    value={booking_id}
                                    onChange={(e) => setbooking_id(e.target.value)}
                                />
                            </div>
                        </div>
                        <hr className="bg-body-color mt-1" />
                    </h2>
                )}
                {isAlready && (
                    <h2 className="text-sm  font-semibold text-start text-gray-800 mb-6 uppercase mt-2">
                        Booking Details
                        <hr className="bg-body-color mt-3" />
                    </h2>
                )}
                <div className="grid grid-cols-12 gap-4 px-2">

                    {/* Booking Id */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Booking Id
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {bookingData[0]?.Trans_ID}
                        </p>
                    </div>

                    {/* Booking Date */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Booking Date
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {formatDate(bookingData[0]?.Trans_Date)}
                        </p>
                    </div>

                    {/* Model Variant */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Model Variant
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {bookingData[0]?.Modl_Name}
                        </p>
                    </div>

                    {/* Model Color */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Model Color
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {bookingData[0]?.Color}
                        </p>
                    </div>

                    {/* Customer Name */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Customer Name
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {bookingData[0]?.Cust_Name}
                        </p>
                    </div>

                    {/* Branch */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Branch
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {bookingData[0]?.Godw_Name}
                        </p>
                    </div>

                    {/* Alloted Chassis */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            {GotDeAlotData ? "De-Alloted Chassis" : "Alloted Chassis"}
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {bookingData[0]?.AllotedChassis}
                        </p>
                    </div>

                    {/* Allotment/De-Allotment Date */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            {GotDeAlotData ? "De-Allotment Date" : "Allotment Date"}
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {formatDate(bookingData[0]?.AllotedDate)}
                        </p>
                    </div>

                    {/* Remark */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Remark
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {bookingData[0]?.Remark}
                        </p>
                    </div>

                    {/* Status */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Status
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">
                            :
                        </h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {statusText(bookingData[0]?.ExTy)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingDetails;
