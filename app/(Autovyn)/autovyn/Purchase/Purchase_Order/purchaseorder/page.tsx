"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Fselect from "@/components/atoms/Fselectuser";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useReactToPrint } from "react-to-print";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Eselect from "@/components/atoms/EselectAsset";
import { LuRefreshCcwDot } from "react-icons/lu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import PurchasePrint from "../PurchasePrint";
import Swal from "sweetalert2";
import DataTable from "@/components/Templates/reactTable";
import FileViewer from "../../../asset/_FileViewer";
import HashloaderComponent from "@/components/Templates/hashloader";
import SelectSearch from "@/components/atoms/Select";
import { IoCart } from "react-icons/io5";

interface PurchaseReq {
  Req_Date: string | null;
  Contact_Number: string | null;
  Email: string | null;
  Address: string | null;
  City: string | null;
  State: string | null;
  Asset_Category: string | null;
  Vendor: string | null;
  Vendor_Email: string | null;
  Vendor_Phone_No: string | null;
  Vendor_Contact_Name: string | null;
  Vendor_Address: string | null;
  Po: string | null;
  Created_By: string | null;
  Location: string | null;
  srm: string | null;
}

interface RowData {
  Item_Code: string | number | null;
  Rate: string | number | null;
  Party_Rate: string | number | null;
  Valid_From: string | number | null;
  Valid_Upto: string | number | null;
  Qty_From: string | number | null;
  Qty_Upto: string | number | null;
}

const PurchaseOrder = () => {
  const user = useCurrentUser();
  const searchParams = useSearchParams();
  const search = searchParams.get("UTD");
  const LnkingUTD = searchParams.get("LnkingUTD");
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [RateList, setRateList] = useState({});
  const UTD = searchParams.get("UTD");
  const [currentRow, setCurrentRow] = useState<RowData>({
    Item_Code: "",
    Rate: "",
    Party_Rate: "",
    Valid_From: "",
    Valid_Upto: "",
    Qty_From: "",
    Qty_Upto: "",
  });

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
    Contact_Number: null,
    Email: null,
    Address: null,
    City: null,
    department: null,
    State: null,
    Vendor: null,
    Vendor_Email: null,
    Vendor_Phone_No: null,
    Vendor_Contact_Name: null,
    Vendor_Address: null,
    Po: null,
    Asset_Category: null,
    Created_By: user?.name,
    Location: user?.branch,
    srm: user?.EMPCODE,
  };

  const [formData, setFormData] = useState<PurchaseReq>(initialPurchaseReq);
  const [Assetcategory, setAssetcategory] = useState([]);
  const [VendorDetail, setVendorDetail] = useState([]);
  const [Itemname, setItemname] = useState([]);
  const [Subcategory, setSubcategory] = useState([]);
  const [VendorName, setVendorName] = useState([]);
  const [PartRate, setPartRate] = useState([]);
  const [isClicked, setIsClicked] = useState(false);
  const [EmpExperience, setEmpExperience] = useState<RowData[]>([]);
  const [printTrigger, setPrintTrigger] = useState(false);
  const [errors, setErrors] = useState({});
  const [selectedRowIndex, setSelectedRowIndex] = useState(-1);
  const [ledgcode, setledgcode] = useState();
  const [vendorDetails, setVendorDetails] = useState(null);
  const [UOMoption, setUOMoption] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const [Department, setDepartment] = useState([]);

  const [savedis, setsavedis] = useState(false);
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
      SubCategory: null,
      Vendor: null,
      Quantity: null,
      Unit_Price: null,
      Total_Price: null,
      Discount: null,
      Created_By: user?.name,
    },
  ]);
  const [dates, setDates] = useState({
    Image: null,
  });
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };
  const updatedataimage = async () => {
    if (!dates.Image) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formdata1 = new FormData();
      formdata1.append("name", user?.name);
      formdata1.append("Image", dates.Image);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadedImage`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setFormData((prev) => ({
        ...prev,
        Document: result.data,
      }));
      toast({
        title: `Document Uploaded Successfully`,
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

  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/paymentmode`,
        { UTD: UTD },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prev) => ({
        ...prev,
        Po: result.data.PoNumber,
      }));

      console.log(result.data, "result.dataresult.dataresult.dataresult.data");
      if (result.data.Item) {
        setItemname(result.data.Item);
      }
      setAssetcategory(result.data.asset);
      setUOMoption(result.data.UOM);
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
          Location1: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setSubcategory(result.data.AssetSubcategory);
      setItemname(result.data.Item);
      setVendorName(result.data.VendorName);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const Vendordetails = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PurchaseVendor`,
        {
          branch: user?.branch,
          asset: formData.Asset_Category,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.Result, "d,d,d,");
      setVendorDetails(result.data.Result); // Store the fetched data
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const Ratedetails = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/PartyRateList`,
        {
          branch: user?.branch,
          ledg_code: formData.Vendor,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setPartRate(result.data.Result); // Store the fetched data
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const purchasefill = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/Purchasefill`,
        {
          UTD: search,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log("purchase Fill");
      console.log(result.data, "purchase Fill");

      const purchaseOrder = result.data.Purchase_Order;

      setFormData(purchaseOrder);
      setServices(result.data.Purchase_Order_Product);

      const hasVendorPhone = !!purchaseOrder?.Vendor_Phone_No;
      const hasVendorContact = !!purchaseOrder?.Vendor_Contact_Name;
      const hasVendorAddress = !!purchaseOrder?.Vendor_Address;

      // Only call VendorDtl if one of the values is missing
      if (!hasVendorPhone || !hasVendorContact || !hasVendorAddress) {
        VendorDtl();
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const VendorDtl = async () => {
    try {
      setIsClicked(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/LedgVendordtl`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "resultaaaaaaaaaaaaaaaaaaaa.data");
      setVendorDetail(result.data);
      setIsClicked(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setIsClicked(false);
    }
  };

  const VendorDtloption = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/LedgVendordtloptions`,
        {
          Ledg_Code: formData.Vendor,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prevState) => ({
        ...prevState,
        Vendor_Name: result.data.ledg_name,
        Vendor_Phone_No: result.data.ledg_ph1,
        Vendor_Address: result.data.ledg_add1,
        Vendor_Contact_Name: result.data.Ledg_Name3,
        Vendor_Email: result.data.ledg_email,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (!search) {
      branchapi();
      VendorDtl();
    }
  }, []);

  useEffect(() => {
    if (!search) {
      VendorDtloption();
    }
  }, [formData.Vendor]);

  useEffect(() => {
    if (search) {
      branchapi();
      VendorDtl();
      purchasefill();
    }
  }, [search]);

  useEffect(() => {
    if (formData.Asset_Category) {
      ItemName();
    }
  }, [formData?.Asset_Category]);

  const updatepdf = async () => {
    try {
      const element = componentRefBILLSALE.current;

      if (!element) throw new Error("PDF content element not found");

      // Show element
      element.classList.remove("hidden");
      element.style.visibility = "visible";
      element.style.position = "relative";

      const html2pdf = (await import("html2pdf.js")).default;
      const opt = {
        margin: 10,
        filename: `Purchase_${formData?.Po}.pdf`,
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 2, logging: true, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };

      const pdfBlob = await html2pdf().set(opt).from(element).outputPdf("blob");

      // Hide element again
      element.classList.add("hidden");
      element.style.visibility = "visible";
      element.style.position = "absolute";

      if (!pdfBlob || pdfBlob.size === 0) {
        throw new Error("Generated PDF is empty");
      }

      const pdfFormData = new FormData();
      pdfFormData.append(
        "VendorDocument",
        pdfBlob,
        `Quotation_${formData?.Po}.pdf`
      );
      console.log(pdfFormData, "pdfFormDatapdfFormData");
      const pdfUploadResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/uploadeddocument`,
        pdfFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const uploadedPdfPath =
        pdfUploadResponse?.data?.path || pdfUploadResponse?.data;
      if (!uploadedPdfPath)
        throw new Error("PDF upload failed - no path returned");

      return uploadedPdfPath;
    } catch (error) {
      console.error("PDF upload failed", error);
      throw error;
    }
  };

  const purchaseOrder = async () => {
    console.log(formData, "formData");

    if (!formData.Contact_Number) {
      toast({ title: "Please Enter Contact Number", variant: "destructive" });
      return;
    }

    if (formData.Vendor?.length > 20) {
      toast({ title: "Please Enter Vendor Details", variant: "destructive" });
      return;
    }

    if (errors.Contact_Number) {
      toast({ title: "Invalid Contact Number", variant: "destructive" });
      return;
    }

    if (!formData.Vendor) {
      toast({ title: "Please Select Vendor", variant: "destructive" });
      return;
    }

    if (!formData.Vendor_Email) {
      toast({ title: "Please Select Vendor Email", variant: "destructive" });
      return;
    }

    if (!formData.Vendor_Phone_No) {
      toast({
        title: "Please Select Vendor Mobile No",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Vendor_Contact_Name) {
      toast({
        title: "Please Select Vendor Contact Name",
        variant: "destructive",
      });
      return;
    }

    if (!formData.Vendor_Address) {
      toast({ title: "Please Select Vendor Address", variant: "destructive" });
      return;
    }

    const Quantity = services.filter(
      (item) => item.Quantity == null || item.Quantity == "0"
    );
    const Item_Description = services.filter(
      (item) => item.Item_Description == null || item.Item_Description == ""
    );

    if (Quantity.length > 0) {
      toast({ title: "Please Enter Quantity", variant: "destructive" });
      return;
    }

    if (Item_Description.length > 0) {
      toast({ title: "Please Enter Description", variant: "destructive" });
      return;
    }

    setisLoading(true);
    setsavedis(true);
    try {
      const uploadedPdfPath = await updatepdf();
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/purchaseOrder`,
        {
          purchaseOrder: {
            ...formData,
            PdfPath: uploadedPdfPath,
          },
          PurchaseOrderProductDetails: services,
          PurchaseRequest_UTD: LnkingUTD,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const confirmed = await Swal.fire({
        icon: "success",
        title: `Purchase Order`,
        text: `Purchase Order Has Been Created Successfully. Do You Want The PrintOut?`,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        showCancelButton: true,
      });

      const utd = result.data.purchaseOrder.UTD;

      if (confirmed.isConfirmed) {
        setPrintTrigger(true);

        setTimeout(async () => {
          if (user?.PO_Automail === "1") {
            const emailConfirm = await Swal.fire({
              icon: "question",
              title: "Send Purchase Order Email?",
              text: "Do you want to send the Purchase Order to the Vendor via Email?",
              showCancelButton: true,
              confirmButtonText: "Yes, Send Email",
              cancelButtonText: "No",
            });

            const autoMailerValue = emailConfirm.isConfirmed ? 1 : 0;
            console.log(result.data.purchaseOrder.UTD, "utd1");
            console.log(autoMailerValue, "yn1s");

            if (emailConfirm.isConfirmed) {
              await axios.post(
                `${process.env.NEXT_PUBLIC_URL}/Asset/saveAutoMailerChoice`,
                {
                  purchaseOrderId: utd,
                  autoMailerChoice: autoMailerValue,
                },
                {
                  headers: {
                    compcode: user?.Comp_Code,
                    name: user?.name,
                  },
                }
              );
              console.log(utd, "utd");
              console.log(autoMailerValue, "yn");
            }
          }
          setisLoading(false);
          setsavedis(false);
        }, 3000); // Wait for PDF to close
      } else {
        // If NO to print
        if (user?.PO_Automail === "1") {
          const emailConfirm = await Swal.fire({
            icon: "question",
            title: "Send Purchase Order Email?",
            text: "Do you want to send the Purchase Order to the Vendor via Email?",
            showCancelButton: true,
            confirmButtonText: "Yes, Send Email",
            cancelButtonText: "No",
          });

          const autoMailerValue = emailConfirm.isConfirmed ? 1 : 0;
          console.log(result.data.purchaseOrder.UTD, "utd1");
          console.log(autoMailerValue, "yn1s");

          if (emailConfirm.isConfirmed) {
            await axios.post(
              `${process.env.NEXT_PUBLIC_URL}/Asset/saveAutoMailerChoice`,
              {
                purchaseOrderId: utd,
                autoMailerChoice: autoMailerValue,
              },
              {
                headers: {
                  compcode: user?.Comp_Code,
                  name: user?.name,
                },
              }
            );
            console.log(utd, "utd");
            console.log(autoMailerValue, "yn");
          }
        }

        window.location.reload(); // reload after skipping print
        setisLoading(false);
        setsavedis(false);
      }
    } catch (err) {
      toast({
        title: `${err.response?.data.message || "Something went wrong"}`,
        variant: "destructive",
      });
      setsavedis(false);
      setisLoading(false);
      console.log(err);
    }
  };

  const purchaseOrderUpdate = async () => {
    if (!formData.Contact_Number) {
      toast({
        title: "Please Enter Contact Number",
        variant: "destructive",
      });
    }
    if (errors.Contact_Number) {
      toast({
        title: "Invalid Contact Number",
        variant: "destructive",
      });
      return;
    }
    if (!formData.Vendor) {
      toast({
        title: "Please Select Vendor",
        variant: "destructive",
      });
      return;
    }
    if (!formData.Vendor_Email) {
      toast({
        title: "Please Select Vendor Email",
        variant: "destructive",
      });
      return;
    }
    if (!formData.Vendor_Phone_No) {
      toast({
        title: "Please Select Vendor Mobile No",
        variant: "destructive",
      });
      return;
    }
    if (!formData.Vendor_Contact_Name) {
      toast({
        title: "Please Select Vendor Contact Name",
        variant: "destructive",
      });
      return;
    }
    if (!formData.Vendor_Address) {
      toast({
        title: "Please Select Vendor Address",
        variant: "destructive",
      });
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/updatepurchaseOrder`,
        {
          purchaseOrder: formData,
          PurchaseOrderProductDetails: services,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const confirmed = await Swal.fire({
        icon: "success",
        title: `Purchase Order`,
        text: `Purchase Order Has Been Updated Sucessfully. Do You Want The PrintOut`,
        confirmButtonText: "Yes",
        cancelButtonText: "No",
        showCancelButton: true,
      });
      if (confirmed.isConfirmed) {
        setPrintTrigger(true);
      } else {
        history.back();
      }
      // setServices([]);
    } catch (err) {
      toast({
        title: `${err.response?.data.message}`,
        variant: "destructive",
      });
      console.log(err);
    }
  };

  const Handlebutton = async () => {
    await Vendordetails();
    setIsDialogOpen(true);
  };

  const handleTabledata = async () => {
    await VendorDtl();
  };

  const HandleVendorButton = async () => {
    window.open(
      `${process.env.NEXT_PUBLIC_URL_FRONTEND}/autovyn/asset/vendorMaster`,
      "_blank"
    );
  };

  const HandleRateList = async () => {
    await Ratedetails();
    setIsDialogOpen1(true);
  };

  const SaveRateList = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AddPartRateList`,
        {
          Ledg_Code: formData.Vendor,
          EmpExperience,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setPartRate(result.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const AddBranch = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/FindBranchAddress`,
        {
          Location: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setPartRate(result.data);
      setFormData((prevState) => ({
        ...prevState,
        Contact_Number: result.data.Contact_Number,
        Address: result.data.Address,
        City: result.data.City,
        State: result.data.State,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    AddBranch();
  }, []);

  const handlevendor = (vendor, index) => {
    setFormData((prevState) => ({
      ...prevState,
      Vendor: vendor.ledg_code.toString(),
      Vendor_Phone_No: vendor.ledg_ph1,
      Vendor_Address: vendor.ledg_add1,
      Vendor_Contact_Name: vendor.Contact_Name,
      Vendor_Email: vendor.ledg_email,
      Vendor_Name: vendor.ledg_name,
    }));
    setledgcode(vendor.ledg_code);
    setIsDialogOpen(false);
  };

  const handleRate = (Rate) => {
    setRateList(Rate);
    setServices((prevState) => {
      const newState = prevState.map((service) => {
        const quantity = parseFloat(Rate.Qty_From) || 0;
        const unitPrice = parseFloat(Rate.party_rate) || 0;
        const totalPrice = quantity * unitPrice; // Calculate Total Price

        return {
          ...service,
          Product_Code: Rate.item_code,
          Quantity: Rate.Qty_From,
          Unit_Price: Rate.party_rate,
          Total_Price: totalPrice.toFixed(2), // Set Total Price
        };
      });

      return newState;
    });

    setIsDialogOpen1(false);
  };

  const componentRefBILLSALE = useRef();
  const Printdata = useReactToPrint({
    content: () => componentRefBILLSALE.current,
  });
  useEffect(() => {
    if (printTrigger) {
      Printdata(); // Trigger print after state is updated
      setPrintTrigger(false); // Reset the trigger
    }
  }, [printTrigger]);

  const handleTabPress = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();

      if (selectedRowIndex !== -1) {
        // Update the existing row
        const updatedEmpExperience = [...EmpExperience];
        updatedEmpExperience[selectedRowIndex] = { ...currentRow };
        setEmpExperience(updatedEmpExperience);
      } else {
        // Add a new row
        setEmpExperience([...EmpExperience, { ...currentRow }]);
      }

      setCurrentRow({
        Item_Code: "",
        Rate: "",
        Party_Rate: "",
        Valid_From: "",
        Valid_Upto: "",
        Qty_From: "",
        Qty_Upto: "",
      });

      // Reset selected row index
      setSelectedRowIndex(-1);
    }
  };

  const handleRowDoubleClick = (rowData, index) => {
    setCurrentRow(rowData);
    setSelectedRowIndex(index); // Set the selected row index
  };

  const handleInputChange2 = (name: keyof RowData, value: string) => {
    setCurrentRow((prevRow) => ({
      ...prevRow,
      [name]: value,
    }));
  };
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
            compcode: user?.Comp_Code,
            name: user?.name,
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

  const NewPurchase = () => {
    window.location.reload();
  };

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

  useEffect(() => {
    const fillData = async () => {
      if (LnkingUTD) {
        console.log("shsshshsshs");
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/asset/FillDataforAssetRequestInPO`,
            {
              Assets: LnkingUTD,
              Location: user?.branch,
            },
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          console.log(response.data, "asdfgdsasdfg");
          setServices(response.data.Result);
          setFormData((prev) => ({
            ...prev,
            Asset_Category: response.data.Category.Asset_Category,
            department: response.data.Result[0].department,
          }));
        } catch (err) {
          console.log(err);
        }
      }
    };
    fillData();
  }, [LnkingUTD]);

  useEffect(() => {
    const PrNumber = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/AssetRequestPoNumber`,
        {
          EmpCode: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "response.data");
      setDepartment(response.data.Department);
    };
    PrNumber();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-12 gap-4">
        <div className="lg:col-span-12 shadow rounded-lg  dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
          <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1">
              <h1 className="flex  gap-x-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                 <IoCart size={38} className="-mt-1" title="Purchase" />
                PURCHASE ORDER
              </h1>
              <div className="flex  flex-wrap gap-x-2">
                
                {savedis && (
                  <Button variant={"save"} onClick={NewPurchase}>
                    Create New Purchase Order
                  </Button>
                )}

                {UTD ? (
                  <Button variant={"save"} onClick={purchaseOrderUpdate}>
                    Update Purchase Order
                  </Button>
                ) : (
                  <Button
                    variant={"save"}
                    onClick={purchaseOrder}
                    disabled={savedis}
                  >
                    Place Purchase Order
                  </Button>
                )}

                <Button variant={"update"} onClick={Printdata}>
                  Print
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
                value={formData.Po}
                readOnly={true}
                type={"text"}
                title="Po Number"
                name={"Po"}
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Req_Date?.slice(0, 10)}
                type={"date"}
                title="Request Date"
                name={"Req_Date"}
                readOnly={UTD}
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange1}
                value={formData.Contact_Number}
                type={"number"}
                title="Contact Number"
                name={"Contact_Number"}
                disabled
                errorMessage={errors.Contact_Number ? "Invalid Number" : ""}
              />
            </div>
            {/* <div className="col-span-12  lg:col-span-3  md:col-span-6">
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
                disabled
              />
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.State}
                type={"text"}
                title="State"
                name={"State"}
                disabled
              />
            </div>
            <div className="col-span-12  lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Address}
                type={"text"}
                title="Address"
                name={"Address"}
                disabled
              />
            </div>
            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <SelectSearch
                name={"department"}
                title={"department"}
                selectedValue={formData.department}
                options={Department}
                handleInputChange={handleInputChange}
                disabled={!!LnkingUTD || !!search}
              />
            </div>
            <div className=" w-full col-span-12">
              <MediumTitle text="Vendor DETAILS" />
              <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
                <hr className=" text-body-color m-3" />
              </div>
            </div>

            <div className="col-span-12  lg:col-span-3  md:col-span-6">
              <Eselect
                h={"9"}
                title={"Asset Category"}
                name={"Asset_Category"}
                option={Assetcategory}
                handleInputChange={handleInputChange}
                initialValue={formData.Asset_Category?.toString()}
                redlabel={"*"}
              />
            </div>
            <div className="mt-5 col-span-12  lg:col-span-3  md:col-span-6">
              <Button
                type="button"
                className="mr-2"
                onClick={Handlebutton}
                variant={"outline"}
              >
                Vendor Details
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12  lg:col-span-3  md:col-span-6 flex gap-x-2">
              <Eselect
                h={"9"}
                title={"Vendor Name"}
                name={"Vendor"}
                option={VendorDetail}
                handleInputChange={handleInputChange}
                initialValue={formData.Vendor?.toString()}
                redlabel={"*"}
              />
              <Button
                className="mt-6"
                variant={"save"}
                onClick={handleTabledata}
              >
                <LuRefreshCcwDot
                  className={` ${isClicked ? "animate-spin" : ""}`}
                />
              </Button>
              <Button
                type="button"
                className="mt-6"
                onClick={HandleVendorButton}
                variant={"save"}
                // size={"sm"}
              >
                +
              </Button>
            </div>

            <div className="col-span-12  lg:col-span-3 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Vendor_Email}
                type={"text"}
                title="Vendor Email"
                name={"Vendor_Email"}
                redlabel="*"
              />
            </div>
            <div className="col-span-12  lg:col-span-3 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Vendor_Phone_No}
                type={"text"}
                title="Vendor Mobile No"
                name={"Vendor_Phone_No"}
                redlabel="*"
              />
            </div>
            <div className="col-span-12  lg:col-span-3 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Vendor_Contact_Name}
                type={"text"}
                title="Contact Name"
                name={"Vendor_Contact_Name"}
                redlabel="*"
              />
            </div>
            <div className="col-span-12  lg:col-span-6 md:col-span-12">
              <Ainput
                handleInputChange={handleInputChange}
                value={formData.Vendor_Address}
                type={"text"}
                title="Vendor Address"
                name={"Vendor_Address"}
                redlabel="*"
              />
            </div>
            <div className="mt-5 col-span-12  lg:col-span-3  md:col-span-6">
              <Button
                type="button"
                onClick={HandleRateList}
                variant={"outline"}
              >
                View Rate List
              </Button>
            </div>
          </div>
          <div className="">
            <MediumTitle text="Document Upload" />
            <div className=" lg:col-span-12 md:col-span-12 col-span-12 mt-3">
              <hr className=" text-body-color m-3" />
            </div>
          </div>
          <div className="mt-2 col-span-12  lg:col-span-6  md:col-span-6 px-2">
            <div className="grid grid-cols-12 gap-4">
              <>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <label className="flex  uppercase text-xs font-bold">
                    Upload Document
                  </label>
                  <input
                    type="file"
                    title="upload Document"
                    name="uploadDoc"
                    onChange={(event) => handleFileChange(event)}
                    className="flex h-9 w-full  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Button
                    variant={"outline"}
                    onClick={() => updatedataimage(1)}
                    className=" text-xs mt-4 w-full"
                  >
                    Upload
                  </Button>
                </div>
              </>
              {formData?.Document && (
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <FileViewer
                    fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Document}`}
                  />
                </div>
              )}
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
                      Discount(%)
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
                          name="Discount"
                          value={service.Discount}
                          onChange={(e) => handleChange(index, e)}
                          className="flex w-24 h-9 -mt-2 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm text-right placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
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
                <td className="py-2 px-2 text-left font-bold">
                  Taxable Value: {totals.taxableValue.toFixed(2)}
                </td>
                <td colSpan="2"></td>
                <td className="py-2 px-2 text-left font-bold">
                  Discounted Price: {totals.discountedPrice.toFixed(2)}
                </td>
                <td className="py-2 px-2 text-left font-bold">
                  Net Amount: {totals.netAmount.toFixed(2)}
                </td>
                <td colSpan="2"></td>
              </div>
            </div>
          </div>
          <div className="col-span-12 mt-2 items-center">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogContent className="w-full max-w-screen-lg xs:h-[600px] bg-off dark:bg-input ">
                <DialogHeader>
                  <DialogTitle>Vendor Details</DialogTitle>
                  <hr className="bg-body-color" />
                  <DialogDescription>
                    <div className="grid grid-cols-1 gap-4 p-4">
                      <div className="overflow-y-scroll h-96 no-visible-scrollbar">
                        <table className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2">
                          <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                            <tr className="border-b border-body-color">
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Vendor Code
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Invoice Number
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Invoice Date
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Vendor Name
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Vendor Number
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Email
                              </th>
                              <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                Address
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white ">
                            {vendorDetails &&
                              vendorDetails.map((vendor, index) => (
                                <tr
                                  key={index}
                                  onClick={(e) => handlevendor(vendor, index)}
                                  className="hover:bg-grey cursor-pointer"
                                >
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.ledg_code}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Invoice_No}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.Invoice_Date}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.ledg_name}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.ledg_ph1}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.ledg_email}
                                  </td>
                                  <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap ">
                                    {vendor.ledg_add1}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>

          <div className="col-span-12 mt-2 items-center">
            <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
              <DialogContent className="w-full max-w-screen-lg xs:h-[600px] bg-off dark:bg-input ">
                <DialogHeader>
                  <DialogTitle>RATE LIST</DialogTitle>
                  <hr className="bg-body-color" />
                  <DialogDescription>
                    <div className="grid grid-cols-1 gap-4 p-4">
                      <div className="overflow-y-scroll h-96 no-visible-scrollbar">
                        {PartRate?.length > 0 && (
                          <table className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2">
                            <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                              <tr className="border-b border-body-color">
                                <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                  Item Code
                                </th>
                                <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                  Rate
                                </th>
                                <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                  Party Rate
                                </th>
                                <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                  Valid From
                                </th>
                                <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                  Valid Upto
                                </th>
                                <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                  Quantity From
                                </th>
                                <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                  Quantity Upto
                                </th>
                              </tr>
                            </thead>
                            <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                              {PartRate &&
                                PartRate.map((Rate, index) => (
                                  <tr
                                    key={index}
                                    onClick={(e) => handleRate(Rate)}
                                    className="hover:bg-grey cursor-pointer"
                                  >
                                    <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                      {Rate.item_code}
                                    </td>
                                    <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                      {Rate.rate}
                                    </td>
                                    <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                      {Rate.party_rate}
                                    </td>
                                    <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                      {Rate.Valid_From}
                                    </td>
                                    <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                      {Rate.Valid_Upto}
                                    </td>
                                    <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                      {Rate.Qty_From}
                                    </td>
                                    <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                                      {Rate.Qty_Upto}
                                    </td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        )}
                        {PartRate?.length == 0 && (
                          <>
                            <div className="flex justify-end">
                              <Button
                                type="button"
                                onClick={SaveRateList}
                                variant={"save"}
                                className="m-2 "
                              >
                                Save
                              </Button>
                            </div>
                            <table className="table-auto w-full uppercase text-xs shadow rounded-lg p-2">
                              <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                                <tr className="border-b border-body-color">
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Sr No
                                  </th>
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Item Code
                                  </th>
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Rate
                                  </th>
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Party Rate
                                  </th>
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Valid From
                                  </th>
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Valid Upto
                                  </th>
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Qty From
                                  </th>
                                  <th className="border font-bold text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                                    Qty Upto
                                  </th>
                                </tr>
                              </thead>
                              <tbody
                                id="WorkDetailsTable"
                                className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white"
                              >
                                <tr className="text-left border-b border-body-color">
                                  <th
                                    scope="row"
                                    className="border-r border-body-color px-2 py-3"
                                  >
                                    -
                                  </th>
                                  <td className="border-r border-body-color px-2 py-3">
                                    <input
                                      type="text"
                                      name="Item_Code"
                                      className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                                      value={currentRow.Item_Code}
                                      onChange={(e) =>
                                        handleInputChange2(
                                          "Item_Code",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                  <td className="border-r border-body-color px-2 py-3">
                                    <input
                                      type="text"
                                      name="Rate"
                                      className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                                      value={currentRow.Rate}
                                      onChange={(e) =>
                                        handleInputChange2(
                                          "Rate",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                  <td className="border-r border-body-color px-2 py-3">
                                    <input
                                      type="text"
                                      name="Party_Rate"
                                      className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                                      value={currentRow.Party_Rate}
                                      onChange={(e) =>
                                        handleInputChange2(
                                          "Party_Rate",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                  <td className="border-r border-body-color px-2 py-3">
                                    <input
                                      type="date"
                                      name="Valid_From"
                                      className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                                      value={currentRow.Valid_From}
                                      onChange={(e) =>
                                        handleInputChange2(
                                          "Valid_From",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                  <td className="border-r border-body-color px-2 py-3">
                                    <input
                                      type="date"
                                      name="Valid_Upto"
                                      className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                                      value={currentRow.Valid_Upto}
                                      onChange={(e) =>
                                        handleInputChange2(
                                          "Valid_Upto",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                  <td className="border-r border-body-color px-2 py-3">
                                    <input
                                      type="text"
                                      name="Qty_From"
                                      className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                                      value={currentRow.Qty_From}
                                      onChange={(e) =>
                                        handleInputChange2(
                                          "Qty_From",
                                          e.target.value
                                        )
                                      }
                                    />
                                  </td>
                                  <td className="border-r border-body-color px-2 py-3">
                                    <input
                                      type="text"
                                      name="Qty_Upto"
                                      className="border px-1.5 py-1.5 dark:bg-input rounded text-sm shadow focus:outline-none focus:ring w-full ease-linear transition-all duration-150 text-light dark:text-dark"
                                      value={currentRow.Qty_Upto}
                                      onChange={(e) =>
                                        handleInputChange2(
                                          "Qty_Upto",
                                          e.target.value
                                        )
                                      }
                                      onKeyDown={handleTabPress}
                                    />
                                  </td>
                                </tr>
                              </tbody>
                              <tbody className="bg-white bg-opacity-60 dark:bg-primary dark:bg-opacity-10">
                                {EmpExperience?.map((rowData, index) => (
                                  <tr
                                    key={index}
                                    className="text-left hover:bg-grey cursor-pointer border-b border-body-color font-bold"
                                    onDoubleClick={() =>
                                      handleRowDoubleClick(rowData, index)
                                    }
                                  >
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      {index + 1}
                                    </td>
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      {rowData.Item_Code}
                                    </td>
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      {rowData.Rate}
                                    </td>
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      {rowData.Party_Rate}
                                    </td>
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      <span className="text-light dark:text-dark">
                                        {rowData.Valid_From}
                                      </span>
                                    </td>
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      <span className="text-light dark:text-dark">
                                        {rowData.Valid_Upto}
                                      </span>
                                    </td>
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      {rowData.Qty_From}
                                    </td>
                                    <td className="border-r border-body-color font-bold px-2 py-3 text-ellipsis whitespace-nowrap">
                                      {rowData.Qty_Upto}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </>
                        )}
                      </div>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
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
      <div className="hidden print:block" ref={componentRefBILLSALE}>
        <PurchasePrint
          data1={formData}
          data2={Assetcategory}
          data3={services}
          data4={totals}
          UOMoption={UOMoption}
        />
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default PurchaseOrder;
