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
import { AiOutlineAudit } from "react-icons/ai";

function showSideAlert(message, type) {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 3000,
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

const option = [
  {
    value: 1,
    label: "DEMO",
  },
  {
    value: 0,
    label: "PERSONAL",
  },
];

const getStatusStyles = (row) => {
  const { APPR1_STATUS, APPR2_STATUS, FINAL_STATUS } = row.original;

  if ((APPR1_STATUS == null || APPR2_STATUS == null) && FINAL_STATUS == null) {
    return { backgroundColor: "rgb(255, 255, 200)", color: "black" }; // Light yellow
  } else if (FINAL_STATUS == 1) {
    return { backgroundColor: "rgb(200, 255, 200)", color: "black" }; // Light green
  } else if (FINAL_STATUS == 0) {
    return { backgroundColor: "rgb(255, 200, 200)", color: "black" }; // Light red
  }
  return {}; // Default styles if no condition matches
};

const columns = [
  {
    Header: "Request Id",
    accessor: "UTD",
    width: 10,
  },
  {
    Header: "Date",
    accessor: "REQ_DATE",
    width: 10,
    Cell: ({ value }) => {
      const date = new Date(value);
      const day = String(date.getDate()).padStart(2, '0'); // Add leading zero
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Add leading zero
      const year = date.getFullYear();
      return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
    },
  },
  {
    Header: "Category",
    accessor: "CategoryName",
    width: 10,
  },
  {
    Header: "Subcategory",
    accessor: "SubCategoryName",
    width: 10,
  },
  {
    Header: "Asset",
    accessor: "AssetName",
    width: 10,
  },
  {
    Header: "Description",
    accessor: "Description",
    width: 10,
  },
  {
    Header: "Reason",
    accessor: "Reason",
    width: 10,
  },
  {
    Header: "Priority Level",
    accessor: "PriorityName",
    width: 10,
  },
  {
    Header: "Service Type",
    accessor: "Service_TypeName",
    width: 10,
  },
  {
    Header: "Approver 1",
    accessor: "apr1_name",
    Cell: ({ row }) => (
      <div
        className={` border-2 p-1  ${row.original.Appr_1_Stat == 1
          ? "border-save"
          : row.original.Appr_1_Stat == 0
            ? "border-exit"
            : "border-yellow"
          }`}
      >
        {row.original.apr1_name}
      </div>
    ),
  },
  {
    Header: "Approver 2",
    accessor: "apr2_name",
    Cell: ({ row }) => (
      <div
        className={` border-2 p-1  ${row.original.Appr_2_Stat == 1
          ? "border-save"
          : row.original.Appr_2_Stat == 0
            ? "border-exit"
            : "border-yellow"
          }`}
      >
        {row.original.apr2_name}
      </div>
    ),
  },
];

const handleTableClick = (row) => { };

const Gatepass = () => {
  const user = useCurrentUser();

  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };


  const initaldata = {
    UTD: "",
    Req_Date: getCurrentDate(),
    Category: "",
    SubCategory: "",
    Description: "",
    Reason: "",
    Priority: "",
    Asset_Product: "",
    Service_Type: "",
    EmpDue_Date: "",
    EmpCode: user?.EMPCODE,
    srm: user?.EMPCODE,
    Location: user?.branch,
    Created_By: user?.name
  };

  const [formdata, setFormdata] = useState(initaldata);
  const [tabledata, setTabledata] = useState([]);
  const [Category, setCategory] = useState([]);
  const [SubCategory, setSubCategory] = useState({});
  const [Asset_Product, setAsset_Product] = useState({});



  const PriorityLevel = [
    { value: 1, label: "Daily Routine" },
    { value: 2, label: "Minor Issue" },
    { value: 3, label: "Urgent Need" },
  ]

  const ServiceType = [
    { value: 1, label: "Routine Service" },
    { value: 2, label: "Paid Service" },
    { value: 3, label: "Warranty Service" },
    { value: 4, label: "Emergency Service" },
    { value: 5, label: "Annual Maintenance Contract (AMC)" },
    { value: 6, label: "Upgrade Service" },
  ]

  const Inputchange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };


  const handleInputChange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitbtn = async () => {
    if(!formdata.EmpDue_Date){
      showSideAlert("Please Enter Due Date", "info");
      return;
    }
    if(!formdata.Category){
      showSideAlert("Please Enter Category", "info");
      return;
    }
    if(!formdata.SubCategory){
      showSideAlert("Please Enter SubCategory", "info");
      return;
    }
    if(!formdata.Description){
      showSideAlert("Please Enter Description", "info");
      return;
    }
    if(!formdata.Reason){
      showSideAlert("Please Enter Reason", "info");
      return;
    }
    if(!formdata.Service_Type){
      showSideAlert("Please Enter Service Type", "info");
      return;
    }
    if(!formdata.Priority){
      showSideAlert("Please Enter Priority Level", "info");
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeAssetServiceSave`,
        {
          formdata,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Your request is submited successfully.",
      });
      console.log(result.data, 'result.dataresult.data')
      setFormdata({
        UTD: "",
        Req_Date: getCurrentDate(),
        Category: "",
        SubCategory: "",
        Description: "",
        Reason: "",
        Priority: "",
        Asset_Product: "",
        Service_Type: "",
        EmpDue_Date: "",
        EmpCode: user?.EMPCODE,
        srm: user?.EMPCODE,
        Location: user?.branch,
        Created_By: user?.name
      });


      setFormdata((prev) => ({
        ...prev,
        UTD: result.data.RequestId,
      }));
      await employeeview();
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const employeeview = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeServiceView`,
        {
          empcode: user?.EMPCODE
        },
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

  const ShowRequestId = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/ShowRequestIdService`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "koal");
      setFormdata((prev) => ({
        ...prev,
        UTD: result.data.RequestId,
      }));
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    ShowRequestId();
  }, []);


  useEffect(() => {
    AddCategory();
  }, []);
  const AddCategory = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseEntryAsset`,
        {},
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
        }
      );
      console.log(result.data, "result.data");
      setCategory(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  const AddSubCategory = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findsub`,
        {
          Category: formdata.Category,
          issue: true
        },
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
        }
      );
      console.log(result.data, "result.data");
      setSubCategory(result.data.Result);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  useEffect(() => {
    AddSubCategory();
  }, [formdata.Category]);


  const AddProduct = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/FindAsset`,
        {
          Subcategory: formdata.SubCategory,
          Location: user?.branch
        },
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
        }
      );
      setAsset_Product(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  useEffect(() => {
    AddProduct();
  }, [formdata.SubCategory]);

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-4">
        <div className="justify-center p-2">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between py-2">
                <AiOutlineAudit size={34}  />
                <div className="ml-auto flex space-x-2">
                  <Button variant={"update"} onClick={submitbtn}>
                    Save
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
                  <SmallTitle text={` APPLY ASSET SERVICE REQUEST`} />
                </div>
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-12 ">
                <hr className="bg-body-color" />
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Request Id"
                  type="text"
                  handleInputChange={handleInputChange}
                  name="UTD"
                  disabled={true}
                  value={formdata.UTD}
                />
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Date"
                  type="date"
                  handleInputChange={handleInputChange}
                  name="Req_Date"
                  disabled={true}
                  value={formdata.Req_Date}
                />
              </div>
              <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Due Date"
                  type="date"
                  handleInputChange={Inputchange}
                  name="EmpDue_Date"
                  redlabel="*"
                  value={formdata?.EmpDue_Date}
                />
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center justify-center ">
                <SelectSearch
                  title="Priority Level"
                  options={PriorityLevel}
                  name="Priority"
                  redlabel="*"
                  selectedValue={formdata.Priority}
                  handleInputChange={Inputchange}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <SelectSearch
                  title="Service Type"
                  options={ServiceType}
                  redlabel="*"
                  name="Service_Type"
                  selectedValue={formdata.Service_Type}
                  handleInputChange={Inputchange}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <SelectSearch
                  title="Category"
                  options={Category}
                  redlabel="*"
                  name="Category"
                  selectedValue={formdata.Category}
                  handleInputChange={Inputchange}
                />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center">
                <SelectSearch
                  title="SubCategory"
                  options={SubCategory}
                  name="SubCategory"
                  redlabel="*"
                  selectedValue={formdata.SubCategory}
                  handleInputChange={Inputchange}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center">
                <SelectSearch
                  title="Asset"
                  options={Asset_Product}
                  name="Asset_Product"
                  redlabel="*"
                  selectedValue={formdata.Asset_Product}
                  handleInputChange={Inputchange}
                />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Description"
                  type="text"
                  redlabel="*"
                  handleInputChange={Inputchange}
                  name="Description"
                  value={formdata.Description}
                />
              </div>

              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Reason"
                  type="text"
                  redlabel="*"
                  handleInputChange={Inputchange}
                  name="Reason"
                  value={formdata?.Reason}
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
                <AiOutlineAudit size={34} className="" />
                <MediumTitle text="Employee View" />
              </div>
            </div>
            <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
              <div className="col-span-12 xl:col-span-12">
                <div className="">
                  <div className=" flex gap-x-2 bg-white dark:bg-primary dark:bg-opacity-10 p-2 items-center justify-center rounded shadow">
                    <div className="bg-yellow bg-opacity-40  w-5 h-5 rounded-md"></div>
                    <div className="text-xs">Pending Request</div>
                    <div className="bg-exit  w-5 h-5 rounded-md"></div>
                    <div className="text-xs">Rejected  Request</div>
                    <div className="bg-save  w-5 h-5 rounded-md"></div>
                    <div className="text-xs">Approve  Request</div>
                  </div>
                </div>
                <DataTable
                  columns={columns}
                  data={tabledata}
                  onRowDoubleClick={handleTableClick}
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
