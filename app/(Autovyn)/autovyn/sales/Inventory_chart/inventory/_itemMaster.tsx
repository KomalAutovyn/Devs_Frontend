"use client";
import React, { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import SelectSearch from "@/components/atoms/Select";
import Einput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import SmallTitle from "@/components/atoms/smallTitle";
import AllSelect from "@/components/atoms/AllSelect";
import { useRouter } from "next/navigation";
import { EButton } from "@/components/atoms/Ebutton";
import HashloaderComponent from "@/components/Templates/hashloader";
import Eselect from "@/components/atoms/Eselect";
import Swal from "sweetalert2";
import { MdAccountCircle } from "react-icons/md";
import { FaTag } from "react-icons/fa";

function showSideAlert(message: any, type: any) {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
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
interface VendorData {
  Created_by: string | null;
  LOC_CODE: string | null;
  EMPCODE: string | null;
  ITEM_CODE: string | null;
  ITEM_NAME: string | null;
  ITEM_CAT: string | null;
  BIN_LOC: string | null;
  HSN: string | null;
  ITEM_TYPE: string | null;
  GST_RATE: string | null;
  PRE_VENDOR: string | null;
  DLR_PRICE: string | null;
  PURCH_PRICE: string | null;
  IN_STOCK_QTY: string | null;
  DISCOUNT_PERCT: string | null;
  UOM: string | null;
  BRAND: string | null;
  MS: string | null;
  MODEL_VARIANT: string | null;
  ALLOW_DECIMAL: string | null;
  CONN_MODELS: string | null;
  MRP_PRICE: string | null;
  SALE_PRICE: string | null;
  OLD_PRICE: string | null;
  PROD_TYPE: string | null;
  CLASSIFICATION: string | null;
  ITEM_TYPE_DEPT: string | null;
  OPENING_VAL: string | null;
  OPENING_QTY: string | null;
  SalePostLedg: string | null;
  PurchasePostLedg: string | null;
}
const Registration_type = [
  { label: "Unknown", value: "0" },
  { label: "Composition", value: "1" },
  { label: "Consumer", value: "2" },
  { label: "Regular", value: "3" },
  { label: "UnRegistered", value: "4" },
];
const itemtype = [
  { value: "2", label: "Parts" },
  { value: "3", label: "Service" },
  { value: "1", label: "Capital Goods" },
];
const PartCat = [
  { label: "General Inventory", value: "1" },
  { label: "MGA", value: "2" },
  { label: "Non-MGA", value: "3" },
];
const ALLOW_DECIMAL = [
  { label: "YES", value: "1" },
  { label: "NO", value: "0" },
];
const gstrate = [
  { label: "5 %", value: "5" },
  { label: "12 %", value: "12" },
  { label: "18 %", value: "18" },
  { label: "28 %", value: "28" },
];

const option = [
  { value: "red", label: "Red" },
  { value: "green", label: "Green" },
  { value: "yellow", label: "Yellow" },
  { value: "blue", label: "Blue" },
  { value: "white", label: "White" },
];

const ItemMaster = ({ updateitemvendor, handleback }) => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const initialVendorData: VendorData = {
    Created_by: user?.name,
    EMPCODE: user?.EMPCODE,
    ITEM_CODE: null,
    ITEM_NAME: null,
    ITEM_CAT: null,
    BIN_LOC: null,
    HSN: null,
    ITEM_TYPE: null,
    LOC_CODE: user?.branch,
    GST_RATE: null,
    PRE_VENDOR: null,
    DLR_PRICE: null,
    PURCH_PRICE: null,
    IN_STOCK_QTY: null,
    DISCOUNT_PERCT: null,
    UOM: null,
    BRAND: null,
    MS: null,
    MODEL_VARIANT: null,
    ALLOW_DECIMAL: null,
    CONN_MODELS: null,
    MRP_PRICE: null,
    SALE_PRICE: null,
    OLD_PRICE: null,
    PROD_TYPE: null,
    CLASSIFICATION: null,
    ITEM_TYPE_DEPT: null,
    OPENING_VAL: null,
    OPENING_QTY: null,
    SalePostLedg: null,
    PurchasePostLedg: null,
  };

  const [vendorData, setVendorData] = useState<VendorData>(initialVendorData);
  const [brand, setBrand] = useState([]);
  const [model, setModel] = useState([]);
  const [uom, setUom] = useState([]);
  const [isLoading, setisLoading] = useState(false);
  const [PRE_VENDOR, setPRE_VENDOR] = useState([]);
  const [SalePostLedg, setSalePostLedg] = useState([]);
  const [PurchasePostLedg, setPurchasePostLedg] = useState([]);
  useEffect(() => {
    findMaster();
  }, []);
  useEffect(() => {
    if (updateitemvendor) {
      setVendorData(initialVendorData);
      setVendorData(updateitemvendor);
    }
  }, [updateitemvendor]);

  const findMaster = async () => {
    console.log("gtfyvgubhnjk");
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/findMasters`,
        {
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(response, "response");
      setBrand(response.data?.BRANDS);
      setModel(response.data?.Models);
      setUom(response.data?.UOM);
      setPRE_VENDOR(response.data?.Vendors);
      setPurchasePostLedg(response.data?.PurchasePostLedg);
      setSalePostLedg(response.data?.SalePostLedg);
    } catch (err) {
      console.log(err);
    }
  };

  const handleInputChange = (name, value) => {
    if (name != "Ledger_CODE") {
      setVendorData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
    localStorage.setItem("vendorData", JSON.stringify(vendorData));
  };

  const handleupdate = async () => {
    console.log(vendorData, "eccj");
    try {
      setisLoading(true);
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemMasterUpdate`,
        vendorData,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setisLoading(false);

      toast({
        title: "Item Updated Successfully",
        variant: "default",
      });
      setVendorData(initialVendorData);
      localStorage.removeItem("vendorData");
      const url = `/autovyn/sales/Inventory_chart/inventory/ItemViewMaster`;
      router.push(url);
    } catch (err) {
      console.log(err);
    }
  };

  const handlesave = async () => {
    console.log(vendorData);
    const branches = Array.isArray(user?.branch)
    ? user.branch
    : typeof user?.branch === "string"
    ? user.branch.split(",")
    : [];

  if (branches.length > 1) {
    showSideAlert("Select only one Branch and refresh", "info");
    return;
  }
    try {
      setisLoading(true);

      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemMasterSave`,
        vendorData,
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setisLoading(false);

      toast({
        title: "Item Add Successfully",
        variant: "default",
      });
      setVendorData(initialVendorData);
      localStorage.removeItem("vendorData");
      const url = `/autovyn/sales/Inventory_chart/inventory/ItemViewMaster`;
      router.push(url);
    } catch (err) {
      console.log(err);
    }
  };
  const router = useRouter();
  const goToLedg = () => {
    const url = `/autovyn/account/LedgMaster/LedgNew?VendroFlag=1`;
    router.push(url);
  };
  // const goToMst = () => {
  //   const url = `/autovyn/payroll/hrmaster?uomFlag=1`;
  //   router.push(url);
  // };
  useEffect(() => {
    const savedFormData = localStorage.getItem("vendorData");
    if (savedFormData) {
      setVendorData(JSON.parse(savedFormData));
      findMaster();
    }
  }, []);
  const handleBack = () => {
    history.back();
  };
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 md:col-span-12  p-3 shadow-signUp  rounded-lg dark:bg-primary dark:bg-opacity-10">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
  <div className="flex items-center justify-between py-1">
    <div className="flex items-center gap-x-2">
      <FaTag size={20} className="text-gray-700 dark:text-gray-300" />
      <h2 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
        ITEM Master
      </h2>
    </div>

    <div className="flex gap-x-2">
      <div className="flex gap-x-2">
        {!updateitemvendor && (
          <Button variant={"save"} onClick={handlesave}>
            Save
          </Button>
        )}
        {updateitemvendor && (
          <>
            <Button variant={"update"} onClick={handleupdate}>
              Update
            </Button>
          </>
        )}
      </div>

      <Button variant={"print"} onClick={handleBack}>
        Back
      </Button>
    </div>
  </div>
</div>

        <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Einput
              type={"text"}
              title={"Item Code:"}
              name={"ITEM_CODE"}
              handleInputChange={handleInputChange}
              value={vendorData.ITEM_CODE}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Einput
              type={"text"}
              title={"Item Name:"}
              name={"ITEM_NAME"}
              handleInputChange={handleInputChange}
              value={vendorData.ITEM_NAME}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Eselect
              title={"Part Category:"}
              name={"ITEM_CAT"}
              initialValue={vendorData.ITEM_CAT?.toString()}
              option={PartCat}
              handleInputChange={handleInputChange}
              h={9}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Eselect
              title={"Purchase Posting Ledger:"}
              name={"PurchasePostLedg"}
              initialValue={vendorData.PurchasePostLedg?.toString()}
              option={PurchasePostLedg}
              handleInputChange={handleInputChange}
              h={9}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Eselect
              title={"Sale Posting Ledger:"}
              name={"SalePostLedg"}
              initialValue={vendorData.SalePostLedg?.toString()}
              option={SalePostLedg}
              handleInputChange={handleInputChange}
              h={9}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Einput
              value={vendorData.BIN_LOC}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Bin Location:"}
              name={"BIN_LOC"}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Einput
              value={vendorData.HSN}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Hsn/Sac Code:"}
              name={"HSN"}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            {/* <AllSelect
              title={"Item Type:"}
              name={"itemtype"}
              selectedValue={vendorData.itemtype?.toString()}
              options={branch}
              handleInputChange={handleInputChange}
            /> */}
            <Eselect
              title={"Item Type:"}
              name={"ITEM_TYPE"}
              initialValue={vendorData.ITEM_TYPE?.toString()}
              option={itemtype}
              handleInputChange={handleInputChange}
              h={9}
            />
          </div>

          <div className="col-span-12  xl:col-span-2 md:col-span-6 md:gap-2 flex">
            <Eselect
              title={"GSt Rate"}
              name={"GST_RATE"}
              initialValue={vendorData.GST_RATE?.toString()}
              option={gstrate}
              handleInputChange={handleInputChange}
              h={9}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Eselect
              title={"Preferred Vendor"}
              name={"PRE_VENDOR"}
              initialValue={vendorData?.PRE_VENDOR}
              option={PRE_VENDOR}
              handleInputChange={handleInputChange}
              h={9}
            />
          </div>
          <div className="lg:col-span-1 md:col-span-6 col-span-12">
            <Button
              className="lg:mt-7 md:mt-5 mt-1 mr-1 hover:cursor-pointer"
              variant={"save"}
              onClick={goToLedg}
            >
              +
            </Button>
          </div>
          <hr className="mt-3 border-b-1 border-blueGray-300 py-1.5 w-full col-span-12  xl:col-span-12 md:col-span-12 md:gap-2 " />
          <div className="col-span-12  xl:col-span-12 md:col-span-12 md:gap-2 flex">
            <SmallTitle text={"prices"} />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
            <Einput
              value={vendorData.DLR_PRICE}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Dealer Price"}
              name={"DLR_PRICE"}
            />
          </div>

          {/* <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
            <Einput
              value={vendorData.IN_STOCK_QTY}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"In stock qty"}
              name={"IN_STOCK_QTY"}
            />
          </div> */}

          <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
            <Einput
              value={vendorData.PURCH_PRICE}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Purchase Price"}
              name={"PURCH_PRICE"}
            />
          </div>

          {/* <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
            <Einput
              value={vendorData.DISCOUNT_PERCT}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Discount %"}
              name={"DISCOUNT_PERCT"}
            />
          </div> */}

          <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
            <Einput
              value={vendorData.MRP_PRICE}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"MRP"}
              name={"MRP_PRICE"}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
            <Einput
              value={vendorData.SALE_PRICE}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Sale Price"}
              name={"SALE_PRICE"}
            />
          </div>

          <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
            <Einput
              value={vendorData.OLD_PRICE}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Old MRP"}
              name={"OLD_PRICE"}
            />
          </div>
              <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
                <Einput
                  value={vendorData.OPENING_QTY}
                  handleInputChange={handleInputChange}
                  type={"text"}
                  title={"Opening Qty"}
                  name={"OPENING_QTY"}
                  disabled={updateitemvendor}
                />
              </div>
              <div className="col-span-12  xl:col-span-3 md:col-span-4 md:gap-2 flex">
                <Einput
                  value={vendorData.OPENING_VAL}
                  handleInputChange={handleInputChange}
                  type={"text"}
                  title={"Opening Value"}
                  name={"OPENING_VAL"}
                  disabled={updateitemvendor}
                />
              </div>
            
          <hr className="mt-3 border-b-1 border-blueGray-300 py-1.5 w-full col-span-12  xl:col-span-12 md:col-span-12 md:gap-2 " />

          {/* <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Product Type"}
              name={"PROD_TYPE"}
              selectedValue={vendorData.PROD_TYPE}
              options={Registration_type}
              handleInputChange={handleInputChange}
            />
          </div> */}

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            {/* <SelectSearch
              title={"Unit of measurement"}
              name={"UOM"}
              selectedValue={vendorData.UOM}
              options={uom}
              handleInputChange={handleInputChange}
            /> */}
            <Eselect
              option={uom}
              title={"Unit Of Measurement"}
              name={"UOM"}
              handleInputChange={handleInputChange}
              initialValue={vendorData.UOM?.toString()}
              h={9}
            />
          </div>
          {/* <div className="lg:col-span-1 md:col-span-6 col-span-12">
            <Button
              className="lg:mt-7 md:mt-5 mt-1 mr-1 hover:cursor-pointer"
              variant={"save"}
              onClick={goToMst}
            >
              +
            </Button>
          </div> */}
          <div className="col-span-12 xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Eselect
              title={"Allow Decimal"}
              name={"ALLOW_DECIMAL"}
              initialValue={vendorData.ALLOW_DECIMAL?.toString()}
              option={ALLOW_DECIMAL}
              handleInputChange={handleInputChange}
              h={9}
            />
          </div>
          {/* <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"BRAND"}
              name={"BRAND"}
              selectedValue={vendorData.BRAND}
              options={brand}
              handleInputChange={handleInputChange}
            />
            <AllSelect
              title={"BRAND"}
              name={"BRAND"}
              selectedValue={vendorData.BRAND}
              option={brand}
              handleInputChange={handleInputChange}
              isMulti={true}
            />
          </div> */}

          {/* <div className="col-span-12  md:gap-2 flex">
            <SelectSearch
              title={"Connected Models"}
              name={"CONN_MODELS"}
              selectedValue={vendorData.CONN_MODELS}
              options={model}
              handleInputChange={handleInputChange}
            />
            <AllSelect
              title={"Connected Models"}
              name={"CONN_MODELS"}
              selectedValue={vendorData.CONN_MODELS}
              option={model}
              handleInputChange={handleInputChange}
              isMulti={true}
            />
          </div> */}

          {/* <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Maruti Specific"}
              name={"MS"}
              selectedValue={vendorData.MS}
              options={ALLOW_DECIMAL}
              handleInputChange={handleInputChange}
            />
          </div> */}

          {/* <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Einput
              value={vendorData.MODEL_VARIANT}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Model Varient"}
              name={"MODEL_VARIANT"}
            />
          </div> */}

          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Einput
              value={vendorData.CLASSIFICATION}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"CLASSIFICATION"}
              name={"CLASSIFICATION"}
            />
          </div>
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            {/* <SelectSearch
              title={"item type (for Depr)"}
              name={"ITEM_TYPE_DEPT"}
              selectedValue={vendorData.ITEM_TYPE_DEPT?.toString()}
              options={ALLOW_DECIMAL}
              handleInputChange={handleInputChange}
            /> */}
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default ItemMaster;
