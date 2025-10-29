"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import AButton from "@/components/atoms/Buttton";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { FaUsers } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import EselectAll from "./EselectAll";
import FselectMulti from "@/components/atoms/Fselectmulti";
const XLSX = require('xlsx');

export default function DepartmentWiseReport() {


    const [isClicked, setisClicked] = useState(false);

    function showSideAlert(message: any, type: any) {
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

    const getCurrentFinancialYear = () => {
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();
        const financialYearStartMonth = 3;
        if (currentDate.getMonth() < financialYearStartMonth) {
            return currentYear - 1;
        }
        return currentYear;
    };

    const generateFinancialYearsArray = () => {
        const currentYear = getCurrentFinancialYear();
        const financialYears = [];

        for (let i = 0; i < 5; i++) {
            const startYear = currentYear - i;
            const endYear = startYear + 1;
            financialYears.push({
                value: `${startYear + 1}`,
                label: `${startYear + 1}`,
            });
        }
        return financialYears;
    };
    const yearoptions = generateFinancialYearsArray();
    const currentDate = new Date();
    const user = useCurrentUser();
    const options = [
        { value: "1", label: "CENTERAL1" },
        { value: "2", label: "NORTH 3" },
        { value: "3", label: "NORTH 5" },
        { value: "4", label: "WEST 4" },
    ];


    const monthsArray = [
        { label: "Jan", value: 1 },
        { label: "Feb", value: 2 },
        { label: "Mar", value: 3 },
        { label: "Apr", value: 4 },
        { label: "May", value: 5 },
        { label: "Jun", value: 6 },
        { label: "Jul", value: 7 },
        { label: "Aug", value: 8 },
        { label: "Sep", value: 9 },
        { label: "Oct", value: 10 },
        { label: "Nov", value: 11 },
        { label: "Dec", value: 12 },
    ];

    const [selectedLocations, setSelectedLocations] = useState([]);
    const [formdata, setFormData] = useState({
        Region: "",
        DepartMent: "",
        SalMnth: currentDate.getMonth() + 1,
        monthTo: currentDate.getMonth() + 2,
        salyear: currentDate.getFullYear(),
        Designation: "",
        DATE_FROM: "",
        DATE_TO: "",

    });
    const [locationData, setLocationData] = useState([]);


    const designationOptions = [
        { value: "SR. RELATIONSHIP MANAGER", label: "SR. RELATIONSHIP MANAGER" },
        { value: "RELATIONSHIP MANAGER", label: "RELATIONSHIP MANAGER" },
        { value: "POC DSE", label: "POC DSE" },
        { value: "POC TEAM LEADER", label: "POC TEAM LEADER" },
        { value: "EVALUATER", label: "EVALUATER" },
    ];


    useEffect(() => {
        RegionWiseLocation()
    }, [formdata?.Region])
    const RegionWiseLocation = async () => {
        try {
            let regionCode = formdata?.Region;

            // Convert to array if it's a comma-separated string
            if (typeof regionCode === "string") {
                regionCode = regionCode.split(",").map(Number); // ["1","2"] → [1,2]
            }

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/ars/getLocationByRegion`,
                { regionCode },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "result");
            setLocationData(result.data.Location_Data || []);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };





    const handleFullSalaryDownload = async () => {
        if (!formdata?.Region || selectedLocations.length === 0 || !formdata?.Region) {
            showSideAlert("Please select Department, Region, Month, Year, and at least one Location.", "warning");
            return;
        }
        setisClicked(true);
        try {
            const postData = {
                // salyear: formdata.salyear,
                // SalMnth: formdata.SalMnth,
                location: selectedLocations, // e.g., "1,2,3"
                Region: Array.isArray(formdata.Region)
                    ? formdata.Region.map(Number)
                    : formdata.Region.split(',').map(Number),
                Designation: Array.isArray(formdata.Designation)
                    ? formdata.Designation.map(d => d.value)  // <-- send only values
                    : formdata.Designation,
                DATE_FROM: formdata.DATE_FROM,
                DATE_TO: formdata.DATE_TO,

            };



            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/hrmsreport/getPerformanceSummary`, // <- update with actual route
                postData,
                {
                    responseType: "blob",
                    headers: {
                        "Content-Type": "application/json",
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            const blob = new Blob([response.data], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            });
            if (blob.size === 0) {
                showSideAlert("No data available for the selected filters.", "warning");
                return;
            }


            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            const fileName = `Performance_Report_${formdata.salyear}_${formdata.SalMnth}.xlsx`;
            link.setAttribute("download", fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();

            showSideAlert("  Performance Report downloaded successfully.", "success");
            window.location.reload()
        } catch (error) {
              const errormessage  = error.response.data.Message 
            console.error("Download failed:", error);
            showSideAlert(`Failed to download  Performance Report.${errormessage}`, "error");
          
        } finally {
            setisClicked(false);
        }
    };





    const handleCheckboxChange = (name: any) => {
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


    const [regionOption, setRegionOption] = useState([])
    const [departOption, setDepartOption] = useState([])
    const fetchRegionData = async () => {
        try {
            const result = await axios.get(
                `${process.env.NEXT_PUBLIC_URL}/ars/getRegion`,

                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setRegionOption(result.data.Region_Data || []);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };


    useEffect(() => {
        fetchRegionData()
        fetchDepartData()
    }, [])



    const fetchDepartData = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/hrmsreport/getdepartMent`,
                {},
                {
                    headers: {
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            setDepartOption(result.data.Result || []);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };







    // add new 

    const [message, setmessage] = useState({
        Inserted: '',
        NonInserted: '',
        Total: ''
    })

    const getRowCount = (file, callback) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const data = new Uint8Array(event.target.result);
            const workbook = XLSX.read(data, { type: 'array' });

            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });

            callback(json.length);
        };

        reader.readAsArrayBuffer(file);
    };

    const [excelfile, setFile] = useState();
    const [getcount, setGetcount] = useState(0);
    let fileInputRef = useRef(null);


    const showdata = async () => {
        try {
            window.location.href = `${process.env.NEXT_PUBLIC_URL}/hrmsreport/importPerFormanceSample?compcode=${user?.Comp_Code}`;
        } catch (error) {
            console.error("Error occurred while making the get request:", error);
        }
    };


    const handleChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const extension = file.name.split(".").pop().toLowerCase();
            if (extension === "xlsx" || extension === "xls") {
                setFile(file);
                getRowCount(file, setGetcount);
            } else {
                showSideAlert("Please select a valid Excel file.", "error");
                setFile(null);
                fileInputRef.current.value = "";
                setGetcount(0);
            }
        }
    };





    const validateHeaders = async (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: "array" });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const json = XLSX.utils.sheet_to_json(sheet, { header: 1 });
                const headers = json[0];

                const expectedHeaders = [
                    "EMPCODE",
                    "TARGET",
                    "MONTH",
                    "YEAR",
                    "LOCATION"
                ];

                const headersMatch =
                    expectedHeaders.length === headers.length &&
                    expectedHeaders.every((h, i) => h === headers[i]);

                if (!headersMatch) showSideAlert("Excel headers do not match the expected format.");
                else resolve(true);
                setisClicked(false);
            };
            reader.readAsArrayBuffer(file);
        });
    };



    const handleButtonClick = async () => {
        try {
            await validateHeaders(excelfile);
            setisClicked(true);
            const formData = new FormData();
            formData.append("excel", excelfile, excelfile.name);
            formData.append("user", user?.name);
            formData.append("branch", user?.branch);

            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/hrmsreport/importTargetData`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data", // Set the content type for Excel files
                        compcode: user?.Comp_Code, name: user?.name,
                    },
                }
            );
            console.log(response.data, "response.dtaaaa")
            const { Type, Message, File, FileName, Inserted, NonInserted, Total } = response.data;
            setmessage({
                Inserted: Inserted,
                NonInserted: NonInserted,
                Total: Total
            })
            showSideAlert(Message, Type);

            console.log(response, "response");
            const binaryData = atob(File); // Decode Base64
            const uint8Array = new Uint8Array(binaryData.length);
            for (let i = 0; i < binaryData.length; i++) {
                uint8Array[i] = binaryData.charCodeAt(i);
            }
            const blob = new Blob([uint8Array], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });

            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = FileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link)
            setisClicked(false);
        } catch (error) {
            showSideAlert(
                error?.response?.data?.Message || "Error! Invalid Format",
                "error"
            );
            setisClicked(false);
            console.error("Error uploading file:", error);
        }
    };







    return (



        <div>


            <div>
                <div className="col-span-12 gap-2 rounded-xl">
                    <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="col-span-12">
                                <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                                    <div className="flex items-center justify-between py-1">
                                        {/* Left: Icon + Title */}
                                        <div className="flex items-center gap-2">
                                            <FaUsers size={28} className="mt-1" title="Payroll" />
                                            <h1 className="text-lg md:text-lg lg:text-xl">Performance Report</h1>
                                        </div>


                                    </div>
                                </div>

                            </div>
                            <div className="flex gap-x-2">

                                <Button variant={"save"} onClick={showdata} >
                                    Download Sample
                                </Button>

                                <Button
                                    variant={"print"}
                                    onClick={() => window.history.back()}
                                >
                                    Back
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div className="p-3 dark:bg-primary dark:bg-opacity-10 rounded-xl">
                        <div className="flex gap-4">
                            <input
                                type="file"
                                className="lg:w-1/4 md:w-1/2 flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                accept=".xlsx, .xls"
                                onChange={handleChange}
                                ref={fileInputRef}
                            />
                            <Button variant={"save"} onClick={handleButtonClick}>
                                Import
                            </Button>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row md:items-center gap-0 mt-0">
                    <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4">
                        Total Rows :- {message?.Total}
                    </div>

                    <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-save">
                        Imported Rows :- {message.Inserted}
                    </div>
                    <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6 font-bold px-4 text-exit">
                        Non-Imported Rows :- {message.NonInserted}
                    </div>
                </div>


            </div>









            <div className="grid grid-cols-12 ">
                <div className="col-span-12  lg:col-span-5 md:col-span-10 sm:col-span-12 rounded-md shadow-md bg-grey/10 dark:bg-primary/10 ml-3">
                    <div className="grid grid-cols-12 p-1 gap-1">



                        {/* Region, Year, Month in One Line */}
                        <div className="col-span-12">
                            <div className="flex flex-wrap gap-2">

                                <div className="w-full md:w-[100%]">
                                    <SelectSearch
                                        title="Region"
                                        handleInputChange={handleInputChange}
                                        name="Region"
                                        options={regionOption}
                                        selectedValue={formdata?.Region}
                                        isSelectAll={true}

                                    />
                                </div>

                                <div className="w-full md:w-[10%]"></div>


                                <div className="w-full md:w-[100%]">
                                    <FselectMulti
                                        title="Designation"              // ✅ Added
                                        handleInputChange={handleInputChange}
                                        name="Designation"
                                        option={designationOptions}
                                        initialValue={formdata?.Designation}
                                        isMulti={true}
                                    />

                                </div>

                                {/* <div className="w-full md:w-[10%]"></div>

                                <div className="w-full md:w-[40%]">
                           


                                    <EselectAll
                                        title={"DepartMent"}
                                        option={departOption}
                                        name={"DepartMent"}
                                        initialValue={formdata?.DepartMent}
                                        isMulti={true}
                                        handleInputChange={handleInputChange}

                                    />




                                </div>
 */}
                                {/* <div className="w-full md:w-[40%]">
                                    <SelectSearch
                                        selectedValue={formdata?.salyear?.toString()}
                                        options={yearoptions}
                                        title={"Year"}
                                        name={"salyear"}
                                        handleInputChange={handleInputChange}

                                    />
                                </div>

                                <div className="w-full md:w-[10%]"></div>

                                <div className="w-full md:w-[40%]">
                                    <FselectMulti
                                        initialValue={formdata?.SalMnth?.toString()}
                                        option={monthsArray}
                                        title={"Month"}
                                        name={"SalMnth"}
                                        handleInputChange={handleInputChange}
                                        isMulti={true}
                                    />

                                </div> */}
                                <div className="w-full md:w-[40%]">
                                    <Ainput
                                        value={formdata.DATE_FROM}
                                        name="DATE_FROM"
                                        type={"date"}
                                        title={"Date From"}
                                        handleInputChange={handleInputChange}

                                    />
                                </div>
                                      <div className="w-full md:w-[10%]"></div>
                                <div className="w-full md:w-[40%]">
                                    <Ainput
                                        value={formdata.DATE_TO}
                                        name="DATE_TO"
                                        type={"date"}
                                        title={"Date To"}
                                        handleInputChange={handleInputChange}

                                    />
                                </div>

                            </div>
                        </div>


                        <div className="col-span-12 mt-2 ">
                            <div className="border rounded p-2 bg-white">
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
                        <div className="col-span-12 mt-2 flex justify-center gap-x-2">
                            <Button
                                variant={"save"}
                                type="submit"
                                onClick={handleFullSalaryDownload}
                                className="px-8 min-w-[180px] flex justify-center items-center"
                            >
                                <FiDownload className="text-lg mr-2" />

                            </Button>
                        </div>

                    </div>
                </div>

            </div>
            <HashloaderComponent isLoading={isClicked} />
        </div>
    );
}

