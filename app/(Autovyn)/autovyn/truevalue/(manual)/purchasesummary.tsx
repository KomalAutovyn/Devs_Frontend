"use client";

import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";

const Purchasesummary = () => {
  const { formData, setFormData } = useFormData();
  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      Created_by: user?.name,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        [name]: value,
      },
    }));
    localStorage.setItem("formData", JSON.stringify(formData));
  };

  return (
    <>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Purchase Cost"
          value={formData.TvIcmMst?.PURCHASE_COST}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Rf"
          value={formData.TvIcmDtl ? formData.TvIcmDtl.RF : 0}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right "
          title="Mga"
          name="PUR_MGA_EXP"
          value={formData.TvIcmDtl?.PUR_MGA_EXP}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>

      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Insurance Expenses"
          name="PUR_INS_EXP"
          value={formData.TvIcmDtl?.PUR_INS_EXP}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>

      {/* new */}
      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="RTO Expenses"
          name="PUR_CARR_EXP"
          value={formData.TvIcmDtl?.PUR_CARR_EXP}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Exchange Expenses "
          name="PUR_EXCH_EXP"
          value={formData.TvIcmDtl?.PUR_EXCH_EXP}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>

      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Interest Expenses"
          name="PUR_INTEREST_EXP"
          value={formData.TvIcmDtl?.PUR_INTEREST_EXP}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          disabled={true}
          type="number"
          className="text-right"
          title="Fuel Expenses"
          name="PUR_FUEL_EXP"
          value={formData.TvIcmDtl?.PUR_FUEL_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          disabled={true}
          type="number"
          className="text-right"
          title="Management Fees"
          name="PUR_MNGMT_EXP"
          value={formData.TvIcmDtl?.PUR_MNGMT_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Other Expenses"
          name="PUR_OTHER_EXP"
          value={formData.TvIcmDtl?.PUR_OTHER_EXP}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Total Expenses"
          name="totalexpenses"
          value={formData.TvIcmMst?.totalexpenses}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      {/* new */}
      <div className="lg:col-span-6  md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Suggested Sale Price"
          name="EXPECT_SALEVAL"
          value={formData.TvIcmDtl?.EXPECT_SALEVAL}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
    </>
  );
};

export default Purchasesummary;
