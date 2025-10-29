"use client"
import Fselect from '@/components/atoms/Fselect'
import Ainput from '@/components/atoms/Input'
import SmallTitle from '@/components/atoms/smallTitle'
import React, { useState } from 'react'

const PurchaseOrder = () => {
    const [currentRow, setCurrentRow] = useState({
        Emp_Company: "",
        Emp_Designation: "",
        Emp_Responsibility: "",
        Emp_From_Date: "",
        Emp_To_Date: "",
        Emp_Settlement_Done: "",
        Emp_Drawn_Salary: "",
        Emp_Leaving_Reason: "",
    });
    const [EmpExperience, setEmpExperience] = useState([]);

    const handleTabPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Tab") {
            e.preventDefault();
            const newRow = { ...currentRow };
            setEmpExperience([...EmpExperience, newRow]);
            setCurrentRow({
                Emp_Company: "",
                Emp_Designation: "",
                Emp_Responsibility: "",
                Emp_From_Date: "",
                Emp_To_Date: "",
                Emp_Settlement_Done: "",
                Emp_Drawn_Salary: "",
                Emp_Leaving_Reason: "",
            });
        }
    };

    const handleRowDoubleClick = (rowData: RowData, index: number) => {
        setCurrentRow(rowData);
        setEmpExperience(EmpExperience.splice(0, index));
    };
    const handleInputChange = (name: keyof RowData, value: string) => {
        setCurrentRow((prevRow) => ({
            ...prevRow,
            [name]: value,
        }));
    };

    return (

        <div className="grid grid-cols-12 gap-0 p-1 rounded-md">
            <div className="col-span-12 flex flex-col sm:flex-row items-center justify-between py-3 bg-white dark:bg-dark px-4 rounded-lg mb-2">
                <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl ">
                    Purchase Order
                </h1>
            </div>
            <div className="col-span-12  flex rounded-lg dark:bg-primary dark:bg-opacity-10 p-2  shadow">
                <div className="w-full grid grid-cols-12 gap-x-4 ">
                    <div className="col-span-12 ">
                        <SmallTitle text={"Purchase Order Details"} />
                    </div>
                    <div className="col-span-12  xl:col-span-3  md:col-span-6 md:gap-2 flex  ">
                        <Ainput
                            name="utd"
                            type="text"
                            title="Po Number :"
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
                        <Ainput
                            type="date"
                            name="po_date"
                            title="Po Date :"
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
                        <Ainput
                            type="date"
                            name="po_date"
                            title="Expected Delivery Date :"
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex ">

                    </div>
                    <div className="col-span-12 ">
                        <hr className="mt-3 border-b-1 border-body-color py-1.5" />
                    </div>
                    <div className="col-span-12 ">
                        <SmallTitle text={"Vendor Information"} />
                    </div>

                    <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
                        <Fselect name="vendor_name" title={'Vendor Name :'} />
                    </div>
                    <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
                        <Ainput
                            type="text"
                            name="vendor_contact"
                            title="Vendor Contact Person :"
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
                        <Ainput
                            type="text"
                            name="vendor_phone"
                            title="Vendor Contact Person :"
                        />
                    </div>
                    <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex ">
                        <Ainput
                            type="text"
                            name="vendor_email"
                            title="Vendor Email :"
                        />
                    </div>
                    <div className="col-span-12 md:gap-2 flex ">
                        <Ainput
                            type="text"
                            name="vendor_address"
                            title="Vendor Address :"
                        />
                    </div>
                    <div className="col-span-12 ">
                        <hr className="mt-3 border-b-1 border-body-color py-1.5" />
                    </div>
                    <div className="col-span-12 ">
                        <SmallTitle text={"Shipping Information"} />
                    </div>
                    <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
                        <Fselect name="shipping_mathod" title={'Shipping Method :'} />
                    </div>
                    <div className="col-span-12 xl:col-span-9 md:col-span-6 md:gap-2 flex">
                        <Ainput
                            type="text"
                            name="shipping_address"
                            title="Shipping Address :"
                        />
                    </div>
                    <div className="col-span-12 ">
                        <hr className="mt-3 border-b-1 border-body-color py-1.5" />
                    </div>
                    <div className="col-span-12 ">
                        <SmallTitle text={"Billing Information"} />
                    </div>

                    <div className="col-span-12   xl:col-span-3 md:col-span-6 md:gap-2 flex">
                        <Ainput
                            type="text"
                            name="billing_contact"
                            title="Billing Contact Person :"
                        />
                    </div>
                    <div className="col-span-12   xl:col-span-3 md:col-span-6 md:gap-2 flex">
                        <Ainput
                            type="text"
                            name="billing_phone"
                            title="Billing Phone :"
                        />
                    </div>
                    <div className="col-span-12   xl:col-span-3 md:col-span-6 md:gap-2 flex">
                        <Ainput
                            type="text"
                            name="billing_email"
                            title="Billing Email :"
                        />
                    </div>
                    <div className="col-span-12   xl:col-span-3 md:col-span-6 md:gap-2 flex">
                        <Ainput
                            type="text"
                            name="payment_terms"
                            title="Payment Terms :"
                        />
                    </div>

                    <div className="col-span-12 md:gap-2 flex ">
                        <Ainput
                            type="text"
                            name="billing_address"
                            title="Billing Address :"
                        />
                    </div>
                    <div className="col-span-12 ">
                        <hr className="mt-3 border-b-1 border-body-color py-1.5" />
                    </div>
                    <div className="col-span-12 ">
                        <SmallTitle text={"Order Details"} />
                    </div>
                    <div className="col-span-12">
                        <div className="">
                            <div className="overflow-x-scroll h-72 overflow-y-scroll">
                                <table className="w-screen text-sm text-left rtl:text-right overflow-x-scroll">
                                    <thead className="text-xs border border-body-color bg-white dark:bg-primary dark:bg-opacity-10 sticky z-1 top-0">
                                        <tr className="border border-body-color">
                                            <th scope="col" className="px-2 py-3 text-start border border-body-color">
                                                Sr No
                                            </th>
                                            <th scope="col" className="px-2 py-3 text-start border border-body-color">
                                                Item Number
                                            </th>
                                            <th scope="col" className="px-2 py-3 text-start border border-body-color">
                                                Item Description
                                            </th>
                                            <th scope="col" className="px-2 py-3 text-start border border-body-color">
                                                Quantity
                                            </th>
                                            <th scope="col" className="px-2 py-3 text-start border border-body-color">
                                                Unit Price
                                            </th>
                                            <th scope="col" className="px-2 py-3 text-start border border-body-color">
                                                Total Price
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody id="WorkDetailsTable">
                                        <tr className="text-center">
                                            <th scope="row" className='bg-white shadow dark:bg-input'>-</th>
                                            <td>
                                                <input
                                                    type="text"
                                                    title=""
                                                    name="Emp_Company"
                                                    className="border-0 px-1.5 py-2 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                                    value={currentRow.Emp_Company}
                                                    onChange={(e) =>
                                                        handleInputChange("Emp_Company", e.target.value)
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    name="Emp_Designation"
                                                    value={currentRow.Emp_Designation}
                                                    className="border-0 px-1.5 py-2 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                                    onChange={(e) =>
                                                        handleInputChange("Emp_Designation", e.target.value)
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    className="border-0 px-1.5 py-2 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                                    name="Emp_Responsibility"
                                                    value={currentRow.Emp_Responsibility}
                                                    onChange={(e) =>
                                                        handleInputChange("Emp_Responsibility", e.target.value)
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    className="border-0 px-1.5 py-2 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                                    name="Emp_From_Date"
                                                    value={currentRow.Emp_From_Date}
                                                    onChange={(e) =>
                                                        handleInputChange("Emp_From_Date", e.target.value)
                                                    }
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className="border-0 px-1.5 py-2 dark:bg-input  rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150"
                                                    type="text"
                                                    name="Emp_To_Date"
                                                    value={currentRow.Emp_To_Date}
                                                    onChange={(e) =>
                                                        handleInputChange("Emp_To_Date", e.target.value)
                                                    }
                                                    onKeyDown={handleTabPress}
                                                />
                                            </td>
                                        </tr>
                                    </tbody>
                                    <tbody className="bg-white dark:bg-primary dark:bg-opacity-10 border border-body-color py-2">
                                        {EmpExperience.map((rowData, index) => (
                                            <tr
                                                key={index}
                                                className="text-center hover:bg-gray-600 border border-body-color"
                                                onDoubleClick={() => handleRowDoubleClick(rowData, index)}
                                            >
                                                <td className="border border-body-color p-2 font-semibold text-start">{index + 1}</td>
                                                <td className="border border-body-color p-2 font-semibold text-start">{rowData.Emp_Company}</td>
                                                <td className="border border-body-color p-2 font-semibold text-start">{rowData.Emp_Designation}</td>
                                                <td className="border border-body-color p-2 font-semibold text-start">{rowData.Emp_Responsibility}</td>
                                                <td className="border border-body-color p-2 font-semibold text-start">{rowData.Emp_From_Date}</td>
                                                <td className="border border-body-color p-2 font-semibold text-start">{rowData.Emp_To_Date}</td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PurchaseOrder
