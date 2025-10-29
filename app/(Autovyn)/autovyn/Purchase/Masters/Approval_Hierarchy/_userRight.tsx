"use client";
import Swal from "sweetalert2";
import React, { useState, useEffect } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import SelectSearch from "@/components/atoms/Select";
import SmallTitle from "@/components/atoms/smallTitle";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import DataTable from "@/components/Templates/reactTable";
import { LuRefreshCcwDot } from "react-icons/lu";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { IoCart } from "react-icons/io5";

interface User {
  empcode: string | null;
  UTD: number;
  EMPNAME: string | null;
  module_code: string | null;
  approver1_A: string | null;
  approver1_B: string | null;
  approver2_A: string | null;
  approver2_B: string | null;
  approver3_A: string | null;
  approver3_B: string | null;
  Location: string | null;
  CORPORATEMAILID: string | null;
  MOBILE_NO: string | null;
  EMPLOYEEDESIGNATION: string | null;
  Created_by: string | null;
}

const UserRightsPage = () => {
  //States
  const user = useCurrentUser();
  const initialUser: User = {
    empcode: null,
    UTD: 0,
    EMPNAME: null,
    module_code: null,
    approver1_A: null,
    approver1_B: null,
    approver2_A: null,
    approver2_B: null,
    approver3_A: null,
    approver3_B: null,
    Location: null,
    CORPORATEMAILID: null,
    MOBILE_NO: null,
    EMPLOYEEDESIGNATION: null,
    Created_by: user?.id,
  };
  const [options, setOptions] = useState(null);
  const [ModuleOptions, setModuleOptions] = useState([]);
  const [Department, setDepartment] = useState([]);
  const [User, setUser] = useState<User>(initialUser);
  const [UserCode, setUserCode] = useState(null);
  const [tabledata, settabledata] = useState([]);
  const [isClicked, setisClicked] = useState(false);
  const [Location, setLocation] = useState([]);

  useEffect(() => {
    setisClicked(true);
    fetchData();
  }, []);

  useEffect(() => {}, [isClicked]);
  useEffect(() => {
    if (User.module_code && User.branch && User.department) {
      fetchUserData();
    }
  }, [User.module_code, User.branch, User.department]);

  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 5000,
      timerProgressBar: true,
      customClass: {
        container: "side-alert-container",
        popup: `side-alert-${type}`,
        title: "side-alert-title",
        icon: "side-alert-icon",
      },
    });

    Toast.fire({
      icon: type,
      title: message,
    });
  }
  const fetchUserData = async () => {
    try {
      setisClicked(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/BranchNameAndDepartmentapprovalmatrixfindOne`,
        {
          module_code: User.module_code,
          branch: User.branch,
          department: User.department,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setisClicked(false);
      const data = response.data;
      // console.log(data,"data")
      settabledata(data.approval_matrix);
      setUser((prev: User) => ({
        ...prev,
        UTD: 0,
        approver1_A: null,
        approver1_B: null,
        approver1_C: null,
        approver2_A: null,
        approver2_B: null,
        approver2_C: null,
        approver3_A: null,
        approver3_B: null,
        approver3_C: null,
        ...data?.result,
        Created_by: user?.id,
      }));
    } catch (error) {
      setisClicked(false);
      console.error("An error occurred while fetching data:", error);
      throw error; // Throwing the error to propagate it to the caller
    }
  };

  const fetchData = async () => {
    if (options) return;
    setisClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/findAllEmployee`,
        {
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setOptions(response.data.data);
      setModuleOptions(response.data.BranchNameAndDepartment);
      setLocation(response.data.location);
      setDepartment(response.data.department);
      setisClicked(false);
    } catch (e) {
      setisClicked(false);
      console.log(e);
    }
  };

  const handleSelectChange = async (name, value) => {
    try {
      setUserCode(value);
      setUser(initialUser);
      setUser((prev: User) => ({
        ...prev,
        [name]: value,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleInputChange = (name: string, value: any): void => {
    setUser((prev: User) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleModuleInputChange = (name: string, value: any): void => {
    console.log(name, value, "inside select change ");
    console.log(tabledata);
    const foundItem = tabledata?.find((item) => item.module_code === value);
    console.log(foundItem);
    if (foundItem) {
      setUser((prev: User) => ({
        ...prev,
        ...foundItem,
      }));
    } else {
      setUser((prev: User) => ({
        ...prev,
        [name]: value,
        UTD: 0,
        approver1_A: null,
        approver1_B: null,
        approver2_A: null,
        approver2_B: null,
        approver3_A: null,
        approver3_B: null,
      }));
    }
  };

  const doubleclicked = (row) => {
    setUser((prev: User) => ({
      ...prev,
      ...row,
    }));
  };

  const updateUserData = async () => {
    try {
      setisClicked(true);

      if (!User.module_code) {
        showSideAlert("Please select a Module", "warning");
        setisClicked(false);
        return;
      }
      if (
        !User.approver1_A &&
        !User.approver1_B &&
        !User.approver2_A &&
        !User.approver2_B &&
        !User.approver3_A &&
        !User.approver3_B
      ) {
        showSideAlert("Please select An Approval", "warning");
        setisClicked(false);
        return;
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/BranchNameAndDepartmentapprovalmatrixsave`,
        { ...User, Created_by: user?.id },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status === 200) {
        setisClicked(false);
        fetchUserData();
        showSideAlert("User updated successfully.", "success");
      }
    } catch (error) {
      setisClicked(false);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Failed to update user. Please try again.",
      });
      showSideAlert("Failed to update Approvals. Please try again.", "error");
      throw error; // Re-throw the error to be caught by the calling function if needed
    }
  };

  const columns1 = [
    { Header: "UTD", accessor: "UTD" },
    { Header: "Module", accessor: "module_code" },
    { Header: "department", accessor: "department1" },
    { Header: "branch", accessor: "branch1" },
    { Header: "Apr 1 A", accessor: "approver1_A" },
    { Header: "Apr 1 B", accessor: "approver1_B" },
    { Header: "Apr 1 C", accessor: "approver1_C" },
    { Header: "Apr 2 A", accessor: "approver2_A" },
    { Header: "Apr 2 B", accessor: "approver2_B" },
    { Header: "Apr 2 C", accessor: "approver2_C" },
    { Header: "Apr 3 A", accessor: "approver3_A" },
    { Header: "Apr 3 B", accessor: "approver3_B" },
    { Header: "Apr 3 C", accessor: "approver3_C" },
  ];

  const router = useRouter();

  const back = () => {
    history.back();
  };

  return (
    <main className="grid grid-cols-12 w-full gap-2">
      <section className="py-1 bg-blueGray-50 col-span-12 ">
        <div className="w-full  px-1 mt-1 dark:bg-primary rounded-xl dark:bg-opacity-10">
          <div className="relative flex dark:bg-primary dark:bg-opacity-10 flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-blueGray-100 border-0">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex gap-x-2  justify-between py-1">
                <div className="px-1 flex  text-base lg:text-xl text-pretty uppercase">
                  <IoCart size={38} className="" title="Purchase" />
                  <MediumTitle text={"Approval Hierarchy"} />
                </div>

                <div className="flex gap-x-2">
                  <Button
                    // disabled={UserCode ? false : true}
                    type="button"
                    variant={"save"}
                    onClick={updateUserData}
                  >
                    Save
                  </Button>
                  <Button type="button" variant={"print"} onClick={back}>
                    Back
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-x-4">
            <div className="shadow-xl   col-span-12 p-2">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-1/3 px-1">
                  <SelectSearch
                    name={"module_code"}
                    title={"Module"}
                    selectedValue={User.module_code}
                    options={ModuleOptions}
                    handleInputChange={handleModuleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <SelectSearch
                    name={"branch"}
                    title={"Branch"}
                    selectedValue={User.branch}
                    options={Location}
                    handleInputChange={handleModuleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <SelectSearch
                    name={"department"}
                    title={"Department"}
                    selectedValue={User.department}
                    options={Department}
                    handleInputChange={handleModuleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver1_A"
                    name="approver1_A"
                    title="Approver 1 (A)"
                    options={options}
                    selectedValue={User.approver1_A}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver1_B"
                    name="approver1_B"
                    title={"Approver 1 (B)"}
                    options={options}
                    selectedValue={User.approver1_B}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver1_C"
                    name="approver1_C"
                    title={"Approver 1 (C)"}
                    options={options}
                    selectedValue={User.approver1_C}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver2_A"
                    name="approver2_A"
                    title={"Approver 2 (A)"}
                    options={options}
                    selectedValue={User.approver2_A}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver2_B"
                    name="approver2_B"
                    title={"Approver 2 (B)"}
                    options={options}
                    selectedValue={User.approver2_B}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver2_C"
                    name="approver2_C"
                    title={"Approver 2 (C)"}
                    options={options}
                    selectedValue={User.approver2_C}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver3_A"
                    name="approver3_A"
                    title={"Approver 3 (A)"}
                    options={options}
                    selectedValue={User.approver3_A}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver3_B"
                    name="approver3_B"
                    title={"Approver 3 (B)"}
                    options={options}
                    selectedValue={User.approver3_B}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="w-full lg:w-1/3 px-1">
                  <CustomInputWithDatalist
                    className={""}
                    idPrefix="approver3_C"
                    name="approver3_C"
                    title={"Approver 3 (C)"}
                    options={options}
                    selectedValue={User.approver3_C}
                    handleInputChange={handleInputChange}
                  />
                </div>
              </div>
            </div>
            <div className=" shadow-xl   col-span-12 p-2">
              <DataTable
                columns={columns1}
                selectValue="UTD"
                data={tabledata}
                height="350px"
                onRowDoubleClick={doubleclicked}
                filterPosition="FilterData"
                numericFilterColumns={[]}
              />
            </div>
          </div>
        </div>
      </section>

      <HashloaderComponent isLoading={isClicked} />
    </main>
  );
};

export default UserRightsPage;
