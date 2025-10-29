"use client"

import { useState, useEffect } from "react";
import TableComponent from "@/components/atoms/DynamicTable";
import { useFormData } from "./Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import Ainput from "@/components/atoms/Input";
import Swal from "sweetalert2";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import ATextArea from "@/components/textArea";

export default function SpecialRemark() {
    const user = useCurrentUser();

    const { formData, setFormData } = useFormData();

    const handleInputChange = (name: string, value: string) => {
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    return (

        <div>

            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                    <h1 className=" font-medium text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                        chassis Special Remark
                    </h1>

                </div>
            </div>

            <div className="grid grid-cols-12 shadow-lg rounded dark:bg-primary dark:bg-opacity-10 gap-x-2  px-2 py-2">
                <div className="col-span-12 md:col-span-6 mt-1">
                    <ATextArea
                        title="Remark 1"
                        className="w-full h-16 bg-off dark:bg-primary dark:bg-opacity-10"
                        name="SpecialRemark"
                        value={formData.SpecialRemark}
                        handleInputChange={handleInputChange}

                    />
                </div>

                <div className="col-span-12 md:col-span-6 mt-1">
                    <ATextArea
                        title="Remark 2"
                        className="w-full h-16 bg-off dark:bg-primary dark:bg-opacity-10"
                        name="Special_Remark"
                        value={formData.Special_Remark}
                        handleInputChange={handleInputChange}
                    />
                </div>

            </div>
        </div>
    );
}