"use client"

import { useState, useEffect } from "react";
import { useFormData } from "./Context/FormDataContext";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";




export default function PartRequisitionSlip({ PartrData, }) {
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

    const { formData, setFormData } = useFormData();
    const [PartTableData, setPartTableData] = useState([
        {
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
        }
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const dropdownOptions = {
        P_W_F_A: [
            { value: "P", label: "P" },
            { value: "W", label: "W" },
            { value: "F", label: "F" },
            { value: "A", label: "A" },
        ],
    };

    const handleTableDataChange = (updatedData) => {
        setPartTableData(updatedData);
        setFormData(prev => ({
            ...prev,
            PartRequisitionSlip: updatedData
        }));
    };

    useEffect(() => {
        if (formData?.PartRequisitionSlip?.length) {
            const dataWithSerial = formData.PartRequisitionSlip.map((item, index) => ({
                ...item,
                SrNo: index + 1  // Add serial number
            }));
            setPartTableData(dataWithSerial);
        }
    }, [formData?.PartRequisitionSlip]);

    const FetchChassisDetails = async (Part_No: string, index: number) => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetPartByNo2`,
                { Item_Code: Part_No, Loc_Code: user?.branch },
                { headers: { compcode: user?.Comp_Code, name: user?.name } }
            );

            const responseData = result?.data?.data;
            console.log(responseData, "responseData")

            if (responseData) {
                const updatedTableData = [...PartTableData];
                updatedTableData[index] = {
                    ...updatedTableData[index],
                    Part_No: responseData.Item_Code,
                    Part_Rate: responseData.Part_Rate,
                    Part_Description: responseData.Part_Description,
                };

                handleTableDataChange(updatedTableData);
            }
        } catch (error) {
            setIsLoading(false);
            showSideAlert("Error fetching labour details", "error");
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (index: number, name: string, value: string) => {
        const updatedTableData = [...PartTableData];
        updatedTableData[index] = {
            ...updatedTableData[index],
            [name]: value
        };

        // If LabourCode changed, fetch details
        if (name == "Part_No" && value) {
            FetchChassisDetails(value, index);
        }
 

        handleTableDataChange(updatedTableData);
    };

    const addRow = () => {
        const newRow = {
            SrNo: PartTableData.length + 1,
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
        handleTableDataChange([...PartTableData, newRow]);
    };

    const removeRow = (index: number) => {
        const newData = PartTableData.filter((_, i) => i !== index)
            .map((item, idx) => ({
                ...item,
                SrNo: idx + 1  // Re-number remaining items
            }));
        handleTableDataChange(newData);
    };

    const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const { name, value } = e.target;
        let formattedValue = parseFloat(value).toFixed(2);
        handleInputChange(index, name, formattedValue);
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
                PartAmount: total.toFixed(2), // 2 decimal
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                PartAmount: "0.00",
            }));
        }
    }, [PartTableData, setFormData]);






    return (
        <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2 px-2 py-2">
            <div className="col-span-12 md:col-span-12 mt-1">
                <div className="">
                    <div className="overflow-x-auto">
                        <p className="uppercase text-sm font-bold">Part Entries</p>
                        <table className="min-w-full text-xs shadow-signUp rounded-lg">
                            <thead className="sticky top-0 h-6 bg-tansparent dark:bg-input rounded-lg text-black dark:text-white">
                                <tr>
                                    <th className="py-3 px-4 text-start border border-body-color">SNO.</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Part No</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Part Desc.</th>
                                    <th className="py-3 px-4 text-start border border-body-color">P/W/F/A</th>
                                    <th className="py-3 px-4 text-start border border-body-color">D.Qty</th>
                                    <th className="py-3 px-4 text-start border border-body-color">I.Qty</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Part Rate</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Amount</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Isu. Date</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Rtn Qty</th>
                                    <th className="py-3 px-4 text-start border border-body-color">MRP Price</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Add</th>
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
                                            <select
                                                name="Part_No"
                                                value={row.Part_No}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2  w-full"
                                            >
                                                <option value="">Select Part</option>
                                                {PartrData?.map((item) => (
                                                    <option key={item.value} value={item.value}>
                                                        {item.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <input
                                                type="text"
                                                name="Part_Description"
                                                value={row.Part_Description}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full"
                                                disabled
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
                                            />
                                        </td>


                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="I_Qty"
                                                value={row.I_Qty}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2  w-full "
                                            />
                                        </td>


                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Part_Rate"
                                                value={row.Part_Rate}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                onBlur={(e) => handlePriceBlur(e, index)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full  text-right"
                                                disabled
                                            />
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Part_Amount"
                                                value={row.Part_Amount}
                                                onBlur={(e) => handlePriceBlur(e, index)}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full text-right"
                                            />
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <input
                                                type="date"
                                                name="Isu_Date"
                                                value={row.Isu_Date}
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
                                            />
                                        </td>

                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="MRP_Price"
                                                value={row.MRP_Price}
                                                onBlur={(e) => handlePriceBlur(e, index)}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full text-right"
                                            />
                                        </td>

                                        {/* Add Button */}
                                        <td className="py-1 px-1 border">
                                            <Button
                                                type="button"
                                                onClick={addRow}
                                                variant={"update"}
                                                className="w-full h-8"
                                            >
                                                Add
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
        </div>
    );
}