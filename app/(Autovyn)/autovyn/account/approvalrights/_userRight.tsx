"use client";
import Swal from "sweetalert2";
import React, { useState, useEffect } from "react";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import SmallTitle from "@/components/atoms/smallTitle";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselect";
import DataTable from "@/components/Templates/reactTable";
import { LuRefreshCcwDot } from "react-icons/lu";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { TbRefresh } from "react-icons/tb";

interface User {
  empcode: string | null;
  UTD: number;
  EMPNAME: string | null;
  module_code: string | null;
  Approver_1A: string | null;
  Approver_1B: string | null;
  Approver_1C: string | null;
  Approver_3A: string | null;
  Approver_3B: string | null;
  Approver_3C: string | null;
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
    Approver_1A: "",
    Approver_1B: "",
    Approver_1C: "",
    Approver_3A: "",
    Approver_3B: "",
    Approver_3C: "",
    Location: null,
    CORPORATEMAILID: null,
    MOBILE_NO: null,
    EMPLOYEEDESIGNATION: null,
    Created_by: user?.id
  };
  const [options, setOptions] = useState(null);
  const [options2, setOptions2] = useState(null);
  const [DepartmentOptions, setDepartmentOptions] = useState([]);
  const [BranchOptions, setBranchOptions] = useState([]);
  const [User, setUser] = useState<User>(initialUser);
  const [UserCode, setUserCode] = useState(null);
  const [tabledata, settabledata] = useState([]);
  const [isClicked, setisClicked] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [approvers, setApprovers] = useState([{}]);

  useEffect(() => {
    setisClicked(true);
    fetchData();
  }, []);


  // useEffect(() => {
  //   fetchUserData();
  // }, [UserCode]);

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
      console.log(User)
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ApiBanking/approvalmatrixfindone`,
        { Loc_code: User.Location },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response);
      setisClicked(false);
      const data = response.data;
      setUser((prev: User) => ({
        ...prev,
        ...data?.data[0],
        Created_by: user?.id,
      }));
      setApprovers(data.data)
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
        `${process.env.NEXT_PUBLIC_URL}/ApiBanking/findAllUsers`,
        {
          branch: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setOptions(response.data.data);
      setDepartmentOptions(response.data.Department);
      setBranchOptions(response.data.branch);
      setisClicked(false);
    } catch (e) {
      setisClicked(false);
      console.log(e);
    }
  };

  const handleSelectChange = async (name, value) => {
    try {
      console.log(name, value)
      if (value?.toString().includes(',')) return;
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

  const saveUserData1 = async () => {
    fetchUserData();
  };

  const doubleclicked = (row) => {
    setUser((prev: User) => ({
      ...prev,
      ...row,
    }));
  };

  // useEffect(() => {
  //   const updatedUsers = options?.filter((user) => {
  //     // Create an array of approver values, ensuring undefined/null values are excluded
  //     const approvers = [
  //       User?.Approver_1A,
  //       User?.Approver_1B,
  //       User?.Approver_1C,
  //       User?.Approver_3A,
  //       User?.Approver_3B,
  //       User?.Approver_3C,
  //     ].filter((approver) => approver !== undefined && approver !== null); // Clean the array
  //     // Check if the user's value is not in the approvers array
  //     return !approvers.includes(user.value);
  //   }); setOptions2(updatedUsers);
  //   console.log(updatedUsers)
  // }, [User])


  const updateUserData = async () => {
    try {
      setisClicked(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ApiBanking/approvalmatrix`,
        { ...User, approvers, Created_by: user?.id },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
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
    { Header: "Apr 1 A", accessor: "approver1_A" },
    { Header: "Apr 1 B", accessor: "approver1_B" },
    { Header: "Apr 2 A", accessor: "approver2_A" },
    { Header: "Apr 2 B", accessor: "approver2_B" },
    { Header: "Apr 3 A", accessor: "approver3_A" },
    { Header: "Apr 3 B", accessor: "approver3_B" },
  ];

  const router = useRouter();

  const back = () => {
    history.back()
  }

  const handleEditClick = (index) => {
    setEditingIndex(index);
  };
  const handleAddClick = (index) => {
    setApprovers((ab) => ([
      ...ab, {}
    ]));
  };

  const handleSaveClick = (index) => {
    setEditingIndex(null);
  };
  const handleSelectChange2 = (index, field, value) => {
    setApprovers((prevApprovers) =>
      prevApprovers.map((approver, i) =>
        i === index ? { ...approver, [field]: value?.toString()?.includes(',') ? '' : value } : approver
      )
    );
  };

  return (
    <main className="grid grid-cols-12 w-full gap-2">
      <section className="py-1 bg-blueGray-50 col-span-12 ">
        <div className="w-full  px-1 mt-1 ">
          <div className="relative flex dark:bg-primary dark:bg-opacity-10 flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-blueGray-100 border-0">
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-between py-1">
                <MediumTitle text={"Bank Approval Hierarchy"} />
                <div className="flex gap-x-2">
                  <Button
                    // disabled={UserCode ? false : true}
                    type="button"
                    variant={"save"}
                    onClick={updateUserData}
                  >
                    Save
                  </Button>
                  <Button
                    type="button"
                    variant={"print"}
                    onClick={back}
                  >
                    BACK
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className=" lg:col-span-12 shadow-xl dark:bg-primary rounded-xl dark:bg-opacity-10  col-span-12 flex-auto px-1 pt-0">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-1/4 px-1 flex items-end gap-2">
            <Fselect
              name="Location"
              title="Location"
              option={BranchOptions}
              initialValue={UserCode}
              handleInputChange={handleSelectChange}
            />

            <Button loading={isClicked} variant={"save"} className="mb-1 h-8" onClick={saveUserData1}>
              <TbRefresh />
            </Button>
          </div>
        </div>
        <hr className="mt-3 border-b-1 border-black-300 py-1.5" />
        <div className="w-full grid grid-cols-2">
          <div className="col-span-1 px-2">
            <div className="px-3">
              <SmallTitle text={"Approval 1"} />
            </div>
            <div className="w-full px-1 flex lg:flex-nowrap flex-wrap gap-2 ">
              <Fselect
                name="Approver_1"
                title="Approval 1A"
                option={options}
                initialValue={User?.Approver_1?.toString()}
                handleInputChange={handleSelectChange}
              />
              <Fselect
                name="Approver_1B"
                title="Approval 1B"
                option={options}
                initialValue={User?.Approver_1B?.toString()}
                handleInputChange={handleSelectChange}
              />
              <Fselect
                name="Approver_1C"
                title="Approval 1C"
                option={options}
                initialValue={User?.Approver_1C?.toString()}
                handleInputChange={handleSelectChange}
              />
            </div>
          </div>
          <div className="col-span-1 border-l-2 px-2">
            <div className="px-3">
              <SmallTitle text={"Approval 3"} />
            </div>
            <div className="w-full px-1 flex lg:flex-nowrap flex-wrap gap-2">
              <Fselect
                name="Approver_3A"
                title="Approval 3A"
                option={options}
                initialValue={User?.Approver_3?.toString()}
                handleInputChange={handleSelectChange}
              />
              <Fselect
                name="Approver_3B"
                title="Approval 3B"
                option={options}
                initialValue={User?.Approver_3B?.toString()}
                handleInputChange={handleSelectChange}
              />
              <Fselect
                name="Approver_3C"
                title="Approval 3C"
                option={options}
                initialValue={User?.Approver_3C?.toString()}
                handleInputChange={handleSelectChange}
              />
            </div>

          </div>
        </div>
        <div>
          <div className="grid grid-cols-1 gap-4 mt-3">

            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-dark">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Department
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Approver 2A
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Approver 2B
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Approver 2C
                  </th>
                </tr>
              </thead>
              <tbody>
                {approvers.map((approver, index) => (
                  <tr key={index} className="bg-white border-b dark:bg-dark dark:border-gray-700 border-gray-200">

                    {editingIndex === index ? (
                      <>
                        <td className="px-6 py-4">

                          <Fselect
                            name="Department"
                            title="Department"
                            option={DepartmentOptions}
                            initialValue={approver.Department}
                            handleInputChange={(name, value) => { handleSelectChange2(index, name, value) }}
                          />
                        </td>
                        <td className="px-6 py-4">

                          <Fselect
                            name="Approver_2"
                            title="Approval 2A"
                            option={options}
                            initialValue={approver.Approver_2}
                            handleInputChange={(name, value) => { handleSelectChange2(index, name, value) }}
                          />
                        </td>
                        <td className="px-6 py-4">

                          <Fselect
                            name="Approver_2B"
                            title="Approval 2B"
                            option={options}
                            initialValue={approver.Approver_2B}
                            handleInputChange={(name, value) => { handleSelectChange2(index, name, value) }}
                          />
                        </td>
                        <td className="px-6 py-4">

                          <Fselect
                            name="Approver_2C"
                            title="Approval 2C"
                            option={options}
                            initialValue={approver.Approver_2C}
                            handleInputChange={(name, value) => { handleSelectChange2(index, name, value) }}
                          />
                        </td>
                      </>

                    ) : (
                      <>
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                          {DepartmentOptions?.find((item) => item.value === approver.Department)?.label || 'Default'}                        </th>
                        <td className="px-6 py-4">
                          {approver.Approver_2}
                        </td>
                        <td className="px-6 py-4">
                          {approver.Approver_2B}
                        </td>
                        <td className="px-6 py-4">
                          {approver.Approver_2C}
                        </td>
                      </>

                    )}
                    <td className="px-6 py-4 ">
                      <div className="flex gap-2 justify-center">

                        {editingIndex === index ? (
                          <Button variant={"save"} className="h-7"
                            onClick={() => handleSaveClick(index)}
                          >
                            Save
                          </Button>
                        ) : (
                          <Button
                            variant={"save"} className="h-7"
                            onClick={() => handleEditClick(index)}
                          >
                            Edit
                          </Button>
                        )}
                        {
                          index == approvers.length - 1 && (
                            <>
                              <Button
                                variant={"save"} className="h-7"
                                onClick={() => handleAddClick(index)}
                              >
                                Add
                              </Button>
                            </>
                          )
                        }
                      </div>

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="w-full lg:w-1/2 px-1">

        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
    </main >
  );
};

export default UserRightsPage;
