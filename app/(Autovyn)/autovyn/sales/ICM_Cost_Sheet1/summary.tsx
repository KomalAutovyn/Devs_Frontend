"use client";

import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import SmallTitle from "@/components/atoms/smallTitle";

const Summary = () => {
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
       
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Ex.Showroom"
            value={formData.TvIcmMst?.PURCHASE_COST}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Ins. Amount"
            value={formData.TvIcmDtl ? formData.TvIcmDtl.RF : 0}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right "
            title="Ew Chrgs"
            name="PUR_MGA_EXP"
            value={formData.TvIcmDtl?.PUR_MGA_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right "
            title="PPC Chrgs"
            name="PUR_MGA_EXP"
            value={formData.TvIcmDtl?.PUR_MGA_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="RTO + N.Plate"
            name="PUR_INS_EXP"
            value={formData.TvIcmDtl?.PUR_INS_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        {/* new */}
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="MGA"
            name="PUR_CARR_EXP"
            value={formData.TvIcmDtl?.PUR_CARR_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Non MGA"
            name="PUR_CARR_EXP"
            value={formData.TvIcmDtl?.PUR_CARR_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Nexa/Auto Card"
            name="PUR_EXCH_EXP"
            value={formData.TvIcmDtl?.PUR_EXCH_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Fastag"
            name="PUR_INTEREST_EXP"
            value={formData.TvIcmDtl?.PUR_INTEREST_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            disabled={true}
            type="number"
            className="text-right"
            title="TCS Deduction"
            name="PUR_FUEL_EXP"
            value={formData.TvIcmDtl?.PUR_FUEL_EXP}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            disabled={true}
            type="number"
            className="text-right"
            title="Transportation"
            name="PUR_MNGMT_EXP"
            value={formData.TvIcmDtl?.PUR_MNGMT_EXP}
            handleInputChange={handleinput}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="CNG + Parking"
            name="PUR_OTHER_EXP"
            value={formData.TvIcmDtl?.PUR_OTHER_EXP}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="RC"
            name="totalexpenses"
            value={formData.TvIcmMst?.totalexpenses}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Choice No."
            name="totalexpenses"
            value={formData.TvIcmMst?.totalexpenses}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        {/* new */}
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="PAN Card Chrgs"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Meter/Patti"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="DIMS Charges"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Cost Of Vehicle"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Total Discount"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Net Invoice Amt"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="On Road Price"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="DMS Receipt"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Non DMS Receipt"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Cr. Card Charges"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="True Value JV"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Do Amt"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="PO Amt"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="lg:col-span-4 md:col-span-3 col-span-12">
          <Einput
            type="number"
            className="text-right"
            title="Net Balance"
            name="EXPECT_SALEVAL"
            value={formData.TvIcmDtl?.EXPECT_SALEVAL}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
       
    </>
  );
};

export default Summary;
