"use clicent";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import SmallTitle from "@/components/atoms/smallTitle";
import { useState } from "react";

export default function Exchange(DropDownData) {
  const [formData, setFormData] = useState({
    Customer_Name: "",
    Finc_HYP: "",
    Branch: "",
    Fin_Do_Amt: "",
    Fin_PF_Chang: "",
    Veh_Code: "",
    Color: "",
    VIN: "",
    Chass_No: "",
    Engine_No: "",
    DSE: "",
    ERF_DSE: "",
    DSE_TL: "",
    ERP_TL: "",
    Payout_Age: "",
    Fin_Payout: "",
    Gst_Amt: "",
    Total_fin_pay: "",
    Lon_Disb_Stat: "",
    Bank_Name: "",
    Account_No: "",
    Received_Amt: "",
    Credit_Ref: "",
    Remark: "",
  });

  const handleinput = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  return (
    <div>
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer Name"
            name="Customer_Name"
            value={formData?.Customer_Name}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="text"
            title="Financer/HYP/HP"
            name="Finc_HYP"
            value={formData?.Finc_HYP}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Eselect
            title="Branch"
            option={[]}
            name="Branch"
            initialValue={formData?.Branch}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Fin. Do Amt"
            name="Fin_Do_Amt"
            value={formData?.Fin_Do_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Veh. Group/Code"
            name="Veh_Code"
            value={formData?.Veh_Code}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Color"
            option={[]}
            name="Color"
            initialValue={formData?.Color}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Chassis No"
            name="Chass_No"
            value={formData?.Chass_No}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Engine No."
            name="Engine_No"
            value={formData?.Engine_No}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="DMS/DSE"
            option={[]}
            name="DSE"
            initialValue={formData?.DSE}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="ERF DSE"
            name="ERF_DSE"
            value={formData?.ERF_DSE}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="DSE/TL"
            option={[]}
            name="DSE_TL"
            initialValue={formData?.DSE_TL}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="ERP TL"
            name="ERP_TL"
            value={formData?.ERP_TL}
            handleInputChange={handleinput}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 p-1">
        <div className="col-span-12 ">
          <SmallTitle text={"Fill By Finance Team"} />
          <hr></hr>
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Payout % Age"
            name="Payout_Age"
            value={formData?.Payout_Age}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Fin Payout"
            name="Fin_Payout"
            value={formData?.Fin_Payout}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Gst Amt"
            name="Gst_Amt"
            value={formData?.Gst_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Total Fin. Payout"
            name="Total_fin_pay"
            value={formData?.Total_fin_pay}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Lon Disbursement Status"
            option={[]}
            name="Lon_Disb_Stat"
            initialValue={formData?.Lon_Disb_Stat}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Bank Name"
            name="Bank_Name"
            value={formData?.Bank_Name}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="date"
            title="Account No"
            name="Account_No"
            value={formData?.Account_No}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Received Amount"
            name="Received_Amt"
            value={formData?.Received_Amt}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Credit Ref"
            name="Credit_Ref"
            value={formData?.Credit_Ref}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-9 md:col-span-12 sm:col-span-12">
          <Einput
            type="text"
            title="Remark"
            name="Remark"
            value={formData?.Remark}
            handleInputChange={handleinput}
          />
        </div>
      </div>
    </div>
  );
}
