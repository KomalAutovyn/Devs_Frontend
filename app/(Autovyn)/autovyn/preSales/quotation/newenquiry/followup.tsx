"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import InventorySelect from "@/components/atoms/inventoryselect";
import { useEffect, useState } from "react";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import AButton from "@/components/atoms/Buttton";
import { Button } from "@/components/ui/button";

interface RowData1 {
    SNo: string;
    Export_Type: string;
    Cont_Mod: string;
    Meet_Date: string;
    Cust_Rep: string;
    Plan_date: string;
    Dse_Reg_Label: string;
}

export default function FollowUp({ dse, updateen }) {
    const user = useCurrentUser();
    const { formData1, setFormData1 } = useFormData1();
    const { formData, setFormData } = useFormData();

    function getCurrentDate(monthsBack = 0) {
        const today = new Date();
        today.setMonth(today.getMonth() - monthsBack);
        const year = today.getFullYear();
        let month: number | string = today.getMonth() + 1;
        let day: number | string = today.getDate();
        if (month < 10) {
            month = "0" + month;
        }
        if (day < 10) {
            day = "0" + day;
        }
        return `${year}-${month}-${day}`;
    }

    useEffect(() => {
        setCurrentRow((prevRow) => ({
            ...prevRow,
            Meet_Date: getCurrentDate(),
        }));
    }, []);
    const [selectedRowIndex, setSelectedRowIndex] = useState(-1);
    const [currentDate, setCurrentDate] = useState(getCurrentDate())
    const [currentRow, setCurrentRow] = useState({
        SNo: formData1?.rowdata?.length + 1,
        Dse_Reg: "",
        Cont_Mod: "",
        Meet_Date: currentDate,
        Cust_Rep: "",
        Plan_date: "",
        Dse_Reg_Label: "",
        Export_Type: "1",
        ServerId: "1",
        Loc_Code: user?.branch,
    });


    useEffect(() => {
        console.log(formData1?.rowdata, "formData1?.rowdata?")
        const newSNo = (formData1?.rowdata?.length || 0) + 1;
        setCurrentRow((prevRow) => ({
            ...prevRow,
            SNo: newSNo,
        }));
    }, [formData1?.tran_id]);

    const handleChange = (name: keyof RowData1, value: string) => {
        setCurrentRow((prevRow) => ({
            ...prevRow,
            [name]: value,
        }));

        if (name === "Dse_Reg" && dse) {
            const selectedDse = dse.find((obj) => obj.value === value);
            if (selectedDse) {
                setCurrentRow((prevRow) => ({
                    ...prevRow,
                    Dse_Reg_Label: selectedDse.label,
                }));
            }
        }
    };


    const handleTabPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Tab") {
            e.preventDefault();
            const newRow = { ...currentRow };
            setFormData1((prevData) => {
                const existingIndex = prevData.rowdata.findIndex(row => row.SNo === newRow.SNo);
                let updatedRowData;
                if (existingIndex !== -1) {
                    updatedRowData = [...prevData.rowdata];
                    updatedRowData[existingIndex] = newRow;
                } else {
                    updatedRowData = [...prevData.rowdata, newRow];
                }
                const newSNo = updatedRowData.length + 1;
                const updatedData = {
                    ...prevData,
                    rowdata: updatedRowData,
                };
                setCurrentRow({
                    SNo: newSNo,
                    Cont_Mod: "",
                    Dse_Reg: "",
                    Meet_Date: "",
                    Cust_Rep: "",
                    Plan_date: "",
                    Export_Type: "1",
                    ServerId: "1",
                    Loc_Code: user?.branch,
                    Dse_Reg_Label: "",
                });

                return updatedData;
            });
        }
    };


    const handleRowDoubleClick = (rowData1, index) => {
        setSelectedRowIndex(index);
        setCurrentRow(rowData1);
        console.log(rowData1, "rowData1")
    };


    const extractDatePart = (dateTime) => {
        if (dateTime === "1900-01-01T00:00:00.000Z") {
            return ""; 
        }
        const date = new Date(dateTime);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };;

    return (
        <div>
            <div className="col-span-12 shadow-md rounded-md dark:bg-primary dark:bg-opacity-10 mt-1">
                <div className="rounded-t bg-white/55 dark:bg-dark px-6 py-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                            FollowUp
                        </div>
                        <div>
                            {formData.flag &&
                                <Button variant={"update"} disabled={formData?.enq_status == null || formData?.enq_status == "0" ? false : true} onClick={updateen}>update</Button>
                            }

                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto h-52 mt-1">
                    <table className="uppercase lg:w-full md:w-full text-xs font-bold shadow rounded-lg">
                        <thead className="border-b border-body-color h-4 bg-white dark:bg-input text-black dark:text-white">
                            <tr>
                                <th className="border px-2 py-0.5 w-20">Sr No</th>
                                <th className="border px-2 py-0.5">Followed by (Executive)</th>
                                <th className="border px-2 py-0.5">Activity</th>
                                <th className="border px-2 py-0.5">Meeting Date</th>
                                <th className="border px-2 py-0.5">Customer Feedback</th>
                                <th className="border px-2 py-0.5">Next Plan Date</th>
                            </tr>
                        </thead>
                        <tbody id="WorkDetailsTable">
                            <tr>
                                <th scope="row">
                                    <input
                                        type="text"
                                        name="SNo"
                                        className="border-0 px-2 -mt-2 w-20 h-7  dark:bg-input rounded text-sm shadow focus:outline-none focus:ring ease-linear transition-all duration-150"
                                        value={currentRow.SNo}
                                        onChange={(e) => handleChange("SNo", e.target.value)}
                                    />
                                </th>
                                <td>
                                    <InventorySelect
                                        option={dse}
                                        name="Dse_Reg"
                                        initialValue={currentRow.Dse_Reg}
                                        handleInputChange={handleChange}
                                    />
                                </td>
                                <td>
                                    <input
                                        name="Cont_Mod"
                                        value={currentRow.Cont_Mod}
                                        className="border-0 px-1.5 -mt-2 h-7 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                        onChange={(e) => handleChange("Cont_Mod", e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        type="date"
                                        className="border-0 px-1.5 -mt-2 h-7 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                        name="Meet_Date"
                                        value={currentRow.Meet_Date}
                                        onChange={(e) => handleChange("Meet_Date", e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        type="text"
                                        className="border-0 px-1.5 -mt-2 h-7 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                        name="Cust_Rep"
                                        value={currentRow.Cust_Rep}
                                        onChange={(e) => handleChange("Cust_Rep", e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        type="date"
                                        className="border-0 px-1.5 -mt-2 h-7 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                        name="Plan_date"
                                        value={currentRow.Plan_date}
                                        onChange={(e) => handleChange("Plan_date", e.target.value)}
                                        onKeyDown={handleTabPress}
                                    />
                                </td>
                            </tr>
                        </tbody>
                        <tbody className="bg-white dark:bg-primary dark:bg-opacity-10 divide-y divide-gray-200 py-2">
                            {formData1?.rowdata?.map((rowData1, index) => (
                                <tr
                                    key={`${index}`}
                                    className={`hover:cursor-pointer hover:bg-grey  mt-8 p-2 h-6 ${selectedRowIndex === index ? 'bg-primary opacity-70' : ''}`}
                                    onDoubleClick={() => handleRowDoubleClick(rowData1, index)}
                                >
                                    <td className="border px-2 py-1.5">{rowData1.SNo}</td>
                                    <td className="border px-2 py-1.5">{rowData1.Dse_Reg_Label}</td>
                                    <td className="border px-2 py-1.5">{rowData1.Cont_Mod}</td>
                                    <td className="border px-2 py-1.5">{extractDatePart(rowData1.Meet_Date)}</td>
                                    <td className="border px-2 py-1.5">{rowData1.Cust_Rep}</td>
                                    <td className="border px-2 py-1.5">{extractDatePart(rowData1.Plan_date)}</td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}