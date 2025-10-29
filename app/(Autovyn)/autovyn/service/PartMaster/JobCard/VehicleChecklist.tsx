"use client"

import Ainput from "@/components/atoms/Input";
import { useFormData } from "./Context/FormDataContext";
import { useEffect, useState } from "react";
import { MdSpeed } from "react-icons/md";

export default function VehicleCheckList() {
    const { formData, setFormData } = useFormData();


    const [fuelLevel, setFuelLevel] = useState(0);

    useEffect(() => {
        if (formData?.Fuel) {
            const level = parseInt(formData.Fuel);
            if (!isNaN(level) && level >= 0 && level <= 100) {
                setFuelLevel(level);
            }
        }
    }, [formData?.Fuel]);

    // const renderFuelGauge = () => {
    //     // Determine color based on fuel level
    //     const getFuelColor = () => {
    //         if (fuelLevel < 20) return "#EF4444"; // Red
    //         if (fuelLevel < 50) return "#F59E0B"; // Yellow
    //         return "#10B981"; // Green
    //     };

    //     return (
    //         <div className="flex items-center justify-center gap-2 p-2 bg-white rounded-3xl  dark:bg-input">
    //             <div className="relative">
    //                 <MdSpeed
    //                     size={100}
    //                     color={getFuelColor()}
    //                     className="opacity-80"

    //                 />
    //                 <div
    //                     className="absolute inset-0 flex items-center justify-center"
    //                     style={{
    //                         background: `radial-gradient(circle, ${getFuelColor()}40 0%, transparent 70%)`
    //                     }}
    //                 >
    //                     <span
    //                         className="text-xs font-bold"
    //                         style={{ color: getFuelColor() }}
    //                     >
    //                         {fuelLevel}%
    //                     </span>
    //                 </div>
    //             </div>
    //             <div className="flex flex-col">
    //                 <span className="text-xs font-semibold text-gray-600">FUEL  {fuelLevel}%</span>
    //                 <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
    //                     <div
    //                         className="h-full rounded-full transition-all duration-300"
    //                         style={{
    //                             width: `${fuelLevel}%`,
    //                             backgroundColor: getFuelColor()
    //                         }}
    //                     />
    //                 </div>
    //             </div>
    //         </div>
    //     );
    // };



    const renderFuelGauge = () => {
        // Determine color based on fuel level
        const getFuelColor = () => {
            if (fuelLevel < 20) return "#EF4444"; // Red
            if (fuelLevel < 50) return "#F59E0B"; // Yellow
            return "#10B981"; // Green
        };

        // Calculate rotation angle (0% = -90deg, 100% = 90deg)
        const rotationAngle = -90 + (fuelLevel * 1.8);

        return (
            <div className="flex items-center justify-center gap-2 p-2 bg-white rounded-3xl dark:bg-input">
                <div className="relative w-[100px] h-[100px]">
                    {/* Gauge Background */}
                    <svg width="100%" height="100%" viewBox="0 0 100 100" className="absolute">
                        {/* Gauge outline */}
                        <path
                            d="M50 10 A40 40 0 0 1 90 50 A40 40 0 0 1 50 90 A40 40 0 0 1 10 50 A40 40 0 0 1 50 10 Z"
                            fill="#f3f4f6"
                            stroke="#d1d5db"
                            strokeWidth="2"
                        />
                        {/* Gauge colored arc */}
                        <path
                            d="M50 20 A30 30 0 0 1 80 50"
                            fill="none"
                            stroke={getFuelColor()}
                            strokeWidth="12"
                            strokeLinecap="round"
                        />
                        <path
                            d="M50 20 A30 30 0 0 0 20 50"
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="12"
                            strokeLinecap="round"
                        />
                    </svg>

                    {/* Rotating Arrow */}
                    <div className="absolute top-1/2 left-1/2 w-[60%] h-[60%] transform -translate-x-1/2 -translate-y-1/2">
                        <svg
                            width="100%"
                            height="100%"
                            viewBox="0 0 100 100"
                            style={{
                                transform: `rotate(${rotationAngle}deg)`,
                                transition: 'transform 0.5s ease-in-out',
                                transformOrigin: '50% 50%'
                            }}
                        >
                            <path
                                d="M50 50 L50 20 Z"
                                stroke={getFuelColor()}
                                strokeWidth="4"
                                fill="none"
                            />
                            <circle cx="50" cy="50" r="5" fill={getFuelColor()} />
                        </svg>
                    </div>

                    {/* Center text */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                        <span
                            className="text-xs font-bold"
                            style={{ color: getFuelColor() }}
                        >
                            {fuelLevel}%
                        </span>
                    </div>
                </div>

                <div className="flex flex-col">
                    <span className="text-xs font-semibold text-gray-600">FUEL {fuelLevel}%</span>
                    <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                                width: `${fuelLevel}%`,
                                backgroundColor: getFuelColor()
                            }}
                        />
                    </div>
                </div>
            </div>
        );
    };
    const handleInputChange = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    return (
        <div>
            <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Service Book"
                        type="text"
                        name="ServiceBook"
                        value={formData?.ServiceBook}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Wheel"
                        type="text"
                        name="Wheel"
                        value={formData?.Wheel}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Toolkit"
                        type="text"
                        name="Toolkit"
                        value={formData?.Toolkit}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Mud Flaps"
                        type="text"
                        name="MudFlaps"
                        value={formData?.MudFlaps}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Jack"
                        type="text"
                        name="Jack"
                        value={formData?.Jack}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>


                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Boot Mats"
                        type="text"
                        name="BootMats"
                        value={formData?.BootMats}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                {/* <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Boot Mats"
                        type="text"
                        name="BootMats"
                        value={formData?.BootMats}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div> */}

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Jack Handle"
                        type="text"
                        name="JackHandle"
                        value={formData?.JackHandle}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Lighter"
                        type="text"
                        name="Lighter"
                        value={formData?.Lighter}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Stereo"
                        type="text"
                        name="Stereo"
                        value={formData?.Stereo}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Tyres"
                        type="text"
                        name="Tyres"
                        value={formData?.Tyres}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>


                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="CD Player"
                        type="text"
                        name="CDPlayer"
                        value={formData?.CDPlayer}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>


                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Battery"
                        type="text"
                        name="Battery"
                        value={formData?.Battery}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Wheel Caps"
                        type="text"
                        name="WheelCaps"
                        value={formData?.WheelCaps}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>


                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Ext. Wrty"
                        type="text"
                        name="ExtWrty"
                        value={formData?.ExtWrty}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>



                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Dent"
                        type="text"
                        name="Dent"
                        value={formData?.Dent}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Crack"
                        type="text"
                        name="Crack"
                        value={formData?.Crack}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                {/* <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Crack"
                        type="text"
                        name="Crack"
                        value={formData?.Crack}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div> */}

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Peel"
                        type="text"
                        name="Peel"
                        value={formData?.Peel}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Scratch"
                        type="text"
                        name="Scratch"
                        value={formData?.Scratch}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                    <Ainput
                        className="h-6"
                        title="Fuel"
                        type="text"
                        name="Fuel"
                        value={formData?.Fuel}
                        handleInputChange={handleInputChange}
                    // redlabel="*"
                    />
                </div>

                <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2 mt-4 flex justify-center ">
                    <p className=" w-full">
                        {renderFuelGauge()}
                    </p>

                </div>

            </div>
        </div>
    )
}