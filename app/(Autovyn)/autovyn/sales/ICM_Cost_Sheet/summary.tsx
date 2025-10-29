"use client";

import Einput from "@/components/atoms/Einput";
import { useFormData } from "./Context/FormDataContext";
import SmallTitle from "@/components/atoms/smallTitle";
import { useEffect } from "react";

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

  useEffect(() => {
    setFormData((prevData) => {
      const onRoadPrice = parseFloat(prevData.IcmMst.OnRoad_Price) || 0;
      const dmsReceipt = parseFloat(prevData.IcmMst.Rect_Tot) || 0;
      const nonDmsReceipt = parseFloat(prevData.IcmMst.Bank_Rcpt) || 0;
      const trueValueJV = parseFloat(prevData.IcmMst.TV_AMT) || 0;
      const poAmount = parseFloat(prevData.IcmMst.PO_Amt) || 0;
      const doAmount = parseFloat(prevData.IcmMst.DO_AMT) || 0;

      // **Calculate Net Balance**
      const netBalance =
        onRoadPrice - (dmsReceipt + nonDmsReceipt + trueValueJV + poAmount + doAmount);

      return {
        ...prevData,
        IcmMst: {
          ...prevData.IcmMst,
          Net_Bal: netBalance, // **Set the calculated Net Balance**
        },
      };
    });
  }, [
    formData.IcmMst.OnRoad_Price,
    formData.IcmMst.Rect_Tot,
    formData.IcmMst.Bank_Rcpt,
    formData.IcmMst.TV_AMT,
    formData.IcmMst.PO_Amt,
    formData.IcmMst.DO_AMT,
  ]); // **Triggers when any of these values change**

  const formatNumber = (value: any) => {
    return value !== undefined && value !== null && !isNaN(Number(value))
      ? Number(value).toFixed(2)
      : "";
  };


  return (
    <>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Ex.Showroom"
          value={formatNumber(formData.IcmDtl?.MRP_Price)}
          disabled={true}
          // style={{ backgroundColor: "#fffae6",  opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Ins. Amount"
          value={formatNumber(formData.IcmDtl?.Ins_Pric)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Ew Chrgs"
          name="EW_Pric"
          value={formatNumber(formData.IcmDtl?.EW_Pric)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="CPP Chrgs"
          name="PPC_Chrgs"
          value={formatNumber(formData.IcmDtl?.PPC_Chrgs)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="RTO"
          name="RTO_Pric"
          value={formatNumber(formData.IcmDtl?.RTO_Pric)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="RTO Plate"
          name="PUR_INS_EXP"
          value={formatNumber(formData.TvIcmDtl?.PUR_INS_EXP)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      {/* new */}
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="MGA"
          name="MGA_Pric"
          value={formatNumber(formData.IcmDtl?.MGA_Pric)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Non MGA"
          name="NonMGA_Oth"
          value={formatNumber(formData.IcmDtl?.NonMGA_Oth)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Nexa/Auto Card"
          name="Nexa_Card"
          value={formatNumber(formData.IcmDtl?.Nexa_Card)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Fastag"
          name="FasTag"
          value={formatNumber(formData.IcmDtl?.FasTag)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="TCS Deduction"
          name="TCS_PERC"
          value={formatNumber(formData.IcmDtl?.TCS_PERC)}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Transportation"
          name="HPN_Chrgs"
          value={formatNumber(formData.IcmDtl?.HPN_Chrgs)}
          handleInputChange={handleinput}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Parking"
          name="Parking_Tax"
          value={formatNumber(formData.IcmDtl?.Parking_Tax)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="RC"
          name="RC_Card"
          value={formatNumber(formData.IcmDtl?.RC_Card)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Choice No."
          name="Choice_No"
          value={formatNumber(formData.IcmDtl?.Choice_No)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      {/* new */}
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="PAN Card Chrgs"
          name="PAN_Card"
          value={formatNumber(formData.IcmDtl?.PAN_Card)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Cr. Card Charges"
          name="Card_Charges"
          value={formatNumber(formData.IcmDtl?.Card_Charges)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="DIMS Charges"
          name="MCP_Chrgs"
          value={formatNumber(formData.IcmDtl?.MCP_Chrgs)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-12 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Meter/Patti"
          name="Meter_Patti"
          value={formatNumber(formData.IcmDtl?.Meter_Patti)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      {/* <hr className="col-span-12 w-full"/> */}
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Cost Of Vehicle"
          name="Veh_Cost"
          value={formatNumber(formData.IcmMst?.Veh_Cost)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Total Discount"
          name="Totl_Disc"
          value={formatNumber(formData.IcmMst?.Totl_Disc)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Net Invoice Amt"
          name="Seva_Oth"
          value={formatNumber(formData.IcmDtl?.Seva_Oth)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>
      {/* <hr className="col-span-12 w-full "/> */}

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="On Road Price"
          name="OnRoad_Price"
          value={formatNumber(formData.IcmMst?.OnRoad_Price)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="DMS Receipt"
          name="Rect_Tot"
          value={formatNumber(formData.IcmMst?.Rect_Tot)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Non DMS Receipt"
          name="Bank_Rcpt"
          value={formatNumber(formData.IcmMst?.Bank_Rcpt)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>



      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="True Value JV"
          name="TV_AMT"
          value={formatNumber(formData.IcmMst?.TV_AMT)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="Do Amt"
          name="DO_AMT"
          value={formatNumber(formData.IcmMst?.DO_AMT)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6]"
          title="PO Amt"
          name="PO_Amt"
          value={formatNumber(formData.IcmMst?.PO_Amt)}
          handleInputChange={handleinput}
          disabled={true}
          // style={{ backgroundColor: "#fffae6", opacity: 0.7 }}
        />
      </div>

      <div className="lg:col-span-4 md:col-span-3 col-span-12">
        <Einput
          type="number"
          className="text-right font-bold bg-[#fffae6] opacity-70"
          title="Net Balance"
          name="Net_Bal"
          value={formatNumber(formData.IcmMst?.Net_Bal)}
          handleInputChange={handleinput}
          disabled={true}
           
        />
      </div>

      <div className="lg:col-span-6 md:col-span-6 col-span-12 flex items-end justify-center">
        {formData?.IcmMst?.Net_Bal && <p className="font-semibold  text-exit uppercase gap-x-7 text-[17px]">
          Rs.{" "}
          {formData.IcmMst?.Net_Bal < 0
            ? `- ${formatNumber(Math.abs(formData.IcmMst?.Net_Bal || ""))} Excess`
            : formData.IcmMst?.Net_Bal > 0
              ? `${formatNumber(formData.IcmMst?.Net_Bal)} Short`
              : ""}
        </p>}
      </div>

    </>
  );
};

export default Summary;
