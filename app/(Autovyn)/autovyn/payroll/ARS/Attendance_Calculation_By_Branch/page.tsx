"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { FaUsers } from "react-icons/fa";

export default function SalaryLock() {
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [locationData, setLocationData] = useState<any[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [warning, setWarning] = useState("");
  const [lockLocations, setLockLocations] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [showLockLocations, setShowLockLocations] = useState(false);

  const user = useCurrentUser();

  function showSideAlert(message: string, type: string) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 12000,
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
  const handleUpdateLocation = async () => {
    setWarning("");
    setLockLocations([]);
    if (selectedLocations.length == 0) {
      showSideAlert("Please select a Location", "warning");
      return;
    }
    if (!selectedMonth) {
      showSideAlert("Please select a month", "warning");
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ars/Emp_AtnrunByLocation`,
        {
          MONTH: selectedMonth,
          locations: selectedLocations,
        },
        {
          headers: {
            compcode: user.Comp_Code,
            name: user.name,
          },
        }
      );
      setIsLoading(false);

      if (response.data.success) {
        showSideAlert(response?.data?.message, "success");
      }
      console.log("API Response:sfafesrer", response.data);
      if (response.data.lockedLocations) {
        console.log(response?.data?.lockedLocations, "lokedresponse");
        const lockedLocation = response.data.lockedLocations || [];
        setLockLocations(lockedLocation);
        console.log("lockedlocations", lockedLocation);
      }
      if (response.data.warning) {
        const warningMessage = `${response?.data?.warning || ""}`;
        setWarning(warningMessage);
      }

      // setTimeout(() => {
      //   window.location.reload();
      // }, 4000);
      setSelectedMonth("");
      setSelectedLocations([]);
    } catch (error) {
      // Log the error and show an alert
      console.error("Error occurred while updating location:", error);
      showSideAlert(
        "Error occurred while updating location. Please try again.",
        "error"
      );
    }
  };

  const fetchLocationData = async () => {
    console.log("user", user);
    if (user?.EMPCODE && user?.Comp_Code) {
      setIsLoading(true);
      try {
        //   const locationsArray = user?.branch
        //   ?.split(",").map(Number);
        const locationsArray = user?.branch
          ? String(user.branch).split(",").map(Number)
          : [];

        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/ars/Emp_AtnrunGetLocation_1`,
          { locations: locationsArray },
          {
            headers: {
              compcode: user.Comp_Code,
              name: user.name,
            },
          }
        );
        console.log("response:", response.data.results);
        setLocationData(response?.data?.results || []);

        //   const multiLoc = response.data?.data?.UserTbl?.Multi_loc;
        //   if (multiLoc) {
        //     const parsed = multiLoc.split(',').map((id) => Number(id.trim()));
        //     setSelectedLocations(parsed);
        //   } else {
        //     showSideAlert("No Multi_loc data found.", "error");
        //   }
      } catch (error) {
        console.error("Error fetching locations:", error);
        showSideAlert("Error fetching data", "error");
      } finally {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchLocationData();
  }, [user?.branch]);

  const handleCheckboxChange = (value: number) => {
    setSelectedLocations((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
    setWarning("");
    setLockLocations([]);
  };

  const handleSelectAll = () => {
    if (selectedLocations.length === locationData.length) {
      setSelectedLocations([]);
    } else {
      setSelectedLocations(locationData.map((loc) => loc.value));
    }
    setWarning("");
    setLockLocations([]);
  };
  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMonth(e.target.value);
    setWarning("");
    setLockLocations([]);
  };
  useEffect(() => {
    if (warning) {
      const timer = setTimeout(() => {
        setShowWarning(true);
      }, 1500); // Delay for warning
      return () => clearTimeout(timer);
    }
  }, [warning]);

  useEffect(() => {
    if (lockLocations.length > 0) {
      const timer = setTimeout(() => {
        setShowLockLocations(true);
      }, 2000); // Delay for locked locations after warning
      return () => clearTimeout(timer);
    }
  }, [lockLocations]);

  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12 lg:col-span-5 md:col-span-10 sm:col-span-12 rounded-md shadow-md bg-grey/10 dark:bg-primary/10 ml-3">
        <div className="grid grid-cols-12 p-1 gap-1">
          <div className="col-span-12">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
              <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                <h1 className="font-serif text-pretty sm:text-sm md:text-lg lg:text-xl   uppercase font-bold justify-between flex gap-2">
                  <FaUsers size={30} title="Payroll" /> Attendance Calculation
                  By Branch
                </h1>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 flex justify-between items-center">
            <h1 className="font-serif text-pretty sm:text-sm md:text-lg lg:text-xl mb-2 uppercase font-bold p-2">
              Choose Your Locations
            </h1>
          </div>

          <div className="col-span-12 md:col-span-6 flex justify-between items-center">
            <select
              className="h-9 w-full md:w-auto flex-1 rounded-md bg-white dark:bg-input px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
              value={selectedMonth}
              onChange={handleMonthChange}
            >
              <option value="">Select Month</option>
              {[...Array(12)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="col-span-12 p-1">
            <div className="border rounded p-2">
              {/* <h2 className="font-bold mb-2">Locations</h2> */}
              <div className="max-h-64 overflow-y-auto">
                {isLoading ? (
                  <HashloaderComponent isLoading={isLoading} />
                ) : (
                  locationData.map((location) => (
                    <div
                      key={location.value}
                      className="flex items-center justify-between border-b p-1"
                    >
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={selectedLocations.includes(location.value)}
                          onChange={() => handleCheckboxChange(location.value)}
                          className="size-3.5 hover:cursor-pointer"
                          aria-label={`Select ${location.label}`}
                        />
                        <span className="hover:cursor-pointer">
                          {location.label}
                        </span>
                      </label>
                      {/* <span className="text-gray-500">
                        {location.Join_Date
                          ? location.Join_Date.split('T')[0].split('-').reverse().join('-')
                          : 'N/A'}
                      </span> */}
                    </div>
                  ))
                )}
              </div>
              <button
                className="mt-2 bg-blue-500 px-3 py-1 rounded"
                onClick={handleSelectAll}
              >
                {selectedLocations.length === locationData.length ? (
                  <b>Deselect All</b>
                ) : (
                  <b>Select All Locations</b>
                )}
              </button>
            </div>
          </div>

          <div className="col-span-12 mt-4 flex justify-center gap-x-2">
            <Button
              variant="update"
              type="submit"
              onClick={handleUpdateLocation}
            >
              Update
            </Button>
            <Button
              size="default"
              variant="print"
              onClick={() => history.back()}
              className="mr-3"
            >
              Back
            </Button>
          </div>
          <HashloaderComponent isLoading={isLoading} />
          <div className="col-span-12">
            {showWarning && warning && (
              <motion.div
                initial={{ x: -100, opacity: 0 }} // LEFT se aane wala
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
                className="backdrop-blur-md border-4 border-yellow rounded-xl p-6 shadow-2xl mb-6 mt-5"
              >
                <motion.p
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  }}
                  className="text-yellow text-2xl font-bold font-sans flex items-center gap-2"
                >
                  ⚠️ Warning
                </motion.p>

                <p className="mt-2 text-black text-lg font-medium font-sans">
                  {warning}
                </p>
              </motion.div>
            )}
          </div>
          {/* Locked Locations Section */}
          <div className="col-span-12">
            {showLockLocations && lockLocations.length > 0 && (
              <motion.div
                initial={{ x: -100, opacity: 0 }} // LEFT se aane wala
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
                className="backdrop-blur-md border-4 border-exit rounded-xl p-6 shadow-2xl mt-4"
              >
                <motion.h2
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  }}
                  className="text-exit text-2xl font-bold font-sans flex items-center gap-2"
                >
                  🔒 Already Updated Attendance Branch
                </motion.h2>

                <ul className="mt-2 list-disc pl-6 text-black text-lg font-medium font-sans">
                  {lockLocations.map((loc, index) => (
                    <motion.li
                      key={index}
                      className="transition-all duration-300"
                    >
                      {loc.label}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
