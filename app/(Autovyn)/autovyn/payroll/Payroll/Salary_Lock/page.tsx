"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaUsers } from "react-icons/fa";
import Swal from "sweetalert2";

export default function SalaryLock() {

    function showSideAlert(message: any, type: any) {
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

    const user = useCurrentUser();
    const [selectedLocations, setSelectedLocations] = useState<number[]>([]);
    const [formdata, setFormData] = useState({
        Region: "",
        Join_Date: "",
    });
    const [regions, setRegions] = useState<any[]>([]); // To store dynamic regions
    const [locationData, setLocationData] = useState<any[]>([]); // Store all location data
    const [filteredLocationData, setFilteredLocationData] = useState<any[]>([]); // Store filtered location data

    // Fetch locations and dynamically set regions
    useEffect(() => {
        const RegionWiseLocation = async () => {
            try {
                const locationsArray = user?.branch
                    ? String(user.branch).split(",").map(Number)
                    : [];

                const response = await axios.post(
                    `${process.env.NEXT_PUBLIC_URL}/SalaryLock/getLocationsByRegion`,
                    { locations: locationsArray },
                    {
                        headers: {
                            compcode: user.Comp_Code,
                            name: user.name,
                        },
                    }
                );

                const locations = response?.data?.Result || [];
                setLocationData(locations);

                // Extract unique regions based on region_value and region_label from the response data
                const uniqueRegions = Array.from(
                    new Set(locations.map((loc: any) => loc.region_value)) // Extract unique region values
                ).map((region_value: number) => {
                    return locations.find((loc: any) => loc.region_value === region_value);
                });

                // Map the unique regions to the format needed for the select options
                const regionOptions = uniqueRegions.map((region: any) => ({
                    value: region.region_value,
                    label: region.region_label,
                }));

                setRegions(regionOptions); // Set the regions dynamically
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        RegionWiseLocation(); // Fetch locations and regions when the component mounts
    }, [user?.Comp_Code, user?.name, user?.branch]);

    // Filter locations when region changes
    useEffect(() => {
        if (formdata.Region) {
            const filteredLocations = locationData.filter(
                (location) => location.region_value === parseInt(formdata.Region)
            );
            setFilteredLocationData(filteredLocations);
          
        } else {
              setFilteredLocationData([]); // If no region is selected, show all locations
        }
    }, [formdata.Region, locationData]);

    const handleUpdateLocation = async () => {
        if (!formdata?.Region) {
            showSideAlert("Please select a Region.", "warning");
            return;
        }

        if (!formdata?.Join_Date) {
            showSideAlert("Please select a Lock Date", "warning");
            return;
        }

        if (selectedLocations.length === 0) {
            showSideAlert("Please select at least one location", "warning");
            return;
        }

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/SalaryLock/updateLocationDate`,
                {
                    regionCode: formdata?.Region,
                    joinDate: formdata?.Join_Date,
                    selectedLocations,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            if (result.data.Status) {
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Location Date Updated successfully.',
                });

                // Clear the checkboxes
                setSelectedLocations([]);
            }

            // Reset the form and reload locations
            setFormData({ Join_Date: ""  , Region : ""});
        } catch (error) {
            console.error("Error updating location:", error);
        }
    };

    const handleCheckboxChange = (name: number) => {
        setSelectedLocations((prev) =>
            prev.includes(name)
                ? prev.filter((location) => location !== name)
                : [...prev, name]
        );
    };

    const handleSelectAll = () => {
        if (selectedLocations.length === filteredLocationData.length) {
            setSelectedLocations([]);
        } else {
            setSelectedLocations(filteredLocationData.map((loc) => loc.value));
        }
    };

    const handleInputChange = (name: any, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <div>
            <div className="grid grid-cols-12 ">
                <div className="col-span-12 lg:col-span-5 md:col-span-10 sm:col-span-12 rounded-md shadow-md bg-grey/10 dark:bg-primary/10 ml-3">
                    <div className="grid grid-cols-12 p-1 gap-1">
                    <div className="col-span-12">
                            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                                    <h1 className="font-serif text-pretty sm:text-sm md:text-lg lg:text-xl gap-x-2 justify-between flex">
                                        <FaUsers size={30} className="" title="Payroll" /> Salary Lock
                                    </h1>
                                </div>
                            </div>
                        </div>

                        {/* Region Select */}
                        <div className="col-span-12 md:col-span-6">
                            <SelectSearch
                                title="Region"
                                handleInputChange={handleInputChange}
                                name="Region"
                                options={regions} // Dynamically populated options
                                selectedValue={formdata?.Region}
                            />
                        </div>

                        {/* Lock Date Input */}
                        <div className="col-span-12 md:col-span-6">
                            <Ainput
                                title={"Lock Date"}
                                type={"date"}
                                handleInputChange={handleInputChange}
                                name={"Join_Date"}
                                value={formdata?.Join_Date}
                            />
                        </div>

                        {/* Location List */}
                        <div className="col-span-12 p-1 ">
                            <div className="border rounded p-2">
                                <h2 className="font-bold mb-2">Locations</h2>
                                <div className="max-h-64 overflow-y-auto">
                                    {filteredLocationData.map((location, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between border-b p-1"
                                        >
                                            <label className="flex items-center space-x-2 ">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedLocations.includes(location.value)}
                                                    onChange={() => handleCheckboxChange(location.value)}
                                                    className="size-3.5 hover:cursor-pointer"
                                                />
                                                <span className="hover:cursor-pointer">{location.label}</span>
                                            </label>
                                            <span className="text-gray-500">
                                                {location.Lock_Date
                                                    ? location.Lock_Date.split('T')[0].split('-').reverse().join('-')
                                                    : 'N/A'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    className="mt-2 bg-blue-500 px-3 py-1 rounded"
                                    onClick={handleSelectAll}
                                >
                                    {selectedLocations.length === filteredLocationData.length
                                        ? "Deselect All"
                                        : "Select All Locations"}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="col-span-12 mt-4 flex justify-center gap-x-2">
                            <Button variant={"update"} type="submit" onClick={handleUpdateLocation}>
                                Update
                            </Button>
                            <Button
                                size={"default"}
                                variant={"print"}
                                onClick={() => {
                                    history.back();
                                }}
                                className="mr-3"
                            >
                                Back
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
