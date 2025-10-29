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

export default function Attendance_Calculation_1() {

    function showSideAlert(message:any, type:any) {
        const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 9000,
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
    const options = [
        { value: "1", label: "CENTERAL1" },
        { value: "2", label: "NORTH 3" },
        { value: "3", label: "NORTH 5" },
        { value: "4", label: "WEST 4" },
    ];

    const [selectedLocations, setSelectedLocations] = useState([]);
    const [formdata, setFormData] = useState({
        Region: "",
        Join_Date: "",

    });
    const [locationData, setLocationData] = useState([]);

    useEffect(()=>{
        RegionWiseLocation()
    },[formdata?.Region])
    const RegionWiseLocation = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/ars/getLocationByRegion`,
                {regionCode: formdata?.Region },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );
            console.log(result, "result");
            setLocationData(result.data.Location_Data || []);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };


    ///hhghfhgfhhjghjgjhgjgjhgjghgjhg


    const handleUpdateLocation = async () => {

        if (!formdata?.Region) {
            showSideAlert("Please select an Region.", "warning");
            return;
        }

        if (!formdata?.Join_Date) {
            showSideAlert("Please select an Lock Date", "warning");
            return;
        }

        if (selectedLocations.length === 0) {
            showSideAlert("Please select at least one location", "warning");
            return;
          }

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/ars/UpdateAttendanseByLocation`,
                {
                    regionCode: formdata?.Region,
                    joinDate: formdata?.Join_Date,
                    selectedLocations
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                    },
                }
            );

            console.log(result.data)
            if (result.data.Status) {
              const smessage = result.data.message
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: smessage,
                });
                 // Clear the checkboxes
                setSelectedLocations([]);
            } 
            RegionWiseLocation()
            setFormData({
                Join_Date: "",
                  Region: "",
            }) 


        } catch (error) {

            console.error("Error updating location:", error);
            Swal.fire({
              icon: 'failed',
              title: 'Error',
              text: 'Error updating location' ,
          });
        }
    };




    const handleCheckboxChange = (name:any) => {
        setSelectedLocations((prev) =>
            prev.includes(name)
                ? prev.filter((location) => location !== name)
                : [...prev, name]
        );
    };

    const handleSelectAll = () => {
        if (selectedLocations.length === locationData.length) {
            setSelectedLocations([]);
        } else {
            setSelectedLocations(locationData.map((loc) => loc.value));
        }
    };

    const handleInputChange = (name: any, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));


    };

 
const [regionOption  , setRegionOption ] = useState([])
const fetchRegionData = async () => {
  try {
      const result = await axios.get(
          `${process.env.NEXT_PUBLIC_URL}/ars/getRegion`,
       
          {
              headers: {
                  compcode: user?.Comp_Code,name:user?.name,
              },
          }
      );
      setRegionOption(result.data.Region_Data || []);

  } catch (error) {
      console.error("Error fetching data:", error);
  }
};


useEffect(()=>{
  fetchRegionData()
},[])



    return (
        <div>
            <div className="grid grid-cols-12 ">
                <div className="col-span-12  lg:col-span-5 md:col-span-10 sm:col-span-12 rounded-md shadow-md bg-grey/10 dark:bg-primary/10 ml-3">
                    <div className="grid grid-cols-12 p-1 gap-1">
                    <div className="col-span-12">
                            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                                    <h1 className="font-serif text-pretty sm:text-sm md:text-lg lg:text-xl justify-between gap-x-2 flex">
                                        <FaUsers size={30} title="Payroll" />  ATTENDANCE LOCK
                                    </h1>
                                </div>
                                <div>
                                    {/* <button onClick={RegionWiseLocation}>Check</button> */}
                                </div>
                            </div>
                        </div>

                        <div className="col-span-12 md:col-span-6">
                            <SelectSearch
                                title="Region"
                                handleInputChange={handleInputChange}
                                name="Region"
                                options={regionOption}
                                selectedValue={formdata?.Region}
                            />
                        </div>

                        <div className="col-span-12 md:col-span-6">
                            <Ainput
                                title={"Lock Date"}
                                type={"date"}
                                handleInputChange={handleInputChange}
                                name={"Join_Date"}
                                value={formdata?.Join_Date}
                            />
                        </div>

                        <div className="col-span-12 p-1 ">
                            <div className="border rounded p-2">
                                <h2 className="font-bold mb-2">Locations</h2>
                                <div className="max-h-64 overflow-y-auto">
                                    {locationData.map((location, index) => (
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
                                                <span className="hover:cursor-pointer">{location.lable}</span>
                                            </label>
                                            <span className="text-gray-500">
                                                {location.Join_Date
                                                    ? location.Join_Date.split('T')[0].split('-').reverse().join('-')
                                                    : 'N/A'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    className="mt-2 bg-blue-500  px-3 py-1 rounded"
                                    onClick={handleSelectAll}
                                >
                                    {selectedLocations.length === locationData.length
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

