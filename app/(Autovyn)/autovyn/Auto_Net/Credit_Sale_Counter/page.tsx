

"use client"

import Ainput from "@/components/atoms/Input"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import AinputDate from "@/components/atoms/dateInput";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useRef } from "react";
import Eselect from "@/components/atoms/Eselect";
import axios from "axios";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import { FaTools } from "react-icons/fa";
import InventorySelect1 from "@/components/atoms/inventoryselect1";
import { MdAutoMode } from "react-icons/md";
import { useSearchParams } from "next/navigation";
import { set } from "react-hook-form";
import { useReactToPrint } from "react-to-print";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import InventorySelect from "../InventorySelect";



export default function CreditSaleCounter() {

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
    const [state, setState] = useState([]);
    const [SupplierName, setSupplierName] = useState([]);
    const [BookNameOpstion, setBookNameOpstion] = useState([])
    const [Transporter, setTransporter] = useState([])
    const [selectedPartData, SetSelectedPartData] = useState(null)
    const [selectedDiscData, SetSelectedDiscData] = useState(null)

    const searchParams = useSearchParams();
    const encodedId = searchParams.get("Tran_id");
    const Tran_id = encodedId ? atob(encodedId) : "";  // "MjYz" -> "263"
    const [partsData, setPartsData] = useState([]);
    const [selectedRow, setSelectedRow] = useState(null);
    const [nextSrNo, setNextSrNo] = useState(1);

    const [selectedOtherExp1Data, SetSelectedOtherExp1Data] = useState(null)
    const [selectedOtherExp2Data, SetSelectedOtherExp2Data] = useState(null)
    const [selectedOtherExp3Data, SetSelectedOtherExp3Data] = useState(null)
    const [isDialogOpen, setIsDialogOpen] = useState(false);



    const router = useRouter()

    const [formData, setFormData] = useState({
        Tran_id: null,
        Book_Code: "",
        INV_No: "",
        INV_Date: "",
        Cpn_No: "",

        Ledg_Code: "",
        Cl_Bal: "",
        Ledg_Add1: "",
        Ledg_Add2: "",
        Ship_Name: "",

        Ph1: "",
        Ordr_No: "",
        Ordr_Date: "",
        Spl_Note: "",

        Comp_Clm: "",
        Due_Amt: "",


        VAP_NO: "",
        TANK_NO: "",
        Suply_Place: "",
        REGTYPE: "5",
        GSTIN: "",
        Ledg_Pan: "",
        Ph2: "",
        Exp_Ledg4: "",
        Exp_Amt4: "",
        Exp_Ledg5: "",
        Exp_Amt5: "",
        Exp_Ledg6: "",
        Exp_Amt6: "",
        Disc1_Perc: "",
        Disc1_Amt: "",
        ITEM_TAX: "",
        Item_Amt: "0.00",
        Exp_Amt1: "0.00",
        Exp_Amt2: "0.00",
        Exp_Amt3: "0.00",
        Disc_Amt: "0.00",
        Exp_Amt: "0.00",
        Bill_Amt: "0.00",

    })


    const RegistrationType = [
        { label: "Unkown", value: "1" },
        { label: "Composition", value: "2" },
        { label: "Consumer", value: "3" },
        { label: "Regular", value: "4" },
        { label: "Unregistered", value: "5" },
    ]

    useEffect(() => {
        DropDownData()
    }, [])

    const DropDownData = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getDropdownDataPurchase`,
                {
                    loc_code: user?.branch,
                    Book_Type: "2",
                    Group_Code: "29",
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "getDropdownDataPurchase");

            setState(
                (result.data.data?.STATE || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            // setLedgerAccount(
            //     (result.data.data?.supperlierName || []).map((item: any) => ({
            //         label: item.label,
            //         value: String(item.value), // convert to string
            //     }))
            // );

            const firstBookType = result.data.data?.Book_Option?.[0];
            if (firstBookType) {
                setFormData((prev) => ({
                    ...prev,
                    Book_Code: String(firstBookType.value), // default select first option
                }));
            }

            setBookNameOpstion(
                (result.data.data?.Book_Option || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );

            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };




    const [CashSaleAccount, setCashSaleAccount] = useState([])
    useEffect(() => {
        getDropdownCashSaleCounter()
    }, [])

    const getDropdownCashSaleCounter = async () => {
        setIsLoading(true);
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getDropdownCashSaleCounter`,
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
            console.log(result, "getDropdownCashSaleCounter");

            setFormData((prev) => ({
                ...prev,
                Suply_Place: String(result.data.data?.SUPPLY_PLACE) || "",
            }));
            setCashSaleAccount(
                (result.data.data?.CASHSALECOUNTER || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );
            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };



    const [partEntry, setPartEntry] = useState({
        SrNo: "",
        PartNo: "",
        PartName: "",
        TXBL: "TXBL",
        Qty: "1",
        Rate: "0.00",
        Taxable: "",
        DiscPer: "",
        Disc_Amt: "0.00",
        CGST_Per: "",
        CGST_AMT: "",
        SGST_Per: "",
        SGST_AMT: "",
        IGST_Per: "",
        IGST_AMT: "",
        NET_AMT: ""
    });


    useEffect(() => {
        if (partsData.length > 0) {
            const maxSrNo = Math.max(...partsData.map(part => parseInt(part.SrNo) || 0));
            setNextSrNo(maxSrNo + 1);
        } else {
            setNextSrNo(1);
        }
        if (!selectedRow) {
            setPartEntry(prev => ({
                ...prev,
                SrNo: nextSrNo.toString()
            }));
        }
    }, [partsData, nextSrNo, selectedRow]);




    useEffect(() => {
        const Total = partsData.reduce((sum, part) => {
            return sum + (parseFloat(part.IGST_AMT || "0") || 0) + (parseFloat(part.SGST_AMT || "0") || 0) + (parseFloat(part.CGST_AMT || "0") || 0);
        }, 0);
        setFormData(prev => ({
            ...prev,
            ITEM_TAX: Total.toFixed(2)
        }));
    }, [partsData]);


    // table Calculation
    useEffect(() => {
        const calculateTaxAndNetAmount = () => {
            const qty = parseFloat(partEntry.Qty) || 0;
            const rate = parseFloat(partEntry.Rate) || 0;
            const discPer = parseFloat(partEntry.DiscPer) || 0;
            const cgstPer = parseFloat(partEntry.CGST_Per) || 0;
            const sgstPer = parseFloat(partEntry.SGST_Per) || 0;
            const igstPer = parseFloat(partEntry.IGST_Per) || 0;

            // Calculate Disc_Amt = qty * rate * DiscPer / 100
            const discAmt = (qty * rate * discPer) / 100;

            // Calculate Taxable = qty * rate - Disc_Amt
            const taxable = (qty * rate) - discAmt;

            // Calculate GST amounts
            const cgstAmt = (taxable * cgstPer) / 100;
            const sgstAmt = (taxable * sgstPer) / 100;
            const igstAmt = (taxable * igstPer) / 100;

            // Calculate NET_AMT = Taxable + IGST_AMT + SGST_AMT + CGST_AMT
            const netAmt = taxable + cgstAmt + sgstAmt + igstAmt + discAmt;

            setPartEntry(prev => ({
                ...prev,
                Disc_Amt: discAmt.toFixed(2),
                Taxable: taxable.toFixed(2),
                CGST_AMT: cgstAmt.toFixed(2),
                SGST_AMT: sgstAmt.toFixed(2),
                IGST_AMT: igstAmt.toFixed(2),
                NET_AMT: netAmt.toFixed(2)
            }));
        };

        calculateTaxAndNetAmount();
    }, [
        partEntry.Qty,
        partEntry.Rate,
        partEntry.DiscPer,
        partEntry.CGST_Per,
        partEntry.SGST_Per,
        partEntry.IGST_Per
    ]);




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
            INV_Date: prev?.Date || currentDate,
        }));
    }, []);



    const handleAddPart = () => {
        if (!partEntry.PartNo || !partEntry.PartName) {
            showSideAlert("Part No and Part Name are required", "error");
            return;
        }

        // Current selected part के labels ढूंढें
        const partNoItem = PartrData.find(item => item.value === partEntry.PartNo);
        const partNameItem = PartDesc.find(item => item.value === partEntry.PartName);

        const newPart = {
            ...partEntry,
            PartNoLable: partNoItem ? partNoItem.label : partEntry.PartNo,
            PartNameLable: partNameItem ? partNameItem.label : partEntry.PartName,
            SrNo: selectedRow ? partEntry.SrNo : nextSrNo.toString()
        };

        if (selectedRow) {
            const updatedData = partsData.map(item =>
                item.SrNo === selectedRow.SrNo ? newPart : item
            );
            setPartsData(updatedData);
            setSelectedRow(null);
            showSideAlert("Part updated successfully", "success");
        } else {
            setPartsData([...partsData, newPart]);
            setNextSrNo(nextSrNo + 1);
            showSideAlert("Part added successfully", "success");
        }

        // Reset form - SrNo को correctly set करें
        setPartEntry({
            SrNo: (selectedRow ? nextSrNo : nextSrNo + 1).toString(),
            PartNo: "",
            PartName: "",
            TXBL: "TXBL",
            Qty: "1",
            Rate: "0.00",
            Taxable: "0.00",
            DiscPer: "",
            Disc_Amt: "",
            CGST_Per: "",
            CGST_AMT: "",
            SGST_Per: "",
            SGST_AMT: "",
            IGST_Per: "",
            IGST_AMT: "",
            NET_AMT: ""
        });

        // Reset selected data
        SetSelectedPartData(null);
        SetSelectedDiscData(null);
    };
    const resetForm = () => {
        setSelectedRow(null);
        setPartEntry({
            SrNo: nextSrNo.toString(),
            PartNo: "",
            PartName: "",
            TXBL: "TXBL",
            Qty: "1",
            Rate: "0.00",
            Taxable: "0.00",
            DiscPer: "",
            Disc_Amt: "0.00",
            CGST_Per: "",
            CGST_AMT: "0.00",
            SGST_Per: "",
            SGST_AMT: "0.00",
            IGST_Per: "",
            IGST_AMT: "0.00",
            NET_AMT: "0.00"
        });
        SetSelectedPartData(null);
        SetSelectedDiscData(null);
    }



    const loadRowToForm = (row) => {
        console.log(row, "row");
        setSelectedRow(row);
        setPartEntry(row);

        // Selected data को correctly set करें
        SetSelectedDiscData(row.PartNameLable || row.PartName);
        SetSelectedPartData(row.PartNoLable || row.PartNo);

        setPartEntry((prev) => ({
            ...prev,
            PartNo: row.PartNo?.toString(),
            PartName: row.PartName?.toString(),
        }));
    };





    const handleInputChange = (name: string, value: string) => {
        // if (name == "Suply_Place") {
        //     resetForm();
        //     return;
        // }
        if (name === "Exp_Amt4" && !formData?.Exp_Ledg4) {
            showSideAlert("Please select Other Expenses 1 before entering amount.", "info");
            return;
        }

        if (name === "Exp_Amt6" && !formData?.Exp_Ledg6) {
            showSideAlert("Please select Other Expenses 2 before entering amount.", "info");
            return;
        }
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };


    const handlePartInputChange = async (name, value) => {
        if (!formData?.Suply_Place) {
            showSideAlert("Please select Place Of Supply first", "error");
            return;
        }

        if (name === "PartNo" || name === "PartName") {
            const partExists = partsData.some(part =>
                part.PartNo === value || part.PartName === value
            );

            if (partExists) {
                showSideAlert("Part already exists in the table", "error");
                return;
            }
        }
        if (name === "PartNo" && value) {
            await getPartDataAndDescById(value, null);
        }

        if (name === "PartName" && value) {
            await getPartDataAndDescById(null, value);
        }

        setPartEntry(prevData => ({
            ...prevData,
            [name]: value
        }));
    };



    useEffect(() => {
        const calculateAllTotals = () => {


            if (partsData.length > 0) {

                // 1. Rate * Qty (Taxable Amount)
                const totalRate = partsData.reduce((sum, part) => {
                    const rate = parseFloat(part.Rate) || 0;
                    const qty = parseFloat(part.Qty) || 0;
                    return sum + (rate * qty);
                }, 0);

                // 2. GST Totals
                const totalCGST = partsData.reduce((sum, part) => sum + (parseFloat(part.CGST_AMT) || 0), 0);
                const totalSGST = partsData.reduce((sum, part) => sum + (parseFloat(part.SGST_AMT) || 0), 0);
                const totalIGST = partsData.reduce((sum, part) => sum + (parseFloat(part.IGST_AMT) || 0), 0);

                // 3. Discounts
                const totalDiscAmt = partsData.reduce((sum, part) => sum + (parseFloat(part.Disc_Amt) || 0), 0);

                // 4. Other Expenses
                const expAmt4 = parseFloat(formData.Exp_Amt4) || 0;
                const expAmt6 = parseFloat(formData.Exp_Amt6) || 0;


                const finalDisc1Amt = totalDiscAmt

                const billWithoutRound =
                    totalRate + // taxable
                    totalCGST +
                    totalSGST +
                    totalIGST +
                    expAmt4 +
                    expAmt6 -
                    finalDisc1Amt;

                // ✅ Round-off based on billWithoutRound
                const roundedBill = Math.round(billWithoutRound);
                const roundOff = parseFloat((roundedBill - billWithoutRound).toFixed(2));

                // ✅ Final Expense = Exp_Amt4 + Exp_Amt6 + Exp_Amt5
                const totalExpAmt = expAmt4 + expAmt6 + roundOff;

                // ✅ Final Bill Amount = billWithoutRound + roundOff
                const billAmt = billWithoutRound + roundOff;

                const CashReceived = parseFloat(formData?.Comp_Clm) || 0;
                const Due_Amt = billAmt - CashReceived;

                setFormData((prev) => ({
                    ...prev,
                    Item_Amt: totalRate.toFixed(2), // Taxable
                    Exp_Amt1: totalCGST.toFixed(2), // CGST
                    Exp_Amt2: totalSGST.toFixed(2), // SGST
                    Exp_Amt3: totalIGST.toFixed(2), // IGST
                    Exp_Amt4: expAmt4,
                    Exp_Amt6: expAmt6,
                    Exp_Amt5: roundOff.toFixed(2), // ✅ Round off after discounts
                    Exp_Amt: totalExpAmt.toFixed(2), // ✅ Expenses total
                    Disc_Amt: finalDisc1Amt.toFixed(2),
                    Disc1_Amt: finalDisc1Amt.toFixed(2),
                    Bill_Amt: billAmt.toFixed(2), // ✅ Final Bill
                    Due_Amt: Due_Amt.toFixed(2),
                }));
            }
        };

        calculateAllTotals();
    }, [partsData, formData.Exp_Amt4, formData.Exp_Amt6, formData.Disc_Amt, formData.Comp_Clm]);




    useEffect(() => {
        GetNextCreditINV_No()
    }, [])
    const GetNextCreditINV_No = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetNextCreditINV_No`,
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

            console.log(result, "GetNextCreditINV_No")
            const responseData = result?.data;
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                INV_No: responseData?.maxInvNo,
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



    useEffect(() => {
        if (formData?.Ledg_Code) {
            getPartyDatabyId()
        } else {
            console.log("nodata")
        }
    }, [formData?.Ledg_Code])

    const getPartyDatabyId = async () => {

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getPartyDatabyId`,
                {
                    loc_code: user?.branch,
                    Ledg_Code: formData?.Ledg_Code,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "getPartyDatabyId")
            const responseData = result?.data?.SupplierDataResult[0];
            setFormData((prev) => ({
                ...prev,
                ...responseData,
                Ledg_Add2: formData?.Ledg_Add2 ? formData?.Ledg_Add2 : responseData?.Ledg_Add1 || "",
                Ship_Name: responseData?.Ledg_Name || "",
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




    const [PartrData, setPartData] = useState([])
    const [PartDesc, setPartDesc] = useState([])


    const getPartDataAndDesc = async (searchText: string = "", type = "PartNo") => {

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getPartDataAndDesc`,
                {
                    loc_code: user?.branch,
                    search: searchText,
                    Item_Group: "1",
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result.data, "getPartDataAndDesc");

            const partData = (result.data.PartNo || []).map((item: any) => ({
                label: (item.label),
                value: String(item.value),
            }));

            const partDescData = (result.data?.PartDesc || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));



            setPartData(partData);
            setPartDesc(partDescData);

            return type === "PartNo" ? partData : partDescData;

        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };





    const getPartDataAndDescById = async (partNo?: string, partName?: string) => {
        console.log("Fetching part data for:", partEntry?.PartNo || partEntry?.PartName);
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getPartDataAndDescById`,
                {
                    loc_code: user?.branch,
                    PlaceOfSupply: formData?.Suply_Place,
                    Item_Code: partNo ? partNo : partName
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "getPartDataAndDescById")
            const responseData = result?.data?.data;
            SetSelectedDiscData(responseData.PartNo)
            SetSelectedPartData(responseData.PartName)

            // Manual mapping of fields
            setPartEntry((prev) => ({
                ...prev,
                PartNo: responseData.item_Code || responseData.PartNo || prev.PartNo,
                PartName: responseData.PartName || prev.PartName,
                // Edit mode में केवल PartNo और PartName update करें, बाकी fields row से रहने दें
                ...(!selectedRow && {

                    Rate: responseData.Sale_Price ? responseData.Sale_Price : responseData.Rate || prev.Rate,
                    DiscPer: responseData.DiscPer ? responseData.DiscPer : prev.DiscPer || prev.DiscPer,
                    // Taxable: responseData.Taxable ? responseData.Taxable : prev.Taxable,
                    CGST_Per: responseData.CGST ? responseData.CGST : prev.CGST_Per,
                    SGST_Per: responseData.SGST ? responseData.SGST : prev.SGST_Per,
                    IGST_Per: responseData.IGST ? responseData.IGST : prev.IGST_Per,
                })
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







    const [other_Exp, setOther_Exp] = useState([])
    const [other_Exp2, setOther_Exp2] = useState([])
    const [other_Exp3, setOther_Exp3] = useState([])

    const getExpenseOptionData = async (searchText: string = "", type = "other_Exp") => {
        console.log(searchText, "jjjjjj");
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getExpenseOptionData`,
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

            console.log(result.data, "getExpenseOptionData");

            const other_Exp1 = (result.data.OtherExpenseOption || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));

            const other_Exp2 = (result.data?.OtherExpenseOption || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));

            const other_Exp3 = (result.data?.OtherExpenseOption || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));

            const LedgerData = (result.data?.OtherExpenseOption || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));



            setOther_Exp(other_Exp1);
            setOther_Exp2(other_Exp2);
            setOther_Exp3(other_Exp3);
            return type === "other_Exp" ? other_Exp1 : other_Exp2;



        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
        finally {
            setIsLoading(false);
        }
    };


    const [LedgerAccount, setLedgerAccount] = useState([]);
    const [SelectedLedger, setSelectedLedger] = useState([])

    const getPartyOptionData = async (searchText: string = "", type = "Ledg_Code") => {
        console.log(searchText, "searchText");
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getPartyOptionData`,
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

            console.log(result.data, "getPartyOptionData");
            const LedgerData = (result.data?.PartyOption || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));
            setLedgerAccount(LedgerData);
            return LedgerData;

        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        } finally {
            setIsLoading(false);
        }
    };





    useEffect(() => {
        if (Tran_id) {
            getCreditCounterDataByTran_Id()
        }
    }, [Tran_id])

    const getCreditCounterDataByTran_Id = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getCreditCounterDataByTran_Id`,
                {
                    Tran_id: Tran_id || "",
                    loc_code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "getCreditCounterDataByTran_Id");
            showSideAlert("Data Fetch successfully.", "success");

            const ResponsData = result?.data?.FormData;
            const ResponsData1 = result?.data?.items;
            console.log(ResponsData1, "ResponsData1");

            setFormData((prev) => ({
                ...prev,
                ...ResponsData,
            }));

            SetSelectedOtherExp1Data(ResponsData.Exp_Ledg4);
            SetSelectedOtherExp2Data(ResponsData.Exp_Ledg6);
            SetSelectedOtherExp3Data(ResponsData.Exp_Ledg5);

            setSelectedLedger(ResponsData?.Ledg_Code)

            // Manual mapping for partsData
            if (ResponsData1 && Array.isArray(ResponsData1)) {
                const formattedPartsData = ResponsData1.map(part => {
                    // Existing data के लिए labels ढूंढें
                    const partNoItem = PartrData.find(item => item.value == part.PartNo);
                    const partNameItem = PartDesc.find(item => item.value == part.PartName);

                    return {
                        SrNo: part.SrNo,
                        PartNo: part.PartNo,
                        PartName: part.PartName,
                        TXBL: part.Sup_Catg,
                        Qty: part.Qty,
                        Rate: part.Rate,
                        Taxable: part?.Taxable,
                        DiscPer: part.DiscPer,
                        Disc_Amt: part.Disc_Amt || "0.00",
                        CGST_Per: part.CGST_Per || "0",
                        CGST_AMT: part.CGST_AMT || "0.00",
                        SGST_Per: part.SGST_Per || "0",
                        SGST_AMT: part.SGST_AMT || "0.00",
                        IGST_Per: part.IGST_Per || "0",
                        IGST_AMT: part.IGST_AMT || "0.00",
                        NET_AMT: part.NET_AMT || "0.00",
                        // Labels correctly set करें
                        PartNoLable: part.PartNoLable || (partNoItem ? partNoItem.label : part.PartNo),
                        PartNameLable: part.PartNameLable || (partNameItem ? partNameItem.label : part.PartName),
                    };
                });

                setPartsData(formattedPartsData);
            }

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



    const DataSave = async () => {
        console.log(formData, "formData")
        console.log(partsData, "partsData")

        if (!formData?.Ledg_Code) {
            showSideAlert("Please select Party Account", "info")
            return;
        }

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/SaveCreditCounterData`,
                {
                    loc_code: user?.branch,
                    user_code: user?.id,
                    ...formData,
                    partsData: partsData,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );

            // if (result.data.Status) {
            //     showSideAlert("Data saved successfully", "success");
            //     window.location.reload();
            // } else {
            //     showSideAlert("Failed to save data", "error");
            // }

            const { isConfirmed } = await Swal.fire({
                icon: "success",
                title: "Success!",
                text: "Credit Sale Counter saved Successfully.  Click 'Yes' to view the Printout Page",
                showCancelButton: true,
                confirmButtonText: "Yes",
                cancelButtonText: "No",
            });

            if (isConfirmed) {
                handlePrint();
                setFormData({
                    INV_Date: getCurrentDate(),
                })
                setPartsData([])
                GetNextCreditINV_No()
                DropDownData()
                getDropdownCashSaleCounter()

            } else {
                window.location.reload();
            }




        } catch (error) {
            setIsLoading(false);
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while saving data.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };

    const UpdateData = async () => {
        console.log(formData, "formData")
        console.log(partsData, "partsData")

        if (!formData?.Ledg_Code) {
            showSideAlert("Please select Party Account", "info")
            return;
        }

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/UpdateCraditCounterDataByTran_id`,
                {
                    loc_code: user?.branch,
                    user_code: user?.id,
                    ...formData,
                    partsData: partsData,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );
            if (result.data.Status) {
                showSideAlert("Data Updated successfully", "success");
                router.push("/autovyn/Auto_Net/Credit_Sale_Counter/Credit_Sale_Counter_View")

            } else {
                showSideAlert("Failed to Updated data", "error");
            }
        } catch (error) {
            setIsLoading(false);
            console.error("Error saving data:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while updating data.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };



    const [smsdisable, setSmsdisable] = useState(false);
    const handleSMSDispatch = () => {
        if (!formData?.Ph1) {
            showSideAlert("Customer Phone No is required to send SMS", "error");
            return;
        }
        if (!formData?.Bill_Amt || parseFloat(formData?.Bill_Amt) <= 0) {
            showSideAlert("Bill Amount must be greater than zero to send SMS", "error");
            return;
        }
        setIsDialogOpen(true);

    };

    const SendSMS = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/SendMessageForCreditSaleCounter`,
                {
                    loc_code: user?.branch,
                    user_code: user?.id,
                    Ph1: formData?.Ph1,
                    Ledg_Name: formData?.Ship_Name,
                    finalAmount: formData?.Bill_Amt,
                    totlOutstanding: Math.max(0, parseFloat(formData?.Due_Amt) || 0),
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                    timeout: 15000,
                }
            );
            if (result.data.Status) {
                showSideAlert("SMS sent successfully", "success");
                setIsDialogOpen(false);
                setSmsdisable(true);
            } else {
                showSideAlert("Failed to send SMS", "error");
                setIsLoading(false);
                setSmsdisable(false);
            }
        } catch (error) {
            setIsLoading(false);
            console.error("Error sending SMS:", error);
            const errMessage =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong while sending SMS.";
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };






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

    return (
        <><div>
            <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
                <div className="col-span-12 rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                    <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                        <h1 className=" flex gap-x-2 font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                            <MdAutoMode size={30} className="" title="Auto_Net" />
                            Parts Credit Sale Counter Invoice
                        </h1>
                        <div className="flex  flex-wrap gap-x-2">
                            {!formData?.Tran_id && <Button className="ml-1" variant={"save"} onClick={DataSave}>Save</Button>}
                            {formData?.Tran_id && <Button className="ml-1" variant={"update"} onClick={UpdateData} >Update</Button>}
                            <Button className="ml-1" variant={"print"} onClick={() => history?.back()}>Back</Button>
                            {/* <Button className="ml-1" variant={"print"} onClick={handlePrint}>Print</Button> */}
                        </div>
                    </div>
                </div>


                <div className="col-span-12 md:col-span-12 lg:col-span-12">
                    <div className="grid grid-cols-12 gap-x-2">

                        <div className="col-span-12 sm:col-span-12 md:col-span-7 lg:col-span-3">
                            <Eselect
                                className="h-[28px]"
                                title="Book Name"
                                option={BookNameOpstion || []}
                                name="Book_Code"
                                initialValue={formData?.Book_Code?.toString()}
                                handleInputChange={handleInputChange}
                                redlabel="*"
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-1">
                            <Ainput
                                className="h-[28px]"
                                title={"Invoice No"}
                                type={"number"}
                                name={"INV_No"}
                                value={formData?.INV_No}
                                handleInputChange={handleInputChange}
                                disabled
                                redlabel="*"
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title="Invoice Date"
                                type="date"
                                name="INV_Date"
                                value={formData?.INV_Date}
                                handleInputChange={handleInputChange}
                                disabled
                                redlabel="*"
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-1">
                            <Ainput
                                title="Registration Number"
                                type="text"
                                name="Cpn_No"
                                value={formData?.Cpn_No}
                                handleInputChange={handleInputChange}
                                className="h-[28px]"

                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 -mt-1">
                            {/* <Eselect
                                className="h-[28px]"
                                title={"Party Account"}
                                option={LedgerAccount || []}
                                name="Ledg_Code"
                                initialValue={formData?.Ledg_Code?.toString()}
                                handleInputChange={handleInputChange}

                            /> */}


                            <InventorySelect
                                title="Party Account"
                                option={LedgerAccount || []}
                                name="Ledg_Code"
                                initialValue={formData?.Ledg_Code?.toString()}
                                handleInputChange={handleInputChange}
                                fetchOptions={(search) => getPartyOptionData(search, "Ledg_Code")}
                                selectedItem={SelectedLedger}
                                
                                redlabel="*"
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Balance"}
                                type={"Number"}
                                name="Cl_Bal"
                                value={formData?.Cl_Bal}
                                handleInputChange={handleInputChange}
                                disabled
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                            <Ainput
                                className="h-6"
                                title={"Address"}
                                type={"text"}
                                name={"Ledg_Add2"}
                                value={formData?.Ledg_Add2}
                                handleInputChange={handleInputChange}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Customer Phone No"}
                                type={"Number"}
                                name="Ph1"
                                value={formData?.Ph1}
                                handleInputChange={handleInputChange}
                                max={10}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Reference No"}
                                type={"text"}
                                name="Ordr_No"
                                value={formData?.Ordr_No}
                                handleInputChange={handleInputChange}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Reference Date"}
                                type={"date"}
                                name="Ordr_Date"
                                value={formData?.Ordr_Date}
                                handleInputChange={handleInputChange}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">

                            <Ainput
                                className="h-[28px]"
                                title={"Transporter"}
                                type={"text"}
                                name="Spl_Note"
                                value={formData?.Spl_Note}   //Spl_Note
                                handleInputChange={handleInputChange}
                            />

                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-1">

                            <Button className="mt-6 h-[28px] text-[11px] w-full"
                                variant={"outline"} onClick={handleSMSDispatch}
                                disabled={smsdisable}
                            >
                                SMS Dispatch Details
                            </Button>

                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Cash Received"}
                                type={"text"}
                                name="Comp_Clm"
                                value={formData?.Comp_Clm}
                                handleInputChange={handleInputChange}
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Due Amount"}
                                type={"text"}
                                name="Due_Amt"
                                value={formData?.Due_Amt}
                                handleInputChange={handleInputChange}
                                readOnly={true}
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Cylender No"}
                                type={"text"}
                                name={"VAP_NO"}
                                value={formData?.VAP_NO}
                                handleInputChange={handleInputChange}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"CNG Kit No"}
                                type={"text"}
                                name={"TANK_NO"}
                                value={formData?.TANK_NO}
                                handleInputChange={handleInputChange}
                            />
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
                                    name={"Suply_Place"}
                                    initialValue={formData?.Suply_Place?.toString()}
                                    handleInputChange={handleInputChange}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Eselect
                                    h={6}
                                    className="h-6"
                                    title={"Registration Type"}
                                    option={RegistrationType || []}
                                    name={"REGTYPE"}
                                    initialValue={formData?.REGTYPE?.toString()}
                                    handleInputChange={handleInputChange}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Customer GSTIN"}
                                    type={"text"}
                                    name={"GSTIN"}
                                    value={formData?.GSTIN}
                                    handleInputChange={handleInputChange} />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Customer PAN No"}
                                    type={"text"}
                                    name={"Ledg_Pan"}
                                    value={formData?.Ledg_Pan}
                                    handleInputChange={handleInputChange}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Contact No."}
                                    type={"number"}
                                    name={"Ph2"}
                                    value={formData?.Ph2}
                                    handleInputChange={handleInputChange}
                                    max={10}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Shipping / Consignee Name"}
                                    type={"text"}
                                    name={"Ship_Name"}
                                    value={formData?.Ship_Name}
                                    handleInputChange={handleInputChange}
                                    disabled
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-12 lg:col-span-6">
                                <Ainput
                                    className="h-6"
                                    title={"Address"}
                                    type={"text"}
                                    name={"Ledg_Add1"}
                                    value={formData?.Ledg_Add1}
                                    handleInputChange={handleInputChange}
                                    
                                />
                            </div>
                        </div>
                    </div>
                </div>



                <div className="col-span-12 md:col-span-12 lg:col-span-12">
                    <div className="relative border border-dark dark:border-white rounded mt-2  py-2">
                        <div className="absolute -mt-4 left-4  bg-[#fccb82] dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                            Amount
                        </div>
                        <div className="grid grid-cols-12 gap-x-2 p-2">

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                <InventorySelect
                                    title="Other Expenses 1"
                                    option={other_Exp || []}
                                    name="Exp_Ledg4"
                                    initialValue={formData?.Exp_Ledg4?.toString()}
                                    handleInputChange={handleInputChange}
                                    fetchOptions={(search) => getExpenseOptionData(search, "Exp_Ledg4")}
                                    selectedItem={selectedOtherExp1Data}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2 mt-1">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Other Expenses Amt 1"}
                                    type={"number"}
                                    name={"Exp_Amt4"}
                                    value={formData?.Exp_Amt4}
                                    handleInputChange={handleInputChange}

                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">

                                <InventorySelect
                                    title="Other Expenses 2"
                                    option={other_Exp2 || []}
                                    name="Exp_Ledg6"
                                    initialValue={formData.Exp_Ledg6?.toString()}
                                    handleInputChange={handleInputChange}
                                    fetchOptions={(search) => getExpenseOptionData(search, "Exp_Ledg6")}
                                    className="h-7"
                                    selectedItem={selectedOtherExp2Data}

                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Other Expenses Amt 2"}
                                    type={"number"}
                                    name={"Exp_Amt6"}
                                    value={formData?.Exp_Amt6}
                                    handleInputChange={handleInputChange}

                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">

                                <InventorySelect
                                    title="Other Expenses 3"
                                    option={other_Exp3 || []}
                                    name="Exp_Ledg5"
                                    initialValue={formData.Exp_Ledg5?.toString()}
                                    handleInputChange={handleInputChange}
                                    fetchOptions={(search) => getExpenseOptionData(search, "Exp_Ledg5")}
                                    selectedItem={selectedOtherExp3Data}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Round Off Amount"}
                                    type={"number"}
                                    name={"Exp_Amt5"}
                                    value={formData?.Exp_Amt5}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>




                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Discount %"}
                                    type={"number"}
                                    name={"Disc1_Perc"}
                                    value={formData?.Disc1_Perc}
                                    handleInputChange={handleInputChange}

                                />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Discount Amount"}
                                    type={"number"}
                                    name={"Disc1_Amt"}
                                    value={formData?.Disc1_Amt}
                                    handleInputChange={handleInputChange}

                                />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Taxable Amount"}
                                    type={"number"}
                                    name={"Item_Amt"}
                                    value={formData?.Item_Amt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"CGST Amt"}
                                    type={"number"}
                                    name={"Exp_Amt1"}
                                    value={formData?.Exp_Amt1 || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"SGST Amt"}
                                    type={"number"}
                                    name={"Exp_Amt2"}
                                    value={formData?.Exp_Amt2 || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"IGST Amt"}
                                    type={"number"}
                                    name={"Exp_Amt3"}
                                    value={formData?.Exp_Amt3 || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Expenses"}
                                    type={"number"}
                                    name={"Exp_Amt"}
                                    value={formData?.Exp_Amt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Discount Amt"}
                                    type={"number"}
                                    name={"Disc_Amt"}
                                    value={formData?.Disc_Amt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Invoice Total"}
                                    type={"number"}
                                    name={"Bill_Amt"}
                                    value={formData?.Bill_Amt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>


                        </div>
                    </div>
                </div>



                <div className="col-span-12 mt-3">
                    <div className="relative overflow-x-auto">
                        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700">
                            <thead className="top-0 z-1 sticky h-6 bg-gray-50 dark:bg-gray-800 rounded-lg text-black dark:text-white">
                                <tr>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">SrNo</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">PartNo</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Part Name</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Catg</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Qty</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Rate</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Disc%</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Disc Amt</th>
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
                                {partsData.map((part, index) => {




                                    return (
                                        <tr
                                            key={index}
                                            className={`bg-white dark:bg-input border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 hover:cursor-pointer ${selectedRow && selectedRow.SrNo === part.SrNo
                                                ? 'bg-yellow dark:bg-yellow'
                                                : ''
                                                }`}
                                            onDoubleClick={() => loadRowToForm(part)}
                                        >
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{part.SrNo}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{part.PartNoLable || part.PartNo}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{part.PartNameLable || part.PartName}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center uppercase">{part?.TXBL}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{part.Qty}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.Rate}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{part.DiscPer}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.Disc_Amt}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.Taxable}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.CGST_Per}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.CGST_AMT}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.SGST_Per}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.SGST_AMT}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.IGST_Per}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.IGST_AMT}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.NET_AMT}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>




                <div className="col-span-12 md:col-span-12 mt-1">
                    <div className="mt-4">
                        <p className="uppercase text-sm font-bold">Part Entry</p>
                        <div className="overflow-x-auto h-[400px]">
                            <table className="w-full text-xs shadow-signUp rounded-lg">
                                <thead className="sticky top-0 h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
                                    <tr>
                                        <th className="py-3 border px-4 text-start">SrNo</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">Part No</th>
                                        <th className="py-3 border px-4 text-start">Description</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">Catg</th>
                                        <th className="py-3 border px-4 text-start">Qty</th>
                                        <th className="py-3 border px-4 text-start">Rate</th>
                                        <th className="py-3 border px-4 text-start">Disc%</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">Disc Amt</th>
                                        <th className="py-3 border px-4 text-start">Taxable</th>
                                        <th className="py-3 border px-4 text-start">%</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">CGST AMT</th>
                                        <th className="py-3 border px-4 text-start">%</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">SGST AMT</th>
                                        <th className="py-3 border px-4 text-start">%</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">IGST AMT</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">NET AMT</th>
                                        <th className="py-3 border px-4 text-start">{selectedRow ? "Update" : "Add"}</th>
                                        <th className="py-3 border px-4 text-start">Refresh</th>
                                    </tr>
                                </thead>
                                <tbody>

                                    <tr className="bg-white dark:bg-input border-b">

                                        <td className="border px-1 py-1 w-3">
                                            <Ainput
                                                className="h-7 text-center"
                                                type="number"
                                                name="SrNo"
                                                name={"SrNo"}
                                                value={partEntry?.SrNo}
                                                handleInputChange={handlePartInputChange}
                                                disabled

                                            />
                                        </td>

                                        <td className="border px-1 py-1 w-52">
                                            <InventorySelect1
                                                title=""
                                                option={PartrData || []}
                                                name="PartNo"
                                                initialValue={partEntry.PartNo}
                                                handleInputChange={handlePartInputChange}
                                                fetchOptions={(search) => getPartDataAndDesc(search, "PartNo")}
                                                selectedItem={selectedPartData}
                                            />
                                        </td>

                                        {/* Description */}
                                        <td className="border px-1 py-1 w-52">
                                            <InventorySelect1
                                                title=""
                                                option={PartDesc || []}
                                                name="PartName"
                                                initialValue={partEntry.PartName}
                                                handleInputChange={handlePartInputChange}
                                                fetchOptions={(search) => getPartDataAndDesc(search, "PartName")}
                                                selectedItem={selectedDiscData}
                                            />
                                        </td>

                                        {/* TXBL */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="TXBL"
                                                value={partEntry.TXBL || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="dark:bg-input bg-white w-full h-8 px-2 uppercase"
                                            />


                                        </td>

                                        {/* Qty */}
                                        <td className="border px-1 py-1 w-4">
                                            <Ainput
                                                type="text"
                                                name="Qty"
                                                value={partEntry.Qty || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="dark:bg-input bg-white w-full h-8 px-2"
                                            />
                                        </td>
                                        {/* Rate */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="Rate"
                                                value={partEntry.Rate || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-center uppercase"

                                            />

                                        </td>

                                        {/* DiscPer */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="DiscPer"
                                                value={partEntry.DiscPer || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                            />
                                        </td>

                                        {/*Disc_Amt */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="Disc_Amt"
                                                value={partEntry.Disc_Amt || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>


                                        {/* Taxable */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="Taxable"
                                                value={partEntry.Taxable || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-center"
                                                readOnly={true}
                                            />
                                        </td>

                                        {/* CGST_Per */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="CGST_Per"
                                                value={partEntry.CGST_Per || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>

                                        {/* CGST AMT */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="CGST_AMT"
                                                value={partEntry.CGST_AMT || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>

                                        {/* SGST_Per */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="SGST_Per"
                                                value={partEntry.SGST_Per || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>

                                        {/* SGST AMT */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="SGST_AMT"
                                                value={partEntry.SGST_AMT || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>

                                        {/* IGST_Per */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="IGST_Per"
                                                value={partEntry.IGST_Per || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>

                                        {/* IGST AMT */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="IGST_AMT"
                                                value={partEntry.IGST_AMT || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>

                                        {/* NET AMT */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="NET_AMT"
                                                value={partEntry.NET_AMT || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
                                                readOnly={true}
                                            />
                                        </td>

                                        <td className="border px-1 py-1">
                                            <button
                                                className={`w-full py-2 rounded font-semibold text-white ${selectedRow
                                                    ? 'bg-yellow hover:bg-yellow'   // Update वाला
                                                    : 'bg-save hover:bg-save'       // Add वाला
                                                    }`}
                                                onClick={handleAddPart}
                                            >
                                                {selectedRow ? 'Update' : 'Add'}
                                            </button>
                                        </td>

                                        <td className="border px-1 py-1">

                                            <Button className="ml-1 uppercase" variant={"outline"} onClick={resetForm}>Refresh</Button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

            </div>


            <Dialog open={isDialogOpen} onOpenChange={() => setIsDialogOpen(false)} >
                <DialogContent className="w-full max-w-screen-sm  bg-off dark:bg-input ">
                    <DialogHeader>
                        <DialogTitle>SMS</DialogTitle>
                        <hr className="bg-body-color" />
                        <DialogDescription>
                            <div className="grid grid-cols-12 gap-3">
                                <div className="col-span-12">
                                    Do You Want To Send Material Dispatch Information To Customer{" "}
                                    <span className="text-exit font-bold">
                                        {formData?.Ph1 || ""}
                                    </span>
                                    ?
                                </div>
                                <div className="col-span-12 flex justify-center gap-x-4">

                                    <Button
                                        variant={"save"}
                                        className="mt-6 w-full"
                                        onClick={SendSMS}
                                    >
                                        Yes
                                    </Button>


                                    <Button
                                        variant={"update"}
                                        className="mt-6 w-full"
                                        onClick={() => setIsDialogOpen(false)}
                                    >
                                        No
                                    </Button>
                                </div>
                                 <HashloaderComponent isLoading={isLoading} />

                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
               
            </Dialog>


            <HashloaderComponent isLoading={isLoading} />
        </div>






            {/* Credit_Sale_Counter Entry printout */}
            <div className="grid grid-cols-12 w-full hidden   print:block" ref={componentRef} >
                <div className="col-span-12 ml-8 mr-8 mt-6">
                    <div className="grid grid-cols-12 items-center justify-between w-full">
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
                        <div className="flex justify-center text-center ">
                            <p className="border uppercase p-1 font-bold">TAX - INVOICE</p>
                        </div>
                    </div>

                    <hr className="mt-2" />

                    <div className="grid grid-cols-12 border mt-4">

                        <div className="col-span-12 p-1 space-y-3 text-[10px]">
                            <div className="grid grid-cols-12 gap-2">
                                <div className="col-span-2 font-bold ">Invoice No </div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.INV_No}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold ">Invoice Date</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.INV_Date
                                            ? new Date(formData.INV_Date).toLocaleDateString("en-GB") // dd/mm/yyyy
                                            : ""}
                                        </div>
                                    </div>
                                </div>



                                <div className="col-span-2 font-bold ">Customer Address </div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.Ledg_Add2 || ""}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold ">Consignee Address </div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold  ">{formData?.Ledg_Add1}</div>
                                    </div>
                                </div>



                                <div className="col-span-2 font-bold">Place of Supply</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{getLabel(state, formData?.Suply_Place)}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">GSTIN</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.GSTIN}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Registration Type</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{getLabel(RegistrationType, formData?.REGTYPE)}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">State</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{getLabel(state, formData?.Suply_Place)}</div>
                                    </div>
                                </div>



                            </div>
                        </div>

                    </div>







                    <div className="col-span-12 mt-1">
                        <p className="text-black dark:text-white font-bold mb-2">Part Entry</p>
                        <div className="relative overflow-x-auto ">
                            <table className="w-full text-lg text-left border border-gray-200 dark:border-gray-700 ">
                                <thead className="bg-gray-50 dark:bg-gray-800 text-black dark:text-white">
                                    <tr className="text-center ">
                                        <th className=" border font-bold text-[10px]">SrNo</th>
                                        <th className=" border font-bold text-[10px] whitespace-nowrap">Item Code & Description</th>
                                        <th className=" border font-bold text-[10px]">Qty</th>
                                        <th className=" border font-bold text-[10px]">Rate</th>
                                        <th className=" border font-bold text-[10px]">Disc Amt</th>
                                        <th className=" border font-bold text-[10px]">Taxable</th>
                                        <th className=" border font-bold text-[10px] whitespace-normal">Item Total</th>


                                    </tr>
                                </thead>
                                <tbody>
                                    {partsData.map((row, index) => (
                                        <tr key={index} className="border">
                                            <td className="font-bold text-[11px] border text-center">{index + 1}</td>
                                            <td className="font-bold text-[11px]   whitespace-normal break-words flex justify-center">{row?.PartNoLable} | {row?.PartNameLable}</td>
                                            <td className="font-bold text-[11px] border text-center">{row?.Qty}</td>
                                            <td className="font-bold text-[11px] border text-right px-1">{row?.Rate}</td>
                                            <td className="font-bold text-[11px] border text-right px-1">{row?.Disc_Amt}</td>
                                            <td className="font-bold text-[11px] border text-right px-1">{row?.Taxable}</td>
                                            <td className="font-bold text-[11px] border text-right px-1">{row?.NET_AMT}</td>


                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>





                    <div className="grid grid-cols-12 mt-1 gap-1">
                        <div className="col-span-6"></div>
                        <div className="col-span-3 flex text-[13px]">Item Amount</div>
                        <div className="col-span-1 flex text-[13px] justify-end items-center">:</div>
                        <div className="col-span-2 flex text-[13px] justify-end items-center">{formData?.Item_Amt || "0.00"}</div>


                        {parseFloat(formData?.Exp_Amt1) > 0 && (
                            <>
                                <div className="col-span-6"></div>
                                <div className="col-span-3 flex  text-[13px] ">CGST</div>
                                <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                                <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.Exp_Amt1 || "0.00"}</div>
                            </>
                        )}

                        {parseFloat(formData?.Exp_Amt2) > 0 && (
                            <>
                                <div className="col-span-6"></div>
                                <div className="col-span-3 flex  text-[13px] ">SGST</div>
                                <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                                <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.Exp_Amt2 || "0.00"}</div>
                            </>
                        )}

                        {parseFloat(formData?.Exp_Amt3) > 0 && (
                            <>
                                <div className="col-span-6"></div>
                                <div className="col-span-3 flex text-[13px]">IGST</div>
                                <div className="col-span-1 flex text-[13px] justify-end items-center">:</div>
                                <div className="col-span-2 flex text-[13px] justify-end items-center">
                                    {formData?.Exp_Amt3}
                                </div>
                            </>
                        )}


                        {/* <div className="col-span-6"></div>
                        <div className="col-span-3 flex  text-[13px] ">{getLabel(other_Exp, formData?.other_Exp)}</div>
                        <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                        <div className="col-span-3 flex  text-[13px] justify-end items-center">{formData?.other_Exp_Amt || "0.00"}</div> */}

                        <div className="col-span-6"></div>
                        <div className="col-span-3 flex  text-[13px] ">ROUND- OFF</div>
                        <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                        <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.Exp_Amt5 || "0.00"}</div>

                        {/* <div className="col-span-6"></div>
                        <div className="col-span-3 flex  text-[13px] ">{getLabel(other_Exp2, formData?.other_Exp_Two)}</div>
                        <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                        <div className="col-span-3 flex  text-[13px] justify-end items-center">{formData?.other_Exp_Amt_Two || "0.00"}</div> */}


                        <div className="col-span-6"></div>
                        <hr className="col-span-6 w-full mt-2 text-sm" />


                        <div className="col-span-6"></div>
                        <div className="col-span-3 flex  text-[13px] "> BILL TOTAL (Rs.) </div>
                        <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                        <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.Bill_Amt || "0.00"}</div>

                        <div className="col-span-6"></div>
                        <hr className="col-span-6 flex  w-full mt-2 font-bold" />


                        <div className="col-span-12 flex justify-end  font-semibold">(Rupees) {convertAmountToWords(formData?.Bill_Amt || "")}</div>


                        <div className="col-span-6"></div>
                        <div className="col-span-6 flex w-full">
                            <hr className="mt-2 " />
                        </div>





                    </div>






                    <hr className="mt-2 font-bold" />


                    <div className="text-[9px] mt-4">
                        <ul className="list-disc pl-5">
                            {TermsData.length > 0 &&
                                Object.entries(TermsData[0])
                                    .filter(([key, value]) => key.startsWith("TERMS") && value?.trim())
                                    .map(([key, value]) => (
                                        <li key={key}>{value.trim()}</li>
                                    )
                                    )
                            }
                        </ul>
                    </div>



                    <hr className="mt-2" />
                    <div className="p-1  mx-auto w-full mt-8">
                        <div className="col-span-12 ml-2 mr-2 flex justify-between">
                            <div className="font-serif">Accounts Signature</div>
                            <div className="font-serif">
                                Customer Signature
                            </div>
                            <div className="font-serif">
                                Authorized Signatory
                            </div>
                        </div>

                        <div className="col-span-12 ml-2 mr-2 mt-20">
                            <div className="text-[10px]">
                                This is a computer-generated document.No signature is required.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}