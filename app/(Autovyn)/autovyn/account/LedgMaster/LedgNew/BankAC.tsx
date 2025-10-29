/* eslint-disable react/jsx-key */
"use client";

import SmallTitle from "@/components/atoms/smallTitle";
import React, { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import MediumTitle from "@/components/atoms/MediumTitle";
 
import Acheckbox from "@/components/atoms/Checkbox";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
 

const BankAC: React.FC = () => {
  const { formData, setFormData } = useFormData();
  const [errors, setErrors] = useState({});

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setFormData((prevData) => ({
      ...prevData,
      checkAttachment: file,
    }));
  };

  const handleInputChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    let isValid = true;
    if (!value?.trim()) {
      isValid = false; 
    }
    let errorMessage = "";

    if (name === "Ac_No" || name === "Ac_No1") {
      console.log('cj jj')
      const updatedFormData = { ...formData, [name]: value };
      if (
        updatedFormData.Ac_No &&
        updatedFormData.Ac_No1 &&
        updatedFormData.Ac_No !== updatedFormData.Ac_No1
      ) {
        isValid = false;
        errorMessage = "Account numbers do not match";
        console.log(errorMessage,'kcjncj')
      }
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: !isValid,
      Ac_No1: errorMessage,
    }));
  };

  const BankType = [
    { value: "0", label: "Current Account" },
    { value: "1", label: "CC Account" },
    { value: "2", label: "Inventory Funding Account" },
    { value: "3", label: "Credit Card" },
    { value: "4", label: "Other" },
  ];

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-4 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Eselect
              option={BankType}
              name="Bank_Type"
              title="Bank Account Type"
              initialValue={formData.Bank_Type?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Acheckbox
              name="BankApiEnabled"
              value={formData.BankApiEnabled}
              handleInputChange={handleInputChange}
              label="Bank API Enabled"
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Acheckbox
              name="Self_Bank_Trf"
              value={formData.Self_Bank_Trf}
              handleInputChange={handleInputChange}
              label="Enable Bank for Self Bank Transfer"
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Acheckbox
              name="CORP_CC"
              value={formData.CORP_CC}
              handleInputChange={handleInputChange}
              label="Corporate Credit Card"
            />
          </div>
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Acheckbox
              name="BANK_VI"
              value={formData.BANK_VI}
              handleInputChange={handleInputChange}
              label="Bank Virtual ID Available"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-8 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-3 p-4">
          <div className="lg:col-span-6 md:col-span-6 col-span-12 mt-3">
            <Einput
              type="text"
              name="Bank_Name1"
              title="Bank Name"
              value={formData.Bank_Name1}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 mt-3">
            <Einput
              type="text"
              name="Br1_Add1"
              title="Bank Address"
              value={formData.Br1_Add1}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 mt-3">
            <Einput
              type="number"
              name="Ac_No1"
              title="Bank Account Number"
              value={formData.Ac_No1}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 mt-3">
            <Einput
              type="number"
              name="Ac_No"
              title="Confirm Account Number"
              value={formData.Ac_No}
              handleInputChange={handleInputChange}
              errorMessage={errors.Ac_No ? "Account numbers do not match" : ""}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 mt-3">
            <Einput
              type="text"
              name="Ifsc_Code1"
              title="IFSC Code"
              value={formData.Ifsc_Code1}
              handleInputChange={handleInputChange}
            />
          </div>
         
          <div className="lg:col-span-6 md:col-span-6 col-span-12 mt-3">
                          <input
                            type="file"
                            title="upload Document"
                            name="checkAttachment"
                            onChange={(event) => handleFileChange(event)}
                            className="flex h-7 mt-5 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          />
                        </div>
        </div>
      </div>
    </div>
  );
};

export default BankAC;
