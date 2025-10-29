"use client";
import React, { MouseEventHandler, useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import MisPunch from "./mispunchmaster";
import Shiftmaster from "./shiftmaster";
import HoliDayMaster from "./holidaymaster";
import { Button } from "@/components/ui/button";


const EmpTabs = ({ }) => {
  const [activeTab, setActiveTab] = useState<number>(1);
  const user = useCurrentUser();
  const [table, setTable] = useState([]);

  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    // Extract the tab number from the dataset if available, otherwise default to  1
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };


   

  return (
    <div className="">
      <div>
        <div className="">
          <div className="flex justify-start w-fit bg-white rounded-lg dark:bg-primary px-1 py-0.5">
            <button
              className={`px-4 py-2 text-sm font-bold rounded uppercase ${activeTab === 1
                ? "bg-primary  text-white"
                : "bg-off dark:bg-dark"
                }`}
              data-tab-number="1"
              onClick={handleTabClick}
            >
              MisPunch Reason Master
            </button>
            <button
              className={`px-4 py-2 text-sm font-bold rounded uppercase ml-2 ${activeTab === 2
                ? "bg-primary   text-white"
                : "bg-off dark:bg-dark"
                }`}
              data-tab-number="2"
              onClick={handleTabClick}
            >
              Shift Master
            </button>
            <button
              className={`px-4 py-2 text-sm font-bold rounded uppercase ml-2 ${activeTab === 3
                ? "bg-primary   text-white"
                : "bg-off dark:bg-dark"
                }`}
              data-tab-number="3"
              onClick={handleTabClick}
            >
              Holiday Master
            </button>
          </div>
        </div>
        <div className="">
          {activeTab === 1 &&  <MisPunch></MisPunch> }
          {activeTab === 2 && <Shiftmaster></Shiftmaster>}
          {activeTab === 3 &&  <HoliDayMaster></HoliDayMaster> }
        </div>
      </div>
    </div>
  );
}

export default EmpTabs;
