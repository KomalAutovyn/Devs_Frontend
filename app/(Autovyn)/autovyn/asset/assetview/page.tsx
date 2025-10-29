"use client";
import Ainput from "@/components/atoms/Input";
import { MouseEventHandler, useEffect, useState } from "react";
import General from "./General";
import AssetIssue from "./AssetIssue";
import Finance from "./Finance";
import Vendor from "./Vendor";
import Depreciation from "./Depreciation";
import Attachments from "./Attachments";
import Service from "./Service";
import SelectSearch from "@/components/atoms/Select";
import { useFormData } from "./Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useToast } from "@/components/ui/use-toast";
import { useSearchParams } from "next/navigation";
import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Swal from "sweetalert2";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Extra from "./Extra";
import Eselect from "@/components/atoms/EselectAsset";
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

export default function Page() {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const searchParams = useSearchParams();
  const [Branch, setBranch] = useState([]);
  const [Asset, setAsset] = useState([]);
  const [SubCategory, setSubCategory] = useState([]);
  const [popupdata, setPopupdata] = useState([]);
  const [activeTab, setActiveTab] = useState<number>(1);
  const subcategory = searchParams.get("subcategory");
  const product = searchParams.get("product");
  const category = searchParams.get("category");
  const { toast } = useToast();
  const search = searchParams.get("UTD");
  const [isDataFetched, setIsDataFetched] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [BarCode, setBarCode] = useState("");
  const [isSaveDisabled, setIsSaveDisabled] = useState(false);
  const [IsAMC, setIsAMC] = useState(false);
  const [totalExpense, settotalExpense] = useState(null);
  const [Characteristic, setCharacteristic] = useState(null);

  const columns1 = [
    {
      Header: "Transfer Date",
      accessor: "Transfer_Date",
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
    { Header: "SRNo", accessor: "SerialNo" },
    { Header: "SubCategory", accessor: "SubCategory" },
    { Header: "Asset Name", accessor: "AssetName" },
    { Header: "Asset Description", accessor: "Asset_Description" },
    {
      Header: "Transfer Quantity",
      accessor: "Final_Asset_Issue_Qty",
      align: "right",
    },
    { Header: "Final Price", accessor: "Final_Price", align: "right" },
    { Header: "Transfer Remark", accessor: "Transfer_Remark" },
  ];

  const handleTabClick: MouseEventHandler<HTMLButtonElement> = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    const tabNumber = parseInt(event.currentTarget.dataset.tabNumber || "1");
    setActiveTab(tabNumber);
  };

  const handleInputChange = (name: any, value: any) => {
    if (name === "Subcategory") {
      console.log(SubCategory, "SubCategory");
      const data = SubCategory.filter((item) => item?.value == value);
      if (data[0].Series) {
        setFormData((prevState) => ({
          ...prevState,
          General: {
            ...prevState.General,
            [name]: value,
            Qty: 1,
          },
          isQtyDisabled: true,
        }));
      } else {
        setFormData((prevState) => ({
          ...prevState,
          General: {
            ...prevState.General,
            [name]: value,
          },
          isQtyDisabled: false,
        }));
      }

      if (data[0].AMC) {
        console.log(data[0].AMC, "data[0].AMC");
        setIsAMC(true);
      } else {
        setFormData((prevState) => ({
          ...prevState,
          General: {
            ...prevState.General,
            Amc_Value: null,
            Amc_Vendor: null,
            Start_Date: null,
            End_Date: null,
          },
        }));
        setIsAMC(false);
      }
    } else {
      setFormData((prevState) => ({
        ...prevState,
        General: {
          ...prevState.General,
          [name]: value,
        },
      }));
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    await updatedataimage(file);
  };

  const savedata = async () => {
    if (formData.isQtyDisabled) {
      if (!formData.General.Serial_No) {
        showSideAlert("Please Enter Asset Serial Number", "info");
        return;
      }
    }
    if (!formData.General.Name) {
      showSideAlert("Please Enter Asset Name", "info");
      return;
    }
    if (!formData.General.Category) {
      showSideAlert("Please Enter Asset Category", "info");
      return;
    }
    if (!formData.General.Subcategory) {
      showSideAlert("Please Enter Asset Subcategory", "info");
      return;
    }
    if (!formData.General.Manufacturer) {
      showSideAlert("Please Enter Manufacturer", "info");
      return;
    }
    if (!formData.General.Description) {
      showSideAlert("Please Enter Description", "info");
      return;
    }
    if (!formData.General.Qty) {
      showSideAlert("Please Enter Quantity", "info");
      return;
    }
    if (!formData.General.Due_Date && parseInt(formData.General.Qty) > 0) {
      showSideAlert("Please Enter Opening Date", "info");
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/addProduct`,
        formData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const qrCodeFromResponse = result.data.qrCode;
      setQrCode(qrCodeFromResponse);
      const BarCodeFromResponse = result.data.BarCode;
      setBarCode(BarCodeFromResponse);
      setFormData((prev) => ({
        ...prev,
        General: {
          ...prev.General, // Correctly spread the previous General state
          QRCode: result.data.qrCode,
          BarCode: result.data.BarCode,
          AssetCode: result.data.AssetCode,
        },
      }));
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Asset Added successfully.",
      }).then(function () {
        history.back(); // This will take the user back to the previous page
      });
      setFormData({
        General: {
          UTD: null,
          Name: null,
          Category: null,
          Subcategory: null,
          Location: null,
          Manufacturer: null,
          Description: null,
          Model: null,
          asset_number: null,
          Serial_No: null,
          AssetCode: null,
          Asset_Status: null,
          Asset_Nature: null,
          Notes: null,
          Purchase_Date: null,
          Icon: null,
          Purchase_value: null,
          Life_Span: null,
          Depreciation_Method: null,
          Created_By: user?.id,
          QRCode: null,
          BarCode: null,
        },
        Attachments: [null, null, null, null, null, null],
        Finance: {
          Vendor: null,
          Purchase_Price: null,
          Purchase: null,
          Ac_Code: null,
          Market_value: null,
          In_Service: null,
          Po_No: null,
          Scrap_Value: null,
          Warrent_End: null,
          Created_By: null,
        },
        Vendor: {
          Vendor_Name: null,
          Vendor_Number: null,
          Contact_Name: null,
          Email: null,
          Phone_No: null,
          Created_By: null,
        },
        Service: [],
        IsDisabled: false,
      });

      setIsSaveDisabled(true);
    } catch (error) {
      console.log(error, "error");
      Swal.fire({
        icon: "error",
        title: `${error.response?.data.message}`,
      });
      console.error("Error fetching data:", error);
    }
  };

  const UpdateData = async () => {
    if (!formData.General.Due_Date && parseInt(formData.General.Qty) > 0) {
      showSideAlert("Please Enter Opening Date", "info");
      return;
    }
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/UpdateProduct`,
        formData,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Asset Updated successfully.",
      });
      window.history.back();
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };
  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/asset/branch`,
        {
          branch: user?.branch,
          product: product,
          subcategory: subcategory,
          category: category,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data, "skks");
      setBranch(result.data.branchdata);
      setAsset(result.data.assets);
      if (!search) {
        setSubCategory(result.data.subcategory_data);
      }
      if (!search) {
        setFormData((prevState) => ({
          ...prevState,
          General: {
            ...prevState.General,
            Location: user?.branch,
            Category: category,
            Subcategory: subcategory,
            Asset_Status: subcategory ? 1 : prevState.General.Asset_Status,
          },
          templete: result.data.templete,
          IsDisabledAssetStatus: !!subcategory,
          pooling: result.data?.formdata?.pooling,
        }));

        if (result.data.formdata) {
          console.log(result.data.formdata, "lll");
          setFormData(result.data.formdata);

          if (result.data.formdata.General?.QRCode) {
            setQrCode(result.data.formdata.General.QRCode);
          }
          if (result.data.formdata.General?.BarCode) {
            setBarCode(result.data.formdata.General.BarCode);
          }
        }
      }
      console.log(formData.IsDisabledAssetStatus, "IsDisabledAssetStatus1");
    } catch (error) {
      toast({
        title: `${error.response?.data.message}`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  const updatedataimage = async (file) => {
    if (!file) {
      toast({
        title: "Select  Image To Upload",
        variant: "destructive",
      });
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", formData.UTD);
      formdata1.append("name", user?.name);
      formdata1.append("Image", file);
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
        General: {
          ...prev.General,
          Icon: result.data,
        },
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
  useEffect(() => {
    const data = async () => {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/findsubcategory`,
          {
            category: formData.General.Category,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
              token: user?.email,
            },
          }
        );
        setSubCategory(result.data.data);
        const Dp = result.data.data.filter(
          (item) => item?.value == formData.General.Subcategory
        );
        if (Dp[0].Depreciation_Method) {
          setFormData((prevState) => ({
            ...prevState,
            General: {
              ...prevState.General,
              Depreciation_Method: Dp[0].Depreciation_Method,
            },
          }));
        }
        console.log(result.data.data, "result.data.data");
        if (result.data.Asset_Type == 1) {
          const data = result.data.data.filter(
            (item) => item?.value == formData.General.Subcategory
          );
          if (data[0].Series) {
            setFormData((prevState) => ({
              ...prevState,
              General: {
                ...prevState.General,
                Qty: 1,
              },
              isQtyDisabled: true,
            }));
          }
          if (data[0].AMC) {
            setIsAMC(true);
          }
        }
      } catch (err) {
        console.log(err);
      }
    };
    data();
  }, [formData.General.Category]);
  useEffect(() => {
    branchapi();
    Characteristics();
  }, []);

  const Characteristics = async () => {
    console.log(formData.General.Subcategory, "formData.General.Subcategory");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/CharacteristicAssetProduct`,
        {
          SubCategory: formData.General.Subcategory,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result.data, "result.data");
      setCharacteristic(result.data);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
    }
  };

  useEffect(() => {
    Characteristics();
  }, [formData.General.Subcategory]);

  useEffect(() => {
    const data = async () => {
      try {
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Asset/AssetMaster`,
          {
            UTD: search,
            Location1: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
              name: user?.name,
              token: user?.email,
            },
          }
        );
        const AssetMasterData = result.data.Result;
        setFormData((prevData) => ({
          ...prevData,
          General: {
            ...prevData.General,
            Category: AssetMasterData?.Assetcategory,
            Subcategory: AssetMasterData?.SubCategory,
            Location: AssetMasterData?.Location,
            Description: AssetMasterData?.Description,
            Model: AssetMasterData?.CODE,
            Purchase_value: AssetMasterData?.Rate,
            Purchase_Date: AssetMasterData?.Purchase_Date,
            Asset_Status: 2,
            Asset_Nature: AssetMasterData?.Asset_Nature,
            ITEM_TYPE: AssetMasterData.ITEM_TYPE,
            Serial_No: AssetMasterData.Serial_No,
            UOM1: AssetMasterData.UOM1,
            Due_Date: AssetMasterData.Due_Date,
          },
          Vendor: {
            ...prevData.Vendor,
            Invoice_No: AssetMasterData?.Invoice_No,
          },
          Finance: {
            ...prevData.Finance,
            Purchase_Price: AssetMasterData?.Rate,
            Po_No: AssetMasterData?.PoNumber,
            Vendor: formData?.Vendor?.Vendor_Name,
          },
          IsDisabled: true,
          IshighlightInput: true,
          PurchaseDtl: AssetMasterData.UTD,
        }));
        if (AssetMasterData.Series) {
          setFormData((prevState) => ({
            ...prevState,
            isQtyDisabled: true,
            General: {
              ...prevState.General,
              Qty: 1,
            },
          }));
        } else {
          setFormData((prevState) => ({
            ...prevState,
            General: {
              ...prevState.General,
              Qty: AssetMasterData.Qty,
            },
          }));
        }
        setIsDataFetched(true);
        await vendordetails(AssetMasterData?.Invoice_No);
      } catch (err) {
        console.log(err);
      }
    };
    data();
  }, [search]);

  const vendordetails = async (Invoice_No) => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/findinvoice`,
        {
          invoice_No: Invoice_No,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const updatedVendorData = result.data.Result;
      setFormData((prevState) => ({
        ...prevState,
        Vendor: {
          ...prevState.Vendor,
          Vendor_Name: updatedVendorData.ledg_name,
          Vendor_Number: updatedVendorData.ledg_ph1,
          Contact_Name: updatedVendorData.Ledg_Abbr,
          Email: updatedVendorData.ledg_email,
          Phone_No: updatedVendorData.ledg_ph2,
          city: updatedVendorData.Ledg_City,
          address: updatedVendorData.Ledg_Add1,
          Vendor_Code: updatedVendorData.Ledg_Code,
          Invoice_Date: updatedVendorData.Purchase_Date,
        },
        Finance: {
          ...prevState.Finance,
          Vendor: updatedVendorData.ledg_name,
        },
      }));
    } catch (err) {
      console.log(err);
    }
  };
  const TransferData = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Asset/MasterPoolingView`,
        {
          UTD: product,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );

      settotalExpense(
        result.data.Asset_Pooling_Dtl.reduce((total, item) => {
          console.log(item.Final_Price, "item.Final_Price");
          // Ensure that Final_Price is a number and not null
          return total + (item.Final_Price ? item.Final_Price : 0);
        }, 0)
      );
      setPopupdata(result.data.Asset_Pooling_Dtl);
    } catch (err) {
      console.log(err);
    }
    setIsDialogOpen(true);
  };

  const doubleclicked = (row) => {};

  return (
    <div>
      <div className="w-full mt-0 p-0 shadow rounded-md dark:bg-primary dark:bg-opacity-10">
        <div className="rounded-t bg-white mb-1 px-4 py-2 w-full dark:bg-primary dark:bg-opacity-10">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <h1 className="block uppercase text-xs sm:text-sm md:text-lg lg:text-xl font-bold mb-2 sm:mb-0 flex items-center gap-2">
              <AiOutlineAudit
                size={22}
                className="text-gray-700 dark:text-gray-300"
              />
              Asset Details
            </h1>
            <div className="mt-2 sm:mt-0 ml-4 flex space-x-2">
              {formData?.pooling?.length > 0 && (
                <Button variant={"outline"} onClick={TransferData}>
                  Pooled Assets
                </Button>
              )}
              {!product && (
                <Button
                  variant={"save"}
                  onClick={savedata}
                  disabled={isSaveDisabled}
                >
                  Save
                </Button>
              )}
              {product && (
                <Button variant={"update"} onClick={UpdateData}>
                  Update
                </Button>
              )}

              <Button variant={"print"} onClick={() => window.history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 ">
          <div className="col-span-12 xl:col-span-10 md:col-span-8">
            <div className="grid grid-cols-12 gap-1 p-2">
              <div className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-2">
                <Ainput
                  title="Asset Name"
                  type={"text"}
                  redlabel="*"
                  name="Name"
                  value={formData.General.Name}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-3 xl:col-span-2">
                <Ainput
                  title={"Asset Code"}
                  type={"text"}
                  name="AssetCode"
                  value={formData.General.AssetCode}
                  disabled={true}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4">
                <SelectSearch
                  title={"Asset Main Category"}
                  options={Asset}
                  name="Category"
                  redlabel="*"
                  selectedValue={formData.General.Category}
                  handleInputChange={handleInputChange}
                  disabled={formData.IsDisabled}
                  className={formData.IshighlightInput ? "bg-yellow" : ""}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4">
                <SelectSearch
                  title={"Asset Sub Category"}
                  options={SubCategory}
                  name="Subcategory"
                  redlabel="*"
                  selectedValue={formData.General.Subcategory?.toString()}
                  handleInputChange={handleInputChange}
                  disabled={formData.IsDisabled}
                  className={formData.IshighlightInput ? "bg-yellow" : ""}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4">
                <SelectSearch
                  title={"Location"}
                  options={Branch}
                  redlabel="*"
                  name="Location"
                  selectedValue={formData.General.Location?.toString()}
                  handleInputChange={handleInputChange}
                  disabled={formData.IsDisabled}
                  className={formData.IshighlightInput ? "bg-yellow" : ""}
                />
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4">
                <Ainput
                  title={"Manufacturer"}
                  type={"text"}
                  name="Manufacturer"
                  value={formData.General.Manufacturer}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4">
                <Ainput
                  title={"Vendor Item Code"}
                  type={"text"}
                  name="Model"
                  value={formData.General.Model}
                  handleInputChange={handleInputChange}
                  disabled={formData.IsDisabled}
                  className={formData.IshighlightInput ? "bg-yellow" : ""}
                />
              </div>
              <div
                className={`col-span-12 md:col-span-6 lg:col-span-4 flex gap-x-2`}
              >
                <Ainput
                  title={`${search ? "Quantity" : "Opening Quantity"}`}
                  name="Qty"
                  redlabel="*"
                  value={formData.General.Qty}
                  type="text"
                  handleInputChange={handleInputChange}
                  disabled={formData.isQtyDisabled} // Controlled by state
                  className={formData.IshighlightInput ? "bg-yellow" : ""}
                />

                <Ainput
                  title={`Available Quantity`}
                  name="Available"
                  value={formData.General.Available}
                  type="text"
                  handleInputChange={handleInputChange}
                  disabled // Controlled by state
                />
                <Ainput
                  title="Unit Rate"
                  name="Unit_Rate"
                  value={formData.General.Unit_Rate}
                  type="number"
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className={`col-span-12 md:col-span-6 lg:col-span-8`}>
                <Ainput
                  title="Asset Description"
                  name="Description"
                  redlabel="*"
                  value={formData.General.Description}
                  type="text"
                  handleInputChange={handleInputChange}
                  disabled={formData.IsDisabled}
                  className={formData.IshighlightInput ? "bg-yellow" : ""}
                />
              </div>
              {IsAMC && (
                <>
                  <div
                    className={`col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4`}
                  >
                    <Ainput
                      title="AMC Vendor"
                      name="Amc_Vendor"
                      value={formData.General.Amc_Vendor}
                      type="text"
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div
                    className={`col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-2`}
                  >
                    <Ainput
                      title="AMC Start Date"
                      name="Start_Date"
                      value={formData.General.Start_Date}
                      type="date"
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div
                    className={`col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-2`}
                  >
                    <Ainput
                      title="AMC End Date"
                      name="End_Date"
                      value={formData.General.End_Date}
                      type="date"
                      handleInputChange={handleInputChange}
                    />
                  </div>
                  <div
                    className={`col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-4`}
                  >
                    <Ainput
                      title="AMC Value"
                      name="Amc_Value"
                      value={formData.General.Amc_Value}
                      type="text"
                      handleInputChange={handleInputChange}
                    />
                  </div>
                </>
              )}
              <div className={`col-span-12 md:col-span-6 lg:col-span-8 mt-1`}>
                <Eselect
                  title={"Asset Characteristic"}
                  name={"Characteristics"}
                  isMulti
                  h={"9"}
                  option={Characteristic}
                  handleInputChange={handleInputChange}
                  initialValue={
                    Array.isArray(formData.General.Characteristics)
                      ? formData.General.Characteristics
                      : formData.General.Characteristics?.split(", ") || []
                  }
                />
              </div>
              <div className={`col-span-12 md:col-span-6 lg:col-span-4 flex`}>
                <Ainput
                  title="Minimum Quantity"
                  name="Min_Qty"
                  value={formData.General.Min_Qty}
                  type="text"
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="col-span-12 md:col-span-6 lg:col-span-12 xl:col-span-4 mt-5">
                {/* Conditionally render the QRCode button */}

                {/* <Button
                  variant={"update"}
                  onClick={Doubleclicked}
                  className="ml-2"
                >
                  QRCode
                </Button>

                
                <Button
                  variant={"update"}
                  onClick={Doubleclicked1}
                  className="ml-3"
                >
                  BarCode
                </Button> */}
                {/* )} */}
              </div>
            </div>
          </div>
          <div className="col-span-12 xl:col-span-2 md:col-span-4 px-2 mt-5">
            <label className="flex h-64 items-center  bg-white dark:bg-primary dark:bg-opacity-10 justify-center  rounded-lg cursor-pointer mt-2 ">
              {!formData?.General.Icon ? (
                <span className="text-gray-500 dark:text-gray-400">
                  <svg
                    className="w-6 h-6 text-gray-800 dark:text-white"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="ml-[-30px]">Upload Image</span>
                </span>
              ) : (
                <Image
                  width={80}
                  height={80}
                  src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.General.Icon}`}
                  alt={`Uploaded`}
                  className="w-full h-full object-fill rounded-lg"
                />
              )}
              <input
                type="file"
                className="hidden"
                name="image"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 mt-1 ">
        <div className="col-span-12 w-full h-auto  flex  justify-between bg-white py-1  dark:bg-primary dark:bg-opacity-10 shadow rounded">
          <button
            className={`px-2 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
              activeTab === 1 ? "text-primary" : ""
            }`}
            data-tab-number="1"
            onClick={handleTabClick}
          >
            General
          </button>
          <button
            className={`px-4 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
              activeTab === 2 ? "text-primary" : ""
            }`}
            data-tab-number="2"
            onClick={handleTabClick}
          >
            Asset Issue
          </button>

          <button
            className={`px-4 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
              activeTab === 3 ? "text-primary" : ""
            }`}
            data-tab-number="3"
            onClick={handleTabClick}
          >
            Vendor
          </button>
          <button
            className={`px-4 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
              activeTab === 4 ? "text-primary" : ""
            }`}
            data-tab-number="4"
            onClick={handleTabClick}
          >
            Finance
          </button>
          <button
            className={`px-4 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
              activeTab === 6 ? "text-primary" : ""
            }`}
            data-tab-number="6"
            onClick={handleTabClick}
          >
            Attachments
          </button>

          <button
            className={`px-4 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
              activeTab === 8 ? "text-primary" : ""
            }`}
            data-tab-number="8"
            onClick={handleTabClick}
          >
            Service
          </button>
          <button
            className={`px-4 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
              activeTab === 9 ? "text-primary" : ""
            }`}
            data-tab-number="9"
            onClick={handleTabClick}
          >
            Depreciation
          </button>
          {formData?.templete && (
            <button
              className={`px-4 py-0.5 text-sm mt-1 mb-2 font-bold uppercase ${
                activeTab === 10 ? "text-primary" : ""
              }`}
              data-tab-number="10"
              onClick={handleTabClick}
            >
              Extra Fields
            </button>
          )}
        </div>
      </div>

      <div>
        {activeTab === 1 && <General />}
        {activeTab === 2 && <AssetIssue />}
        {activeTab === 3 && <Vendor />}
        {activeTab === 4 && <Finance />}
        {activeTab === 6 && <Attachments />}
        {activeTab === 8 && <Service />}
        {activeTab === 9 && <Depreciation />}
        {activeTab === 10 && <Extra />}
      </div>

      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-xl xs:h-[700px]">
            <DialogHeader>
              <DialogTitle>Asset Transfers Details</DialogTitle>
              <hr className="bg-body-color" />
              <DialogDescription>
                <div className="overflow-x-auto">
                  {/* Search Input */}
                  <DataTable
                    columns={columns1}
                    data={popupdata}
                    onRowDoubleClick={doubleclicked}
                  />
                  <h1 className="text-2xl text-end">
                    Total Expense : ₹ {totalExpense?.toFixed(2)}
                  </h1>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
