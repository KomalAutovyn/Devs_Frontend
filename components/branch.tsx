"use client";
import React, { useState } from "react";
import SelectSearch from "./atoms/Select";
import Ainput from "./atoms/Input";
import Link from "next/link";
import AButton from "./atoms/Buttton";
import { useSession } from "next-auth/react";
import Image from "next/image";

const BranchCom = () => {
  const { data } = useSession();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (_name, value) => {
    setSearchTerm(value);
  };

  const handleSelectChange = async (selectedOption) => {
    console.log(selectedOption.value);
  };
  const options = [
    { label: "Company 1", value: "option1" },
    { label: "Company 2", value: "option2" },
    { label: "Company 3", value: "option3" },
    // Add more options as needed
  ];
  const branches = [
    { Code: "1", Name: "Branch 1" },
    { Code: "2", Name: "Branch 2" },
    { Code: "3", Name: "Branch 3" },
    { Code: "4", Name: "Branch 4" },
    { Code: "5", Name: "Branch 5" },
    { Code: "6", Name: "Branch 6" },
    { Code: "7", Name: "Branch 7" },
    { Code: "8", Name: "Branch 8" },
    { Code: "9", Name: "Branch 9" },
    { Code: "10", Name: "Branch 10" },
    { Code: "11", Name: "Branch 11" },
    { Code: "12", Name: "Branch 12" },
    { Code: "13", Name: "Branch 13" },
    { Code: "14", Name: "Branch 14" },
  ];
  const filteredBranches = branches.filter((branch) =>
    branch.Name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleBranchClick = (branch) => {
    console.log("Selected Branch:", branch);
  };
  const handleDoubleBranchClick = (branch) => {
    console.log("Selected Branch:", branch);
  };
  return (
    <div className="min-h-screen py-1  flex flex-col  sm:py-12">
      <div className="relative   sm:max-w-xl sm:mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary bg-opacity-100 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative px-4 py-1 bg-off  bg-opacity-100 dark:bg-dark dark:bg-opacity-100 shadow-lg sm:rounded-3xl sm:p-20">
          <div className="max-w-md mx-auto">
            <div className="text-center">
              <Image src="/logo.png" alt="Autovyn" width={40} height={40} />
            </div>
            <h1 className="text-primary uppercase font-bold">Welcome</h1>
            <div>
              {data && <div>{JSON.stringify(data)}</div>}
              <h1 className="text-2xl font-semibold">
                OCEAN MOTORS PRIVATE LIMITED
              </h1>
            </div>
            <div className="divide-y divide-gray-200">
              <div className="py-2 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                <div className="relative">
                  <div className="w-full">
                    <SelectSearch
                      name={"Comp_Code"}
                      title={"Company Name"}
                      options={options}
                      onChange={handleSelectChange}
                    />
                  </div>
                </div>
                <hr />
                <div className="relative">
                  <Ainput
                    type="text"
                    name="branch"
                    title="search Branch"
                    value={searchTerm}
                    handleInputChange={handleSearchChange}
                  />

                  <div className="w-full px-4 h-56 overflow-y-scroll text-sm rounded-lg">
                    {filteredBranches.map((branch) => (
                      <div
                        key={branch.Code}
                        className=" hover:bg-primary hover:bg-opacity-50 cursor-pointer"
                        onClick={() => handleBranchClick(branch)}
                        onDoubleClick={() => handleDoubleBranchClick(branch)}
                      >
                        {branch.Code} - {branch.Name}
                      </div>
                    ))}
                  </div>
                </div>
                <hr />
                <div className="relative text-right">
                  <Link href={"/autovyn"}>
                    <AButton type="button" color="primary" text="Enter" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchCom;
