"use client";

import Acheckbox from "@/components/atoms/Checkbox";
 
 
import SmallTitle from "@/components/atoms/smallTitle";
import { useFormData } from "../Context/FormDataContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";

const Basic = () => {
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const [GSTRate, setGSTRate] = useState([]);

  const GSTType = [
    { value: "0", label: "INPUT GST" },
    { value: "1", label: "OUTPUT GST" },
  ];
  const ItemType = [
    { value: "0", label: "GOODS SERVICE" },
  ];

  const CompanyGroup = [
    { value: "0", label: "ASSETS" },
    { value: "1", label: "EXPENSES" },
    { value: "2", label: "FIXED ASSETS" },
    { value: "3", label: "LIABILITIES" },
    { value: "4", label: "REVENUE" },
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
    console.log(formData,'hgfd')
    console.log(response.data);
    setGSTRate(response.data.gstcode);
  };
  
  useEffect(()=>{
    handleEmpChange();
  },[])

  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Eselect
              option={GSTType}
              title="GST Type"
              name="GST_Type"
              initialValue={formData.GST_Type?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Eselect
              option={CompanyGroup}
              title="Company Account Group"
              name="COMP_ACT_GRP"
              initialValue={formData.COMP_ACT_GRP?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12 pt-4">
            <Acheckbox
              name="IEC_No"
              value={formData.IEC_No}
              handleInputChange={handleInputChange}
              label="Purchase Party IRN Flag"
            />
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Einput
              type="text"
              name="Chap_Head"
              title="HSN/SAC Code"
              value={formData.Chap_Head}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Eselect
              option={ItemType}
              title="Item Type"
              name="itemType"
              initialValue={formData.itemType?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12 ">
            <Eselect
              option={GSTRate}
              title="GST Rate"
              name="GST"
              initialValue={formData.GST?.toString()}
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Basic;
