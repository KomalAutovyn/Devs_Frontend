"use clicent";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import { useEffect, useState } from "react";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
export default function Exchange(DropDownData) {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();

  const handleinput = (name, value) => {
    setFormData((prevData) => {
      const updatedData = {
        ...prevData,
        Created_by: user?.name,
        User_Id: user?.id,
        Loc_Code: user?.branch,
        BhatiaInv: {
          ...prevData.BhatiaInv,
          [name]: value,
        },
        ExchVeh: {
          ...prevData.ExchVeh,
          [name]: value,
        },
        BHATIAEW: {
          ...prevData.BHATIAEW,
          [name]: value,
        },
      };

      // Extract values from formData for calculation
      const purchaseAmount = parseFloat(updatedData.ExchVeh.TV_PurcAmt_3) || 0;
      const loanPaid = parseFloat(updatedData.ExchVeh.Loan_Paid_3) || 0;
      const thirdPartyInsu =
        parseFloat(updatedData.ExchVeh.Thirdparty_InsuAmt_3) || 0;

      // Calculate net amount
      updatedData.ExchVeh.TV_NetAmt_3 =
        purchaseAmount - loanPaid - thirdPartyInsu;

      return updatedData;
    });
  }


  useEffect(() => {
    setFormData((prevData) => {
      const netAmt1 = parseFloat(prevData.ExchVeh.TV_NetAmt_1) || 0;
      const netAmt2 = parseFloat(prevData.ExchVeh.TV_NetAmt_2) || 0;
      const netAmt3 = parseFloat(prevData.ExchVeh.TV_NetAmt_3) || 0;

      // **Calculate Total TV_AMT**
      const totalNetAmt = netAmt1 + netAmt2 + netAmt3;

      return {
        ...prevData,
        IcmMst: {
          ...prevData.IcmMst,
          TV_AMT: totalNetAmt,
        },
      };
    });
  }, [
    formData.ExchVeh.TV_NetAmt_1,
    formData.ExchVeh.TV_NetAmt_2,
    formData.ExchVeh.TV_NetAmt_3,
  ]);

  const ExchngeType3 = [
    { value: "0", label: "True Value" },
    { value: "1", label: "Non-True Value" },
    { value: "2", label: "Scrap" },
  ];

  const Relation3 = [
    { value: "SELF", label: "SELF" },
    { value: "PARENT", label: "PARENT" },
    { value: "SPOUSE", label: "SPOUSE" },
    { value: "SON-IN-LAW", label: "SON-IN-LAW" },
    { value: "DAUGHTER-IN-LAW", label: "DAUGHTER-IN-LAW" },
    { value: "GRAND PARENTS", label: "GRAND PARENTS" },
    { value: "GRAND CHILDREN", label: "GRAND CHILDREN" },
  ];

  return (
    <div>
      <div className="grid grid-cols-12 gap-x-3">
        <div className="col-span-12 md:col-span-6">
          {/* Vehicle Information Section */}
          <div className="relative border border-dark dark:border-white rounded mt-4">
            <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Vehicle Information (3)
            </div>
            <div className="grid grid-cols-12 gap-2 p-3 pt-4">
              <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                <Einput
                  type="text"
                  title="Veh. Reg. No"
                  name="OldRegno_3"
                  value={formData?.ExchVeh?.OldRegno_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                <Einput
                  type="text"
                  title="Chassis No."
                  name="OldChasNo_3"
                  value={formData?.ExchVeh?.OldChasNo_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                <Einput
                  type="text"
                  title="Veh. Engine No."
                  name="oldEngno_3"
                  value={formData?.ExchVeh?.oldEngno_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                <Einput
                  type="text"
                  title="Model Variant"
                  name="OldModel_3"
                  value={formData?.ExchVeh?.OldModel_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                <Einput
                  type="number"
                  title="Mfg. Year"
                  name="OldMfgYr_3"
                  value={formData?.ExchVeh?.OldMfgYr_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-4 md:col-span-4 sm:col-span-6">
                <Einput
                  type="number"
                  title="KM."
                  name="OldKm_3"
                  value={formData?.ExchVeh?.OldKm_3}
                  handleInputChange={handleinput}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6">
          {/* Transaction Details Section */}
          <div className="relative border border-dark dark:border-white rounded mt-4">
            <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
              Transaction Details (3)
            </div>
            <div className="grid grid-cols-12 gap-2 p-3 pt-4">
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Eselect
                  title="Exchange Type"
                  option={ExchngeType3}
                  name="Exch_Type_3"
                  initialValue={formData?.ExchVeh?.Exch_Type_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Eselect
                  title="Evaluator Name"
                  option={DropDownData?.DropDownData?.EvaluatorData}
                  name="TV_Evaluator_3"
                  initialValue={formData?.ExchVeh?.TV_Evaluator_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Einput
                  type="number"
                  title="Purchase Amount"
                  name="TV_PurcAmt_3"
                  value={formData?.ExchVeh?.TV_PurcAmt_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Einput
                  type="number"
                  title="Exchange Amount"
                  name="OldAmount_3"
                  value={formData?.ExchVeh?.OldAmount_3}
                  handleInputChange={handleinput}
                  disabled
                  className="font-bold"
                />
              </div>
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Einput
                  type="number"
                  title="Loan Paid By Dir."
                  name="Loan_Paid_3"
                  value={formData?.ExchVeh?.Loan_Paid_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Einput
                  type="number"
                  title="3rd Party Insu. Amount"
                  name="Thirdparty_InsuAmt_3"
                  value={formData?.ExchVeh?.Thirdparty_InsuAmt_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Einput
                  type="number"
                  title="Net Amount"
                  name="TV_NetAmt_3"
                  value={formData?.ExchVeh?.TV_NetAmt_3}
                  handleInputChange={handleinput}
                />
              </div>
              <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
                <Einput
                  type="text"
                  title="JV No."
                  name="TV_JV_No3"
                  value={formData?.ExchVeh?.TV_JV_No3}
                  handleInputChange={handleinput}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Information Section */}
      <div className="relative border border-dark dark:border-white rounded mt-4">
        <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
          Customer Information (3)
        </div>
        <div className="grid grid-cols-12 gap-2 p-3 pt-4">
          <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
            <Eselect
              title="Relation With Customer"
              option={Relation3}
              name="Relation_3"
              initialValue={formData?.ExchVeh?.Relation_3}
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
              disabled
              className="font-bold"
            />
          </div>
          <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
            <Einput
              type="text"
              title="Customer ID"
              name="TVCust_Id_3"
              value={formData?.ExchVeh?.TVCust_Id_3}
              handleInputChange={handleinput}
              disabled
              className="font-bold"
            />
          </div>
          <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
            <Einput
              type="text"
              title="Customer PAN No."
              name="TV_PAN_3"
              value={formData?.ExchVeh?.TV_PAN_3}
              handleInputChange={handleinput}
              disabled
              className="font-bold"
            />
          </div>
        </div>
      </div>

      {/* Payment & Refurbishment Section */}
      <div className="relative border border-dark dark:border-white rounded mt-4">
        <div className="absolute -mt-3 left-4 bg-b300 dark:bg-dark uppercase rounded-lg dark:bg-gray-900 px-1.5 text-sm font-semibold text-gray-700 dark:text-gray-200">
          Payment & Refurbishment (3)
        </div>
        <div className="grid grid-cols-12 gap-2 p-3 pt-4">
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
              type="number"
              title="Proposed RF Cost"
              name="Refurb_Est_3"
              value={formData?.ExchVeh?.Refurb_Est_3}
              handleInputChange={handleinput}
            />
          </div>
          <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
            <Einput
              type="number"
              title="Actual RF Cost"
              name="Refurb_Act_3"
              value={formData?.ExchVeh?.Refurb_Act_3}
              handleInputChange={handleinput}
            />
          </div>
          <div className="col-span-12 lg:col-span-12 md:col-span-12 sm:col-span-12">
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
    </div>
  );
}
