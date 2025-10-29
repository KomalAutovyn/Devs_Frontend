"use client"
import Ainput from "@/components/atoms/Input"
import ATextArea from "@/components/atoms/textArea";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { Button } from "@/components/ui/button";

export default function RequestingParty(){

   const { formData, setFormData } = useFormData();


   const [errors, setErrors] = useState({});
   const validateEmail = (value: string) => {
       const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
       return regex.test(value);
     };
    const handleInputChange = (name: string, value: string) => {
        let isValid = true;
        if (name == "NewCompanyMobileNo") {
            if (!/^\d{0,10}$/.test(value)) return;
            value = value.replace(/\D/g, "");
        }
        if (name == "NewCompanyEmail") {
            isValid = validateEmail(value);
        }
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: value?.trim() ? !isValid : true,
        }));
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }

    return (
        <div>
            <div className=" w-full mt-1 p-0 shadow rounded-md  dark:bg-primary dark:bg-opacity-10 ">

                <div className="grid grid-cols-12 gap-3 p-2">
                    <div className="col-span-12 sm:col-span-12 md:col-span-12 lg:col-span-12">
                        <p className="font-serif">Requesting Party Information</p>
                        <hr />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Company Name"
                            type="text"
                            name="NewCompanyName"
                            value={formData?.NewCompanyName}
                            handleInputChange={handleInputChange}
                            className="h-7"

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Contact Name"
                            type="text"
                            name="NewCompanyContactName"
                            value={formData?.NewCompanyContactName}
                            handleInputChange={handleInputChange}
                            className="h-7"

                        />
                    </div>
                    
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Mobile"
                            type="number"
                            name="NewCompanyMobileNo"
                            value={formData?.NewCompanyMobileNo}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Email"
                            type="text"
                            name="NewCompanyEmail"
                            redlabel={"*"}
                            value={formData?.NewCompanyEmail}
                            errorMessage={errors.NewCompanyEmail ? "Invalid Email Address" : ""}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                        <Ainput
                            title="Address"
                            type="text"
                            name="NewCompanyAddress"
                            value={formData?.NewCompanyAddress}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                </div>
            </div>
        </div>
    )
}

