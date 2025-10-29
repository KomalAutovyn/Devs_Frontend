

import React, { useEffect, useState } from "react";
import { IoMdCheckboxOutline } from "react-icons/io";
import { MdAddChart, MdClose } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { FaRegCopyright } from "react-icons/fa";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import Swal from "sweetalert2";
import { DatePicker } from "antd";

function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
        toast: true,
        position: "bottom-end",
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

const FinancialPostingTable = (updateen) => {
    const { formData, setFormData } = useFormData();
    const { formData1, setFormData1 } = useFormData1();
    const [result, setResult] = useState([])
    const { toast } = useToast();
    const headers = ["HEADER", "COST AMOUNT", "POST AMOUNT", "POST DATE", "POST", "Posting Ledger Account ", "REMARK"];
    const user = useCurrentUser();
    const initialData = [
        "Ins. Amount",
        "EW Amount",
        "CCP Amount",
        "MGA Amount",
        "RTO (Permanent)",
        "Choice No. Chrgs",
        "C/Off Charges",
        "RTO (Temp.)",
        "Facilitation Voucher",
        "Fastag Chrgs",
        "Nexa/Auto Card",
        "Parking Tax",
        "Credit Card Chrgs",
        "PAN Card Chrgs",
        "Teflon Chrgs",
        "Other Charges",
    ];

    const [tableData, setTableData] = useState(
        () =>
            formData.FinancialPosting?.length > 0
                ? formData.FinancialPosting
                : initialData.map((header) => ({
                    header,
                    icmAmt: "",
                    postAmt: "",
                    postDate: "",
                }))
    );

    // useEffect(() => {
    //     if (!formData.IcmDtl) return;

    //     setTableData((prevTableData) =>
    //         prevTableData.map((row) => {
    //             switch (row.header) {
    //                 case "Ins. Amount":
    //                     return { ...row, icmAmt: formData.IcmDtl?.Ins_Pric || "" };
    //                 case "EW Amount":
    //                     return { ...row, icmAmt: formData.IcmDtl?.EW_Pric || "" };
    //                 case "CCP Amount":
    //                     return { ...row, icmAmt: formData.IcmDtl?.PPC_Chrgs || "" };
    //                 case "MGA Amount":
    //                     return { ...row, icmAmt: formData.IcmDtl?.MGA_Pric || "" };
    //                 case "RTO (Permanent)":
    //                     return { ...row, icmAmt: formData.IcmDtl?.RTO_Pric || "" };
    //                 case "Choice No. Chrgs":
    //                     return { ...row, icmAmt: formData.IcmDtl?.Choice_No || "" };
    //                 case "C/Off Charges":
    //                     return { ...row, icmAmt: formData.IcmDtl?.RC_Card || "" };
    //                 case "RTO (Temp.)":
    //                     return { ...row, icmAmt: formData.IcmDtl?.RTO_Pric2 || "" };
    //                 case "Fastag Chrgs":
    //                     return { ...row, icmAmt: formData.IcmDtl?.FasTag || "" };
    //                 case "Nexa/Auto Card":
    //                     return { ...row, icmAmt: formData.IcmDtl?.Nexa_Card || "" };
    //                 case "Parking Tax":
    //                     return { ...row, icmAmt: formData.IcmDtl?.Parking_Tax || "" };
    //                 case "Credit Card Chrgs":
    //                     return { ...row, icmAmt: formData.IcmDtl?.Card_Charges || "" };
    //                 case "PAN Card Chrgs":
    //                     return { ...row, icmAmt: formData.IcmDtl?.PAN_Card || "" };
    //                 case "Teflon Chrgs":
    //                     return { ...row, icmAmt: formData.IcmDtl?.NonMGA_Chrgs || "" };
    //                 case "Other Charges":
    //                     return { ...row, icmAmt: formData.IcmDtl?.Seva_Oth || "" };
    //                 default:
    //                     return row;
    //             }
    //         })
    //     );
    // }, [formData.IcmDtl]);


    const handlePostAmountChange = (index, value) => {
        console.log(index, "index", value, "value")
        const updatedTableData = tableData.map((row, rowIndex) =>
            rowIndex === index ? { ...row, postAmt: value } : row
        );
        setTableData(updatedTableData);
    };

    const handlePostDateChange = (index, value) => {
        const updatedTableData = tableData.map((row, rowIndex) =>

            rowIndex === index ? { ...row, postDate: value } : row

        );
        console.log(updatedTableData, "updatedTableData")
        setTableData(updatedTableData);
    };

    const handleSavePostRemark = (index, value) => {
        console.log(index, "index", value, "value")
        const updatedTableData = tableData.map((row, rowIndex) =>
            rowIndex === index ? { ...row, remark: value } : row
        );
        setTableData(updatedTableData);
    };



    useEffect(() => {
        if (formData1.tran_id) {
            Dropdown();
        }

    }, [formData1.tran_id]);

    const Dropdown = async () => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/GetCostOffersDataForFinancialCosting`,
                {
                    TRAN_ID: formData1.tran_id,
                    Loc_Code: user?.branch,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name, user_id: user?.id },
                }
            );
            setResult(result.data?.result[0] || [])

        } catch (error) {
            console.error("Error", error);
        }
    };


    useEffect(() => {
        if (!result) return;

        const apiData = result;
        const newTableData = [];

        for (let i = 1; i <= 15; i++) {
            const label = apiData[`Is_Add_On${i}_Label`];
            const seq = apiData[`Is_Add_On${i}`];
            const price = apiData[`Price${i}`];
            const postAmt = apiData[`Post_amt${i}`];
            const postDate = apiData[`Post_Date${i}`];
            const hasPosting = postAmt && postDate; // ✅ check if both exist\
            const Ledger_Name = apiData[`Ledger_Name${i}`];
            const remark = apiData[`remark${i}`];

            if (label) {
                newTableData.push({
                    header: label,                // ex: "RTO"
                    icmAmt: price || "",          // ex: "99538.00"
                    postAmt: postAmt || "",       // ex: null → ""
                    postDate: postDate || "",     // ex: null → ""
                    checked: hasPosting,          // ✅ checked if API has values
                    disabled: hasPosting,
                    seq: seq,      // ✅ disable if API has values
                    Ledger_Name: Ledger_Name,      // ✅ disable if API has values
                    remark: remark,      // ✅ disable if API has values
                })
            }
        }

        setTableData(newTableData);
    }, [result]);



    const handleCheckboxChange = async (index, seq_no) => {
        const fetchLedggetdata = await handlegetCheakedData(seq_no)
        let Ledger_Name1
        if (fetchLedggetdata?.Result) {
            Ledger_Name1 = fetchLedggetdata?.Result.ledg_name
        }
        setTableData((prev) =>
            prev.map((row, i) =>
                i === index
                    ? {
                        ...row,
                        checked: !row.checked,
                        postAmt: !row.checked ? row.icmAmt : "", // if checked → set to icmAmt, else clear
                        postDate: !row.checked
                            ? new Date().toISOString().split("T")[0]
                            : "",
                        Ledger_Name: !row.checked ? Ledger_Name1 : ''
                    }
                    : row
            )
        );


    };


    // const { Tran_Id,seq_no,loc_code,post_amt,post_date } = req.body;
    const handleSaveData = async (post_amt, post_date, seq_no, remark) => {
        try {
            console.log(post_date, post_amt, "postdate ")
            if (!post_date) {
                showSideAlert("Please select a Post Date", "warning");
                return;
            }

            // Check if post_date is greater than today
            const selectedDate = new Date(post_date);
            const today = new Date();
            selectedDate.setHours(0, 0, 0, 0);
            today.setHours(0, 0, 0, 0);
            console.log(selectedDate, "selectedDate", today, "today")
            if (selectedDate > today) {
                showSideAlert("Post Date cannot be greater than today", "warning");
                return;
            }

            if (!post_amt) {
                showSideAlert("Please Enter Post Amount  ",
                    "warning"
                );
                return
            }


            console.log(post_amt, post_date, seq_no, "post_amt, post_date, seq_no")
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/insertfinancialCostingData`,
                {
                    Tran_Id: formData1.tran_id,
                    loc_code: user?.branch,
                    post_amt,
                    post_date,
                    seq_no,
                    remark
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        name: user?.name,
                        user_id: user?.id,
                    },
                }
            );

            console.log(result.data, "result.data?")
            showSideAlert(
                result.data.Message || "Successfully  save finance costing data ",
                "success"
            );
            setTableData([]);
            await Dropdown()
        } catch (error) {
            console.error(" Error saving data:", error);
            showSideAlert(error?.response?.data.Message || "failed to delete finance costing data ",
                "warning"
            );
        }
    };





    // const { Tran_Id,seq_no,loc_code,post_amt,post_date } = req.body;
    const handleDeleteData = async (seq_no) => {
        try {
             if (!seq_no) {
                showSideAlert("Oops! Looks like this entry isn’t saved yet. Add it first to continue.", "warning");
                return;
            }
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/deleteFinancialCostingData`,
                {
                    Tran_Id: formData1.tran_id,
                    seq_no: seq_no,
                    loc_code: user?.branch,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name, user_id: user?.id },
                }
            );
            showSideAlert(
                result.data.Message || "Delete Financial Costing Amount Data",
                "success"
            );
            setTableData([]);
            await Dropdown()
        } catch (error) {
            showSideAlert(error?.response?.data.Message || "failed to delete finance costing data ",
                "warning"
            );
            console.error("Error", error);
        }
    };

    const handlegetCheakedData = async (seq_no) => {
        try {
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/quotation/getLedgDetailsBySeqNo`,
                {
                    Tran_Id: formData1.tran_id,
                    seq_no: seq_no,
                    loc_code: user?.branch,
                },
                {
                    headers: { compcode: user?.Comp_Code, name: user?.name, user_id: user?.id },
                }
            );

            return result?.data

        } catch (error) {

            console.error("Error", error);
        }
    };



    return (
         <div className="overflow-x-auto w-full p-2 h-[500px]">
            <table className="w-full border border-gray-300 text-sm table-auto">
                <thead className="bg-gray-100 sticky top-0 z-10">
                    <tr>
                        {headers.map((header, i) => (
                            <th
                                key={i}
                                className="border px-2 py-2 text-center text-xs uppercase font-semibold"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-b">
                            <td className="border px-2 py-2">{row.header}</td>
                            <td className="border px-2 py-2">
                                <input
                                    type="text"
                                    className="w-full h-10 text-center text-sm px-1"
                                    value={row.icmAmt}
                                    disabled
                                />
                            </td>
                            <td className="border px-2 py-2">
                                <input
                                    type="number"
                                    className="w-full h-10 text-center text-sm px-1"
                                    value={row.postAmt || ""}
                                    onChange={(e) => {
                                        const val = Number(e.target.value);
                                        const max = Number(row.icmAmt);
                                        if (val <= max) {
                                            handlePostAmountChange(rowIndex, val);
                                        } else {
                                            showSideAlert(
                                                "Cost Amount must be less than or equal to Post Amount",
                                                "warning"
                                            );
                                            handlePostAmountChange(rowIndex, max);
                                        }
                                    }}
                                    disabled={row.disabled}
                                />
                            </td>
                            <td className="border px-2 py-2">
                                <Ainput
                                    type="date"
                                    className="w-full h-10 px-1 -mt-2"
                                    name={`postDate-${rowIndex}`}
                                    value={row.postDate}
                                    handleInputChange={(name, value) => {
                                        handlePostDateChange(rowIndex, value);
                                    }}
                                    disabled={row.disabled}
                                />
                            </td>
                            <td className="border px-3 py-3 flex items-center justify-between space-x-1">
                                <input
                                    type="checkbox"
                                    className="h-6 w-6"
                                    checked={row.checked}
                                    disabled={row.disabled}
                                    onChange={() => handleCheckboxChange(rowIndex, row.seq)}
                                />
                                <button
                                    className="p-1"
                                    onClick={() =>
                                        handleSaveData(row.postAmt, row.postDate, row.seq, row.remark)
                                    }
                                    disabled={row.disabled || !row.checked}
                                >
                                    <MdAddChart size={25} />
                                </button>
                                <button
                                    className="p-1"
                                    onClick={() => handleDeleteData(row.seq)}
                                     disabled={!row.checked || (!row.disabled)}
                                >
                                    <MdClose size={25} color="red" />
                                </button>
                            </td>
                            <td className="border px-2 py-2">
                                <input
                                    type="text"
                                    className="w-full h-10 px-1 text-sm"
                                    value={row.Ledger_Name}
                                    readOnly
                                />
                            </td>
                            <td className="border px-2 py-2">
                                <input
                                    type="text"
                                    className="w-full h-10 px-1 text-sm"
                                    value={row.remark}
                                    onChange={(e) =>
                                        handleSavePostRemark(rowIndex, e.target.value)
                                    }
                                    readOnly={row.disabled}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default FinancialPostingTable;
