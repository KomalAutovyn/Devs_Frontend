"use client";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import DataTable from "@/components/Templates/reactTable";
import React, { useEffect, useState } from "react";

import { FaUsers } from "react-icons/fa";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";

import { useFormData } from "../Context/FormDataContext";
import LedgViewTable from "./LedgViewtable";
import { MdAccountCircle } from "react-icons/md";
import { Button } from "@/components/ui/button";

const LedgerView = () => {
  const { formData, setFormData } = useFormData();
  const [tabledata, setTabledata] = useState([]);
  const user = useCurrentUser();
  const router = useRouter();
  const columns = [
    {
      Header: "Ledger Name",
      accessor: "Ledg_Name",
      width: 10,
      align: "left",
    },
    {
      Header: "Ledger Abbreviation",
      accessor: "Ledg_Abbr",
      width: 10,
      align: "left",
    },
    {
      Header: "Ledger Code",
      accessor: "Ledg_Code",
      width: 10,
      align: "center",
    },
    {
      Header: "Group Name",
      accessor: "Group_Name",
      width: 10,
      align: "left",
    },
    {
      Header: "Godown Name",
      accessor: "Godw_Name",
      width: 10,
      align: "left",
    },
  ];

  const onDoubleClick = (row) => {
    setFormData({
      Ledg_Code: null,
      Ledg_Name: null,
      Ledg_Add6: null,
      Exc_Comm: null,
      Group_Code: null,
      Group_Path: null,
      Loc_code: null,
      Created_By: null,
      Post_Branch: null,
      Ledg_Abbr: null,
      GrpPath: null,
      State_Code: null,
      Ledg_Pan: null,
      Form60: false,
      GSTTYPE: null,
      GST_No: null,
      PARTYTYPE: null,
      Country: "INDIA",
      MSME: null,
      IsEComerce: null,
      ECC_No: null,
      Ledg_Tin: null,
      Ledg_Name3: null,
      Ledg_Ph1: null,
      Ledg_Email: null,
      Ledg_Ph2: null,
      Ledg_PIN: null,
      Dist_Code: null,
      Teh_Code: null,
      Ledg_Add1: null,
      Ledg_Add2: null,
      GST_Type: null,
      COMP_ACT_GRP: null,
      Party_IRN: null,
      Chap_Head: null,
      itemType: null,
      GST: null,
      Exc_Div: null,
      HSBC_Flag: null,
      IsBilltoBill: null,
      All_Br: null,
      Cntrl_Acnt: null,
      Insu_CC: null,
      Item_Post: null,
      IsLockManual: null,
      ManualLock_From: null,
      PostHold_From: null,
      IsInvFund: null,
      OD_Ageing: null,
      NormalInt: null,
      OverDueInt: null,
      IsIB: null,
      IsPost: null,
      IsDr: null,
      IsCr: null,
      IB_Locked: null,
      BackDays: null,
      IB_NewRef: null,
      IB_AgnstRef: null,
      Bank_Type: null,
      BankApiEnabled: null,
      Self_Bank_Trf: null,
      CORP_CC: null,
      Bank_Name1: null,
      Br1_Add1: null,
      Ac_No1: null,
      Ifsc_Code1: null,
      checkAttachment: null,
      TDS_Ledg: null,
      TDS_Perc: null,
      Party_Status: null,
      TDS_SECTION: null,
      Srv_Tax: null,
      TCS_Flag: null,
      Intr_Perc: null,
      Calc_AsPer: null,
      DateFrom: null,
      DateUpto: null,
      IntrTotal: null,
      vinNumber: null,
      chassisNumber: null,
      engineNumber: null,
      registrationNumber: null,
      insurancePolicyNumber: null,
      insuranceRequestId: null,
      extendedWarrantyNumber: null,
      fastagNumber: null,
      nexaCardNumber: null,
      autoCardNumber: null,
      Ledg_Limit: null,
      INTR_RATE: null,
      INTR_DAYS: null,
      Op_Bal: null,
      clobal: null,
      aadharNo: null,
      empCode: null,
      Export_Type: 1,
      GUID: null,
      ValueForSave: false,
      ValueForUpdate: true,
      ServerId: 1,

      MSMENumber: null,
      Key_Name: null,
      Ledg_Email1: null,
      Ledg_Mob: null,
      All_Br1: null,
      BANK_VI: null,
      Ac_No: null,
    });

    setFormData((prevData) => ({
      ...prevData,
      Ledg_Code: row.Ledg_Code,
      ValueForSave: true,
      ValueForUpdate: false,
    }));
    router.push("/autovyn/account/LedgMaster/LedgNew");
    // console.log(row)
  };

  return (
    <div className="w-full">
      <div className="col-span-12 xl:col-span-12 md:col-span-12">
        <div className="justify-center  ">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <MdAccountCircle size={34} title="account" />
                  <MediumTitle text="VIEW LEDGER" />
                </div>

                <Button
                  className="ml-1"
                  variant="print"
                  onClick={() => history.back()}
                >
                  Back
                </Button>
              </div>
            </div>

            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12 md:col-span-12 ">
                <LedgViewTable
                  columns={columns}
                  initialData={tabledata}
                  onRowDoubleClick={onDoubleClick}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LedgerView;
