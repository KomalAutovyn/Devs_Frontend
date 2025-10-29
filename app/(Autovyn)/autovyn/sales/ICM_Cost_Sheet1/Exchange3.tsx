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
            name="OldRegno_3"
            value={formData?.ExchVeh?.OldRegno_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="number"
            title="Chassis No."
            name="OldChasNo_3"
            value={formData?.ExchVeh?.OldChasNo_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="number"
            title="Veh. Engine No."
            name="oldEngno_3"
            value={formData?.ExchVeh?.oldEngno_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Relation With Customer"
            option={[]}
            name="Relation_3"
            initialValue={formData?.ExchVeh?.Relation_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Exchange Type"
            option={[]}
            name="Exch_Type_3"
            initialValue={formData?.ExchVeh?.Exch_Type_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer Name"
            name="Party_Name_3"
            value={formData?.ExchVeh?.Party_Name_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer ID"
            name="TVCust_Id_3"
            value={formData?.ExchVeh?.TVCust_Id_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer PAN No."
            name="TV_PAN_3"
            value={formData?.ExchVeh?.TV_PAN_3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Model Variant"
            option={[]}
            name="OldModel_3"
            initialValue={formData?.ExchVeh?.OldModel_3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Mfg. Year"
            name="OldMfgYr_3"
            value={formData?.ExchVeh?.OldMfgYr_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="KM."
            name="OldKm_3"
            value={formData?.ExchVeh?.OldKm_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Purchase Amount"
            name="OldAmount_3"
            value={formData?.ExchVeh?.OldAmount_3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Exchange Amount"
            name="TV_PurcAmt_3"
            value={formData?.ExchVeh?.TV_PurcAmt_3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Loan Paid By Dir."
            name="Loan_Paid_3"
            value={formData?.ExchVeh?.Loan_Paid_3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="3rd Party Insu. Amount"
            name="Thirdparty_InsuAmt_3"
            value={formData?.ExchVeh?.Thirdparty_InsuAmt_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Net Amount"
            name="TV_NetAmt_3"
            value={formData?.ExchVeh?.TV_NetAmt_3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          {/* <Checkbox value={""} name=""></Checkbox> */}
          <Einput
            type="text"
            title="JV No."
            name="TV_JV_No3"
            value={formData?.ExchVeh?.TV_JV_No3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="date"
            title="Tv pymt Receiving Date"
            name="TV_Pymt_Date3"
            value={formData?.ExchVeh?.TV_Pymt_Date3}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="AMT"
            name="TV_Pymt_Recd3"
            value={formData?.ExchVeh?.TV_Pymt_Recd3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Proposed RF Cost"
            name="Refurb_Est_3"
            value={formData?.ExchVeh?.Refurb_Est_3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Actual RF Cost"
            name="Refurb_Act_3"
            value={formData?.ExchVeh?.Refurb_Act_3}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-9 md:col-span-12 sm:col-span-12">
          <Einput
            type="text"
            title="Remark(if Any)"
            name="Notes_3"
            value={formData?.ExchVeh?.Notes_3}
            handleInputChange={handleinput}
          />
        </div>
      </div>
    </div>
  );
}
