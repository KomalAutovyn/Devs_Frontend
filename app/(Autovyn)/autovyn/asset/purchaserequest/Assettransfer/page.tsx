"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselectuser";
import FselectAsset from "@/components/atoms/Fselectasset";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import DataTable from "./_approverTable";
import Swal from "sweetalert2";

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

interface PurchaseReq {
  Po: string | null;
  Req_Date: string | null;
  Contact_Number: string | null;
  Email: string | null;
  Address: string | null;
  City: string | null;
  State: string | null;
  Asset_Category: string | null;
  Created_By: string | null;
  Location: string | number | null;
  LocationTo: string | number | null;
  srm: string | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [selectAsset, setSelectAsset] = useState([]);
  const [errors, setErrors] = useState({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const UTD = searchParams.get("UTD");
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [selectedRowIds, setselectedRowIds] = useState([]);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [totalIssueQty, setTotalIssueQty] = useState(0);

  const columns1 = [
    { Header: "Srno", accessor: "UTD" },
    { Header: "Name", accessor: "Name" },
    { Header: "Qty", accessor: "qty" },
    { Header: "Serial No", accessor: "Serial_No" },
    { Header: "Model", accessor: "Model" },
    { Header: "Manufacturer", accessor: "Manufacturer" },
    { Header: "Description", accessor: "Description" },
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
          readOnly={row.original.flag == '1'} // Disable input if flag is 1
          className="flex h-6 w-full rounded dark:bg-input bg-white px-3 py-0.5 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
        />
      ),
    },
    {
      Header: "Series",
      accessor: "flag",
      width: 10,
      Cell: ({ value }) => (value ? "Yes" : "No"),
    }
  ];

  const handleInputChangeforasset = (value, rowIndex) => {
    const updatedData = [...selectAsset];
    updatedData[rowIndex].issue_qty = value ? parseInt(value, 10) : 0;
    setSelectAsset(updatedData);
    const total = updatedData.reduce((acc, row) => acc + (parseInt(row.issue_qty, 10) || 0), 0);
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
  }, [selectAsset, focusedIndex]);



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
    Po: null,
    Req_Date: getCurrentDate(),
    Contact_Number: null,
    Email: null,
    Address: null,
    City: null,
    State: null,
    Asset_Category: null,
    Created_By: user?.name,
    Location: user?.branch,
    LocationTo: null,
    srm: user?.EMPCODE,
  };
  const [formData, setformData] = useState<PurchaseReq>(initialPurchaseReq);
  const [Assetcategory, setAssetcategory] = useState([]);
  const [Branchs, setBranchs] = useState([]);
  const [Itemname, setItemname] = useState([]);
  const [issueQuantity, setissueQuantity] = useState();
  const [currentIndex, setcurrentIndex] = useState();
  const [inputs, setInputs] = useState([]);
  const [cunsumable, setCunsumable] = useState(false);
  const [services, setServices] = useState([
    {
      Item: null,
      Item_Description: null,
      Unit_Price: null,
      Total_Price: null,
      Discount: null,
    },
  ]);
  const addRow = () => {
    setServices([
      ...services,
      {
        Item_Name: null,
        Item_Desc: null,
        Unit_Price: null,
        Total_Price: null,
        Discount: null,
      },
    ]);
  };
  const removeRow = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setServices(newServices);
  };
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newServices = services.map((service, i) => {
      if (i === index) {
        const updatedService = { ...service, [name]: value };
        console.log(updatedService, "updatedService");
        if (name === "Issue_Quantity") {
          const issueQuantity = parseFloat(value) || 0;
          const availableQuantity = parseFloat(service.Available_Quantity) || 0;
          const Quantity = parseFloat(service.Quantity) || 0;
          if (issueQuantity > availableQuantity) {
            toast({
              title: `Issued Quantity Cannot Be Greater Then Available Quantity`,
              variant: "destructive",
            });
            return service; // Return the original service object without updating
          }
        }

        // Calculate Total Price
        const quantity = parseFloat(updatedService.Issue_Quantity) || 0;
        const unitPrice = parseFloat(updatedService.Unit_Price) || 0;
        const discount = parseFloat(updatedService.Discount) || 0;
        const tax = parseFloat(updatedService.Tax) || 0;

        const totalPrice = quantity * unitPrice;
        const discountAmount = (discount / 100) * totalPrice;
        const discountedPrice = totalPrice - discountAmount;
        const taxAmount = (tax / 100) * discountedPrice;
        const finalPrice = discountedPrice + taxAmount;

        updatedService.Total_Price = finalPrice.toFixed(2);
        return updatedService;
      }
      return service;
    });
    setServices(newServices);
  };
  const FindProducet = async (index, subcategory, issueQuantity, IssuedAsset, AlreadyIssued) => {
    setsellectedrowdata([])
    setissueQuantity(issueQuantity)
    setcurrentIndex(index)
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/FindallProduct`,
        {
          subcategory: subcategory,
          branch: user?.branch,
          AlreadyIssued: AlreadyIssued,
          IssuedAsset: IssuedAsset
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result, "result")
      setSelectAsset(result.data)
      setIsDialogOpen(true)
      if (IssuedAsset) {
        setselectedRowIds(IssuedAsset)
        setsellectedrowdata(IssuedAsset)
      }

    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }

  };
  const handleInputChangeName = async (name, value, index) => {
    const newServices = services.map((service, i) => {
      if (i === index) {
        const updatedService = { ...service, [name]: value };
        // Calculate Total Price
        if (name === "Item") {
          const filteredItems = Itemname?.filter((item) => item.value == value);
          updatedService.Asset_Category = filteredItems[0]?.Group_Id;
          updatedService.Available_Quantity =
            filteredItems[0]?.Available_Quantity || 0;
        }
        const quantity = parseFloat(updatedService.Quantity) || 0;
        const unitPrice = parseFloat(updatedService.Unit_Price) || 0;
        const discount = parseFloat(updatedService.Discount) || 0;
        const tax = parseFloat(updatedService.Tax) || 0;
        const totalPrice = quantity * unitPrice;
        const discountAmount = (discount / 100) * totalPrice;
        const discountedPrice = totalPrice - discountAmount;
        const taxAmount = (tax / 100) * discountedPrice;
        const finalPrice = discountedPrice + taxAmount;
        updatedService.Total_Price = finalPrice.toFixed(2);
        return updatedService;
      }
      return service;
    });
    setServices(newServices);
  };
  const FindAvailable_Quantity = async (value) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/FindAvailable_Quantity`,
        {
          subcategory: value,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result);
    } catch (err) {
      console.log(err);
    }
  };

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };
  const handleInputChange = (name, value) => {
    setformData((prevRow) => ({
      ...prevRow,
      [name]: value,
    }));
  };
  const handleInputChange1 = (name, value) => {
    setformData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    let isValid = true;
    if (!value?.trim()) {
      isValid = true;
    } else if (name === "Contact_Number") {
      isValid = validateMobile(value);
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: value?.trim() ? !isValid : true,
    }));
  };
  const calculateTotalSum = () => {
    let taxableValue = 0;
    let discountedPrice = 0;
    let taxAmount = 0;
    let netAmount = 0;

    services.forEach((service) => {
      const quantity = parseFloat(service.Issue_Quantity) || 0;
      const unitPrice = parseFloat(service.Unit_Price) || 0;
      const discount = parseFloat(service.Discount) || 0;
      const tax = parseFloat(service.Tax) || 0;

      const totalPrice = quantity * unitPrice;
      const discountAmount = (discount / 100) * totalPrice;
      const discountedPriceItem = totalPrice - discountAmount;
      const taxAmountItem = (tax / 100) * discountedPriceItem;
      const netAmountItem = discountedPriceItem + taxAmountItem;

      taxableValue += totalPrice;
      discountedPrice += discountAmount;
      taxAmount += taxAmountItem;
      netAmount += netAmountItem;
    });

    return { taxableValue, discountedPrice, taxAmount, netAmount };
  };
  const totals = calculateTotalSum();

  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/paymentmode`,
        {
          UTD: UTD,
          Req: true,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      if (result.data.Item) {
        setItemname(result.data.Item);
      }
      setAssetcategory(result.data.asset);
      setBranchs(result.data.branch);
      setformData((prev) => ({
        ...prev,
        Po: result.data.PoNumber,
      }));
      if (UTD) {
        setformData(result.data.purchase_requestData);
        setServices(result.data.purchase_request_Dtl_Data);
      }
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  const ItemName = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/paymentmode`,
        {
          branch: user?.branch,
          asset: formData.Asset_Category,
          Req: true,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setItemname(result.data.Item);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    branchapi();
  }, []);

  useEffect(() => {
    if (formData.Asset_Category) {
      ItemName();
    }
  }, [formData?.Asset_Category]);

  useEffect(() => {
    const FindBranchAddress = async () => {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/asset/FindBranchAddress`,
          {
            Location: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,name:user?.name,
            },
          }
        );
        setformData((prevData) => ({
          ...prevData,
          Address: result.data.Address,
          City: result.data.City,
          Contact_Number: result.data.Contact_Number,
          State: result.data.State,
        }));
      } catch (error) {
        toast({
          title: `${error.response?.data.Message}`,
          variant: "destructive",
        });
        console.error("Error fetching data:", error);
      }
    };
    FindBranchAddress();
  }, [user?.branch]);

  const purchaseRequest = async () => {
    console.log(services, "sslsl")
    if (errors.Contact_Number) {
      toast({
        title: "Invalid Contact Number",
        variant: "destructive",
      });
      return;
    }
    const Issue_Quantity = services.filter(
      (item) =>
        item.Issue_Quantity == null ||
        item.Issue_Quantity == "0" ||
        item.Issue_Quantity == ""
    );
    const Item_Description = services.filter(
      (item) => item.Item_Description == null || item.Item_Description == ""
    );
    const Location = services.filter(
      (item) => item.Location == null || item.Location == ""
    );

    const EmptyIssuedAsset = services.filter(
      (item) => !item.IssuedAsset || item.IssuedAsset.length === 0
    );

    console.log(Issue_Quantity, "Issue_Quantity");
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
    if (Location.length > 0) {
      toast({
        title: "Please Select Branch",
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
    console.log("anana", formData, services);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/purchaseRequest`,
        {
          purchaseRequest: formData,
          PurchaseReqProductDetails: services,
          isBranchTransfer: true,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: `Asset Issued Successfully`,
        variant: "default",
      });
      setformData(initialPurchaseReq)
      setServices([])
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "default",
      });
      console.log(err);
    }
  };


  const doubleclicked = (rowData) => {
  };

  const approver = async () => {
    const totalIssueQty = selectedrowdata.reduce((sum, row) => sum + (parseFloat(row.issue_qty) || 0), 0);
    if (totalIssueQty != issueQuantity) {
      toast({
        title: `Selected Asset Cannot Be Greater Or Less then Issue Quantity`,
        variant: "destructive",
      });
      return;
    }

    const newServices = services.map((service, i) => {
      if (i === currentIndex) {
        const updatedService = { ...service, IssuedAsset: selectedrowdata };
        return updatedService;
      }
      return service;
    });
    setServices(newServices);
    setIsDialogOpen(false)
    setsellectedrowdata([])
  };



  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
            <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className=" font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                {UTD ? "Asset Stock Transfer" : "Asset Stock Transfer"}
              </h1>
              <div className="flex  flex-wrap gap-x-2">
                <Button variant={"print"} onClick={() => history.back()}>
                  BACK
                </Button>
                <Button variant={"update"} onClick={purchaseRequest}>
                  Issue Items
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Po}
                readOnly={true}
                type={"text"}
                title="Request Id"
                name={"Po"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Req_Date}
                type={"date"}
                title="Request Date"
                name={"Req_Date"}
                readOnly={UTD}
              />
            </div>
            {/* <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Fselect
                initialValue={formData.Location?.toString()}
                name="Location"
                option={Branchs}
                handleInputChange={handleInputChange}
                title={"Branch"}
                errorMsg={!Branchs.length ? "No options Found" : ""}
                isDisabled
              />
            </div> */}

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange1}
                value={formData.Contact_Number}
                type={"number"}
                title="Contact Number"
                name={"Contact_Number"}
                readOnly={UTD}
                errorMessage={errors.Contact_Number ? "Invalid Number" : ""}
              />
            </div>
            {/* <div className="col-span-12  lg:col-span-6  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Email}
                type={"email"}
                title="Email"
                name={"Email"}
                readOnly={UTD}
              />
            </div> */}
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.City}
                type={"text"}
                title="City"
                name={"City"}
                readOnly={UTD}
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.State}
                type={"text"}
                title="State"
                name={"State"}
                readOnly={UTD}
              />
            </div>
            <div className="col-span-12  lg:col-span-9 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Address}
                type={"text"}
                title="Address"
                name={"Address"}
                readOnly={UTD}
              />
            </div>
          </div>
          <div className="">
            <MediumTitle text="ASSET DETAILS" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="mt-4">
            <div className="overflow-x-scroll h-80 w-full">
              <table className="  table-auto w-full text-xs shadow-signUp rounded-lg">
                <thead className="top-0 z-1 sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white">
                  <tr>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Item
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Category
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start  text-ellipsis whitespace-nowrap">
                      Description
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start  text-ellipsis whitespace-nowrap">
                      Branch
                    </th>
                    {/* <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Quantity
                    </th> */}
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Available
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Issue Qty
                    </th>

                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Select Asset
                    </th>

                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Unit Price
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Discount(&#37;)
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Total Price
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
                      Add
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap">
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
                          initialValue={service.Item}
                          name="Item"
                          option={Itemname}
                          handleInputChange={handleInputChangeName}
                          index={index}
                          title={"Asset Category"}
                          errorMsg={!Itemname.length ? "No options Found" : ""}
                        />
                      </td>
                      <td className="py-2 px-1 w-48">
                        <FselectAsset
                          initialValue={service?.Asset_Category?.toString()}
                          name="Asset_Category"
                          option={Assetcategory}
                          handleInputChange={handleInputChangeName}
                          isDisabled
                          title={"Asset Category"}
                          errorMsg={
                            !Assetcategory.length ? "No options Found" : ""
                          }
                        />
                      </td>
                      <td className="py-2 px-1 w-52">
                        <input
                          type="text"
                          name="Item_Description"
                          value={service.Item_Description}
                          disabled={UTD}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1 w-52">
                        <FselectAsset
                          initialValue={service?.Location?.toString()}
                          name="Location"
                          option={Branchs}
                          index={index}
                          handleInputChange={handleInputChangeName}
                          title={"Branch"}
                          errorMsg={!Branchs.length ? "No options Found" : ""}
                        />
                      </td>
                      {/* <td className="py-2 px-1">
                        <input
                          type="number"
                          step="0.01"
                          name="Quantity"
                          value={service.Quantity}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td> */}
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          step="0.01"
                          name="Available_Quantity"
                          disabled
                          value={service.Available_Quantity}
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
                        {service?.IssuedAsset ? (
                          <Button
                            variant="update"
                            onClick={() =>
                              FindProducet(
                                index,
                                service.Item,
                                service.Issue_Quantity,
                                service?.IssuedAsset,
                                service?.AlreadyIssued
                              )
                            }
                          >
                            View Issued Asset
                          </Button>
                        ) : (
                          <Button
                            variant="outline"
                            onClick={() =>
                              FindProducet(
                                index,
                                service.Item,
                                service.Issue_Quantity,
                                service?.IssuedAsset,
                                service?.AlreadyIssued
                              )
                            }
                          >
                            Select Asset
                          </Button>
                        )}
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          name="Unit_Price"
                          value={service.Unit_Price}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          name="Discount"
                          value={service.Discount}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          name="Total_Price"
                          value={service.Total_Price}
                          readOnly
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>

                      <td className="py-2 px-1">
                        <Button
                          type="button"
                          onClick={addRow}
                          variant={"update"}
                        >
                          Add Item
                        </Button>
                      </td>
                      <td className="py-2 px-1">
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
                <tr className="border-b border-t border-body-color bg-white dark:bg-primary dark:bg-opacity-10">
                  <td colSpan={7}></td>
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
                </tr>
              </table>
            </div>
          </div>
          <div className="col-span-12 mt-2 items-center">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="w-full max-w-screen-lg bg-off dark:bg-input ">
                <DialogHeader>
                  <DialogTitle>Assets</DialogTitle>
                  <hr className="bg-body-color" />
                  <DialogDescription>
                    <div className="grid grid-cols-1 gap-4">
                      <DataTable
                        columns={columns1}
                        check={check}
                        selectValue="UTD"
                        data={selectAsset}
                        setsellectedrowdata={setsellectedrowdata}
                        selectedRowIds={selectedRowIds}
                        height="400px"
                        texta="Issue The Selected Asset"
                        onRowDoubleClick={doubleclicked}
                        handleapprove={approver}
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
