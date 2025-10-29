"use client"

import { useState, useEffect, useRef } from "react";

import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import AinputDate from "@/components/atoms/dateInput";
import { LuRefreshCcwDot } from "react-icons/lu";
import Ainput from "@/components/atoms/Input";
import Eselect from "@/components/atoms/Eselect";
import { useRouter, useSearchParams } from "next/navigation";
import { useFormData } from "../Context/FormDataContext";
import { FaTools } from "react-icons/fa";

import { useReactToPrint } from "react-to-print";
import RequisitionPrint from "./ReqPrint";
import InventorySelect1 from "../inventorySelect";





export default function PartRequisitionSlip() {
    const user = useCurrentUser();
    const router = useRouter()
    const searchParams = useSearchParams();
    const Tran_Id = searchParams.get("t3ht");
    const safeDecode = (value: string | null) => {
        try {
            if (!value) return null;
            return atob(value);
        } catch (e) {
            console.error("Invalid base64 in t3ht param:", value, e);
            return null;
        }
    };

    const Tran_Id1 = safeDecode(Tran_Id);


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

    const { formData, setFormData } = useFormData();
    const [BookNameOpstion, setBookNameOpstion] = useState([])
    const [PartTableData, setPartTableData] = useState([
        {
            Part_No: "",
            Part_Description: "",
            P_W_F_A: "P",
            D_Qty: "",
            I_Qty: "",
            Part_Rate: "",
            Part_Amount: "",
            Isu_Date: "",
            Rtn_Qty: "",
            MRP_Price: "",
        }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [VehicleModelOps, setVehicleModelOps] = useState([])
    const [isClicked1, setIsClicked1] = useState(false);
    const [isClicked2, setIsClicked2] = useState(false);
    const [isClicked3, setIsClicked3] = useState(false);
    // const [PartrData, setPartData] = useState([]);
    // const [PartDesc, setPartDesc] = useState([])
    const [printTrigger, setPrintTrigger] = useState(false);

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

            setVehicleModelOps(
                (result.data.data?.ModelVariants || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            const firstBookType = result.data.data?.MEMO?.[0];
            if (firstBookType) {
                setFormData((prev) => ({
                    ...prev,
                    Req_Register: String(firstBookType.value), // default select first option
                }));
            }


            setBookNameOpstion(
                (result.data.data?.MEMO || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            // setPartData(
            //     (result.data.data?.Part || []).map((item: any) => ({
            //         label: item.label,
            //         value: String(item.value), // convert to string
            //     }))
            // );

            // setPartDesc(
            //     (result.data.data?.Part1 || []).map((item: any) => ({
            //         label: item.label,
            //         value: String(item.value), // convert to string
            //     }))
            // );



        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const dropdownOptions = {
        P_W_F_A: [
            { value: "P", label: "P" },
            { value: "W", label: "W" },
            { value: "F", label: "F" },
            { value: "A", label: "A" },
        ],
    };

    const handleTableDataChange = (updatedData) => {
        console.log(updatedData, "updatessssssss")
        setPartTableData(updatedData);
        setFormData(prev => ({
            ...prev,
            PartRequisitionSlip: updatedData
        }));
    };





    useEffect(() => {
        if (formData?.PartRequisitionSlip && Array.isArray(formData.PartRequisitionSlip)) {
            const dataWithSerial = formData.PartRequisitionSlip.map((item, index) => ({
                ...item,
                SrNo: index + 1  // Add serial number
            }));
            setPartTableData(dataWithSerial);
        }
    }, [formData?.PartRequisitionSlip]);









    const validateQuantity = (index: number, name: string, value: string) => {
        const updatedTableData = [...PartTableData];
        const currentRow = updatedTableData[index];

        // Convert values to numbers
        const numValue = parseFloat(value) || 0;
        const dQty = parseFloat(currentRow.D_Qty) || 0;
        const iQty = parseFloat(currentRow.I_Qty) || 0;

        if (name === "I_Qty") {
            if (numValue > dQty) {
                showSideAlert("Issue quantity cannot be greater than demand quantity", "error");
                return false;
            }
        }

        if (name === "Rtn_Qty") {
            if (numValue > iQty) {
                showSideAlert("Return quantity cannot be greater than issue quantity", "error");
                return false;
            }
        }

        return true;
    };


    const isPartNumberDuplicate = (partNo: string, currentIndex: number): boolean => {
        return PartTableData.some((row, index) =>
            index !== currentIndex && row.Part_No === partNo
        );
    };

    const isPartDescriptionDuplicate = (partDesc: string, currentIndex: number): boolean => {
        return PartTableData.some((row, index) =>
            index !== currentIndex && row.Part_Description === partDesc
        );
    };




    const handleInputChange = (index: number, name: string, value: string) => {

        if (name === "Part_No" && value) {
            if (isPartNumberDuplicate(value, index)) {
                showSideAlert("This part number already exists in the requisition", "error");
                return; // Don't proceed with the change
            }

            // If not a duplicate, fetch details
            FetchPartDetails(value, "", index);
        }

        if (name === "Part_Description" && value) {
            // Check if Description already exists in requisition
            if (isPartDescriptionDuplicate(value, index)) {
                showSideAlert("This Part Description already exists in the requisition", "error");
                return; // Don't proceed with the change
            }

            // Fetch part data when Description is selected
            FetchPartDetails("", value, index);
        }

        // Skip validation for Part_No and Part_Description as they trigger the fetch
        if (!["Part_No", "Part_Description"].includes(name) && !validateQuantity(index, name, value)) {
            return;
        }

        const updatedTableData = [...PartTableData];
        updatedTableData[index] = {
            ...updatedTableData[index],
            [name]: value
        };

        // If Part_No changed, fetch details
        if (name === "Part_No" && value) {
            FetchPartDetails(value, "", index);
        }

        // If Part_Description changed, fetch details
        if (name === "Part_Description" && value) {
            FetchPartDetails("", value, index);
        }

        // Calculate amounts when relevant fields change
        if (["I_Qty", "Part_Rate", "Rtn_Qty"].includes(name)) {
            const iQty = parseFloat(updatedTableData[index].I_Qty) || 0;
            const rtnQty = parseFloat(updatedTableData[index].Rtn_Qty) || 0;
            const partRate = parseFloat(updatedTableData[index].Part_Rate) || 0;

            // Calculate Part_Amount = (I_Qty - Rtn_Qty) * Part_Rate
            updatedTableData[index].Part_Amount = ((iQty - rtnQty) * partRate).toFixed(2);
            console.log(partRate, "Part_Amount")
        }

        // When Part_Rate changes, calculate MRP_Price
        if (name === "Part_Rate" && GST_Rate) {
            const partRate = parseFloat(value) || 0;
            // MRP_Price = Part_Rate + (Part_Rate * GST_Rate / 100)
            const mrpPrice = partRate + (partRate * GST_Rate / 100);
            updatedTableData[index].MRP_Price = mrpPrice.toFixed(2);
            console.log(mrpPrice, "mrpPrice")
        }

        // When MRP_Price changes, calculate Part_Rate (reverse calculation)
        if (name === "MRP_Price" && GST_Rate) {
            const mrpPrice = parseFloat(value) || 0;
            // Part_Rate = MRP_Price / (1 + GST_Rate/100)
            const partRate = mrpPrice / (1 + GST_Rate / 100);
            updatedTableData[index].Part_Rate = partRate.toFixed(2);
            console.log(partRate, "partRate")

            // Recalculate Part_Amount with new Part_Rate
            const iQty = parseFloat(updatedTableData[index].I_Qty) || 0;
            const rtnQty = parseFloat(updatedTableData[index].Rtn_Qty) || 0;
            updatedTableData[index].Part_Amount = ((iQty - rtnQty) * partRate).toFixed(2);
        }

        handleTableDataChange(updatedTableData);
    };



    const [GST_Rate, setGST_Rate] = useState<number | null>(null);


    const FetchPartDetails = async (Part_No: string, Part_Description: string, index: number) => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetPartByNo2`,
                {
                    Item_Code: Part_No,
                    PartDesc: Part_Description,
                    Loc_Code: user?.branch,
                },
                { headers: { compcode: user?.Comp_Code, name: user?.name } }
            );

            const responseData = result?.data?.data;
            console.log(responseData, "GetPartByNo2");

            if (responseData) {
                // decide Part_Description based on what was passed
                let finalPartDesc = responseData.Part_Description;
                let finalPartNo = responseData.Part_No;

                if (Part_No) {
                    // if Part_No was passed, get Part_Description from dropdown function
                    await GetDropDataInPart(finalPartDesc);
                }
                if (Part_Description) {
                    // if Part_No was passed, get Part_Description from dropdown function
                    await GetDropDataInPart(finalPartNo);
                }

                //     setSelectedPartDesc(finalPartDesc);
                //  setSelectedPartData(finalPartNo);
                setGST_Rate(responseData.GST_Rate);

                const updatedTableData = [...PartTableData];
                updatedTableData[index] = {
                    ...updatedTableData[index],
                    Part_No: responseData.Item_Code,
                    Part_Description: responseData.Part_Description,
                    Part_Rate: responseData.Part_Rate,
                    Part_Amount: responseData.Part_Rate,
                    MRP_Price: responseData.MRP_Price,
                };

                handleTableDataChange(updatedTableData);
            }
        } catch (error) {
            setIsLoading(false);
            showSideAlert("Error fetching part details", "error");
        } finally {
            setIsLoading(false);
        }
    };






    const addRow = () => {
        const newRow = {
            SrNo: PartTableData.length + 1,
            Part_No: "",
            Part_Description: "",
            P_W_F_A: "P",
            D_Qty: "1", // Default value 1
            I_Qty: "0", // Default value 0
            Part_Rate: "",
            Part_Amount: "",
            Isu_Date: "",
            Rtn_Qty: "0",
            MRP_Price: "",
        };
        handleTableDataChange([...PartTableData, newRow]);
    };


    const addNewRow = () => {
        const lastRow = PartTableData[PartTableData.length - 1];

        if (!lastRow.Part_No) {
            showSideAlert("Please select Part No before adding a new row", "error");
            return;
        }
        if (!lastRow.P_W_F_A) {
            showSideAlert("Please select P_W_F_A before adding a new row", "error");
            return;
        }
        const newRow = {
            SrNo: PartTableData.length + 1,
            Part_No: "",
            Part_Description: "",
            P_W_F_A: "P",
            D_Qty: "1", // Default value 1
            I_Qty: "0", // Default value 0
            Part_Rate: "",
            Part_Amount: "",
            Isu_Date: "",
            Rtn_Qty: "0",
            MRP_Price: "",
        };
        handleTableDataChange([...PartTableData, newRow]);
        console.log(PartTableData, "parttttt", newRow, "newww")
    };

    const removeRow = (index: number) => {
        const newData = PartTableData.filter((_, i) => i !== index)
            .map((item, idx) => ({
                ...item,
                SrNo: idx + 1  // Re-number remaining items
            }));
        handleTableDataChange(newData);
    };

    const calculateMRPTotal = (tableData) => {
        return tableData.reduce((sum, row) => {
            const price = parseFloat(row.MRP_Price) || 0;
            return sum + price;
        }, 0);
    };


    useEffect(() => {
        if (PartTableData.length > 0) {
            const total = calculateMRPTotal(PartTableData);
            setFormData((prev) => ({
                ...prev,
                PartAmount: total.toFixed(2),
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                PartAmount: "0.00",
            }));
        }
    }, [PartTableData, setFormData]);



    useEffect(() => {
        GetNextrequisition()
    }, [])
    const GetNextrequisition = async () => {

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetNextrequisition`,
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

            console.log(result, "GetNextrequisition")
            const responseData = result?.data;
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                ReqNo: responseData?.jobNo
            }));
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

    const [tranId, setTranId] = useState(null);

    const [flagbyRequisition, setFlagByRequisition] = useState(false);
    const FetchDetailsByJobNoforperforma = async () => {
        if (!formData?.JobNumber) {
            showSideAlert("Please enter the JobNumber ", "error");
            return;
        }
        try {
            setIsClicked2(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/FetchDetailsByJobNoForRequisition`,
                {
                    ...formData,
                    JobNumber: formData?.JobNumber,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "FetchDetailsByJobNoForRequisition")
            const responseData = result?.data?.data?.jobData;
            const apiTranId = responseData?.Tran_Id || responseData?.tran_id || null;

            if (apiTranId) {
                setTranId(apiTranId); // keep separate state
            }
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                Tran_Id: apiTranId,
            }));

            setIsClicked2(false);
            setFlagByRequisition(true);

        } catch (error) {
            setIsClicked1(false);
            setIsLoading(false);
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching chassis details.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsClicked1(false);
            setIsLoading(false);
        }
    };


    const FetchDetailsByEstimateNo = async () => {
        if (!formData?.EstimateNo) {
            showSideAlert("Please enter the EstimateNo ", "error");
            return;
        }
        try {
            setIsClicked2(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/FetchDetailsByEstimateNo`,
                {
                    ...formData,
                    EstimateNumber: formData?.EstimateNo,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "FetchDetailsByEstimateNo")
            const responseData = result?.data?.data;
            setFormData((prev) => ({
                ...prev,
                ...responseData
            }));

            setIsClicked1(false);

        } catch (error) {
            setIsClicked2(false);
            setIsLoading(false);
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching chassis details.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsClicked1(false);
            setIsLoading(false);
        }
    };



    const FetchChassisDetailsForJobEstiate = async () => {
        if (!formData?.JobChassisNo && !formData?.jobRegNo) {
            showSideAlert("Please enter the Chassis Number or Registration Number", "error");
            return;
        }
        try {
            setIsClicked3(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/FetchChassisDetailsForJobEstiate`,  // same api h 
                {
                    ...formData,
                    chassisNo: formData?.JobChassisNo,
                    regNo: formData?.jobRegNo,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "FetchChassisDetailsForJobEstiate")
            const responseData = result?.data?.data[0];
            setFormData((prev) => ({
                ...prev,
                ...responseData
            }));

            setIsClicked3(false);

        } catch (error) {
            setIsClicked3(false);
            setIsLoading(false);
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching chassis details.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsClicked3(false);
            setIsLoading(false);
        }
    };

    const [sourceFlag, setSourceFlag] = useState("save");

    const GetInvoiceByJobNumber = async () => {
        console.log(formData?.JobNumber, "JobNumber");
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetInvoiceByTranId2`,
                {
                    Loc_Code: user?.branch,
                    JobNumber: formData?.JobNumber || "",
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );

            console.log(result, "GetInvoiceByJobNumber response");

            const responseData = result?.data?.data?.formData || {};
            const partEntries = result?.data?.data?.partEntries || [];
            const sourceFlag = result?.data?.data?.sourceFlag || "save";
            setSourceFlag(sourceFlag);

            // 🔹 Transform part entries into your table structure
            let transformedParts = partEntries.map((item, index) => ({
                SR_No: item.SrNo || index + 1,
                Part_No: item.PartNo?.toString() || "",
                Part_Description: item.PartName || "",
                P_W_F_A: item.P_W_F_A || "",
                D_Qty: item.Qty?.toString() || "0",
                I_Qty: "0",
                Part_Rate: item.Taxable ? parseFloat(item.Taxable).toFixed(2) : "0.00",
                Part_Amount: item.NET_AMT ? parseFloat(item.NET_AMT).toFixed(2) : "0.00",
                Isu_Date: item.Issue_Date || "",
                Rtn_Qty: "0",
                MRP_Price: item.MRP || "0.00",
                GST_Rate: item.GST_Rate?.toFixed(2) || "0.00",
                DiscPer: item.DiscPer?.toFixed(2) || "0.00",
                Disc: item.Disc?.toFixed(2) || "0.00",
                Taxable: item.Taxable ? parseFloat(item.Taxable).toFixed(2) : "0.00",
                CGST_Per: item.CGST?.toFixed(2) || "0.00",
                CGST_AMT: item.CGST_AMT?.toFixed(2) || "0.00",
                SGST_Per: item.SGST?.toFixed(2) || "0.00",
                SGST_AMT: item.SGST_AMT?.toFixed(2) || "0.00",
                IGST_Per: item.IGST?.toFixed(2) || "0.00",
                IGST_AMT: item.IGST_AMT?.toFixed(2) || "0.00",
                NET_AMT: item.NET_AMT ? parseFloat(item.NET_AMT).toFixed(2) : "0.00",
            }));

            console.log("📋 Raw transformedParts:", transformedParts);

            // 🔹 Create an array of promises for all part lookups (like in your first API)
            const promises = transformedParts.map(async (item) => {
                console.log(
                    `🔍 Checking row SR_No=${item.SR_No}, Part_No=${item.Part_No}, Part_Description=${item.Part_Description}`
                );

                const updates: any = { ...item };

                const [partRes, descRes] = await Promise.all([
                    item.Part_No ? GetDropDataInPart(item.Part_No, "Part_No") : null,
                    item.Part_Description ? GetDropDataInPart(item.Part_Description, "Part_Description") : null,
                ]);

                if (partRes) {
                    console.log("✅ Part_No fetched options:", partRes.PartData1);
                    updates.Part_NoOptions = partRes.PartData1;
                }
                if (descRes) {
                    console.log("✅ Part_Description fetched options:", descRes.PartDesc1);
                    updates.Part_DescOptions = descRes.PartDesc1;
                }

                return updates;
            });

            // 🔹 Wait for all lookups in parallel
            transformedParts = await Promise.all(promises);

            // 🟢 Update formData
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                JobKmReading: responseData?.Kms || "",
                JobChassisNo: responseData?.ChSrlNo || "",
                JobPartyAddress: responseData?.CustomberAdders || "",
                JobPartyName: responseData?.CustomberName || "",
                JobEngineNo: responseData?.Engine_No || "",
                JobNumber: responseData?.Job_No || "",
                JobPhoneNo: responseData?.Mobile_No || "",
                jobRegNo: responseData?.Regn_No || "",
                JobServiceType: responseData?.ServiceType || "",
                JobVehicleModel: responseData?.VehicleModele?.toString() || "",
                JobInsuComp: responseData?.InsuCo || "",
                sourceFlag,
            }));

            // 🟢 Update Part Table Data with enriched dropdown options
            setPartTableData(transformedParts);

            console.log("📝 Final part data with options:", transformedParts);
        } catch (error) {
            console.error("Error fetching invoice data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching invoice data.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };


    useEffect(() => {
        if (formData?.JobNumber) {
            GetInvoiceByJobNumber();
        }
    }, [formData?.JobNumber]);


    const DataSave = async () => {

        // if (!formData?.Req_Register) {
        //     showSideAlert("Please Select a Req_Register", "warning");
        //     return;
        // }

        console.log(formData, "InsertPurchaseRequest")

        try {

            const dataToSend = {
                ...formData,
                Tran_Id: tranId || formData?.Tran_Id,
                Loc_Code: user?.branch,

            };
            console.log(dataToSend, "InsertPurchaseRequest")

            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/InsertPurchaseRequest`,  // api ka name chang kar diya cashMemo ki

                dataToSend,

                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,

                    },
                }
            );

            console.log(result, "InsertPurchaseRequest")
            // showSideAlert("Data saved successfully.", "success");

            const confirmed = await Swal.fire({
                icon: "success",
                title: `Requisition Slip`,
                text: `Slip Has Been Saved Successfully. Do You Want The PrintOut?`,
                confirmButtonText: "Yes",
                cancelButtonText: "No",
                showCancelButton: true,
            });

            if (confirmed.isConfirmed) {
                setPrintTrigger(true);

            } else {
                window.location.reload();
                setIsLoading(false);
            }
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


    const DataUpdate = async () => {
        // if (!formData?.BookName) {
        //     showSideAlert("Please Select a Book Name", "warning");
        //     return;
        // }


        console.log(formData, "UpdatePurchaseRequest")
        try {
            setIsLoading(true);

            const dataToSend = {
                ...formData,
                EMPCODE: user?.EMPCODE,
                Loc_Code: user?.branch,
                Tran_Id: Tran_Id1,

            };

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/UpdatePurchaseRequest`,  // api ka name chang kar diya 
                dataToSend,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "UpdatePurchaseRequest")
            showSideAlert("Data Update successfully.", "success");
            router.push(`/autovyn/service/JobCard/RequisitionSlipView`);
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


    useEffect(() => {
        if (Tran_Id1) {
            GetPurchaseRequestByTranId();
        }
    }, [Tran_Id1]);



    const GetPurchaseRequestByTranId = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetPurchaseRequestByTranId`,
                {
                    Loc_Code: user?.branch,
                    Tran_Id: Tran_Id1,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log("📦 API full response:", result);

            const responseData = result?.data?.data?.formData || {};
            let PartRequisitionSlip = result?.data?.data?.PartRequisitionSlip || [];

            console.log("📋 PartRequisitionSlip from API:", PartRequisitionSlip);

            // 🔹 Create an array of promises for all part lookups
            const promises = PartRequisitionSlip.map(async (item) => {
                console.log(`🔍 Checking row SrNo=${item.SrNo}, Part_No=${item.Part_No}, Part_Description=${item.Part_Description}`);

                const updates: any = { ...item };

                const [partRes, descRes] = await Promise.all([
                    item.Part_No ? GetDropDataInPart(item.Part_No, "Part_No") : null,
                    item.Part_Description ? GetDropDataInPart(item.Part_Description, "Part_Description") : null
                ]);

                if (partRes) {
                    console.log("✅ Part_No fetched options:", partRes.PartData1);
                    updates.Part_NoOptions = partRes.PartData1;
                }
                if (descRes) {
                    console.log("✅ Part_Description fetched options:", descRes.PartDesc1);
                    updates.Part_DescOptions = descRes.PartDesc1;
                }

                return updates;
            });

            // 🔹 Wait for all lookups to complete in parallel
            PartRequisitionSlip = await Promise.all(promises);

            setFormData(prev => ({
                ...prev,
                ...responseData,
                PartRequisitionSlip
            }));

            console.log("📝 Final formData set with PartRequisitionSlip:", {
                ...responseData,
                PartRequisitionSlip
            });

        } catch (error) {
            console.error("❌ Error fetching purchase request:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching invoice data.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };





    function getCurrentDate(monthsBack = 0) {
        const today = new Date();
        today.setMonth(today.getMonth() - monthsBack);
        const year = today.getFullYear();
        let month: string | number = today.getMonth() + 1;
        let day: string | number = today.getDate();

        if (month < 10) month = "0" + month;
        if (day < 10) day = "0" + day;

        return `${year}-${month}-${day}`; // ✅ format: YYYY-MM-DD
    }

    useEffect(() => {
        const currentDate = getCurrentDate();
        setFormData((prev) => ({
            ...prev,
            Req_Date: prev?.Req_Date || currentDate,
        }));
    }, []);


    const handleInput = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };



    const handlePriceBlur1 = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        let formattedValue = parseFloat(value).toFixed(2);
        handleInput(name, formattedValue);
    };




    const calculateTotalD_Qty = (tableData) => {
        return tableData.reduce((sum, row) => {
            const qty = parseFloat(row.D_Qty) || 0;
            return sum + qty;
        }, 0);
    };

    const calculateTotalI_Qty = (tableData) => {
        return tableData.reduce((sum, row) => {
            const qty = parseFloat(row.I_Qty) || 0;
            return sum + qty;
        }, 0);
    };

    const calculateTotalMRP_Price = (tableData) => {
        return tableData.reduce((sum, row) => {
            const price = parseFloat(row.MRP_Price) || 0;
            return sum + price;
        }, 0);
    };

    // Update the useEffect to handle all totals
    useEffect(() => {
        if (PartTableData.length > 0) {
            const totalD_Qty = calculateTotalD_Qty(PartTableData);
            const totalI_Qty = calculateTotalI_Qty(PartTableData);
            const totalMRP = calculateTotalMRP_Price(PartTableData);

            setFormData((prev) => ({
                ...prev,
                Demand_Qty: totalD_Qty.toFixed(2),
                Issue_Qty: totalI_Qty.toFixed(2),
                Total_Amount: totalMRP.toFixed(2),
                PartAmount: totalMRP.toFixed(2)
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                Demand_Qty: "0.00",
                Issue_Qty: "0.00",
                Total_Amount: "0.00",
                PartAmount: "0.00"
            }));
        }
    }, [PartTableData, setFormData]);



    const componentRefBILLSALE = useRef();
    const Printdata = useReactToPrint({
        content: () => componentRefBILLSALE.current,
    });


    useEffect(() => {
        if (printTrigger) {
            Printdata(); // Trigger print after state is updated
            setPrintTrigger(false); // Reset the trigger
        }
    }, [printTrigger]);


    useEffect(() => {
        setFormData((prev) => ({
            ...prev,
            PartAmount: formData?.Total_Amount,
        }));

    }, [setFormData]);




    const refreshPartRow = (index) => {
        const emptyRow = {
            Part_No: "",
            Part_Description: "",
            P_W_F_A: "",
            D_Qty: "",
            I_Qty: "",
            Part_Rate: "",
            Part_Amount: "",
            Isu_Date: "",
            Rtn_Qty: "",
            MRP_Price: "",
        };

        setPartTableData((prevData) => {
            const newData = [...prevData];
            newData[index] = emptyRow; // reset only that row
            return newData;
        });
    };



    const [PartDesc, setPartDesc] = useState([])
    const [PartrData, setPartData] = useState([])
    const [selectedPartData, setSelectedPartData] = useState(null);
    const [selectedPartDesc, setSelectedPartDesc] = useState(null);



    const GetDropDataInPart = async (searchText: string = "", type = "Part_No") => {
        console.log(searchText, "jjjjjj");
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getPartLabourOptions`,
                {
                    loc_code: user?.branch,
                    search: searchText,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result.data, "getPartDataAndDescJobEstimate");
            const PartData1 = (result.data?.Part || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));




            const PartDesc1 = (result.data?.Part1 || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));
            console.log(PartDesc, "PartDesc")

            setPartData(prevData => {
                const combined = [...prevData, ...PartData1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });

            setPartDesc(prevData => {
                const combined = [...prevData, ...PartDesc1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });






            return { PartData1, PartDesc1 };







        } catch (error) {
            console.error("Error fetching data:", error);
            return { PartData1: [], PartDesc1: [] };

        }
    };








    const handleSearch = (text) => {

        GetDropDataInPart(text).then((data) => {
            // Append new data and remove duplicates
            setPartData(prevData => {
                const combined = [...prevData, ...data.PartData1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });

            setPartDesc(prevData => {
                const combined = [...prevData, ...data.PartDesc1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });
        });
    };






    return (
        <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2 px-2 py-2">


            <div className="col-span-12 rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                    <h1 className="flex gap-x-2 font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                        <FaTools size={30} className="" title="Service" />
                        Requisition Slip
                    </h1>
                    <div className="flex flex-wrap gap-x-2">
                        {sourceFlag === "save" && (
                            <Button className="ml-1" variant={"save"} onClick={DataSave}>
                                Save
                            </Button>
                        )}
                        {sourceFlag === "update" && (
                            <Button className="ml-1" variant={"update"} onClick={DataUpdate}>
                                Update
                            </Button>
                        )}
                        <Button className="ml-1" variant={"print"} onClick={() => history?.back()}>
                            Back
                        </Button>
                    </div>
                </div>
            </div>



            <div className="col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-3">
                <Eselect
                    h={6}
                    className="h-6"
                    title="Register"
                    option={BookNameOpstion || []}
                    name="Req_Register"
                    initialValue={formData?.Req_Register}
                    handleInputChange={handleInput} />
            </div>


            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                <Ainput
                    className="h-6"
                    title={"Requisition No."}
                    type={"number"}
                    name={"ReqNo"}
                    value={formData?.ReqNo}
                    handleInputChange={handleInput}
                    disabled
                />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                <Ainput
                    title="Requisition Date"
                    type="date"
                    name="Req_Date"
                    value={formData?.Req_Date}
                    handleInputChange={handleInput}
                    className="h-[25px]"
                    disabled
                />
            </div>


            <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                <Ainput
                    className="h-6"
                    title="Job Number"
                    type="number"
                    name="JobNumber"
                    value={formData?.JobNumber}
                    handleInputChange={handleInput}
                    disabled={!!formData?.flagRequisition || !!Tran_Id1}
                />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-1 ">
                <div className="bg-primary text-center font-bold text-white h-6 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                    <LuRefreshCcwDot
                        className={`h-4 w-full mt-1 ${isClicked1 ? "animate-spin" : ""}`}
                        onClick={FetchDetailsByJobNoforperforma} />
                </div>
            </div>


            {/* <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                <Ainput
                    className="h-6"
                    title="Estimate No."
                    type="number"
                    name="EstimateNo"
                    value={formData?.EstimateNo}
                    handleInputChange={handleInput}

                />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-1 lg:col-span-1 ">
                <div className="bg-primary text-center font-bold text-white h-6 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                    <LuRefreshCcwDot
                        className={`h-4 w-full mt-1 ${isClicked2 ? "animate-spin" : ""}`}
                        onClick={FetchDetailsByEstimateNo}
                    />
                </div>
            </div> */}

            <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                <Ainput
                    className="h-6"
                    title={"Chassis No"}
                    type={"text"}
                    name={"JobChassisNo"}
                    value={formData?.JobChassisNo}
                    handleInputChange={handleInput}
                />
            </div>


            <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                <Ainput
                    className="h-6"
                    title={"Registration No."}
                    type={"text"}
                    name={"jobRegNo"}
                    value={formData?.jobRegNo}
                    handleInputChange={handleInput} />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-1 ">
                <div className="bg-primary text-center font-bold text-white h-6 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                    <LuRefreshCcwDot
                        className={`h-4 w-full mt-1 ${isClicked3 ? "animate-spin" : ""}`}
                        onClick={FetchChassisDetailsForJobEstiate} />
                </div>
            </div>


            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                <Ainput
                    className="h-6"
                    title={"Engine No."}
                    type={"text"}
                    name={"JobEngineNo"}
                    value={formData?.JobEngineNo}
                    handleInputChange={handleInput}
                />

            </div>


            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                <Eselect
                    h={6}
                    className="h-6"
                    title="Vehicle Model"
                    option={VehicleModelOps || []}
                    name="JobVehicleModel"
                    initialValue={formData?.JobVehicleModel}
                    handleInputChange={handleInput}
                    redlabel="*" />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                <Ainput
                    className="h-6"
                    title={"Phone"}
                    type={"number"}
                    name={"MOBILENO"}
                    value={formData?.MOBILENO}
                    handleInputChange={handleInput}
                    max={10} />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-4">
                <Ainput
                    className="h-6"
                    title={"Customer Name"}
                    type={"text"}
                    name={"CustomberName"}
                    value={formData?.CustomberName}
                    handleInputChange={handleInput} />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-8">
                <Ainput
                    className="h-6"
                    title={"Address"}
                    type={"text"}
                    name={"Performa_Supp_Address"}
                    value={formData?.Performa_Supp_Address}
                    handleInputChange={handleInput} />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                <Ainput
                    className="h-6"
                    title={"Remark"}
                    type={"text"}
                    name={"Req_Remark"}
                    value={formData?.Req_Remark}
                    handleInputChange={handleInput}
                />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                <Ainput
                    className="h-6"
                    title={"Demand Qty"}
                    type={"number"}
                    name={"Demand_Qty"}
                    value={formData?.Demand_Qty}
                    handleInputChange={handleInput}
                    disabled

                />
            </div>

            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                <Ainput
                    className="h-6"
                    title={"Issue Qty"}
                    type={"number"}
                    name={"Issue_Qty"}
                    value={formData?.Issue_Qty}
                    handleInputChange={handleInput}
                    disabled

                />
            </div>


            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                <Ainput
                    className="h-6 text-right"
                    title={"Total Amount"}
                    type={"number"}
                    name={"Total_Amount"}
                    value={formData?.Total_Amount}
                    handleInputChange={handleInput}
                    onBlur={handlePriceBlur1}
                    disabled
                />
            </div>



            <div className="col-span-12 md:col-span-12 mt-1">
                <div className="">
                    <div className="overflow-x-auto h-[400px]">
                        <p className="uppercase text-sm font-bold">Part Entry</p>
                        <table className="min-w-full text-xs shadow-signUp rounded-lg">
                            <thead className="sticky top-0 h-6 bg-tansparent dark:bg-input rounded-lg text-black dark:text-white">
                                <tr>
                                    <th className="py-3 px-4 text-start border border-body-color">SNO.</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Part No</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Part Description</th>
                                    <th className="py-3 px-4 text-start border border-body-color">P/W/F/A</th>
                                    <th className="py-3 px-4 text-start border border-body-color">D.Qty</th>
                                    <th className="py-3 px-4 text-start border border-body-color">I.Qty</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Part Rate</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Amount</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Isu. Date</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Rtn Qty</th>
                                    <th className="py-3 px-4 text-start border border-body-color">MRP Price</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Add</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Refresh</th>
                                    {/* <th className="py-3 px-4 text-start border border-body-color">Remove</th> */}
                                </tr>
                            </thead>
                            <tbody>
                                {PartTableData.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="text-center ">
                                            <Button type="button" onClick={addRow} variant={"update"}>
                                                Add New Item
                                            </Button>
                                        </td>
                                    </tr>
                                )}
                                {PartTableData.map((row, index) => (
                                    <tr key={index} className="bg-white dark:bg-input border-t border-b border-body-color">


                                        <td className="py-1 px-1 border">
                                            <input
                                                type="text"
                                                name="SR.No"
                                                value={index + 1}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-6"
                                                disabled
                                            />
                                        </td>
                                        <td className="py-1 px-1 border">
                                            {/* <Eselect
                                                h={5}
                                                className="h-6 w-40 "
                                                title=""
                                                option={PartrData || []}
                                                name="Part_No"
                                                initialValue={row.Part_No || ""}
                                                handleInputChange={(name, value) => handleInputChange(index, name, value)}

                                            /> */}


                                            <InventorySelect1
                                                title=""
                                                option={PartrData}
                                                name="Part_No"
                                                initialValue={row.Part_No.toString() || ""}
                                                handleInputChange={(name, value) => handleInputChange(index, name, value)}

                                                fetchOptions={async (search) => {
                                                    const data = await GetDropDataInPart(search);

                                                    return data.PartData1 || PartrData;
                                                }}
                                                externalOptions={PartrData || []}
                                                onSearch={handleSearch}
                                            />






                                        </td>

                                        <td className="py-1 px-1 border">
                                            {/* <Eselect
                                                h={5}
                                                className="h-6 w-40 "
                                                title=""
                                                option={PartDesc || []}
                                                name="Part_Description"
                                                initialValue={row.Part_Description || ""}
                                                handleInputChange={(name, value) => handleInputChange(index, name, value)}
                                            /> */}


                                            <InventorySelect1
                                                title=""
                                                option={PartDesc}
                                                name="Part_Description"
                                                initialValue={row.Part_Description || ""}
                                                handleInputChange={(name, value) => handleInputChange(index, name, value)}

                                                fetchOptions={async (search) => {
                                                    const data = await GetDropDataInPart(search);

                                                    return data.PartDesc1 || PartDesc;

                                                }}
                                                externalOptions={PartDesc || []}
                                                onSearch={handleSearch}
                                            />

                                        </td>

                                        {/* P/W/F/A */}
                                        <td className="py-1 px-1 border">
                                            <select
                                                name="P_W_F_A"
                                                value={row.P_W_F_A}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full"
                                            >
                                                <option value="">Select</option>
                                                {dropdownOptions.P_W_F_A.map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>


                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="D_Qty"
                                                value={row.D_Qty}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2  w-full "
                                                min="1"
                                                disabled={Tran_Id1}
                                            />
                                        </td>


                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="I_Qty"
                                                value={row.I_Qty}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2  w-full "
                                                min="0" // Minimum value of 0
                                                max={row.D_Qty}
                                                disabled={!Tran_Id1}
                                            />
                                        </td>


                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Part_Rate"
                                                value={row.Part_Rate}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                // onBlur={(e) => handlePriceBlur(e, index)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full  text-right"

                                            />
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Part_Amount"
                                                value={row.Part_Amount}
                                                // onBlur={(e) => handlePriceBlur(e, index)}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full text-right"
                                            />
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <input
                                                type="date"
                                                name="Isu_Date"
                                                value={row.Isu_Date ? row.Isu_Date.split("T")[0] : ""}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full text-right"
                                            />
                                        </td>


                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Rtn_Qty"
                                                value={row.Rtn_Qty}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full "
                                                min="0" // Minimum value of 0
                                                max={row.I_Qty}
                                                disabled={!Tran_Id1}
                                            />
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="MRP_Price"
                                                value={row.MRP_Price}
                                                // onBlur={(e) => handlePriceBlur(e, index)}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full text-right"
                                            />
                                        </td>

                                        {/* Add Button */}
                                        <td className="py-1 px-1 border">
                                            <Button
                                                type="button"
                                                onClick={addNewRow}
                                                variant={"update"}
                                                className="w-full h-8"
                                            >
                                                Add
                                            </Button>
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <Button
                                                type="button"
                                                onClick={() => refreshPartRow(index)}
                                                variant={"print"}
                                                className="w-full h-8"
                                            >
                                                Refresh
                                            </Button>
                                        </td>

                                        {/* Remove Button */}
                                        {/* <td className="py-1 px-1 border">
                                            <Button
                                                type="button"
                                                onClick={() => removeRow(index)}
                                                variant={"print"}
                                                className="w-full h-8"
                                            >
                                                Remove
                                            </Button>
                                        </td> */}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <HashloaderComponent isLoading={isLoading} />



            <div className="hidden print:block" ref={componentRefBILLSALE}>

                <RequisitionPrint
                    formData={formData}
                    partTableData={PartTableData}
                    vehicleModelOptions={VehicleModelOps || []}
                    partOptions={PartrData || []}
                    totals={{
                        DQty: PartTableData.reduce((sum, row) => sum + Number(row.D_Qty || 0), 0),

                        IQty: PartTableData.reduce((sum, row) => sum + Number(row.I_Qty || 0), 0),

                        RtnQty: PartTableData.reduce((sum, row) => sum + Number(row.Rtn_Qty || 0), 0),

                        Amount: PartTableData.reduce((sum, row) => sum + Number(row.Part_Amount || 0), 0),

                    }}

                />

            </div>

            <div className="hidden print:block" ref={componentRefBILLSALE}>
                <RequisitionPrint
                    formData={formData}
                    partTableData={PartTableData}
                    vehicleModelOptions={VehicleModelOps || []}
                    partOptions={PartrData || []}
                    totals={{
                        DQty: PartTableData.reduce((sum, row) => sum + Number(row.D_Qty || 0), 0),
                        IQty: PartTableData.reduce((sum, row) => sum + Number(row.I_Qty || 0), 0),
                        RtnQty: PartTableData.reduce((sum, row) => sum + Number(row.Rtn_Qty || 0), 0),
                        Amount: PartTableData.reduce((sum, row) => sum + Number(row.Part_Amount || 0), 0),
                    }}
                />
            </div>
        </div>
    );
}