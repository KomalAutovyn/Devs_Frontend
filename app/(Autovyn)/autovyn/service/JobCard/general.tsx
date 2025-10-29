"use client"

import Ainput from "@/components/atoms/Input";
import { useFormData } from "./Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import AinputDate from "@/components/atoms/dateInput";
import { Checkbox } from "antd";
import axios from "axios";
import CustomDatePicker from "./DateInput";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";



export default function General() {

    const { formData, setFormData } = useFormData();
    const user = useCurrentUser();
    const [tabledata, setTabledata] = useState([]);
    const [isLoading, setIsLoading] = useState(false);


    function showSideAlert(message: any, type: any) {
        // Show a toast notification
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


    useEffect(() => {
        const partAmount = parseFloat(formData?.PartAmount || 0);
        const labourAmount = parseFloat(formData?.LabourAmount || 0);
        const deputationChrg = parseFloat(formData?.DeputationChrg || 0);
        const ojwCharges = parseFloat(formData?.OJWCharges || 0);
        const serviceTexCharg = parseFloat(formData?.ServiceTexCharg || 0);

        const total = partAmount + labourAmount + deputationChrg + ojwCharges + serviceTexCharg;

        setFormData(prevData => ({
            ...prevData,
            InvoiceTotal: total.toFixed(2),
            PartAmount:formData?.Total_Amount
        }));
    }, [
        formData?.PartAmount,
        formData?.LabourAmount,
        formData?.DeputationChrg,
        formData?.OJWCharges,
        formData?.ServiceTexCharg,
        formData?.InvoiceTotal,
        formData?.Total_Amount        
    ]);




    const handleInputChange = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (value === "" || isNaN(Number(value))) {
            handleInputChange(name, ""); // or "0.00" if you prefer
            return;
        }
        let formattedValue = parseFloat(value).toFixed(2);
        handleInputChange(name, formattedValue);
    };

    const CustomCheckbox = ({ id, label }: { id: string; label: string }) => {
        const handleCheckboxChange = () => {
            const newValue = !formData[id];
            handleInputChange(id, newValue);

            if (id === "EW") {
                if (newValue) {
                    // Set current date and time
                    const now = new Date();
                    const currentDate = now.toISOString().split("T")[0]; // YYYY-MM-DD
                    const currentTime = now.toTimeString().slice(0, 5);   // HH:MM
                    handleInputChange("CloseDate", currentDate);
                    handleInputChange("CloseTime", currentTime);
                } else {
                    // Optional: Clear CloseDate and CloseTime when unchecked
                    handleInputChange("CloseDate", "");
                    handleInputChange("CloseTime", "");
                }
            }
        };


        return (
            <label
                htmlFor={id}
                className={`hover:shadow-md w-full cursor-pointer text-center flex justify-between px-2 bg-[#dbeafe] ${formData[id]
                    ? "text-[#1e40af] dark:bg-[#dbeafe]"
                    : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                    } h-8 mt-2 flex items-center rounded shadow-sm shadow-dark font-medium`}
            >
                <Checkbox
                    id={id}
                    checked={!!formData[id]}
                    className="mr-2"
                    name={id}
                    onChange={handleCheckboxChange}
                />
                {label}
            </label>
        );
    };








    useEffect(() => {
        fetchInvoiceData();
    }, []);

    const fetchInvoiceData = async () => {

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/ViewInvoiceData`,
                {
                    Loc_Code: user?.branch,

                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );

            console.log(result, "ViewInvoiceData");

            setTabledata(result?.data?.data || []);
            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching chassis details.";
            showSideAlert(errMessage, "error");
        } finally {

            setIsLoading(false);
        }
    };








    return (
        <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
            <div className="col-span-12 md:col-span-12 lg:col-span-6">
                <div className="grid grid-cols-12 p-1 gap-1 pt-4 px-2 py-2">
                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 text-right"
                            title={"Part Amount"}
                            type={"number"}
                            name={"PartAmount"}
                            value={formData?.PartAmount}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                            readOnly
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 text-right"
                            title={"Labour Amount"}
                            type={"number"}
                            name={"LabourAmount"}
                            value={formData?.LabourAmount}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                            readOnly
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 text-right"
                            title={"Deputation Charges"}
                            type={"number"}
                            name={"DeputationChrg"}
                            value={formData?.DeputationChrg}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                            readOnly
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 text-right"
                            title={"OJW Charges"}
                            type={"number"}
                            name={"OJWCharges"}
                            value={formData?.OJWCharges}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                            readOnly
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 text-right"
                            title={"Service Tax Charges"}
                            type={"number"}
                            name={"ServiceTexCharg"}
                            value={formData?.ServiceTexCharg}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                            readOnly
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 text-right"
                            title={"Invoice Total"}
                            type={"number"}
                            name={"InvoiceTotal"}
                            value={formData?.InvoiceTotal}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                            readOnly
                        />
                    </div>

                    <div className="col-span-12 md:col-span-12 mt-2">
                        <hr className="w-full" />
                    </div>


                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <CustomDatePicker
                            className="h-[25px]"
                            title={"Job Op. Date"}
                            type={"date"}
                            name={"JobOpDate"}
                            value={formData?.JobOpDate}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <CustomDatePicker
                            className="h-[25px]"
                            title={"Promise Date"}
                            type={"date"}
                            name={"PromiseDate"}
                            value={formData?.PromiseDate}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <CustomDatePicker
                            className="h-[25px]"
                            title={"Close Date"}
                            type={"date"}
                            name={"CloseDate"}
                            value={formData?.CloseDate}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 "
                            title={"Job Op. Time"}
                            type={"time"}
                            name={"JobOpTime"}
                            value={formData?.JobOpTime}
                            handleInputChange={handleInputChange}

                        />
                    </div>


                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 "
                            title={"Promise Time"}
                            type={"time"}
                            name={"PromiseTime"}
                            value={formData?.PromiseTime}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <Ainput
                            className="h-6 "
                            title={"Close Time"}
                            type="time"
                            name={"CloseTime"}
                            value={formData?.CloseTime}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-4  md:col-span-4 lg:col-span-4">
                        <CustomCheckbox id="EW" label="TICK TO CLOSE JOBCARD" />
                    </div>
                </div>
            </div>

            <div className="col-span-12 md:col-span-12 lg:col-span-6">

                <div className="col-span-12 mt-2 ">
                    <p className="uppercase">Job History Data</p>
                    <div className="relative max-h-[230px] overflow-y-auto rounded-lg border border-gray-200 ">
                        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                            <thead className="sticky top-0 z-0  text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-300 border-b bg-white dark:bg-input">
                                <tr>
                                    <th scope="col" className="px-6 py-2">SR. No</th>
                                    <th scope="col" className="px-6 py-2">Job No</th>
                                    <th scope="col" className="px-6 py-2">Job Date</th>
                                    <th scope="col" className="px-6 py-2">Service Type</th>
                                    <th scope="col" className="px-6 py-2">Bill No</th>
                                    <th scope="col" className="px-6 py-2 text-right">Bill Amt</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tabledata.length === 0 ? (
                                    <tr className="bg-white dark:bg-input border-b dark:bg-gray-800 dark:border-gray-700">
                                        <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                                            No job history data available.
                                        </td>
                                    </tr>
                                ) : (
                                    tabledata.map((item, index) => (
                                        <tr
                                            key={index}
                                            className="dark:bg-input border-b dark:bg-gray-800 dark:border-gray-700"
                                        >
                                            <td className="px-6 py-2">{index + 1}</td>
                                            <td className="px-6 py-2">{item?.INV_No || "-"}</td>
                                            <td className="px-6 py-2">
                                                {item?.INV_Date
                                                    ? new Date(item.INV_Date).toLocaleDateString("en-GB") // dd/mm/yyyy
                                                    : "-"}
                                            </td>
                                            <td className="px-6 py-2">{item?.srv_type}</td>
                                            <td className="px-6 py-2">{item?.Bill_Id || "-"}</td>
                                            <td className="px-6 py-2 text-right">₹{parseFloat(item?.BILL_AMT || 0).toFixed(2)}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    )
}