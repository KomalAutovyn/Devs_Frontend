"use client"
import { useCurrentUser } from "@/app/hooks/use-current-user";
import CustomInputWithDatalist from "@/components/atoms/selectsearch";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FaArrowRightLong } from "react-icons/fa6";
import Swal from "sweetalert2";
import { MdOutlineRefresh } from "react-icons/md";
import dynamic from "next/dynamic";
const OrgChart = dynamic(() => import("./orgCharts"), { ssr: false });import React from 'react'

const page = () => {
  const [formData, setFormData] = useState({
    empcode: "",
    emphead: "",
    hierarchyCode: "",
    HeadUnder: ""
  });
  const user = useCurrentUser();
  const [EMPLOYEE, setEMPLOYEE] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddLoader, setisAddLoader] = useState(false);
  function showSideAlert(message, type) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 2000,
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
  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const AddHeirarchy = async () => {
    try {
      setisAddLoader(true)
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/TeamHierarchy/AddTeam`,
        {
          empcode: formData.empcode,
          TeamEmpcode: formData.HeadUnder
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      fetchSuccessors(formData.empcode);
      showSideAlert(response.data.message, response.data.message == "Relationship added successfully." ? "success" : "error");
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setisAddLoader(false)
    }
  };
  useEffect(() => {
    tabledataapi()
  }, [])
  useEffect(() => {
    fetchHeads()
  }, [formData.empcode])

  const tabledataapi = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setEMPLOYEE(response.data?.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const [empcodeSucc, setempcodeSucc] = useState("");
  const [hierarchyData, setHeads] = useState([]);
  const [TeamView, setTeamView] = useState([]);
  const [successors, setSuccessors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingFor, setLoadingForHead] = useState(false);
  const selfRef = useRef(null);

  useEffect(() => {
    if (selfRef.current) {
      selfRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [hierarchyData]);

  function dataformat(rows, dataOfHead) {
    let hierarchy = {};
    let itemMap = {};
    const AVATAR_URL = "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y";
    const COLORS = ["#cdb4db", "#ffafcc", "#f8ad9d", "#c9cba3", "#00afb9", "#84a59d", "#0081a7", "#e6e6e6"];
    let colorIndex = 0;

    const getColor = () => {
      const color = COLORS[colorIndex % COLORS.length];
      colorIndex++;
      return color;
    };

    const getDesignation = (type) => {
      switch (type) {
        case 619: return "Group Head";
        case 620: return "Team Leader";
        case 621: return "DSE";
        default: return "Designation";
      }
    };

    rows.forEach(row => {
      let itemName = `${row.Misc_Name}-${row.Misc_Abbr}`;
      let item = {
        id: itemName,
        data: {
          imageURL: AVATAR_URL,
          name: itemName,
          designation: getDesignation(row.Misc_Type),
        },
        options: {
          nodeBGColor: getColor(),
          nodeBGColorHover: getColor(),
        },
        children: []
      };
      itemMap[itemName] = item;
      if (itemName == `${dataOfHead.Misc_Name}-${dataOfHead.Misc_Abbr}`) {
        hierarchy[itemName] = item;
      }
    });

    rows.forEach(row => {
      // if (row.Misc_Type === 621 || row.Misc_Type === 620) {
      let parentKey = `${row.Misc_Dtl1}-${rows.find(r => r.Misc_Name == row.Misc_Dtl1)?.Misc_Abbr}`;
      let parentItem = itemMap[parentKey];
      if (parentItem) {
        parentItem.children.push(itemMap[`${row.Misc_Name}-${row.Misc_Abbr}`]);
      } else {
        console.log("Parent not found:", parentKey);
      }
      // }
    });
    console.log(hierarchy);

    const transformHierarchy = (node, visited = new Set()) => {
      if (visited.has(node)) {
        console.warn(`Circular reference detected for node with id: ${node.id}`);
        return null; // Return null if a circular reference is found
      }

      visited.add(node);

      return {
        id: node.id,
        data: node.data,
        options: node.options,
        children: node.children
          ? node.children
            .map((child) => transformHierarchy(child, visited))
            .filter(Boolean) // Remove any null children
          : [],
      };
    };

    // const data = createHierarchyArray(rows)
    return Object.keys(hierarchy).map(rootKey => transformHierarchy(hierarchy[rootKey]));

  }
  const fetchHeads = async () => {
    setLoadingForHead(true);
    try {
      if (!formData.empcode) return;
      const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/TeamHierarchy/heads`, { empcode: formData.empcode }, {
        headers: {
          compcode: user?.Comp_Code
        }
      });
      setHeads(response.data);

      fetchSuccessors(formData.empcode);
    } catch (error) {
      console.error("Error fetching heads:", error);
    } finally {
      setLoadingForHead(false);
    }
  };

  const fetchSuccessors = async (empcode) => {
    setempcodeSucc(empcode)
    setLoading(true);
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_URL}/TeamHierarchy/successors`, { empcode }, {
        headers: {
          compcode: user?.Comp_Code
        }
      });
      setSuccessors(response.data);
      const data = hierarchyData.find((item) => item.empcode == empcode);
      console.log(data);

      const dataaa = dataformat([...response.data, data], data);
      console.log(dataaa, "dayaaaaaa")
      setTeamView(dataaa);
    } catch (error) {
      console.error("Error fetching successors:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    < div className="flex items-center dark:bg-dark bg-white" >
      <div className=" shadow-md rounded-lg p-8 w-full ">
        <h2 className="text-2xl font-bold mb-6 text-center">Hierarchy Explorer</h2>

        {/* Input for Employee Code */}
        <div className="mb-6">
          <div className="flex items-end gap-2">
            <div>
              <CustomInputWithDatalist
                className={"ring-1 focus-visible:ring-2"}
                idPrefix="empcode"
                name="empcode"
                title={"Employee Code"}
                options={EMPLOYEE}
                selectedValue={formData.empcode}
                handleInputChange={handleChange}
              />
            </div>
            <Button
              onClick={fetchHeads}
              variant={"save"}
              className="mt-4"
              loading={loadingFor}
            >
              <MdOutlineRefresh />
            </Button>
          </div>
          <div>
            <p className="pt-2 capitalize">
              Employee Name:- {EMPLOYEE?.find((i) => i.value == formData.empcode)?.label.toLowerCase()}
            </p>
          </div>
          <div className="flex gap-2 items-end">

          </div>

        </div>

        <div className="md:flex w-full gap-2">

          <div className="h-96 md:w-1/2 mt-2 overflow-y-auto border p-4 rounded-lg shadow">
            <ul className="space-y-2">
              {loadingFor ? (
                <div>Loading...</div>
              ) : hierarchyData.length > 0 ? (
                <>
                  {hierarchyData
                    .slice()
                    .map((item, index) => (
                      <li
                        key={index}
                        ref={index === hierarchyData.length - 1 ? selfRef : null}
                        onClick={() => {
                          setHeads(hierarchyData.slice(0, index + 1)); // Keep only the items before the clicked item
                          fetchSuccessors(item.empcode); // Fetch the successors for the clicked item
                        }}

                        className={`cursor-pointer p-2 rounded-lg shadow transform transition hover:cursor-pointer duration-150 ${item.empcode === empcodeSucc
                          ? "bg-[#bfdbfe] dark:bg-[#5f679f]"
                          : "hover:bg-grey"
                          }`}
                      >
                        <div className="flex items-center justify-between space-x-3">
                          <div className="flex gap-2 justify-center items-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth="1.5"
                              stroke="currentColor"
                              className="w-6 h-6 text-blue-500"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M16.5 4.5v15m0 0-7.5-7.5m7.5 7.5 7.5-7.5"
                              />
                            </svg>
                            <div>
                              <div className="font-medium text-lg">{item.EmployeeName} - {item.empcode}</div>
                              <div className="text-sm text-gray-600">
                                Head: {item.HeadName || "None"}
                              </div>
                              <div className="text-xs text-gray-500">
                                Level: {index + 1}
                              </div>
                            </div>
                          </div>
                          <div className="h-full">

                            {item.empcode === empcodeSucc && (
                              <div className="">
                                <FaArrowRightLong />
                                <Button variant={"save"}
                                  onClick={() => {
                                    if (!formData.empcode) {
                                      return;
                                    }
                                    setIsModalOpen(true)
                                  }}
                                  className="h-7"
                                >
                                  +
                                </Button>
                              </div>
                            )}
                          </div>

                        </div>
                      </li>
                    ))}

                </>
              ) : (
                <>
                  <div>No Team found.</div>
                  <Button variant={"save"}
                    onClick={() => {
                      if (!formData.empcode) {
                        return;
                      }
                      setIsModalOpen(true)
                    }}
                    className="h-7"
                  >
                    +
                  </Button>
                </>

              )}
            </ul>
          </div>

          {/* Display Successors */}
          <div className=" md:w-1/2 border mt-2 p-4 rounded-lg shadow h-96 overflow-y-auto">
            <h2 className="text-xl font-bold mb-2">Team</h2>
            {loading ? (
              <div>Loading...</div>
            ) : successors.length > 0 ? (
              <ul className="space-y-2">
                {successors.map((successor, index) => (
                  <li
                    key={index}
                    className="p-4 bg-green-100 rounded-lg shadow hover:bg-green-200 hover:bg-grey hover:cursor-pointer transform transition duration-150"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        empcode: successor.empcode
                      }))
                    }}
                  >
                    <div className="font-medium text-lg">{successor.EmployeeName} - {successor.empcode}</div>
                    <div className="text-sm text-gray-600">Head: {successor.HeadName || "None"}</div>
                    <div className="text-xs text-gray-500">Level: {successor.hierarchy_level}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <div>No Team found.</div>
            )}
          </div>
        </div>
        <div className="mt-4">
          {TeamView.length > 0 ? (
            <OrgChart data={TeamView} key={JSON.stringify(TeamView)} />
          ) : (<>{TeamView}</>)}
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
            <DialogHeader>
              <DialogTitle>Add Employee Under {EMPLOYEE?.find((i) => i.value == formData.empcode)?.label.toLowerCase()} </DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <CustomInputWithDatalist
                  className={"ring-1 focus-visible:ring-2"}
                  idPrefix="HeadUnder"
                  name="HeadUnder"
                  title={"Select employee to add under"}
                  options={EMPLOYEE}
                  selectedValue={formData.HeadUnder}
                  handleInputChange={handleChange}
                />
                <div>
                  <p className="pt-2 capitalize">
                    Employee Name:- {EMPLOYEE?.find((i) => i.value == formData.HeadUnder)?.label.toLowerCase()}
                  </p>
                </div>
                <div>

                  <Button
                    loading={isAddLoader}
                    variant={"save"}
                    className="h-8 rounded mt-2"
                    onClick={AddHeirarchy}
                  >
                    Add
                  </Button>
                </div>

              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div >
  )
}

export default page