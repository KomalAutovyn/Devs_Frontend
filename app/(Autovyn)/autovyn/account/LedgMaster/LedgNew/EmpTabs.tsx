"use client";
import React, { MouseEventHandler, useState } from "react";
import General from "./General";
import Basic from "./Basic";
import LedgerControlFlag from "./LedgerControlFlag";
import BankAC from "./BankAC";
import TDS from "./TDS";
import InterestCalculation from "./InterestCalculation";
import ACBalance from "./ACBalance";
import PartyRateList from "./PartyRateList";
import VoucherTag from "./VoucherTag";
import OtherAC from "./OtherAC";

const EmpTabs = () => {
  const [activeTab, setActiveTab] = useState<number>(1);
  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    // Extract the tab number from the dataset if available, otherwise default to  1
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };

  return (
    <div className="">
      <div className="w-full">
        <div className="shadow rounded-lg bg-white dark:bg-primary dark:bg-opacity-10 dark:text-white">
          <div className="flex overflow-x-scroll xl:overflow-x-hidden justify-between">
            <button
              className={`px-2 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 1 ? "text-primary" : ""
              }`}
              data-tab-number="1"
              onClick={handleTabClick}
            >
              General
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 2 ? "text-primary" : ""
              }`}
              data-tab-number="2"
              onClick={handleTabClick}
            >
              Basic
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 3 ? "text-primary" : ""
              }`}
              data-tab-number="3"
              onClick={handleTabClick}
            >
              Ledger Control Flag
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 4 ? "text-primary" : ""
              }`}
              data-tab-number="4"
              onClick={handleTabClick}
            >
              Bank A/C
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 5 ? "text-primary " : ""
              }`}
              data-tab-number="5"
              onClick={handleTabClick}
            >
              TDS
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 6 ? "text-primary" : ""
              }`}
              data-tab-number="6"
              onClick={handleTabClick}
            >
              Interest Calculation
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 7 ? "text-primary" : ""
              }`}
              data-tab-number="7"
              onClick={handleTabClick}
            >
              A/C Balance
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 8 ? "text-primary" : ""
              }`}
              data-tab-number="8"
              onClick={handleTabClick}
            >
              Party Rate List
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 9 ? "text-primary" : ""
              }`}
              data-tab-number="9"
              onClick={handleTabClick}
            >
              Voucher Tag
            </button>
            <button
              className={`px-4 py-0.5 text-sm mt-2 mb-2 font-bold uppercase ${
                activeTab === 10 ? "text-primary" : ""
              }`}
              data-tab-number="10"
              onClick={handleTabClick}
            >
              Other AC.
            </button>
          </div>
        </div>
        <div className="">
          {activeTab === 1 && <General />}
          {activeTab === 2 && <Basic />}
          {activeTab === 3 && <LedgerControlFlag />}
          {activeTab === 4 && <BankAC />}
          {activeTab === 5 && <TDS />}
          {activeTab === 6 && <InterestCalculation />}
          {activeTab === 7 && <ACBalance />}
          {activeTab === 8 && <PartyRateList />}
          {activeTab === 9 && <VoucherTag />}
          {activeTab === 10 && <OtherAC />}
        </div>
      </div>
    </div>
  );
};

export default EmpTabs;
