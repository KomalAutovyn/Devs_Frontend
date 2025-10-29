"use client"

import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input"
import ATextArea from "@/components/atoms/textArea";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { useToast } from "@/components/ui/use-toast";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Image from "next/image";

export default function Police() {
    const user = useCurrentUser();

    const { formData, setFormData } = useFormData();
    const { toast } = useToast();
    const [descriptions, setDescriptions] = useState(new Array(6).fill(""));

    const handleInputChange = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    const Status = [
        { value: "0", label: "Yes" },
        { value: "1", label: "No" }
    ]



    const handleFileChange = async (event: any, index: any) => {
        const file = event.target.files[0];
        if (file) {
            await updatedataimage(file, index);
        }
    };

    const updatedataimage = async (file: any, index: any) => {
        if (!file) {
            toast({
                title: "Select Image To Upload",
                variant: "destructive",
            });
            return;
        }
        try {
            const formdata1 = new FormData();
            formdata1.append("UTD", formData.UTD);
            formdata1.append("name", user?.name);
            formdata1.append("Image", file);
    
            console.log("FormData:", formdata1); // Debugging
    
            const result = await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/EmployeeReferenceDetails/uploadedImage`,
                formdata1,
                {
                    headers: {
                        compcode: user?.Comp_Code,name:user?.name,
                        token: user?.email,
                    },
                }
            );
    
            console.log("API Response:", result.data); // Debugging
    
            const updatedAttachments = [...formData?.Verification_Documents];
            updatedAttachments[index] = result.data; // Store only the path
    
            setFormData((prev) => ({
                ...prev,
                Verification_Documents: updatedAttachments,
            }));
    
            toast({
                title: `Document Uploaded Successfully`,
                variant: "default",
            });
    
            console.log("Updated Attachments:", updatedAttachments); // Debugging
        } catch (error) {
            console.error("Error uploading image:", error); // Debugging
            toast({
                title: `${error.response?.data.Message || "Failed to upload image"}`,
                variant: "destructive",
            });
        }
    };


    return (
        <div>
            <div className=" w-full mt-1 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 ">

                <div className="grid grid-cols-12 gap-3 p-2">
                    <div className="col-span-12 sm:col-span-12 md:col-span-12 lg:col-span-12">
                        <p className="font-serif">Police verification</p>
                        <hr />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        {/* <Ainput
                            title="Verification Status"
                            type="text"
                            name=""
                            value={""}
                            handleInputChange={handleInputChange}
                            className="h-7"

                        /> */}

                        <Eselect
                            h={"7"}
                            title={"Verification Status"}
                            option={Status}
                            name={"Verication_Status"}
                            initialValue={formData?.Verication_Status}
                            handleInputChange={handleInputChange}

                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Receipt Date"
                            type="date"
                            name="Receipt_Date"
                            value={formData?.Receipt_Date?.split("T")[0]}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Receipt No."
                            type="number"
                            name="Receipt_No"
                            value={formData?.Receipt_No}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <ATextArea
                            rows={2}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Agency Remarks"
                            name="Agency_Remark"
                            value={formData?.Agency_Remark}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                </div>


                <div className="grid grid-cols-12 pt-4 gap-2">
                    {[...Array(6)].map((_, index) => {
                        const attachmentKey = `Image${index + 1}`;
                        return (
                            <div key={index} className="col-span-12 lg:col-span-2 md:col-span-6 sm:col-span-12">
                                <div className="dark:bg-primary dark:bg-opacity-10 bg-white rounded-lg shadow flex flex-col items-center">
                                    <label className="flex w-full h-32 sm:h-40 md:h-44 lg:h-56 xl:h-60 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                                        {!formData?.Verification_Documents?.[index] ? (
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
                                        ) : (
                                            <Image
                                            width={80}
                                            height={80}
                                            src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Verification_Documents?.[index]}`}
                                            alt={`Uploaded`}
                                            className="w-full h-full object-fill rounded-lg"
                                        />
                                        )}

                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/png, image/jpeg, image/jpg"
                                            onChange={(event) => handleFileChange(event, index)}
                                        />

                                    </label>
                                   

                                </div>



                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

