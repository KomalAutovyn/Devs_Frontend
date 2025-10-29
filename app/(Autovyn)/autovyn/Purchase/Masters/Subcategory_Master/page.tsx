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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
    Group_Id: "",
    Created_by: user?.name,
  };

  const [formdata, setFormdata] = useState(initaldata);
  const [tabledata, setTabledata] = useState([]);
  const [DepartmentData, setDepartmentData] = useState([]);
  const [IsUpateDisabled, setIsUpateDisabled] = useState(true);
  const [IsSaveDisabled, setIsSaveDisabled] = useState(false);
  const [Id, setId] = useState([]);
  const [purchaseValues, setPurchaseValues] = useState({});
  const [IsDialogOpen6, setIsDialogOpen6] = useState(false);

  const columns = [
    {
      Header: "Request Id",
      accessor: "Id",
      width: 10,
    },
    {
      Header: "Subcategory Name",
      accessor: "name",
      width: 10,
    },
    {
      Header: "Category Name",
      accessor: "CategoryName",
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
    console.log(formdata, "formdata");
    try {
      // Now submit the subcategory data
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/Subcategory`,
        formdata,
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
          text: "SubCategory Added successfully.",
        });
        await employeeview();
        // Reset formdata1 and states
        setFormdata({
          name: "",
          Group_Id: "",
          Created_by: user?.name,
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.Message}`,
      });
      console.error("Error saving subcategory:", error);
    }
  };

  const updatebtn = async () => {
    try {
      // Update the category with new data
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/Updatesubcategory`,
        {
          name: formdata.name,
          id: Id,
          GroupId: formdata.Group_Id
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
          text: "Subcategory Updated successfully.",
        });

        await employeeview();
        // Reset form data
        setFormdata({
          name: "",
          Group_Id: "",
          Created_by: user?.name,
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
        `${process.env.NEXT_PUBLIC_URL}/Asset/AllAssetSubCategoryView`,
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

  const ondoubleclick = async (row) => {
    console.log(row,'rowrowrow')
    setFormdata((prev) => ({
      ...prev,
      name: row.name || "",
      Group_Id: row.Group_Id || "",
      Created_by: row.Created_by || user?.name,
    }));
    setId(row.Id);
    setIsUpateDisabled(false);
    setIsSaveDisabled(true);
  };

  const SetPurchaseMonth = async () => {
    const values = Array.from({ length: 12 }, (_, index) => {
      const monthKey = String(index + 1).padStart(2, "0");
      return {
        Month: monthKey,
        Purchase_Value: purchaseValues[monthKey] || "",
      };
    }).filter((item) => item.Purchase_Value.trim() !== "");

    try {
      const payload = {
        SubcategoryId: Id,
        purchaseData: values,
        Created_by: user?.name
      };

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AddPurchaseMonth`,
        payload,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: `Purchase Value Set Successfully`,
        variant: "default",
      });
      setIsDialogOpen6(false);
    } catch (error) {
      console.error("Error sending data to backend:", error);
    }
  };

  const toggleMothWisePurchase = async () => {
    console.log(Id, "subId");

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/ViewPurchaseMonth`,
        {
          subId: Id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "akakaak");

      const updatedValues = result.data.reduce((acc, item) => {
        acc[item.Month] = item.Purchase_Value; // Use the Month as key
        return acc;
      }, {});

      setPurchaseValues(updatedValues);
    } catch (error) {
      console.error("Error sending data to backend:", error);
    }
    setIsDialogOpen6(true);
  };

  const handleInputChangeMonth = (name, value) => {
    const monthKey = name.split("_")[1];
    setPurchaseValues((prev) => ({
      ...prev,
      [monthKey]: value,
    }));
  };

  const DepartmentMaster = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseEntryAsset`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setDepartmentData(result.data);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    DepartmentMaster();
  }, []);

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
                  <SmallTitle text={` ADD SUBCATEGORY`} />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 ">
                <hr className="bg-body-color" />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12  items-center justify-center ">
                <Fselect
                  name="Group_Id"
                  option={DepartmentData}
                  handleInputChange={handleInputChange}
                  title={"Category"}
                  initialValue={formdata.Group_Id}
                  key={formdata.Group_Id}
                />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12  items-center justify-center ">
                <Ainput
                  title="Subcategory Name"
                  type="text"
                  handleInputChange={handleInputChange}
                  name="name"
                  value={formdata.name}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-12  items-center justify-center ">
                <Button
                  variant={"outline"}
                  onClick={toggleMothWisePurchase}
                  className="w-full"
                  disabled={IsUpateDisabled}
                >
                  Set Month Wise Purchase Value
                </Button>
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
                <MediumTitle text="Subcategory View" />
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

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={IsDialogOpen6} onOpenChange={setIsDialogOpen6}>
          <DialogContent className="w-[600px] max-w-screen-md xs:h-[600px] bg-off dark:bg-dark">
            <DialogHeader>
              <DialogTitle className="text-center">
                <SmallTitle text="ADD MONTH WISE PURCHASE VALUE" />
              </DialogTitle>
              <DialogDescription>
                <div className="lg:col-span-12 md:col-span-12 col-span-12 xs:col-span-12 ">
                  <table className="w-full border-collapse border border-gray-300 text-left">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-2">
                          Month
                        </th>
                        <th className="border border-gray-300 px-4 py-2">
                          Purchase Value
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: 12 }, (_, index) => {
                        const monthKey = String(index + 1).padStart(2, "0"); // e.g., "01", "02"
                        return (
                          <tr key={index}>
                            <td className="border border-gray-300 px-2 pb-2">
                              {monthKey}
                            </td>
                            <td className="border border-gray-300 px-2 pb-2">
                              <Ainput
                                type="text"
                                name={`purchaseValue_${monthKey}`}
                                value={purchaseValues[monthKey] || ""} // Use purchaseValues
                                handleInputChange={handleInputChangeMonth}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="flex justify-center mt-4">
                    <Button variant={"save"} onClick={SetPurchaseMonth}>
                      SET
                    </Button>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
};

export default Gatepass;
