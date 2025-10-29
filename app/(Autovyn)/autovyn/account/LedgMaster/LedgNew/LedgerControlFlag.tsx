"use client";

import Acheckbox from "@/components/atoms/Checkbox";
 
import { useFormData } from "../Context/FormDataContext";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useEffect, useState } from "react";
import Einput from "@/components/atoms/Einput";

const LedgerControlFlag = () => {
  const { formData, setFormData } = useFormData();

  const handleInputChange = (name, checked) => {
    setFormData((prevFormData) => {
      if (name === "All_Br1" && checked) {
        return {
          ...prevFormData,
          All_Br1: true,
          IsIB: false,
        };
      } else if (name === "IsIB" && checked) {
        return {
          ...prevFormData,
          All_Br1: false,
          IsIB: true,
        };
      } else {
        return {
          ...prevFormData,
          [name]: checked,
        };
      }
    });
  };
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="lg:col-span-4 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="text-center">
          <MediumTitle text="Ledger Flag" />
          <hr className=" text-body-color m-3" />
        </div>
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="Exc_Div"
              value={formData.Exc_Div}
              handleInputChange={handleInputChange}
              label="Emp. related Expenses"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="HSBC_Flag"
              value={formData.HSBC_Flag}
              handleInputChange={handleInputChange}
              label="HSBC Flag"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IsBilltoBill"
              value={formData.IsBilltoBill}
              handleInputChange={handleInputChange}
              label="Allow Bill to Bill"
            />
          </div>
          {/* <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="All_Br"
              value={formData.All_Br}
              handleInputChange={handleInputChange}
              label="Ledgerview multibranch"
            />
          </div> */}
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="Cntrl_Acnt"
              value={formData.Cntrl_Acnt}
              handleInputChange={handleInputChange}
              label="BI Control Account"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="Insu_Cntrl"
              value={formData.Insu_Cntrl}
              handleInputChange={handleInputChange}
              label="Insu. con. A/c"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="All_Br1"
              value={formData.All_Br1}
              handleInputChange={handleInputChange}
              label="Make generic"
              checked={formData.All_Br1}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="Item_Post"
              value={formData.Item_Post}
              handleInputChange={handleInputChange}
              label="Posting on Hold"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IsLockManual"
              value={formData.IsLockManual}
              handleInputChange={handleInputChange}
              label="Lock Manual Entry"
            />
          </div>
          {formData.IsLockManual && (
            <>
              <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
                <Einput
                  type="date"
                  name="ManualLock_From"
                  title="Locked from(date)"
                  value={formData.ManualLock_From}
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
                <Einput
                  type="date"
                  name="PostHold_From"
                  title="Effective UpTo (Date)"
                  value={formData.PostHold_From}
                  handleInputChange={handleInputChange}
                />
              </div>
            </>
          )}
        </div>
      </div>
      <div className="lg:col-span-4 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="text-center">
          <MediumTitle text="Inventry Funding Account" />
          <hr className=" text-body-color m-3" />
        </div>
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-12 md:col-span-6 col-span-12">
            <Acheckbox
              name="IsInvFund"
              value={formData.IsInvFund}
              handleInputChange={handleInputChange}
              label="Enable Inventory Account"
            />
          </div>

          <div className="lg:col-span-12 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="number"
              name="OD_Ageing"
              title="Inventory Funding Days Limit"
              value={formData.OD_Ageing}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="number"
              name="NormalInt"
              title="Normal Interest Rate"
              value={formData.NormalInt}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="number"
              name="OverDueInt"
              title="Overdue Interest Rate"
              value={formData.OverDueInt}
              handleInputChange={handleInputChange}
            />
          </div>
        </div>
      </div>
      <div className="lg:col-span-4 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
        <div className="text-center">
          <MediumTitle text="Interbanch flag" />
          <hr className=" text-body-color m-3" />
        </div>
        <div className="grid grid-cols-12 gap-2 p-4">
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IsIB"
              value={formData.IsIB}
              handleInputChange={handleInputChange}
              label="Interbranch Enable"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IsPost"
              value={formData.IsPost}
              handleInputChange={handleInputChange}
              label="Direct Post"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IsDr"
              value={formData.IsDr}
              handleInputChange={handleInputChange}
              label="Allow Debit Entry"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IsCr"
              value={formData.IsCr}
              handleInputChange={handleInputChange}
              label="Allow Credit Entry"
            />
          </div>
          {formData.IsIB && (
            <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
              <Einput
                type="date"
                name="IB_Locked"
                title="Interbranch Entry Locked"
                value={formData.IB_Locked}
                handleInputChange={handleInputChange}
              />
            </div>
          )}
          <div className="lg:col-span-6 md:col-span-6 col-span-12 pt-2">
            <Einput
              type="number"
              name="BackDays"
              title="Allow Backdays"
              value={formData.BackDays}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IB_NewRef"
              value={formData.IB_NewRef}
              handleInputChange={handleInputChange}
              label="Cash/Bank Reference Type: New Refy"
            />
          </div>
          <div className="lg:col-span-6 md:col-span-6 col-span-12">
            <Acheckbox
              name="IB_AgnstRef"
              value={formData.IB_AgnstRef}
              handleInputChange={handleInputChange}
              label="Cash/Bank Reference Type: Against Ref"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default LedgerControlFlag;
