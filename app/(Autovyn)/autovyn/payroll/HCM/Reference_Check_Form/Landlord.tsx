"use client"
import Ainput from "@/components/atoms/Input"
import ATextArea from "@/components/atoms/textArea";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { Button } from "@/components/ui/button";
import Eselect from "@/components/atoms/Eselect";

export default function Landlord({ ShareEmailLandlord }) {
    const { formData, setFormData } = useFormData();

   
    const Payments = [
        { value: "0", label: "Yes" },
        { value: "1", label: "No" }
    ];

    const Candidate_Complaint = [
        { value: "0", label: "Yes" },
        { value: "1", label: "No" }
    ];

    const DidCandidate = [
        { value: "0", label: "Yes" },
        { value: "1", label: "No" }
    ];

    const [errors, setErrors] = useState({});
    const validateEmail = (value: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
      };

    const handleInputChange = (name: string, value: string) => {
        let isValid = true;

        if (name == "LandlordMobileNo") {
            if (!/^\d{0,10}$/.test(value)) return;
            value = value.replace(/\D/g, "");
        }
        
        if (name == "LandlordEmail") {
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
                        <p className="font-serif">Landlord Basic Information</p>
                        <hr />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Name"
                            type="text"
                            name="LandloardName"
                            value={formData?.LandloardName}
                            handleInputChange={handleInputChange}
                            className="h-7"

                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Address"
                            type="text"
                            name="LandlordAddress"
                            value={formData?.LandlordAddress}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Mobile"
                            type="number"
                            name="LandlordMobileNo"
                            value={formData?.LandlordMobileNo}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Email"
                            type="text"
                            name="LandlordEmail"
                            redlabel={"*"}
                            value={formData?.LandlordEmail}
                            errorMessage={errors.LandlordEmail ? "Invalid Email Address" : ""}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-12 md:col-span-12 lg:col-span-12">
                        <p className="font-serif">Additional  Information </p>
                        <hr />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Move-in Date"
                            type="date"
                            name="MoveInDate"
                            value={formData?.MoveInDate?.split("T")[0]}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Move-out Date"
                            type="date"
                            name="MoveOutDate"
                            value={formData?.MoveOutDate?.split("T")[0]}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Monthly Rent Amount"
                            type="text"
                            name="MonthlyRent"
                            value={formData?.MonthlyRent}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">

                        <Eselect
                            h={"7"}
                            title="Did Tenant Make Timely Payments"
                            option={Payments}
                            name={"DidCandidate_make_Timely_Payement"}
                            initialValue={formData.DidCandidate_make_Timely_Payement}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">


                        <Eselect
                            h={"7"}
                            title="Any Complaint About Tenant"
                            option={Candidate_Complaint}
                            name={"Candidate_Complaint"}
                            initialValue={formData.Candidate_Complaint}
                            handleInputChange={handleInputChange}

                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">

                        <Eselect
                            h={"7"}
                            title="Did Tenant Give Poper Notice"
                            option={DidCandidate}
                            name={"DidCandidate_give_Proper_Notice"}
                            initialValue={formData.DidCandidate_give_Proper_Notice}
                            handleInputChange={handleInputChange}

                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                         

                        <ATextArea
                            rows={1}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Please List Any Problems or Issues"
                            name="LandlordIssues"
                            value={formData?.LandlordIssues}
                            handleInputChange={handleInputChange}
                        />
                    </div>



                    <div className="col-span-12 flex justify-center">
                        {formData?.UTD && <Button className=" " variant={"update"} onClick={ShareEmailLandlord}>Send Email</Button>}
                    </div>

                </div>
            </div>
        </div>
    )
}

