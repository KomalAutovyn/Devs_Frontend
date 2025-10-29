"use client";
import React, { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import EmpTabs from "./EmpTabs";

import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { HashLoader } from "react-spinners";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog2";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Acheckbox from "@/components/atoms/Checkbox";
import { LuRefreshCcwDot } from "react-icons/lu";
import { classNames } from "primereact/utils";
import Uppercaseinput from "@/components/atoms/uppercaseinput";
import MediumTitle from "@/components/atoms/MediumTitle";
import SmallTitle from "@/components/atoms/smallTitle";
import Einput from "@/components/atoms/Einput";
import Eselect from "@/components/atoms/Eselect";
import { useRouter, useSearchParams } from "next/navigation";
import { MdAccountCircle } from "react-icons/md";
import HashloaderComponent from "@/components/Templates/hashloader";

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

// Example usage:

export default function Home() {
  const searchParams = useSearchParams();
  const TvIcmFlag = searchParams.get("TvIcmFlag");
  const VendroFlag = searchParams.get("VendroFlag");
  const InventoryFlag = searchParams.get("InventoryFlag");
  const router = useRouter();
  // Use the flag value in your component logic

  const RegistrationOption = [
    { value: "0", label: "Unknown" },
    { value: "1", label: "Composition" },
    { value: "2", label: "Consumer" },
    { value: "3", label: "Regular" },
    { value: "4", label: "Unregistered" },
  ];

  const Partyoption = [
    { value: "0", label: "Regular" },
    { value: "1", label: "SEZ Supplies with Payment" },
    {
      value: "2",
      label: "SEZ Supplies without Payment",
    },
    { value: "3", label: "Deemed Exp" },
    {
      value: "4",
      label: "Intra-State supplies attracting IG",
    },
  ];

  const type = [
    { value: "0", label: "Yes" },
    { value: "1", label: "No" },
  ];
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const [Ledgroup, setLedgroup] = useState();
  const [Ledgstate, setLedgstate] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [branch, setbranch] = useState([]);
  const [path, setpath] = useState("");
  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const [MaxLedgCode, setMaxLedgCode] = useState("");
  const [isClicked, setIsClicked] = useState(false);
  const [errors, setErrors] = useState({});

  const [imageSrc, setImageSrc] = useState(null);

  const handleInputChange = (name, value) => {
    if (name === "Ledg_Name") {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
        Ledg_Add6: value,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const validatePanCard = (value) => {
    if (value?.length != 10) return false;
    const regex = /[A-Z]{5}[0-9]{4}[A-Z]{1}/;
    return regex.test(value);
  };

  const validateGSTNo = (value) => {
    const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return regex.test(value);
  };

  const handleInputChange1 = (name, value) => {
    const upperCaseValue =
      typeof value === "string"
        ? value.toUpperCase()
        : String(value).toUpperCase();
    setFormData((prevData) => ({
      ...prevData,
      [name]: upperCaseValue,
    }));

    let isValid = false;
    if (!upperCaseValue.trim()) {
      isValid = true;
    } else if (name === "Ledg_Pan") {
      if (formData.Form60) {
        isValid = true;
      } else {
        isValid = validatePanCard(upperCaseValue);
      }
    } else if (name === "GST_No") {
      isValid = validateGSTNo(upperCaseValue);
    } else if (formData.Form60) {
      isValid = false;
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: upperCaseValue.trim() ? !isValid : true, // Set error to true if value is empty and true if value is not empty and invalid
    }));
  };

  const handleEmpChange = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Ledger/findMasters`,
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
    console.log(InventoryFlag, "InventoryFlag");

    if (InventoryFlag == 1 || InventoryFlag == 2) {
      const filteredLedgroup = response.data.ledggroup.filter(
        (item) => item.value === "21" || item.value === "29"
      );
      console.log(filteredLedgroup, "filteredLedgroup");
      setLedgroup(filteredLedgroup);
    } else {
      setLedgroup(response.data.ledggroup);
    }

    setbranch(response.data.branch);
    setLedgstate(response.data.states);
  };

  const GetMaxLedgCode = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/Ledger/findMaxLedgCode`,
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
    setFormData((prevData) => ({
      ...prevData,
      Ledg_Code: response.data.Ledg_Code,
    }));
  };

  const showdata = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Ledger/FinLedger`,
        {
          multi_loc: user?.branch,
          Ledg_Code: formData.Ledg_Code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      // console.log(response, "response");
      setFormData((prevData) => ({
        ...prevData,
        ...response.data.Data,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const pathdata = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Ledger/FindGroupPath`,
        {
          Group_Code: formData?.Group_Code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prevData) => ({
        ...prevData,
        Group_Path: response.data.Data.Group_Path,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const insertdata = async () => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      Post_Branch: formData?.Post_Branch?.toString(),
    }));

    if (formData.Group_Code) {
      const selectedOption = Ledgroup.find(
        (option) => option.value === parseInt(formData?.Group_Code, 10)
      );
      if (selectedOption) {
        const label = selectedOption.label.toUpperCase();
        if (/SUNDRY DEBTORS|SUNDRY CREDITORS|SUNDRY CREDITOR/.test(label)) {
          if (!formData.GSTTYPE || !formData.Ledg_Add1) {
            showSideAlert("Registration Type And Address is mandatory", "info");
            return;
          }
        }
      }
    }
    if (!formData.Ledg_Name || !formData.Group_Code) {
      showSideAlert(
        "Ledger Account and Ledger Group Name must be Selected",
        "info"
      );
      return;
    }
    if (formData.IsLockManual) {
      if (!formData.ManualLock_From || !formData.PostHold_From) {
        showSideAlert(
          "LOCKED FROM DATE and EFFECTIVE UPTO DATE must be Selected",
          "info"
        );
        return;
      }
    }
    if (formData.IsIB) {
      if (!formData.IB_Locked) {
        showSideAlert("INTERBRANCH ENTRY LOCKED must be Selected", "info");
        return;
      }
    }
    const isValidGST = validateGSTNo(formData.GST_No);
    const isValidPan = validatePanCard(formData.Ledg_Pan);
    // if (!isValidGST) {
    //   showSideAlert("Invalid Pan Number and GST Number", "info");
    //   return;
    // } else if (!isValidGST) {
    //   showSideAlert("Invalid GST Number", "info");
    //   return;
    // } else if (!isValidPan && !formData.Form60) {
    //   showSideAlert("Invalid Pan Number ", "info");
    //   return;
    // }
    formData.GSTTYPE = formData.GSTTYPE ? formData.GSTTYPE?.toString() : "";
    formData.Ledg_Add6 = formData.Ledg_Add6
      ? formData.Ledg_Add6?.toString()
      : "";
    formData.PARTYTYPE = formData.PARTYTYPE
      ? formData.PARTYTYPE?.toString()
      : "";
    formData.Post_Branch = formData.Post_Branch
      ? formData.Post_Branch?.toString()
      : "";
    formData.Teh_Code = formData.Teh_Code ? formData.Teh_Code?.toString() : "";
    formData.Dist_Code = formData.Dist_Code
      ? formData.Dist_Code?.toString()
      : "";
    formData.State_Code = formData.State_Code
      ? formData.State_Code?.toString()
      : "";
    formData.GST = formData.GST ? formData.GST?.toString() : "";
    try {
      setIsLoading(true)
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Ledger/LedgerSave`,
        {
          ...formData,
          Created_By: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setIsLoading(false)
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Ledger saved successfully",
        });
      }
      if (TvIcmFlag == 1 || TvIcmFlag == 2) {
        setIsLoading(true);
        const url = `/autovyn/truevalue/manualmain`;
        router.push(url);
        setIsLoading(false);
      }
      if (VendroFlag == 1 || VendroFlag == 2) {
        const url = `/autovyn/sales/Inventory_chart/inventory/itemMaster`;
        router.push(url);
      }
      if (InventoryFlag == 1) {
        const url = `/autovyn/sales/Inventory_chart/inventory/purchase`;
        router.push(url);
      }
      if (InventoryFlag == 2) {
        const url = `/sales/Inventory_chart/inventory/sale`;
        router.push(url);
      }
      handleFormData();
    } catch (error) {
      setIsLoading(false)
      // console.log(error?.response.data);
      Swal.fire({
        icon: "error",
        title: error?.response.data,
      });
    }finally{
      setIsLoading(false)
    }
  };

  const UpdateData = async () => {
    if (!formData.Ledg_Name || !formData.Group_Code) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Ledger Account and Ledger Group Name must be Selected",
      });
      return;
    }
    try {
      if (formData.Group_Code) {
        const selectedOption = Ledgroup.find(
          (option) => option.value === parseInt(formData?.Group_Code, 10)
        );
        if (selectedOption) {
          const label = selectedOption.label.toUpperCase();
          if (/SUNDRY DEBTORS|SUNDRY CREDITORS|SUNDRY CREDITOR/.test(label)) {
            if (!formData.GSTTYPE || !formData.Ledg_Add1) {
              showSideAlert(
                "Registration Type And Address is mandatory",
                "info"
              );
              return;
            }
          }
        }
      }
      formData.GSTTYPE = formData.GSTTYPE ? formData.GSTTYPE?.toString() : "";
      // console.log(formData, "formData111");

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Ledger/UpdateLedger`,
        {
          ...formData,
          Created_By: user?.name,
          Ledg_Code: formData.Ledg_Code,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Ledger Update successfully",
        });
      }
      if (TvIcmFlag == 1 || TvIcmFlag == 2) {
        setIsLoading(true);
        const url = `/autovyn/truevalue/manualmain`;
        router.push(url);
        setIsLoading(false);
      }
      if (VendroFlag == 1 || VendroFlag == 2) {
        setIsLoading(true);
        const url = `/autovyn/inventory/itemMaster`;
        router.push(url);
        setIsLoading(false);
      }
      if (InventoryFlag == 1) {
        setIsLoading(true);
        const url = `/autovyn/inventory/purchase`;
        router.push(url);
        setIsLoading(false);
      }
      if (InventoryFlag == 2) {
        setIsLoading(true);
        const url = `/autovyn/inventory/sale`;
        router.push(url);
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setFormData((prev) => ({
      ...prev,
      EmpExperience: [],
    }));
    handleFormData();
  };

  useEffect(() => {
    if (!formData.Ledg_Code) {
      GetMaxLedgCode();
    } else {
      showdata();
    }

    // console.log(TvIcmFlag, "TvIcmFlag");
    if (TvIcmFlag == 1) {
      setFormData((prevData) => ({
        ...prevData,
        Group_Code: "59",
      }));
    } else if (TvIcmFlag == 2) {
      setFormData((prevData) => ({
        ...prevData,
        Group_Code: "58",
      }));
    } else if (VendroFlag == 1) {
      setFormData((prevData) => ({
        ...prevData,
        Group_Code: "51",
      }));
    }
  }, []);

  useEffect(() => {
    pathdata();
    handleEmpChange();
  }, [formData.Group_Code]);

  const handleFormData = () => {
    setFormData({
      IEC_No: false,
      Ledg_Code: null,
      Ledg_Name: null,
      Ledg_Add6: null,
      Exc_Comm: null,
      Group_Code: null,
      Group_Path: null,
      Loc_code: null,
      Post_Branch: "",
      Ledg_Abbr: null,
      GrpPath: null,
      State_Code: null,
      Ledg_Pan: null,
      Form60: false,
      GSTTYPE: null,
      GST_No: null,
      PARTYTYPE: null,
      Country: "INDIA",
      MSME: null,
      IsEComerce: null,
      ECC_No: null,
      Ledg_Tin: null,
      Ledg_Name3: null,
      Ledg_Ph1: null,
      Ledg_Email: null,
      Ledg_Ph2: null,
      Ledg_Ph3: null,
      Ledg_PIN: null,
      Dist_Code: null,
      Teh_Code: null,
      Ledg_Add1: null,
      Ledg_Add2: null,
      GST_Type: null,
      COMP_ACT_GRP: null,
      Party_IRN: null,
      Chap_Head: null,
      itemType: null,
      GST: null,
      Exc_Div: false,
      HSBC_Flag: false,
      IsBilltoBill: false,
      All_Br: false,
      Cntrl_Acnt: false,
      Insu_Cntrl: false,
      Item_Post: false,
      IsLockManual: false,
      ManualLock_From: null,
      PostHold_From: null,
      IsInvFund: false,
      OD_Ageing: null,
      NormalInt: null,
      OverDueInt: null,
      IsIB: false,
      IsPost: null,
      IsDr: null,
      IsCr: null,
      IB_Locked: null,
      BackDays: null,
      IB_NewRef: null,
      IB_AgnstRef: null,
      Bank_Type: null,
      BankApiEnabled: null,
      Self_Bank_Trf: null,
      CORP_CC: null,
      Bank_Name1: null,
      Br1_Add1: null,
      Ac_No1: null,
      Ifsc_Code1: null,
      checkAttachment: null,
      TDS_Ledg: null,
      TDS_Perc: null,
      Party_Status: null,
      TDS_SECTION: null,
      Srv_Tax: false,
      TCS_Flag: false,
      Intr_Perc: null,
      Calc_AsPer: null,
      DateFrom: null,
      DateUpto: null,
      IntrTotal: null,
      vinNumber: null,
      chassisNumber: null,
      engineNumber: null,
      registrationNumber: null,
      insurancePolicyNumber: null,
      insuranceRequestId: null,
      extendedWarrantyNumber: null,
      fastagNumber: null,
      nexaCardNumber: null,
      autoCardNumber: null,
      Ledg_Limit: null,
      INTR_RATE: null,
      INTR_DAYS: null,
      Op_Bal: null,
      Cl_Bal: null,
      aadharNo: null,
      Emp_Code: null,
      Export_Type: 1,
      GUID: null,
      Created_By: null,
      ValueForSave: false,
      ValueForUpdate: true,
      ServerId: 1,

      Ledg_Name2: null,
      Email2: null,
      Ledg_Mob: null,
      All_Br1: false,
      BANK_VI: null,
      Ac_No: null,
      EmpExperience: [],
    });
    GetMaxLedgCode();
  };
  const handleBack = () => {
    history.back();
  };
  return (
    <div className="w-full">
      <div className={`${isLoading ? "blur-[2px]" : ""}`}>
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
          <div className="flex flex-col sm:flex-row items-center justify-between py-1">
            <div className="flex items-center gap-2">
              <MdAccountCircle size={28} title="Ledger" /> {/* Example icon */}
              <h1 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                LEDGER MASTER
              </h1>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <Button
                variant="save"
                onClick={insertdata}
                disabled={formData.ValueForSave}
              >
                Save
              </Button>
              <Button
                variant="update"
                disabled={formData.ValueForUpdate}
                onClick={UpdateData}
              >
                Update
              </Button>
              <Button variant="outline" onClick={handleFormData}>
                Refresh
              </Button>
              <Button variant="print" onClick={handleBack}>
                Back
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4  ">
          <div className="lg:col-span-7 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
            <div className="grid grid-cols-12 gap-2 p-4">
              <div className="lg:col-span-2 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Ledg_Code"
                  title="Ledger Code"
                  value={formData.Ledg_Code}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-5 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Ledg_Name"
                  title="Ledger Account"
                  value={formData.Ledg_Name}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-5 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Ledg_Add6"
                  title="Abbr. Name:"
                  value={formData.Ledg_Add6}
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="lg:col-span-2 md:col-span-6 col-span-12">
                <Einput
                  type="number"
                  name="Exc_Comm"
                  title="File No/Chassis No:"
                  value={formData.Exc_Comm}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-5 md:col-span-6 col-span-12">
                <Eselect
                  option={Ledgroup}
                  name="Group_Code"
                  title="Ledger Group Name"
                  initialValue={formData.Group_Code?.toString()}
                  handleInputChange={handleInputChange}
                  disabled={TvIcmFlag || VendroFlag}
                />
              </div>
              <div className="lg:col-span-5 md:col-span-6 col-span-12">
                <Eselect
                  option={branch}
                  title="Posting Branch"
                  name="Loc_code"
                  initialValue={formData.Loc_code?.toString()}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-6 md:col-span-6 col-span-12 hidden">
                <Eselect
                  option={branch}
                  title="Posting Branch"
                  name="Post_Branch"
                  initialValue={formData.Post_Branch?.toString()}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-12 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Ledg_Abbr"
                  title="Print Name"
                  value={formData.Ledg_Abbr?.toString()}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-12 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Group_Path"
                  title="Path"
                  value={formData.Group_Path}
                  handleInputChange={handleInputChange}
                  readOnly="true"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
            <div className="grid grid-cols-12 gap-2 p-4">
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Eselect
                  title="Ledger State"
                  option={Ledgstate}
                  name={"State_Code"}
                  initialValue={formData.State_Code?.toString()}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-4 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Ledg_Pan"
                  title="PAN Number"
                  value={formData.Ledg_Pan}
                  handleInputChange={handleInputChange1}
                />
              </div>
              <div className="lg:col-span-2 md:col-span-6 col-span-12 pt-2">
                <Acheckbox
                  name="Form60"
                  value={formData.Form60}
                  handleInputChange={handleInputChange}
                  label="Form 60"
                />
              </div>

              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Eselect
                  title="Registration Type"
                  option={RegistrationOption}
                  name={"GSTTYPE"}
                  initialValue={formData.GSTTYPE?.toString()}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name={"GST_No"}
                  title="Ledger GSTIN"
                  value={formData.GST_No}
                  handleInputChange={handleInputChange1}
                  errorMessage={errors.GST_No ? "Invalid GST No." : ""}
                />
              </div>

              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Eselect
                  option={Partyoption}
                  title="Party Type"
                  name="PARTYTYPE"
                  initialValue={formData.PARTYTYPE?.toString()}
                  handleInputChange={handleInputChange}
                />
              </div>

              <div className="lg:col-span-3 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Country"
                  title="Country"
                  value="INDIA"
                  handleInputChange={handleInputChange}
                  readOnly="true"
                />
              </div>

              <div className="lg:col-span-3 md:col-span-6 col-span-12">
                <Eselect
                  option={type}
                  title="MSME"
                  name="MSME"
                  initialValue={formData.MSME?.toString()}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-6 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="Ledg_Tin"
                  title="TAN Number"
                  value={formData.Ledg_Tin}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-3 md:col-span-6 col-span-12">
                <Einput
                  type="text"
                  name="ECC_No"
                  title="MSME Number"
                  value={formData.ECC_No}
                  handleInputChange={handleInputChange}
                />
              </div>
              <div className="lg:col-span-3 md:col-span-6 col-span-12 pt-2">
                <Acheckbox
                  name="IsEComerce"
                  value={formData.IsEComerce}
                  handleInputChange={handleInputChange}
                  label="E-com.Op."
                  onKeyDown={(e) => {
                    if (e.key === "Tab" && !e.shiftKey) {
                      e.preventDefault();
                      const focusableElements = Array.from(
                        document.querySelectorAll(
                          'input, select, textarea, button, [tabindex]:not([tabindex="-1"])'
                        )
                      );
                      const currentIndex = focusableElements.indexOf(e.target);
                      for (
                        let i = currentIndex + 1;
                        i < focusableElements.length;
                        i++
                      ) {
                        const element = focusableElements[i];
                        if (element.tagName === "INPUT") {
                          element.focus();
                          break;
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        {/* </div> */}

        <div className="grid grid-cols-12 w-full">
          <div className="col-span-12 md:col-span-12 my-2">
            <EmpTabs />
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-tansparent bg-opacity-5">
          <DialogHeader className="text-center items-center ">
            {isLoading && <HashLoader />}
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isLoading}/>
    </div>
  );
}
