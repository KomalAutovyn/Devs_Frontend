"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import DataTable from "@/components/Templates/reactTable";
import axios from "axios";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Acheckbox from "@/components/atoms/Checkbox";
import { FaUsers } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";
import { useRouter } from "next/navigation";
import AinputDate from "@/components/atoms/dateInput";
import { MdAccountCircle } from "react-icons/md";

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

export default function VoucherNew() {
  const Type = [
    { value: 0, label: "No" },
    { value: 1, label: "General Inventory" },
    { value: 2, label: "New Car Inventory" },
    { value: 3, label: "Used Car Inventory" },
  ];

  const Type2 = [
    { value: 0, label: "0" },
    { value: 1, label: "1" },
    { value: 2, label: "2" },
    { value: 3, label: "3" },
    { value: 4, label: "4" },
    { value: 5, label: "5" },
    { value: 6, label: "6" },
    { value: 7, label: "7" },
    { value: 8, label: "8" },
    { value: 9, label: "9" },
    { value: 10, label: "10" },
  ];

  const Type3 = [
    { value: 0, label: "Auto Generated" },
    { value: 1, label: "Manual" },
  ];

  const Type4 = [
    { value: 0, label: "Yes" },
    { value: 1, label: "No" },
  ];

  const Type5 = [
    { value: 0, label: "None" },
    { value: 1, label: "Extended Warranty" },
  ];

  const VoucherType = [
    { value: 1, label: " " },
    { value: 2, label: "Receipt" },
    { value: 3, label: "Payment" },
    { value: 4, label: "Journal" },
    { value: 5, label: "Contra" },
    { value: 6, label: "Debit Note(Against Purchase)" },
    { value: 7, label: "Credit Note(Against Sale)" },
    { value: 8, label: "Purchase/Expense" },
    { value: 9, label: "Sales/ Income" },
    { value: 10, label: "Debit Note(Against Sale)" },
    { value: 11, label: "Credit Note(Against Purchase)" },
    { value: 12, label: "Vechile Trf-Out" },
    { value: 13, label: "Vechile Trf-In" },
    { value: 14, label: "Journal Income/Expense" },
    { value: 15, label: "Memorandum Voucher" },
  ];

  const columns = [
    {
      Header: "Voucher Name",
      accessor: "Book_Name",
      width: 10,
      align: "left",
    },
    {
      Header: "Branch Name",
      accessor: "BranchName",
      width: 10,
      align: "left",
    },
  ];

  const user = useCurrentUser();

  const [isLoading, setIsLoading] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [branch, setbranch] = useState([]);
  const router = useRouter();

  const [formData, setFormData] = useState({
    Book_Type: null,
    Inv_Book: null,
    DMS_Book: null,
    Loc_Code: null,
    Init_No: null,
    Book_Sufix: null,
    Book_Prefix: null,
    DateFrom: null,
    DateUpto: null,
    GST_YN: null,
    TA_VCH: null,
    Higher_Val: null,
    Bank_Ledg: null,
    IsBankApi: null,
    Export_Type: 1,
    ServerId: 1,
    Doc_Head: null,
    Book_Name: null,
    Zero_Padding: null,
    Vch_Seq: null,
    GST_Impact: null,
    Book_Class: null,
    Exp_Date: null,
    Show_Sub: null,
    ValueForSave: false,
    ValueForUpdate: true,
  });

  const showdata = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/VoucherView`,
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
      // console.log(response.data,'jgf')
      setTabledata(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const SaveData = async () => {
    if (!formData?.Book_Type || !formData?.Book_Name) {
      showSideAlert("Voucher Type and Voucher Name must be Selected", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/SaveVoucher`,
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
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Voucher Saved successfully",
        });
        setFormData({
          Book_Type: null,
          Inv_Book: null,
          DMS_Book: null,
          Loc_Code: null,
          Init_No: null,
          Book_Sufix: null,
          Book_Prefix: null,
          DateFrom: null,
          DateUpto: null,
          GST_YN: null,
          TA_VCH: null,
          Higher_Val: null,
          Bank_Ledg: null,
          IsBankApi: null,
          Export_Type: 1,
          ServerId: 1,
          Doc_Head: null,
          Book_Name: null,
          Zero_Padding: null,
          Vch_Seq: null,
          GST_Impact: null,
          Book_Class: null,
          Exp_Date: null,
          Show_Sub: null,
          ValueForSave: false,
          ValueForUpdate: true,
        });
      } else if (response.status === 500) {
        Swal.fire({
          icon: "error",
          title: "Error Occuring",
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const UpdateData = async () => {
    if (!formData?.Book_Type || !formData?.Book_Name) {
      showSideAlert("Voucher Type and Voucher Name must be Selected", "info");
      return;
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/UpdateVoucher`,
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
      console.log(response, "response");
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Voucher Updated successfully",
        });
        setFormData({
          Book_Type: null,
          Inv_Book: null,
          DMS_Book: null,
          Loc_Code: null,
          Init_No: null,
          Book_Sufix: null,
          Book_Prefix: null,
          DateFrom: null,
          DateUpto: null,
          GST_YN: null,
          TA_VCH: null,
          Higher_Val: null,
          Bank_Ledg: null,
          IsBankApi: null,
          Export_Type: 1,
          ServerId: 1,
          Doc_Head: null,
          Book_Name: null,
          Zero_Padding: null,
          Vch_Seq: null,
          GST_Impact: null,
          Book_Class: null,
          Exp_Date: null,
          Show_Sub: null,
          ValueForSave: false,
          ValueForUpdate: true,
        });
      } else if (response.status === 500) {
        Swal.fire({
          icon: "error",
          title: "Error Occuring",
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const Branch = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/findMasters`,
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
      setbranch(response.data.AllBranches);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    showdata();
    Branch();
  }, []);

  const onDoubleClick = (row) => {
    setFormData({
      Book_Type: null,
      Inv_Book: null,
      DMS_Book: null,
      Loc_Code: null,
      Init_No: null,
      Book_Sufix: null,
      Book_Prefix: null,
      DateFrom: null,
      DateUpto: null,
      GST_YN: null,
      TA_VCH: null,
      Higher_Val: null,
      Bank_Ledg: null,
      IsBankApi: null,
      Export_Type: 1,
      ServerId: 1,
      Book_Name: null,
      Doc_Head: null,
      Zero_Padding: null,
      Vch_Seq: null,
      GST_Impact: null,
      Book_Class: null,
      Exp_Date: null,
      Show_Sub: null,
      ValueForSave: false,
      ValueForUpdate: true,
    });

    const InsertData1 = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/Accounts/FinVoucher`,
          {
            GUID: row.GUID,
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
          ...response.data.VouherData,
          Exp_Date: response.data.VouherData.Exp_Date?.split("T")[0],
          ValueForSave: true,
          ValueForUpdate: false,
        }));
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    InsertData1();
  };

  const handleInputChange = (name: string, value: string | number) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFormData = () => {
    setFormData({
      Book_Type: null,
      Inv_Book: null,
      DMS_Book: null,
      Loc_Code: null,
      Init_No: null,
      Book_Sufix: null,
      Book_Prefix: null,
      DateFrom: null,
      DateUpto: null,
      GST_YN: null,
      TA_VCH: null,
      Higher_Val: null,
      Bank_Ledg: null,
      IsBankApi: null,
      Export_Type: 1,
      ServerId: 1,
      Doc_Head: null,
      Book_Name: null,
      Zero_Padding: null,
      Vch_Seq: null,
      GST_Impact: null,
      Book_Class: null,
      Exp_Date: null,
      Show_Sub: null,
      ValueForSave: false,
      ValueForUpdate: true,
    });
  };

  return (
    <div className="w-full">
      <div className={`${isLoading ? "blur-[2px]" : ""}`}>
        <div className="shadow rounded-lg w-full md:w-full dark:bg-primary dark:bg-opacity-10">
          <div className="grid grid-cols-12 gap-4  ">
            <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
              <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <h1 className="flex items-center gap-2 font-bold text-pretty sm:text-sm md:text-lg lg:text-xl">
                    <MdAccountCircle size={24} className="text-blue-600" />
                    VOUCHER MASTER
                  </h1>
                  <div className="flex flex-wrap gap-x-2">
                    <Button
                      variant={"save"}
                      onClick={SaveData}
                      disabled={formData.ValueForSave}
                    >
                      Save
                    </Button>
                    <Button
                      variant={"update"}
                      disabled={formData.ValueForUpdate}
                      onClick={UpdateData}
                    >
                      Update
                    </Button>
                    <Button variant={"outline"} onClick={handleFormData}>
                      Refresh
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
              <div className="grid grid-cols-12 gap-2 p-4">
                <div className="lg:col-span-12 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Book_Name"
                    title="Voucher Name"
                    value={formData.Book_Name}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={VoucherType}
                    name="Book_Type"
                    title="Voucher Type"
                    selectedValue={formData.Book_Type}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type}
                    title="Inventory Book"
                    name="Inv_Book"
                    selectedValue={formData.Inv_Book?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-12 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={branch}
                    title="Br. Location"
                    name="Loc_Code"
                    selectedValue={formData.Loc_Code?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Init_No"
                    title="Vch. Start No"
                    value={formData.Init_No}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-2 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type2}
                    title="Leading Zero"
                    name="Zero_Padding"
                    selectedValue={formData.Zero_Padding?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Book_Prefix"
                    title="Vch. Prefix"
                    value={formData.Book_Prefix}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-4 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Book_Sufix"
                    title="Vch. Suffix"
                    value={formData.Book_Sufix}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-12 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Doc_Head"
                    title="Print Heading"
                    value={formData.Doc_Head}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type3}
                    title="Vch Sequence(Automatic/Manual)"
                    name="Vch_Seq"
                    selectedValue={formData.Vch_Seq?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type4}
                    title="Doc. Attachment"
                    name="GST_Impact"
                    selectedValue={formData.GST_Impact?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type5}
                    title="Vch Type(Extra Detail On Form)"
                    name="Book_Class"
                    selectedValue={formData.Book_Class?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type4}
                    title="GST Impact"
                    name="GST_YN"
                    selectedValue={formData.GST_YN?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type4}
                    title="DMS Book"
                    name="DMS_Book"
                    selectedValue={formData.DMS_Book?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type4}
                    title="TA Voucher"
                    name="TA_VCH"
                    selectedValue={formData.TA_VCH?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Higher_Val"
                    title="VCH Higher Value Limit"
                    value={formData.Higher_Val}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type4}
                    title="Bank API"
                    name="IsBankApi"
                    selectedValue={formData.IsBankApi?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <SelectSearch
                    options={Type}
                    title="Bank Ledger"
                    name="Bank_Ledg"
                    selectedValue={formData.Bank_Ledg?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12 mt-6 pl-5 font-bold">
                  <h2>ALLOW TRANSACTION:</h2>
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="DateFrom"
                    title="Date From"
                    value={formData.DateFrom}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="DateUpto"
                    title="Date To"
                    value={formData.DateUpto}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-3 md:col-span-6 col-span-12">
                  <Ainput
                    type="date"
                    name="Exp_Date"
                    title="A/C Expiry Date"
                    value={formData.Exp_Date}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-12 md:col-span-6 col-span-12 pt-3">
                  <Acheckbox
                    name="Show_Sub"
                    value={formData.Show_Sub}
                    handleInputChange={handleInputChange}
                    label="Show sub group also in ledger master"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
              <div className="justify-center  ">
                <Card className={cn("w-full")}>
                  <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 ">
                    <div className="flex items-center justify-start py-1">
                      <FaUsers size={34} className="" title="account" />
                      <MediumTitle text="VIEW VOUCHER" />
                    </div>
                  </div>
                  <CardContent className="grid grid-cols-12 gap-0 p-4 rounded-md pb-2 w-full">
                    <div className="col-span-12 xl:col-span-12 md:col-span-12 ">
                      <DataTable
                        columns={columns}
                        data={tabledata}
                        setsellectedrowdata={setsellectedrowdata}
                        selectValue={"GUID"}
                        showRejectButton={true}
                        onRowDoubleClick={onDoubleClick}
                        filterPosition="FilterData"
                        numericFilterColumns={[]}
                      />
                    </div>
                    {/* <div className="py-24"></div> */}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
