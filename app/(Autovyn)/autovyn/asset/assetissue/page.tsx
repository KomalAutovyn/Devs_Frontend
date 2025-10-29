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
import { AiOutlineAudit } from "react-icons/ai";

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
    tran_id: "",
    Req_Date: getCurrentDate(),
    Category: "",
    SubCategory: "",
    Description: "",
    Reason: "",
    Quantity: "",
    EmpCode: user?.EMPCODE,
    EmpName: "",
    srm: user?.EMPCODE,
    Location: user?.branch,
    Created_By: user?.name,
    IsUpdate: false,
  };

  const [formdata, setFormdata] = useState(initaldata);
  const [tabledata, setTabledata] = useState([]);
  const [Category, setCategory] = useState([]);
  const [SubCategory, setSubCategory] = useState({});
  const [Branch, setBranch] = useState([]);

  const columns = [
    {
      Header: "Request Id",
      accessor: "tran_id",
      width: 10,
    },
    {
      Header: "Date",
      accessor: "REQ_DATE",
      width: 10,
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string

        const dateObj = new Date(value);

        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    {
      Header: "Type of Asset",
      accessor: "SubCategoryName",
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
    {
      Header: "Action",
      accessor: "act_out_time",
      Cell: ({ row }) => {
        const { tran_id, Appr_1_Stat, fin_appr } = row.original;
        if (Appr_1_Stat === null && fin_appr === null) {
          return (
            <Button
              variant={"outline"}
              onClick={() => handleTableClick(tran_id)} // Pass ACT_OUT_TIME for handling
            >
              UPDATE
            </Button>
          );
        }
      },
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
        IsUpdate: true,
        ...result.data?.Result,
      }));
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const Inputchange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const handleInputChange = (name, value) => {
    setFormdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };


  const submitbtn = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeAssetSave`,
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
      setFormdata({
        tran_id: "",
        Req_Date: getCurrentDate(),
        Category: "",
        SubCategory: "",
        Description: "",
        Reason: "",
        Quantity: "",
        EmpCode: user?.EMPCODE,
        EmpName: "",
        srm: user?.EMPCODE,
        Location: user?.branch,
        Created_By: user?.name,
        IsUpdate: false,
      });
      setFormdata((prev) => ({
        ...prev,
        tran_id: result.data.RequestId,
        EmpName: result.data.EmpName,

      }));
      await employeeview();
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error occurred while making the get request:", error);
    }
  };

  const updatebtn = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeAssetUpdate`,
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
      setFormdata({
        tran_id: "",
        Req_Date: getCurrentDate(),
        Category: "",
        SubCategory: "",
        Description: "",
        Reason: "",
        Quantity: "",
        EmpCode: user?.EMPCODE,
        EmpName: "",
        srm: user?.EMPCODE,
        Location: user?.branch,
        Created_By: user?.name,
        IsUpdate: false,
      });
      setFormdata((prev) => ({
        ...prev,
        tran_id: result.data.RequestId,
        EmpName: result.data.EmpName,

      }));
      await employeeview();
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error occurred while making the get request:", error);
    }
  };

  const employeeview = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeView`,
        {
          empcode: user?.EMPCODE,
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
        `${process.env.NEXT_PUBLIC_URL}/Asset/ShowRequestId`,
        {
          EmpCode: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data.result.RequestId, "result.data.result.RequestId")
      setFormdata((prev) => ({
        ...prev,
        tran_id: result.data.result.RequestId,
        EmpName: result.data.employee.EmpName,
      }));
      console.log(result, "result.data?.Result");
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  useEffect(() => {
    AddCategory();
    api();
    ShowRequestId();
  }, []);

  const AddCategory = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseEntryAssetSub`,
        {},
        {
          headers: { compcode: user?.Comp_Code,name:user?.name},
        }
      );
      console.log(result.data, "result.data");
      setSubCategory(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };
  const api = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      console.log(result.data, "sgsyc");
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  const ondoubleclick = async () => { };

  return (
    <main className="grid grid-cols-12 w-full">
      <div className="col-span-12 xl:col-span-4">
        <div className="justify-center p-2">
          <Card className={cn("w-full")}>
            <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
              <div className="flex items-center justify-between py-2">
                <AiOutlineAudit size={34} title="Payroll" />
                <div className="ml-auto flex space-x-2">
                  <Button
                    variant={"save"}
                    onClick={submitbtn}
                    disabled={formdata.IsUpdate} // Disable SAVE button when IsUpdate is true
                  >
                    Save
                  </Button>
                  <Button
                    variant={"update"}
                    onClick={updatebtn}
                    disabled={!formdata.IsUpdate} // Enable UPDATE button only when IsUpdate is true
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
                  <SmallTitle text={` APPLY ASSET REQUEST`} />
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
                  name="tran_id"
                  disabled={true}
                  value={formdata.tran_id}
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
                  title="Employee Name"
                  type="text"
                  handleInputChange={handleInputChange}
                  name="EmpName"
                  disabled={true}
                  value={formdata.EmpName}
                />
              </div>

              <div className="col-span-12 xl:col-span-6 md:col-span-6  items-center justify-center ">
                <SelectSearch
                  title="Branch"
                  options={Branch}
                  name="Location"
                  selectedValue={formdata.Location?.toString()}
                  handleInputChange={Inputchange}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Description"
                  type="text"
                  handleInputChange={Inputchange}
                  name="Description"
                  value={formdata.Description}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center">
                <SelectSearch
                  title="Type of Asset"
                  options={SubCategory}
                  name="SubCategory"
                  selectedValue={formdata.SubCategory}
                  handleInputChange={Inputchange}
                />
              </div>


              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Remark"
                  type="text"
                  handleInputChange={Inputchange}
                  name="Reason"
                  value={formdata?.Reason}
                />
              </div>
              <div className="col-span-12 xl:col-span-12 md:col-span-6  items-center justify-center ">
                <Ainput
                  title="Quantity"
                  type="number"
                  handleInputChange={Inputchange}
                  name="Quantity"
                  value={formdata?.Quantity}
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
                <AiOutlineAudit size={34} className="" title="Payroll" />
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
