"use client";

import React, { useEffect, useState, useRef } from "react";
import SelectSearch from "@/components/atoms/Select";
import Ainput from "@/components/atoms/Input";
import AButton from "@/components/atoms/Buttton";
import { useCurrentUser } from "../../hooks/use-current-user";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { fetchBranch } from "@/action/branch";
import Swal from "sweetalert2";
import { useFormData } from "../branchconntext";
import { useToast } from "@/components/ui/use-toast";

const BranchCom = () => {

  const router = useRouter();
  const { toast } = useToast();
  const { formData, setFormData } = useFormData();
  const [CompanyName, setCompanyName] = useState("");
  const [comp_Code, setComp_Code] = useState("");
  const user = useCurrentUser();
  console.log(user, "skskks")
  useEffect(() => {
    if (!comp_Code) {
      fetchData();
    }
  }, [formData.companies]);


  const { data: session, update } = useSession();


  const [searchTerm, setSearchTerm] = useState("");
  const [branches, setBranches] = useState([]);
  const [filteredBranches, setfilteredBranches] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchTerm(value);
    const filteredBranches = branches?.filter((branch) =>
      `${branch.value} - ${branch.label}`.toLowerCase().includes(value?.toLowerCase())
    );
    setfilteredBranches(filteredBranches);
  };

  const inputRef = useRef(null);
  const handleSelectChange = async (name, value) => {
    const selectedCompany = formData.companies?.find(
      (company) => company.Comp_Code == value
    );
    if (formData.companies.length > 0) {
      setComp_Code(selectedCompany?.Comp_Code);
      setCompanyName(selectedCompany?.Comp_Name);
      setBranches(selectedCompany?.branch);
      setfilteredBranches(selectedCompany?.branch);


    }
  };
  useEffect(() => {
    handleSelectChange("comp", comp_Code);
  }, [comp_Code]);
  const fetchData = async () => {
    try {
      const response = await fetchBranch(user);
      setFormData((prevData) => ({
        ...prevData,
        companies: response?.data,
      }));

      if (response?.data) setComp_Code(response.data[0]?.Comp_Code);
    } catch (error) {
      // Handle the error here
      console.error("An error occurred while fetching branch data:", error);
      // Optionally, show an error message to the user
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong! Please try again later.",
      });
    }
  };
  const selectedRef = useRef(null);

  const handleBranchClick = async (branch) => {
    if (typeof user?.branch === "string") {
      console.log(branch.value, user.branch, "skskssksk")
      await update({
        ...session,
        user: {
          ...session?.user,
          branch: branch.value,
          branchName: branch.label,
          multi: user.branch,
        },
      });
    } else {
      try {
        await update({
          ...session,
          user: {
            ...session?.user,
            branch: branch.value,
            branchName: branch.label,
          },
        });
      } catch (err) { console.log(err) }

    }
    if (user.shortcuts.login) {
      router.push(user.shortcuts.login);
    } else {
      router.push("/autovyn");
    }
  };
  const handleMultiLogin = async () => {
    const multi = user?.multi
    if (typeof user.branch !== "string") {
      await update({
        ...session,
        user: {
          ...session?.user,
          branch: multi,
          multi: filteredBranches[0]?.value,
          branchName: filteredBranches[0]?.label,
        },
      });
    }
    if (user.shortcuts.login) {
      router.push(user.shortcuts.login);
    } else {
      router.push("/autovyn");
    }
  };
  const handleEnter = () => {

    if (user?.branch == 0) {
      // toast({
      //   title: "Please Select  a Branch First",
      //   variant: "destructive",
      // });
      handleBranchClick(filteredBranches[selectedIndex]);
    } else {
      handleBranchClick(filteredBranches[selectedIndex]);
    }
  };
  useEffect(() => {
    if (filteredBranches?.length > 0 && filteredBranches?.length != branches?.length) {
      console.log("aksdasd 1");
      setSelectedIndex(0);
    } else if (filteredBranches?.length > 0 && filteredBranches?.length == branches?.length) {
      console.log(filteredBranches?.findIndex(obj => obj.value == user?.branch), 'yes ye h branch')
      console.log("aksdasd 2");
      setSelectedIndex(filteredBranches?.findIndex(obj => obj.value == user?.branch) != '-1' ? filteredBranches?.findIndex(obj => obj.value == user?.branch) : 0)
    }
  }, [filteredBranches]);
  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      setSelectedIndex((prevIndex) =>
        prevIndex < filteredBranches.length - 1 ? prevIndex + 1 : prevIndex
      );
    } else if (event.key === "ArrowUp") {
      setSelectedIndex((prevIndex) =>
        prevIndex > 0 ? prevIndex - 1 : prevIndex
      );
    } else if (event.key === "Enter" && selectedIndex >= 0) {
      handleBranchClick(filteredBranches[selectedIndex]);
    } else if (event.key === "/") {
      event.preventDefault();
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, filteredBranches]);
  useEffect(() => {
    if (selectedRef.current) {
      selectedRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selectedIndex]);

  return (
    <div className="min-h-screen  py-6 flex flex-col justify-center sm:py-12  ">
      <div className="relative py-3 sm:max-w-xl sm:mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-b300 to-b600 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl"></div>
        <div className="relative px-4 py-8 bg-opacity-100 bg-off dark:bg-dark dark:bg-opacity-100 shadow-lg sm:rounded-3xl sm:p-20">
          <div className="max-w-md mx-auto">
            <h1 className="text-primary  capitalize font-bold">
              Welcome , {user?.name}
            </h1>
            <div>
              <h1 className="text-2xl font-semibold lg:w-96 md:w-80">
                {CompanyName}
              </h1>
            </div>
            <div className="divide-y divide-gray-200">
              <div className=" text-base leading-6 space-y-2 text-gray-700 sm:text-lg sm:leading-7">
                <div className="relative">
                  <div className="w-full">
                    <SelectSearch
                      name={"Comp_Code"}
                      title={"Company Name"}
                      selectedValue={comp_Code?.toString()}
                      options={formData.companies?.map((company) => ({
                        label: company.Comp_Name,
                        value: company.Comp_Code,
                      }))}
                      handleInputChange={handleSelectChange}
                    />
                  </div>
                </div>
                <hr className="text-body-color" />
                <div className="relative">

                  <div className="relative">
                    <input
                      type="text"
                      name="branchSelection"
                      title="search Branch"
                      value={searchTerm}
                      ref={inputRef}
                      autoComplete="new-password"
                      className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                      onInput={handleSearchChange}
                    // handleInputChange={handleSearchChange}
                    />
                    <div className="absolute mt-auto h-9 inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="20" aria-hidden="true" class="mr-1"><path fill="none" stroke="#979A9C" opacity=".4" d="M3.5.5h12c1.7 0 3 1.3 3 3v13c0 1.7-1.3 3-3 3h-12c-1.7 0-3-1.3-3-3v-13c0-1.7 1.3-3 3-3z"></path><path fill="#979A9C" d="M11.8 6L8 15.1h-.9L10.8 6h1z"></path></svg>
                    </div>
                  </div>
                  <div className="w-full px-4 pt-2 h-56 overflow-y-scroll text-sm rounded border border-body-color mt-2">
                    {filteredBranches?.length > 1 &&
                      <div
                        className=" hover:bg-primary hover:bg-opacity-50 justify-between items-center  cursor-pointer gap-x-4 border-b  border-body-color"
                        onClick={handleMultiLogin}
                      >
                        <span className="font-semibold">
                          {""} Multi Location
                        </span>
                      </div>
                    }

                    {filteredBranches?.map((branch, index) => (
                      <div
                        key={branch.value}
                        className={`hover:bg-primary justify-between items-center  cursor-pointer gap-x-4 border-b  border-body-color ${index === selectedIndex ? "bg-primary" : "hover:bg-opacity-50"
                          }`}
                        onClick={() => {
                          setSelectedIndex(index);
                          handleBranchClick(branch);
                        }}
                        onDoubleClick={() => handleBranchClick(branch)}
                        ref={index === selectedIndex ? selectedRef : null}
                      >
                        <span className="font-semibold">
                          {branch.value}.
                        </span>
                        <span className="font-semibold text-center capitalize">
                          {branch.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <hr />
                <div className="relative text-right">
                  <AButton
                    type="button"
                    color="primary"
                    text="Enter"
                    onClick={handleEnter}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
};

export default BranchCom;
