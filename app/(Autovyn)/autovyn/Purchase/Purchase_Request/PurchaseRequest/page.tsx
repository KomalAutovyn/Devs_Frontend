"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselectuser";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState } from "react";
import Eselect from "@/components/atoms/EselectAsset";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Swal from "sweetalert2";
import DataTable from "@/components/Templates/reactTable";
import SelectSearch from "@/components/atoms/Select";
import FileViewer from "../../../asset/_FileViewer";
import HashloaderComponent from "@/components/Templates/hashloader";
import { IoCart } from "react-icons/io5";

interface PurchaseReq {
  Req_Date: string | null;
  EmpCode: string | null;
  EmpName: string | null;
  OnBehalfEmpCode: string | null;
  Reason: string | null;
  AssetIssue: string | null;
  Contact_Number: string | null;
  Designation: string | null;
  EmpLocation: string | null;
  PrNumber: string | null;
  Asset_Category: string | null;
  Quotation: string | null;
  Created_By: string | null;
  Location: string | null;
  Request_Type: string | null;

}

const RequestTypeOption = [
  { value: "1", label: "Employee Wise" },
  { value: "2", label: "Branch Wise" },
  { value: "3", label: "Common" },
];

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const [RateList, setRateList] = useState({});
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
    Req_Date: getCurrentDate(),
    EmpCode: user?.EMPCODE,
    EmpName: null,
    OnBehalfEmpCode: null,
    PrNumber: null,
    Reason: null,
    AssetIssue: null,
    Quotation: null,
    Contact_Number: null,
    Designation: null,
    EmpLocation: null,
    Asset_Category: null,
    Created_By: user?.name,
    Location: user?.branch,
    Request_Type: null,

  };

  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [Assetcategory, setAssetcategory] = useState([]);
  const [Department, setDepartment] = useState([]);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [Subcategory, setSubcategory] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [printTrigger, setPrintTrigger] = useState(false);
  const [errors, setErrors] = useState({});
  const [UOMoption, setUOMoption] = useState([]);
  const [Empcode, setEmpcode] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [totals, setTotals] = useState({
    taxableValue: 0,
    discountedPrice: 0,
    taxAmount: 0,
    netAmount: 0,
  });
  const [services, setServices] = useState([
    {
      Product_Code: null,
      Item: null,
      Item_Description: null,
      Quantity: null,
      Unit_Price: null,
      Total_Price: null,
      Discount: null,
      Created_By: user?.name,
      Location: user?.branch,
      srm: user?.EMPCODE,
    },
  ]);

  const addRow = (service) => {
    const quantity = parseFloat(RateList.Qty_From) || 0;
    const unitPrice = parseFloat(RateList.party_rate) || 0;
    const totalPrice = quantity * unitPrice;

    if (quantity === 0) {
      if (
        service.Quantity === null ||
        service.Quantity === "" ||
        service.Quantity === 0
      ) {
        toast({
          title: `Please Enter Quantity`,
          variant: "destructive",
        });
        return;
      }
    }
    setServices([
      ...services,
      {
        Product_Code: RateList.item_code,
        Item: null,
        Item_Description: null,
        Vendor: null,
        Quantity: RateList.Qty_From,
        Unit_Price: RateList.party_rate,
        Total_Price: totalPrice.toFixed(2),
        Discount: null,
      },
    ]);
  };
  const removeRow = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setServices(newServices);
  };

  const handleChange = (index, e) => {
    let isMaintain;
    const { name, value } = e.target;
    if (name === "Subcategory") {
      const isSeries = Subcategory.filter((item) => item.value == value);
      if (isSeries.length) {
        isMaintain = isSeries[0].Series;
      }
    }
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
        if (name === "Subcategory") {
          updatedService.isMaintain = isMaintain;
        }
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
  const itemtype = [
    { value: "1", label: "Parts" },
    { value: "2", label: "Service" },
    { value: "3", label: "Capital Goods" },
  ];

  const validateMobile = (value) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(value);
  };

  const handleInputChange1 = (name, value) => {
    setFormData((prevData) => ({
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

  const handleInputChange = (name, value) => {
    setFormData((prevState) => ({
      ...prevState,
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

  useEffect(() => {
    setTotals(calculateTotalSum());
  }, [services]);

  const [Items, setItems] = useState([]);
  const [CurrentIndex, setCurrentIndex] = useState(null);
  const handleItems = async (SubCategory, index) => {
    setIsClicked(true);
    setCurrentIndex(index);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/FindItems`,
        {
          SubCategory: SubCategory,
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsDialogOpen2(true);
      setItems(result.data);
      setIsClicked(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const columns1 = [
    { Header: "Asset Name", accessor: "Name" },
    { Header: "Item", accessor: "Product_Code" },
    { Header: "Description", accessor: "Item_Description" },
    { Header: "Unit Price", accessor: "Unit_Price" },
    { Header: "HSN/SAC", accessor: "HSN" },
    { Header: "UOM", accessor: "UOMName" },
    { Header: "Available Qty", accessor: "Available_Quantity" },
  ];

  const doubleclicked = (Row) => {
    const newServices = services.map((service, i) => {
      if (i === CurrentIndex) {
        const updatedService = { ...service, ...Row };
        return updatedService;
      }
      return service;
    });
    setServices(newServices);
    setIsDialogOpen2(false);
  };

  const ItemName = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/paymentmode`,
        {
          branch: user?.branch,
          asset: formData.Asset_Category,
          Location1: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setSubcategory(result.data.AssetSubcategory);
      setUOMoption(result.data.UOM);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (formData.Asset_Category) {
      ItemName();
      const data = Assetcategory.filter((item) => item.value == formData.Asset_Category)
      setFormData((prev) => ({
        ...prev,
        Department: data[0]?.DEPARTMENT || null
      }));
    }
  }, [formData?.Asset_Category]);

  const AssetRequest = async () => {
    // Price Validation and Special Approval Request
    for (const service of services) {
      const matchingSubcategory = Subcategory.find(
        (sub) => sub.value === service.Subcategory
      );

      if (matchingSubcategory && matchingSubcategory.Purchase_Value) {
        const totalPrice = parseFloat(service.Total_Price);
        const finalValue = parseFloat(matchingSubcategory.final_value || 0);

        if (totalPrice > finalValue) {
          const confirmed = await Swal.fire({
            icon: "info",
            title: `Request for Special Approval`,
            text: `${matchingSubcategory.label} has a Total Price greater than its Limit Price. Would you like to request for special approval?`,
            confirmButtonText: "YES",
            showCancelButton: true,
            cancelButtonText: "NO"
          });
          if (confirmed.isConfirmed) {
            service.IsApproval = 3; // Set IsSpecialApr to 1
          } else {
            return
          }
        }
      }
    }


    // Form Validations
    if (!formData.Asset_Category) {
      toast({
        title: "Please Select Category",
        variant: "destructive",
      });
      return;
    }

    if (errors.Contact_Number) {
      toast({
        title: "Invalid Contact Number",
        variant: "destructive",
      });
      return;
    }

    const invalidFields = services.filter(
      (item) =>
        !item.Quantity || item.Quantity === "0" || !item.Item_Description
    );

    if (invalidFields.length > 0) {
      toast({
        title: "Please complete all fields",
        description: "Ensure Quantity and Description are filled for all items.",
        variant: "destructive",
      });
      return;
    }

    // API Call
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AssetRequest`,
        {
          purchaseOrder: formData,
          PurchaseOrderProductDetails: services,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: `Purchase Request`,
        text: `Purchase Request Has Been Created Successfully.`,
        confirmButtonText: "OK",
      });
      setIsLoading(false);
      window.location.reload();
    } catch (err) {
      toast({
        title: "Error Occurred",
        description: err.response?.data?.message || "Something went wrong.",
        variant: "destructive",
      });
      setIsLoading(false);
      console.error(err);
    }
  };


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
  }, []);

  const handleFileChange = async(event, quotationNumber) => {
    const file = event.target.files[0];
    updatedataimage(file,quotationNumber)
  };

  const updatedataimage = async (selectedFile, status) => {
    console.log(selectedFile,'selectedFile')
    if (!selectedFile) {
      toast({
        title: `Select an Image for Quotation ${status} to Upload`,
        variant: "destructive",
      });
      return;
    }
    try{

      const allowedExtensions = ["pdf", "jpg", "jpeg", "png", "gif", "jfif", "tiff", "tif", "bmp", "webp", "avif"];
 
   
      const fileExtension = selectedFile.name.split(".").pop().toLowerCase();
   
      // Check if the file extension is valid
      if (!allowedExtensions.includes(fileExtension)) {
        toast({
          title: "Invalid file type.",
          description: `Only Pdf and Images are allowed`,
          variant: "destructive",
        });
        return;
      }

      const formdata1 = new FormData();
      formdata1.append("name", user?.name);
      formdata1.append("Image", selectedFile);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );

      setFormData((prevData) => ({
        ...prevData,
        [`Quotation${status}`]: result.data,
      }));
      toast({
        title: `Document Uploaded Successfully for Quotation ${status}`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };




  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/employee/all`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response.data, "response.data");
      setEmpcode(response.data?.data);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const PrNumber = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AssetRequestPoNumber`,
        {
          EmpCode: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response, "response.data");
      setDepartment(response.data.Department)
      setFormData((prev) => ({
        ...prev,
        PrNumber: response.data.PrNumber,
        EmpName: response.data.EmpName,
      }));
    };
    PrNumber();
  }, []);

  const EmployeeData = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/EmployeeData`,
        {
          EmpCode: formData.OnBehalfEmpCode,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setFormData((prevData) => ({
        ...prevData,
        Contact_Number: result.data.res1?.mobile_no,
        Designation: result.data.res1?.EMPLOYEEDESIGNATION,
        EmpLocation: result.data.res1?.EMPLOCATION,
      }));
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  useEffect(() => {
    EmployeeData();
  }, [formData.OnBehalfEmpCode]);

  const FillTabledata = async () => {
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/FillTabledataforAssetRequest`,
        {
          EmpCode: formData.OnBehalfEmpCode,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
            token: user?.email,
          },
        }
      );
      setFormData((prevData) => ({
        ...prevData,
        Contact_Number: result.data.res1?.mobile_no,
        Designation: result.data.res1?.EMPLOYEEDESIGNATION,
        EmpLocation: result.data.res1?.EMPLOCATION,
      }));
      setIsClicked(false);
    } catch (err) {
      console.log(err);
    }
    //show branch
  };

  useEffect(() => {
    FillTabledata();
  }, [formData.OnBehalfEmpCode]);

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="flex gap-x-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                <IoCart size={38} className="-mt-1" title="Purchase" />
                PURCHASE REQUEST
              </h1>
              <div className="flex  flex-wrap gap-x-2">
               

                <Button variant={"save"} onClick={AssetRequest}>
                  Submit Purchase Request
                </Button>
                <Button variant={"print"} onClick={() => window.history.back()}>
                  Back
                </Button>
                {/* <Button variant={"update"} onClick={Printdata}>
                  Print
                </Button> */}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6 flex gap-x-2">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.PrNumber}
                readOnly={true}
                type={"text"}
                title="Pr Number"
                name={"PrNumber"}
              />
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Req_Date?.slice(0, 10)}
                type={"date"}
                title="Request Date"
                name={"Req_Date"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.EmpName}
                type={"text"}
                title="User Name"
                name={"EmpName"}
                readOnly="true"
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6 mt-1">
              <Fselect
                name="Asset_Category"
                option={Assetcategory}
                handleInputChange={handleInputChange}
                title={"Asset Category"}
                errorMsg={!Assetcategory.length ? "No options Found" : ""}
                initialValue={formData.Asset_Category}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                name={"Department"}
                title={"Department"}
                selectedValue={formData.Department}
                options={Department}
                handleInputChange={handleInputChange}
              />
            </div>


            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                name={"Request_Type"}
                title={"Request Type"}
                selectedValue={formData.Request_Type}
                options={RequestTypeOption}
                handleInputChange={handleInputChange}
              />
            </div>

            <div className="w-full col-span-12">
              <MediumTitle text="PURCHASE REQUEST ON BEHALF OF" />
              <div className="lg:col-span-12 md:col-span-12 col-span-12 mt-3">
                <hr className="text-body-color m-3" />
              </div>
            </div>
            {formData.Request_Type == "1" ? (
              <>
                <div className="col-span-12 lg:col-span-3 md:col-span-6 mt-1">
                  <Fselect
                    name="OnBehalfEmpCode"
                    option={Empcode}
                    handleInputChange={handleInputChange}
                    title="Employee Name"
                    initialValue={formData.OnBehalfEmpCode}
                  />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange1}
                    value={formData.Contact_Number}
                    type="number"
                    title="Mobile No."
                    name="Contact_Number"
                    errorMessage={errors.Contact_Number ? "Invalid Number" : ""}
                  />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Designation}
                    type="text"
                    title="Designation"
                    name="Designation"
                  />
                </div>

                <div className="col-span-12 lg:col-span-3 md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.EmpLocation}
                    type="text"
                    title="Employee Location"
                    name="EmpLocation"
                  />
                </div>

                <div className="col-span-12 lg:col-span-12 md:col-span-6">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Reason}
                    type="text"
                    title="Reason"
                    name="Reason"
                  />
                </div>
              </>
            ) : (
              <div className="col-span-12 lg:col-span-6 md:col-span-6">
                <Ainput
                  handleInputChange={handleInputChange}
                  value={formData.Reason}
                  type="text"
                  title="Reason"
                  name="Reason"
                />
              </div>
            )}




            <div className=" w-full col-span-12">
              <MediumTitle text="ADD Quotation" />
              <div className=" lg:col-span-12 md:col-span-12 col-span-12">
                <hr className=" text-body-color m-3" />
              </div>
            </div>
            <div className="lg:col-span-3 col-span-12">
              <div className="">
                <label className="flex  uppercase text-xs font-bold mb-1">
                  Quotation1
                </label>
                <input
                  type="file"
                  title="upload Policy"
                  name="uploadDoc"
                  onChange={(event) => handleFileChange(event, 1)}
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
              <div className="">
                {formData?.Quotation1 && (
                  <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Quotation1}`}
                    />
                  </div>
                )}
              </div>

            </div>
            <div className="lg:col-span-3 col-span-12">
              <div className="">
                <label className="flex  uppercase text-xs font-bold mb-1">
                  Quotation2
                </label>
                <input
                  type="file"
                  title="upload Policy"
                  name="uploadDoc"
                  onChange={(event) => handleFileChange(event, 2)}
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
              <div className="">
                {formData?.Quotation2 && (
                  <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Quotation2}`}
                    />
                  </div>
                )}
              </div>

            </div>
            <div className="lg:col-span-3 col-span-12">
              <div className="">
                <label className="flex  uppercase text-xs font-bold mb-1">
                  Quotation3
                </label>
                <input
                  type="file"
                  title="upload Policy"
                  name="uploadDoc"
                  onChange={(event) => handleFileChange(event, 3)}
                  className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                />
              </div>
              <div className="">
                {formData?.Quotation3 && (
                  <div className="lg:col-span-3 md:col-span-6 col-span-12 ">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Quotation3}`}
                    />
                  </div>
                )}
              </div>

            </div>
           
            
          </div>

          <div className="">
            <MediumTitle text="Asset DETAILS" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="mt-4">
            <div className="overflow-y-scroll h-96 w-full">
              <table className="table-auto text-xs shadow-signUp rounded-lg">
                <thead className="top-0  sticky h-6 bg-white dark:bg-input rounded-lg text-black dark:text-white uppercase">
                  <tr>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      SubCategory
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      Item Code
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      Item Description
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      ITEM TYPE
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      HSN/SAC
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      UOM
                    </th>
                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      Quantity
                    </th>

                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      Unit Price
                    </th>

                    <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap text-ellipsis">
                      Total Price
                    </th>
                    <th className="py-3 border-t border-b border-body-color  text-start whitespace-nowrap text-ellipsis">
                      Add
                    </th>
                    <th className="py-3 border-t border-b border-body-color  text-start whitespace-nowrap text-ellipsis">
                      Remove
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {services.length === 0 && (
                    <tr>
                      <td colSpan="11" className="text-center m-2">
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
                        <Eselect
                          h={"9"}
                          width={"300px"}
                          name={"Subcategory"}
                          option={Subcategory}
                          index={index}
                          className={
                            "flex h-10 w-full rounded mt-1 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          }
                          handleInputChange={handleChangesubcategory}
                          initialValue={service.Subcategory}
                        />
                      </td>
                      {service.isMaintain && (
                        <td className="py-2 px-1">
                          <input
                            type="text"
                            name="Product_Code"
                            disabled
                            value={service.Product_Code || ""}
                            onChange={(e) => handleChange(index, e)}
                            className="flex w-full h-9 -mt-2 disabled:bg-body-color rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          />
                        </td>
                      )}
                      {!service.isMaintain && (
                        <td className="py-2 px-1">
                          <Button
                            variant={"outline"}
                            className="-mt-2"
                            onClick={() =>
                              handleItems(service.Subcategory, index)
                            }
                          >
                            {service.Product_Code
                              ? service.Product_Code
                              : "Select Item"}
                          </Button>
                        </td>
                      )}
                      <td className="py-2 px-1">
                        <input
                          type="text"
                          name="Item_Description"
                          value={service.Item_Description}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-60 h-9 -mt-2 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>

                      <td className="py-2 px-1 text-center">
                        <Eselect
                          h={"9"}
                          width={"150px"}
                          index={index}
                          className={
                            "flex h-10 w-full rounded mt-1 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          }
                          name={"ITEM_TYPE"}
                          option={itemtype}
                          handleInputChange={handleChangesubcategory}
                          initialValue={service.ITEM_TYPE}
                        />
                      </td>
                      <td className="py-2 px-1 text-right">
                        <input
                          type="text"
                          step="0.01"
                          name="HSN"
                          value={service.HSN}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-20 h-9 -mt-2 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm text-right placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1 text-center">
                        <Eselect
                          h={"9"}
                          width={"150px"}
                          index={index}
                          className={
                            "flex h-10 w-full rounded mt-1 dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                          }
                          name={"UOM1"}
                          option={UOMoption}
                          handleInputChange={handleChangesubcategory}
                          initialValue={service.UOM1}
                        />
                      </td>
                      <td className="py-2 px-1 text-right">
                        <input
                          type="number"
                          step="0.01"
                          name="Quantity"
                          value={service.Quantity}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-28 h-9 -mt-2 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm text-right placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>

                      <td className="py-2 px-1 text-center">
                        <input
                          type="number"
                          step="0.01"
                          name="Unit_Price"
                          value={service.Unit_Price}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-28 h-9 -mt-2 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm text-center placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>

                      <td className="py-2 px-1 text-right">
                        <input
                          type="number"
                          step="0.01"
                          name="Total_Price"
                          value={service.Total_Price}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-28 h-9 -mt-2 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm text-right placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </td>
                      <td className="py-2 px-1  text-start">
                        <Button
                          type="button"
                          onClick={() => addRow(service)}
                          variant={"update"}
                          className="-mt-2"
                        >
                          Add
                        </Button>
                      </td>
                      <td className="py-2  text-center">
                        <Button
                          type="button"
                          onClick={() => removeRow(index)}
                          variant={"print"}
                          className="-mt-2"
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="w-full bg-white justify-between flex">
              <div className=""></div>
              <div className="">
                <td colSpan="2"></td>
                <td className="py-2 px-2 text-left font-bold">
                  Net Amount: {totals.netAmount.toFixed(2)}
                </td>
                <td colSpan="2"></td>
              </div>
            </div>
          </div>

          <div className="col-span-12 mt-2 items-center">
            <div className="col-span-12 mt-2 items-center">
              <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
                <DialogContent className="w-full max-w-screen-lg  bg-off dark:bg-input ">
                  <DialogHeader>
                    <DialogTitle>Assets</DialogTitle>
                    <hr className="bg-body-color" />
                    <DialogDescription>
                      <div className="grid grid-cols-1 gap-4">
                        <DataTable
                          columns={columns1}
                          data={Items}
                          height="400px"
                          onRowDoubleClick={doubleclicked}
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
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default PurchaseOrder;
