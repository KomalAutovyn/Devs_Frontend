"use client";
import React, { createContext, useEffect, useState } from 'react';

import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useSearchParams } from "next/navigation";
import HashloaderComponent from '@/components/Templates/hashloader';
import { useRouter } from "next/navigation";
import { FaTools, FaUserCog } from 'react-icons/fa';
import CustomDatePicker from '../DateInput';

export default function GeneralInformation() {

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
    const [isLoading, setIsLoading] = useState(false);

    const searchParams = useSearchParams();
    const Labr_Code = searchParams.get("Labr_Code");
    const router = useRouter()

    const [formData, setFormData] = useState({
        labourCode: "",
        labourName: "",
        labourCategory: "",
        classifi: "",
        modelVar: "",
        prodType: "",
        labourRate: "",
        // otherInfo: "",
        labourTime: "",
        warrantyRate: "",
        purchaseRate: "",
        priceChangeOn: "",
        mechShare: "",
        expiryDate: "",
        salePostingAC: "",
        warrantyPostingAccount: "",
    });
    const labourCategory = [
        { label: "In Side Labour", value: "1" },
        { label: "Out Side Labour", value: "2" },
    ];

    const [productTypeOptions, setProductTypeOptions] = useState([]);
    const [modelVariantOptions, setModelVariantOptions] = useState([]);
    const [classificationOptions, setClassificationOptions] = useState([]);
    const [SalePostingAccounts, setSalePostingAccounts] = useState([]);
    const [WarrantyPostingAccounts, setWarrantyPostingAccounts] = useState([]);


    useEffect(() => {
        DropDownData();
    }, []);

    const DropDownData = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getDropdownOptions`,
                {
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "getDropdownOptions");

            setProductTypeOptions(
                (result.data.data?.ProductTypes || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setModelVariantOptions(
                (result.data.data?.ModelVariants || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setClassificationOptions(
                (result.data.data?.Classifications || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setSalePostingAccounts(
                (result.data.data?.SalePostingAccounts || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setWarrantyPostingAccounts(
                (result.data.data?.WarrantyPostingAccounts || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );


        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };



    const SaveLabourData = async () => {

        console.log("formData", formData);
      
        if (!formData.labourCode) {
            showSideAlert("Labour Code is required.", "error");
            return;
        }

        if (!formData.labourName) {
            showSideAlert("Labour Name is required.", "error");
            return;
        }

        if (!formData.labourCategory) {
            showSideAlert("Labour Category is required.", "error");
            return;
        }

        //  if (!formData.salePostingAC) {
        //     showSideAlert("Sale Posting A/c is required.", "error");
        //     return;
        // }
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/SaveLabourData `,
                { ...formData, Loc_Code: user?.branch },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "SaveLabourData ");
            showSideAlert("Labour Master saved successfully.", "success");
            setFormData({})
            setIsLoading(false);

        } catch (error) {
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


    const UpdateLabourData = async () => {
        console.log("formData", formData);
        if (!formData.labourCode) {
            showSideAlert("Labour Code is required.", "error");
            return;
        }

        if (!formData.labourName) {
            showSideAlert("Labour Name is required.", "error");
            return;
        }

        if (!formData.labourCategory) {
            showSideAlert("Labour Category is required.", "error");
            return;
        }

        //  if (!formData.salePostingAC) {
        //     showSideAlert("Sale Posting A/c is required.", "error");
        //     return;
        // }
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/UpdateLabourData `,
                { ...formData, Loc_Code: user?.branch },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "UpdateLabourData ");
            showSideAlert("Labour Master Update successfully.", "success");
            router.push(`/autovyn/service/PartMaster/LabourMasterView`);
            setIsLoading(false);

        } catch (error) {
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


    const toInputDateFormat = (dateStr: string) => {
        if (!dateStr) return "";

        // Replace / with - if needed
        const cleanDateStr = dateStr.replaceAll("/", "-");

        const date = new Date(cleanDateStr);

        if (isNaN(date.getTime())) return ""; // invalid date check

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`; // yyyy-mm-dd
    };


    useEffect(() => {
        if (Labr_Code) {
            GetLabourByCode()
        }
    }, [Labr_Code])

    const GetLabourByCode = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetLabourByCode`,
                {
                    Labr_Code: Labr_Code
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "GetLabourByCode");
            showSideAlert("Data Fetch successfully.", "success");
            const data = result?.data?.data
            console.log(data, "data")
            setFormData((prev) => ({
                ...prev,
                ...result?.data?.data,
                priceChangeOn: toInputDateFormat(result?.data?.data?.priceChangeOn),
                expiryDate: toInputDateFormat(result?.data?.data?.expiryDate),
            }));

            setIsLoading(false);

        } catch (error) {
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

    const handleInputChange = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const { name, value } = e.target;
    //     let formattedValue = parseFloat(value).toFixed(2);
    //     handleInputChange(name, formattedValue);
    // };


      const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (value === "" || isNaN(Number(value))) {
            handleInputChange(name, "");
            return;
        }
        const formattedValue = Number(value).toFixed(2);
        handleInputChange(name, formattedValue);
    };


    return (
        <div className='animate-pulse-1s'>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                    <h1 className="font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase flex gap-x-3">
                        <FaTools size={30} className="" title="Service" />
                        Labour Master
                    </h1>
                    <div className="flex  flex-wrap gap-x-2">
                        {!Labr_Code && (
                            <Button className="ml-1" variant={"save"} onClick={SaveLabourData}>
                                Save
                            </Button>
                        )}
                        {Labr_Code && (
                            <Button className="ml-1" variant={"update"} onClick={UpdateLabourData}>
                                Update
                            </Button>
                        )}
                        <Button className="ml-1" variant={"print"} onClick={() => history?.back()}>Back</Button>
                    </div>
                </div>
            </div>

            <div className="relative border border-dark dark:border-white rounded mt-4">
                <div className="absolute -mt-3 left-4 bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                    General Information
                </div>
                <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-2 px-2 py-4">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=""
                            title={"Labour Code"}
                            type="text"
                            name={"labourCode"}
                            value={formData.labourCode}
                            handleInputChange={handleInputChange}
                            disabled={Labr_Code}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=""
                            title={"Labour Name"}
                            type="text"
                            name={"labourName"}
                            value={formData.labourName}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Eselect
                            className="h-9"
                            title={"Labour Category"}
                            option={labourCategory || []}
                            name={"labourCategory"}
                            initialValue={formData.labourCategory}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Eselect
                            className="h-9"
                            title={"Classification"}
                            option={classificationOptions || []}
                            name={"classifi"}
                            initialValue={formData.classifi}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Eselect
                            className="h-9"
                            title={"Model Variant"}
                            option={modelVariantOptions || []}
                            name={"modelVar"}
                            initialValue={formData.modelVar}
                            handleInputChange={handleInputChange}
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Eselect
                            className="h-9"
                            title={"Product Type"}
                            option={productTypeOptions || []}
                            name={"prodType"}
                            initialValue={formData.prodType}
                            handleInputChange={handleInputChange}
                        />
                    </div>
                </div>
            </div>

            <div className="relative border border-dark dark:border-white rounded mt-4">
                <div className="absolute -mt-3 left-4 bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                    Prices
                </div>
                <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-2 px-2 py-4">
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=" text-right"
                            title="Labour Rate"
                            type="number"
                            name="labourRate"
                            value={formData.labourRate}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=" "
                            title="Labour Time"
                            type="number"
                            name="labourTime"
                            value={formData.labourTime}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=" text-right"
                            title="Warranty Rate"
                            type="number"
                            name="warrantyRate"
                            value={formData.warrantyRate}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=" text-right"
                            title="Purchase Rate"
                            type="number"
                            name="purchaseRate"
                            value={formData.purchaseRate}
                            handleInputChange={handleInputChange}
                            onBlur={handlePriceBlur}
                        // redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=""
                            title="Price Changed ON"
                            type="date"
                            name="priceChangeOn"
                            value={formData.priceChangeOn}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=" text-right"
                            title="Mech. Share %"
                            type="number"
                            name="mechShare"
                            value={formData.mechShare}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Ainput
                            className=""
                            title="Expiry Date"
                            type="date"
                            name="expiryDate"
                            value={formData.expiryDate}
                            handleInputChange={handleInputChange}
                         
                        />

                       
                    </div>

                    {/* <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Eselect
                            className="h-9"
                            title="Sale Posting A/c"
                            option={SalePostingAccounts || []}
                            name="salePostingAC"
                            initialValue={formData.salePostingAC}
                            handleInputChange={handleInputChange}
                            redlabel="*"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4">
                        <Eselect
                            className="h-9"
                            title="Wrty Posting A/c"
                            option={WarrantyPostingAccounts || []}
                            name="warrantyPostingAccount"
                            initialValue={formData.warrantyPostingAccount}
                            handleInputChange={handleInputChange}
                        // redlabel="*"
                        />
                    </div> */}

                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}