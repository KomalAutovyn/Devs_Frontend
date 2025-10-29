"use client";
import AButton from "@/components/atoms/Buttton";
 
 
import SmallTitle from "@/components/atoms/smallTitle";
import ATextArea from "@/components/atoms/textArea";

import React, { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import Acheckbox from "@/components/atoms/Checkbox";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
const yesno = [
  { value: "0", label: "--Select--" },
  { value: "1", label: "YES" },
  { value: "2", label: "NO" },
];
function TDS() {
  const { formData, setFormData } = useFormData();
  const [LedgName, setLedgName] = useState([]);
  const [TDSSec, setTDSSec] = useState([]);
  const user = useCurrentUser();

  const PartyStatus = [
    { value: "0", label: "Company" },
    { value: "1", label: "Non Company" },
  ];

  const handleInputChange = (name: string, value: string | number) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleEmpChange = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Ledger/findMasters`,
      {
        multi_loc: user?.branch,
      },
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    console.log(formData, "gfd");
    console.log(formData.Party_Status, "vv");
    console.log(response.data, "ko");
    setLedgName(response.data.tdsledg);
    setTDSSec(response.data.tdssection);
  };

  useEffect(() => {
    handleEmpChange();
  }, []);

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-12 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Eselect
              option={LedgName}
              title="TDS Ledger Name"
              name="TDS_Ledg"
              initialValue={formData.TDS_Ledg?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-1 md:col-span-6 col-span-12">
            <Einput
              type="number"
              name="TDS_Perc"
              title="TDS%"
              value={formData.TDS_Perc}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Eselect
              option={PartyStatus}
              title="Party Status"
              name="Party_Status"
              initialValue={formData.Party_Status?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-5 md:col-span-6 col-span-12">
            <Eselect
              option={TDSSec}
              title="TDS SECTION"
              name="TDS_SECTION"
              initialValue={formData.TDS_SECTION?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Acheckbox
              name="Srv_Tax"
              value={formData.Srv_Tax}
              handleInputChange={handleInputChange}
              label="TDS Under 194 Q Deduction on Supplier Applicable (Y/N)"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="TCS_Flag"
              value={formData.TCS_Flag}
              handleInputChange={handleInputChange}
              label="TDS Deduction on Customer Applicable"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default TDS;
