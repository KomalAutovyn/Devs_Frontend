"use client";
import React, { useEffect, useState } from "react";
import SmallTitle from "@/components/atoms/smallTitle";
import { useFormData } from "../Context/FormDataContext";
 
 
import Acheckbox from "@/components/atoms/Checkbox";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";

const OtherAC: React.FC = () => {
  const { formData, setFormData } = useFormData();
  const [errors, setErrors] = useState({});
 
  const handleInputChange = (name: string, value: string | number) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const validatePinCode = (value) => {
    const regex = /^[1-9][0-9]{5}$/;
    return regex.test(value);
  };

  const validateAadhar = (value) => {
    const regex = /^\d{4}\s?\d{4}\s?\d{4}$/;
    return regex.test(value);
  };

  const handleInputChange1 = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    let isValid = true;
    if (!value.trim()) {
      isValid = true;
    }else if (name === "Ledg_PIN") {
      isValid = validatePinCode(value);
    }else if(name ==="aadharNo"){
      isValid = validateAadhar(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value.trim() ? !isValid : true, 
    }));
  };
  const type = [
    {value: "0", label :"Debit"},
    {value: "1", label :"Credit"},
  ]



  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="Ledg_Limit"
              title="Credit Limit"
              value={formData.Ledg_Limit}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="INTR_RATE"
              title="Interest Rate (%)"
              value={formData.INTR_RATE}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="INTR_DAYS"
              title="Credit Period"
              value={formData.INTR_DAYS}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="Op_Bal"
              title="Op. Balance"
              value={formData.Op_Bal}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12 pt-6">
            <Eselect
              option={type}
              name="SECTION_OP"
              title=""
              initialValue={formData.SECTION_OP?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="Cl_Bal"
              title="Clo. Balance"
              value={formData.Cl_Bal}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12 pt-6">
            <Eselect
              option={type}
              name="SECTION_CLO"
              title=""
              initialValue={formData.SECTION_CLO?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="aadharNo"
              title="Aadhar Number"
              value={formData.aadharNo}
              handleInputChange={handleInputChange1}
              errorMessage={errors.aadharNo ? "Invalid Aadhar Number" : ""}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="Ledg_PIN"
              title="PIN Code"
              value={formData.Ledg_PIN}
              handleInputChange={handleInputChange1}
              errorMessage={errors.Ledg_PIN ? "Invalid PIN" : ""}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="text"
              name="Emp_Code"
              title="Employee Code"
              value={formData.Emp_Code}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 mt-5">
          <Acheckbox
              name="Export_Type"
              value={formData.Export_Type}
              handleInputChange={handleInputChange}
              label="Ledger Hide in Transaction"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default OtherAC;
