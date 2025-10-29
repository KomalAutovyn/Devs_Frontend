"use client";
import React, { MouseEventHandler, useState } from "react";
import Page1 from "./Page1";
import Page2 from "./Page2";
import SalaryDetails from "./SalaryDetails";
import Education from "./Education";
import Separation from "./Separation";
import Others from "./Others";
import EmployeeAcc from "./EmployeeAcc";
import Asset from "./Asset";
import Docupload from "./DocUpload";
import WorkDetails from "./WorkDetails";
import { useCurrentUser } from "@/app/hooks/use-current-user";

const EmpTabs = ({ masterData, disableSalaryTab,onOpenDialog, documentData ,setDocumentData,  onAadharVerified  }) => {
  const user = useCurrentUser();

  const [activeTab, setActiveTab] = useState<number>(
    user?.role1.includes("1.1.4") ? 1 : null
  );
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
            {user?.role1.includes("1.1.4") && (
              <button
                className={`ml-1 px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 1
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="1"
                onClick={handleTabClick}
              >
                Basic Info
              </button>
            )}
            {user?.role1.includes("1.1.5") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 2
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="2"
                onClick={handleTabClick}
              >
                Personal Info
              </button>
            )}
            {user?.role1.includes("1.1.12") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 3
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="3"
                onClick={handleTabClick}
              >
                Salary Details
              </button>
            )}
            {user?.role1.includes("1.1.6") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 4
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="4"
                onClick={handleTabClick}
              >
                Education/Skills
              </button>
            )}
            {user?.role1.includes("1.1.7") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 5
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="5"
                onClick={handleTabClick}
              >
                Separation
              </button>
            )}
            {user?.role1.includes("1.1.8") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 6
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="6"
                onClick={handleTabClick}
              >
                Others
              </button>
            )}
            {user?.role1.includes("1.1.9") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 7
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="7"
                onClick={handleTabClick}
              >
                Emp. Access
              </button>
            )}
            {user?.role1.includes("1.2.1") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 8
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="8"
                onClick={handleTabClick}
              >
                Asset Issue
              </button>
            )}
            {user?.role1.includes("1.1.10") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 9
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="9"
                onClick={handleTabClick}
              >
                Doc Upload
              </button>
            )}
            {user?.role1.includes("1.1.11") && (
              <button
                className={`px-2 py-1 text-sm mt-1 mb-1 font-bold capitalize rounded whitespace-nowrap transition duration-300 ease-in-out transform hover:-translate-y-0.2 shadow  hover:shadow-dark  ${
                  activeTab === 10
                    ? "bg-primary bg-opacity-70 text-white"
                    : "text-black dark:text-white"
                }`}
                data-tab-number="10"
                onClick={handleTabClick}
              >
                Work Details
              </button>
            )}
          </div>
        </div>
        <div className="">
          {activeTab === 1 && <Page1 onOpenDialog={onOpenDialog} documentData={documentData}  setDocumentData={setDocumentData}  onAadharVerified={onAadharVerified}/>}
          {activeTab === 2 && <Page2 masterData={masterData} />}
          {activeTab === 3 && (
            <SalaryDetails disapleForSalary = {disableSalaryTab}
            isActiveTab={activeTab === 3}
             />
          )}
          {activeTab === 4 && <Education />}
          {activeTab === 5 && <Separation />}
          {activeTab === 6 && <Others masterData={masterData} />}
          {activeTab === 7 && <EmployeeAcc />}
          {activeTab === 8 && <Asset />}
          {activeTab === 9 && <Docupload />}
          {activeTab === 10 && <WorkDetails />}
        </div>
      </div>
    </div>
  );
};

export default EmpTabs;


