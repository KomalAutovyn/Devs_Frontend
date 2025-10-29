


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
import { Group } from "lucide-react";
import InventorySelect from "../InventorySelect";
import { useReactToPrint } from "react-to-print";


export default function Purchase_Entry() {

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

    const router = useRouter()

    const [formData, setFormData] = useState({
        Tran_id: "",
        Book_Code: "",
        MRN_No: "",
        MRN_Date: "",
        Chln_Ref: "",
        Order_Ref_No: "",
        Supp_Code: null,
        Supp_No: "",
        Supp_Date: "",
        GR_Name: "",
        GR_Date: "",
        GR_No: "",
        Spl_Note: "",
        Suply_Place: "",
        REGTYPE: "",
        GSTIN: "",
        Supplier_PanNo: "",
        other_Exp: "",
        other_Exp_Amt: "",
        other_Exp_Two: "",
        other_Exp_Amt_Two: "",
        other_Exp_Three: "",
        Round_Off_Amt: "",
        DiscountPer: "",
        Discount_Amt: "",
        PartAmt: "",
        CgstAmt: "",
        SgstAmt: "",
        IgstAmt: "",
        Other_Chrg: "",
        Bill_Qty: "",
        Grand_Total: "",
        ITEM_TAX: "",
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
                    Book_Type: "1",
                    Group_Code: "11",
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );
            console.log(result, "getDropdownDataPurchase");

            setSupplierName(
                (result.data.data?.supperlierName || []).map((item: any) => ({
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

            setTransporter(
                (result.data.data?.TransporterOption || []).map((item: any) => ({
                    label: item.label,
                    value: String(item.value), // convert to string
                }))
            );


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




    const [partEntry, setPartEntry] = useState({
        SrNo: "",
        PartNo: "",
        PartName: "",
        Bin_Loc: "",
        OrderNo: "",
        Qty: "1",
        Foc: "",
        Taxable: "",
        DiscPer: "",
        Addnl_DiscPer: "",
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


        // console.log(Total, " Total");
        // const qty = parseFloat(partEntry.Qty) || 0;
        // const taxable = parseFloat(partEntry.Taxable) || 0;
        // const totalTaxable = qty * taxable + Total;
        // console.log(totalTaxable, "totalTaxable");

        // const grandTotal = parseFloat(formData?.Grand_Total) || 0;
        // console.log(grandTotal, "grandTotal");

        // const a = totalTaxable - grandTotal;
        // console.log(a, "a");
        // setFormData(prev => ({
        //     ...prev,
        //     Discount_Amt: a.toFixed(2),

        // }));

    }, [partsData]);



    // table  Calculetion
    useEffect(() => {
        const calculateTaxAndNetAmount = () => {
            const qty = parseFloat(partEntry.Qty) || 0;
            const taxable = parseFloat(partEntry.Taxable) || 0;
            const cgstPer = parseFloat(partEntry.CGST_Per) || 0;
            const sgstPer = parseFloat(partEntry.SGST_Per) || 0;
            const igstPer = parseFloat(partEntry.IGST_Per) || 0;
            const discPer = parseFloat(partEntry.DiscPer) || 0;
            const addnlDiscPer = parseFloat(partEntry.Addnl_DiscPer) || 0;

            // 1. Base taxable
            const totalTaxable = qty * taxable;

            // 2. First discount
            const discAmount = (totalTaxable * discPer) / 100;
            let netTaxable = totalTaxable - discAmount;

            // 3. Additional discount (before GST)
            const addnlDiscAmount = (netTaxable * addnlDiscPer) / 100;
            netTaxable = netTaxable - addnlDiscAmount;

            // 4. GST on reduced taxable
            const cgstAmt = ((netTaxable * cgstPer) / 100).toFixed(2);
            const sgstAmt = ((netTaxable * sgstPer) / 100).toFixed(2);
            const igstAmt = ((netTaxable * igstPer) / 100).toFixed(2);

            // 5. Final net amount = taxable (after discounts) + GST
            const netAmount =
                netTaxable +
                parseFloat(cgstAmt) +
                parseFloat(sgstAmt) +
                parseFloat(igstAmt);

            setPartEntry((prev) => ({
                ...prev,
                CGST_AMT: cgstAmt,
                SGST_AMT: sgstAmt,
                IGST_AMT: igstAmt,
                NET_AMT: netAmount.toFixed(2),
            }));
        };

        calculateTaxAndNetAmount();
    }, [
        partEntry.Qty,
        partEntry.Taxable,
        partEntry.CGST_Per,
        partEntry.SGST_Per,
        partEntry.IGST_Per,
        partEntry.DiscPer,
        partEntry.Addnl_DiscPer,
    ]);


    // form Calculetion
    useEffect(() => {
        // ---------- Calculate PartAmt (after discounts, before GST) ----------
        const totalPartAmt = partsData.reduce((sum, part) => {
            const qty = parseFloat(part.Qty) || 0;
            const taxable = parseFloat(part.Taxable) || 0;
            const discPer = parseFloat(part.DiscPer) || 0;
            const addnlDiscPer = parseFloat(part.Addnl_DiscPer) || 0;

            // 1. Base taxable
            const totalTaxable = qty * taxable;

            // 2. First discount
            const discAmount = (totalTaxable * discPer) / 100;
            let netTaxable = totalTaxable - discAmount;

            // 3. Additional discount (before GST)
            const addnlDiscAmount = (netTaxable * addnlDiscPer) / 100;
            netTaxable = netTaxable - addnlDiscAmount;

            return sum + netTaxable;
        }, 0);

        // ---------- Other totals ----------
        const totalCgstAmt = partsData.reduce((sum, part) => sum + (parseFloat(part.CGST_AMT) || 0), 0);
        const totalSgstAmt = partsData.reduce((sum, part) => sum + (parseFloat(part.SGST_AMT) || 0), 0);
        const totalIgstAmt = partsData.reduce((sum, part) => sum + (parseFloat(part.IGST_AMT) || 0), 0);
        const totalQty = partsData.reduce((sum, part) => sum + (parseFloat(part.Qty) || 0), 0);

        // ---------- Other expenses ----------
        const otherExpAmt1 = parseFloat(formData.other_Exp_Amt) || 0;
        const otherExpAmt2 = parseFloat(formData.other_Exp_Amt_Two) || 0;

        // ---------- Grand Total without round off ----------
        const grandTotalWithoutRound =
            totalPartAmt + totalCgstAmt + totalSgstAmt + totalIgstAmt + otherExpAmt1 + otherExpAmt2;

        // ---------- Auto Round Off ----------
        const roundedTotal = Math.round(grandTotalWithoutRound);
        const autoRoundOff = parseFloat((roundedTotal - grandTotalWithoutRound).toFixed(2));

        // ---------- Final ----------
        const grandTotal = grandTotalWithoutRound + autoRoundOff;
        const totalOtherCharges = otherExpAmt1 + otherExpAmt2 + autoRoundOff;

        setFormData((prev) => ({
            ...prev,
            PartAmt: totalPartAmt.toFixed(2),   // ✅ now after discounts, before GST
            CgstAmt: totalCgstAmt.toFixed(2),
            SgstAmt: totalSgstAmt.toFixed(2),
            IgstAmt: totalIgstAmt.toFixed(2),
            Round_Off_Amt: autoRoundOff.toFixed(2),
            Other_Chrg: totalOtherCharges.toFixed(2),
            Grand_Total: grandTotal.toFixed(2),
            Bill_Qty: totalQty.toFixed(2),
        }));
    }, [partsData, formData.other_Exp_Amt, formData.other_Exp_Amt_Two]);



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
            MRN_Date: prev?.Date || currentDate,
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
            partNoLabel: partNoItem ? partNoItem.label : partEntry.PartNo,
            partNameLabel: partNameItem ? partNameItem.label : partEntry.PartName,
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

        // Reset form
        setPartEntry({
            SrNo: (selectedRow ? nextSrNo : nextSrNo + 1).toString(),
            PartNo: "",
            PartName: "",
            Bin_Loc: "",
            OrderNo: "",
            Qty: "1",
            Foc: "",
            Taxable: "",
            DiscPer: "",
            Addnl_DiscPer: "",
            CGST_Per: "",
            CGST_AMT: "",
            SGST_Per: "",
            SGST_AMT: "",
            IGST_Per: "",
            IGST_AMT: "",
            NET_AMT: ""
        });

        SetSelectedPartData(null);
        SetSelectedDiscData(null);
    };




    const resetForm = () => {
        setSelectedRow(null)
        setPartEntry({
            SrNo: nextSrNo.toString(),
            PartNo: "",
            PartName: "",
            Bin_Loc: "",
            OrderNo: "",
            Qty: "1",
            Foc: "",
            Taxable: "0.00",
            DiscPer: "",
            Addnl_DiscPer: "",
            CGST_Per: "",
            CGST_AMT: "0.00",
            SGST_Per: "",
            SGST_AMT: "0.00",
            IGST_Per: "",
            IGST_AMT: "0.00",
            NET_AMT: "0.00"
        })
        SetSelectedPartData(null);
        SetSelectedDiscData(null);

    }

    const loadRowToForm = (row) => {
        console.log(row, "row");
        setSelectedRow(row);
        setPartEntry(row);

        SetSelectedDiscData(row.PartName);
        SetSelectedPartData(row.PartNo);

        setPartEntry((prev) => ({
            ...prev,
            PartNo: row.PartNo?.toString(),
            PartName: row.PartNo?.toString(),
        }));
    };


    const handleInputChange = (name: string, value: string) => {
        // if (name == "Suply_Place") {
        //     resetForm();
        //     return;
        // }

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

    };


    const handlePartInputChange = async (name, value) => {

        console.log(name, value, "name   and  value")
        console.log(formData?.Suply_Place, "formData?.Suply_Place")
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
            const supplyPlace = String(result.data.data?.SUPPLY_PLACE || "").trim();
            setFormData((prev) => ({
                ...prev,
                Suply_Place: supplyPlace || prev.Suply_Place, // fallback
            }));

            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching data:", error);
        } finally {
            setIsLoading(false);
        }
    };






    useEffect(() => {
        if (formData?.Supp_Code) {
            getSupplierDatabyId()
        } else {
            console.log("nodata")
        }
    }, [formData?.Supp_Code])

    const getSupplierDatabyId = async () => {

        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getSupplierDatabyId`,
                {
                    loc_code: user?.branch,
                    SuplireId: formData?.Supp_Code,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                    },
                }
            );

            console.log(result, "getSupplierDatabyId")
            const responseData = result?.data?.SupplierDataResult[0];
            setFormData((prev) => ({
                ...prev, // ✅ Previous state को maintain रखें
                Suply_Place: responseData?.Suply_Place || prev.Suply_Place,
                GSTIN: responseData?.GSTIN || "",
                REGTYPE: responseData?.REGTYPE || "",
                Supplier_PanNo: responseData?.Supplier_PanNo || "",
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
        GetNextMrn_No()
    }, [])
    const GetNextMrn_No = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetNextMrn_No`,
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

            console.log(result, "GetNextMrn_No")
            const responseData = result?.data;
            setFormData((prev) => ({
                ...prev,
                MRN_No: responseData?.maxPerchaseNo,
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


    const GetDropData = async (searchText: string = "", type = "PartNo") => {

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/getPartDataAndDesc`,
                {
                    loc_code: user?.branch,
                    search: searchText,
                    Item_Group: "5",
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
                label: item.label,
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

    const getPartDataAndDescById = async (partNo?: string, partName?: string) => {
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

                    DiscPer: responseData.DiscPer ? responseData.DiscPer : prev.DiscPer || prev.DiscPer,
                    Taxable: responseData.Taxable ? responseData.Taxable : prev.Taxable,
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


    useEffect(() => {
        if (Tran_id) {
            ViewPurchaseDataByTran_Id()
        }
    }, [Tran_id])


    const ViewPurchaseDataByTran_Id = async () => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/ViewPurchaseDataByTran_Id`,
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

            console.log(result, "ViewPurchaseDataByTran_Id");
            showSideAlert("Data Fetch successfully.", "success");

            const ResponsData = result?.data?.Data;
            const ResponsData1 = result?.data?.Data?.partsData;

            setFormData((prev) => ({
                ...prev,
                ...ResponsData,
            }));

            SetSelectedOtherExp1Data(ResponsData.other_Exp)
            SetSelectedOtherExp2Data(ResponsData.other_Exp_Two)
            SetSelectedOtherExp3Data(ResponsData.other_Exp_Three)

            if (ResponsData1 && Array.isArray(ResponsData1)) {
                const formattedPartsData = ResponsData1.map(part => {
                    // Existing data के लिए labels ढूंढें
                    const partNoItem = PartrData.find(item => item.value == part.PartNo);
                    const partNameItem = PartDesc.find(item => item.value == part.PartName);

                    return {
                        SrNo: part.SrNo,
                        PartNo: part.PartNo,
                        PartName: String(part.PartName),
                        partNoLabel: part?.PartNoLable ? part?.PartNoLable : part.PartNo,
                        partNameLabel: part?.PartNameLable ? part?.PartNameLable : part.PartName,
                        Bin_Loc: part.Bin_Loc,
                        Supp_Code: String(part.Supp_Code),
                        REGTYPE: String(part.REGTYPE),
                        OrderNo: part.OrderNo,
                        Suply_Place: part.Suply_Place,
                        Qty: part.Qty,
                        Foc: part.Foc,
                        Taxable: part.TAXABLE || part.Taxable,
                        DiscPer: part.DiscPer,
                        Addnl_DiscPer: part.Addnl_DiscPer,
                        CGST_Per: part.CGST_Perc,
                        CGST_AMT: part.CGST_Amt,
                        SGST_Per: part.SGST_Perc,
                        SGST_AMT: part.SGST_Amt,
                        IGST_Per: part.IGST_Perc,
                        IGST_AMT: part.IGST_Amt,
                        NET_AMT: part.NET_AMT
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

        if (!formData?.Book_Code) {
            showSideAlert("Please select Purchase Book", "error");
            return;
        }

        if (!formData?.Supp_Code) {
            showSideAlert("Please Select Supplier Name", "error");
            return;
        }

        if (!formData?.Supp_No) {
            showSideAlert("Please Enter Supplier Bill No", "error");
            return;
        }
        if (partsData.length === 0) {
            showSideAlert("Please add at least one part", "error");
            return;
        }

        console.log(formData, "formData")
        console.log(partsData, "partsData")



        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/SavePurchaseData`,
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
                text: "Purchase Entry Saved Successfully!  Click 'Yes' to view the Printout Page",
                showCancelButton: true,
                confirmButtonText: "Yes",
                cancelButtonText: "No",
            });

            if (isConfirmed) {
                handlePrint();
                setFormData({
                    MRN_Date: getCurrentDate(),
                })
                setPartsData([])
                GetNextMrn_No()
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


        if (!formData?.Book_Code) {
            showSideAlert("Please select Purchase Book", "error");
            return;
        }
        if (!formData?.Supp_No) {
            showSideAlert("Please Enter Supplier Bill No", "error");
            return;
        }
        if (partsData.length === 0) {
            showSideAlert("Please add at least one part", "error");
            return;
        }
        console.log(formData, "formData")
        console.log(partsData, "partsData")


        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/UpdatePurchaseData`,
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

            console.log(result.data, "UpdatePurchaseData")
            console.log(result.data.Status, "UpdatePurchaseData")


            if (result.data.Status) {
                showSideAlert("Data Updated successfully", "success");
                router.push("/autovyn/Auto_Net/Purchase_View")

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
                            Purchase Entry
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
                        <div className="col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-3">
                            <Eselect
                                className="h-[28px]"
                                title="Purchase Book"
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
                                title={"Purchase No"}
                                type={"number"}
                                name={"MRN_No"}
                                value={formData?.MRN_No}
                                handleInputChange={handleInputChange}
                                disabled
                                redlabel="*"
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title="Purchase Date"
                                type="date"
                                name="MRN_Date"
                                value={formData?.MRN_Date}
                                handleInputChange={handleInputChange}
                                disabled
                                redlabel="*"
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                            <Ainput
                                title="Chalan No"
                                type="text"
                                name="Chln_Ref"
                                value={formData?.Chln_Ref}
                                handleInputChange={handleInputChange}
                                className="h-[28px]"

                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-[28px]"
                                title="Order Ref No"
                                type="number"
                                name="Order_Ref_No"
                                value={formData?.Order_Ref_No}
                                handleInputChange={handleInputChange}
                            />
                        </div>



                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">

                            <Eselect
                                className="h-[28px]"
                                title={"Supplier Name"}
                                option={SupplierName || []}
                                name="Supp_Code"
                                initialValue={formData?.Supp_Code?.toString()}
                                handleInputChange={handleInputChange}
                                redlabel="*"
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">

                            <Eselect
                                className="h-[28px]"
                                title={"Transporter"}
                                option={Transporter || []}
                                name="GR_Name"
                                initialValue={formData?.GR_Name}
                                handleInputChange={handleInputChange}
                            />

                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-1">
                            <Ainput
                                className="h-[28px]"
                                title={"Supplier Bill No"}
                                type={"text"}
                                name={"Supp_No"}
                                value={formData?.Supp_No}
                                handleInputChange={handleInputChange}
                                redlabel="*"
                            />
                        </div>


                        <div className="col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"Bill Date"}
                                type={"date"}
                                name={"Supp_Date"}
                                value={formData?.Supp_Date}
                                handleInputChange={handleInputChange}
                            />
                        </div>





                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"GoodsReceipt No"}
                                type={"text"}
                                name={"GR_No"}
                                value={formData?.GR_No}
                                handleInputChange={handleInputChange}
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-2">
                            <Ainput
                                className="h-[28px]"
                                title={"GoodsReceipt Date"}
                                type={"date"}
                                name={"GR_Date"}
                                value={formData?.GR_Date}
                                handleInputChange={handleInputChange}
                            />
                        </div>

                        <div className="col-span-12 ">
                            <Ainput
                                className="h-[28px]"
                                title={"Special Remark"}
                                type={"text"}
                                name={"Spl_Note"}
                                value={formData?.Spl_Note}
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
                                    handleInputChange={handleInputChange} />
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
                                    title={"Supplier GSTIN"}
                                    type={"text"}
                                    name={"GSTIN"}
                                    value={formData?.GSTIN}
                                    handleInputChange={handleInputChange} />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
                                <Ainput
                                    className="h-6"
                                    title={"Supplier PAN No"}
                                    type={"text"}
                                    name={"Supplier_PanNo"}
                                    value={formData?.Supplier_PanNo}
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
                        <div className="grid grid-cols-12 gap-x-3 p-2">

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">
                                <InventorySelect
                                    title="Other Expenses 1"
                                    option={other_Exp || []}
                                    name="other_Exp"
                                    initialValue={formData.other_Exp?.toString()}
                                    handleInputChange={handleInputChange}
                                    fetchOptions={(search) => getExpenseOptionData(search, "other_Exp")}
                                    selectedItem={selectedOtherExp1Data}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2 mt-1">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Other Expenses Amt 1"}
                                    type={"number"}
                                    name={"other_Exp_Amt"}
                                    value={formData?.other_Exp_Amt}
                                    handleInputChange={handleInputChange}

                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">

                                <InventorySelect
                                    title="Other Expenses 2"
                                    option={other_Exp2 || []}
                                    name="other_Exp_Two"
                                    initialValue={formData.other_Exp_Two?.toString()}
                                    handleInputChange={handleInputChange}
                                    fetchOptions={(search) => getExpenseOptionData(search, "other_Exp_Two")}
                                    className="h-7"
                                    selectedItem={selectedOtherExp2Data}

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

                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-4">

                                <InventorySelect
                                    title="Other Expenses 3"
                                    option={other_Exp3 || []}
                                    name="other_Exp_Three"
                                    initialValue={formData.other_Exp_Three?.toString()}
                                    handleInputChange={handleInputChange}
                                    fetchOptions={(search) => getExpenseOptionData(search, "other_Exp3")}
                                    selectedItem={selectedOtherExp3Data}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Round Off Amount"}
                                    type={"number"}
                                    name={"Round_Off_Amt"}
                                    value={formData?.Round_Off_Amt}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>




                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Discount %"}
                                    type={"number"}
                                    name={"DiscountPer"}
                                    value={formData?.DiscountPer}
                                    handleInputChange={handleInputChange}

                                />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Discount Amount"}
                                    type={"number"}
                                    name={"Discount_Amt"}
                                    value={formData?.Discount_Amt}
                                    handleInputChange={handleInputChange}

                                />
                            </div>





                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Part Amt"}
                                    type={"number"}
                                    name={"PartAmt"}
                                    value={formData?.PartAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>



                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"CGST Amt"}
                                    type={"number"}
                                    name={"CgstAmt"}
                                    value={formData?.CgstAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"SGST Amt"}
                                    type={"number"}
                                    name={"SgstAmt"}
                                    value={formData?.SgstAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"IGST Amt"}
                                    type={"number"}
                                    name={"IgstAmt"}
                                    value={formData?.IgstAmt || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Other Charges"}
                                    type={"number"}
                                    name={"Other_Chrg"}
                                    value={formData?.Other_Chrg || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Grand Total"}
                                    type={"number"}
                                    name={"Grand_Total"}
                                    value={formData?.Grand_Total || "0.00"}
                                    handleInputChange={handleInputChange}
                                    readOnly={true}
                                />
                            </div>

                            <div className="col-span-12 sm:col-span-6 md:col-span-2 lg:col-span-2">
                                <Ainput
                                    className="h-7 text-right"
                                    title={"Bill Qty"}
                                    type={"number"}
                                    name={"Bill_Qty"}
                                    value={formData?.Bill_Qty}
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
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Bin_Loc</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Order No</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Qty</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Foc</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Taxable</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Disc%</th>
                                    <th scope="col" className="py-3 border border-gray-200 dark:border-gray-700 px-4 text-start text-ellipsis whitespace-nowrap">Addnl.Disc.%</th>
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

                                    // Find the label for PartNo
                                    // const partNoItem = PartrData.find(item => item.value == part.PartNo);

                                    // const partNoLabel = partNoItem ? partNoItem.label : part.PartNo;

                                    // // Find the label for PartName  
                                    // const partNameItem = PartDesc.find(item => item.value == part.PartName);
                                    // const partNameLabel = partNameItem ? partNameItem.label : part.PartName;


                                    const partNoLabel = part.partNoLabel || part.PartNo;
                                    const partNameLabel = part.partNameLabel || part.PartName;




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
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{partNoLabel}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700">{partNameLabel}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center uppercase">{part.Bin_Loc}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{part.OrderNo}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{part.Qty}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{part.Foc}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-right">{part.Taxable}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{part.DiscPer}</td>
                                            <td className="px-4 py-1 border border-gray-200 dark:border-gray-700 text-center">{part.Addnl_DiscPer}</td>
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
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">Bin Loc.</th>
                                        <th className="py-3 border px-4 text-start whitespace-nowrap">Order No</th>
                                        <th className="py-3 border px-4 text-start">Qty</th>
                                        <th className="py-3 border px-4 text-start">Foc</th>
                                        <th className="py-3 border px-4 text-start">Taxable</th>
                                        <th className="py-3 border px-4 text-start">Disc%</th>
                                        <th className="py-3 border px-4 text-start">Addnl.Disc.%</th>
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
                                                fetchOptions={(search) => GetDropData(search, "PartNo")}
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
                                                fetchOptions={(search) => GetDropData(search, "PartName")}
                                                selectedItem={selectedDiscData}
                                            />
                                        </td>

                                        {/* Bin_Loc */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="Bin_Loc"
                                                value={partEntry.Bin_Loc || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="dark:bg-input bg-white w-full h-8 px-2 uppercase"
                                            />


                                        </td>

                                        {/* OrderNo */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="OrderNo"
                                                value={partEntry.OrderNo || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="dark:bg-input bg-white w-full h-8 px-2"
                                                disabled={selectedRow}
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

                                        {/* F hi type hona chaye es input me */}
                                        <td className="border px-1 py-1 w-3">
                                            <Ainput
                                                type="text"
                                                name="Foc"
                                                value={partEntry.Foc || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-center uppercase"
                                                max={1}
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

                                        {/* Addnl_DiscPer */}
                                        <td className="border px-1 py-1">
                                            <Ainput
                                                type="text"
                                                name="Addnl_DiscPer"
                                                value={partEntry.Addnl_DiscPer || ""}
                                                handleInputChange={handlePartInputChange}
                                                className="text-right"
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
                                                    ? 'bg-yellow hover:bg-yellow'
                                                    : 'bg-save hover:bg-save'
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
            <HashloaderComponent isLoading={isLoading} />
        </div>



            {/* Purchase Entry printout */}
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
                            <p className="border uppercase p-1 ">Parts Purchase Register</p>
                        </div>
                    </div>

                    <hr className="mt-2" />

                    <div className="grid grid-cols-12 border mt-4">

                        <div className="col-span-12 p-1 space-y-3 text-[10px]">
                            <div className="grid grid-cols-12 gap-2">
                                <div className="col-span-2 font-bold ">MRN No.</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.MRN_No}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold ">MRN Date</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.MRN_Date
                                            ? new Date(formData.MRN_Date).toLocaleDateString("en-GB") // dd/mm/yyyy
                                            : ""}
                                        </div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold ">Invoice. Date</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.Supp_Date
                                            ? new Date(formData.Supp_Date).toLocaleDateString("en-GB") // dd/mm/yyyy
                                            : ""}
                                        </div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold ">Invoice. No</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{formData?.Supp_No}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold ">Supplier A/c</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold  ">{getLabel(SupplierName, formData?.Supp_Code)}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Transporter</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 ">:</div>
                                        <div className="col-span-11 font-semibold  ">{getLabel(Transporter, formData?.GR_Name)}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Place of Supply</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11  font-semibold">{getLabel(state, formData?.Suply_Place)}</div>
                                    </div>
                                </div>


                                <div className="col-span-2 font-bold">Registration Type</div>
                                <div className="col-span-4">
                                    <div className="grid grid-cols-12">
                                        <div className="col-span-1 font-bold">:</div>
                                        <div className="col-span-11 font-semibold">{getLabel(RegistrationType, formData?.REGTYPE)}</div>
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
                                        <th className=" border font-bold text-[10px] whitespace-nowrap">PartNo</th>
                                        <th className=" border font-bold text-[10px] whitespace-normal">Part Name</th>
                                        <th className=" border font-bold text-[10px]">Qty</th>
                                        <th className=" border font-bold text-[10px]">Bin_Loc</th>
                                        <th className=" border font-bold text-[10px]">Order No</th>
                                        <th className=" border font-bold text-[10px]">Qty</th>
                                        <th className=" border font-bold text-[10px] whitespace-normal">Part Rate</th>
                                        <th className=" border font-bold text-[10px] whitespace-normal">Part Amount</th>

                                    </tr>
                                </thead>
                                <tbody>
                                    {partsData.map((row, index) => (
                                        <tr key={index} className="border">
                                            <td className="font-bold text-[11px] border text-center">{index + 1}</td>
                                            <td className="font-bold text-[11px] border text-center">{row?.partNoLabel}</td>
                                            <td className="font-bold text-[11px] border  whitespace-normal break-words">{row?.partNameLabel}</td>
                                            <td className="font-bold text-[11px] border text-center">{row?.Qty}</td>
                                            <td className="font-bold text-[11px] border text-center">{row?.Bin_Loc}</td>
                                            <td className="font-bold text-[11px] border text-center">{row?.OrderNo}</td>
                                            <td className="font-bold text-[11px] border text-center">{row?.Qty}</td>
                                            <td className="font-bold text-[11px] border text-right px-1">{row?.Taxable}</td>
                                            <td className="font-bold text-[11px] border text-right px-1"> {(
                                                (parseFloat(row?.Qty) || 0) * (parseFloat(row?.Taxable) || 0)
                                            ).toFixed(2)}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>





                    <div className="grid grid-cols-12 mt-1 gap-1">
                        <div className="col-span-6"></div>
                        <div className="col-span-3 flex text-[13px]">Total Amount</div>
                        <div className="col-span-1 flex text-[13px] justify-end items-center">:</div>
                        <div className="col-span-2 flex text-[13px] justify-end items-center">{formData?.PartAmt || "0.00"}</div>


                        {parseFloat(formData?.CgstAmt) > 0 && (
                            <>
                                <div className="col-span-6"></div>
                                <div className="col-span-3 flex  text-[13px] ">CGST</div>
                                <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                                <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.CgstAmt || "0.00"}</div>
                            </>
                        )}

                        {parseFloat(formData?.SgstAmt) > 0 && (
                            <>
                                <div className="col-span-6"></div>
                                <div className="col-span-3 flex  text-[13px] ">SGST</div>
                                <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                                <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.SgstAmt || "0.00"}</div>
                            </>
                        )}

                        {parseFloat(formData?.IgstAmt) > 0 && (
                            <>
                                <div className="col-span-6"></div>
                                <div className="col-span-3 flex text-[13px]">IGST</div>
                                <div className="col-span-1 flex text-[13px] justify-end items-center">:</div>
                                <div className="col-span-2 flex text-[13px] justify-end items-center">
                                    {formData?.IgstAmt}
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
                        <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.Round_Off_Amt || "0.00"}</div>

                        {/* <div className="col-span-6"></div>
                        <div className="col-span-3 flex  text-[13px] ">{getLabel(other_Exp2, formData?.other_Exp_Two)}</div>
                        <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                        <div className="col-span-3 flex  text-[13px] justify-end items-center">{formData?.other_Exp_Amt_Two || "0.00"}</div> */}


                        <div className="col-span-6"></div>
                        <hr className="col-span-6 w-full mt-2 text-sm" />


                        <div className="col-span-6"></div>
                        <div className="col-span-3 flex  text-[13px] ">GRAND TOTAL (Rs.) </div>
                        <div className="col-span-1 flex  text-[13px] justify-end items-center">:</div>
                        <div className="col-span-2 flex  text-[13px] justify-end items-center">{formData?.Grand_Total || "0.00"}</div>

                        <div className="col-span-6"></div>
                        <hr className="col-span-6 flex  w-full mt-2 font-bold" />


                        <div className="col-span-12 flex justify-end  font-semibold">(Rupees) {convertAmountToWords(formData?.Grand_Total || "")}</div>


                        <div className="col-span-6"></div>
                        <div className="col-span-6 flex w-full">
                            <hr className="mt-2 " />
                        </div>





                    </div>






                    <hr className="mt-2 font-bold" />


                    <div className="text-[10px] mt-4">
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