"use client"

import Ainput from "@/components/atoms/Input"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";
import Eselect from "@/components/atoms/Eselect";
import axios from "axios";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { LuRefreshCcwDot } from "react-icons/lu";
import { useRouter, useSearchParams } from "next/navigation";
import { FaTools } from "react-icons/fa";
import { useReactToPrint } from "react-to-print";
import InventorySelect1 from "../inventorySelect";

export default function Performa_Invoice() {
    const user = useCurrentUser();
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
    const [isLoading, setIsLoading] = useState(false);
    const [isClicked1, setIsClicked1] = useState(false);
    const [isClicked2, setIsClicked2] = useState(false);
    const [isClicked3, setIsClicked3] = useState(false);
    const { formData, setFormData } = useFormData();
    const [VehicleModelOps, setVehicleModelOps] = useState([])
    const [ServiceType, setServiceType] = useState([])
    const [InsuranceCompany, setInsuranceCompany] = useState([])
    const [state, setState] = useState([]);

    // const [LabourData, setLabourData] = useState([])
    // const [LabourDesc, setLabourDesc] = useState([])
    // const [PartDesc, setPartDesc] = useState([])
    // const [PartrData, setPartData] = useState([])

    const [BookNameOpstion, setBookNameOpstion] = useState([])
    const [other_Exp, setOther_Exp] = useState([])
    const [activeTable, setActiveTable] = useState<"L" | "P">("L");
    const router = useRouter()

    const [tableData1, setTableData1] = useState([
        {
            L_SrNo: "",
            L_Labr: "",
            L_Labr_No: "",
            Description: "",
            L_Categ: "LABR",
            L_Qty: "1",
            L_MRP: "",
            L_Rate: "",
            L_DiscPer: "",
            L_Disc: "",
            L_Taxable: "",
            L_CGST_AMTPer: "",
            L_CGST_AMT: "",
            L_SGST_AMTPer: "",
            L_SGST_AMT: "",
            L_IGST_AMT_Per: "",
            L_IGST_AMT: "",
            L_NET_AMT: "",

        }
    ]);


    const [tableData2, setTableData2] = useState([
        {
            P_SrNo: "",
            P_Labr: "",
            P_Item_No: "",
            P_Description: "",
            P_Categ: "TXBL",
            P_Qty: "1",
            P_MRP: "",
            P_Rate: "",
            P_DiscPer: "",
            P_Disc: "",
            P_Taxable: "",
            P_CGST_AMTPer: "",
            P_CGST_AMT: "",
            P_SGST_AMTPer: "",
            P_SGST_AMT: "",
            P_IGST_AMT_Per: "",
            P_IGST_AMT: "",
            P_NET_AMT: "",

        }
    ]);


    const handleTable1Change = async (index: number, field: string, value: string) => {
        if (!formData?.JobPlaceOfSupply) {
            showSideAlert("Please select Place Of Supply first", "error");
            return;
        }

        // Handle Labour Code selection
        if (field === "L_Labr_No") {
            const labourCode = value;
            const existsInSummary = formData.JobEstimateSummary?.some(
                item => item.PartCode === labourCode && item.Category === "LABR"
            );

            if (existsInSummary) {
                showSideAlert("This Labour code already exists in the summary", "error");
                return;
            }

            // Fetch labor data when Labour Code is selected
            const responseData = await GetLabourData(value, "");
            await GetDropDataInJob(responseData?.Description)
            console.log(responseData, "responseData")


            const newRow = {
                L_SrNo: tableData1[index].L_SrNo,
                L_Labr: "1",
                L_Labr_No: responseData?.Labr_Code?.toString(),
                Description: responseData?.Description?.toString() || "",
                L_Categ: "LABR",
                L_Qty: "1",
                L_MRP: "",
                L_Rate: "",
                L_DiscPer: "",
                L_Disc: "",
                L_Taxable: "",
                L_CGST_AMTPer: responseData?.CGST || "0",
                L_CGST_AMT: "",
                L_SGST_AMTPer: responseData?.SGST || "0",
                L_SGST_AMT: "",
                L_IGST_AMT_Per: responseData?.IGST || "0",
                L_IGST_AMT: "",
                L_NET_AMT: "",
            };

            const updatedData = [...tableData1];
            updatedData[index] = newRow;
            setTableData1(updatedData);
            return;
        }

        // Handle Description selection
        if (field === "Description") {

            const description = value;
            const existsInSummary = formData.JobEstimateSummary?.some(
                item => item.PartName === description && item.Category === "LABR"
            );

            if (existsInSummary) {
                showSideAlert("This Labour Description already exists in the summary", "error");
                return;
            }
            // Fetch labor data when Description is selected
            const responseData = await GetLabourData("", value);

            console.log(responseData, "responseData")
            await GetDropDataInJob(responseData?.Labr_Code)

            const updatedData = [...tableData1];
            const currentRow = {
                ...updatedData[index],
                [field]: value,
                L_Labr_No: responseData?.Labr_Code?.toString() || updatedData[index].L_Labr_No?.toString(),
                L_CGST_AMTPer: responseData?.CGST || updatedData[index].L_CGST_AMTPer || "0",
                L_SGST_AMTPer: responseData?.SGST || updatedData[index].L_SGST_AMTPer || "0",
                L_IGST_AMT_Per: responseData?.IGST || updatedData[index].L_IGST_AMT_Per || "0",
            };

            updatedData[index] = currentRow;
            setTableData1(updatedData);
            return;
        }

        // Rest of your existing calculation logic...
        const updatedData = [...tableData1];
        const currentRow = { ...updatedData[index], [field]: value };

        // Convert all numeric values to numbers before calculations
        const toNumber = (val: string) => parseFloat(val) || 0;

        // --- Auto-calculate L_Rate ---
        if (["L_MRP", "L_CGST_AMTPer", "L_SGST_AMTPer"].includes(field)) {
            const mrp = toNumber(currentRow.L_MRP);
            const cgstPer = toNumber(field === "L_CGST_AMTPer" ? value : currentRow.L_CGST_AMTPer);
            const sgstPer = toNumber(field === "L_SGST_AMTPer" ? value : currentRow.L_SGST_AMTPer);
            const igstPer = toNumber(field === "L_IGST_AMT_Per" ? value : currentRow.L_IGST_AMT_Per);
            const totalTax = 100 + cgstPer + sgstPer + igstPer;

            if (totalTax !== 0) {
                currentRow.L_Rate = (mrp * 100 / totalTax).toFixed(2);
            }
        }

        // --- Auto-calculate L_Disc ---
        if (["L_Rate", "L_DiscPer", "L_Qty"].includes(field)) {
            const rate = toNumber(field === "L_Rate" ? value : currentRow.L_Rate);
            const discPer = toNumber(field === "L_DiscPer" ? value : currentRow.L_DiscPer);
            const qty = toNumber(field === "L_Qty" ? value : currentRow.L_Qty);
            currentRow.L_Disc = (((rate * discPer) / 100) * qty).toFixed(2);
        }

        // --- Auto-calculate L_Taxable ---
        if (["L_Rate", "L_Disc", "L_Qty"].includes(field)) {
            const rate = toNumber(currentRow.L_Rate);
            const disc = toNumber(currentRow.L_Disc);
            const qty = toNumber(currentRow.L_Qty);
            currentRow.L_Taxable = ((rate * qty) - disc).toFixed(2);
        }

        // --- Auto-calculate Tax Amounts ---
        const taxable = toNumber(currentRow.L_Taxable);
        const cgstPer = toNumber(currentRow.L_CGST_AMTPer);
        const sgstPer = toNumber(currentRow.L_SGST_AMTPer);
        const igstPer = toNumber(currentRow.L_IGST_AMT_Per);

        currentRow.L_CGST_AMT = ((taxable * cgstPer) / 100).toFixed(2);
        currentRow.L_SGST_AMT = ((taxable * sgstPer) / 100).toFixed(2);
        currentRow.L_IGST_AMT = ((taxable * igstPer) / 100).toFixed(2);

        // --- Auto-calculate NET AMT ---
        currentRow.L_NET_AMT = (
            toNumber(currentRow.L_Taxable) +
            toNumber(currentRow.L_CGST_AMT) +
            toNumber(currentRow.L_SGST_AMT) +
            toNumber(currentRow.L_IGST_AMT) +
            toNumber(currentRow.L_Disc)
        ).toFixed(2);

        updatedData[index] = currentRow;
        setTableData1(updatedData);
    };

    const handleTable2Change = async (index: number, field: string, value: string) => {
        if (!formData?.JobPlaceOfSupply) {
            showSideAlert("Please select Place Of Supply first", "error");
            return;
        }

        // Handle Item No selection
        if (field === "P_Item_No") {
            const itemCode = value;
            const existsInSummary = formData.JobEstimateSummary?.some(
                item => item.PartCode === itemCode && item.Category === "TXBL"
            );

            if (existsInSummary) {
                showSideAlert("This Item code already exists in the summary", "error");
                return;
            }

            // Fetch part data when Item No is selected
            const responseData = await GetPartData(value, "");

            console.log(responseData, 'responseData')
            await GetDropDataInPart(responseData?.P_Description)

            const newRow = {
                P_SrNo: tableData2[index].P_SrNo,
                P_Labr: "2",
                P_Item_No: responseData?.item_Code?.toString(),
                P_Description: responseData?.P_Description?.toString() || "",
                P_Categ: "TXBL",
                P_Qty: "1",
                P_MRP: "",
                P_Rate: "",
                P_DiscPer: "",
                P_Disc: "",
                P_Taxable: "",
                P_CGST_AMTPer: responseData?.CGST || "0",
                P_CGST_AMT: "",
                P_SGST_AMTPer: responseData?.SGST || "0",
                P_SGST_AMT: "",
                P_IGST_AMT_Per: responseData?.IGST || "0",
                P_IGST_AMT: "",
                P_NET_AMT: "",
            };

            const updatedData = [...tableData2];
            updatedData[index] = newRow;
            setTableData2(updatedData);
            return;
        }

        // Handle Description selection
        if (field === "P_Description") {
            // Check if Description already exists in summary
            const description = value;
            const existsInSummary = formData.JobEstimateSummary?.some(
                item => item.PartName === description && item.Category === "TXBL"
            );

            if (existsInSummary) {
                showSideAlert("This Part Description already exists in the summary", "error");
                return;
            }

            // Fetch part data when Description is selected
            const responseData = await GetPartData("", value);
            await GetDropDataInPart(responseData?.item_Code)

            const updatedData = [...tableData2];
            const currentRow = {
                ...updatedData[index],
                [field]: value,
                P_Item_No: responseData?.item_Code?.toString() || updatedData[index].P_Item_No?.toString(),
                P_CGST_AMTPer: responseData?.CGST || updatedData[index].P_CGST_AMTPer || "0",
                P_SGST_AMTPer: responseData?.SGST || updatedData[index].P_SGST_AMTPer || "0",
                P_IGST_AMT_Per: responseData?.IGST || updatedData[index].P_IGST_AMT_Per || "0",
            };

            updatedData[index] = currentRow;
            setTableData2(updatedData);
            return;
        }

        // Rest of your existing calculation logic...
        const updatedData = [...tableData2];
        const currentRow = { ...updatedData[index], [field]: value };
        const toNumber = (val: string) => parseFloat(val) || 0;

        // --- Auto-calculate P_Rate ---
        if (["P_MRP", "P_CGST_AMTPer", "P_SGST_AMTPer"].includes(field)) {
            const mrp = toNumber(currentRow.P_MRP);
            const cgstPer = toNumber(field === "P_CGST_AMTPer" ? value : currentRow.P_CGST_AMTPer);
            const sgstPer = toNumber(field === "P_SGST_AMTPer" ? value : currentRow.P_SGST_AMTPer);
            const igstPer = toNumber(field === "P_IGST_AMT_Per" ? value : currentRow.P_IGST_AMT_Per);
            const totalTax = 100 + cgstPer + sgstPer + igstPer;

            if (totalTax !== 0) {
                currentRow.P_Rate = (mrp * 100 / totalTax).toFixed(2);
            }
        }

        // --- Auto-calculate P_Disc ---
        if (["P_Rate", "P_DiscPer", "P_Qty"].includes(field)) {
            const rate = toNumber(field === "P_Rate" ? value : currentRow.P_Rate);
            const discPer = toNumber(field === "P_DiscPer" ? value : currentRow.P_DiscPer);
            const qty = toNumber(field === "P_Qty" ? value : currentRow.P_Qty);
            currentRow.P_Disc = (((rate * discPer) / 100) * qty).toFixed(2);
        }

        // --- Auto-calculate P_Taxable ---
        if (["P_Rate", "P_Disc", "P_Qty"].includes(field)) {
            const rate = toNumber(currentRow.P_Rate);
            const disc = toNumber(currentRow.P_Disc);
            const qty = toNumber(currentRow.P_Qty);
            currentRow.P_Taxable = ((rate * qty) - disc).toFixed(2);
        }

        // --- Auto-calculate Tax Amounts ---
        const taxable = toNumber(currentRow.P_Taxable);
        const cgstPer = toNumber(currentRow.P_CGST_AMTPer);
        const sgstPer = toNumber(currentRow.P_SGST_AMTPer);
        const igstPer = toNumber(currentRow.P_IGST_AMT_Per);

        currentRow.P_CGST_AMT = ((taxable * cgstPer) / 100).toFixed(2);
        currentRow.P_SGST_AMT = ((taxable * sgstPer) / 100).toFixed(2);
        currentRow.P_IGST_AMT = ((taxable * igstPer) / 100).toFixed(2);

        // --- Auto-calculate NET_AMT ---
        currentRow.P_NET_AMT = (
            toNumber(currentRow.P_Taxable) +
            toNumber(currentRow.P_CGST_AMT) +
            toNumber(currentRow.P_SGST_AMT) +
            toNumber(currentRow.P_IGST_AMT) +
            toNumber(currentRow.P_Disc)
        ).toFixed(2);

        updatedData[index] = currentRow;
        setTableData2(updatedData);
    };






    useEffect(() => {
        if (tableData2[0]?.P_Rate || tableData2[0]?.P_DiscPer || tableData2[0]?.P_Qty || tableData2[0]?.P_MRP) {
            const updatedData = tableData2.map((item) => {
                const rate = parseFloat(item.P_Rate) || 0;
                const disc = parseFloat(item.P_Disc) || 0;
                const qty = parseFloat(item.P_Qty)
                const mrp = parseFloat(item.P_MRP) || 0;



                const cgstPer = parseFloat(item.P_CGST_AMTPer)
                const sgstPer = parseFloat(item.P_SGST_AMTPer)
                const igstPer = parseFloat(item.P_IGST_AMT_Per)
                const DiscPer = parseFloat(item.P_DiscPer)

                const P_Taxable = parseFloat(((rate * qty) - disc).toFixed(2));
                const P_CGST_AMT = ((P_Taxable * cgstPer) / 100).toFixed(2);
                const P_SGST_AMT = ((P_Taxable * sgstPer) / 100).toFixed(2);
                const P_IGST_AMT = ((P_Taxable * igstPer) / 100).toFixed(2);
                const P_DiscAmt = (((rate * DiscPer) / 100) * qty).toFixed(2);
                const netAmount = parseFloat(
                    (
                        P_Taxable +
                        (parseFloat(P_IGST_AMT) || 0) +
                        (parseFloat(P_CGST_AMT) || 0) +
                        (parseFloat(P_SGST_AMT) || 0) + disc

                    ).toFixed(2)
                );
                return {
                    ...item,
                    P_Taxable,
                    P_CGST_AMT,
                    P_SGST_AMT,
                    P_IGST_AMT,
                    P_Disc: P_DiscAmt,
                    P_NET_AMT: netAmount,
                    P_MRP: mrp,
                    P_Qty: qty

                };
            });

            setTableData2(updatedData);

        }
    }, [tableData2[0]?.P_Rate,
    tableData2[0]?.P_DiscPer,
    tableData2[0]?.P_Qty,
    tableData2[0]?.P_MRP
    ]);

    useEffect(() => {
        console.log(tableData1[0]?.L_Rate, "tableData1[0]?.L_Rate")
        if (tableData1[0]?.L_Rate || tableData1[0]?.L_Qty || tableData1[0]?.L_DiscPer || tableData1[0]?.L_MRP) {
            const updatedData = tableData1.map((item) => {
                const rate = parseFloat(item.L_Rate) || 0;
                const qty = parseFloat(item.L_Qty) || 0;
                const discPer = parseFloat(item.L_DiscPer) || 0;

                const disc = parseFloat(((rate * discPer / 100) * qty).toFixed(2)); /// check
                const L_Taxable = parseFloat(((rate * qty) - disc).toFixed(2));

                const cgstPer = parseFloat(item.L_CGST_AMTPer) || 0;
                const sgstPer = parseFloat(item.L_SGST_AMTPer) || 0;
                const igstPer = parseFloat(item.L_IGST_AMT_Per) || 0;

                const L_CGST_AMT = ((L_Taxable * cgstPer) / 100).toFixed(2);
                const L_SGST_AMT = ((L_Taxable * sgstPer) / 100).toFixed(2);
                const L_IGST_AMT = ((L_Taxable * igstPer) / 100).toFixed(2);

                const netAmount = parseFloat(
                    (
                        L_Taxable +
                        parseFloat(L_CGST_AMT) +
                        parseFloat(L_SGST_AMT) +
                        parseFloat(L_IGST_AMT) + disc
                    ).toFixed(2)
                );

                return {
                    ...item,
                    L_Disc: disc,
                    L_Taxable,
                    L_CGST_AMT,
                    L_SGST_AMT,
                    L_IGST_AMT,
                    L_NET_AMT: netAmount,
                };
            });

            setTableData1(updatedData);
        }
    }, [
        tableData1[0]?.L_Rate,
        tableData1[0]?.L_DiscPer,
        tableData1[0]?.L_Qty,
        tableData1[0]?.L_MRP,
    ]);







    const handleTable1LPOptionChange = (index: number, value: string) => {
        const updatedData = [...tableData1];
        updatedData[index] = {
            ...updatedData[index],
            L_Labr: value,
        };
        setTableData1(updatedData);
        setActiveTable(value === "1" ? "L" : "P");

        // Also update the other table's selection to maintain consistency
        const updatedData2 = [...tableData2];
        updatedData2[index] = {
            ...updatedData2[index],
            P_Labr: value === "1" ? "2" : "1", // Toggle the value
        };
        setTableData2(updatedData2);
    };

    const handleTable2LPOptionChange = (index: number, value: string) => {
        const updatedData = [...tableData2];
        updatedData[index] = {
            ...updatedData[index],
            P_Labr: value,
        };
        setTableData2(updatedData);
        setActiveTable(value === "1" ? "L" : "P");

        // Also update the other table's selection to maintain consistency
        const updatedData1 = [...tableData1];
        updatedData1[index] = {
            ...updatedData1[index],
            L_Labr: value === "1" ? "2" : "1", // Toggle the value
        };
        setTableData1(updatedData1);
    };




    const handleInputChange = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const RegistrationType = [
        { label: "Unkown", value: "1" },
        { label: "Composition", value: "2" },
        { label: "Consumer", value: "3" },
        { label: "Regular", value: "4" },
        { label: "Unregistered", value: "5" },
    ]

    const L_P_Option = [
        { label: "L", value: "1" },
        { label: "P", value: "2" },
    ];

    const [summaryData, setSummaryData] = useState<any[]>([]);
    const [selectedRow, setSelectedRow] = useState<any>(null);



    const loadRowToForm = async (row: JobEstimateSummary) => {
        setSelectedRow(row);

        // Determine if this is a Labour row (more reliable check)
        const isLabour = row.Category === 'LABR' ||
            row.PartNo.startsWith('L') ||
            (row.PartCode && row.PartCode.startsWith('L'));

        if (isLabour) {
            // Labour row - show in Labour table
            await GetDropDataInJob(row.PartCode || row.PartNo)
            await GetDropDataInJob1(row.PartName)
            setActiveTable("L");
            setTableData1([{
                L_SrNo: row.SrNo.toString(),
                L_Labr: "1",
                L_Labr_No: row.PartCode || (row.PartNo ? String(row.PartNo).replace(/^L/, "") : ""),

                Description: row.PartName,
                L_Categ: row.Category,
                L_Qty: row.Qty,
                L_MRP: row.MRP,
                L_Rate: row.Rate,
                L_DiscPer: row.DiscPer,
                L_Disc: row.Disc,
                L_Taxable: row.Taxable,
                L_CGST_AMTPer: row.CGST_Per,
                L_CGST_AMT: row.CGST_AMT,
                L_SGST_AMTPer: row.SGST_Per,
                L_SGST_AMT: row.SGST_AMT,
                L_IGST_AMT_Per: row.IGST_Per,
                L_IGST_AMT: row.IGST_AMT,
                L_NET_AMT: row.NET_AMT
            }]);

            // Reset Parts table
            setTableData2([{
                P_SrNo: "",
                P_Labr: "",
                P_Item_No: "",
                P_Description: "",
                P_Categ: "TXBL",
                P_Qty: "1",
                P_MRP: "",
                P_Rate: "",
                P_DiscPer: "",
                P_Disc: "",
                P_Taxable: "",
                P_CGST_AMTPer: "",
                P_CGST_AMT: "",
                P_SGST_AMTPer: "",
                P_SGST_AMT: "",
                P_IGST_AMT_Per: "",
                P_IGST_AMT: "",
                P_NET_AMT: "",
            }]);
        } else {
            // Parts row - show in Parts table
            await GetDropDataInPart(row.PartCode || row.PartNo)
            await GetDropDataInPart1(row.PartName)
            setActiveTable("P");
            setTableData2([{
                P_SrNo: row.SrNo.toString(),
                P_Labr: "2",
                P_Item_No: row.PartCode || (row.PartNo ? String(row.PartNo).replace(/^P/, "") : ""),
                P_Description: row.PartName,
                P_Categ: row.Category,
                P_Qty: row.Qty,
                P_MRP: row.MRP,
                P_Rate: row.Rate,
                P_DiscPer: row.DiscPer,
                P_Disc: row.Disc,
                P_Taxable: row.Taxable,
                P_CGST_AMTPer: row.CGST_Per,
                P_CGST_AMT: row.CGST_AMT,
                P_SGST_AMTPer: row.SGST_Per,
                P_SGST_AMT: row.SGST_AMT,
                P_IGST_AMT_Per: row.IGST_Per,
                P_IGST_AMT: row.IGST_AMT,
                P_NET_AMT: row.NET_AMT
            }]);

            // Reset Labour table
            setTableData1([{
                L_SrNo: "",
                L_Labr: "",
                L_Labr_No: "",
                Description: "",
                L_Categ: "LABR",
                L_Qty: "1",
                L_MRP: "",
                L_Rate: "",
                L_DiscPer: "",
                L_Disc: "",
                L_Taxable: "",
                L_CGST_AMTPer: "",
                L_CGST_AMT: "",
                L_SGST_AMTPer: "",
                L_SGST_AMT: "",
                L_IGST_AMT_Per: "",
                L_IGST_AMT: "",
                L_NET_AMT: "",
            }]);
        }

        console.log('Loaded row into:', isLabour ? 'Labour table' : 'Parts table', row);
    };

    const addToSummary = () => {
        let newRow;
        let isEditMode = selectedRow !== null;
        let partNo = '';
        let partCode = '';

        // Common validation function
        const validateFields = (data: any, type: 'L' | 'P') => {
            const requiredFields = type === 'L' ? [
                { field: data.L_Labr_No, message: "Please select Labour No" },
                // { field: data.Description, message: "Please enter Description" },
                { field: data.L_Qty, message: "Please enter valid Quantity", isNumber: true },
                { field: data.L_Rate, message: "Please enter valid Rate", isNumber: true },
                // { field: data.L_DiscPer, message: "Please enter valid Discount %", isNumber: true },
                // { field: data.L_Taxable, message: "Please enter valid Taxable Amount", isNumber: true }
            ] : [
                { field: data.P_Item_No, message: "Please select Item No" },
                // { field: data.P_Description, message: "Please enter Description" },
                { field: data.P_Qty, message: "Please enter valid Quantity", isNumber: true },
                { field: data.P_Rate, message: "Please enter valid Rate", isNumber: true },
                // { field: data.P_DiscPer, message: "Please enter valid Discount %", isNumber: true },
                // { field: data.P_Taxable, message: "Please enter valid Taxable Amount", isNumber: true }
            ];

            for (const { field, message, isNumber } of requiredFields) {
                if (!field || (isNumber && isNaN(parseFloat(field)))) {
                    showSideAlert(message, "error");
                    return false;
                }
            }
            return true;
        };

        if (activeTable === "L") {
            if (!validateFields(tableData1[0], 'L')) return;

            // partNo = `${tableData1[0]?.L_Labr_No || ''}`;

            const selectedLabour = LabourData.find(item => item.value === tableData1[0]?.L_Labr_No);
            partNo = `${selectedLabour?.label || tableData1[0]?.L_Labr_No || ''}`;
            partCode = tableData1[0]?.L_Labr_No || '';

            newRow = {
                SrNo: isEditMode ? selectedRow.SrNo : (formData.JobEstimateSummary?.length || 0) + 1,
                PartNo: partNo,
                PartCode: partCode,
                PartName: tableData1[0]?.Description || '',
                Category: tableData1[0]?.L_Categ || 'LABR',
                Qty: tableData1[0]?.L_Qty || '',
                MRP: tableData1[0]?.L_MRP || '',
                Rate: tableData1[0]?.L_Rate || '',
                DiscPer: tableData1[0]?.L_DiscPer || '',
                Disc: tableData1[0]?.L_Disc || '',
                Taxable: tableData1[0]?.L_Taxable || '',
                CGST_Per: tableData1[0]?.L_CGST_AMTPer || '',
                CGST_AMT: tableData1[0]?.L_CGST_AMT || '',
                SGST_Per: tableData1[0]?.L_SGST_AMTPer || '',
                SGST_AMT: tableData1[0]?.L_SGST_AMT || '',
                IGST_Per: tableData1[0]?.L_IGST_AMT_Per || '',
                IGST_AMT: tableData1[0]?.L_IGST_AMT || '',
                NET_AMT: tableData1[0]?.L_NET_AMT || ''
            };
            console.log("🧾 Labour newRow added:", newRow);
            // Reset Labour table
            setTableData1([{
                L_SrNo: "",
                L_Labr: "",
                L_Labr_No: "",
                Description: "",
                L_Categ: "LABR",
                L_Qty: "1",
                L_MRP: "",
                L_Rate: "",
                L_DiscPer: "",
                L_Disc: "",
                L_Taxable: "",
                L_CGST_AMTPer: "",
                L_CGST_AMT: "",
                L_SGST_AMTPer: "",
                L_SGST_AMT: "",
                L_IGST_AMT_Per: "",
                L_IGST_AMT: "",
                L_NET_AMT: "",
            }]);
        } else {
            if (!validateFields(tableData2[0], 'P')) return;

            // partNo = `${tableData2[0]?.P_Item_No || ''}`;

            const selectedPart = PartrData.find(item => item.value === tableData2[0]?.P_Item_No);
            partNo = `${selectedPart?.label || tableData2[0]?.P_Item_No || ''}`;
            partCode = tableData2[0]?.P_Item_No || '';

            newRow = {
                SrNo: isEditMode ? selectedRow.SrNo : (formData.JobEstimateSummary?.length || 0) + 1,
                PartNo: partNo,
                PartCode: partCode,
                PartName: tableData2[0]?.P_Description || '',
                Category: tableData2[0]?.P_Categ || 'TXBL',
                Qty: tableData2[0]?.P_Qty || '',
                // MRP: tableData2[0]?.P_MRP || '',
                MRP: parseFloat(tableData2[0]?.P_MRP || "0").toFixed(2),
                Rate: tableData2[0]?.P_Rate || '',
                DiscPer: tableData2[0]?.P_DiscPer || '',
                Disc: tableData2[0]?.P_Disc || '',
                Taxable: tableData2[0]?.P_Taxable || '',
                CGST_Per: tableData2[0]?.P_CGST_AMTPer || '',
                CGST_AMT: tableData2[0]?.P_CGST_AMT || '',
                SGST_Per: tableData2[0]?.P_SGST_AMTPer || '',
                SGST_AMT: tableData2[0]?.P_SGST_AMT || '',
                IGST_Per: tableData2[0]?.P_IGST_AMT_Per || '',
                IGST_AMT: tableData2[0]?.P_IGST_AMT || '',
                NET_AMT: tableData2[0]?.P_NET_AMT || ''
            };
            console.log("🧾 Part newRow added:", newRow);
            // Reset Parts table
            setTableData2([{
                P_SrNo: "",
                P_Labr: "",
                P_Item_No: "",
                P_Description: "",
                P_Categ: "TXBL",
                P_Qty: "1",
                P_MRP: "",
                P_Rate: "",
                P_DiscPer: "",
                P_Disc: "",
                P_Taxable: "",
                P_CGST_AMTPer: "",
                P_CGST_AMT: "",
                P_SGST_AMTPer: "",
                P_SGST_AMT: "",
                P_IGST_AMT_Per: "",
                P_IGST_AMT: "",
                P_NET_AMT: "",
            }]);
        }

        setFormData(prev => ({
            ...prev,
            JobEstimateSummary: isEditMode
                ? prev.JobEstimateSummary.map(item =>
                    item.SrNo === selectedRow.SrNo ? newRow : item
                )
                : [...(prev.JobEstimateSummary || []), newRow]
        }));

        // Update local state and clear selection
        setSummaryData(isEditMode
            ? summaryData.map(item => item.PartNo === selectedRow.PartNo ? newRow : item)
            : [...summaryData, newRow]);
        setSelectedRow(null);

        showSideAlert(
            isEditMode ? "Item updated successfully!" : "Item added successfully!",
            "success"
        );
        calculateTaxableSum();
    };



    useEffect(() => {
        DropDownData()
    }, [])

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
            setServiceType(
                (result.data.data?.SERVICETYPE || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setInsuranceCompany(
                (result.data.data?.insurance || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setState(
                (result.data.data?.STATE || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            // setLabourData(
            //     (result.data.data?.labour || []).map((item: any) => ({
            //         label: item.label,
            //         value: String(item.value), // convert to string
            //     }))
            // );


            // setLabourDesc(
            //     (result.data.data?.labour1 || []).map((item: any) => ({
            //         label: item.label,
            //         value: String(item.value),
            //     }))
            // );

            // setPartDesc(
            //     (result.data.data?.Part1 || []).map((item: any) => ({
            //         label: item.label,
            //         value: String(item.value), // convert to string
            //     }))
            // );



            // setPartData(
            //     (result.data.data?.Part || []).map((item: any) => ({
            //         label: item.label,
            //         value: String(item.value), // convert to string
            //     }))
            // );

            const firstBookType = result.data.data?.MEMO?.[0];
            if (firstBookType) {
                setFormData((prev) => ({
                    ...prev,
                    BookName: String(firstBookType.value), // default select first option
                }));
            }

            setBookNameOpstion(
                (result.data.data?.MEMO || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setOther_Exp(
                (result.data.data?.otherexpensc || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
        } finally {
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


    const [tranId, setTranId] = useState(null);
    const [flagByDebitMemoNumber, setFlagByDebitMemoNumber] = useState(false);

    const FetchDetailsByJobNoforperforma = async () => {
        if (!formData?.JobNumber) {
            showSideAlert("Please enter the JobNumber ", "error");
            return;
        }
        try {
            setIsClicked2(true);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/FetchDetailsByJobNo`,  // FetchDetailsByJobNoforperforma 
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

            console.log(result, "FetchDetailsByJobNo")

            const responseData = result?.data?.data?.jobData || {};
            const apiTranId = responseData?.Tran_Id || responseData?.tran_id || null;

            if (apiTranId) {
                setTranId(apiTranId); // keep separate state
            }
            const JobEstimateSummary = result?.data?.data?.JobEstimateSummary || [];

            // Transform the JobEstimateSummary data to match your table structure
            const transformedSummary = JobEstimateSummary.map(item => ({
                SrNo: item.SrNo,
                PartNo: item.PartNo === "PART" ? `${item.PartNo}` : `${item.PartNo}`,
                PartName: item.PartName,
                Category: item.Category,
                Qty: item.Qty,
                MRP: item.MRP,
                Rate: item.Rate,
                DiscPer: item.DiscPer || "0.00",
                Disc: item.Disc,
                Taxable: item.Taxable,
                CGST_Per: item.CGST_PERC || item.CGST_Per || "0.00",
                CGST_AMT: item.CGST_AMT,
                SGST_Per: item.SGST_PERC || "0.00",
                SGST_AMT: item.SGST_AMT,
                IGST_Per: item.IGST_PERC || "0.00",
                IGST_AMT: item.IGST_AMT,
                NET_AMT: item.NET_AMT
            }));
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                Tran_Id: apiTranId,
                JobEstimateSummary: transformedSummary,
            }));

            // Also update the local summaryData state if you're using it
            setSummaryData(transformedSummary);
            setIsClicked2(false);
            setFlagByDebitMemoNumber(true);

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
            setIsClicked2(false);
            setIsLoading(false);
        }
    };


    const FetchDetailsByEstimateNo = async () => {
        if (!formData?.EstimateNo) {
            showSideAlert("Please enter the EstimateNo ", "error");
            return;
        }

        try {
            setIsClicked1(true);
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

            console.log(result, "FetchDetailsByEstimateNo");

            const responseData = result?.data?.data;

            // ✅ update only form fields
            setFormData((prev) => ({
                ...prev,
                ...responseData?.formData,
            }));

            // ✅ update estimate summary (if you’re showing a table/list)
            setSummaryData(responseData?.JobEstimateSummary || []);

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


    useEffect(() => {
        GetNextdebitNo()
    }, [])
    const GetNextdebitNo = async () => {

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetNextdebitNo`,  // api ka name chang kar diya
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

            console.log(result, "GetNextdebitNo")
            const responseData = result?.data;
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                Performa_Invoice_No: responseData?.jobNo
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


    const DataSave = async () => {
        if (!formData?.BookName) {
            showSideAlert("Please Select a Book Name", "warning");
            return;
        }

        // if (!formData?.EstimateNo) {
        //     showSideAlert("Please enter a Estimate No.", "warning");
        //     return;
        // }

        if (formData.JobPhoneNo && !/^\d{10}$/.test(String(formData.JobPhoneNo))) {
            showSideAlert("Please enter a valid 10-digit Mobile No.", "warning");
            return;
        }
        console.log(formData, "Insertdebitmemo")
        try {

            const dataToSend = {
                ...formData,
                Loc_Code: user?.branch,
                Tran_Id: tranId || formData?.Tran_Id,
                JobEstimateSummary: formData.JobEstimateSummary?.map(item => ({
                    ...item,
                    PartNo: item.PartCode || item.PartNo // Send the code instead of display text
                }))
            };
            console.log(dataToSend, "Check Data in Performa_Invoice")

            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/Insertdebitmemo`,  // api ka name chang kar diya
                dataToSend,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "Insertdebitmemo")
            // showSideAlert("Data saved successfully.", "success");
            const { isConfirmed } = await Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Debit Memo Invoice Saved Successfully with PDF! Click 'Yes' to view the Printout Page",
                showCancelButton: true,
                confirmButtonText: "Yes",
                cancelButtonText: "No",
            });

            if (isConfirmed) {
                handlePrint();
                setFormData({
                    EstimateDate: getCurrentDate(),
                });
                GetNextdebitNo();
            } else {
                window.location.reload();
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
        if (!formData?.BookName) {
            showSideAlert("Please Select a Book Name", "warning");
            return;
        }

        // if (!formData?.EstimateNo) {
        //     showSideAlert("Please enter a Estimate No.", "warning");
        //     return;
        // }

        if (formData.JobPhoneNo && !/^\d{10}$/.test(String(formData.JobPhoneNo))) {
            showSideAlert("Please enter a valid 10-digit Mobile No.", "warning");
            return;
        }
        console.log(formData, "Updatedebitmemo")
        try {
            setIsLoading(true);

            const dataToSend = {
                ...formData,
                EMPCODE: user?.EMPCODE,
                Loc_Code: user?.branch,
                Tran_Id: Tran_Id1,
                JobEstimateSummary: formData.JobEstimateSummary?.map(item => ({
                    ...item,
                    PartNo: item.PartCode || item.PartNo
                }))
            };

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/Updatedebitmemo`,  // api ka name chang kar diya 
                dataToSend,
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "Updatedebitmemo")
            showSideAlert("Data Update successfully.", "success");
            router.push(`/autovyn/service/JobCard/DebitMemoInvoiceView`);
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
            console.log(Tran_Id1,"Tran_Id1")
            GetdebitmemoByTranId();
        }
    }, [Tran_Id1]);

   const GetdebitmemoByTranId = async () => {
  try {
    setIsLoading(true);
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Service/GetdebitmemoByTranId`,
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

    console.log("Full API Response:", result?.data);

    const responseData = result?.data?.data?.formData || {};
    const JobEstimateSummary = result?.data?.data?.JobEstimateSummary;

    // ✅ Mapping fixed to match API keys
    const transformedSummary = Array.isArray(JobEstimateSummary)
      ? JobEstimateSummary.map(item => ({
          SrNo: item.SrNo,
          PartNo: item.PartNo,
          PartName: item.PartName,
          Category: item.Category,
          Qty: item.Qty,
          MRP: item.MRP,
          Rate: item.Rate,
          DiscPer: item.DiscPer ?? 0,
          Disc: item.Disc ?? 0,
          Taxable: item.Taxable ?? 0,
          CGST_Per: item.CGST_Per ?? 0,
          CGST_AMT: item.CGST_AMT ?? 0,
          SGST_Per: item.SGST_PERC ?? item.SGST_Per ?? 0,
          SGST_AMT: item.SGST_AMT ?? 0,
          IGST_Per: item.IGST_PERC ?? item.IGST_Per ?? 0,
          IGST_AMT: item.IGST_AMT ?? 0,
          NET_AMT: item.NET_AMT ?? 0
        }))
      : [];

    setFormData(prev => ({
      ...prev,
      ...responseData,
      JobEstimateSummary: transformedSummary,
    }));

    setSummaryData(transformedSummary);

  } catch (error) {
    console.error("Error fetching debit memo data:", error);
    const errMessage =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong while fetching debit memo data.";
    showSideAlert(errMessage, "error");
  } finally {
    setIsLoading(false);
  }
};




    const GetLabourData = async (labourCode: string, description: string) => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetLabourData`,
                {
                    Labr_Code: labourCode,
                    PlaceOfSupply: formData?.JobPlaceOfSupply,
                    LabourDesc: description,
                    UserCode: user?.id,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "GetLabourData");
            return result?.data?.data;
        } catch (error) {
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching labour details.";
            showSideAlert(errMessage, "error");
            return null;
        }
    };


    const GetPartData = async (itemCode: string, partDesc: string) => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetPartData`,
                {
                    Item_Code: itemCode,
                    PartDesc: partDesc,
                    PlaceOfSupply: formData?.JobPlaceOfSupply,
                    UserCode: user?.id,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "GetPartData");
            return result?.data?.data;
        } catch (error) {
            console.error("Error fetching data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while fetching part details.";
            showSideAlert(errMessage, "error");
            return null;
        }
    };



   const GetInvoiceByTranId = async () => {
  console.log("JobNumber being sent:", formData?.JobNumber);

  if (!formData?.JobNumber) {
    showSideAlert("Job Number is required to fetch invoice", "error");
    return;
  }

  try {
    setIsLoading(true);

    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Service/GetInvoiceByTranId5`,
      {
        Loc_Code: user?.branch,
        JobNumber: formData?.JobNumber,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
        timeout: 15000,
      }
    );

    console.log(result.data, "GetInvoiceByTranId1 response");

    const responseData = result?.data?.data?.formData || {};
    const isDebit = result?.data?.data?.isDebit || false;
    let transformedSummary = [];

    if (result?.data?.data?.JobEstimateSummary) {
      transformedSummary = result.data.data.JobEstimateSummary.map((item, index) => ({
        ...item,
        SrNo: index + 1,
      }));
    } else if (result?.data?.data?.JobInvoiceSummary) {
      transformedSummary = result.data.data.JobInvoiceSummary.map((item, index) => ({
        ...item,
        SrNo: index + 1,
      }));
    } else if (result?.data?.data?.JobDebitSummary) {
      transformedSummary = result.data.data.JobDebitSummary.map((item, index) => ({
        ...item,
        SrNo: index + 1,
      }));
    } else {
      const labourEntries = result?.data?.data?.labourEntries || [];
      const partEntries = result?.data?.data?.partEntries || [];
      const labour16 = result?.data?.data?.labour16 || [];
      const part16 = result?.data?.data?.part16 || [];

      const transformEntries = (entries, category) =>
        entries.map((item, index) => {
          const qty = parseFloat(item.Qty) || 1;
          const rate = parseFloat(item.Rate) || 0;
          const discPer = parseFloat(item.DiscPer) || 0;

          const disc = ((rate * discPer) / 100) * qty;
          const taxable = rate * qty - disc;

          const cgstPer = parseFloat(item.CGST) || 0;
          const sgstPer = parseFloat(item.SGST) || 0;
          const igstPer = parseFloat(item.IGST) || 0;

          const cgstAmt = (taxable * cgstPer) / 100;
          const sgstAmt = (taxable * sgstPer) / 100;
          const igstAmt = (taxable * igstPer) / 100;

          const netAmt = taxable + cgstAmt + sgstAmt + igstAmt;

          return {
            SrNo: index + 1,
            PartNo: item.PartNo?.toString() || "",
            PartCode: item.PartNo?.toString() || "",
            PartName: item.PartName || "",
            Category: item.Category || category,
            Qty: qty.toString(),
            MRP: item.MRP || "0.00",
            Rate: rate.toFixed(2),
            DiscPer: discPer.toFixed(2),
            Disc: disc.toFixed(2),
            Taxable: taxable.toFixed(2),
            CGST_Per: cgstPer.toFixed(2),
            CGST_AMT: cgstAmt.toFixed(2),
            SGST_Per: sgstPer.toFixed(2),
            SGST_AMT: sgstAmt.toFixed(2),
            IGST_Per: igstPer.toFixed(2),
            IGST_AMT: igstAmt.toFixed(2),
            NET_AMT: netAmt.toFixed(2),
            P_W_F_A: item.P_W_F_A || "",
            Isu_Date: item.Issue_Date || "",
          };
        });

      transformedSummary = [
        ...transformEntries(labourEntries, "LABR"),
        ...transformEntries(partEntries, "PART"),
        ...transformEntries(labour16, "LABR"),
        ...transformEntries(part16, "PART"),
      ].map((item, index) => ({
        ...item,
        SrNo: index + 1,
      }));
    }

    setFormData(prev => ({
      ...prev,

      EstimateNo: responseData?.EstimateNo || prev?.EstimateNo || "",
      EstimateDate: responseData?.EstimateDate || prev?.EstimateDate || "", // ✅ was InvoiceDate before
      JobNumber: responseData?.JobNumber || prev?.JobNumber || "",

      // ✅ Fixed mappings to match backend response
      JobPhoneNo: responseData?.JobPhoneNo || prev?.JobPhoneNo || "",
      JobChassisNo: responseData?.JobChassisNo || prev?.JobChassisNo || "",
      jobRegNo: responseData?.jobRegNo || prev?.jobRegNo || "",
      JobEngineNo: responseData?.JobEngineNo || prev?.JobEngineNo || "",
      JobVehicleModel: responseData?.JobVehicleModel?.toString() || prev?.JobVehicleModel || "",
      JobServiceType: responseData?.JobServiceType || prev?.JobServiceType || "",
      JobKmReading: responseData?.JobKmReading || prev?.JobKmReading || "",
      JobPartyName: responseData?.JobPartyName || prev?.JobPartyName || "",
      JobPartyAddress: responseData?.JobPartyAddress || prev?.JobPartyAddress || "",
      JobRemark: responseData?.JobRemark || prev?.JobRemark || "",
      JobPlaceOfSupply: responseData?.JobPlaceOfSupply || prev?.JobPlaceOfSupply || "",
      JobPartyGstin: responseData?.JobPartyGstin || prev?.JobPartyGstin || "",
    
      // Insurance
      JobInsuComp: responseData?.JobInsuComp || prev?.JobInsuComp || "",
      JobSumInsured: responseData?.JobSumInsured || prev?.JobSumInsured || "",
      JobDate: responseData?.JobDate || prev?.JobDate || "",
    
      // Other Expenses & Discounts
      other_Exp_Amt: responseData?.other_Exp_Amt || prev?.other_Exp_Amt ,
      other_Exp_Amt_Two: responseData?.other_Exp_Amt_Two || prev?.other_Exp_Amt_Two ,
      JobOtherExpe: responseData?.JobOtherExpe || prev?.JobOtherExpe ,
      JobDiscOnGoods: responseData?.JobDiscOnGoods || prev?.JobDiscOnGoods ,
      JobDiscGoodsAmt: responseData?.JobDiscGoodsAmt || prev?.JobDiscGoodsAmt ,
      JobDiscOnLab: responseData?.JobDiscOnLab || prev?.JobDiscOnLab ,
      JobDiscOnLabAmt: responseData?.JobDiscOnLabAmt || prev?.JobDiscOnLabAmt ,
      JobDiscount: responseData?.JobDiscount || prev?.JobDiscount ,
      JobEstimateSummary: transformedSummary,
      isDebit,
    }));

    setSummaryData(transformedSummary);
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
        console.log("useEffect triggered, JobNumber:", formData?.JobNumber);
        console.log(formData, "formData")
        if (formData?.JobNumber) {
            GetInvoiceByTranId();
        }
    }, [formData?.JobNumber]);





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
            EstimateDate: prev?.Date || currentDate,
        }));
    }, []);






    const handlePriceBlur = (e: React.FocusEvent<HTMLInputElement>, index: number) => {
        const { name, value } = e.target;
        if (value) {
            // Remove any non-numeric characters except decimal point
            const cleanedValue = value.replace(/[^0-9.]/g, '');
            // Ensure proper decimal format
            const formattedValue = parseFloat(cleanedValue).toFixed(2);

            if (activeTable === "L") {
                handleTable1Change(index, name, formattedValue);
            } else {
                handleTable2Change(index, name, formattedValue);
            }
        }
    };


    const handlePriceBlur1 = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        let formattedValue = parseFloat(value).toFixed(2);
        handleInputChange(name, formattedValue);
        calculateInvoiceTotal();
    };


    const calculateInvoiceTotal = () => {
        // Safely parse all values with default 0
        const partAmt = parseFloat(formData?.JobPartAmt || "0") || 0;
        const labourAmt = parseFloat(formData?.JobLabourAmt || "0") || 0;
        const cgstAmt = parseFloat(formData?.JobCgstAmt || "0") || 0;
        const sgstAmt = parseFloat(formData?.JobSgstAmt || "0") || 0;
        const igstAmt = parseFloat(formData?.JobIgstAmt || "0") || 0;
        const otherExpenses = parseFloat(formData?.JobOtherExpe || "0") || 0;
        const discount = parseFloat(formData?.JobDiscount || "0") || 0;

        console.log("Calculating invoice total with values:", {
            partAmt, labourAmt, cgstAmt, sgstAmt, igstAmt, otherExpenses, discount
        });

        // Calculate subtotal (subtract discount)
        const subtotal = partAmt + labourAmt + cgstAmt + sgstAmt + igstAmt + otherExpenses + discount;

        // Calculate round off
        const roundedTotal = Math.round(subtotal);
        const roundOff = roundedTotal - subtotal;

        console.log("Results:", {
            subtotal,
            roundedTotal,
            roundOff
        });

        setFormData(prev => ({
            ...prev,
            JobInoiceTotal: roundedTotal.toFixed(2),
            Round_Off_Amt: roundOff.toFixed(2),
            OriginalInvoiceTotal: subtotal.toFixed(2)
        }));
    };

    // Make sure this effect runs whenever any relevant value changes
    useEffect(() => {
        calculateInvoiceTotal();
    }, [
        formData?.JobPartAmt,
        formData?.JobLabourAmt,
        formData?.JobCgstAmt,
        formData?.JobSgstAmt,
        formData?.JobIgstAmt,
        formData?.JobOtherExpe,
        formData?.JobDiscount
    ]);


    useEffect(() => {
        const values = {
            otherExp1: parseFloat(formData?.other_Exp_Amt || "0") || 0,
            otherExp2: parseFloat(formData?.other_Exp_Amt_Two || "0") || 0,
            goodsDisc: parseFloat(formData?.JobDiscGoodsAmt || "0") || 0,
            laborDisc: parseFloat(formData?.JobDiscOnLabAmt || "0") || 0
        };

        // Calculate totals (excluding round off from other expenses)
        const expenseTotal = values.otherExp1 + values.otherExp2;
        const discountTotal = values.goodsDisc + values.laborDisc;

        setFormData(prev => ({
            ...prev,
            JobOtherExpe: expenseTotal.toFixed(2),
            JobDiscount: discountTotal.toFixed(2)
        }));

    }, [
        formData?.other_Exp_Amt,
        formData?.other_Exp_Amt_Two,
        formData?.JobDiscGoodsAmt,
        formData?.JobDiscOnLabAmt
    ]);

    const calculateTaxableSum = () => {
        if (activeTable === "L") {
            // Calculate sums for Labour
            const labourSum = tableData1.reduce((sum, row) => sum + (parseFloat(row.L_Taxable) || 0), 0);
            const cgstSum = tableData1.reduce((sum, row) => sum + (parseFloat(row.L_CGST_AMT) || 0), 0);
            const sgstSum = tableData1.reduce((sum, row) => sum + (parseFloat(row.L_SGST_AMT) || 0), 0);
            const igstSum = tableData1.reduce((sum, row) => sum + (parseFloat(row.L_IGST_AMT) || 0), 0);

            setFormData(prev => ({
                ...prev,
                JobLabourAmt: labourSum.toFixed(2),
                JobCgstAmt: cgstSum.toFixed(2),
                JobSgstAmt: sgstSum.toFixed(2),
                JobIgstAmt: igstSum.toFixed(2)
            }));
        } else {
            // Calculate sums for Parts
            const partSum = tableData2.reduce((sum, row) => sum + (parseFloat(row.P_Taxable) || 0), 0);
            const cgstSum = tableData2.reduce((sum, row) => sum + (parseFloat(row.P_CGST_AMT) || 0), 0);
            const sgstSum = tableData2.reduce((sum, row) => sum + (parseFloat(row.P_SGST_AMT) || 0), 0);
            const igstSum = tableData2.reduce((sum, row) => sum + (parseFloat(row.P_IGST_AMT) || 0), 0);

            setFormData(prev => ({
                ...prev,
                JobPartAmt: partSum.toFixed(2),
                JobCgstAmt: cgstSum.toFixed(2),
                JobSgstAmt: sgstSum.toFixed(2),
                JobIgstAmt: igstSum.toFixed(2)
            }));
        }
    };

    useEffect(() => {
        if (formData.JobEstimateSummary && formData.JobEstimateSummary.length > 0) {

            const safeParse = (value: any) => parseFloat(value) || 0;

            // Parts
            const partItems = formData.JobEstimateSummary.filter(item =>
                item.Category === 'TXBL' || (item.PartNo && String(item.PartNo).startsWith('P'))
            );

            const partTotal = partItems.reduce((sum, item) => sum + safeParse(item.Taxable), 0);
            const partCgstTotal = partItems.reduce((sum, item) => sum + safeParse(item.CGST_AMT), 0);
            const partSgstTotal = partItems.reduce((sum, item) => sum + safeParse(item.SGST_AMT), 0);
            const partIgstTotal = partItems.reduce((sum, item) => sum + safeParse(item.IGST_AMT), 0);

            // Labour
            const labourItems = formData.JobEstimateSummary.filter(item =>
                item.Category === 'LABR' || (item.PartNo && String(item.PartNo).startsWith('L'))
            );

            const labourTotal = labourItems.reduce((sum, item) => sum + safeParse(item.Taxable), 0);
            const labourCgstTotal = labourItems.reduce((sum, item) => sum + safeParse(item.CGST_AMT), 0);
            const labourSgstTotal = labourItems.reduce((sum, item) => sum + safeParse(item.SGST_AMT), 0);
            const labourIgstTotal = labourItems.reduce((sum, item) => sum + safeParse(item.IGST_AMT), 0);

            const totalCgst = partCgstTotal + labourCgstTotal;
            const totalSgst = partSgstTotal + labourSgstTotal;
            const totalIgst = partIgstTotal + labourIgstTotal;

            setFormData(prev => ({
                ...prev,
                JobPartAmt: partTotal.toFixed(2),
                JobLabourAmt: labourTotal.toFixed(2),
                JobCgstAmt: totalCgst.toFixed(2),
                JobSgstAmt: totalSgst.toFixed(2),
                JobIgstAmt: totalIgst.toFixed(2)
            }));
        }
    }, [formData.JobEstimateSummary]);




    const [company, setcompany] = useState([]);
    const [companylogo, setcompanylogo] = useState();
    const [Marutilogo, setMarutilogo] = useState();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Dealsheet/PreData`,
                {
                    branch: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log("Fetched PreData:", response.data);
            setcompany(response.data.BranchData);
            setcompanylogo(response.data.BranchDatalogo);
            setMarutilogo(response.data.MarutilogoImg);
        } catch (error) {
            // Handle the error here
            console.error("An error occurred while fetching data:", error);
            // Optionally, show an error message to the user
        }
    };



    useEffect(() => {
        PermsMst()
    }, [])

    const [TermsData, setTermsData] = useState([])
    const PermsMst = async () => {
        setIsLoading(true);

        try {

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getQutTermsData`,
                {
                    Loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name
                    },
                }
            );

            console.log(result, "getQutTermsData")

            setTermsData(result?.data?.TermsData)

        } catch (error) {
            console.error("Error", error);
        }
        finally {
            setIsLoading(false);
        }
    };


    const componentRef = useRef();
    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    const getLabel = (options, value) => {
        const found = options.find(opt => opt.value === value);
        return found ? found.label : value; // fallback to value if no match
    };






    function convertAmountToWords(amount: number | string): string {
        const ones = [
            "", "One", "Two", "Three", "Four", "Five",
            "Six", "Seven", "Eight", "Nine", "Ten",
            "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen",
            "Eighteen", "Nineteen",
        ];

        const tens = [
            "", "", "Twenty", "Thirty", "Forty", "Fifty",
            "Sixty", "Seventy", "Eighty", "Ninety",
        ];

        const numToWords = (num: number): string => {
            if (num === 0) return "Zero";
            if (num < 20) return ones[num];
            if (num < 100)
                return tens[Math.floor(num / 10)] + (num % 10 ? " " + ones[num % 10] : "");
            if (num < 1000)
                return ones[Math.floor(num / 100)] + " Hundred" + (num % 100 ? " " + numToWords(num % 100) : "");
            if (num < 100000)
                return numToWords(Math.floor(num / 1000)) + " Thousand" + (num % 1000 ? " " + numToWords(num % 1000) : "");
            if (num < 10000000)
                return numToWords(Math.floor(num / 100000)) + " Lakh" + (num % 100000 ? " " + numToWords(num % 100000) : "");
            return numToWords(Math.floor(num / 10000000)) + " Crore" + (num % 10000000 ? " " + numToWords(num % 10000000) : "");
        };

        // Ensure amount is a number
        const amountNum = typeof amount === "number" ? amount : parseFloat(amount || "0");

        // Always convert to 2 decimals
        const [rupeesStr, paiseStr] = amountNum.toFixed(2).split(".");
        const rupees = parseInt(rupeesStr, 10);
        const paise = parseInt(paiseStr, 10);

        let result = "";
        if (rupees > 0) {
            result += numToWords(rupees) + " Rupees";
        }
        if (paise > 0) {
            result += (rupees > 0 ? " And " : "") + numToWords(paise) + " Paise";
        }

        // Always end with "Only"
        return result ? result + " Only" : "Zero Only";
    }
    const resetForm = () => {
        setSelectedRow(null);
        setTableData1([{
            L_SrNo: "",
            L_Labr: "",
            L_Labr_No: "",
            Description: "",
            L_Categ: "LABR",
            L_Qty: "1",
            L_MRP: "",
            L_Rate: "",
            L_DiscPer: "",
            L_Disc: "",
            L_Taxable: "",
            L_CGST_AMTPer: "",
            L_CGST_AMT: "",
            L_SGST_AMTPer: "",
            L_SGST_AMT: "",
            L_IGST_AMT_Per: "",
            L_IGST_AMT: "",
            L_NET_AMT: "",
        }]);
        setTableData2([{
            P_SrNo: "",
            P_Labr: "",
            P_Item_No: "",
            P_Description: "",
            P_Categ: "TXBL",
            P_Qty: "1",
            P_MRP: "",
            P_Rate: "",
            P_DiscPer: "",
            P_Disc: "",
            P_Taxable: "",
            P_CGST_AMTPer: "",
            P_CGST_AMT: "",
            P_SGST_AMTPer: "",
            P_SGST_AMT: "",
            P_IGST_AMT_Per: "",
            P_IGST_AMT: "",
            P_NET_AMT: "",
        }]);
    };




    const [LabourData, setLabourData] = useState([])
    const [LabourDesc, setLabourDesc] = useState([])
    const [PartDesc, setPartDesc] = useState([])
    const [PartrData, setPartData] = useState([])



    const GetDropDataInJob = async (searchText: string = "", type = "L_Labr_No") => {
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

            const LabourData1 = (result.data.labour || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));

            const LabourDesc1 = (result.data?.labour1 || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));




            setLabourData(prevData => {
                const combined = [...prevData, ...LabourData1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });

            setLabourDesc(prevData => {
                const combined = [...prevData, ...LabourDesc1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });

            // Return both datasets
            return { LabourData1, LabourDesc1 };



        } catch (error) {
            console.error("Error fetching data:", error);
            return { LabourData1: [], LabourDesc1: [] };
        }
    };
    const GetDropDataInJob1 = async (searchText: string = "", type = "L_Labr_No") => {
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

            const LabourData1 = (result.data.labour || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));

            const LabourDesc1 = (result.data?.labour1 || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));




            setLabourData(prevData => {
                const combined = [...prevData, ...LabourData1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });

            setLabourDesc(prevData => {
                const combined = [...prevData, ...LabourDesc1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });

            // Return both datasets
            return { LabourData1, LabourDesc1 };



        } catch (error) {
            console.error("Error fetching data:", error);
            return { LabourData1: [], LabourDesc1: [] };
        }
    };



    const handleSearchPart = (text) => {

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

    const GetDropDataInPart = async (searchText: string = "", type = "P_Item_No") => {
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

            // Return both datasets
            return { PartData1, PartDesc1 };


        } catch (error) {
            console.error("Error fetching data:", error);
            return { PartData1: [], PartDesc1: [] };
        }
    };

    const GetDropDataInPart1 = async (searchText: string = "", type = "P_Item_No") => {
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

            // Return both datasets
            return { PartData1, PartDesc1 };


        } catch (error) {
            console.error("Error fetching data:", error);
            return { PartData1: [], PartDesc1: [] };
        }
    };


    const handleSearch = (text) => {
        GetDropDataInJob(text).then((data) => {
            // Append new data and remove duplicates
            setLabourData(prevData => {
                const combined = [...prevData, ...data.LabourData1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });

            setLabourDesc(prevData => {
                const combined = [...prevData, ...data.LabourDesc1];
                return combined.filter((item, index, self) =>
                    index === self.findIndex(t => t.value === item.value)
                );
            });
        });
    };



    return (
        <><div>
            <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
                <div className="col-span-12 rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                    <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                        <h1 className=" flex gap-x-2 font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                            <FaTools size={30} className="" title="Service" />
                            Job-Invoice & Debit Memo Invoice
                        </h1>
                        <div className="flex  flex-wrap gap-x-2">
                            {/* {!formData?.tran_id_DebitMemo && <Button className="ml-1" variant={"save"} onClick={DataSave}>Save</Button>}
                            {formData?.tran_id_DebitMemo && <Button className="ml-1" variant={"update"} onClick={DataUpdate}>Update</Button>} */}


                            {!Tran_Id1 && !formData?.isDebit && (
                                <Button className="ml-1" variant={"save"} onClick={DataSave}>
                                    Save
                                </Button>
                            )}
                            {(Tran_Id1 || formData?.isDebit) && (
                                <Button className="ml-1" variant={"update"} onClick={DataUpdate}>
                                    Update
                                </Button>
                            )}
                            <Button className="ml-1" variant={"print"} onClick={() => history?.back()}>Back</Button>
                            {/* <Button className="ml-1" variant={"print"} onClick={handlePrint}>Print</Button> */}
                        </div>
                    </div>
                </div>


                <div className="col-span-12 md:col-span-12 lg:col-span-12">
                    <div className="grid grid-cols-12 gap-x-2">
                        <div className="col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-3">
                            <Eselect
                                h={6}
                                className="h-6"
                                title="Book Name"
                                option={BookNameOpstion || []}
                                name="BookName"
                                initialValue={formData?.BookName}
                                handleInputChange={handleInputChange}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-1 ">
                            <Ainput
                                className="h-6"
                                title={"Invoice No"}
                                type={"number"}
                                name={"Performa_Invoice_No"}
                                value={formData?.Performa_Invoice_No}
                                handleInputChange={handleInputChange}
                                disabled
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title="Estimate No."
                                type="number"
                                name="EstimateNo"
                                value={formData?.EstimateNo}
                                handleInputChange={handleInputChange}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-1 lg:col-span-1 ">
                            <div className="bg-primary text-center font-bold text-white h-6 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                                <LuRefreshCcwDot
                                    className={`h-4 w-full mt-1 ${isClicked1 ? "animate-spin" : ""}`}
                                    onClick={FetchDetailsByEstimateNo}
                                />
                            </div>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-1">
                            <AinputDate
                                title="Date"
                                type="date"
                                name="EstimateDate"
                                value={formData?.EstimateDate}
                                handleInputChange={handleInputChange}
                                className="h-[25px]"
                                disabled
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-6"
                                title="Job Number"
                                type="number"
                                name="JobNumber"
                                value={formData?.JobNumber}
                                handleInputChange={handleInputChange}
                                disabled={!!formData?.flagDebitMemo || !!Tran_Id1}

                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-1 ">
                            <div className="bg-primary text-center font-bold text-white h-6 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                                <LuRefreshCcwDot
                                    className={`h-4 w-full mt-1 ${isClicked2 ? "animate-spin" : ""}`}
                                    onClick={GetInvoiceByTranId} />
                            </div>
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Phone"}
                                type={"number"}
                                name={"JobPhoneNo"}
                                value={formData?.JobPhoneNo}
                                handleInputChange={handleInputChange}
                                max={10} />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-6"
                                title={"Chassis No"}
                                type={"text"}
                                name={"JobChassisNo"}
                                value={formData?.JobChassisNo}
                                handleInputChange={handleInputChange} />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Registration No."}
                                type={"text"}
                                name={"jobRegNo"}
                                value={formData?.jobRegNo}
                                handleInputChange={handleInputChange} />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-1 ">
                            <div className="bg-primary text-center font-bold text-white h-6 w-full flex justify-center mt-6 rounded-md bg-sky-500 cursor-pointer">
                                <LuRefreshCcwDot
                                    className={`h-4 w-full mt-1 ${isClicked3 ? "animate-spin" : ""}`}
                                    onClick={FetchChassisDetailsForJobEstiate} />
                            </div>
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Engine No."}
                                type={"text"}
                                name={"JobEngineNo"}
                                value={formData?.JobEngineNo}
                                handleInputChange={handleInputChange} />

                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                            <Eselect
                                h={6}
                                className="h-6"
                                title="Vehicle Model"
                                option={VehicleModelOps || []}
                                name="JobVehicleModel"
                                initialValue={formData?.JobVehicleModel}
                                handleInputChange={handleInputChange}
                            // redlabel="*" 
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                            <Eselect
                                h={6}
                                className="h-6"
                                title={"Service Type "}
                                option={ServiceType || []}
                                name={"JobServiceType"}
                                initialValue={formData?.JobServiceType}
                                handleInputChange={handleInputChange} />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Km Reading"}
                                type={"number"}
                                name={"JobKmReading"}
                                value={formData?.JobKmReading}
                                handleInputChange={handleInputChange} />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Survey By"}
                                type={"text"}
                                name={"Survey_By"}
                                value={formData?.Survey_By}
                                handleInputChange={handleInputChange} />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Re-Inspect"}
                                type={"text"}
                                name={"Re_Inspect"}
                                value={formData?.Re_Inspect}
                                handleInputChange={handleInputChange} />
                        </div>





                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-6"
                                title={"Incentive By"}
                                type={"number"}
                                name={"Incentive_By"}
                                value={formData?.Incentive_By}
                                handleInputChange={handleInputChange} />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-6 text-right"
                                title={"Incentive Amt"}
                                type={"number"}
                                name={"Incentive_Amt"}
                                value={formData?.Incentive_Amt}
                                handleInputChange={handleInputChange} />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                            <Ainput
                                className="h-6"
                                title={"Party Name"}
                                type={"text"}
                                name={"JobPartyName"}
                                value={formData?.JobPartyName}
                                handleInputChange={handleInputChange} />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                            <Ainput
                                className="h-6"
                                title={"Address"}
                                type={"text"}
                                name={"JobPartyAddress"}
                                value={formData?.JobPartyAddress}
                                handleInputChange={handleInputChange} />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                            <Ainput
                                className="h-6"
                                title={"Remark"}
                                type={"text"}
                                name={"JobRemark"}
                                value={formData?.JobRemark}
                                handleInputChange={handleInputChange} />
                        </div>
                    </div>
                </div>


                <div className="col-span-12 md:col-span-12 lg:col-span-12 mt-1">
                    <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
                        <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Customer's Details
                        </div>
                        <div className="grid grid-cols-12 gap-x-2 p-2">
                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Eselect
                                    h={6}
                                    className="h-6"
                                    title={"Place Of Supply "}
                                    option={state || []}
                                    name={"JobPlaceOfSupply"}
                                    initialValue={formData?.JobPlaceOfSupply}
                                    handleInputChange={handleInputChange} />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Eselect
                                    h={6}
                                    className="h-6"
                                    title={"Registration Type"}
                                    option={RegistrationType || []}
                                    name={"JobRegType"}
                                    initialValue={formData?.JobRegType}
                                    handleInputChange={handleInputChange}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Supplier GSTIN"}
                                    type={"text"}
                                    name={"JobPartyGstin"}
                                    value={formData?.JobPartyGstin}
                                    handleInputChange={handleInputChange} />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Supplier PAN No"}
                                    type={"text"}
                                    name={"JobPartyPanNo"}
                                    value={formData?.JobPartyPanNo}
                                    handleInputChange={handleInputChange} />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Supplier Name"}
                                    type={"text"}
                                    name={"Performa_Supp_Name"}
                                    value={formData?.Performa_Supp_Name}
                                    handleInputChange={handleInputChange} />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                                <Ainput
                                    className="h-6"
                                    title={"Contact No"}
                                    type={"number"}
                                    name={"Contact_No"}
                                    value={formData?.Contact_No}
                                    handleInputChange={handleInputChange}
                                    max={10}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-7">
                                <Ainput
                                    className="h-6"
                                    title={"Address"}
                                    type={"text"}
                                    name={"Performa_Supp_Address"}
                                    value={formData?.Performa_Supp_Address}
                                    handleInputChange={handleInputChange} />
                            </div>
                        </div>
                    </div>
                </div>




                <div className="col-span-12 md:col-span-12 lg:col-span-6">
                    <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
                        <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Expenses Details
                        </div>
                        <div className="grid grid-cols-12 gap-x-2 p-2">

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                <Eselect
                                    className="h-6 text-right"
                                    title={"Other Expenses 1"}
                                    option={other_Exp || []}
                                    name={"other_Exp"}
                                    initialValue={formData?.other_Exp}
                                    handleInputChange={handleInputChange} />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Other Expenses Amt 1"}
                                    type={"number"}
                                    name={"other_Exp_Amt"}
                                    value={formData?.other_Exp_Amt}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1} />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                <Eselect
                                    className="h-6 text-right"
                                    title={"Other Expenses 2"}
                                    option={other_Exp || []}
                                    name={"other_Exp_Two"}
                                    initialValue={formData?.other_Exp_Two}
                                    handleInputChange={handleInputChange}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Other Expenses Amt 2"}
                                    type={"number"}
                                    name={"other_Exp_Amt_Two"}
                                    value={formData?.other_Exp_Amt_Two}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                />
                            </div>


                            {/* <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                                <Eselect
                                    className="h-6 text-right"
                                    title={"Round Off"}
                                    option={other_Exp || []}
                                    name={"other_Exp_Two"}
                                    initialValue={formData?.Round_Off}
                                    handleInputChange={handleInputChange}
                                />
                            </div> */}



                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-6">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Round Off Amount"}
                                    type={"number"}
                                    name={"Round_Off_Amt"}
                                    value={formData?.Round_Off_Amt}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1} />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-6">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Other Expenses"}
                                    type={"number"}
                                    name={"JobOtherExpe"}
                                    value={formData?.JobOtherExpe || "0.00"}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly />
                            </div>
                        </div>
                    </div>
                </div>




                <div className="col-span-12 md:col-span-12 lg:col-span-6">
                    <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
                        <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Amount
                        </div>
                        <div className="grid grid-cols-12 gap-x-2 p-2">

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Disc. on Goods %"}
                                    type={"number"}
                                    name={"JobDiscOnGoods"}
                                    value={formData?.JobDiscOnGoods}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1} />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Amount"}
                                    type={"number"}
                                    name={"JobDiscGoodsAmt"}
                                    value={formData?.JobDiscGoodsAmt}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1} />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Disc. On Labour %"}
                                    type={"number"}
                                    name={"JobDiscOnLab"}
                                    value={formData?.JobDiscOnLab}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1} />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Amount"}
                                    type={"number"}
                                    name={"JobDiscOnLabAmt"}
                                    value={formData?.JobDiscOnLabAmt}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1} />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Discount (-)"}
                                    type={"number"}
                                    name={"JobDiscount"}
                                    value={formData?.JobDiscount}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly />
                            </div>




                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Part Amt"}
                                    type={"number"}
                                    name={"JobPartAmt"}
                                    value={formData?.JobPartAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Labour Amt"}
                                    type={"number"}
                                    name={"JobLabourAmt"}
                                    value={formData?.JobLabourAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"CGST Amt"}
                                    type={"number"}
                                    name={"JobCgstAmt"}
                                    value={formData?.JobCgstAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"SGST Amt"}
                                    type={"number"}
                                    name={"JobSgstAmt"}
                                    value={formData?.JobSgstAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"IGST Amt"}
                                    type={"number"}
                                    name={"JobIgstAmt"}
                                    value={formData?.JobIgstAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Invoice Total"}
                                    type={"number"}
                                    name={"JobInoiceTotal"}
                                    value={formData?.JobInoiceTotal}
                                    handleInputChange={handleInputChange}
                                    onBlur={handlePriceBlur1}
                                    readOnly
                                />
                            </div>
                        </div>
                    </div>


                </div>




                <div className="col-span-12 mt-3">
                    <div className="relative overflow-x-auto">
                        <p className="text-black dark:text-white">L/p</p>
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700">
                            <thead className="top-0 z-1 sticky h-6 bg-gray-50 dark:bg-gray-800 rounded-lg text-black dark:text-white">
                                <tr>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">SrNo</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">PartNo</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Part Name</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Category</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Qty</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">MRP</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Rate</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Disc%</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Disc</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Taxable</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">%</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">CGST AMT</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">%</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">SGST AMT</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">%</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">IGST AMT</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">NET AMT</th>
                                </tr>
                            </thead>
                            <tbody>
                                {summaryData.map((row, index) => (
                                    <tr
                                        key={index}
                                        className={`bg-white dark:bg-input border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 hover:cursor-pointer ${selectedRow && selectedRow.SrNo == row.SrNo
                                            ? 'bg-yellow dark:bg-yellow'
                                            : ''
                                            }`}
                                        onClick={() => loadRowToForm(row)}
                                    >
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{row.SrNo}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{row.PartNo}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{row.PartName}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{row.Category}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{row.Qty}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.MRP}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.Rate}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.DiscPer}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.Disc}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.Taxable}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.CGST_Per}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.CGST_AMT}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.SGST_Per}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.SGST_AMT}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.IGST_Per}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.IGST_AMT}</td>
                                        <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{row.NET_AMT}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>



                {activeTable === "L" && (
                    <div className="col-span-12 md:col-span-12 mt-1">
                        <div className="mt-4">
                            <p className="uppercase text-sm font-bold">Labour Entry</p>
                            <div className="overflow-x-auto h-[400px]">
                                <table className="min-w-full text-xs shadow-signUp rounded-lg">
                                    <thead className="sticky top-0 h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
                                        <tr>
                                            <th className="py-3 border px-4 text-start">SrNo</th>
                                            <th className="py-3 border px-4 text-start">L</th>
                                            <th className="py-3 border px-4 text-start whitespace-nowrap">Labour No</th>
                                            <th className="py-3 border px-4 text-start">Description</th>
                                            <th className="py-3 border px-4 text-start">Category</th>
                                            <th className="py-3 border px-4 text-start">Qty</th>
                                            <th className="py-3 border px-4 text-start">MRP</th>
                                            <th className="py-3 border px-4 text-start">Labour Rate</th>
                                            <th className="py-3 border px-4 text-start">Disc%</th>
                                            <th className="py-3 border px-4 text-start">Disc</th>
                                            <th className="py-3 border px-4 text-start">Taxable</th>
                                            <th className="py-3 border px-4 text-start">%</th>
                                            <th className="py-3 border px-4 text-start">CGST AMT</th>
                                            <th className="py-3 border px-4 text-start">%</th>
                                            <th className="py-3 border px-4 text-start">SGST AMT</th>
                                            <th className="py-3 border px-4 text-start">%</th>
                                            <th className="py-3 border px-4 text-start">IGST AMT</th>
                                            <th className="py-3 border px-4 text-start">NET AMT</th>
                                            <th className="py-3 border px-4 text-start">{selectedRow ? "Update" : "Add"}</th>
                                            <th className="py-3 border px-4 text-start">Refresh</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tableData1.map((row, index) => (
                                            <tr key={index} className="bg-white dark:bg-input border-b">
                                                {/* SrNo */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_SrNo"
                                                        value={selectedRow ? selectedRow.SrNo : index + 1}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white  w-14 h-8 px-2 "
                                                        disabled />
                                                </td>

                                                {/* L */}
                                                <td className="border px-1 py-1">
                                                    <select
                                                        name="L_Labr"
                                                        value={activeTable === "L" ? "1" : "2"} // Force the correct value based on activeTable
                                                        onChange={(e) => handleTable1LPOptionChange(index, e.target.value)}
                                                        className="dark:bg-input bg-white w-11 h-8 px-2"
                                                    >
                                                        {L_P_Option.map(option => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>

                                                {/* Labour No */}
                                                <td className="border px-1 py-1">
                                                    {/* <Eselect
                                                        h={5}
                                                        className="h-5  w-40"
                                                        title=""
                                                        option={LabourData || []}
                                                        name="L_Labr_No"
                                                        initialValue={row.L_Labr_No || ""}
                                                        handleInputChange={(name, value) => handleTable1Change(index, name, value)}
                                                    /> */}

                                                    <InventorySelect1
                                                        title=""
                                                        option={LabourData || []}
                                                        name="L_Labr_No"
                                                        initialValue={row.L_Labr_No.toString()}
                                                        handleInputChange={(name, value) => handleTable1Change(index, name, value)}
                                                        fetchOptions={async (search) => {
                                                            const data = await GetDropDataInJob(search);
                                                            console.log(data.LabourData1, "labardataatt")
                                                            return data.LabourData1 || LabourData;
                                                        }}
                                                        externalOptions={LabourData || []}
                                                        onSearch={handleSearch}
                                                    />




                                                </td>

                                                {/* Description */}
                                                <td className="border px-1 py-1">

                                                    {/* <Eselect
                                                        h={5}
                                                        className="h-5  w-40"
                                                        title=""
                                                        option={LabourDesc || []}
                                                        name="Description"
                                                        initialValue={row.Description}
                                                        handleInputChange={(name, value) => handleTable1Change(index, name, value)}
                                                    /> */}





                                                    <InventorySelect1
                                                        title=""
                                                        option={LabourDesc}
                                                        name="Description"
                                                        initialValue={row.Description || ""}
                                                        handleInputChange={(name, value) => handleTable1Change(index, name, value)}
                                                        fetchOptions={async (search) => {
                                                            const data = await GetDropDataInJob(search);
                                                            console.log(data.LabourDesc1, "lbsr desc...,,")
                                                            return data.LabourDesc1 || LabourDesc;
                                                        }}
                                                        externalOptions={LabourDesc}
                                                        onSearch={handleSearch}
                                                    />


                                                </td>

                                                {/* Category */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="text"
                                                        name="L_Categ"
                                                        value={row.L_Categ || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white  w-14 h-8 px-2 "
                                                        disabled />
                                                </td>

                                                {/* Qty */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_Qty"
                                                        value={row.L_Qty || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2 text-right" />
                                                </td>

                                                {/* MRP */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_MRP"
                                                        value={row.L_MRP || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2 text-right"
                                                        onBlur={(e) => handlePriceBlur(e, index)} />
                                                </td>

                                                {/* Rate */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_Rate"
                                                        value={row.L_Rate || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* Disc% */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_DiscPer"
                                                        value={row.L_DiscPer || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right" />
                                                </td>

                                                {/* Disc */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_Disc"
                                                        value={row.L_Disc || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* Taxable */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_Taxable"
                                                        value={row.L_Taxable || "0.00"}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* % */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_CGST_AMTPer"
                                                        value={row.L_CGST_AMTPer || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-14 h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* CGST AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_CGST_AMT"
                                                        value={row.L_CGST_AMT || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* % */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_SGST_AMTPer"
                                                        value={row.L_SGST_AMTPer || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* SGST AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_SGST_AMT"
                                                        value={row.L_SGST_AMT || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* % */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_IGST_AMT_Per"
                                                        value={row.L_IGST_AMT_Per || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* IGST AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_IGST_AMT"
                                                        value={row.L_IGST_AMT || ""}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                {/* NET AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="L_NET_AMT"
                                                        value={row.L_NET_AMT || "0.00"}
                                                        onChange={(e) => handleTable1Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white  w-full h-8 px-2  text-right"
                                                        readOnly />
                                                </td>

                                                <td className="border px-1 py-1">
                                                    <Button
                                                        onClick={addToSummary}
                                                        variant={selectedRow ? "update" : "save"}
                                                        className="glow-on-hover"
                                                    >
                                                        {selectedRow ? "Update" : "Add"}
                                                    </Button>
                                                </td>
                                                <td className="border px-1 py-1">
                                                    <Button
                                                        variant={"outline"}
                                                        onClick={resetForm}
                                                        className="glow-on-hover"
                                                    >
                                                        Refresh
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeTable === "P" && (
                    <div className="col-span-12 md:col-span-12 mt-1">
                        <div className="mt-4">
                            <p className="uppercase text-sm font-bold">Part Entry</p>
                            <div className="overflow-x-auto h-[400px]">
                                <table className="min-w-full text-xs shadow-signUp rounded-lg">
                                    <thead className="sticky top-0 h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
                                        <tr>
                                            <th className="py-3 border px-4 text-start">SrNo</th>
                                            <th className="py-3 border px-4 text-start">P</th>
                                            <th className="py-3 border px-4 text-start whitespace-nowrap">Item No</th>
                                            <th className="py-3 border px-4 text-start">Description</th>
                                            <th className="py-3 border px-4 text-start">Category</th>
                                            <th className="py-3 border px-4 text-start">Qty</th>
                                            <th className="py-3 border px-4 text-start">MRP</th>
                                            <th className="py-3 border px-4 text-start">Rate</th>
                                            <th className="py-3 border px-4 text-start">Disc%</th>
                                            <th className="py-3 border px-4 text-start">Disc</th>
                                            <th className="py-3 border px-4 text-start">Taxable</th>
                                            <th className="py-3 border px-4 text-start">%</th>
                                            <th className="py-3 border px-4 text-start">CGST AMT</th>
                                            <th className="py-3 border px-4 text-start">%</th>
                                            <th className="py-3 border px-4 text-start">SGST AMT</th>
                                            <th className="py-3 border px-4 text-start">%</th>
                                            <th className="py-3 border px-4 text-start">IGST AMT</th>
                                            <th className="py-3 border px-4 text-start">NET AMT</th>
                                            <th className="py-3 border px-4 text-start">{selectedRow ? "Update" : "Add"}</th>
                                            <th className="py-3 border px-4 text-start">Refresh</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tableData2.map((row, index) => (
                                            <tr key={index} className="bg-white dark:bg-input border-b">
                                                {/* SrNo */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_SrNo"
                                                        value={selectedRow ? selectedRow.SrNo : index + 1}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white w-14 h-8 px-2"
                                                        disabled />
                                                </td>

                                                {/* P */}
                                                <td className="border px-1 py-1">
                                                    <select
                                                        name="P_Labr"
                                                        value={activeTable === "P" ? "2" : "1"} // Force the correct value based on activeTable
                                                        onChange={(e) => handleTable2LPOptionChange(index, e.target.value)}
                                                        className="dark:bg-input bg-white w-11 h-8 px-2"
                                                    >
                                                        {L_P_Option.map(option => (
                                                            <option key={option.value} value={option.value}>
                                                                {option.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>

                                                {/* Item No */}
                                                <td className="border px-1 py-1">
                                                    <InventorySelect1
                                                        title=""
                                                        option={PartrData || []}
                                                        name="P_Item_No"
                                                        initialValue={row.P_Item_No?.toString()}
                                                        handleInputChange={(name, value) => handleTable2Change(index, name, value)}
                                                        fetchOptions={async (search) => {
                                                            const data = await GetDropDataInPart(search);

                                                            return data.PartData1 || PartrData;
                                                        }}
                                                        externalOptions={PartrData || []}
                                                        onSearch={handleSearchPart}
                                                    />


                                                </td>

                                                {/* Description */}
                                                <td className="border px-1 py-1">

                                                    <InventorySelect1
                                                        title=""
                                                        option={PartDesc || []}
                                                        name="P_Description"
                                                        initialValue={row.P_Description?.toString()}
                                                        handleInputChange={(name, value) => handleTable2Change(index, name, value)}
                                                        fetchOptions={async (search) => {
                                                            const data = await GetDropDataInPart(search);

                                                            return data.PartDesc1 || PartDesc;
                                                        }}
                                                        externalOptions={PartDesc || []}
                                                        onSearch={handleSearchPart}
                                                    />
                                                </td>

                                                {/* Category */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="text"
                                                        name="P_Categ"
                                                        value={row.P_Categ || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2" />
                                                </td>

                                                {/* Qty */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_Qty"
                                                        value={row.P_Qty || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right" />
                                                </td>

                                                {/* MRP */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_MRP"
                                                        value={row.P_MRP || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        onBlur={(e) => handlePriceBlur(e, index)} />
                                                </td>

                                                {/* Rate */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_Rate"
                                                        value={row.P_Rate || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* Disc% */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_DiscPer"
                                                        value={row.P_DiscPer || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right" />
                                                </td>

                                                {/* Disc */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_Disc"
                                                        value={row.P_Disc || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right" />
                                                </td>

                                                {/* Taxable */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_Taxable"
                                                        value={row.P_Taxable || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* % */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_CGST_AMTPer"
                                                        value={row.P_CGST_AMTPer || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* CGST AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_CGST_AMT"
                                                        value={row.P_CGST_AMT || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* % */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_SGST_AMTPer"
                                                        value={row.P_SGST_AMTPer || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* SGST AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_SGST_AMT"
                                                        value={row.P_SGST_AMT || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* % */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_IGST_AMT_Per"
                                                        value={row.P_IGST_AMT_Per || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        // onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* IGST AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_IGST_AMT"
                                                        value={row.P_IGST_AMT || ""}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right"
                                                        readOnly />
                                                </td>

                                                {/* NET AMT */}
                                                <td className="border px-1 py-1">
                                                    <input
                                                        type="number"
                                                        name="P_NET_AMT"
                                                        value={row.P_NET_AMT || "0.00"}
                                                        onChange={(e) => handleTable2Change(index, e.target.name, e.target.value)}
                                                        onBlur={(e) => handlePriceBlur(e, index)}
                                                        className="dark:bg-input bg-white w-full h-8 px-2 text-right" />
                                                </td>

                                                <td className="border px-1 py-1">
                                                    <Button
                                                        onClick={addToSummary}
                                                        variant={selectedRow ? "update" : "save"}
                                                        className="glow-on-hover"
                                                    >
                                                        {selectedRow ? "Update" : "Add"}
                                                    </Button>
                                                </td>
                                                <td className="border px-1 py-1">
                                                    <Button
                                                        onClick={resetForm}
                                                        variant={"outline"}
                                                        className="glow-on-hover"
                                                    >
                                                        Refresh
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}


            </div>
            <HashloaderComponent isLoading={isLoading} />
        </div>

            <style jsx>{`
    .glow-on-hover {
        width: 80px;
        height: 40px;
        border: none;
        outline: none;
        color: #fff;
        background: linear-gradient(90deg, #ff00cc, #3333ff, #00ffcc);
        cursor: pointer;
        position: relative;
        z-index: 0;
        border-radius: 10px;
    }

    .glow-on-hover:before {
        content: '';
        background: linear-gradient(45deg, #ff0000, #ff7300, #fffb00, #48ff00, #00ffd5, #002bff, #7a00ff, #ff00c8, #ff0000);
        position: absolute;
        top: -2px;
        left: -2px;
        background-size: 400%;
        z-index: -1;
        filter: blur(5px);
        width: calc(100% + 4px);
        height: calc(100% + 4px);
        animation: glowing 20s linear infinite;
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
        border-radius: 10px;
    }

    .glow-on-hover:hover:before {
        opacity: 1;
    }

    .glow-on-hover:after {
        z-index: -1;
        content: '';
        position: absolute;
        width: 100%;
        height: 100%;
        background: inherit;
        left: 0;
        top: 0;
        border-radius: 10px;
    }

    .glow-on-hover:active {
        color: #000;
    }

    .glow-on-hover:active:after {
        background: transparent;
    }

    @keyframes glowing {
        0% { background-position: 0 0; }
        50% { background-position: 400% 0; }
        100% { background-position: 0 0; }
    }
`}</style>


          {/* debit memo invoice printout */}
          <div className="grid grid-cols-12 w-full hidden   print:block" ref={componentRef} >
                <div className="col-span-12 ml-4 mr-4 mt-4">
                    <div className="grid grid-cols-12 items-center justify-between  text-[12px] font-normal w-full">
                        {/* Logo */}
                        <div className="col-span-2 flex items-center">
                            <img
                                src={companylogo || "/logo.png"}
                                alt="Company Logo"
                                className="h-28 w-[150px]"
                                onError={(e) => (e.target.style.display = "none")}
                            />
                        </div>

                        {/* Company Info */}
                        <div className="col-span-8 text-center px-2">
                            <h1 className="text-base font-bold uppercase"> {company?.Comp_Name}</h1>
                            <p className="uppercase my-[2px]">{company?.Godw_Add2}</p>
                            <p className="uppercase my-[2px]">{company?.Godw_Name}</p>
                            <p className="uppercase my-[2px]">{company?.Godw_Add1}</p>
                        </div>

                        {/* Empty right space */}

                        {/* <div className="col-span-2">&nbsp;</div> */}

                        <div className="col-span-2 flex items-center justify-center">
                            <img
                                src={Marutilogo || "/maruti.png"}
                                alt="Company Logo"
                                className="h-20 w-auto"
                                onError={(e) => (e.target.style.display = "none")}
                            />
                        </div>
                    </div>

                    <div className="col-span-12 mt-1">
                        <div className="flex justify-center text-center text-xl font-bold">

                            <p className="border uppercase p-1 ">Tax Invoice</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-12 border mt-2">
                        {/* Left */}
                        <div className="col-span-12 text-[10px]   p-2 ">
                            <strong className="font-bold">Customer Details</strong> <br />
                            <div className="grid grid-cols-12 gap-2">
                                <div className="col-span-2 font-bold">Party Name</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobPartyName}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Phone</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobPhoneNo}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">GST</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobPartyGstin}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Supplier Name</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.Performa_Supp_Name}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Contact No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.Contact_No}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Place of Supply</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{getLabel(state, formData?.JobPlaceOfSupply)}</div>
                                    </div>
                                </div>

                                <div className="col-span-2 font-bold">Invoice No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.Performa_Invoice_No}</div>
                                    </div>
                                </div>

                                <div className="col-span-2 font-bold">Date</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.EstimateDate
                                            ? new Date(formData.EstimateDate).toLocaleDateString("en-GB") // dd/mm/yyyy
                                            : ""}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">PAN No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobPartyPanNo}</div>
                                    </div>
                                </div>



                                <div className="col-span-2 font-bold">Service Type</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{getLabel(ServiceType, formData?.JobServiceType)}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Address</div>
                                <div className="col-span-4 whitespace-nowrap">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 text-[11px] font-semibold uppercase">{formData?.JobPartyAddress}</div>
                                    </div>
                                </div>


                            </div>
                        </div>

                    </div>


                    <div className="grid grid-cols-12  border mt-2">
                        <div className="col-span-12 text-[10px]  p-2">
                            <div className="grid grid-cols-12 gap-1">

                                <div className="col-span-2 font-bold">Reg No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.jobRegNo}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Reg No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.jobRegNo}</div>
                                    </div>
                                </div>

                                <div className="col-span-2 font-bold">Chassis No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobChassisNo}</div>
                                    </div>
                                </div>

                                <div className="col-span-2 font-bold">Engine No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobEngineNo}</div>
                                    </div>
                                </div>

                                <div className="col-span-2 font-bold">Job No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobNumber}</div>
                                    </div>
                                </div>

                                <div className="col-span-2 font-bold">Vehicle KM</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{formData?.JobKmReading}</div>
                                    </div>
                                </div>

                                <div className="col-span-2 font-bold">Vehicle Model</div>
                                <div className="col-span-4 whitespace-nowrap">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{getLabel(VehicleModelOps, formData?.JobVehicleModel)}</div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>



                    {/* L Table */}
                    {summaryData.some(row => row.Category === "LABR") && (() => {
                        const labourRows = summaryData.filter(row => row.Category === "LABR");

                        // check which tax columns should be visible
                        const showCGST = labourRows.some(r => Number(r.CGST_Per) > 0 || Number(r.CGST_AMT) > 0);
                        const showSGST = labourRows.some(r => Number(r.SGST_Per) > 0 || Number(r.SGST_AMT) > 0);
                        const showIGST = labourRows.some(r => Number(r.IGST_Per) > 0 || Number(r.IGST_AMT) > 0);

                        return (
                            <div className="col-span-12 mt-2">
                                <p className="text-black dark:text-white font-bold mb-1 text-sm">Labour Details</p>
                                <div className="relative overflow-x-auto">
                                    <table className="w-full text-[10px] text-left border border-gray-200 dark:border-gray-700">
                                        <thead className="bg-gray-50 dark:bg-gray-800 text-black dark:text-white">
                                            <tr>
                                                <th className="px-4 py-2 border">SrNo</th>
                                                <th className="px-4 py-2 border whitespace-nowrap">Labour Code</th>
                                                <th className="px-4 py-2 border w-[300px]">Description</th>
                                                <th className="px-4 py-2 border">Qty</th>
                                                <th className="px-4 py-2 border">Rate</th>
                                                <th className="px-4 py-2 border whitespace-nowrap">Disc Amt</th>
                                                <th className="px-4 py-2 border">Taxable</th>
                                                {showCGST && <th className="px-4 py-2 border">CGST%</th>}
                                                {showCGST && <th className="px-4 py-2 border">CGST Amt</th>}
                                                {showSGST && <th className="px-4 py-2 border">SGST%</th>}
                                                {showSGST && <th className="px-4 py-2 border whitespace-nowrap">SGST Amt</th>}
                                                {showIGST && <th className="px-4 py-2 border">IGST%</th>}
                                                {showIGST && <th className="px-4 py-2 border whitespace-nowrap">IGST Amt</th>}
                                                <th className="px-4 py-2 border">Net Amt</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {labourRows.map((row, index) => (
                                                <tr key={index} className="border">
                                                    <td className="px-4 py-1 border">{index + 1}</td>
                                                    <td className="px-4 py-1 border">{row.PartNo}</td>
                                                    <td className="px-4 py-1 border w-[300px] whitespace-normal break-words">{row.PartName}</td>
                                                    <td className="px-4 py-1 border text-center">{row.Qty}</td>
                                                    <td className="px-4 py-1 border text-right">{row.Rate}</td>
                                                    <td className="px-4 py-1 border text-right">{row.Disc}</td>
                                                    <td className="px-4 py-1 border text-right">{row.Taxable}</td>
                                                    {showCGST && <td className="px-4 py-1 border text-right">{row.CGST_Per}</td>}
                                                    {showCGST && <td className="px-4 py-1 border text-right">{row.CGST_AMT}</td>}
                                                    {showSGST && <td className="px-4 py-1 border text-right">{row.SGST_Per}</td>}
                                                    {showSGST && <td className="px-4 py-1 border text-right">{row.SGST_AMT}</td>}
                                                    {showIGST && <td className="px-4 py-1 border text-right">{row.IGST_Per}</td>}
                                                    {showIGST && <td className="px-4 py-1 border text-right">{row.IGST_AMT}</td>}
                                                    <td className="px-4 py-1 border text-right">{row.NET_AMT}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        );
                    })()}

                    {/* P Table */}
                    {summaryData.some(row => row.Category === "TXBL") && (() => {
                        const partRows = summaryData.filter(row => row.Category === "TXBL");

                        const showCGST = partRows.some(r => Number(r.CGST_Per) > 0 || Number(r.CGST_AMT) > 0);
                        const showSGST = partRows.some(r => Number(r.SGST_Per) > 0 || Number(r.SGST_AMT) > 0);
                        const showIGST = partRows.some(r => Number(r.IGST_Per) > 0 || Number(r.IGST_AMT) > 0);

                        return (
                            <div className="col-span-12 mt-2">
                                <p className="text-black dark:text-white font-bold mb-2 text-sm">Parts Details</p>
                                <div className="relative overflow-x-auto">
                                    <table className="w-full text-[10px] text-left border border-gray-200 dark:border-gray-700">
                                        <thead className="bg-gray-50 dark:bg-gray-800 text-black dark:text-white">
                                            <tr>
                                                <th className="px-4 py-2 border">SrNo</th>
                                                <th className="px-4 py-2 border whitespace-nowrap">Part Code</th>
                                                <th className="px-4 py-2 border w-[300px]">Description</th>
                                                <th className="px-4 py-2 border">Qty</th>
                                                <th className="px-4 py-2 border">Rate</th>
                                                <th className="px-4 py-2 border whitespace-nowrap">Disc Amt</th>
                                                <th className="px-4 py-2 border">Taxable</th>
                                                {showCGST && <th className="px-4 py-2 border">CGST%</th>}
                                                {showCGST && <th className="px-4 py-2 border whitespace-nowrap">CGST Amt</th>}
                                                {showSGST && <th className="px-4 py-2 border">SGST%</th>}
                                                {showSGST && <th className="px-4 py-2 border whitespace-nowrap">SGST Amt</th>}
                                                {showIGST && <th className="px-4 py-2 border">IGST%</th>}
                                                {showIGST && <th className="px-4 py-2 border whitespace-nowrap">IGST Amt</th>}
                                                <th className="px-4 py-2 border">Net Amt</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {partRows.map((row, index) => (
                                                <tr key={index} className="border">
                                                    <td className="px-4 py-1 border">{index + 1}</td>
                                                    <td className="px-4 py-1 border">{row.PartNo}</td>
                                                    <td className="px-4 py-1 border w-[300px] whitespace-normal break-words">{row.PartName}</td>
                                                    <td className="px-4 py-1 border text-center">{row.Qty}</td>
                                                    <td className="px-4 py-1 border text-right">{row.Rate}</td>
                                                    <td className="px-4 py-1 border text-right">{row.Disc}</td>
                                                    <td className="px-4 py-1 border text-right">{row.Taxable}</td>
                                                    {showCGST && <td className="px-4 py-1 border text-right">{row.CGST_Per}</td>}
                                                    {showCGST && <td className="px-4 py-1 border text-right">{row.CGST_AMT}</td>}
                                                    {showSGST && <td className="px-4 py-1 border text-right">{row.SGST_Per}</td>}
                                                    {showSGST && <td className="px-4 py-1 border text-right">{row.SGST_AMT}</td>}
                                                    {showIGST && <td className="px-4 py-1 border text-right">{row.IGST_Per}</td>}
                                                    {showIGST && <td className="px-4 py-1 border text-right">{row.IGST_AMT}</td>}
                                                    <td className="px-4 py-1 border text-right">{row.NET_AMT}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        );
                    })()}




                    {/* Invoice Summary Block */}
                    <div className="col-span-12 mt-2 border text-[10px]">
                        <div className="grid grid-cols-12 border-b">

                            <div className="col-span-6 border-r border- p-1">
                                <table className="w-full ">
                                    <thead>
                                        <tr className="bg-gray-90">
                                            <th className="border px-2 py-1">Summary</th>
                                            <th className="border px-2 py-1">Taxable Value</th>
                                            <th className="border px-2 py-1">CGST Rate</th>
                                            <th className="border px-2 py-1">CGST Amt</th>
                                            <th className="border px-2 py-1">SGST Rate</th>
                                            <th className="border px-2 py-1">SGST Amt</th>
                                            {/* IGST condition */}
                                            {summaryData.some(r => Number(r.IGST_Per) > 0 || Number(r.IGST_AMT) > 0) && (
                                                <>
                                                    <th className="border px-2 py-1">IGST Rate</th>
                                                    <th className="border px-2 py-1">IGST Amt</th>
                                                </>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {/* P Row (Parts) */}
                                        {summaryData.some(row => row.Category === "TXBL") && (() => {
                                            const partRows = summaryData.filter(r => r.Category === "TXBL");
                                            const taxable = partRows.reduce((acc, r) => acc + (Number(r.Taxable) || 0), 0);
                                            const cgstRate = partRows[0]?.CGST_Per || "0.00";
                                            const sgstRate = partRows[0]?.SGST_Per || "0.00";
                                            const igstRate = partRows[0]?.IGST_Per || "0.00";
                                            const cgstAmt = partRows.reduce((acc, r) => acc + (Number(r.CGST_AMT) || 0), 0);
                                            const sgstAmt = partRows.reduce((acc, r) => acc + (Number(r.SGST_AMT) || 0), 0);
                                            const igstAmt = partRows.reduce((acc, r) => acc + (Number(r.IGST_AMT) || 0), 0);

                                            return (
                                                <tr>
                                                    <td className="border px-2 py-1">(P)</td>
                                                    <td className="border px-2 py-1 text-right">{taxable.toFixed(2)}</td>
                                                    <td className="border px-2 py-1 text-right">{cgstRate}%</td>
                                                    <td className="border px-2 py-1 text-right">{cgstAmt.toFixed(2)}</td>
                                                    <td className="border px-2 py-1 text-right">{sgstRate}%</td>
                                                    <td className="border px-2 py-1 text-right">{sgstAmt.toFixed(2)}</td>
                                                    {/* IGST cells condition */}
                                                    {summaryData.some(r => Number(r.IGST_Per) > 0 || Number(r.IGST_AMT) > 0) && (
                                                        <>
                                                            <td className="border px-2 py-1 text-right">{igstRate}%</td>
                                                            <td className="border px-2 py-1 text-right">{igstAmt.toFixed(2)}</td>
                                                        </>
                                                    )}
                                                </tr>
                                            );
                                        })()}

                                        {/* L Row (Labour) */}
                                        {summaryData.some(row => row.Category === "LABR") && (() => {
                                            const labrRows = summaryData.filter(r => r.Category === "LABR");
                                            const taxable = labrRows.reduce((acc, r) => acc + (Number(r.Taxable) || 0), 0);
                                            const cgstRate = labrRows[0]?.CGST_Per || "0.00";
                                            const sgstRate = labrRows[0]?.SGST_Per || "0.00";
                                            const igstRate = labrRows[0]?.IGST_Per || "0.00";
                                            const cgstAmt = labrRows.reduce((acc, r) => acc + (Number(r.CGST_AMT) || 0), 0);
                                            const sgstAmt = labrRows.reduce((acc, r) => acc + (Number(r.SGST_AMT) || 0), 0);
                                            const igstAmt = labrRows.reduce((acc, r) => acc + (Number(r.IGST_AMT) || 0), 0);

                                            return (
                                                <tr>
                                                    <td className="border px-2 py-1">(L)</td>
                                                    <td className="border px-2 py-1 text-right">{taxable.toFixed(2)}</td>
                                                    <td className="border px-2 py-1 text-right">{cgstRate}%</td>
                                                    <td className="border px-2 py-1 text-right">{cgstAmt.toFixed(2)}</td>
                                                    <td className="border px-2 py-1 text-right">{sgstRate}%</td>
                                                    <td className="border px-2 py-1 text-right">{sgstAmt.toFixed(2)}</td>
                                                    {/* IGST cells condition */}
                                                    {summaryData.some(r => Number(r.IGST_Per) > 0 || Number(r.IGST_AMT) > 0) && (
                                                        <>
                                                            <td className="border px-2 py-1 text-right">{igstRate}%</td>
                                                            <td className="border px-2 py-1 text-right">{igstAmt.toFixed(2)}</td>
                                                        </>
                                                    )}
                                                </tr>
                                            );
                                        })()}
                                    </tbody>
                                </table>
                            </div>




                            {/* Right Side Totals */}
                            <div className="col-span-6 ">
                                <div className="flex justify-between border-b  py-1 px-2">
                                    <span>Item Amount</span>
                                    <span>{formData?.JobPartAmt || "0.00"}</span>
                                </div>
                                <div className="flex justify-between border-b  py-1 px-2">
                                    <span>Labour Amount</span>
                                    <span>{formData?.JobLabourAmt || "0.00"}</span>
                                </div>

                                {formData?.JobCgstAmt && Number(formData.JobCgstAmt) !== 0 ? (
                                    <div className="flex justify-between border-b  py-1 px-2">
                                        <span>CGST Amount</span>
                                        <span>{formData?.JobCgstAmt || "0.00"}</span>
                                    </div>
                                ) : null}

                                {formData?.JobSgstAmt && Number(formData.JobSgstAmt) !== 0 ? (
                                    <div className="flex justify-between border-b  py-1 px-2">
                                        <span>SGST Amount</span>
                                        <span>{formData?.JobSgstAmt || "0.00"}</span>
                                    </div>
                                ) : null}

                                {formData?.JobIgstAmt && Number(formData.JobIgstAmt) !== 0 ? (
                                    <div className="flex justify-between border-b py-1 px-2">
                                        <span>IGST Amount</span>
                                        <span>{formData.JobIgstAmt}</span>
                                    </div>
                                ) : null}
                                <div className="flex justify-between border-b  py-1 px-2">
                                    <span>Round Off</span>
                                    <span>{formData?.Round_Off_Amt || "0.00"}</span>
                                </div>
                                <div className="flex justify-between font-bold py-1 px-2">
                                    <span>Bill Amount</span>
                                    <span>{formData?.JobInoiceTotal || "0.00"}</span>
                                </div>
                            </div>
                        </div>

                        {/* Amount in Words */}
                        <div className=" p-2 text-[11px] font-semibold">
                            (Rupees) {convertAmountToWords(formData?.JobInoiceTotal || "")}
                        </div>
                    </div>



                    {/* <div className="text-[8px] mt-2">
                        <ul className="list-disc pl-5 text-lg">
                            {TermsData.length > 0 &&
                                Object.entries(TermsData[0])
                                    .filter(([key, value]) => key.startsWith("TERMS") && value?.trim())
                                    .map(([key, value]) => (
                                        <li key={key}>{value.trim()}</li>
                                    ))}
                        </ul>
                    </div> */}



                    <hr className="mt-2" />
                    <div className="p-1  mx-auto w-full text-[10px]">
                        <div className="col-span-12 ml-2 mr-2 mt-8 flex justify-between">
                            <div className="font-serif">Accounts Signature</div>
                            <div className="font-serif">
                                Customer Signature
                            </div>
                            <div className="font-serif">
                                Authorized Signatory
                            </div>
                        </div>

                        {/* <div className="col-span-12 ml-2 mr-2 mt-5 flex justify-end">
                            <div className="">
                                This is a computer-generated document.No signature is required.
                            </div>
                        </div> */}
                    </div>



                </div>
            </div>



        </>
    )
}









