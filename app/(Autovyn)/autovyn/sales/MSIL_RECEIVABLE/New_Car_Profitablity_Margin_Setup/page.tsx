"use client";

import { FaTag, FaTools } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";

export default function New_Car_Protitablity_Margin_Setup() {
    const user = useCurrentUser();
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
    const [isLoading, setIsLoading] = useState(false);
    const [hasData, setHasData] = useState(false);
    const [formData, setFormData] = useState({

        Criteria_EW: "",
        Perc_Amt_EW: "",

        Criteria_CCP: "",
        Perc_Amt_CCP: "",

        Criteria_Insurance: "",
        Perc_Amt_Insurance: "",

        Criteria_Finance: "",
        Perc_Amt_Finance: "",

        Criteria_Accessories: "",
        Perc_Amt_Accessories: "",

        Criteria_Fastag: "",
        Perc_Amt_Fastag: "",

        Criteria_AutoCard: "",
        Perc_Amt_AutoCard: "",

        Criteria_Teflon_Antirust: "",
        Perc_Amt_Teflon_Antirust: "",

        Criteria_RTO: "",
        Perc_Amt_RTO: "",
    });


    const handleInputChange = (name: string, value: string) => {
        // Check if it's a Perc_Amt field and Criteria is Percentage (1)
        if (name.startsWith("Perc_Amt_") && formData[`Criteria_${name.split("_")[2]}` as keyof typeof formData] === "1") {
            // If Criteria is Percentage, validate that value is not more than 100
            const numValue = Number(value);
            if (!isNaN(numValue) && numValue > 100) {
                showSideAlert("Percentage value cannot exceed 100%", "warning");
                return; // Don't update the value
            }
        }

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };



    const criteriaOptions = [
        { value: "1", label: "Percentage" },
        { value: "2", label: "Amount" },
    ];

    const getTitle = (criteriaValue: string) => {
        if (criteriaValue === "1") return "Percentage";
        if (criteriaValue === "2") return "Amount";
        return "Percentage/Amount"; // Default when no selection
    };

    const saveData = async () => {
        console.log("formData", formData);

        const payload = {

            marginData: [
                { Seq_No: 1, Criteria: formData.Criteria_EW, Perc_Amt: formData.Perc_Amt_EW },
                { Seq_No: 2, Criteria: formData.Criteria_CCP, Perc_Amt: formData.Perc_Amt_CCP },
                { Seq_No: 3, Criteria: formData.Criteria_Insurance, Perc_Amt: formData.Perc_Amt_Insurance },
                { Seq_No: 4, Criteria: formData.Criteria_Finance, Perc_Amt: formData.Perc_Amt_Finance },
                { Seq_No: 5, Criteria: formData.Criteria_Accessories, Perc_Amt: formData.Perc_Amt_Accessories },
                { Seq_No: 6, Criteria: formData.Criteria_Fastag, Perc_Amt: formData.Perc_Amt_Fastag },
                { Seq_No: 7, Criteria: formData.Criteria_AutoCard, Perc_Amt: formData.Perc_Amt_AutoCard },
                { Seq_No: 8, Criteria: formData.Criteria_Teflon_Antirust, Perc_Amt: formData.Perc_Amt_Teflon_Antirust },
                { Seq_No: 9, Criteria: formData.Criteria_RTO, Perc_Amt: formData.Perc_Amt_RTO },
            ].filter(item => item.Criteria && item.Perc_Amt),
            Loc_Code: user?.branch
        };

        console.log("Payload:", payload);


        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/setDataInppcMargin`,
                payload,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "SaveItem");
            showSideAlert("New Car Protitablity Margin Setup saved successfully.", "success");
            ViewApi()
            setIsLoading(false);
        } catch (error: any) {
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Part Master.";

            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };




    const DataUpdate = async () => {
        console.log("formData", formData);

        // Create payload with both formats
        const payload = {
            // Original form data
            // ...formData,
            // Array format
            marginData: [
                { Seq_No: 1, Criteria: formData.Criteria_EW, Perc_Amt: formData.Perc_Amt_EW },
                { Seq_No: 2, Criteria: formData.Criteria_CCP, Perc_Amt: formData.Perc_Amt_CCP },
                { Seq_No: 3, Criteria: formData.Criteria_Insurance, Perc_Amt: formData.Perc_Amt_Insurance },
                { Seq_No: 4, Criteria: formData.Criteria_Finance, Perc_Amt: formData.Perc_Amt_Finance },
                { Seq_No: 5, Criteria: formData.Criteria_Accessories, Perc_Amt: formData.Perc_Amt_Accessories },
                { Seq_No: 6, Criteria: formData.Criteria_Fastag, Perc_Amt: formData.Perc_Amt_Fastag },
                { Seq_No: 7, Criteria: formData.Criteria_AutoCard, Perc_Amt: formData.Perc_Amt_AutoCard },
                { Seq_No: 8, Criteria: formData.Criteria_Teflon_Antirust, Perc_Amt: formData.Perc_Amt_Teflon_Antirust },
                { Seq_No: 9, Criteria: formData.Criteria_RTO, Perc_Amt: formData.Perc_Amt_RTO },
            ].filter(item => item.Criteria && item.Perc_Amt),
            Loc_Code: user?.branch
        };

        console.log("Payloadupdate:", payload);


        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/UpdateDataInppcMargin`,
                payload,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "SaveItem");
            showSideAlert("New Car Protitablity Margin Setup Update successfully.", "success");
            ViewApi()
            setIsLoading(false);
        } catch (error: any) {
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving Part Master.";

            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };


    const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (value === "" || isNaN(Number(value))) {
            handleInputChange(name, "");
            return;
        }
        const formattedValue = Number(value).toFixed(2);
        handleInputChange(name, formattedValue);
    };

    useEffect(() => {
        ViewApi()
    }, [])

    const ViewApi = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getPpcMargin`,
                {
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "getPpcMargin");

            // Set data to form if API call is successful
            if (result.data.success && result.data.data) {
                const apiData = result.data.data;

                const dataExists = apiData.length > 0;
                setHasData(dataExists);
                // Create initial form data object
                const newFormData: any = {
                    Criteria_EW: "",
                    Perc_Amt_EW: "",
                    Criteria_CCP: "",
                    Perc_Amt_CCP: "",
                    Criteria_Insurance: "",
                    Perc_Amt_Insurance: "",
                    Criteria_Finance: "",
                    Perc_Amt_Finance: "",
                    Criteria_Accessories: "",
                    Perc_Amt_Accessories: "",
                    Criteria_Fastag: "",
                    Perc_Amt_Fastag: "",
                    Criteria_AutoCard: "",
                    Perc_Amt_AutoCard: "",
                    Criteria_Teflon_Antirust: "",
                    Perc_Amt_Teflon_Antirust: "",
                    Criteria_RTO: "",
                    Perc_Amt_RTO: "",
                };

                // Map API data to form fields based on Seq_No
                apiData.forEach((item: any) => {
                    switch (item.Seq_No) {
                        case 1: // EW
                            newFormData.Criteria_EW = item.Criteria?.toString();
                            newFormData.Perc_Amt_EW = item.Perc_Amt?.toFixed(2);
                            break;
                        case 2: // CCP
                            newFormData.Criteria_CCP = item.Criteria.toString();
                            newFormData.Perc_Amt_CCP = item.Perc_Amt?.toFixed(2);
                            break;
                        case 3: // Insurance
                            newFormData.Criteria_Insurance = item.Criteria.toString();
                            newFormData.Perc_Amt_Insurance = item.Perc_Amt?.toFixed(2);
                            break;
                        case 4: // Finance
                            newFormData.Criteria_Finance = item.Criteria.toString();
                            newFormData.Perc_Amt_Finance = item.Perc_Amt?.toFixed(2);
                            break;
                        case 5: // Accessories
                            newFormData.Criteria_Accessories = item.Criteria.toString();
                            newFormData.Perc_Amt_Accessories = item.Perc_Amt?.toFixed(2);
                            break;
                        case 6: // Fastag
                            newFormData.Criteria_Fastag = item.Criteria.toString();
                            newFormData.Perc_Amt_Fastag = item.Perc_Amt?.toFixed(2);
                            break;
                        case 7: // AutoCard
                            newFormData.Criteria_AutoCard = item.Criteria.toString();
                            newFormData.Perc_Amt_AutoCard = item.Perc_Amt?.toFixed(2);
                            break;
                        case 8: // Teflon/Antirust
                            newFormData.Criteria_Teflon_Antirust = item.Criteria.toString();
                            newFormData.Perc_Amt_Teflon_Antirust = item.Perc_Amt?.toFixed(2);
                            break;
                        case 9: // RTO
                            newFormData.Criteria_RTO = item.Criteria.toString();
                            newFormData.Perc_Amt_RTO = item.Perc_Amt?.toFixed(2);
                            break;
                        default:
                            break;
                    }
                });

                // Update form data
                setFormData(newFormData);
                console.log("Form data set:", newFormData);
            } else {
                // No data found
                setHasData(false);
            }

            setIsLoading(false);
        } catch (error: any) {
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching data.";

            showSideAlert(errMessage, "error");
            setHasData(false);
        } finally {
            setIsLoading(false);
        }
    };






    return (
        <div className="animate-pulse-1s">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                    <h1 className=" font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase flex gap-x-3">
                        <FaTag size={30} className="" title="Service" />
                        New Car Profitablity Margin Setup
                    </h1>
                    <div className="flex  flex-wrap gap-x-2">
                        {!hasData && (
                            <Button className="ml-1" variant={"save"} onClick={saveData}>
                                Save
                            </Button>
                        )}

                        {/* Show Update button only when data exists */}
                        {hasData && (
                            <Button className="ml-1" variant={"update"} onClick={DataUpdate}>
                                Update
                            </Button>
                        )}
                        <Button className="ml-1" variant={"print"} onClick={() => history?.back()}> Back </Button>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-12 ">
                <div className="col-span-12 md:col-span-3"></div>
                <div className="col-span-12 md:col-span-6">
                    <div className="grid grid-cols-12 shadow rounded dark:bg-primary dark:bg-opacity-10 gap-x-2   p-3">

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On EW</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_EW"
                                value={formData?.Criteria_EW}
                                onChange={(e) => handleInputChange("Criteria_EW", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_EW)}
                                type="number"
                                name="Perc_Amt_EW"
                                value={formData?.Perc_Amt_EW}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On CCP</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_CCP"
                                value={formData?.Criteria_CCP}
                                onChange={(e) => handleInputChange("Criteria_CCP", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_CCP)}
                                type="number"
                                name="Perc_Amt_CCP"
                                value={formData?.Perc_Amt_CCP}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On Insurance</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_Insurance"
                                value={formData?.Criteria_Insurance}
                                onChange={(e) => handleInputChange("Criteria_Insurance", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_Insurance)}
                                type="number"
                                name="Perc_Amt_Insurance"
                                value={formData?.Perc_Amt_Insurance}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On Finance</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_Finance"
                                value={formData?.Criteria_Finance}
                                onChange={(e) => handleInputChange("Criteria_Finance", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_Finance)}
                                type="number"
                                name="Perc_Amt_Finance"
                                value={formData?.Perc_Amt_Finance}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On Accessories</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_Accessories"
                                value={formData?.Criteria_Accessories}
                                onChange={(e) => handleInputChange("Criteria_Accessories", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_Accessories)}
                                type="number"
                                name="Perc_Amt_Accessories"
                                value={formData?.Perc_Amt_Accessories}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On Fastag</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_Fastag"
                                value={formData?.Criteria_Fastag}
                                onChange={(e) => handleInputChange("Criteria_Fastag", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_Fastag)}
                                type="number"
                                name="Perc_Amt_Fastag"
                                value={formData?.Perc_Amt_Fastag}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On AutoCard</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_AutoCard"
                                value={formData?.Criteria_AutoCard}
                                onChange={(e) => handleInputChange("Criteria_AutoCard", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_AutoCard)}
                                type="number"
                                name="Perc_Amt_AutoCard"
                                value={formData?.Perc_Amt_AutoCard}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On Teflon / Antirust</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_Teflon_Antirust"
                                value={formData?.Criteria_Teflon_Antirust}
                                onChange={(e) => handleInputChange("Criteria_Teflon_Antirust", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-8 text-right"
                                title={getTitle(formData.Criteria_Teflon_Antirust)}
                                type="number"
                                name="Perc_Amt_Teflon_Antirust"
                                value={formData?.Perc_Amt_Teflon_Antirust}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>




                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <label className="block text-sm font-medium mb-1">Margin On RTO</label>
                            <select
                                className="h-8 flex  w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                name="Criteria_RTO"
                                value={formData?.Criteria_RTO}
                                onChange={(e) => handleInputChange("Criteria_RTO", e.target.value)}
                            >
                                <option value="">Select Option</option>
                                {criteriaOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                            <Ainput
                                className="h-7 text-right"
                                title={getTitle(formData.Criteria_RTO)}
                                type="number"
                                name="Perc_Amt_RTO"
                                value={formData?.Perc_Amt_RTO}
                                handleInputChange={handleInputChange}
                                onBlur={handlePriceBlur}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}