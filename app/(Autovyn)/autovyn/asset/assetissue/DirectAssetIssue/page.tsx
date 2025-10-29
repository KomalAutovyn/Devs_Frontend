"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselect";
import FselectAsset from "@/components/atoms/Fselectasset";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import DataTable from "./_approverTable";
import { useSearchParams } from "next/navigation";
import { AiOutlineAudit } from "react-icons/ai";

interface PurchaseReq {
  tran_id: string | null;
  IssuedDate: string | null;
  EmpCode: string | null;
  Created_By: string | null;
  Location: string | number | null;
  EmpMobile: string | number | null;
  Email: string | number | null;
  Address: string | number | null;
}

const IsReturnable = [
  { label: "No", value: "2" },
  { label: "Yes", value: "1" },
];

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const Assets = searchParams.get("Assets");
  const IssueUTD = searchParams.get("IssueUTD");
  const AssetRequestUTD = searchParams.get("AssetRequestUTD");
  const { toast } = useToast();
  const [errors, setErrors] = useState({});
  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }
  const initialPurchaseReq: PurchaseReq = {
    tran_id: null,
    IssuedDate: getCurrentDate(),
    EmpCode: null,
    Location: user?.branch,
    EmpMobile: null,
    Email: null,
    Address: null,
    Created_By: user?.name,
  };
  const [formData, setformData] = useState<PurchaseReq>(initialPurchaseReq);
  const [isClicked, setIsClicked] = useState(false);
  const [branch, setBranch] = useState([]);
  const [Empcode, setEmpcode] = useState([]);
  const [RequestBy, setRequestBy] = useState("");
  const [Itemname, setItemname] = useState([]);
  const [issueQuantity, setissueQuantity] = useState();
  const [currentIndex, setcurrentIndex] = useState();
  const [selectAsset, setSelectAsset] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRowIds, setselectedRowIds] = useState([]);
  const [totalIssueQty, setTotalIssueQty] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [IssuedAsset, setIssuedAsset] = useState([]);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [services, setServices] = useState([
    {
      Category: null,
      SubCategory: null,
      Issued_Asset: null,
      Description: null,
      Available: null,
      SerialNo: null,
      Reason: null,
      Quantity: null,
      Returnable: null,
    },
  ]);

  useEffect(() => {
    const fetchData = async () => {
      if (Assets) {
        console.log("shsshshsshs");
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/asset/filldirectissue`,
            { Assets: Assets, Location: user?.branch },
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          setServices(response.data.Result);
          console.log(response, "response");
        } catch (err) {
          console.log(err);
        }
      }
    };
    fetchData();
  }, [Assets]);

  useEffect(() => {
    const fillData = async () => {
      if (IssueUTD) {
        console.log("shsshshsshs");
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/asset/filldirectissueforAssetRequest`,
            {
              Assets: IssueUTD,
              AssetRequestUTD: AssetRequestUTD,
              Location: user?.branch,
            },
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          setServices(response.data.Result);
          setRequestBy(response.data.UTD.OnBehalfEmpCode);
          console.log(response.data, "asdfgdsasdfg");
        } catch (err) {
          console.log(err);
        }
      }
    };
    fillData();
  }, [IssueUTD]);

  const [Assetcategory, setAssetcategory] = useState([]);

  const columns2 = [
    {
      Header: "SRNO",
      accessor: "UTD",
      width: 10,
    },
    {
      Header: "Asset NAME",
      accessor: "Name",
      width: 10,
    },
    {
      Header: "Quantity",
      accessor: "qty",
      width: 10,
    },
    {
      Header: "Serial No",
      accessor: "Serial_No",
      width: 10,
    },
    {
      Header: "Model",
      accessor: "Model",
      width: 10,
    },
    {
      Header: "Manufacturer",
      accessor: "Manufacturer",
      width: 10,
    },
    {
      Header: "Description",
      accessor: "Description",
      width: 10,
    },
    {
      Header: "Issue Qty",
      accessor: "issue_qty",
      Cell: ({ row }) => (
        <input
          id={`issue-qty-input-${row.index}`} // Give each input a unique ID for focus management
          type="number"
          value={row.original.issue_qty} // Show 1 if flag is 1
          onChange={(e) => handleInputChangeforasset(e.target.value, row.index)}
          onFocus={() => setFocusedIndex(row.index)} // Keep track of the focused input
          style={{ width: "100%" }}
          readOnly={row.original.flag == "1"} // Disable input if flag is 1
          className="flex h-6 w-full rounded dark:bg-input bg-white px-3 py-0.5 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
        />
      ),
    },
    {
      Header: "Series",
      accessor: "flag",
      width: 10,
      Cell: ({ value }) => (value ? "Yes" : "No"),
    },
  ];

  const handleInputChangeforasset = (value, rowIndex) => {
    const updatedData = [...IssuedAsset];
    updatedData[rowIndex].issue_qty = value;
    setIssuedAsset(updatedData);
    const total = updatedData.reduce(
      (acc, row) => acc + (parseInt(row.issue_qty, 10) || 0),
      0
    );
    setTotalIssueQty(total);
    setFocusedIndex(rowIndex);
  };
  useEffect(() => {
    if (focusedIndex !== null) {
      const input = document.getElementById(`issue-qty-input-${focusedIndex}`);
      if (input) {
        input.focus();
      }
    }
  }, [IssuedAsset, focusedIndex]);

  const handleInputChangeName = (name, value, index) => {
    const newServices = services.map((service, i) => {
      if (i === index) {
        const updatedService = { ...service, [name]: value };

        if (name === "SubCategory") {
          const filteredItems = Itemname?.filter((item) => item.value == value);
          updatedService.Category = filteredItems[0]?.Group_Id;
          updatedService.Available = filteredItems[0]?.Available_Quantity || 0;
        }

        return updatedService; // Return the updated service
      }

      return service; // Return the original service if index doesn't match
    });

    setServices(newServices); // Update state with the modified services array
  };

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newServices = services.map((service, i) => {
      if (i === index) {
        const updatedService = { ...service, [name]: value };
        return updatedService;
      }
      return service;
    });
    setServices(newServices);
  };

  const handleInputChange = (name, value) => {
    setformData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    api();
  }, []);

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
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setBranch(result.data.branch);
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };
  const EmployeeData = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeData`,
        {
          EmpCode: formData.EmpCode,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setformData((prevData) => ({
        ...prevData,
        EmpMobile: result.data.res1?.mobile_no,
        Email: result.data.res1?.CORPORATEMAILID,
        EMPLOYEEDESIGNATION: result.data.res1?.EMPLOYEEDESIGNATION,
        EMPLOCATION: result.data.res1?.EMPLOCATION,
      }));
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setEmpcode(response.data?.data);
      setformData((prev) => ({
        ...prev,
        EmpCode: RequestBy,
      }));
    };
    fetchData();
  }, []);

  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/paymentmode1`,
        {
          Req: true,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (result.data.Item) {
        setItemname(result.data.Item);
      }
      setAssetcategory(result.data.asset);
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    branchapi();
  }, []);

  useEffect(() => {
    const DoumentData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeData`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setformData((prev) => ({
        ...prev,
        tran_id: response.data.DocumentNo,
      }));
    };
    DoumentData();
  }, []);

  useEffect(() => {
    EmployeeData();
  }, [formData.EmpCode]);

  const FindProducet = async (
    index,
    subcategory,
    issueQuantity,
    Issued_Asset,
    AlreadyIssued
  ) => {
    setissueQuantity(issueQuantity);
    setcurrentIndex(index);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/FindallProduct`,
        {
          subcategory: subcategory,
          branch: user?.branch,
          AlreadyIssued: AlreadyIssued,
          IssuedAsset: Issued_Asset,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setSelectAsset(result.data);
      setIsDialogOpen(true);
      setselectedRowIds(Issued_Asset);
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  const addRow = () => {
    setServices([
      ...services,
      {
        Category: null,
        SubCategory: null,
        Issued_Asset: null,
        Description: null,
        Available: null,
        SerialNo: null,
        Reason: null,
        Quantity: null,
        Returnable: null,
      },
    ]);
  };

  const Inputchange = (name, value) => {
    setformData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const removeRow = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setServices(newServices);
  };

  const IssueData = async () => {
    const Issue_Quantity = services.filter(
      (item) =>
        item.Issue_Quantity == null ||
        item.Issue_Quantity == "0" ||
        item.Issue_Quantity == ""
    );
    const Item_Description = services.filter(
      (item) => item.Description == null || item.Description == ""
    );

    const EmptyIssuedAsset = services.filter(
      (item) => !item.Issued_Asset || item.Issued_Asset.length === 0
    );
    if (Issue_Quantity.length > 0) {
      toast({
        title: "Please Enter Issue Quantity",
        variant: "destructive",
      });
      return;
    }
    if (Item_Description.length > 0) {
      toast({
        title: "Please Enter Description",
        variant: "destructive",
      });
      return;
    }

    if (EmptyIssuedAsset.length > 0) {
      toast({
        title: "Please Select Asset",
        variant: "destructive",
      });
      return;
    }

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/IssueDirectItemAdd`,
        {
          Formdata: formData,
          Service: services,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      toast({
        title: `Asset Issued Successfully`,
        variant: "default",
      });
      setformData(initialPurchaseReq);
      setServices([]);
      await branchapi();
      setformData((prev) => ({
        ...prev,
        tran_id: result.data.data,
      }));
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };

  const approver = async () => {
    const totalIssueQty = selectedrowdata.reduce(
      (sum, row) => sum + (parseFloat(row.issue_qty) || 0),
      0
    );
    if (totalIssueQty != issueQuantity) {
      toast({
        title: `Selected Asset Cannot Be Greater Or Less then Issue Quantity`,
        variant: "destructive",
      });
      return;
    }

    const newServices = services.map((service, i) => {
      if (i === currentIndex) {
        const updatedService = { ...service, Issued_Asset: selectedrowdata };
        return updatedService;
      }
      return service;
    });
    setServices(newServices);
    setIsDialogOpen(false);
    setsellectedrowdata([]);
  };

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="flex items-center gap-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                <AiOutlineAudit
                  size={22}
                  className="text-gray-700 dark:text-gray-300"
                />
                DIRECT ASSET ISSUE
              </h1>
              <div className="flex flex-wrap gap-x-2">
                <Button variant={"update"} onClick={IssueData}>
                  Issue Items
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.tran_id}
                type={"text"}
                readOnly={true}
                title="Document No."
                name={"tran_id"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.IssuedDate}
                type={"date"}
                title="Issue Date"
                disabled
                name={"IssuedDate"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Fselect
                name="Location"
                option={branch}
                handleInputChange={handleInputChange}
                title={"Branch"}
                initialValue={formData.Location?.toString()}
              />
            </div>
          </div>
          <div className="">
            <MediumTitle text="EMPLOYEE DETAILS" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6 mt-1">
              <Fselect
                name="EmpCode"
                option={Empcode}
                handleInputChange={handleInputChange}
                title={"Employee Name"}
                initialValue={RequestBy}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.EmpMobile}
                type={"number"}
                title="MobileNo."
                name={"EmpMobile"}
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.EMPLOYEEDESIGNATION}
                type={"text"}
                title="DESIGNATION"
                name={"EMPLOYEEDESIGNATION"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.EMPLOCATION}
                type={"text"}
                title="EMPLOYEE LOCATION"
                name={"EMPLOCATION"}
              />
            </div>
          </div>
          <div className="">
            <MediumTitle text="PRODUCT DETAILS" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="mt-4">
            <div className="overflow-x-scroll h-80">
              <table className="  table-auto w-full text-xs  rounded-lg">
                <thead className="top-0 z-1 sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
                  <tr>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      SubCategory
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Category
                    </th>
                    {/* <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Asset
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      Asset Serial No.
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Quantity
                    </th> */}
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Available
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Issue Qty
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Select Asset
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Returnable
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Description
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Remark
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Add
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start">
                      Remove
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {services.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center m-2">
                        <Button
                          type="button"
                          onClick={addRow}
                          variant={"update"}
                        >
                          Add New Item
                        </Button>
                      </td>
                    </tr>
                  )}
                  {services.map((service, index) => (
                    <tr
                      key={index}
                      className="border-t border-b border-body-color"
                    >
                      <td className="py-2 px-1 w-48">
                        <FselectAsset
                          initialValue={service.SubCategory}
                          name="SubCategory"
                          option={Itemname}
                          handleInputChange={handleInputChangeName}
                          index={index}
                          title={"Asset Category"}
                          errorMsg={!Itemname.length ? "No options Found" : ""}
                        />
                      </td>
                      <td className="py-2 px-1 w-48">
                        <FselectAsset
                          initialValue={service?.Category}
                          name="Category"
                          option={Assetcategory}
                          handleInputChange={handleInputChangeName}
                          isDisabled
                          title={"Asset Category"}
                          errorMsg={
                            !Assetcategory.length ? "No options Found" : ""
                          }
                        />
                      </td>
                      {/* <td className="py-2 px-1 w-56">
                        <FselectAsset
                          initialValue={service?.Issued_Asset?.toString()}
                          name="Issued_Asset"
                          option={Asset}
                          handleInputChange={handleInputChangeName}
                          title={"Asset"}
                          index={index}
                        />
                      </td>
                      <td className="py-2 px-1 w-32">
                        <input
                          type="text"
                          step="0.01"
                          name="SerialNo"
                          value={service.SerialNo}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          disabled
                        />
                      </td>
                      <td className="py-2 px-1 w-24">
                        <input
                          type="number"
                          step="0.01"
                          name="Quantity"
                          value={service.Quantity}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td> */}
                      <td className="py-2 px-1 w-32">
                        <input
                          type="text"
                          name="Available"
                          value={service.Available}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          step="0.01"
                          name="Issue_Quantity"
                          value={service.Issue_Quantity}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>

                      <td className="py-2 px-1">
                        {service?.Issued_Asset ? (
                          <Button
                            variant="update"
                            onClick={() =>
                              FindProducet(
                                index,
                                service.SubCategory,
                                service?.Issue_Quantity,
                                service?.Issued_Asset,
                                service?.AlreadyIssued
                              )
                            }
                          >
                            View Issued Aset
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            onClick={() =>
                              FindProducet(
                                index,
                                service.SubCategory,
                                service?.Issue_Quantity,
                                service?.Issued_Asset,
                                service?.AlreadyIssued
                              )
                            }
                          >
                            Select Asset
                          </Button>
                        )}
                      </td>
                      <td className="py-2 px-1 w-36">
                        <FselectAsset
                          initialValue={service?.Returnable}
                          name="Returnable"
                          option={IsReturnable}
                          handleInputChange={handleInputChangeName}
                          title={"Returnable"}
                          index={index}
                        />
                      </td>

                      <td className="py-2 px-1 w-96">
                        <input
                          type="text"
                          name="Description"
                          value={service.Description}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1 w-80">
                        <input
                          type="text"
                          name="Reason"
                          value={service.Reason}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-3 w-14">
                        <Button
                          type="button"
                          onClick={addRow}
                          variant={"update"}
                        >
                          Add Item
                        </Button>
                      </td>
                      <td className="py-2 px-0 w-14">
                        <Button
                          type="button"
                          onClick={() => removeRow(index)}
                          variant={"print"}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                {/* <tr className="border-b border-t border-body-color bg-white dark:bg-primary dark:bg-opacity-10">
                  <td colSpan={UTD ? 7 : 4}></td>
                  <td className="py-2 px-2 text-left font-bold whitespace-nowrap text-ellipsis">
                    Taxable Value: {totals.taxableValue.toFixed(2)}
                  </td>
                  <td className="py-2 px-2 text-left font-bold  whitespace-nowrap text-ellipsis">
                    Discounted Price: {totals.discountedPrice.toFixed(2)}
                  </td>
                  <td className="py-2 px-2 text-left font-bold  whitespace-nowrap text-ellipsis">
                    Net Amount: {totals.netAmount.toFixed(2)}
                  </td>
                  <td colSpan="2"></td>
                </tr> */}
              </table>
            </div>
          </div>

          <div className="col-span-12 mt-2 items-center">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="w-full max-w-screen-lg  bg-off dark:bg-input ">
                <DialogHeader>
                  <DialogTitle>Assets</DialogTitle>
                  <hr className="bg-body-color" />
                  <DialogDescription>
                    <div className="grid grid-cols-1 gap-4">
                      <DataTable
                        columns={columns2}
                        selectValue="UTD"
                        data={selectAsset}
                        setsellectedrowdata={setsellectedrowdata}
                        selectedRowIds={selectedRowIds}
                        height="400px"
                        texta="Select Asset"
                        selectedRow={formData}
                        // onRowDoubleClick={doubleclicked}
                        handleapprove={approver}
                        Inputchange={Inputchange}
                      />
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
