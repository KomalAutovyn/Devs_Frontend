"use client";
import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { EButton } from "@/components/atoms/Ebutton";
import { useRouter } from "next/navigation";

const EW = ({ DropDownData }) => {
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      User_Id: user?.id,
      Loc_Code: user?.branch,
      IcmMst: {
        ...prevData.IcmMst,
        [name]: value,
      },
      IcmDtl: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      BhatiaInv: {
        ...prevData.IcmDtl,
        [name]: value,
      },
      ExchVeh: {
        ...prevData.IcmDtl,
        [name]: value,
      },
    }));
  };


  return (
    <>
      <div className="grid grid-cols-12 gap-x-2">
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="number"
            title="Branch Name"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="number"
            title="EW Type"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="date"
            title="EW Contract No."
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="Km's"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="Basic Price"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="CGST"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="SGST"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="IGST"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-6 col-span-12  ">
          <Einput
            type="text"
            title="Total Price"
            name="TV_SALE_INV"
            value={formData.IcmMst?.TV_SALE_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-8 md:col-span-6 col-span-12 mt-1">
          <EButton
            className="lg:mt-5 md:mt-5 mt-1 ml-1 mr-1 hover:cursor-pointer"
            variant={"save"}
          >
            Print Extended Warranty Contract Document
          </EButton>
        </div>
      </div>
    </>
  );
};

export default EW;
