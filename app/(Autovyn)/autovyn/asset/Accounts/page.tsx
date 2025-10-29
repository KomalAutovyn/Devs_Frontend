"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Eselect from "@/components/atoms/EselectAsset";
import { LuRefreshCcwDot } from "react-icons/lu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PurchasePrint from "../PurchasePrint";
import Swal from "sweetalert2";
import Fselect from "@/components/atoms/Fselect";
import FselectAccounts from "../FselectAccounts";

interface PurchaseReq {
  Duration: string | null;
  Computation: string | null;
  Company: string | null;
  Depricationaccount: string | null;
  AssetMethod: string | null;
  Expense: string | null;
  Journal: string | null;
  Type: string | null;
  Date: string | null;
  Created_By: string | null | undefined;
  Location: string | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();

  const initialPurchaseReq: PurchaseReq = {
    Duration: null,
    Computation: null,
    Depricationaccount: null,
    AssetMethod: null,
    Expense: null,
    Journal: null,
    Type: null,
    Date: null,
    Company: null,
    Created_By: user?.name,
    Location: user?.branch,
  };

  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  // const [DepricationAccount, setDepricationAccount] = useState([]);
  const [ExpenseAccount, setExpenseAccount] = useState([]);
  const [Journal, setJournal] = useState([]);

  const Methods = [
    { value: "1", label: "Straight Line" },
    { value: "2", label: "Double Declining Balance" },
    { value: "3", label: "Units of Production" },
    { value: "4", label: "Sum Of the Years' Digits" },
  ];
  const Type = [
    { value: "1", label: "Month" },
    { value: "2", label: "Year" },
  ];

  const handleInputChange = (name, value) => {
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const savedata = async ()=>{
    console.log(formData,'formdata')
  }

  const Data = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/Accounts`,
        {
          Depricationaccount: formData.Depricationaccount,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "result.data?.Result");
      // setDepricationAccount(result.data?.Depreciation);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  // useEffect(() => {
  //   Data();
  // },[]);

  const Data1 = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AccountExpense`,
        {
          expense: formData.Expense
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "result.data?.Result");
      setExpenseAccount(result.data?.Expense);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    Data1();
  },[]);

  const Data2 = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AccountJournal`,
        {
          loc_code: user?.branch,
          Date: formData.Date,
          journal: formData.Journal,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "result.data?.Result");
      setJournal(result.data?.Journal);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    Data2();
  },[]);

  const DepricationAccount = async (inputValue) => {
    console.log(inputValue,'komalnuwal')
    try {
      // const result = await axios.post(
      //   `${process.env.NEXT_PUBLIC_URL}/Accounts/findMastersLedger`,
      //   { search: inputValue, Loc_Code: user?.branch },
      //   {
      //     headers: {
      //       compcode: user?.Comp_Code,name:user?.name,
      //     },
      //   }
      // );
      // return result.data.LedgerNames;
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };
  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                ASSET MODELS
              </h1>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => window.history.back()}>
                  BACK
                </Button>
                <Button variant={"save"} onClick={savedata}>Save</Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="w-full col-span-12">
              <MediumTitle text="DEPRECIATION METHOD" />
              <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-3">
                <hr className="text-body-color m-3" />
              </div>
            </div>

            {/* Method Input */}
            <div className="col-span-12 lg:col-span-4 md:col-span-6">
              <FselectAccounts
                name="AssetMethod"
                option={Methods}
                handleInputChange={handleInputChange}
                title={"Method"}
              />
            </div>

            <div className="col-span-12 lg:col-span-8 md:col-span-6"> </div>
            {/* Duration and Type on same line */}
            <div className="col-span-12 flex gap-2 lg:col-span-4">
              <div className="flex-1">
                <Ainput
                  handleInputChange={handleInputChange}
                  value={formData.Duration}
                  type={"text"}
                  title="Duration"
                  name={"Duration"}
                />
              </div>
              <div className="flex-1">
                <FselectAccounts
                  name="Type"
                  option={Type}
                  handleInputChange={handleInputChange}
                  title={"Type"}
                />
              </div>
            </div>
            {/* Computation Input */}
            <div className="col-span-12 lg:col-span-4 md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Computation}
                type={"text"}
                title="Computation"
                name={"Computation"}
              />
            </div>

            <div className="w-full col-span-12">
              <MediumTitle text="ACCOUNTING" />
              <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-3">
                <hr className="text-body-color m-3" />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-3 md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Company}
                type={"text"}
                title="Company"
                name={"Company"}
              />
            </div>
            <div className="col-span-12 lg:col-span-3 md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Date}
                type={"date"}
                title="Date"
                name={"Date"}
              />
            </div>
          </div>

          {/* ACCOUNTING section */}
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12 lg:col-span-3 md:col-span-6 flex gap-x-2">
              <FselectAccounts
                name="Depricationaccount"
               
                fetchOptions={DepricationAccount}
                handleInputChange={handleInputChange}
                title={"Depreciation Account"}
                initialValue={formData.Depricationaccount}
              />
            </div>
            <div className="col-span-12 lg:col-span-3 md:col-span-6 flex gap-x-2">
              <FselectAccounts
                name="Expense"
                option={ExpenseAccount}
                handleInputChange={handleInputChange}
                title={"Expense Account"}
              />
            </div>
            <div className="col-span-12 lg:col-span-3 md:col-span-6 flex gap-x-2">
              <FselectAccounts
                name="Journal"
                option={Journal}
                handleInputChange={handleInputChange}
                title={"Journal"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
