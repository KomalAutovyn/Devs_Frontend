"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useState } from "react";
import SelectSearch from "@/components/atoms/Select";
import { useSearchParams } from "next/navigation";
import Swal from "sweetalert2";
import Eselect from "@/components/atoms/EselectAsset";
import { IoCart } from "react-icons/io5";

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
  Name: string | null;
  Model: string | null;
  Category: string | null;
  Subcategory: string | null;
  Asset_Nature: string | null;
  ITEM_TYPE: string | null;
  UOM1: string | null;
  Unit_Rate: string | null;
  Created_By: string | null;
  Location: string | null;
  Qty: string | null;
  ITEM_SUB_TYPE: string | null; 
  
}
const itemSubtype = [
  { value: "1", label: "Routine" },
  { value: "2", label: "Non-Routine" },
];

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const UTD = searchParams.get("UTD");

  const initialPurchaseReq: PurchaseReq = {
    Name: null,
    Model: null,
    Category: null,
    Subcategory: null,
    Asset_Nature: null,
    ITEM_TYPE: null,
    UOM1: null,
    Unit_Rate: null,
    Created_By: user?.id,
    Location: user?.branch,
    Qty: "1",
  ITEM_SUB_TYPE: null,
  };
  const [formData, setformData] = useState<PurchaseReq>(initialPurchaseReq);
  const [Assetcategory, setAssetcategory] = useState([]);
  const [UOMoption, setUOMoption] = useState([]);
  const [Itemname, setItemname] = useState([]);
  const [VendorDetail, setVendorDetail] = useState([]);
  const [services, setServices] = useState([
    {
      Ledg_Code: null,
      Rate: null,
      Qty_From: null,
      Valid_From: null,
      Valid_Upto: null,
      IsActive: null,
      Loc_Code: user?.branch,
    },
  ]);
  const addRow = () => {
    setServices([
      ...services,
      {
        Ledg_Code: null,
        Rate: null,
        Qty_From: null,
        Valid_From: null,
        Valid_Upto: null,
        IsActive: null,
        Loc_Code: user?.branch,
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

        // Calculate Total Price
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

  const handleChangesubcategory = (name, value, index) => {
    // Create a mock event object or modify e.target
    const event = {
      target: {
        name: name,
        value: value,
      },
    };
    // Now pass the modified event to handleChange
    handleChange(index, event);
  };
  const handleInputChange = (name, value) => {
    setformData((prevRow) => ({
      ...prevRow,
      [name]: value,
    }));
  };

  const calculateTotalSum = () => {
    let taxableValue = 0;
    let discountedPrice = 0;
    let taxAmount = 0;
    let netAmount = 0;

    services.forEach((service) => {
      const quantity = parseFloat(service.Quantity) || 0;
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

  const AddBranch = async () => {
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
      console.log(result.data, "komalnuwal");
      setAssetcategory(result.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    AddBranch();
    VendorDtl();
  }, []);

  const ItemName = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/getsubcategoryandUOM`,
        {
          category: formData.Category,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result.data, "kskssksks");
      setItemname(result.data.result);
      setUOMoption(result.data.UOM);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (formData.Category) {
      ItemName();
    }
  }, [formData?.Category]);

  const itemtype = [
    { value: "1", label: "Parts" },
    { value: "2", label: "Service" },
    { value: "3", label: "Capital Goods" },
  ];
  const IsActiveOption = [
    { value: "1", label: "Yes" },
    { value: "0", label: "No" },
  ];

  const VendorDtl = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/LedgVendordtl`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      console.log(result.data,'result.data')
      setVendorDetail(result.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const AddProduct = async () => {

    console.log(services,'servicesservices')
    const invalidFields = services.filter(
      (item) =>
        !item.Ledg_Code ||
        item.Rate === "0" ||
        !item.Qty_From ||
        !item.Valid_From ||
        !item.Valid_Upto ||
        !item.IsActive
    );

    if (invalidFields.length > 0) {
      toast({
        title: "Please complete all fields",
        description: "Ensure all are filled for all items.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Name) {
      toast({
        title: "Please Enter Item Name",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Category) {
      toast({
        title: "Please Select the Category",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Subcategory) {
      toast({
        title: "Please Select the Subcategory",
        variant: "destructive",
      });
      return;
    }
console.log(formData,'formData')
console.log(services,'services')
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/AddProductforPurchase`,
        {
          formData: formData,
          services: services,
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
          text: "Item Added successfully.",
        });
        // Reset formdata1 and states
        setformData({
          Name: null,
          Model: null,
          Category: null,
          Subcategory: null,
          Asset_Nature: null,
          ITEM_TYPE: null,
          UOM1: null,
          Unit_Rate: null,
          Created_By: user?.id,
          Location: user?.branch,
          Qty: "1",
        });

      window.location.reload()
      }
    } catch (error) {
      console.log(error, "error");
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.message}`,
      });
      console.error("Error fetching data:", error);
    }
  };

  const UpdateProduct = async () => {
    const invalidFields = services.filter(
      (item) =>
        !item.Ledg_Code ||
        item.Rate === "0" ||
        !item.Qty_From ||
        !item.Valid_From ||
        !item.Valid_Upto
    );

    if (invalidFields.length > 0) {
      toast({
        title: "Please complete all fields",
        description: "Ensure all are filled for all items.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Name) {
      toast({
        title: "Please Enter Item Name",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Category) {
      toast({
        title: "Please Select the Category",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Subcategory) {
      toast({
        title: "Please Select the Subcategory",
        variant: "destructive",
      });
      return;
    }

    console.log(formData, "formData");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/UpdateProductforPurchase`,
        {
          formData: formData,
          services: services,
          UTD: UTD,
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
          text: "Item Updated successfully.",
        });
        // Reset formdata1 and states
        setformData({
          Name: null,
          Model: null,
          Category: null,
          Subcategory: null,
          Asset_Nature: null,
          ITEM_TYPE: null,
          UOM1: null,
          Unit_Rate: null,
          Created_By: user?.id,
          Location: user?.branch,
          Qty: "1",
        });

        window.history.back();
      }
    } catch (error) {
      console.log(error, "error");
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.message}`,
      });
      console.error("Error fetching data:", error);
    }
  };

  const SetProductforPurchase = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/SetProductforPurchase`,
        {
          UTD: UTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log("purchase Fill");
      console.log(result.data, "purchase Fill");
      setformData(result.data.ItemMaster);
      setServices(result.data.ItemMasterDtl);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (UTD) {
      SetProductforPurchase();
    }
  }, [UTD]);

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 ">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="flex gap-x-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
                <IoCart size={38} className="-mt-1" title="Purchase" />
                ITEM MASTER CREATION
              </h1>
              <div className="flex  flex-wrap gap-x-2">
            
                {!UTD && (
                  <Button variant="save" onClick={AddProduct}>
                    Save
                  </Button>
                )}
                {UTD && (
                  <Button variant="update" onClick={UpdateProduct}>
                    Update
                  </Button>
                )}
                    <Button variant={"print"} onClick={() => history.back()}>
                  Back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData?.Name}
                type={"text"}
                title="Item Name"
                name={"Name"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData?.Model}
                type={"text"}
                title="Item Code"
                name={"Model"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6 mt-1">
              <SelectSearch
                name="Category"
                options={Assetcategory}
                handleInputChange={handleInputChange}
                title={"Asset Category"}
                errorMsg={!Assetcategory.length ? "No options Found" : ""}
                selectedValue={formData.Category}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6 mt-1">
              <SelectSearch
                name="Subcategory"
                options={Itemname}
                handleInputChange={handleInputChange}
                title={"Subcategory"}
                selectedValue={formData.Subcategory}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData?.Asset_Nature}
                type={"text"}
                title="HSN Code"
                name={"Asset_Nature"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6 mt-1">
              <SelectSearch
                name="ITEM_TYPE"
                options={itemtype}
                handleInputChange={handleInputChange}
                title={"Item Type"}
                selectedValue={formData.ITEM_TYPE}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6 mt-1">
              <SelectSearch
                name="UOM1"
                options={UOMoption}
                handleInputChange={handleInputChange}
                title={"UOM"}
                selectedValue={formData.UOM1}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData?.Unit_Rate}
                type={"text"}
                
                title="Purchase Rate"
                name={"Unit_Rate"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6 mt-1">
              <SelectSearch
                name="ITEM_SUB_TYPE"
                options={itemSubtype}
                handleInputChange={handleInputChange}
                title={"Item Sub Type"}
                selectedValue={formData.ITEM_SUB_TYPE}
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
              <table className="  table-auto w-full text-xs shadow-signUp rounded-lg">
                <thead className="top-0 z-1 sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white w-full">
                  <tr>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-80">
                      Vendor Name
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      Vendor Rate
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      Minimum Quantity
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      Date From
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-56">
                      Date Upto
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start text-ellipsis whitespace-nowrap w-48">
                      IsActive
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
                      <td className="py-2 px-1">
                        {/* <SelectSearch
                          selectedValue={service.Ledg_Code}
                          name="Ledg_Code"
                          options={VendorDetail}
                          handleInputChange={handleChangesubcategory}
                          index={index}
                          errorMsg={!Itemname.length ? "No options Found" : ""}
                          className={"-mt-2"}
                        /> */}
                         <Eselect
                          h={"9"}
                          name={"Ledg_Code"}
                          option={VendorDetail}
                          index={index}
                          className={
                            "flex h-10 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          }
                          handleInputChange={handleChangesubcategory}
                          initialValue={service.Ledg_Code?.toString()}
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          step="0.01"
                          name="Rate"
                          value={service.Rate}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="number"
                          step="0.01"
                          name="Qty_From"
                          value={service.Qty_From}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="date"
                          step="0.01"
                          name="Valid_From"
                          value={service.Valid_From}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <input
                          type="date"
                          step="0.01"
                          name="Valid_Upto"
                          value={service.Valid_Upto}
                          onChange={(e) => handleChange(index, e)}
                          className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1">
                        <Eselect
                          h={"9"}
                          name={"IsActive"}
                          option={IsActiveOption}
                          index={index}
                          className={
                            "flex h-10 w-full rounded dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          }
                          handleInputChange={handleChangesubcategory}
                          initialValue={service.IsActive}
                        />
                      </td>
                      {!UTD && (
                        <>
                          <td className="py-2 w-28 mr-2">
                            <Button
                              type="button"
                              onClick={addRow}
                              variant={"update"}
                              className="w-full"
                            >
                              Add Item
                            </Button>
                          </td>
                          <td className="py-2 w-28">
                            <Button
                              type="button"
                              onClick={() => removeRow(index)}
                              variant={"print"}
                              className="w-full"
                            >
                              Remove
                            </Button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrder;
