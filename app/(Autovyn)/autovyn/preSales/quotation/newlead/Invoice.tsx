

"use clicent";
import Echeckbox from "@/components/atoms/ECheckbox";
import { EButton } from "@/components/atoms/Ebutton";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import ATextArea from "@/components/textArea";
import { useEffect, useRef, useState } from "react";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import SelectSearch from "@/components/atoms/Select";
import InventorySelect1New from "@/components/atoms/inventoryselect1New";
import InventorySelect1 from "@/components/atoms/inventoryselect1";
import { useReactToPrint } from "react-to-print";
// import PreInvoice from "./printpreinvoice";
// import CustomerInvoice from "./customerInvoiceprint";
// import SaleInvoice from "./saleinvoiceprint";
import Swal from "sweetalert2";

const Invoice = ({ DropDownData, UTD }) => {
    const user = useCurrentUser();
    const { formData1, setFormData1 } = useFormData1()
    const [IsDisabled, setIsDisabled] = useState(false);
    const [partyacoption, setPartyacoption] = useState([]);
    const [printTrigger, setPrintTrigger] = useState(false);
    const [printTriggerForCustomer, setprintTriggerForCustomer] = useState(false);
    const [printTriggerForSale, setprintTriggerForSale] = useState(false);
    const [selectedLedg, setSelectedLedg] = useState(null);
    const [MstData, setMstData] = useState([]);
    const [BhatiaData, setBhatiaData] = useState([]);
    const [MstDataForCust, setMstDataForCust] = useState([]);
    const [BhatiaDataForCust, setBhatiaDataForCust] = useState([]);
    const [MstDataForSale, setMstDataForSale] = useState([]);
    const [BhatiaDataForSale, setBhatiaDataForSale] = useState([]);

    // const handleinput = (name, value) => {
    //     setFormData1((prevData) => ({
    //         ...prevData,
    //         Created_by: user?.name,
    //         User_Id: user?.id,
    //         Loc_Code: user?.branch,
    //         // IcmMst: {
    //         //     ...prevData.IcmMst,
    //         //     [name]: value,
    //         // },
    //         // IcmDtl: {
    //         //     ...prevData.IcmDtl,
    //         //     [name]: value,
    //         // },
    //         BhatiaInv: {
    //             ...prevData.BhatiaInv,
    //             [name]: value,
    //         },
    //         // ExchVeh: {
    //         //     ...prevData.ExchVeh,
    //         //     [name]: value,
    //         // },
    //         // BHATIAEW: {
    //         //     ...prevData.BHATIAEW,
    //         //     [name]: value,
    //         // },
    //     }));
    // };

    const TaxiVeh = [
        { value: "No", label: "No" },
        { value: "Yes", label: "Yes" },
    ];

    const CustType = [
        { value: 0, label: "Individual Customer" },
        { value: 1, label: "CSD Customer" },
        { value: 2, label: "Handicap Customer" },
        { value: 3, label: "Ambulance" },
        { value: 4, label: "Taxi" },
    ];

    const LastSecType = [
        { value: 0, label: "Customer" },
        { value: 1, label: "RTO" },
        { value: 2, label: "Finance" },
    ];

    const GetSetLedgers = async (UTD) => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/icm/GetSetLedgersForInvoice`,
                { UTD: UTD },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                    },
                }
            );
            console.log(result.data, "hhhhhh");
            const itemValue = result.data.Result.Invoice_Cust_Code;
            const fetchedItems = await masterdataledgers(itemValue);
            console.log(fetchedItems, 'fetchedItems')
            const labels = fetchedItems?.map((item) => item.value);
            const selected = labels.find((item) => item == itemValue);
            console.log(selected, 'selected')
            if (selected) {
                setSelectedLedg(selected);
            }

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        if (UTD) {
            GetSetLedgers(UTD);
        }
    }, [UTD]);

    const InvoiceDataFromIcm = async () => {
        const result = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/icm/InvoiceDataFromIcm`,
            {
                GODW_SEQ: formData.BhatiaInv?.GODW_SEQ,
                UTD: UTD,
            },
            {
                headers: {
                    compcode: user?.Comp_Code,
                },
            }
        );

        console.log(result.data, "aaaaaa");

        if (result.data.InvNo.Next_Invoice_No) {
            const Gst_Perc = result.data.GST_TOTAL;
            const Cess_Perc = result.data.CESS_TOTAL;
            const MRP_Price = formData.IcmDtl?.MRP_Price || 0;
            const InvStateCode = result.data.InvPrefix?.State_Code || 0;
            const ResultStateCode = result.data.Result?.Stat_Code || 0;

            const Basic_Price = Number(
                ((MRP_Price / (Gst_Perc + Cess_Perc + 100)) * 100).toFixed(2)
            );

            // Extract discount values from API response and default to 0 if undefined
            const Cons_Disc = result.data.Result?.Con_Dis1 || 0;
            const MSSF_Disc = result.data.Result?.MSSF || 0;
            const Corp_Disc = result.data.Result?.Corp_Disc || 0;
            const Spl_Scheme_Disc = result.data.Result?.MSIL_Disc || 0;
            const Exch_Disc = result.data.Result?.Exch_Disc || 0;

            // Calculate Total Discount
            const Tot_Disc_Inv =
                Cons_Disc + MSSF_Disc + Corp_Disc + Spl_Scheme_Disc + Exch_Disc;

            const Access_Price = Basic_Price - Tot_Disc_Inv;

            let IGST = 0,
                CGST = 0,
                SGST = 0,
                CESS = 0,
                Total_Amount = 0;

            if (InvStateCode == ResultStateCode) {
                // Intra-state (CGST & SGST)
                CGST = Math.trunc(((Access_Price * (Gst_Perc / 2)) / 100) * 100) / 100;
                SGST = Math.trunc(((Access_Price * (Gst_Perc / 2)) / 100) * 100) / 100;
            } else {
                // Inter-state (IGST)
                IGST = Math.trunc(((Access_Price * Gst_Perc) / 100) * 100) / 100;
            }

            // CESS calculation
            CESS = Math.trunc(((Access_Price * Cess_Perc) / 100) * 100) / 100;

            // Total Amount Calculation
            Total_Amount = Access_Price + CESS + (IGST > 0 ? IGST : CGST + SGST);

            setFormData((prev) => ({
                ...prev,
                BhatiaInv: {
                    ...prev.BhatiaInv,
                    SALE_INV_PREFIX: result.data.InvPrefix.SALE_INV_PREFIX,
                    Invoice_No: result.data.InvNo.Next_Invoice_No,
                    MODEL_INV: result.data.Result.Veh_Code,
                    Modl_Desc: result.data.Result.Modl_Desc,
                    VIN_INV: result.data.Result.VIN,
                    Ledger_Name: result.data.Result.Ledger_Name,
                    Financier: result.data.Result.Financiar,
                    Color: result.data.Result.Modl_Grp,
                    Cust_Catg: String(result.data.Result.drpCustType),
                    Place_of_Supply: result.data.Result.Stat_Code,
                    Param_Address: result.data.Result.param_Adress,
                    Gst_Perc: result.data.GST_TOTAL,
                    Cess_Perc: result.data.CESS_TOTAL,
                    HSN_No: "87032291",
                    Basic_Price: Basic_Price,
                    Cons_Disc: result.data.Result.Con_Dis1,
                    MSSF_Disc: result.data.Result.MSSF,
                    Corp_Disc: result.data.Result.Corp_Disc,
                    Spl_Scheme_Disc: result.data.Result.MSIL_Disc,
                    Exch_Disc: result.data.Result.Exch_Disc,
                    Tot_Disc_Inv: Tot_Disc_Inv,
                    Assessable_Value: Access_Price,
                    IGST_Amt: IGST,
                    CGST_Amt: CGST,
                    SGST_Amt: SGST,
                    Cess_Amt: CESS,
                    Totl_Amt: Total_Amount,
                    Veh_Class: result.data.ModlData.Veh_Class,
                    Fuel_Type: result.data.ModlData.Fuel_Type,
                    Maker_Name: "MARUTI SUZUKI INDIA LIMITED",
                    Cyl_Cnt: result.data.ModlData.Cyl_Cnt,
                    Hp_Cc: result.data.ModlData.Hp_Cc,
                    Seat_Cap: result.data.ModlData.Seat_Cap,
                    Unld_Wt: result.data.ModlData.Unld_Wt,
                    Frnt_Axle: result.data.ModlData.Frnt_Axle,
                    Modl_GVW: result.data.ModlData.Modl_GVW,
                    Euro_Type: "BHARAT STAGE 6",
                    Body_Type: result.data.ModlData.Body_Type,
                },
            }));
            setIsDisabled(true);
        } else {
            const Gst_Perc = result.data.GST_TOTAL;
            const Cess_Perc = result.data.CESS_TOTAL;
            const MRP_Price = formData.IcmDtl?.MRP_Price || 0;
            const InvStateCode = result.data.InvPrefix?.State_Code || 0;
            const ResultStateCode = result.data.Result?.Stat_Code || 0;

            const Basic_Price = Number(
                ((MRP_Price / (Gst_Perc + Cess_Perc + 100)) * 100).toFixed(2)
            );

            // Extract discount values from API response and default to 0 if undefined
            const Cons_Disc = result.data.Result?.Con_Dis1 || 0;
            const MSSF_Disc = result.data.Result?.MSSF || 0;
            const Corp_Disc = result.data.Result?.Corp_Disc || 0;
            const Spl_Scheme_Disc = result.data.Result?.MSIL_Disc || 0;
            const Exch_Disc = result.data.Result?.Exch_Disc || 0;

            // Calculate Total Discount
            const Tot_Disc_Inv =
                Cons_Disc + MSSF_Disc + Corp_Disc + Spl_Scheme_Disc + Exch_Disc;

            const Access_Price = Basic_Price - Tot_Disc_Inv;

            let IGST = 0,
                CGST = 0,
                SGST = 0,
                CESS = 0,
                Total_Amount = 0;

            if (InvStateCode == ResultStateCode) {
                // Intra-state (CGST & SGST)
                CGST = Math.trunc(((Access_Price * (Gst_Perc / 2)) / 100) * 100) / 100;
                SGST = Math.trunc(((Access_Price * (Gst_Perc / 2)) / 100) * 100) / 100;
            } else {
                // Inter-state (IGST)
                IGST = Math.trunc(((Access_Price * Gst_Perc) / 100) * 100) / 100;
            }

            // CESS calculation
            CESS = Math.trunc(((Access_Price * Cess_Perc) / 100) * 100) / 100;

            // Total Amount Calculation
            Total_Amount = Access_Price + CESS + (IGST > 0 ? IGST : CGST + SGST);

            setFormData((prev) => ({
                ...prev,
                BhatiaInv: {
                    ...prev.BhatiaInv,
                    MODEL_INV: result.data.Result.Veh_Code,
                    Modl_Desc: result.data.Result.Modl_Desc,
                    VIN_INV: result.data.Result.VIN,
                    Ledger_Name: result.data.Result.Ledg_name,
                    Financier: result.data.Result.Financiar,
                    Color: result.data.Result.Modl_Grp,
                    Cust_Catg: String(result.data.Result.drpCustType),
                    Place_of_Supply: result.data.Result.Stat_Code,
                    Param_Address: result.data.Result.param_Adress,
                    Gst_Perc: result.data.GST_TOTAL,
                    Cess_Perc: result.data.CESS_TOTAL,
                    HSN_No: "87032291",
                    Basic_Price: Basic_Price,
                    Cons_Disc: result.data.Result.Con_Dis1,
                    MSSF_Disc: result.data.Result.MSSF,
                    Corp_Disc: result.data.Result.Corp_Disc,
                    Spl_Scheme_Disc: result.data.Result.MSIL_Disc,
                    Exch_Disc: result.data.Result.Exch_Disc,
                    Tot_Disc_Inv: Tot_Disc_Inv,
                    Assessable_Value: Access_Price,
                    IGST_Amt: IGST,
                    CGST_Amt: CGST,
                    SGST_Amt: SGST,
                    Cess_Amt: CESS,
                    Totl_Amt: Total_Amount,
                    Veh_Class: result.data.ModlData.Veh_Class,
                    Fuel_Type: result.data.ModlData.Fuel_Type,
                    Maker_Name: "MARUTI SUZUKI INDIA LIMITED",
                    Cyl_Cnt: result.data.ModlData.Cyl_Cnt,
                    Hp_Cc: result.data.ModlData.Hp_Cc,
                    Seat_Cap: result.data.ModlData.Seat_Cap,
                    Unld_Wt: result.data.ModlData.Unld_Wt,
                    Frnt_Axle: result.data.ModlData.Frnt_Axle,
                    Modl_GVW: result.data.ModlData.Modl_GVW,
                    Euro_Type: "BHARAT STAGE 6",
                    Body_Type: result.data.ModlData.Body_Type,

                },
            }));

            console.log(formData.IcmDtl?.MRP_Price, "formData.IcmDtl?.MRP_Price");
            setIsDisabled(false);
        }
    };

    useEffect(() => {
        if (formData1.BhatiaInv?.GODW_SEQ) {
            InvoiceDataFromIcm();
        }
    }, [formData1.BhatiaInv?.GODW_SEQ]);

    useEffect(() => {
        setFormData1((prevData) => ({
            ...prevData,
            BhatiaInv: {
                ...prevData.BhatiaInv,
                Invoice_Date:
                    prevData.BhatiaInv?.Invoice_Date ||
                    new Date().toISOString().split("T")[0],
            },
        }));
    }, []);

    const masterdataledgers = async (inputValue) => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/icm/findMastersLedgerForInvoice`,
                {
                    search: inputValue,
                    Loc_Code: user?.branch,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                    },
                }
            );
            return result.data.LedgerNames;
        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };

    const Printdata = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/icm/PrePrintData`,
                {
                    UTD: UTD,
                    multi_loc: user?.branch,
                },
                {
                    headers: { compcode: user?.Comp_Code },
                }
            );
            console.log(result.data, "alaaa");
            setMstData(result.data.Result);
            setBhatiaData(result.data.BhatiaData);
            setPrintTrigger(true);
        } catch (error) {
            console.error("Error fetching sequence number:", error);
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

    const PrintCustomerInvoicedata = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/icm/CustInvoicePrintData`,
                {
                    UTD: UTD,
                    multi_loc: user?.branch,
                },
                {
                    headers: { compcode: user?.Comp_Code },
                }
            );
            console.log(result.data, "alaaa");
            setMstDataForCust(result.data.Result);
            setBhatiaDataForCust(result.data.BhatiaData);
            setprintTriggerForCustomer(true);
        } catch (error) {
            console.error("Error fetching sequence number:", error);
        }
    };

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

    const PrintSaleedata = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/icm/SaleInvoicePrintData`,
                {
                    UTD: UTD,
                    multi_loc: user?.branch,
                },
                {
                    headers: { compcode: user?.Comp_Code },
                }
            );
            console.log(result.data, "alaaa");
            setMstDataForSale(result.data.Result);
            setBhatiaDataForSale(result.data.BhatiaData);
            setprintTriggerForSale(true);
        } catch (error) {
            console.error("Error fetching sequence number:", error);
        }
    };

    const componentRefSALEINVOCIE = useRef();
    const PrintSaleInvoice = useReactToPrint({
        content: () => componentRefSALEINVOCIE.current,
        onAfterPrint: () => setprintTriggerForSale(false),
    });

    useEffect(() => {
        if (printTriggerForSale) {
            PrintSaleInvoice();
        }
    }, [printTriggerForSale]);

    const CancelInvoiceData = async () => {
        try {
            const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/icm/CancelInvoice`,
                {
                    UTD: UTD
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

        } catch {

        }
    }






    const [state, setState] = useState([])
    const [Financier, setFinancier] = useState([])
    const [modelGroup, setModelGroup] = useState([])


    useEffect(() => {
        Dropdown()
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

            console.log(result, "setPaymentMode")

            setState(result.data.data.state)
            setFinancier(result.data.data.financer)
            setModelGroup(result.data.data.model_group)

        } catch (error) {
            console.error("Error", error);
        }
        finally {

        }
    };





    const getratebymodelcode = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getratebymodelcode`,
                {
                    loc_code: user?.branch,
                    userLocation:formData1?.Stat_Code

                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name },
                }
            );

            console.log(result, "getratebymodelcode")
             



        } catch (error) {
            console.error("Error", error);
        }
        finally {

        }
    };


    const handleinput = (name, value) => {
        setFormData1((prevRow) => ({
            ...prevRow,
            [name]: value
        }));

    }








    return (
        <div className="h-[450px] overflow-y-scroll py-2">
            <div>
                <button onClick={getratebymodelcode}>getratebymodelcode</button>
                <div className="grid grid-cols-12 gap-x-4">
                    <div className="col-span-6   shadow-md rounded-md  ">
                        {/* Invoice Information Section */}
                        <div className="relative border border-dark dark:border-white  rounded mt-4 bg-[#d8e3f1]">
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

                                    />
                                </div>

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Invoice No."
                                        name="Invoice_No"
                                        value={formData1.Enq_No}
                                        handleInputChange={handleinput}
                                        disabled={IsDisabled}
                                        className={IsDisabled ? "font-bold" : "font-normal"}
                                    />
                                </div>

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="date"
                                        title="Date"
                                        name="Invoice_Date"
                                        value={formData1.enquiry_date}
                                        handleInputChange={handleinput}
                                    />
                                </div>

                                {/* <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Veh. Invoice Prefix"
                                        name="SALE_INV_PREFIX"
                                        value={formData1.BhatiaInv?.SALE_INV_PREFIX}
                                        handleInputChange={handleinput}
                                        disabled={IsDisabled}
                                        className={IsDisabled ? "font-bold" : "font-normal"}
                                    />
                                </div> */}

                                {/* <div className="col-span-12 lg:col-span-8 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Description."
                                        name="Modl_Desc"
                                        value={formData1.Modl_Var}
                                        handleInputChange={handleinput}
                                        disabled
                                        className="font-bold"
                                    />
                                </div> */}


                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="number"
                                        title="GST %"
                                        name="Gst_Perc"
                                        value={formData1.BhatiaInv?.Gst_Perc}
                                        handleInputChange={handleinput}

                                        className="font-bold"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="CESS %"
                                        name="Cess_Perc"
                                        value={formData1.BhatiaInv?.Cess_Perc}
                                        handleInputChange={handleinput}

                                        className="font-bold"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="HSN"
                                        name="HSN_No"
                                        value={formData1.BhatiaInv?.HSN_No}
                                        handleInputChange={handleinput}

                                        className="font-bold"
                                    />
                                </div>


                            </div>
                        </div>
                    </div>
                    <div className="col-span-6 shadow-md rounded-md ">
                        {/* Vehicle Details Section */}
                        <div className="relative border border-dark dark:border-white  rounded mt-4 bg-[#d8e3f1]">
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

                                    />
                                </div>

                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        value={formData1.Allot_Modl_Code}
                                        title="Model variant"
                                        name="MODEL_INV"
                                        handleInputChange={handleinput}

                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Color"
                                        name="Color"
                                        value={formData1.Allot_Modl_Color}
                                        handleInputChange={handleinput}

                                        className="font-bold"
                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Chassis"
                                        name="Alot_chas"
                                        value={formData1.Alot_chas}
                                        handleInputChange={handleinput}

                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Eselect
                                        title="Financier"
                                        option={Financier}
                                        name="Fin_Code"
                                        initialValue={formData1.Fin_Code}
                                        handleInputChange={handleinput}

                                    />
                                </div>
                                <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Engine"
                                        name="ENG_Prefix"
                                        value={formData1.Eng_No}
                                        handleInputChange={handleinput}
                                    />
                                </div>
                                {/* <div className="col-span-12 lg:col-span-6 md:col-span-4 sm:col-span-6 mt-4">
                                    <Einput
                                        type="text"
                                        title=""
                                        name="Engn_No"
                                        value={formData1.Eng_No}
                                        handleInputChange={handleinput}
                                        
                                        className="font-bold"
                                    />
                                </div> */}


                                {/* <div className="col-span-12 lg:col-span-6 md:col-span-4 sm:col-span-6">
                                    <Einput
                                        type="text"
                                        title="Veh Regn No."
                                        name="TC_NUMBER."
                                        value={formData1.BhatiaInv?.TC_NUMBER}
                                        handleInputChange={handleinput}
                                    />
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>




                {/* Customer Information Section */}
                <div className="relative border border-dark dark:border-white rounded-md shadow-md mt-4 bg-[#d8e3f1]">
                    <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                        Customer Information
                    </div>
                    <div className="grid grid-cols-12 gap-2 p-3 pt-4">
                        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                            {/* <InventorySelect1
                                title={"Customer"}
                                name={"Invoice_Cust_Code"}
                                option={partyacoption}
                                handleInputChange={handleinput}
                                fetchOptions={masterdataledgers}
                                initialValue={formData1.BhatiaInv?.Invoice_Cust_Code}
                                selectedItem={selectedLedg}
                            /> */}

                            <Einput
                                type="text"
                                title="Customer Name"
                                name="CustName"
                                value={formData1.Ledg_Name}
                                handleInputChange={handleinput}
                            />
                        </div>
                        {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                            <SelectSearch
                                options={CustType}
                                name="Cust_Catg"
                                title="Customer Type"
                                selectedValue={formData1.BhatiaInv?.Cust_Catg}
                                handleInputChange={handleinput}
                                className={"h-7 -mt-3 font-bold"}
                                disabled
                            />
                        </div> */}
                        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                            <Eselect
                                title="Place of Supply"
                                option={state}
                                name={"Stat_Code"}
                                initialValue={formData1.Stat_Code}
                                handleInputChange={handleinput}

                            />
                        </div>
                        {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                            <Einput
                                type="text"
                                title="SR Num (In Case CSD Cust)"
                                name="SR_NUM"
                                value={formData1.BhatiaInv?.SR_NUM}
                                handleInputChange={handleinput}
                            />
                        </div> */}
                        <div className="col-span-12 lg:col-span-3 md:col-span-12 sm:col-span-12">
                            {/* <ATextArea
                                rows={2}
                                className="w-full dark:bg-primary dark:bg-opacity-10"
                                title="Parmanent Address"
                                name="Param_Address"
                                value={formData1.BhatiaInv?.Param_Address}
                                handleInputChange={handleinput}
                            /> */}

                            <Einput
                                type="text"
                                title="Parmanent Address 1"
                                name="Param_Address"
                                value={formData1.BhatiaInv?.Param_Address}
                                handleInputChange={handleinput}
                            />
                        </div>


                        <div className="col-span-12 lg:col-span-3 md:col-span-12 sm:col-span-12">

                            <Einput
                                type="text"
                                title="Parmanent Address 2"
                                name="Param_Address2"
                                value={formData1.BhatiaInv?.Param_Address2}
                                handleInputChange={handleinput}
                            />
                        </div>

                        <div className="col-span-12 lg:col-span-3 md:col-span-12 sm:col-span-12">

                            <Einput
                                type="text"
                                title="Parmanent Address 3"
                                name="Param_Address2"
                                value={formData1.BhatiaInv?.Param_Address3}
                                handleInputChange={handleinput}
                            />
                        </div>


                        <div className="col-span-12 lg:col-span-3 md:col-span-12 sm:col-span-12">
                            {/* <ATextArea
                                rows={2}
                                className="w-full dark:bg-primary dark:bg-opacity-10"
                                title="Delivery Address"
                                name="Temp_Address"
                                value={formData1.BhatiaInv?.Temp_Address}
                                handleInputChange={handleinput}
                            /> */}

                            <Einput
                                type="text"
                                title="Delivery Address 1"
                                name="Temp_Address"
                                value={formData1.BhatiaInv?.Temp_Address}
                                handleInputChange={handleinput}
                            />
                        </div>


                        <div className="col-span-12 lg:col-span-3 md:col-span-12 sm:col-span-12">
                            <Einput
                                type="text"
                                title="Delivery Address 2"
                                name="Temp_Address2"
                                value={formData1.BhatiaInv?.Temp_Address2}
                                handleInputChange={handleinput}
                            />
                        </div>

                        <div className="col-span-12 lg:col-span-3 md:col-span-12 sm:col-span-12">
                            <Einput
                                type="text"
                                title="Delivery Address 3"
                                name="Temp_Address2"
                                value={formData1.BhatiaInv?.Temp_Address3}
                                handleInputChange={handleinput}
                            />
                        </div>
                    </div>
                </div>

                {/* Additional Information Section */}
                {/* <div className="relative border border-dark dark:border-white rounded mt-4">
                    <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
                        Additional Information
                    </div>
                    <div className="grid grid-cols-12 gap-2 p-3 pt-4">
                        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                            <Einput
                                type="text"
                                title="DHI Certificate No"
                                name="DHI_No"
                                value={formData1.BhatiaInv?.DHI_No}
                                handleInputChange={handleinput}
                            />
                        </div>
                        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                            <Einput
                                type="date"
                                title="DHI Certificate Date"
                                name="DHI_Date"
                                value={formData1.BhatiaInv?.DHI_Date}
                                handleInputChange={handleinput}
                            />
                        </div>
                        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                            <Eselect
                                title="Taxi Vehicle"
                                option={TaxiVeh}
                                name="Taxi_Veh"
                                initialValue={formData1.BhatiaInv?.Taxi_Veh}
                                handleInputChange={handleinput}
                            />
                        </div>
                    </div>
                </div> */}
            </div>

            <div className="grid grid-cols-12 gap-2 border p-1 mt-3 bg-[#d8e3f1]">
                <div className="col-span-12 ">
                    <p className="uppercase font-mono">Discount + Cost Breakup</p>
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Vehicle Basic Price(Excluding GST)"
                        name="Basic_Price"
                        value={formData1.BhatiaInv?.Basic_Price}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>

                {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Consumer Discount"
                        name="Cons_Disc"
                        value={formData1.BhatiaInv?.Cons_Disc}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div> */}
                {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="MSSF Offer"
                        name="MSSF_Disc"
                        value={formData1.BhatiaInv?.MSSF_Disc}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div> */}

                {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Corp Offer"
                        name="Corp_Disc"
                        value={formData1.BhatiaInv?.Corp_Disc}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div> */}
                {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Spl Scheme Discount"
                        name="Spl_Scheme_Disc"
                        value={formData1.BhatiaInv?.Spl_Scheme_Disc}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div> */}

                {/* <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Exch. offer"
                        name="Exch_Disc"
                        value={formData1.BhatiaInv?.Exch_Disc}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div> */}

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Discount"
                        name="Tot_Disc_Inv"
                        value={formData1.BhatiaInv?.Tot_Disc_Inv}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Assessable Value"
                        name="Assessable_Value"
                        value={formData1.BhatiaInv?.Assessable_Value}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="CGST"
                        name="CGST_Amt"
                        value={formData1.BhatiaInv?.CGST_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="SGST"
                        name="SGST_Amt"
                        value={formData1.BhatiaInv?.SGST_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="IGST"
                        name="IGST_Amt"
                        value={formData1.BhatiaInv?.IGST_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="CESS"
                        name="Cess_Amt"
                        value={formData1.BhatiaInv?.Cess_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="TCS"
                        name="TCS_AMT"
                        value={formData1.BhatiaInv?.TCS_AMT}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Total Amount"
                        name="Totl_Amt"
                        value={formData1.BhatiaInv?.Totl_Amt}
                        handleInputChange={handleinput}
                        disabled
                        className="font-bold"
                    />
                </div>
            </div>

            {/* <div className="grid grid-cols-12 gap-2 border p-1 mt-2">
                <div className="col-span-12 ">
                    <p className="uppercase font-mono">form-21 parameter</p>
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Class of Vehicle"
                        name="Veh_Class"
                        value={formData1.BhatiaInv?.Veh_Class}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Fuel Used"
                        name="Fuel_Type"
                        value={formData1.BhatiaInv?.Fuel_Type}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Maker's Name"
                        name="Maker_Name"
                        value={formData1.BhatiaInv?.Maker_Name}
                        handleInputChange={handleinput}
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="No. of Cylinders"
                        name="Cyl_Cnt"
                        value={formData1.BhatiaInv?.Cyl_Cnt}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Horse Power/Cubic Capacity"
                        name="HP_CC"
                        value={formData1.BhatiaInv?.HP_CC}
                        handleInputChange={handleinput}
                    />
                </div>
                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Seating Capacity"
                        name="Seat_Cap"
                        value={formData1.BhatiaInv?.Seat_Cap}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Month & year of Manufacturer"
                        name="Mfg_Year"
                        value={formData1.BhatiaInv?.Mfg_Year}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Unladen Weight"
                        name="Unld_Wt"
                        value={formData1.BhatiaInv?.Unld_Wt}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Maximum Axle Weight"
                        name="Frnt_Axle"
                        value={formData1.BhatiaInv?.Frnt_Axle}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="number"
                        title="Gross Veh. Weight"
                        name="Modl_GVW"
                        value={formData1.BhatiaInv?.Modl_GVW}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Emmission Noms"
                        name="Euro_Type"
                        value={formData1.BhatiaInv?.Euro_Type}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                    <Einput
                        type="text"
                        title="Type Of Body"
                        name="Body_Type"
                        value={formData1.BhatiaInv?.Body_Type}
                        handleInputChange={handleinput}
                    />
                </div>
            </div> */}

            <div className="grid grid-cols-12 gap-2 border p-1 mt-3 bg-[#d8e3f1]">
                <div className="col-span-12">
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-12 sm:col-span-6 lg:col-span-3">
                            <Einput
                                type="date"
                                title="date"
                                name="PI_Date"
                                value={formData1.BhatiaInv?.PI_Date}
                                handleInputChange={handleinput}
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-6 lg:col-span-3 mt-4 lg:mt-6">
                            <EButton
                                className="flex justify-center w-full"
                                variant={"update"}
                                onClick={Printdata}
                            >
                                Print Pre Invoice
                            </EButton>
                        </div>
                        <div className="col-span-12 lg:col-span-6 mt-4 lg:mt-5">
                            <ATextArea
                                rows={1}
                                className="w-full dark:bg-primary dark:bg-opacity-10"
                                title=""
                                name="Pre_Inv_Dtl"
                                value={formData1.BhatiaInv?.Pre_Inv_Dtl}
                                handleInputChange={handleinput}
                            />
                        </div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-6">
                    <div className="grid grid-cols-12 gap-x-4">
                        <div className="col-span-12 sm:col-span-6">

                            <SelectSearch
                                options={LastSecType}
                                name="Taxi_Vehicle"
                                title=""
                                selectedValue={formData1.BhatiaInv?.Taxi_Vehicle}
                                handleInputChange={handleinput}
                                className={"h-7 -mt-5"}
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0 md:mt-2">
                            <EButton
                                className="flex w-full justify-center"
                                variant={"update"}
                                onClick={PrintCustomerInvoicedata}
                            >
                                Print Invoice Copy
                            </EButton>
                        </div>
                        <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0 flex justify-center">
                            <Echeckbox
                                name=""
                                label="Pre-printed Paper"
                                value=""
                                handleInputChange={handleinput}
                            />
                        </div>
                        <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0">
                            <EButton
                                className="flex w-full justify-center"
                                variant={"update"}
                                onClick={PrintSaleedata}
                            >
                                Sale Certificate
                            </EButton>
                        </div>
                    </div>
                </div>

                <div className="col-span-12 lg:col-span-6 mt-4 lg:mt-0">
                    <ATextArea
                        rows={3}
                        className="w-full dark:bg-primary dark:bg-opacity-10"
                        title=""
                        name="Inv_Dtl"
                        value={formData1.BhatiaInv?.Inv_Dtl}
                        handleInputChange={handleinput}
                    />
                </div>

                <div className="col-span-12 mt-4">
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-12 sm:col-span-6">
                            <div className="grid grid-cols-12">
                                <div className="col-span-12 sm:col-span-6 "></div>
                                <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0">
                                    <EButton
                                        className="flex w-full justify-center"
                                        variant={"print"}
                                        onClick={CancelInvoiceData}
                                    >
                                        Invoice Cancellation
                                    </EButton>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0">
                            <ATextArea
                                rows={2}
                                className="w-full dark:bg-primary dark:bg-opacity-10"
                                title=""
                                name="ddd"
                                value={formData1.BhatiaInv?.ddd}
                                handleInputChange={handleinput}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* <div className="hidden print:block" ref={componentRefBILLSALE}>
        <PreInvoice data1={MstData} data2={BhatiaData} />
      </div>
      <div className="hidden print:block" ref={componentRefCUSTINVOCIE}>
        <CustomerInvoice data1={MstDataForCust} data2={BhatiaDataForCust} />
      </div>
      <div className="hidden print:block" ref={componentRefSALEINVOCIE}>
        <SaleInvoice data1={MstDataForSale} data2={BhatiaDataForSale} />
      </div> */}
        </div>
    );
};
export default Invoice;

