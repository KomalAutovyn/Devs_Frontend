"use client";
import Echeckbox from "@/components/atoms/ECheckbox";
import { EButton } from "@/components/atoms/Ebutton";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import ATextArea from "@/components/textArea";
import { useEffect, useRef, useState } from "react";

import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import SelectSearch from "@/components/atoms/Select";
import { useReactToPrint } from "react-to-print";

import Swal from "sweetalert2";
import { useFormData1 } from "../../newlead/Context/FormDataContext";
import PreInvoice from "./Printpreinvoice";
import Acheckbox from "@/components/atoms/Checkbox";
import { toast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";
import CustomerInvoice from "./customerInvoiceprint";
import HashloaderComponent from "@/components/Templates/hashloader";
import Ainput from "@/components/atoms/Input";


export default function InvoicePage({ DropDownData, UTD }) {
    // const Invoice = ({ DropDownData, UTD }) => {
    const user = useCurrentUser();
    const { formData1, setFormData1 } = useFormData1()
    const [IsDisabled, setIsDisabled] = useState(false);
    const [IsFinalDisabled, setIsFinalDisabled] = useState(false);
    const [IsDisabledInvBtn, setIsDisabledInvBtn] = useState(false);
    const [printTrigger, setPrintTrigger] = useState(false);
    const [printTriggerForCustomer, setprintTriggerForCustomer] = useState(false);
    const [printTriggerForSale, setprintTriggerForSale] = useState(false);
    const [selectedLedg, setSelectedLedg] = useState(null);
    const [MstData, setMstData] = useState([]);
    const [InvoiceData, setInvoiceData] = useState([]);
    const [permanentAdd, setPermanentAdd] = useState('')
    const [Assessable_Value, setAssessable_Value] = useState(null)
    const [isChecked, setIsChecked] = useState(false);
    const [maxInvoiceNo, setMaxInvoiceNo] = useState(null);
    const [maxPreInvoiceNo, setMaxPreInvoiceNo] = useState(null);
    const router = useRouter();
    const [GstData, setGstData] = useState([]);
    const [HSNData, setHSNData] = useState([]);
    const [CESSData, setCESSData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [EnqTranId, setEnqTranId] = useState<string | null>(null);








    const LastSecType = [
        { value: "Customer Copy", label: "Customer" },
        { value: "RTO Copy", label: "RTO" },
        { value: "Finance Copy", label: "Finance" },
    ];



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



    const InvoiceDataFromIcm = async () => {
        // console.log(user, "userInformation");

        try {
            // Fetch data from the backend
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/InvoiceDataFromQuotation`,
                {
                    GODW_SEQ: user?.branch,
                    UTD: formData1?.tran_id,
                    Enq_id: formData1?.Enq_id
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                    },
                }
            );

            // console.log(result.data, "InvoiceDataFromQuotation");
            setPermanentAdd(result.data.Result?.param_Adress || '');
            setGstData(
                result.data?.GstData?.map((item: any) => ({
                    value: String(item.value),
                    label: String(item.label),
                })) || []
            );
            setCESSData(
                result.data?.CESSData?.map((item: any) => ({
                    value: String(item.value),
                    label: String(item.label),
                })) || []
            );
            setHSNData(result.data?.HSNData)

            // Set Invoice Number
            setFormData1((prevData) => ({
                ...prevData,
                branchLocation: result.data?.branchLocation,
                VIN_NO: result.data?.vinData
            }));
            // console.log(formData1.Total_Amt, "formData1.Total_Amt", formData1.Disc_Amt, "formData1.Disc_Amt")
            // Check if amounts are available and calculate assessable value
            if (formData1.Total_Amt && formData1.Disc_Amt) {
                // console.log(formData1.Total_Amt, "formData1.Veh_Amt", formData1.Disc_Amt, "formData1.Disc_Amt");


                // add new code


                const totalWithTax = Number(formData1.Veh_Amt) || 0;
                const taxRate = Number(formData1.Gst_Perc || 0) + Number(formData1.Cess_Perc || 0);

                const baseAmount = taxRate > 0
                    ? +(totalWithTax / (1 + taxRate / 100)).toFixed(2)
                    : totalWithTax;

                console.log(baseAmount, "baseAmount")

                // Optional: Round to 2 decimal places
                const Total_Amt = Math.round(baseAmount * 100) / 100;


                const totalDisc_AmtWithTax = Number(formData1.Disc_Amt) || 0;

                const baseDiscountAmount = taxRate > 0
                    ? (totalDisc_AmtWithTax / (100 + taxRate)) * 100
                    : totalDisc_AmtWithTax;

                const discAmt = Math.round(baseDiscountAmount * 100) / 100;
                console.log(discAmt, "discAmtcheakkkkk")



                // old code

                // const Total_Amt = Number(formData1.Total_Amt);
                // const discAmt = Number(formData1.Disc_Amt) || 0;
                // console.log(Total_Amt, discAmt, "Total_Amtqqqqqqqqqqqqqqqqq", !isNaN(Total_Amt) && !isNaN(discAmt), "discAmtqqqqqqqqqqqqqqqq")
                if (!isNaN(Total_Amt) && !isNaN(discAmt)) {
                    const totalAssesble = Total_Amt - discAmt;
                    // console.log(totalAssesble, "totalAssesble");

                    if (typeof totalAssesble !== "number" || isNaN(totalAssesble)) {
                        console.warn("Invalid assessable value.");
                        setAssessable_Value(0);
                    } else if (totalAssesble < 0) {
                        console.warn("Assessable value cannot be negative.");
                        setAssessable_Value(0);
                    } else {
                        setAssessable_Value(totalAssesble.toFixed(2));
                    }
                } else {
                    console.error("Invalid amount values.");
                }
            }
            // console.log(result.data?.branchLocation, "result.data?.branchLocation",  result.data.Result?.Stat_Code, "result.data.Result?.Stat_Code")
            // If branch location exists, calculate taxes and total amount
            if (result.data?.branchLocation) {
                const branchCode = result.data?.branchLocation;
                const PlaceOrderCode = result.data.Result?.Stat_Code;



                const totalWithTax = Number(formData1.Veh_Amt) || 0;
                const taxRate = Number(formData1.Gst_Perc || 0) + Number(formData1.Cess_Perc || 0);
                console.log(taxRate, "taxRate")
                const baseAmount = taxRate > 0
                    ? +(totalWithTax / (1 + taxRate / 100)).toFixed(2)
                    : totalWithTax;

                console.log(baseAmount, "baseAmount")

                // Optional: Round to 2 decimal places
                const Total_Amt_vehicle = Math.round(baseAmount * 100) / 100;
                console.log(Total_Amt_vehicle, "Total_Amt Invoice Data From Icm")

                const totalDisc_AmtWithTax = Number(formData1.Disc_Amt) || 0;

                const baseDiscountAmount = taxRate > 0
                    ? (totalDisc_AmtWithTax / (100 + taxRate)) * 100
                    : totalDisc_AmtWithTax;

                const discAmt__vehicle = Math.round(baseDiscountAmount * 100) / 100;
                console.log(discAmt__vehicle, "discAmt Invoice Data From Icm")
                // const Total_Amt = Number(formData1.Total_Amt);
                // const discAmt = Number(formData1.Disc_Amt) || 0;




                const totalAssesble = Total_Amt_vehicle - discAmt__vehicle;
                // Initialize variables for tax and total amount
                let IGST = 0,
                    CGST = 0,
                    SGST = 0,
                    CESS = 0,
                    Total_Amount = 0;

                // Assuming this is a constant, can be dynamic
                const Cess_Perc = formData1.Cess_Perc || 0;  // Assuming constant
                const Gst_Perc = formData1.Gst_Perc || 0;   // Assuming constant

                // Calculate GST based on intra-state or inter-state
                if (PlaceOrderCode == branchCode) {
                    // Intra-state (CGST & SGST)
                    CGST = Math.trunc(((totalAssesble * (Gst_Perc / 2)) / 100) * 100) / 100;
                    SGST = Math.trunc(((totalAssesble * (Gst_Perc / 2)) / 100) * 100) / 100;
                } else {
                    // Inter-state (IGST)
                    IGST = Math.trunc(((totalAssesble * Gst_Perc) / 100) * 100) / 100;
                }

                // Calculate CESS
                CESS = Math.trunc(((totalAssesble * Cess_Perc) / 100) * 100) / 100;
                const Pre_Total_Amount = totalAssesble + CESS + (IGST > 0 ? IGST : (CGST + SGST))
                let TCS_AMT = 0
                let Tcs_Perc = 0
                if (Pre_Total_Amount > 1000000) {
                    Tcs_Perc = 1
                    TCS_AMT = Pre_Total_Amount * 1 / 100
                }

                // Total Amount Calculation
                Total_Amount = totalAssesble + CESS + (IGST > 0 ? IGST : (CGST + SGST)) + TCS_AMT;

                // Set the invoice data in the form
                setFormData1((prev) => ({
                    ...prev,
                    IGST_Amt: IGST.toFixed(2),
                    CGST_Amt: CGST.toFixed(2),
                    SGST_Amt: SGST.toFixed(2),
                    Cess_Amt: CESS.toFixed(2),
                    Totl_Amt: Total_Amount.toFixed(2),
                    totalAssesble: totalAssesble.toFixed(2),
                    Tcs_Perc: Tcs_Perc,
                    TCS_AMT: TCS_AMT.toFixed(2),
                    Total_Amt_vehicle: Total_Amt_vehicle.toFixed(2),
                    discAmt__vehicle: discAmt__vehicle.toFixed(2),
                }));

            }
        } catch (error) {
            console.error("Error fetching invoice data:", error);
        }
    };




    useEffect(() => {
        if (formData1.tran_id) {
            InvoiceDataFromIcm();
        }

    }, [formData1.tran_id]);

    //     useEffect(() => {
    //   if (!EnqTranId && formData1?.Enq_id) {
    //     console.log(formData1.Enq_id,"formData1.Enq_id)")
    //     setEnqTranId(formData1.Enq_id);
    //   }
    // }, [formData1, EnqTranId]);




    const fetchgetPrintData = async (tran_id) => {
        try {
            // console.log(tran_id, "tran_id")
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getInvoiceData`,
                {
                    multi_loc: user?.branch,
                    Tran_id: tran_id,
                    user_code: user?.id,
                },
                {
                    headers: { compcode: user?.Comp_Code },
                }
            );
            console.log(result.data, "getInvoiceData");
            // setInvoiceData(result.data?.Result[0])

            const firstResult = result.data?.Result;
            if (firstResult) {
                setInvoiceData(firstResult);
            }

            setFormData1(prve => ({
                ...prve,
                Pre_Invoice_Dtl: result?.data?.Result?.Pre_Invoice_Dtl
            }));

            setPrintTrigger(true);
        } catch (error) {
            // toast({
            //     title: `${error.response?.data?.Message || 'Fech Print Data '}`,
            //     variant: "destructive",
            // });
            console.error("Error fetching sequence number:", error);
        }
    };









    const [BankDetails, setBankDetails] = useState({});
    const [TermsData, setTermsData] = useState([])

    const fetchgetPrintData1 = async () => {
        console.log(EnqTranId, "ye chal raha h ")

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getInvoiceData`,
                {
                    multi_loc: user?.branch,
                    Tran_id: EnqTranId,
                    user_code: user?.id,
                },
                {
                    headers: { compcode: user?.Comp_Code },
                }
            );
            console.log(result, "fetchgetPrintDatakrrrrrrrrr");
            const invoiceData = result?.data?.Result;
            const BankDetails = result?.data?.BankDetails;
            const TermsData = result?.data?.TermsData;

            console.log(BankDetails, "BankDetails", TermsData, "TermsData");
            const today = new Date().toISOString().split("T")[0]

            if (invoiceData) {
                setFormData1((prevData) => ({
                    ...prevData,
                    ...invoiceData,
                    Dlv_Challan_Date: invoiceData?.Dlv_Challan_Date || today,
                    Invoice_Date: invoiceData?.Invoice_Date || today,

                }));
            }
            if (!invoiceData) {
                setFormData1((prevData) => ({
                    ...prevData,
                    Dlv_Challan_Date: today,
                    Invoice_Date: today
                }));
            }
            if (invoiceData.Enq_Stat == 7) {
                console.log("invoice.Enq_Stat == 7")
                setIsFinalDisabled(true)
                setIsDisabledInvBtn(true)
            }
            if (invoiceData.tran_type == 4) {
                console.log("invoiceData.tran_type == 4")
                setIsDisabled(true)
            } else if (invoiceData.tran_type == 3) {
                console.log("invoiceData.tran_type == 3")
                setIsDisabledInvBtn(true)
            }

            setInvoiceData(invoiceData)
            setBankDetails(BankDetails)
            setTermsData(TermsData)
        } catch (error) {

            console.error("Error fetching Invoice Data:", error);
        }
    };



    useEffect(() => {
        if (formData1?.Enq_id && !EnqTranId) {
            console.log("setEnqTranId", formData1.Enq_id);
            setEnqTranId(formData1.Enq_id);
        }
    }, [formData1?.Enq_id, EnqTranId]);

    useEffect(() => {
        if (EnqTranId) {
            console.log("EnqTranId after state update:", EnqTranId);
            fetchgetPrintData1(EnqTranId);
        }
    }, [EnqTranId]);

    useEffect(() => {
        if (printTriggerForCustomer && MstData && Object.keys(MstData).length > 0) {
            PrintCustInvoice();
            setprintTriggerForCustomer(false);
        }
    }, [printTriggerForCustomer, MstData]);










    const Printdata = async () => {
        if (!formData1?.Gst_Perc) {
            showSideAlert("Please fill it out the. GST %", "warning");
            return;
        }


        if (!formData1?.HSN_No) {
            showSideAlert("Please fill it out the. HSN NO", "warning");
            return;
        }

        if (!formData1?.Ledg_Add1) {
            showSideAlert("Please fill it out the. Permanent Address 1", "warning");
            return;
        }
        if (!formData1?.Ledg_Add2) {
            showSideAlert("Please fill it out the. Permanent Address 2", "warning");
            return;
        }
        if (!formData1?.Ledg_Add3) {
            showSideAlert("Please fill it out the. Permanent Address 3", "warning");
            return;
        }

        if (!formData1?.Total_Amt) {
            showSideAlert("Vehicle Basic Price(Excluding GST) is not null ", "warning");
            return;
        }
        if (!formData1?.Stat_Code) {
            showSideAlert(" State is not null ", "warning");
            return;
        }

        if (!formData1?.Dlv_Challan_Date) {
            showSideAlert("Please fill Delivery Challan Date", "warning");
            return;
        }


        try {

            if (!formData1?.Total_Amt) {
                return toast({
                    title: 'Total Amount Is Null !! Please Enter Valid Total Amount',
                    variant: 'destructive',
                });
            }

            const Enq_StatValue = 4;

            setFormData1((prevData) => ({
                ...prevData,
                invoice_No: formData1?.invoice_No ? formData1?.invoice_No : (formData1?.PreInvoice_No || maxPreInvoiceNo)
            }));
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/PrePrintData`,
                {
                    UTD: EnqTranId,
                    multi_loc: user?.branch,
                    Enq_id: formData1.Enq_id,
                    Enq_Stat: Enq_StatValue,
                    user_code: user?.id,
                    invoice_No: formData1?.invoice_No ? formData1?.invoice_No : (formData1?.PreInvoice_No || maxPreInvoiceNo),
                    formData1
                },
                {
                    headers: { compcode: user?.Comp_Code },
                }
            );

            console.log(result.data, "Print pre invoice Data");
            if (result?.data?.Result) {
                setMstData({ ...result.data.Result });

            }

            fetchgetPrintData1()
            await fetchgetPrintData(EnqTranId);

        } catch (error: any) {
            console.log(error?.response?.data?.message, "error in Printdata");
            toast({
                title: error?.response?.data?.message || 'Upload failed',
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };









    const InvoicePrintdata = async () => {
        const gstNo = formData1?.GST_No;

        console.log(gstNo, "gstNo")


        const requiredFields = [
            { key: 'Gst_Perc', label: 'GST %' },
            { key: 'Invoice_Date', label: 'Invoice Date' },
            { key: 'HSN_No', label: 'HSN NO' },
            { key: 'Ledg_Add1', label: 'Permanent Address 1' },
            { key: 'Ledg_Add2', label: 'Permanent Address 2' },
            { key: 'Ledg_Add3', label: 'Permanent Address 3' },
            { key: 'Total_Amt', label: 'Vehicle Basic Price (Excluding GST)' },
            { key: 'Stat_Code', label: 'State' },
        ];
        for (const field of requiredFields) {
            if (!formData1?.[field.key]) {
                showSideAlert(`Please fill out the ${field.label}`, 'warning');
                return;
            }
        }

        if (gstNo && gstNo.length >= 15) {

            try {
                setIsLoading(true);
                const gstDetailsRes = await axios.post(
                    `https://erp.autovyn.com/backend/gstapi/GetGstDetails`,
                    { Gst_No: gstNo },
                    { headers: { 'Content-Type': 'application/json', compcode: user?.Comp_Code } }
                );

                const gst = gstDetailsRes?.data;
                console.log("GST Details:", gst);

                //                 // Show confirmation popup with fetched data
                const { value: userChoice } = await Swal.fire({
                    title: 'GST Details Found',
                    html: `
         <div style="text-align:left; font-size: 14px;">
           <b>Legal Name:</b> ${gst.lgnm} <br/>
           <b>GSTIN:</b> ${gst.gstin} <br/>
           <b>Status:</b> ${gst.sts} <br/>
           <b>Constitution:</b> ${gst.ctb} <br/>
           <b>Registration Date:</b> ${gst.rgdt} <br/>
           <b>Nature of Business:</b> ${gst?.pradr?.ntr} <br/>
           <b>Address:</b> ${gst?.pradr?.addr?.bno || ''}, ${gst?.pradr?.addr?.st || ''}, ${gst?.pradr?.addr?.loc || ''}, ${gst?.pradr?.addr?.dst || ''}, ${gst?.pradr?.addr?.stcd || ''} - ${gst?.pradr?.addr?.pncd || ''}
         </div>
       `,
                    icon: 'info',
                    showCancelButton: true,
                    confirmButtonText: 'Yes (Save Only)',
                    cancelButtonText: 'No (Save & Print)',
                    customClass: {
                        htmlContainer: 'swal-gst-html',
                    }
                });

                console.log(userChoice, "userChoice button ")
                saveAndPrint(userChoice)
                setIsLoading(false);

            } catch (err) {
                toast({
                    title: "Failed to fetch GST details",
                    description: err.message || "Check GST number and try again.",
                    variant: "destructive",

                });
                return;
            }
            finally {
                setIsLoading(false);
            }
        } else {
            // No GST Number provided
            await saveAndPrint();
        }
    };

    // Define saveAndPrint function
    const [Imagesshow, setImageshow] = useState("")
    const [BankQR, setBankQR] = useState("")
    const saveAndPrint = async (userChoice = null) => {
        try {
            const Enq_StatValue = 7;
            const invoiceNo = formData1?.invoice_No || formData1?.PreInvoice_No || maxPreInvoiceNo;

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/InvoicePrintData`,
                {
                    UTD: EnqTranId,
                    multi_loc: user?.branch,
                    Enq_id: formData1.Enq_id,
                    Enq_Stat: Enq_StatValue,
                    invoice_No: invoiceNo,
                    user_code: user?.id,
                    formData1,
                    print: userChoice
                },
                {
                    headers: { compcode: user?.Comp_Code },
                }
            );

            console.log(result, "ab check karo bahi")


            // setprintTriggerForCustomer(true);  // Trigger for Customer Invoice Print

            if (result?.data?.printFlag == false) {
                fetchgetPrintData1() // Fetch updated data after printing
                toast({ title: result?.data?.printMessage, variant: "default" });
                setIsFinalDisabled(true);
                setIsDisabledInvBtn(true)

            } else {
                fetchgetPrintData1()  // Fetch updated data after printing
                setprintTriggerForCustomer(true);
                setIsFinalDisabled(true);
                setIsDisabledInvBtn(true)
                setImageshow(result?.data?.QRImg)
                setBankQR(result?.data?.B2cQrBase64)
                console.log(result?.data?.QRImg, "QRImg from API");
            }


        } catch (error) {
            console.error("Error saving and printing:", error);
            toast({
                title: "Informetion",
                description: (error as any)?.response?.data?.Message ||
                    (error as any)?.Message || (error as any)?.data?.Message || "First make Delivery Challan, then print Tax Invoice.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };


    const componentRefBILLSALE = useRef();
    const PrintPreInvoice = useReactToPrint({
        content: () => componentRefBILLSALE.current,
        onAfterPrint: () => setPrintTrigger(false),
    });

    useEffect(() => {
        if (printTrigger) {
            PrintPreInvoice();
        }
    }, [printTrigger]);



    const componentRefCUSTINVOCIE = useRef();
    const PrintCustInvoice = useReactToPrint({
        content: () => componentRefCUSTINVOCIE.current,
        onAfterPrint: () => setprintTriggerForCustomer(false),
    });

    useEffect(() => {
        if (printTriggerForCustomer) {
            PrintCustInvoice();
        }
    }, [printTriggerForCustomer]);



    const componentRefSALEINVOCIE = useRef();
    const PrintSaleInvoice = useReactToPrint({
        content: () => componentRefSALEINVOCIE.current,
        onAfterPrint: () => setprintTriggerForSale(false),
    });



    const handleCheckboxChange = () => {
        setIsChecked((prevChecked) => {
            const newCheckedState = !prevChecked;

            setFormData1((prevData) => ({
                ...prevData,
                Dlv_Add1: newCheckedState ? prevData.Ledg_Add1 : "",
                Dlv_Add2: newCheckedState ? prevData.Ledg_Add2 : "",
                Dlv_Add3: newCheckedState ? prevData.Ledg_Add3 : "",

            }));

            return newCheckedState;
        });
    };






    useEffect(() => {
        if (printTriggerForSale) {
            PrintSaleInvoice();
        }
    }, [printTriggerForSale])

    const CancelInvoiceData = async () => {
        // console.log(formData1?.Enq_id, "formData1?.Enq_id")
        try {
            const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/quotation/CancelInvoice`,
                {
                    UTD: EnqTranId,
                    loc_code: user?.branch,
                    user_code: user?.id,
                },
                {
                    headers: { compcode: user?.Comp_Code },
                })

            if (result.data.Message) {
                Swal.fire({
                    icon: "success",
                    title: "Cancel Done",
                    text: "Invoice Cancellation Successfully Done",
                });
            }

        } catch (error) {
            console.error("Error", error);
        }
    }
    const [state, setState] = useState([])
    const [Financier, setFinancier] = useState([])
    const [modelGroup, setModelGroup] = useState([])


    useEffect(() => {
        Dropdown()
        FetchMaxInvoiceNo()
    }, [])

    const Dropdown = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
                {
                    loc_code: user?.branch
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            // console.log(result, "setPaymentMode")

            setState(result.data.data.state)
            setFinancier(result.data.data.financer)
            setModelGroup(result.data.data.model_group)

        } catch (error) {
            console.error("Error", error);
        }
        finally {

        }
    };

    const FetchMaxInvoiceNo = async () => {

        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/maxIncoiceNo`,
                {
                    loc_code: user?.branch
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "maxIncoiceNo")
            const getMaxInvoiceNo = result.data.maxInvoiceNo
            const getMaxPreInvoiceNo = result.data.maxPreInvoiceNo
            setMaxInvoiceNo(getMaxInvoiceNo)
            setMaxPreInvoiceNo(getMaxPreInvoiceNo)

        } catch (error) {
            console.error("Error", error);
        }
        finally {

        }
    };
    const handleinput = (name, value) => {
        // console.log(name, "name", value, "value")
        const updatedData = {
            ...formData1,
            [name]: value
        };
        // add new code

        const Gst_Perc = parseFloat(name === 'Gst_Perc' ? value : updatedData.Gst_Perc) || 0;
        const Cess_Perc = parseFloat(name === 'Cess_Perc' ? value : updatedData.Cess_Perc) || 0;
        const Hst_Perc = Gst_Perc + Cess_Perc;

        const totalAmountWithTax = parseFloat(updatedData.Veh_Amt) || 0; // inclusive price

        // Calculate the base price (excluding GST + CESS)
        const baseAmount = Hst_Perc > 0
            ? (totalAmountWithTax / (100 + Hst_Perc)) * 100
            : totalAmountWithTax;

        console.log(baseAmount, "baseAmount")

        // Optional: Round to 2 decimal places
        const Total_Amt_vehicle = Math.round(baseAmount * 100) / 100;


        const totalDisc_AmtWithTax = parseFloat(updatedData.Disc_Amt) || 0;

        const baseDiscountAmount = Hst_Perc > 0
            ? (totalDisc_AmtWithTax / (100 + Hst_Perc)) * 100
            : totalDisc_AmtWithTax;

        const discAmt__vehicle = Math.round(baseDiscountAmount * 100) / 100;




        // end new code


        const assessableValue = Total_Amt_vehicle - discAmt__vehicle;
        // console.log(assessableValue, "assessableValue")

        if (assessableValue >= 0) {
            const branchCode = updatedData.branchLocation || user?.branch;
            const PlaceOrderCode = updatedData?.Stat_Code || user?.stateCode || branchCode;
            // console.log(branchCode, "branchCode", PlaceOrderCode, "PlaceOrderCode")
            let IGST = 0, CGST = 0, SGST = 0, CESS = 0, Total_Amount = 0;

            if (PlaceOrderCode == branchCode) {
                CGST = Math.trunc(((assessableValue * (Gst_Perc / 2)) / 100) * 100) / 100;
                SGST = Math.trunc(((assessableValue * (Gst_Perc / 2)) / 100) * 100) / 100;
            } else {
                IGST = Math.trunc(((assessableValue * Gst_Perc) / 100) * 100) / 100;
            }

            CESS = Math.trunc(((assessableValue * Cess_Perc) / 100) * 100) / 100;

            const Pre_Total_Amount = assessableValue + CESS + (IGST > 0 ? IGST : (CGST + SGST))
            let TCS_AMT = 0
            let Tcs_Perc = 0
            if (Pre_Total_Amount > 1000000) {
                Tcs_Perc = 1
                TCS_AMT = Pre_Total_Amount * 1 / 100
            }

            // ✅ Add TCS to final total
            Total_Amount = assessableValue + CESS + (IGST > 0 ? IGST : (CGST + SGST)) + TCS_AMT;

            updatedData.Total_Tax = (Gst_Perc + Cess_Perc).toFixed(2);
            updatedData.totalAssesble = assessableValue.toFixed(2);
            updatedData.CGST_Amt = CGST.toFixed(2);
            updatedData.SGST_Amt = SGST.toFixed(2);
            updatedData.IGST_Amt = IGST.toFixed(2);
            updatedData.Cess_Amt = CESS.toFixed(2);
            updatedData.Totl_Amt = Total_Amount.toFixed(2);
            updatedData.TCS_AMT = TCS_AMT.toFixed(2);
            updatedData.Tcs_Perc = Tcs_Perc;
            updatedData.Total_Amt_vehicle = Total_Amt_vehicle.toFixed(2);
            updatedData.discAmt__vehicle = discAmt__vehicle.toFixed(2);
        } else {
            updatedData.totalAssesble = 0;
            updatedData.Totl_Amt = 0;
        }

        setFormData1(prev => ({
            ...prev,
            ...updatedData
        }));
    };




    useEffect(() => {
        if (
            printTriggerForCustomer &&
            MstData &&
            Object.keys(MstData).length > 0
        ) {
            PrintCustInvoice(); // ReactToPrint call
            setprintTriggerForCustomer(false); // Reset trigger
        }
    }, [printTriggerForCustomer, MstData]);

    useEffect(() => {
        if (printTriggerForCustomer) {
            PrintCustInvoice(); // handles CustomerInvoice print
        }
    }, [printTriggerForCustomer]);

    useEffect(() => {
        if (printTrigger) {
            PrintPreInvoice(); // handles PreInvoice print
        }
    }, [printTrigger]);

    const handleback = () => {
        window.history.back();
    };


    const canEditDlvChallan = user?.role1.includes("13.4.1");
    const canEditInvoice = user?.role1.includes("13.4.2");



    return (
        <div className=" overflow-y-scroll py-1">
            <div>
                <div className="flex flex-col sm:flex-row items-end justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Invoice Details</h2>
                    <Button className="ml-auto mt-2 sm:mt-0" variant={"print"} onClick={handleback}>
                        Back
                    </Button>
                </div>
                {/* <button onClick={getratebymodelcode}>getratebymodelcode</button> */}
                <div className="grid grid-cols-12 gap-x-4">

                    <div className="col-span-6   shadow-md rounded-md  ">
                        {/* Invoice Information Section */}
                        <div className="relative border border-dark dark:border-white  rounded mt-4 ">
                            <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                                Invoice Information
                            </div>
                            <div className="grid grid-cols-12 gap-2 p-3 pt-4">


                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        height={"7"}
                                        // options={DropDownData?.InvoiceBranch}
                                        name="GODW_SEQ"
                                        title="Inovice Branch"
                                        value={formData1?.Allot_Branch}
                                        handleInputChange={handleinput}
                                        disabled

                                    />
                                </div>

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Invoice No."
                                        name="invoice_No"
                                        value={(formData1?.invoice_No ? formData1?.invoice_No : (formData1?.PreInvoice_No || maxPreInvoiceNo) || "")}
                                        handleInputChange={handleinput}
                                        disabled
                                        className={IsDisabled ? "font-bold" : "font-normal"}
                                    />
                                </div>

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Ainput
                                        type="date"
                                        title="Date"
                                        name="Invoice_Date"
                                        value={formData1?.INV_Date}
                                        handleInputChange={handleinput}
                                        disabled
                                    />
                                </div>




                                <div className="col-span-12 lg:col-span-6 md:col-span-6 sm:col-span-12">

                                    <Einput
                                        value={formData1?.Gst_Perc}
                                        title="GST %"
                                        name="Gst_Perc"
                                        handleInputChange={handleinput}
                                        disabled={!canEditInvoice && IsDisabledInvBtn}

                                    />


                                </div>
                                {/* <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">


                                    <Einput
                                        value={formData1?.Cess_Perc}
                                        title="CESS %"
                                        name="Cess_Perc"
                                        handleInputChange={handleinput}
                                        disabled={!canEditInvoice && IsDisabledInvBtn}

                                    />
                                </div> */}
                                <div className="col-span-12 lg:col-span-6 md:col-span-6 sm:col-span-12">

                                    <Einput
                                        value={formData1?.HSN_No}
                                        title="HSN NO"
                                        name="HSN_No"
                                        handleInputChange={handleinput}
                                        disabled={!canEditInvoice && IsDisabledInvBtn}

                                    />

                                </div>


                            </div>
                        </div>
                    </div>
                    <div className="col-span-6 shadow-md rounded-md ">
                        {/* Vehicle Details Section */}
                        <div className="relative border border-dark dark:border-white  rounded mt-4">
                            <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                                Vehicle Details
                            </div>
                            <div className="grid grid-cols-12 gap-2 p-3 pt-4">

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Eselect

                                        title={"Model group"}
                                        option={modelGroup}
                                        name={"Modl_Code"}
                                        initialValue={formData1.Modl_Code}
                                        handleInputChange={handleinput}
                                        disabled

                                    />
                                </div>

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        value={formData1.Allot_Modl_Code}
                                        title="Model variant"
                                        name="MODEL_INV"
                                        handleInputChange={handleinput}
                                        disabled

                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Color"
                                        name="Color"
                                        value={formData1.color_label}
                                        handleInputChange={handleinput}
                                        disabled
                                        className="font-bold"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-2 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Chassis"
                                        name="Alot_chas"
                                        value={formData1?.Alot_chas}
                                        handleInputChange={handleinput}
                                        disabled

                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-2 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Engine"
                                        name="ENG_Prefix"
                                        value={formData1?.Eng_No}
                                        handleInputChange={handleinput}
                                        disabled

                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="VIN Number"
                                        name="VIN_NO"
                                        value={formData1.VIN_NO}
                                        handleInputChange={handleinput}
                                        disabled
                                    />
                                </div>

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Eselect
                                        title="Financier"
                                        option={Financier}
                                        name="Fin_Code"
                                        initialValue={formData1.Fin_Code}
                                        handleInputChange={handleinput}
                                        disabled

                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Customer Information Section */}
                <div className="relative border border-dark dark:border-white rounded-md shadow-md mt-4">
                    <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                        Customer Information
                    </div>
                    <div className="grid grid-cols-12 gap-2 p-3 pt-4">
                        <div className="col-span-12 lg:col-span-6 md:col-span-4 sm:col-span-6">


                            <Einput
                                type="text"
                                title="Customer Name"
                                name="CustName"
                                value={formData1.Ledg_Name}
                                handleInputChange={handleinput}
                                disabled />
                        </div>

                        <div className="col-span-12 lg:col-span-6 md:col-span-4 sm:col-span-6">
                            <Eselect
                                title="Place of Supply"
                                option={state}
                                name={"Stat_Code"}
                                initialValue={formData1.Stat_Code}
                                handleInputChange={handleinput}
                                disabled

                            />
                        </div>

                        <div className="col-span-12 lg:col-span-4 md:col-span-12 sm:col-span-12">


                            <Einput
                                type="text"
                                title="Permanent Address 1"
                                name="Param_Address"
                                value={formData1.Ledg_Add1}
                                handleInputChange={handleinput}
                                disabled={!canEditInvoice && IsDisabledInvBtn}
                            />
                        </div>


                        <div className="col-span-12 lg:col-span-4 md:col-span-12 sm:col-span-12">

                            <Einput
                                type="text"
                                title="Permanent Address 2"
                                name="Ledg_Add2"
                                value={formData1.Ledg_Add2}
                                handleInputChange={handleinput}
                                disabled={!canEditInvoice && IsDisabledInvBtn}
                            />
                        </div>

                        <div className="col-span-12 lg:col-span-4 md:col-span-12 sm:col-span-12">

                            <Einput
                                type="text"
                                title="Permanent Address 3"
                                name="Ledg_Add3"
                                value={formData1.Ledg_Add3}
                                handleInputChange={handleinput}
                                disabled={!canEditInvoice && IsDisabledInvBtn}
                            />
                        </div>


                        <div className="col-span-12 lg:col-span-4 md:col-span-12 sm:col-span-12">


                            <Einput
                                type="text"
                                title="Delivery Address 1"
                                name="Dlv_Add1"
                                value={formData1.Dlv_Add1}
                                handleInputChange={handleinput}
                                disabled={!canEditInvoice && IsDisabledInvBtn}
                            />
                        </div>


                        <div className="col-span-12 lg:col-span-4 md:col-span-12 sm:col-span-12">
                            <Einput
                                type="text"
                                title="Delivery Address 2"
                                name="Dlv_Add2"
                                value={formData1?.Dlv_Add2}
                                handleInputChange={handleinput}
                                disabled={!canEditInvoice && IsDisabledInvBtn}
                            />
                        </div>

                        <div className="col-span-12 lg:col-span-3 md:col-span-12 sm:col-span-12">
                            <Einput
                                type="text"
                                title="Delivery Address 3"
                                name="Dlv_Add3"
                                value={formData1?.Dlv_Add3}
                                handleInputChange={handleinput}
                                disabled={!canEditInvoice && IsDisabledInvBtn}
                            />
                        </div>
                        <div className="col-span-12 lg:col-span-1 md:col-span-12 sm:col-span-12 flex justify-satrt items-center">
                            <Acheckbox
                                name={"CopytoCurrentAddress"}
                                handleInputChange={handleCheckboxChange}
                                label={"Copy From Permanent Address"}
                                value={isChecked}
                                disabled={IsDisabled}
                            />
                        </div>
                    </div>
                </div>


            </div>

            <div className="grid grid-cols-12 gap-2 border p-1 mt-3 relative border border-dark dark:border-white rounded-md shadow-md mt-4 p-3">
                <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-5">
                    Discount + Cost Breakup
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Vehicle Basic Price(Excluding GST)"
                        name="Total_Amt"
                        value={formData1?.Total_Amt_vehicle ? Number(formData1.Total_Amt_vehicle).toFixed(2) : "0.00"}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold flex align-right"
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Discount"
                        name="Disc_Amt"
                        value={formData1?.discAmt__vehicle ? Number(formData1.discAmt__vehicle).toFixed(2) : "0.00"}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold flex align-right"
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Accessable Value"
                        name="Assessable_Value"
                        value={formData1.totalAssesble}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold flex align-right"
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="IGST"
                        name="IGST_Amt"
                        value={formData1?.IGST_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold flex align-right"
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="CGST"
                        name="CGST_Amt"
                        value={formData1?.CGST_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold flex align-right"
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="SGST"
                        name="SGST_Amt"
                        value={formData1?.SGST_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold flex align-right"
                    />
                </div>

                {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="CESS"
                        name="Cess_Amt"
                        value={formData1?.Cess_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold flex align-right"
                    />
                </div> */}


                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">

                    <div className="grid grid-cols-12 gap-x-2">
                        <div className="col-span-12 md:col-span-6">
                            <Einput
                                type="text"
                                title="TCS %"
                                name="Tcs_Perc"
                                value={formData1?.Tcs_Perc ?? 0}
                                handleInputChange={handleinput}
                                className="font-bold flex align-right"
                                disabled
                            />
                        </div>

                        <div className="col-span-12 md:col-span-6">
                            <Einput
                                type="text"
                                title="TCS"
                                name="TCS_AMT"
                                value={formData1?.TCS_AMT}
                                handleInputChange={handleinput}
                                className="font-bold flex align-right"
                                disabled
                            />
                        </div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Total Amount"
                        name="Totl_Amt"
                        value={formData1?.Totl_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold align-right"
                    />
                </div>
            </div>



            <div className="relative border border-dark dark:border-white rounded-md shadow-md mt-4">
                <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                    PrintOut Section
                </div>

                <div className="grid grid-cols-12 gap-2 p-3 pt-4">
                    <div className="col-span-12">
                        <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
                            <Ainput
                                    type="date"
                                    title="Delivery Challan Date"
                                    name="Dlv_Challan_Date"
                                    value={formData1.Dlv_Challan_Date}
                                    handleInputChange={handleinput}
                                    disabled={IsFinalDisabled || (!canEditDlvChallan && IsDisabled)}

                                />
                            </div>


                            <div className="col-span-12 sm:col-span-6 lg:col-span-3 mt-4 lg:mt-6">
                                <EButton
                                    className="flex justify-center w-full"
                                    variant={"update"}
                                    onClick={Printdata}
                                    disabled={IsFinalDisabled || (!canEditDlvChallan && IsDisabled)}
                                >
                                    Print Delivery Challan
                                </EButton>
                            </div>
                            <div className="col-span-12 lg:col-span-6 mt-4 lg:mt-5">
                                <ATextArea
                                    rows={1}
                                    className="w-full dark:bg-primary dark:bg-opacity-10"
                                    title=""
                                    name="Pre_Invoice_Dtl"
                                    value={formData1.Pre_Invoice_Dtl}
                                    handleInputChange={handleinput}
                                    disabled
                                />
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-6">
                        <div className="grid grid-cols-12 gap-x-4">
                            {/* <div className="col-span-12 sm:col-span-6">

                                <SelectSearch
                                    options={LastSecType}
                                    name="Invoice_Copy_Type"
                                    title=""
                                    selectedValue={formData1?.Invoice_Copy_Type}
                                    handleInputChange={handleinput}
                                    className={"h-7 -mt-5"}
                                />
                            </div> */}
                            <div className="col-span-12 sm:col-span-6">
                            <Ainput
                                    type="date"
                                    title="Invoice Date"
                                    name="Invoice_Date"
                                    value={formData1.Invoice_Date  }
                                    handleInputChange={handleinput}
                                    disabled={!canEditInvoice && IsDisabledInvBtn}

                                />
                            </div>
                            <div className="col-span-12 sm:col-span-6 mt-6 sm:mt-0 md:mt-6">
                                <EButton
                                    className="flex w-full justify-center"
                                    variant={"update"}
                                    onClick={InvoicePrintdata}
                                    disabled={!canEditInvoice && IsDisabledInvBtn}

                                >
                                    Print Invoice Copy
                                </EButton>
                            </div>


                        </div>
                    </div>

                    <div className="col-span-12 lg:col-span-6 mt-6 lg:mt-6">
                        <ATextArea
                            rows={1}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title=""
                            name="Invoice_Dtl"
                            value={formData1.Invoice_Dtl}
                            handleInputChange={handleinput}
                            disabled
                        />
                    </div>

                    {user?.role1.includes("13.1.8") && (
                        <>
                            <div className="col-span-12 lg:col-span-6">
                                <div className="grid grid-cols-12 gap-x-4">
                                    <div className="col-span-12 sm:col-span-6">
                                        <SelectSearch
                                            options={LastSecType}
                                            name="Invoice_Copy_Type"
                                            title=""
                                            selectedValue={formData1?.Invoice_Copy_Type}
                                            handleInputChange={handleinput}

                                        />
                                    </div>
                                    <div className="col-span-12 sm:col-span-6 mt-3 sm:mt-0 md:mt-3">
                                        <EButton
                                            className="flex w-full justify-center"
                                            variant={"print"}
                                            onClick={CancelInvoiceData}
                                        >
                                            Invoice Cancellation
                                        </EButton>
                                    </div>



                                    <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0 flex justify-start">
                                        <Echeckbox
                                            name=""
                                            label="Pre-printed Paper"
                                            value=""
                                            handleInputChange={handleinput}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="col-span-12 lg:col-span-6 mt-6 lg:mt-4">
                                <ATextArea
                                    rows={2}
                                    className="w-full dark:bg-primary dark:bg-opacity-10"
                                    title=""
                                    name="ddd"
                                    value={formData1.BhatiaInv?.ddd}
                                    handleInputChange={handleinput}
                                />
                            </div>

                        </>)}
                </div>
            </div>

            <div className="hidden print:block" ref={componentRefBILLSALE}>
                <PreInvoice data1={MstData} data2={InvoiceData} data3={formData1} data4={BankDetails} data5={TermsData} data6={Imagesshow} data7={BankQR} />
            </div>
            <div className="hidden print:block" ref={componentRefCUSTINVOCIE}>
                <CustomerInvoice data1={MstData} data2={InvoiceData} data3={formData1} data4={BankDetails} data5={TermsData} data6={Imagesshow} data7={BankQR} />
            </div>
            <HashloaderComponent isLoading={isLoading} />

        </div>

    )

}