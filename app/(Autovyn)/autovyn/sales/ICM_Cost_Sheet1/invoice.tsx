"use clicent";
import Echeckbox from "@/components/atoms/ECheckbox";
import { EButton } from "@/components/atoms/Ebutton";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import ATextArea from "@/components/textArea";
import { useState } from "react";
import { useFormData } from "./Context/FormDataContext";

const Invoice = ({DropDownData}) => {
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
    <div className="h-[400px] overflow-y-scroll">
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Inovice Branch"
            option={[]}
            name="GODW_SEQ"
            initialValue={formData.BhatiaInv?.GODW_SEQ}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="text"
            title="Model"
            name="MODEL_INV"
            value={formData.BhatiaInv?.MODEL_INV}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="text"
            title="Veh. Invoice Prefix"
            name="SALE_INV_PREFIX"
            value={formData.BhatiaInv?.SALE_INV_PREFIX}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6 ">
          <Einput
            type="text"
            title="Veh. Invoice No."
            name="Invoice_No"
            value={formData.BhatiaInv?.Invoice_No}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Desc."
            name="Modl_Desc"
            value={formData.BhatiaInv?.Modl_Desc}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="GST %"
            name="GST_PERCT"
            value={formData.BhatiaInv?.GST_PERCT}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="CESS %"
            name="CESS_PERCT"
            value={formData.BhatiaInv?.CESS_PERCT}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="HSN"
            name="HSN_No"
            value={formData.BhatiaInv?.HSN_No}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Chassis"
            name="VIN_INV"
            value={formData.BhatiaInv?.VIN_INV}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Customer"
            name="Ledger_Name"
            value={formData.BhatiaInv?.Ledger_Name}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Engine"
            name="Engn_No"
            value={formData.BhatiaInv?.ENG_Prefix}
            handleInputChange={handleinput}
            disabled={true}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Financier"
            option={[]}
            name="Financier"
            initialValue={formData.BhatiaInv?.Financier}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Color"
            option={[]}
            name="Color"
            initialValue={formData.BhatiaInv?.Color}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Eselect
            title="Customer Type"
            option={[]}
            name="Cust_Catg"
            initialValue={formData.BhatiaInv?.Cust_Catg}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="DHI Certificate No"
            name="DHI_No"
            value={formData.BhatiaInv?.DHI_No}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="date"
            title="DHI Certificate Date"
            name="DHI_Date"
            value={formData.BhatiaInv?.DHI_Date}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          {/* <Checkbox value={""} name=""></Checkbox> */}
          <Eselect
            title="Taxi Vehicle"
            option={[]}
            name="Taxi_Veh"
            initialValue={formData.BhatiaInv?.Taxi_Veh}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Place of Supply"
            name="Place_of_Supply"
            value={formData.BhatiaInv?.Place_of_Supply}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="SR Num (In Case CSD Cust)"
            name="SR_NUM"
            value={formData.BhatiaInv?.SR_NUM}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Veh Regn No."
            name="TC_NUMBER."
            value={formData.BhatiaInv?.TC_NUMBER}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-6 md:col-span-12 sm:col-span-12">
          <ATextArea
            rows={2}
            className="w-full dark:bg-primary dark:bg-opacity-10"
            title="Parmanent Address"
            name="Param_Address"
            value={formData.BhatiaInv?.Param_Address}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-6 md:col-span-12 sm:col-span-12">
          <ATextArea
            rows={2}
            className="w-full dark:bg-primary dark:bg-opacity-10"
            title="Delivery Address"
            name="Temp_Address"
            value={formData.BhatiaInv?.Temp_Address}
            handleInputChange={handleinput}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 border p-1">
        <div className="col-span-12 ">
          <p className="uppercase font-mono">Dicount + Cost Breakup</p>
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Vehicle Basic Price(Excluding GST)"
            name="Basic_Price"
            value={formData.BhatiaInv?.Basic_Price}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Consumer Discount"
            name="Cons_Disc"
            value={formData.BhatiaInv?.Cons_Disc}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="MSSF Offer"
            name="MSSF_Disc"
            value={formData.BhatiaInv?.MSSF_Disc}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Corp Offer"
            name="Corp_Disc"
            value={formData.BhatiaInv?.Corp_Disc}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Spl Scheme Discount"
            name="Spl_Scheme_Disc"
            value={formData.BhatiaInv?.Spl_Scheme_Disc}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Exch. offer"
            name="Exch_Disc"
            value={formData.BhatiaInv?.Exch_Disc}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Total Discount"
            name="Tot_Disc_Inv"
            value={formData.BhatiaInv?.Tot_Disc_Inv}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Assessable Value"
            name="Assessable_Value"
            value={formData.BhatiaInv?.Assessable_Value}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="CGST"
            name="CGST_Amt"
            value={formData.BhatiaInv?.CGST_Amt}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="SGST"
            name="SGST_Amt"
            value={formData.BhatiaInv?.SGST_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="IGST"
            name="IGST_Amt"
            value={formData.BhatiaInv?.IGST_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="CESS"
            name="Cess_Amt"
            value={formData.BhatiaInv?.Cess_Amt}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="TCS"
            name="TCS_AMT"
            value={formData.BhatiaInv?.TCS_AMT}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Total Amount"
            name="Totl_Amt"
            value={formData.BhatiaInv?.Totl_Amt}
            handleInputChange={handleinput}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 border p-1">
        <div className="col-span-12 ">
          <p className="uppercase font-mono">form-21 parameter</p>
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Class of Vehicle"
            name="Veh_Class"
            value={formData.BhatiaInv?.Veh_Class}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Fuel Used"
            name="Fuel_Type"
            value={formData.BhatiaInv?.Fuel_Type}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Maker's Name"
            name="Maker_Name"
            value={formData.BhatiaInv?.Maker_Name}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="No. of Cylinders"
            name="Cyl_Cnt"
            value={formData.BhatiaInv?.Cyl_Cnt}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Horse Power/Cubic Capacity"
            name="HP_CC"
            value={formData.BhatiaInv?.HP_CC}
            handleInputChange={handleinput}
          />
        </div>
        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Seating Capacity"
            name="Seat_Cap"
            value={formData.BhatiaInv?.Seat_Cap}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Month & year of Manufacturer"
            name="Mfg_Year"
            value={formData.BhatiaInv?.Mfg_Year}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Unladen Weight"
            name="Unld_Wt"
            value={formData.BhatiaInv?.Unld_Wt}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Maximum Axle Weight"
            name="Frnt_Axle"
            value={formData.BhatiaInv?.Frnt_Axle}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="number"
            title="Gross Veh. Weight"
            name="Modl_GVW"
            value={formData.BhatiaInv?.Modl_GVW}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Emmission Noms"
            name="Euro_Type"
            value={formData.BhatiaInv?.Euro_Type}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 lg:col-span-3 md:col-span-4 sm:col-span-6">
          <Einput
            type="text"
            title="Type Of Body"
            name="Body_Type"
            value={formData.BhatiaInv?.Body_Type}
            handleInputChange={handleinput}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 border p-1">
        <div className="col-span-12">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <Einput
                type="date"
                title="date"
                name="PI_Date"
                value={formData.BhatiaInv?.PI_Date}
                handleInputChange={handleinput}
              />
            </div>
            <div className="col-span-12 sm:col-span-6 lg:col-span-3 mt-4 lg:mt-6">
              <EButton
                className="flex justify-center w-full"
                variant={"update"}
              >
                Print Pre Invoice
              </EButton>
            </div>
            <div className="col-span-12 lg:col-span-6 mt-4 lg:mt-5">
              <ATextArea
                rows={1}
                className="w-full dark:bg-primary dark:bg-opacity-10"
                title=""
                name="Pre_Inv_Dtl"
                value={formData.BhatiaInv?.Pre_Inv_Dtl}
                handleInputChange={handleinput}
              />
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-12 sm:col-span-6">
              <Eselect
                title=""
                option={[]}
                name="Taxi_Vehicle"
                initialValue={formData.BhatiaInv?.Print_Inov}
                handleInputChange={handleinput}
              />
            </div>
            <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0 md:mt-2">
              <EButton
                className="flex w-full justify-center"
                variant={"update"}
              >
                Print Invoice Copy
              </EButton>
            </div>
            <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0 flex justify-center">
              <Echeckbox
                name=""
                label="Pre-printed Paper"
                value=""
                handleInputChange={handleinput}
              />
            </div>
            <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0">
              <EButton
                className="flex w-full justify-center"
                variant={"update"}
              >
                Sale Certificate
              </EButton>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 mt-4 lg:mt-0">
          <ATextArea
            rows={3}
            className="w-full dark:bg-primary dark:bg-opacity-10"
            title=""
            name="Print_Inov_Copy"
            value={formData.BhatiaInv?.Print_Inov_Copy}
            handleInputChange={handleinput}
          />
        </div>

        <div className="col-span-12 mt-4">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 sm:col-span-6">
              <div className="grid grid-cols-12">
                <div className="col-span-12 sm:col-span-6 "></div>
                <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0">
                  <EButton
                    className="flex w-full justify-center"
                    variant={"print"}
                  >
                    Invoice Cancellation
                  </EButton>
                </div>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-6 mt-4 sm:mt-0">
              <ATextArea
                rows={2}
                className="w-full dark:bg-primary dark:bg-opacity-10"
                title=""
                name=""
                value={formData.BhatiaInv?.ddd}
                handleInputChange={handleinput}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Invoice;
