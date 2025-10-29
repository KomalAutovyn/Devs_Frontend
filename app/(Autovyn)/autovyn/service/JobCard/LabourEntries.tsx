"use client"

import { useState, useEffect } from "react";
import { useFormData } from "./Context/FormDataContext";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";
import InventorySelect1 from "./inventorySelect";


export function calculateAmountTotal(tableData) {
    const total = tableData.reduce((sum, row) => {
        const amount = parseFloat(row.Amount) || 0;
        return sum + amount;
    }, 0);

    console.log("Total Amount:", total.toFixed(2));
    return total;
}


export default function LabourEntries({ LabourData, MachanicName, LabourDesc }) {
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
    const [tableData, setTableData] = useState([
        {

            SrNo: 1,
            Labr_Code: "",
            LabourDesc: "",
            P_W_F_A: "P",
            MachanicName: "",
            Time: 0,
            Rate: 0,
            Amount: 0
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
        setTableData(updatedData);
        setFormData(prev => ({
            ...prev,
            LabourEntries: updatedData
        }));
    };

    useEffect(() => {
        if (formData?.LabourEntries?.length) {
            setTableData(formData.LabourEntries);
        }
    }, [formData?.LabourEntries]);



    const isLabourCodeDuplicate = (labrCode: string, currentIndex: number) => {
        return tableData.some((row, index) =>
            index !== currentIndex && row.Labr_Code === labrCode && labrCode !== ""
        );
    };

    // Check if Labour Description already exists in other rows
    const isLabourDescDuplicate = (labourDesc: string, currentIndex: number) => {
        return tableData.some((row, index) =>
            index !== currentIndex && row.LabourDesc === labourDesc && labourDesc !== ""
        );
    };





    const FetchChassisDetails = async (Labr_Code: string, LabourDesc: string, index: number) => {
        try {
            setIsLoading(true);
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Service/GetLabourByCode2`,
                {
                    Labr_Code: Labr_Code,
                    Loc_Code: user?.branch,
                    LabourDesc: LabourDesc
                },
                { headers: { compcode: user?.Comp_Code, name: user?.name } }
            );

            console.log(result, "FetchChassisDetails");
            const responseData = result?.data?.data;

            if (responseData) {

                const updatedTableData = [...tableData];
                updatedTableData[index] = {
                    ...updatedTableData[index],
                    Labr_Code: responseData?.Labr_Code ?? updatedTableData[index].Labr_Code,
                    LabourDesc: responseData?.labourName ?? updatedTableData[index].LabourDesc,
                    Time: responseData?.labourTime,
                    Rate: responseData?.purchaseRate,
                    Amount: responseData?.purchaseRate,
                };


                handleTableDataChange(updatedTableData);
                // setSelectedLebourData(responseData.labourCode || "");
                // setSelectedLabourDesc(responseData.labourName || "");
            }
        } catch (error) {
            setIsLoading(false);
            console.error("Error fetching labour details:", error);
            let errMessage = "Something went wrong while fetching labour details";

            if (axios.isAxiosError(error)) {

                if (error.response?.data?.message) {
                    errMessage = error.response.data.message;
                }
                else if (error.message) {
                    errMessage = error.message;
                }
            }
            else if (error instanceof Error) {
                errMessage = error.message;
            }

            // Show the error alert
            showSideAlert(errMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };






    const handleInputChange = (index: number, name: string, value: string) => {

        const updatedTableData = [...tableData];
        updatedTableData[index] = {
            ...updatedTableData[index],
            [name]: value
        };

        // If LabourCode changed, fetch details
        if (name == "Labr_Code" && value) {
            console.log(value, "Labr_Code")
            FetchChassisDetails(value, "", index);
        }

        if (name === "LabourDesc" && value) {
            console.log(value, "LabourDesc");
            FetchChassisDetails("", value, index);
        }


        // Calculate Amount if Time or Rate changes
        if (name === "Time" || name === "Rate") {
            const time = parseFloat(updatedTableData[index].Time) || 0;
            const rate = parseFloat(updatedTableData[index].Rate) || 0;
            updatedTableData[index].Amount = time * rate;
        }

        handleTableDataChange(updatedTableData);
    };


    const handleEselectChange = (name: string, value: string, index: number) => {
        if (name === "Labr_Code" && value) {
            if (isLabourCodeDuplicate(value, index)) {
                console.log("Duplicate detected:", value);
                showSideAlert("This Labr_Code already exists in the Labour Entry", "error");
                return;
            }
        }

        if (name === "LabourDesc" && value) {
            if (isLabourDescDuplicate(value, index)) {
                showSideAlert("This LabourDesc already exists in the Labour Entry", "error");
                return;
            }
        }
        handleInputChange(index, name, value);
    };



    const addRow = () => {
        const lastRow = tableData[tableData.length - 1];

        if (!lastRow.Labr_Code) {
            showSideAlert("Please select Labour Code before adding a new row", "error");
            return;
        }
        if (!lastRow.P_W_F_A) {
            showSideAlert("Please select P/W/F/A before adding a new row", "error");
            return;
        }

        const newRow = {
            SrNo: tableData.length + 1,
            Labr_Code: "",
            LabourDesc: "",
            P_W_F_A: "",
            MachanicName: "",
            Time: 0,
            Rate: 0,
            Amount: 0
        };
        handleTableDataChange([...tableData, newRow]);
    };


    const removeRow = (index: number) => {
        const newData = [...tableData];
        newData.splice(index, 1);
        handleTableDataChange(newData);
    };

    const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const { name, value } = e.target;
        let formattedValue = parseFloat(value).toFixed(2);
        handleInputChange(index, name, formattedValue);
    };



    useEffect(() => {
        if (tableData.length > 0) {
            const total = calculateAmountTotal(tableData);
            setFormData((prev) => ({
                ...prev,
                LabourAmount: total.toFixed(2),
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                LabourAmount: "0.00",
            }));
        }
    }, [tableData, setFormData]);





    const [GetLabourData, setLabourData] = useState([])
    const [GetLabourDesc, setLabourDesc] = useState([])
    const [selectedLabourData, setSelectedLebourData] = useState(null);
    const [selectedLebourDesc, setSelectedLabourDesc] = useState(null);


    const GetDropDataInLabour = async (searchText: string = "", type = "Labr_Code") => {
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

            console.log(result.data, "getPartDataAndDesc");

            const LabourData = (result.data.labour || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));

            const LabourDescData = (result.data?.labour1 || []).map((item: any) => ({
                label: item.label,
                value: String(item.value),
            }));



            setLabourData(LabourData);
            setLabourDesc(LabourDescData);

            return type === "Labr_Code" ? LabourData : LabourDescData;

        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };



    const refreshRow = (index) => {
        const emptyRow = {
            SrNo: index + 1,
            Labr_Code: "",
            LabourDesc: "",
            P_W_F_A: "",
            MachanicName: "",
            Time: "",
            Rate: "",
            Amount: "",
        };

        setTableData((prevData) => {
            const newData = [...prevData];
            newData[index] = emptyRow; // reset only that row
            return newData;
        });
    };








    return (
        <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2 px-2 py-2">
            <div className="col-span-12 md:col-span-12 mt-1  ">
                <div className="">
                    <div className="">
                        <p className="uppercase text-sm font-bold">Labour Entry</p>
                        <table className="min-w-full text-xs shadow-signUp rounded-lg  overflow-x-scroll">
                            <thead className=" h-6 bg-tansparent dark:bg-input rounded-lg text-black dark:text-white">
                                <tr>
                                    <th className="py-3 px-1 text-start border border-body-color">SNO.</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Labour Code</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Labour Desc.</th>
                                    <th className="py-3 px-4 text-start border border-body-color">P/W/F/A</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Mechanic Name</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Time</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Rate</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Amount</th>
                                    <th className="py-3 px-4 text-start border border-body-color">Add</th>
                                    {/* <th className="py-3 px-4 text-start border border-body-color">Remove</th> */}
                                    <th className="py-3 px-4 text-start border border-body-color">Refresh</th>

                                </tr>
                            </thead>
                            <tbody>
                                {/* {tableData.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="text-center ">
                                            <Button type="button" onClick={addRow} variant={"update"}>
                                                Add New Item
                                            </Button>
                                        </td>
                                    </tr>
                                )} */}
                                {tableData.map((row, index) => (
                                    <tr key={index} className="bg-white dark:bg-input border-t border-b border-body-color">
                                        {/* Labour Code */}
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

                                            <InventorySelect1
                                                title=""
                                                option={GetLabourData || []}
                                                name="Labr_Code"
                                                initialValue={row.Labr_Code}
                                                handleInputChange={(name, value) => handleEselectChange(name, value, index)}
                                                fetchOptions={(search) => GetDropDataInLabour(search, "Labr_Code")}
                                                selectedItem={row.Labr_Code}
                                            />

                                        </td>

                                        {/* Labour Description */}
                                        <td className="py-1 px-1 border">

                                            <InventorySelect1
                                                title=""
                                                option={GetLabourDesc || []}
                                                name="LabourDesc"
                                                initialValue={row.LabourDesc}
                                                handleInputChange={(name, value) => handleEselectChange(name, value, index)}
                                                fetchOptions={(search) => GetDropDataInLabour(search, "LabourDesc")}
                                                selectedItem={row.LabourDesc}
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

                                        {/* Mechanic Name */}
                                        <td className="py-1 px-1 border">

                                            <Eselect
                                                h={6}
                                                className="h-6"
                                                title=""
                                                option={MachanicName || []}
                                                name="MachanicName"
                                                initialValue={row.MachanicName}
                                                handleInputChange={(name, value) => handleEselectChange(name, value, index)}

                                            />
                                        </td>

                                        {/* Time */}
                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Time"
                                                value={row.Time}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                className="dark:bg-input bg-white h-8 px-2  w-full text-right"
                                            />
                                        </td>

                                        {/* Rate */}
                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Rate"
                                                value={row.Rate}
                                                onChange={(e) => handleInputChange(index, e.target.name, e.target.value)}
                                                onBlur={(e) => handlePriceBlur(e, index)}
                                                className="dark:bg-input bg-white h-8 px-2 w-full  text-right"
                                            />
                                        </td>

                                        {/* Amount */}
                                        <td className="py-1 px-1 border">
                                            <input
                                                type="number"
                                                name="Amount"
                                                value={row.Amount}
                                                readOnly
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

                                        <td className="py-1 px-1 border">
                                            <Button
                                                type="button"
                                                onClick={() => refreshRow(index)}
                                                variant={"print"}
                                                className="w-full h-8"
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
            <HashloaderComponent isLoading={isLoading} />
        </div>
    );
}