"use clicent";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";

export default function Exchange(DropDownData) {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();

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
    <div>
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Veh. Reg. No"
            name="OldRegno_1"
            value={formData?.ExchVeh?.OldRegno_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="number"
            title="Chassis No."
            name="OldChasNo_1"
            value={formData?.ExchVeh?.OldChasNo_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="number"
            title="Veh. Engine No."
            name="oldEngno_1"
            value={formData?.ExchVeh?.oldEngno_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Relation With Customer"
            option={[]}
            name="Relation_1"
            initialValue={formData?.ExchVeh?.Relation_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Exchange Type"
            option={[]}
            name="Exch_Type_1"
            initialValue={formData?.ExchVeh?.Exch_Type_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer Name"
            name="Party_Name_1"
            value={formData?.ExchVeh?.Party_Name_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer ID"
            name="TVCust_Id_1"
            value={formData?.ExchVeh?.TVCust_Id_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer PAN No."
            name="TV_PAN_1"
            value={formData?.ExchVeh?.TV_PAN_1}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Model Variant"
            option={[]}
            name="OldModel_1"
            initialValue={formData?.ExchVeh?.OldModel_1}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Mfg. Year"
            name="OldMfgYr_1"
            value={formData?.ExchVeh?.OldMfgYr_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="KM."
            name="OldKm_1"
            value={formData?.ExchVeh?.OldKm_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Purchase Amount"
            name="OldAmount_1"
            value={formData?.ExchVeh?.OldAmount_1}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Exchange Amount"
            name="TV_PurcAmt_1"
            value={formData?.ExchVeh?.TV_PurcAmt_1}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Loan Paid By Dir."
            name="Loan_Paid_1"
            value={formData?.ExchVeh?.Loan_Paid_1}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="3rd Party Insu. Amount"
            name="Thirdparty_InsuAmt_1"
            value={formData?.ExchVeh?.Thirdparty_InsuAmt_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Net Amount"
            name="TV_NetAmt_1"
            value={formData?.ExchVeh?.TV_NetAmt_1}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          {/* <Checkbox value={""} name=""></Checkbox> */}
          <Einput
            type="text"
            title="JV No."
            name="TV_JV_No"
            value={formData?.ExchVeh?.TV_JV_No}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="date"
            title="Tv pymt Receiving Date"
            name="TV_Pymt_Date"
            value={formData?.ExchVeh?.TV_Pymt_Date}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="AMT"
            name="TV_Pymt_Recd"
            value={formData?.ExchVeh?.TV_Pymt_Recd}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Proposed RF Cost"
            name="Refurb_Est_1"
            value={formData?.ExchVeh?.Refurb_Est_1}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Actual RF Cost"
            name="Refurb_Act_1"
            value={formData?.ExchVeh?.Refurb_Act_1}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-9 md:col-span-12 sm:col-span-12">
          <Einput
            type="text"
            title="Remark(if Any)"
            name="Notes_1"
            value={formData?.ExchVeh?.Notes_1}
            handleInputChange={handleinput}
          />
        </div>
      </div>
    </div>
  );
}
