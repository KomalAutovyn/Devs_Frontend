"use client";

import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import AButton from "@/components/atoms/Buttton";
import { useEffect, useState } from "react";

const Salesummary = () => {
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

  useEffect(() => {
    pendingfinamt();
  }, [formData.TvIcmDtl?.TTL_CTC, formData.TvIcmDtl?.NET_FIN_AMT]);

  const pendingfinamt = () => {
    const totalamt = parseFloat(formData.TvIcmDtl?.TTL_CTC || 0);
    const netfinanceamount = parseFloat(formData.TvIcmDtl?.NET_FIN_AMT || 0);
    const total = totalamt - netfinanceamount;
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        pendingamtafterfinace: total.toFixed(2),
      },
    }));
  };

  const shortamt = () => {
    const pendingamtafterfinace = parseFloat(
      formData.TvIcmMst?.pendingamtafterfinace || 0
    );
    const totalTableAmount = parseFloat(
      formData.TvIcmMst?.totalTableAmount || 0
    ); // Access totalTableAmount from state directly
    const total = pendingamtafterfinace - totalTableAmount;

    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        short: total.toFixed(2),
      },
    }));
  };

  useEffect(() => {
    shortamt();
  }, [
    formData.TvIcmMst?.pendingamtafterfinace,
    formData.TvIcmMst?.totalTableAmount,
  ]);

  return (
    <>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Sale Inv Amt"
          name="SALE_INV_AMT"
          value={formData.TvIcmDtl?.SALE_INV_AMT}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>

      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="Total Margin"
          type="number"
          className="text-right"
          name="TOTAL_MARGIN"
          value={formData.TvIcmDtl?.TOTAL_MARGIN}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      {/* new */}
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="Taxable Value"
          type="number"
          className="text-right"
          name="TOTAL_VALUE"
          value={formData.TvIcmDtl?.TOTAL_VALUE}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="GST Amount "
          type="number"
          className="text-right"
          name="GST_AMT"
          value={formData.TvIcmDtl?.GST_AMT}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="RTO"
          name="SALE_RTO"
          type="number"
          className="text-right"
          value={formData.TvIcmDtl?.SALE_RTO}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="Insurance  "
          type="number"
          className="text-right"
          name="SALE_INS"
          value={formData.TvIcmDtl?.SALE_INS}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="EW Amount"
          name="SALE_EW"
          type="number"
          className="text-right"
          value={formData.TvIcmDtl?.SALE_EW}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="Other Charges "
          type="number"
          className="text-right"
          name="SALE_OC"
          value={formData.TvIcmDtl?.SALE_OC}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>

      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="Total Discount"
          type="number"
          className="text-right"
          name="SALE_DISC"
          value={formData.TvIcmDtl?.SALE_DISC}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          title="Total Customer Cost"
          type="number"
          className="text-right"
          name="TTL_CTC"
          value={formData.TvIcmDtl?.TTL_CTC}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Net Finance Amt "
          name="NET_FIN_AMT"
          value={formData.TvIcmDtl?.NET_FIN_AMT}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Pending Amt After Finance"
          value={formData.TvIcmMst?.pendingamtafterfinace}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Total Amount Recieved "
          value={formData?.TvIcmMst?.totalTableAmount}
          disabled={true}
        />
      </div>
      {/* new */}
      <div className="lg:col-span-6 md:col-span-6 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="pending/Excess Amt"
          value={formData.TvIcmMst?.short}
          disabled={true}
        />
      </div>
      <div className="lg:col-span-12 md:col-span-12 col-span-12">
        <Einput
          type="number"
          className="text-right"
          title="Net P&L"
          className="text-right"
          name="NET_PNL"
          value={formData.TvIcmDtl?.NET_PNL}
          handleInputChange={handleinput}
          disabled={true}
        />
      </div>
    </>
  );
};

export default Salesummary;
