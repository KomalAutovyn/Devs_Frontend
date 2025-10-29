"use client"
import Einput from "@/components/atoms/Einput";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
import { toast } from "@/components/ui/use-toast";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import FileViewer from "@/components/atoms/Fileviewer";
import Ainput from "@/components/atoms/Input";


export default function Booking({ paymentMode, updateen }) {


    const { formData1, setFormData1 } = useFormData1()
    const { formData, setFormData } = useFormData()
    const user = useCurrentUser();


    const handleFileChange = async (event: any, arrayKey: any) => {
        const file = event.target.files[0];
        if (file) {
            await updateDataImage(file, arrayKey);
        }
    };
    const updateDataImage = async (file: any, arrayKey: any) => {
        if (!file) {
            toast({
                title: "Select Image To Upload",
                variant: "destructive",
            });
            return;
        }

        try {
            const formData2 = new FormData();
            formData2.append("name", user?.name);
            formData2.append("Image", file);

            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
                formData2,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email,
                    },
                }
            );

            console.log(result.data, "result");


            setFormData1((prevData) => ({
                ...prevData,
                book_attachment: result.data,
            }));

            toast({
                title: `Document Uploaded Successfully`,
                variant: "default",
            });
        } catch (error) {
            toast({
                title: `${error.response?.data.Message || 'Upload failed'}`,
                variant: "destructive",
            });
            console.error("Error uploading image:", error);
        }
    };



    const handleBlur = (name: any, value: any) => {
        const number = parseFloat(value.replace(/[^0-9.-]/g, ''));
        const formattedValue = isNaN(number) ? '' : number.toFixed(2);
        setFormData1((prevData) => ({
            ...prevData,
            [name]: formattedValue,
        }));
    };

    const handleInputChange = (name, value) => {
        setFormData1((prevRow) => ({
            ...prevRow,
            [name]: value
        }));

    }
    return (
        <div>
            <div className="w-full mt-1 p-0 shadow rounded-md dark:bg-primary dark:bg-opacity-10">
                <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                            Booking Details
                        </div>
                        <div>
                            {formData.flag && (
                                <Button
                                    variant={"update"}
                                    disabled={formData?.enq_status == null || formData?.enq_status == "0" ? false : true}
                                    onClick={updateen}
                                >
                                    Update
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-2 p-2">
                    <div className="col-span-12 md:col-span-8">
                        <div className="grid grid-cols-12 gap-2">
                            <div className="col-span-12 md:col-span-4 sm:col-span-6">
                                <Ainput
                                    title="Booking Date"
                                    type="date"
                                    name="Book_Date"
                                    value={formData1.Book_Date}
                                    handleInputChange={handleInputChange}
                                />
                            </div>
                            <div className="col-span-12 md:col-span-4 sm:col-span-6">
                                <Ainput
                                    title="Booking Number"
                                    type="text"
                                    name="Book_No"
                                    value={formData1.Book_No}
                                    handleInputChange={handleInputChange}
                                />
                            </div>
                            <div className="col-span-12 md:col-span-4 sm:col-span-6">
                                <Ainput
                                    title="Booking Amount"
                                    type="number"
                                    name="Book_Amt"
                                    value={formData1.Book_Amt}
                                    handleInputChange={handleInputChange}
                                    className="text-right"
                                />
                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-12">
                                <Ainput
                                    title="Remark"
                                    type="text"
                                    name="Book_Rem"
                                    value={formData1.Book_Rem}
                                    handleInputChange={handleInputChange}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right section - Image upload */}
                    <div className="col-span-12 md:col-span-4 mt-1 pb-1">
                        <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow">
                            <label className="flex w-full h-28 sm:h-40 md:h-44 lg:h-56 xl:h-52 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                                {formData1?.book_attachment ? (
                                    <Image
                                        width={80}
                                        height={80}
                                        src={`https://erp.autovyn.com/backend/fetch?filePath=${formData1?.book_attachment}`}
                                        alt="Uploaded"
                                        className="w-full h-full object-contain rounded-lg"
                                    />
                                ) : (
                                    <span className="text-gray-500 dark:text-gray-400">
                                        <svg
                                            className="w-6 h-6 text-gray-800 dark:text-white"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span className="ml-[-30px]">Upload Image</span>
                                    </span>
                                )}
                                <input
                                    type="file"
                                    className="hidden"
                                    accept="image/png, image/jpeg, image/jpg"
                                    onChange={(event) => handleFileChange(event, 'book_attachment')}
                                />
                            </label>
                            {formData1?.book_attachment && (
                                <div className="mt-2">
                                    <FileViewer fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData1.book_attachment}`} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}