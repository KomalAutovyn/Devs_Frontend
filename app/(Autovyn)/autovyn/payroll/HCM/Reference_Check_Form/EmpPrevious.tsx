"use client"

import Ainput from "@/components/atoms/Input"
import ATextArea from "@/components/atoms/textArea";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import Eselect from "@/components/atoms/Eselect";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";


export default function EmpPrevious({ ShareEmail }) {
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
    const user = useCurrentUser();
    const { formData, setFormData } = useFormData();
    const [isLoading, setIsLoading] = useState(false);

    const Voluntary = [
        { value: "0", label: "Yes" },
        { value: "1", label: "No" }
    ]

    const Rehiring = [
        { value: "0", label: "Yes" },
        { value: "1", label: "No" }
    ]

    const LengthTimeKnown = [
        { value: "1", label: "Yes" },
        { value: "2", label: "No" }
    ]

    const [errors, setErrors] = useState({});
    const validateEmail = (value: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
      };

    const handleInputChange = (name: string, value: string) => {
        let isValid = true;

        if (name == "ReferenceMobileNo") {
            if (!/^\d{0,10}$/.test(value)) return;
            value = value.replace(/\D/g, "");
        }
        if (name == "ReferenceEmail") {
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


                <div className="grid grid-cols-11 gap-2 p-2">
                    <div className="col-span-12 sm:col-span-12 md:col-span-12 lg:col-span-12">
                        <p className="font-serif">Employee Reference Information</p>
                        <hr />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Reference Name"
                            type="text"
                            name="PreviousContactName"
                            value={formData?.PreviousContactName} //
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Reference Date"
                            type="date"
                            name="Date_Of_Reference"
                            value={formData?.Date_Of_Reference?.split("T")[0]}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Company Name"
                            type="text"
                            name="PreviousCompanyName"
                            value={formData?.PreviousCompanyName}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Mobile"
                            type="number"
                            name="ReferenceMobileNo"
                            value={formData?.ReferenceMobileNo}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Email"
                            type="text"
                            name="ReferenceEmail"
                            redlabel={"*"}
                            value={formData?.ReferenceEmail}
                            errorMessage={errors.ReferenceEmail ? "Invalid Email Address" : ""}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6">
                        <Ainput
                            title="Address"
                            type="text"
                            name="PreviousAddress"
                            value={formData?.PreviousAddress}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-12 md:col-span-12 lg:col-span-12">
                        <p className="font-serif">Additional Refernce Information </p>
                        <hr />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Relationship to Applicant"
                            type="text"
                            name="RelationToCandidate"
                            value={formData?.RelationToCandidate}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Employment Start Date"
                            type="date"
                            name="EmployeeStartDate"
                            value={formData?.EmployeeStartDate?.split("T")[0]}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Employment End Date"
                            type="date"
                            name="EmployeeEndDate"
                            value={formData?.EmployeeEndDate?.split("T")[0]}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Previous Position"
                            type="text"
                            name="PreviousPosition"
                            value={formData?.PreviousPosition}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <Ainput
                            title="Salary"
                            type="text"
                            name="PreviousSalary"
                            value={formData?.PreviousSalary}
                            handleInputChange={handleInputChange}
                            className="h-7"
                        />
                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">

                        <Eselect
                            h={"7"}
                            title={"Separation Voluntary"}
                            option={Voluntary}
                            name={"SeperationVoluntary"}
                            initialValue={formData.SeperationVoluntary}
                            handleInputChange={handleInputChange}

                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">

                        <Eselect
                            h={"7"}
                            title={"Rehiring"}
                            option={Rehiring}
                            name={"EligileForRehire"}
                            initialValue={formData.EligileForRehire}
                            handleInputChange={handleInputChange}
                        />

                    </div>
                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        {/* <Eselect
                            h={"7"}
                            title={"Length of Time You've Known Applicant"}
                            option={LengthTimeKnown}
                            name={"LengthTimeKnown"}
                            initialValue={formData.LengthTimeKnown}
                            handleInputChange={handleInputChange}
                        /> */}

                        <Ainput
                            
                            title={"Length of Time You've Known Applicant"}
                            
                            name={"LengthTimeKnown"}
                            value={formData.LengthTimeKnown}
                            handleInputChange={handleInputChange}
                              className="h-7"
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <ATextArea
                            rows={2}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Reason For Separation"
                            name="ReasonForSeperation"
                            value={formData?.ReasonForSeperation}
                            handleInputChange={handleInputChange}
                        />

                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <ATextArea
                            rows={2}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Description of Applicant's Strengths"
                            name="Strength"
                            value={formData?.Strength}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <ATextArea
                            rows={2}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Description of Applicant's Weakness"
                            name="Weakness"
                            value={formData?.Weakness}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3">
                        <ATextArea
                            rows={2}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Skills"
                            name="Skills"
                            value={formData?.Skills}
                            handleInputChange={handleInputChange}
                        />
                    </div>


                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 -mt-2 ">
                        <ATextArea
                            rows={1}
                            className="w-full dark:bg-primary dark:bg-opacity-10"
                            title="Issues"
                            name="Issues"
                            value={formData?.Issues}
                            handleInputChange={handleInputChange}
                        />
                    </div>

                    <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-1 mt-3">
                        {formData?.UTD && <Button className="ml-1 flex" variant={"update"} onClick={ShareEmail}>Send Email</Button>}
                    </div>

                </div>
            </div>
        </div>
    )
}



