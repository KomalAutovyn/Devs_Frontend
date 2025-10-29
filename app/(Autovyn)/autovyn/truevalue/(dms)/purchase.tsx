"use client";
import { EButton } from "@/components/atoms/Ebutton";

import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import { useEffect } from "react";
import axios from "axios";

const Purchaseform = () => {
  const { formData, setFormData } = useFormData();

  const handleinput = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        [name]: value,
      },
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        [name]: value,
      },
    }));
  };

  const calculaterf = () => {
    let rfworkshop = parseFloat(formData.TvIcmDtl?.RF_WORKSHOP || 0);
    let rfbodyshop = parseFloat(formData.TvIcmDtl?.RF_BODYSHOP || 0);
    let rf = rfworkshop + rfbodyshop;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        RF: rf.toFixed(2),
      },
    }));
  };

  useEffect(() => {
    calculaterf();
  }, [formData.TvIcmDtl?.RF_WORKSHOP, formData.TvIcmDtl?.RF_BODYSHOP]);

  const saleprice = () => {
    let purchasecost = parseFloat(formData.TvIcmMst?.PURCHASE_COST);
    let salep = parseFloat(formData.TvIcmDtl?.EXPECT_SALEPERCT);
    let salevalue = parseFloat(formData.TvIcmDtl?.EXPECT_SALEVAL);
    let saleamount = (purchasecost * salep) / 100 + purchasecost || 0;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        EXPECT_SALEVAL: saleamount.toFixed(2),
      },
    }));
  };

  useEffect(() => {
    saleprice();
  }, [formData.TvIcmDtl?.EXPECT_SALEPERCT, formData.TvIcmDtl?.EXPECT_SALEVAL]);

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      TvIcmDtl: {
        ...prevData.TvIcmDtl,
        RF: formData.TvIcmDtl?.RF,
      },
    }));
  }, []);

  //totalexpanses
  useEffect(() => {
    totalexp();
  }, [
    formData.TvIcmMst?.PURCHASE_COST,
    formData.TvIcmMst?.totalexpenses,
    formData.TvIcmDtl?.RF,
    formData.TvIcmDtl?.PUR_MGA_EXP,
    formData.TvIcmDtl?.PUR_INS_EXP,
    formData.TvIcmDtl?.PUR_WARR_EXP,
    formData.TvIcmDtl?.PUR_EXCH_EXP,
    formData.TvIcmDtl?.PUR_OTHER_EXP,
    formData.TvIcmDtl?.PUR_FUEL_EXP,
    formData.TvIcmDtl?.PUR_INTEREST_EXP,
  ]);

  const totalexp = () => {
    const PURCHASE_COST = parseFloat(formData.TvIcmMst?.PURCHASE_COST || 0);
    const PUR_MGA_EXP = parseFloat(formData.TvIcmDtl?.PUR_MGA_EXP || 0);
    const RF = parseFloat(formData.TvIcmDtl?.RF || 0);
    const PUR_INS_EXP = parseFloat(formData.TvIcmDtl?.PUR_INS_EXP || 0);
    const PUR_MNGMT_EXP = parseFloat(formData?.TvIcmDtl?.PUR_MNGMT_EXP || 0);
    const PUR_WARR_EXP = parseFloat(formData.TvIcmDtl?.PUR_WARR_EXP || 0);
    const PUR_EXCH_EXP = parseFloat(formData.TvIcmDtl?.PUR_EXCH_EXP || 0);
    const PUR_OTHER_EXP = parseFloat(formData.TvIcmDtl?.PUR_OTHER_EXP || 0);
    const PUR_FUEL_EXP = parseFloat(formData.TvIcmDtl?.PUR_FUEL_EXP || 0);
    const PUR_INTEREST_EXP = parseFloat(
      formData.TvIcmDtl?.PUR_INTEREST_EXP || 0
    );

    const total =
      PUR_MNGMT_EXP +
      PURCHASE_COST +
      RF +
      PUR_MGA_EXP +
      PUR_INS_EXP +
      PUR_WARR_EXP +
      PUR_EXCH_EXP +
      PUR_OTHER_EXP +
      PUR_FUEL_EXP +
      PUR_INTEREST_EXP;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        totalexpenses: total.toFixed(2),
      },
    }));
  };

  const search = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvView`,
        {
          multi_loc: user?.branch,
          TV_PUR_INV: formData.TvIcmMst?.TV_PUR_INV,
          VEHREGNO: formData.TvIcmMst?.VEHREGNO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result);
      const updatedFormData = {
        ...result.data,
        TvIcmMst: {
          ...result.data.TvIcmMst,
          LOC_CODE: user?.branch,
        },
      };
      // updatedFormData.valueforsave =false;
      // updatedFormData.valueforupdate =true;
      // updatedFormData.printvalue=true;

      setFormData(updatedFormData);
      // back();
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  const trimTimeFromIsoDate = (isoDate) => {
    if (!isoDate) return "";
    const datePart = isoDate.split("T")[0];
    return datePart;
  };


  return (
    <div className="grid grid-cols-12   gap-x-2 ">
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          redlabel="*"
          title="Buying ID"
          name="TV_PUR_INV"
          value={formData.TvIcmMst?.TV_PUR_INV}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
     
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          redlabel="*"
          title="Vehicle Reg. number"
          name="VEHREGNO"
          value={formData.TvIcmMst?.VEHREGNO}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          redlabel="*"
          title="Seller Name"
          name="SELLER_NAME"
          value={formData.TvIcmMst?.SELLER_NAME}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          redlabel="*"
          title="Chasis number"
          name="CHAS_NO"
          value={formData.TvIcmMst?.CHAS_NO}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          redlabel="*"
          title="Vehicle Engine No"
          name="ENGINE_NO"
          value={formData.TvIcmMst?.ENGINE_NO}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          redlabel="*"
          title="Model Variant"
          name="MODEL_VARIANT"
          value={formData.TvIcmMst?.MODEL_VARIANT}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          title="Registration Year"
          name="REG_YEAR"
            redlabel="*"
          value={formData.TvIcmMst?.REG_YEAR}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          title="Vehicle Type"
          name="VEH_TYPE"
            redlabel="*"
          value={formData.TvIcmMst?.VEH_TYPE}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
         disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="date"
          redlabel="*"
          title="Purchase Date"
          name="PUR_DATE"
          value={trimTimeFromIsoDate(formData.TvIcmMst?.PUR_DATE)}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          redlabel="*"
          title="Purchase Cost"
          name="PURCHASE_COST"
          value={formData.TvIcmMst?.PURCHASE_COST}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="MGA"
          name="PUR_MGA_EXP"
          value={formData.TvIcmDtl?.PUR_MGA_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Insurance Expenses"
          name="PUR_INS_EXP"
          value={formData.TvIcmDtl?.PUR_INS_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="RF Workshop"
          name="RF_WORKSHOP"
          value={formData.TvIcmDtl?.RF_WORKSHOP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="RF Bodyshop"
          name="RF_BODYSHOP"
          value={formData.TvIcmDtl?.RF_BODYSHOP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Rf"
          name="RF"
          value={formData.TvIcmDtl?.RF}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Warranty Cost"
          name="PUR_WARR_EXP"
          value={formData.TvIcmDtl?.PUR_WARR_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Management Fees"
          name="PUR_MNGMT_EXP"
          value={formData?.TvIcmDtl?.PUR_MNGMT_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Exchange Expenses "
          name="PUR_EXCH_EXP"
          value={formData.TvIcmDtl?.PUR_EXCH_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Fuel Expenses "
          name="PUR_FUEL_EXP"
          value={formData.TvIcmDtl?.PUR_FUEL_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Interest Expenses"
          name="PUR_INTEREST_EXP"
          value={formData.TvIcmDtl?.PUR_INTEREST_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Others Expenses"
          name="PUR_OTHER_EXP"
          value={formData.TvIcmDtl?.PUR_OTHER_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Top-Up Loan "
          name="PUR_TOPUP_EXP"
          value={formData.TvIcmDtl?.PUR_TOPUP_EXP}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Car-Loan  "
          name="PUR_CARLOAN_EXP"
          value={formData.TvIcmDtl?.PUR_CARLOAN_EXP}
          handleInputChange={handleinput}
        />
      </div>

      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
            redlabel="*"
          title="Evaluator Name"
          name="PUR_EVAL_NAME"
          value={formData.TvIcmMst?.PUR_EVAL_NAME}
          handleInputChange={handleinput}
          readOnly={true}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          title="Expected Sale Price(%) "
          name="EXPECT_SALEPERCT"
          value={formData.TvIcmDtl?.EXPECT_SALEPERCT}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-3 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="number"
          className="text-right"
          title="Expected Sale Price "
          name="EXPECT_SALEVAL"
          value={formData.TvIcmDtl?.EXPECT_SALEVAL}
          handleInputChange={handleinput}
        />
      </div>

      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
                   disabled={formData?.clickedondelivered ? true : formData?.TvIcmMst?.Appr_1_Stat != null ? true :false}
          type="text"
          title="Remarks "
          name="REMARKS"
            redlabel="*"
          value={formData.TvIcmMst?.REMARKS}
          handleInputChange={handleinput}
        />
      </div>
    </div>
  );
};

export default Purchaseform;
