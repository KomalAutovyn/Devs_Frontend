"use client";
import React, { useEffect, useState } from "react";
import DataTable from "@/components/Templates/reactTable";
import SelectSearch from "@/components/atoms/Select";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import axios from "axios";
import { useToast } from "@/components/ui/use-toast";
import AllSelect  from "@/components/atoms/AllSelect";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Image from "next/image";
import { MdAccountCircle } from "react-icons/md";
import FileViewer from "@/components/atoms/FileviewerBank";
import { FaTag } from "react-icons/fa";

interface VendorData {
  USERNAME: string | null;
  EMPCODE: string | null;
  Ledger_CODE: string | null;
  Ledger_NAME: string | null;
  AbbrName: string | null;
  LedgerGroup: string | null;
  Branch: string | null;
  PrintName: string | null;
  MSME: string | null;
  ECC_No: string | null;
  LedgerState: string | null;
  Pan: string | null;
  RegistrationType: string | null;
  LedgerGstin: string | null;
  partyType: string | null;
  EMAIL_ID: string | null;
  Pincode: string | null;
  MobileNo: string | null;
  ADDRESS1: string | null;
  ADDRESS2: string | null;
  imageSrc: string | null;
}
const Registration_type = [
  { label: "Unknown", value: "0" },
  { label: "Composition", value: "1" },
  { label: "Consumer", value: "2" },
  { label: "Regular", value: "3" },
  { label: "UnRegistered", value: "4" },
];
const party_type = [
  { label: "Regular", value: "0" },
  { label: "Sez Supplies with Payment", value: "1" },
  { label: "Sez Supplies without Payment", value: "2" },
  { label: "Deemed Exp", value: "3" },
  { label: "Intra-State supplies attracting IG", value: "4" },
];
const Msme = [
  { label: "YES", value: "1" },
  { label: "NO", value: "0" },
];

const Bookingdata = () => {
  const user = useCurrentUser();
  const { toast } = useToast();
  const initialVendorData: VendorData = {
    USERNAME: user?.name,
    EMPCODE: user?.EMPCODE,
    Ledger_CODE: null,
    Ledger_NAME: null,
    AbbrName: null,
    LedgerGroup: null,
    Branch: null,
    PrintName: null,
    MSME: null,
    ECC_No: null,
    LedgerState: null,
    Pan: null,
    RegistrationType: null,
    LedgerGstin: null,
    partyType: null,
    EMAIL_ID: null,
    Pincode: null,
    MobileNo: null,
    ADDRESS1: null,
    ADDRESS2: null,
    imageSrc: null,
  };

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [data, setData] = useState([]);
  const [vendorData, setVendorData] = useState<VendorData>(initialVendorData);
  const [state, setState] = useState([]);
  const [group, setGroup] = useState([]);
  const [viewimage, setViewImage] = useState(null);
  const [branch, setBranch] = useState([]);

  useEffect(() => {
    findMaster();
    findtabledata();
  }, []);

  const findtabledata = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/VendorsView`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setData(response?.data?.Vendors);
    } catch (err) {
      console.log(err);
    }
  };

  const columns = [
    { Header: "Ledger CODE", accessor: "SRNO", align: "left" },
    { Header: "Ledger NAME", accessor: "Ledger_NAME", align: "left" },
    { Header: "Ledger Abbr.", accessor: "AbbrName", align: "left" },
    { Header: "Group Name", accessor: "GroupName", align: "left" },
    { Header: "Branch", accessor: "BranchName", align: "left" },
    {
      Header: "Action",
      Cell: ({ row }) => {
        const { DOCUMENTNAME } = row.original; // Access SMBPath directly from the row data
        return DOCUMENTNAME ? (
          <div className="">
            <FileViewer
              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${DOCUMENTNAME}`}
            />
          </div>
        ) : null; // Don't render anything if SMBPath is missing
      },
    },
  ];
  const handleCancleButtonClick = (imageSrc) => {
    setIsDialogOpen(true);
    setViewImage(imageSrc);
  };
  const findMaster = async () => {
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
      setVendorData((prev) => ({
        ...prev,
        Ledger_CODE: response.data?.MaxId,
      }));
      setState(response.data.STATE);
      setGroup(response.data?.Groups);
      setBranch(response.data?.Branches);
    } catch (err) {
      console.log(err);
    }
  };
  const [imageSrc, setImageSrc] = useState<string>("");
  const [name, setName] = useState("");
  const [saveDisabled, setSaveDisabled] = useState(false);
  const [updateDisabled, setUpdateDisabled] = useState(true);

  const handleRowDoubleClick = (row) => {
    console.log(row, "row");
    setVendorData(row);
    setVendorData((prev) => ({
      ...prev,
      Ledger_CODE: row.SRNO,
      EMPCODE: user?.EMPCODE,
    }));
    setImageSrc(row?.DOCUMENT);
  };

  const handleInputChange = (name, value) => {
    if (name != "Ledger_CODE") {
      setVendorData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleupdate = async () => {
    const formData = new FormData();
    formData.append("VendorData", JSON.stringify(vendorData));
    formData.append("VendorDocument", vendorData.imageSrc);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/VendorMasterUpdate`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Make sure to set the correct content type
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: "Vendor Updated Successfully",
        variant: "default",
      });
      setVendorData(initialVendorData);
      setImageSrc(null);
      await findtabledata();
    } catch (err) {
      console.log(err);
    }
  };

  const handleFileChange = (event: any) => {
    const file = event.target.files[0];
    setVendorData((prev) => ({
      ...prev,
      imageSrc: file,
    }));
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageSrc(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlesave = async () => {
    const formData = new FormData();
    formData.append("VendorData", JSON.stringify(vendorData));
    formData.append("VendorDocument", vendorData.imageSrc);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/VendorMasterSave`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Make sure to set the correct content type
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      toast({
        title: "Vendor Add Successfully",
        variant: "default",
      });
      setVendorData(initialVendorData);
      setImageSrc(null);
      await findtabledata();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      <div className="col-span-12 md:col-span-6 p-1 shadow-signUp rounded-lg dark:bg-primary dark:bg-opacity-10">
      <div className="rounded-t bg-white dark:bg-dark mb-0 px-2 py-3">
  <div className="flex items-center gap-2">
    <FaTag size={28} className="text-gray-700 dark:text-gray-300" title="Ledgers" />
    <h2 className="uppercase font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
      View Ledgers
    </h2>
  </div>
</div>
        <div className="w-full text-center  ">
          <DataTable
            columns={columns}
            data={data}
            onRowDoubleClick={handleRowDoubleClick}
            filterPosition="FilterData"
                            numericFilterColumns={[]}
          />
        </div>
      </div>

      <div className="col-span-12 md:col-span-6  p-1 shadow-signUp  rounded-lg dark:bg-primary dark:bg-opacity-10">
      <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
  <div className="flex items-center justify-between py-1">
    <div className="flex items-center gap-2">
      <FaTag size={24} className="text-gray-700 dark:text-gray-300" />
      <h2 className="font-bold text-pretty sm:text-sm md:text-lg lg:text-xl uppercase">
        Ledger Master
      </h2>
    </div>
    <div className="flex gap-x-2 items-center">
      <Button variant={"save"} onClick={handlesave}>
        Save
      </Button>
      <Button variant={"update"} onClick={handleupdate}>
        Update
      </Button>
      <Button variant={"print"} onClick={() => window.history.back()}>
        Back
      </Button>
    </div>
  </div>
</div>

        <div className="w-full grid grid-cols-12 gap-x-4 rounded-lg">
          <div className="col-span-12  xl:col-span-3 md:col-span-6 md:gap-2 flex">
            <Ainput
              type={"text"}
              title={"Ledger Code:"}
              name={"Ledger_CODE"}
              handleInputChange={handleInputChange}
              value={vendorData.Ledger_CODE}
            />
          </div>

          <div className="col-span-12  xl:col-span-9 md:col-span-6 md:gap-2 flex">
            <Ainput
              type={"text"}
              title={"Ledger Account:"}
              name={"Ledger_NAME"}
              handleInputChange={handleInputChange}
              value={vendorData.Ledger_NAME}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.AbbrName}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Abbr Name:"}
              name={"AbbrName"}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
          {/* <AllSelect 
           title={"Ledger Group Name:"}
           name={"LedgerGroup"}
           selectedValue={vendorData.LedgerGroup?.toString()}
           option={group}
           handleInputChange={handleInputChange}
          /> */}
            <SelectSearch
              title={"Ledger Group Name:"}
              name={"LedgerGroup"}
              selectedValue={vendorData.LedgerGroup?.toString()}
              options={group}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Posting Branch:"}
              name={"Branch"}
              selectedValue={vendorData.Branch?.toString()}
              options={branch}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.PrintName}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Print Name:"}
              name={"PrintName"}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Ledger State"}
              name={"LedgerState"}
              selectedValue={vendorData.LedgerState}
              options={state}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.Pan}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Pan Number"}
              name={"Pan"}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"Registration Type"}
              name={"RegistrationType"}
              selectedValue={vendorData.RegistrationType}
              options={Registration_type}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.LedgerGstin}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Ledger Gstin"}
              name={"LedgerGstin"}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"MSME"}
              name={"MSME"}
              selectedValue={vendorData.MSME?.toString()}
              options={Msme}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.ECC_No}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"MSME Number"}
              name={"ECC_No"}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <SelectSearch
              title={"party Type"}
              name={"partyType"}
              selectedValue={vendorData.partyType}
              options={party_type}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.EMAIL_ID}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Email ID:"}
              name={"EMAIL_ID"}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.Pincode}
              handleInputChange={handleInputChange}
              type={"number"}
              title={"Pin code"}
              name={"Pincode"}
            />
          </div>

          <div className="col-span-12  xl:col-span-6 md:col-span-6 md:gap-2 flex">
            <Ainput
              value={vendorData.MobileNo}
              handleInputChange={handleInputChange}
              type={"number"}
              title={"Mobile No"}
              name={"MobileNo"}
            />
          </div>

          <div className="col-span-12  xl:col-span-12 md:col-span-12 md:gap-2 flex">
            <Ainput
              value={vendorData.ADDRESS1}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Address 1:"}
              name={"ADDRESS1"}
            />
          </div>
          <div className="col-span-12  xl:col-span-12 md:col-span-12 md:gap-2 flex">
            <Ainput
              value={vendorData.ADDRESS2}
              handleInputChange={handleInputChange}
              type={"text"}
              title={"Address 2:"}
              name={"ADDRESS2"}
            />
          </div>
          <div className="col-span-12  xl:col-span-12 md:col-span-12 md:gap-2 flex ">
            <label className="mx-auto bg-gray dark:bg-dark flex h-36 items-center my-2 bg-white justify-center border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600 w-[185px]">
              {!imageSrc ? (
                <span className="text-gray-500 dark:text-gray-400 ">
                  <svg
                    className="w-12 ml-4 h-6 text-gray-800 dark:text-white"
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
                  <span className="ml-[-10px] bottom-1 bg-gray dark:bg-dark">
                    Upload Document
                  </span>
                </span>
              ) : (
                <img
                  src={imageSrc}
                  alt="Uploadeding"
                  className="h-full w-full rounded-lg"
                />
              )}
              <input
                type="file"
                className="hidden"
                accept="image/png, image/jpeg, image/jpg"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>
      </div>
      <div className="col-span-12 mt-2 items-center">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="w-full max-w-screen-md xs:h-[550px] ">
            <DialogHeader>
              <DialogDescription>
                <Image
                  src={viewimage}
                  height={800}
                  width={400}
                  alt="image"
                  className="h-full w-full rounded-lg"
                />
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Bookingdata;
