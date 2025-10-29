"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Swal from "sweetalert2";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { FaUsers } from "react-icons/fa";
import SmallTitle from "@/components/atoms/smallTitle";
import SelectSearch from "@/components/atoms/Select";
import DataTable from "@/components/Templates/reactTable";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import Fselect from "@/components/atoms/Fselectuser";
import { IoCart } from "react-icons/io5";

const Gatepass = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [isClicked, setIsClicked] = useState(false);

  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const initaldata = {
    name: "",
    DEPARTMENT: "",
    Created_by: user?.name,
    Asset_Type: 2,
  };

  const [formdata, setFormdata] = useState(initaldata);
  const [tabledata, setTabledata] = useState([]);
  const [DepartmentData, setDepartmentData] = useState([]);
  const [IsUpateDisabled, setIsUpateDisabled] = useState(true);
  const [IsSaveDisabled, setIsSaveDisabled] = useState(false);
  const [Id, setId] = useState([]);

  const columns = [
    {
      Header: "Request Id",
      accessor: "Id",
      width: 10,
    },
    {
      Header: "Name",
      accessor: "name",
      width: 10,
    },
    {
      Header: "Department",
      accessor: "Department",
      width: 10,
    },
    {
      Header: "Created By",
      accessor: "Created_by",
      width: 10,
    },
  ];

  const handleTableClick = async (row) => {
    console.log(row, "roe");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/UpdateEmployeeAssetIssue`,
        {
          loc_code: user?.branch,
          UTD: row,
          EmpCode: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data?.Result, "result.data?.Result");
      setFormdata((prevData) => ({
        ...prevData,
        ...result.data?.Result,
      }));
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const handleInputChange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitbtn = async () => {
    if (!formdata.DEPARTMENT) {
      toast({
        title: "Please Select a Department",
        variant: "destructive",
      });
      return;
    }
    try {
      // Proceed with saving the category
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset`,
        { ...formdata }, // Ensure the icon is included
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Category Added successfully.",
        });

        await employeeview();
        // Reset form data
        setFormdata({
          name: "",
          Created_by: user?.name,
          DEPARTMENT: "",
          Asset_Type: 2,
        });
      }
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: `${error.response?.data?.Message || "An error occurred"}`,
          });
    }
  };

  const updatebtn = async () => {

    if (!formdata.DEPARTMENT) {
        toast({
          title: "Please Select a Department",
          variant: "destructive",
        });
        return;
      }
      
    try {
      // Update the category with new data
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/Updatecategory`,
        {
          name: formdata.name,
          id: Id,
          DEPARTMENT: formdata.DEPARTMENT,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      if (result.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Category Updated successfully.",
        });

        await employeeview();
        // Reset form data
        setFormdata({
          name: "",
          Created_by: user?.name,
          DEPARTMENT: "",
          Asset_Type: 2,
        });
        setIsUpateDisabled(true);
        setIsSaveDisabled(false);
      }
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: `${error.response?.data?.Message || "An error occurred"}`,
          });
    }
  };

  const employeeview = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AllAssetCategoryView`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data?.Result, "result.data?.Result");
      setTabledata(result.data?.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    employeeview();
  }, []);

  const DepartmentMaster = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/DepartmentData`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setDepartmentData(result.data.Result);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    DepartmentMaster();
  }, []);

  const ondoubleclick = async (row) => {
    setFormdata((prev) => ({
      ...prev,
      name: row.name || "",
      DEPARTMENT: row.DEPARTMENT || "",
      Created_by: row.Created_by || user?.name,
      Asset_Type: row.Asset_Type || 2,
    }));
    setId(row.Id);
    setIsUpateDisabled(false);
    setIsSaveDisabled(true);
  };

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-4">
        <div className="justify-center p-2">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between py-2">
              <IoCart size={38} className="" title="Purchase" />
                <div className="ml-auto flex space-x-2">
                  <Button
                    variant={"save"}
                    onClick={submitbtn}
                    disabled={IsSaveDisabled}
                  >
                    Save
                  </Button>
                  <Button
                    variant={"update"}
                    onClick={updatebtn}
                    disabled={IsUpateDisabled}
                  >
                    Update
                  </Button>
                  <Button
                    variant={"print"}
                    onClick={() => window.history.back()}
                  >
                    Back
                  </Button>
                </div>
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-3 p-4 rounded-md ">
              <div className="col-span-12 xl:col-span-10 md:col-span-10 ">
                <div>
                  <SmallTitle text={` ADD CATEGORY`} />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 ">
                <hr className="bg-body-color" />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12  items-center justify-center ">
                <Ainput
                  title="Name"
                  type="text"
                  handleInputChange={handleInputChange}
                  name="name"
                  value={formdata.name}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-12  items-center justify-center ">
                <Fselect
                  name="DEPARTMENT"
                  option={DepartmentData}
                  handleInputChange={handleInputChange}
                  title={"Department"}
                  initialValue={formdata.DEPARTMENT}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="col-span-12 xl:col-span-8">
        <div className="justify-center p-2 ">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
              <div className="flex items-center justify-start py-1">
              <IoCart size={38} className="" title="Purchase" />
                <MediumTitle text="Category View" />
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={ondoubleclick}
                  filterPosition="FilterData"
              numericFilterColumns={[]}
                />
              </div>
              <div className="py-6"></div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default Gatepass;
