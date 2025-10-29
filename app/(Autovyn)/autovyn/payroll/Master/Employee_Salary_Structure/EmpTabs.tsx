"use client";
import React, { MouseEventHandler, useState } from "react";


import SalaryDetails from "./SalaryDetails";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const EmpTabs = ({ masterData }) => {
  const user = useCurrentUser();

  const [activeTab, setActiveTab] = useState<number>(user.role1.includes('1.1.4') ? 1 : null);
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
        <div className="shadow my-2 rounded-lg bg-white dark:bg-primary dark:bg-opacity-10 dark:text-white">
          <div className="flex overflow-x-scroll xl:overflow-x-hidden justify-between gap-x-3">
         
            {user?.role1.includes('1.1.12') && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${activeTab === 3 ? "bg-primary bg-opacity-70 text-white" : "text-black dark:text-white"
                  }`}
                data-tab-number="3"
                onClick={handleTabClick}
              >
                Salary Details
              </button>
            )}
           
          
          
          
            
         
          </div>
        </div>
        <div className="">
          
          {activeTab === 3 && <SalaryDetails />}
         
        </div>
      </div>
    </div>
  );
};

export default EmpTabs;
