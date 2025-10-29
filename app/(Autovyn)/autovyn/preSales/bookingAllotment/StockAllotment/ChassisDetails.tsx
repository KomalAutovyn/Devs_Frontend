import React from "react";

const ChassisDetails = ({ chassisData }) => {
    if (!chassisData || chassisData.length === 0) {
        return <p></p>;
    }

    const {
        Chas_Id,
        Chas_No,
        Eng_No,
        VIN,
        AgeingInDays,
        PInv_Date,
        ModelName,
        Clr_No,
        BranchName,
        Basic_Model
    } = chassisData[0]; // Only one object in the array

    const formatPurchaseDate = (dateStr) => {
        if (!dateStr) return "";
        const dateObj = new Date(dateStr);
        if (isNaN(dateObj)) return "";
        return `${dateObj.getDate()} ${dateObj.toLocaleString("default", {
            month: "long",
        })} ${dateObj.getFullYear()}`;
    };

    return (
        <div className="flex justify-center  items-center h-full">
            <div className="w-full h-full max-w-4xl bg-white dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-lg p-3">
                <h2 className="text-sm mt-1 font-semibold text-start text-gray-800 mb-6 uppercase">
                    Vehicle Details
                    <hr className="bg-body-color mt-3" />
                </h2>
                <div className="grid grid-cols-12 gap-4">
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Model
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {Basic_Model}
                        </p>
                    </div>
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Model Variant
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {ModelName}
                        </p>
                    </div>
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Model Color
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {Clr_No}
                        </p>
                    </div>

                    {/* Chassis No */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Chassis No
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {Chas_No}
                        </p>
                    </div>

                    {/* Engine No */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Engine No
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {Eng_No}
                        </p>
                    </div>

                    {/* VIN No */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            VIN No
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">{VIN}</p>
                    </div>

                    {/* Ageing */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Ageing (Days)
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {AgeingInDays}
                        </p>
                    </div>

                    {/* Purchase Date */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Purchase Date
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {formatPurchaseDate(PInv_Date)}
                        </p>
                    </div>

                    {/* Model Color */}


                    {/* Branch Name */}
                    <div className="grid grid-cols-12 items-center col-span-12 uppercase">
                        <h3 className="text-sm font-semibold text-gray-600 col-span-3">
                            Branch Name
                        </h3>
                        <h3 className="text-sm font-semibold text-gray-600 col-span-1">:</h3>
                        <p className="text-sm text-gray-900 font-bold col-span-8">
                            {BranchName}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChassisDetails;
