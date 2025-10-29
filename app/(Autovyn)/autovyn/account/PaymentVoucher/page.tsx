"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";
import Swal from "sweetalert2";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import ATextArea from "@/components/atoms/textArea";
import { useToast } from "@/components/ui/use-toast";
import FileViewer from "@/components/atoms/Fileviewer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import Eselect from "@/components/atoms/Eselect";
import { useSearchParams, useRouter } from "next/navigation";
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

export default function PaymentVoucher() {
  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month: string | number = today.getMonth() + 1;
    let day: string | number = today.getDate();

    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;

    return `${year}-${month}-${day}`; // ✅ format: YYYY-MM-DD
  }

  const user = useCurrentUser();

  const [isLoading, setIsLoading] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const { toast } = useToast();
  const [BankAcOption, setBankAcOption] = useState([]);
  const [PartyNameOption, setPartyNameOption] = useState([]);
  const [BookOption, setBookOption] = useState([]);
  const [PymtOption, setPymtOption] = useState([]);
  const [DeptOption, setDeptOption] = useState([]);
  const [subPymtOption, setsubPymtOption] = useState([]);
  const [newLedgCode, setNewLedgCode] = useState(null);
  const [VoucherImgData, setVoucherImgData] = useState([]);
  const [CheqImgData, setCheqImgData] = useState([]);

  const [isEditMode, setIsEditMode] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const Acnt_id = searchParams.get("ACNTID");

  const [formData, setFormData] = useState({
    Voucher_No: null,
    Voucher_Date: getCurrentDate() || null,
    Book_Type: null,
    Bank_Ac: null,
    Party_Name: null,
    Paymt_Type: null,
    Paymt_Sub_Type: null,
    Department: null,
    Amount: null,
    Narration: null,
    Doc_Attach: null,
    Doc_Attach_1: null,
    Doc_Attach_2: null,
    Doc_Attach_3: null,
    newPartyData: {
      new_party_name: null,
      new_ledg_code: null,
      new_bank_name: null,
      new_party_ph1: null,
      new_ac_no: null,
      Cnf_new_ac_no: null,
      new_ifsc_code: null,
      Chq_Attach: null,
    },
  });

  const AddNewLedgData = async () => {
    if (!formData?.newPartyData?.new_party_name) {
      toast({
        title: "Please Enter Party Name",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.newPartyData?.new_bank_name) {
      toast({
        title: "Please Enter Bank Name",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.newPartyData?.new_ifsc_code) {
      toast({
        title: "Please Enter Bank IFSC Code",
        variant: "destructive",
      });
      return;
    }

    const accNo = formData?.newPartyData?.new_ac_no?.toString() || "";

    const cnfAccNo = formData?.newPartyData?.Cnf_new_ac_no?.toString() || "";
    console.log(
      accNo.length,
      "accNo.length",
      cnfAccNo.length,
      "cnfAccNo.length "
    );
    if (accNo.length < 10 || cnfAccNo.length < 10) {
      toast({
        title: "Account numbers must be at least 10 digits long.",
        variant: "destructive",
      });
      return;
    }
    if (accNo != cnfAccNo) {
      toast({
        title: "Account No and Confirm Account No do not match.",
        variant: "destructive",
      });
      return;
    }
    // setIsClicked(true); // show spinner
    console.log(user, "useruseruseruseruser");
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/AddNewLedgData`,
        {
          ...formData.newPartyData,
          Created_By: user?.name,
          Loc_code: user?.branch,
          CheqImgData,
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
          title: " Saved successfully",
        });
        setFormData((prev) => ({
          ...prev,
          newPartyData: {
            new_party_name: null,
            new_ledg_code: null,
            new_bank_name: null,
            new_party_ph1: null,
            new_ac_no: null,
            Cnf_new_ac_no: null,
            new_ifsc_code: null,
            Chq_Attach: null,
          },
        }));
        FetchDropdownData();
        setIsDialogOpen1(false);
      } else if (response.status === 500) {
        Swal.fire({
          icon: "error",
          title: "Error Occuring",
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error?.message);
      toast({
        title: `${error?.message} || "Error Occuring"`,
        variant: "destructive",
      });
    }
  };

  const AddVoucherData = async () => {
    if (!formData?.Book_Type) {
      toast({
        title: "Please Select Book",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Bank_Ac) {
      toast({
        title: "Please Select Bank Ac",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Party_Name) {
      toast({
        title: "Please Select Party Name",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Paymt_Type) {
      toast({
        title: "Please Select Payment Type ",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Paymt_Sub_Type) {
      toast({
        title: "Please Select Sub Payment Type ",
        variant: "destructive",
      });
      return;
    }

    if (!formData?.Department) {
      toast({
        title: "Please Select Department Type ",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Amount) {
      toast({
        title: "Please Enter Amount ",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/AddVoucherDtl`,
        {
          ...formData,
          Created_By: user?.name,
          Loc_code: user?.branch,
          VoucherImgData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "responseqqqq");
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Voucher Saved successfully",
        });
        setFormData({
          Voucher_No: null,
          Voucher_Date: null,
          Book_Type: null,
          Bank_Ac: null,
          Party_Name: null,
          Paymt_Type: null,
          Paymt_Sub_Type: null,
          Department: null,
          Amount: null,
          Narration: null,
          Doc_Attach: null,
          newPartyData: {
            new_party_name: null,
            new_ledg_code: null,
            new_bank_name: null,
            new_party_ph1: null,
            new_ac_no: null,
            Cnf_new_ac_no: null,
            new_ifsc_code: null,
            Chq_Attach: null,
          },
        });
        FetchDropdownData();
      } else if (response.status === 500) {
        Swal.fire({
          icon: "error",
          title: "Error Occuring",
        });
      }
    } catch (error) {
      toast({
        title: `${error?.message} || "Error Occuring"`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  const FetchDropdownData = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/getDropDownData`,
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
      console.log(response, "responsejjjjjj");
      const data = response.data.data;
      const formatted = data.Book_Name.map((item) => ({
        label: item.label,
        value: String(item.value), // ensures string
      }));
      setBookOption(formatted);
      const formatted1 = data.Bank_Ac.map((item) => ({
        label: item.label,
        value: String(item.value), // ensures string
      }));
      setBankAcOption(formatted1);
      setDeptOption(data.DepartMent);
      const formatted2 = data.Party_Name.map((item) => ({
        label: item.label,
        value: String(item.value), // ensures string
      }));
      setPartyNameOption(formatted2);
      setPymtOption(data.Pymt_Mode);
      console.log(
        data.Max_Ledg_code[0].maxLedgCode,
        "data.Max_Ledg_code[0].maxLedgCode"
      );
      console.log(
        data.max_voucher_no[0].max_voucher_no,
        "data.max_voucher_no[0].maxLedgCode"
      );

      setNewLedgCode(data.Max_Ledg_code[0].maxLedgCode);
      setFormData((prevData) => ({
        ...prevData,
        // Voucher_No: data.max_voucher_no[0]?.max_voucher_no,
        newPartyData: {
          ...prevData.newPartyData,
          new_ledg_code: data.Max_Ledg_code[0].maxLedgCode,
        },
      }));

      if (!Acnt_id) {
        setFormData((prev) => ({
          ...prev,
          Voucher_No: data.max_voucher_no[0]?.max_voucher_no,
        }));
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    FetchDropdownData();
  }, []);

  const handleInputChange = (name: string, value: string | number) => {
    // Fields that belong to newPartyData
    const newPartyFields = [
      "new_party_name",
      "new_ledg_code",
      "new_party_ph1",
      "new_bank_name",
      "new_ac_no",
      "Cnf_new_ac_no",
      "new_ifsc_code",
      "Chq_Attach",
      "Ledg_code", // You used Ledg_code directly but it's actually new_ledg_code?
    ];

    if (newPartyFields.includes(name)) {
      setFormData((prevData) => ({
        ...prevData,
        newPartyData: {
          ...prevData.newPartyData,
          [name]: value,
        },
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };
  const [dialogMode, setDialogMode] = useState<"create" | "view">("create");

  const handleclick = async (Party_Name = null) => {
    console.log(Party_Name, "partyName");
    if (Party_Name) {
      setDialogMode("view"); // set to view mode
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/getPartyDatabyLedgCode`,
        {
          multi_loc: user?.branch,
          Ledg_Code: Party_Name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      const data = response.data.Result[0];
      const ImagePath = response?.data?.imgPath?.Chq_Attach;
      console.log(data?.Chq_Attach, "data.Chq_Attach");
      console.log(response.data.imgPath, "data.imagepath");
      setFormData((prevData) => ({
        ...prevData,
        newPartyData: {
          ...prevData.newPartyData,
          new_party_name: data.partyName,
          new_party_ph1: data.partyMobNo,
          new_ledg_code: data.ledgCode,
          new_bank_name: data.BankName,
          new_ac_no: data.partyAcNo,
          Cnf_new_ac_no: data.partyAcNo,
          new_ifsc_code: data.partyIfscCode,
          Chq_Attach: ImagePath,
        },
      }));
    } else {
      // Create Mode
      setDialogMode("create");
      // Optionally reset the form
      setFormData((prevData) => ({
        ...prevData,
        newPartyData: {
          new_ledg_code: newLedgCode,
          new_party_name: "",
          new_party_ph1: "",
          new_bank_name: "",
          new_ac_no: "",
          Cnf_new_ac_no: "",
          new_ifsc_code: "",
          Chq_Attach: "",
        },
      }));
      setCheqImgData([]);
    }

    setIsDialogOpen1(true);
  };

  const handleFileChange = async (event: any, arrayKey: any) => {
    const file = event.target.files[0];
    if (file) {
      await updateDataImage(file, arrayKey);
    }
  };

  const updateDataImage = async (file: any, arrayKey: any) => {
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData2 = new FormData();
      formData2.append("name", user?.name);
      formData2.append("Chq_Attach", file);
      formData2.append("Doc_Type", "CHQ");

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/uploadedImage`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );
      setCheqImgData(result?.data);
      setFormData((prevData) => ({
        ...prevData,
        newPartyData: {
          ...prevData.newPartyData,
          Chq_Attach: result.data[0].path,
        },
      }));

      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message || "Upload failed"}`,
        variant: "destructive",
      });
      console.error("Error uploading image:", error);
    }
  };

  /// new code

  const handleFileChange1 = async (event: any, arrayKey: any) => {
    const file = event.target.files[0];
    if (file) {
      await updateDataImage1(file, arrayKey);
    }
  };
  const updateDataImage1 = async (file: any, arrayKey: any) => {
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData2 = new FormData();
      formData2.append("name", user?.name);
      formData2.append("Doc_Attach", file);
      formData2.append("Doc_Type", "VOUCHER");

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/uploadedImage`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );

      setVoucherImgData((prev) => [...prev, ...result.data]);

      // Dynamically update the correct field
      setFormData((prevData) => ({
        ...prevData,
        [arrayKey]: result.data[0].path,
      }));

      // setVoucherImgData(result.data)
      // setFormData((prevData) => ({
      //     ...prevData,
      //     Doc_Attach: result.data[0].path,
      // }));

      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message || "Upload failed"}`,
        variant: "destructive",
      });
      console.error("Error uploading image:", error);
    }
  };

  useEffect(() => {
    if (formData?.Paymt_Type) {
      FetchSubPymntType();
    }
  }, [formData?.Paymt_Type]);

  const FetchSubPymntType = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/getSubPaymType`,
        {
          Paymt_Type: `${formData?.Paymt_Type}`,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "FetchSubPymntType");
      setsubPymtOption(result.data.Result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handlePriceBlur = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = parseFloat(value).toFixed(2);
    handleInputChange(name, formattedValue);
  };

  const handleRefreshPartyName = async () => {
    setFormData((prev) => ({
      ...prev,
      Party_Name: "", // Optionally clear selection
    }));
  };

  // update data

  const UpdateLedgData = async () => {
    if (!formData?.newPartyData?.new_party_name) {
      toast({
        title: "Please Enter Party Name",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.newPartyData?.new_bank_name) {
      toast({
        title: "Please Enter Bank Name",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.newPartyData?.new_ifsc_code) {
      toast({
        title: "Please Enter Bank IFSC Code",
        variant: "destructive",
      });
      return;
    }

    const accNo = formData?.newPartyData?.new_ac_no?.toString() || "";

    const cnfAccNo = formData?.newPartyData?.Cnf_new_ac_no?.toString() || "";
    console.log(
      accNo.length,
      "accNo.length",
      cnfAccNo.length,
      "cnfAccNo.length "
    );
    if (accNo.length < 10 || cnfAccNo.length < 10) {
      toast({
        title: "Account numbers must be at least 10 digits long.",
        variant: "destructive",
      });
      return;
    }
    if (accNo != cnfAccNo) {
      toast({
        title: "Account No and Confirm Account No do not match.",
        variant: "destructive",
      });
      return;
    }
    // setIsClicked(true); // show spinner
    console.log(user, "useruseruseruseruser");
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/UpdateLedgData`,
        {
          ...formData.newPartyData,
          Created_By: user?.name,
          Loc_code: user?.branch,
          CheqImgData,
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
          title: " Saved successfully",
        });
        setFormData((prev) => ({
          ...prev,
          newPartyData: {
            new_party_name: null,
            new_ledg_code: null,
            new_bank_name: null,
            new_party_ph1: null,
            new_ac_no: null,
            Cnf_new_ac_no: null,
            new_ifsc_code: null,
            Chq_Attach: null,
          },
        }));

        // FetchDropdownData();
        setIsDialogOpen1(false);
      } else if (response.status === 500) {
        Swal.fire({
          icon: "error",
          title: "Error Occuring",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Error Occuring ",
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (!isDialogOpen1) {
      setIsEditMode(false);
    }
  }, [isDialogOpen1]);

  /// fetch exixting Voucher Data
  const FetchDatabyAcntId = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/VoucherViewRowDlt`,
        {
          Loc_code: user?.branch,
          Acnt_id: Acnt_id || null,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data);
      const res = result.data?.Result[0];
      console.log(result.data?.Result);
      if (!res) return;

      // Map the response to formData
      setFormData((prev) => ({
        ...prev,
        Voucher_No: res?.Acnt_No || null,
        Voucher_Date: res?.acnt_date?.split("T")[0] || null,
        Book_Type: res?.book_code || null,
        Bank_Ac: res?.ledg_Ac || null,
        Party_Name: res?.Party_Code || null,
        Paymt_Type: res?.Pymt_type || null,
        Paymt_Sub_Type: res?.Pymt_Type1 || null,
        Department: res?.Department || null,
        Amount: res?.post_amt || null,
        Narration: res?.ledg_narr || null,
        Doc_Attach: res?.Doc_Attach?.[0]?.path || null,
        Doc_Attach_1: res?.Doc_Attach?.[1]?.path || null,
        Doc_Attach_2: res?.Doc_Attach?.[2]?.path || null,
        Doc_Attach_3: res?.Doc_Attach?.[3]?.path || null,
      }));

      // Also store image paths if needed for preview
      if (res?.Doc_Attach?.length) {
        setVoucherImgData(res?.Doc_Attach);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    if (Acnt_id) {
      FetchDatabyAcntId();
    }
  }, [Acnt_id]);

  const handleBack = () => {
    history.back();
  };

  const handleUpdateVoucher = async () => {
    if (!formData?.Book_Type) {
      toast({
        title: "Please Select Book",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Bank_Ac) {
      toast({
        title: "Please Select Bank Ac",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Party_Name) {
      toast({
        title: "Please Select Party Name",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Paymt_Type) {
      toast({
        title: "Please Select Payment Type ",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Paymt_Sub_Type) {
      toast({
        title: "Please Select Sub Payment Type ",
        variant: "destructive",
      });
      return;
    }

    if (!formData?.Department) {
      toast({
        title: "Please Select Department Type ",
        variant: "destructive",
      });
      return;
    }
    if (!formData?.Amount) {
      toast({
        title: "Please Enter Amount ",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Accounts/updateVoucherData`,
        {
          ...formData,
          Created_By: user?.name,
          Loc_code: user?.branch,
          VoucherImgData,
          Acnt_id,
          Mod_User: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "updateVoucherDataeeeeeeeeeeeeeee");
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Voucher Update successfully",
        });
        setFormData({
          Voucher_No: null,
          Voucher_Date: null,
          Book_Type: null,
          Bank_Ac: null,
          Party_Name: null,
          Paymt_Type: null,
          Paymt_Sub_Type: null,
          Department: null,
          Amount: null,
          Narration: null,
          Doc_Attach: null,
          newPartyData: {
            new_party_name: null,
            new_ledg_code: null,
            new_bank_name: null,
            new_party_ph1: null,
            new_ac_no: null,
            Cnf_new_ac_no: null,
            new_ifsc_code: null,
            Chq_Attach: null,
          },
        });

        router.push("/autovyn/account/PaymentVoucherView");
      } else if (response.status === 500) {
        Swal.fire({
          icon: "error",
          title: "Error Occuring",
        });
      }
    } catch (error) {
      toast({
        title: `${error?.message} || "Error Occuring"`,
        variant: "destructive",
      });
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="w-full">
      <div className={`${isLoading ? "blur-[2px]" : ""}`}>
        <div className="shadow rounded-lg w-full md:w-full dark:bg-primary dark:bg-opacity-10">
          <div className="grid grid-cols-12 gap-4  ">
            <div className="lg:col-span-6 shadow rounded-lg mt-4 dark:bg-primary dark:bg-opacity-10 md:col-span-12 col-span-12">
              <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1">
                <div className="flex flex-col sm:flex-row items-center justify-between py-1">
                  <h1 className="flex items-center font-bold text-pretty sm:text-sm md:text-lg lg:text-xl gap-2">
                    <MdAccountCircle size={24} className="text-blue-600" />
                    PAYMENT REQUEST
                  </h1>

                  <div className="flex flex-wrap gap-x-2">
                    <Button
                      variant={"save"}
                      onClick={AddVoucherData}
                      disabled={!!Acnt_id}
                    >
                      Save
                    </Button>

                    <Button
                      variant={"update"}
                      onClick={handleUpdateVoucher}
                      disabled={!Acnt_id}
                    >
                      Update
                    </Button>

                    <Button variant={"print"} onClick={handleBack}>
                      Back
                    </Button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-2 p-4">
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Ainput
                    type="text"
                    name="Voucher_No"
                    title="Voucher No"
                    value={formData.Voucher_No ?? ""}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Ainput
                    type="Date"
                    name="Voucher_Date"
                    title="Voucher Date"
                    value={formData.Voucher_Date || getCurrentDate()}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Eselect
                    h={9}
                    option={BookOption}
                    name="Book_Type"
                    title="Book"
                    initialValue={formData.Book_Type?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Eselect
                    h={9}
                    option={BankAcOption}
                    title="Bank Ac"
                    name="Bank_Ac"
                    initialValue={formData.Bank_Ac?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>

                {/* <div className="lg:col-span-6 md:col-span-6 col-span-12">

                                    <Eselect
                                        h={9}
                                        option={PartyNameOption}
                                        title="Party Name"
                                        name="Party_Name"
                                        initialValue={formData.Party_Name?.toString()}
                                        handleInputChange={handleInputChange}
                                    />
                                </div> */}
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  {/* <div className="flex items-end space-x-2"> */}
                  <div className="flex items-center space-x-2">
                    <div className="flex-grow mb-1">
                      <Eselect
                        h={9}
                        option={PartyNameOption}
                        title="Party Name"
                        name="Party_Name"
                        initialValue={formData.Party_Name?.toString()}
                        handleInputChange={handleInputChange}
                      />
                    </div>
                    <Button
                      variant={"print"}
                      onClick={() => handleRefreshPartyName()}
                      className="mt-6"
                    >
                      ⟳
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12 flax justify-center gap-x-3">
                  <div className="grid grid-cols-12 gap-x-3 mt-6">
                    <div className="col-span-12 md:col-span-6">
                      <Button
                        variant={"update"}
                        className=" w-full"
                        onClick={() => handleclick()}
                        disabled={formData.Party_Name}
                      >
                        Create
                      </Button>
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <Button
                        variant={"save"}
                        className=" w-full"
                        onClick={() => handleclick(formData.Party_Name)}
                        disabled={!formData.Party_Name}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Eselect
                    h={9}
                    option={PymtOption}
                    title="Payment Type"
                    name="Paymt_Type"
                    initialValue={formData.Paymt_Type?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Eselect
                    h={9}
                    option={subPymtOption}
                    title="Sub Payment Type"
                    name="Paymt_Sub_Type"
                    initialValue={formData.Paymt_Sub_Type?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Eselect
                    h={9}
                    option={DeptOption}
                    title="Department"
                    name="Department"
                    initialValue={formData.Department?.toString()}
                    handleInputChange={handleInputChange}
                  />
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Ainput
                    type="number"
                    name="Amount"
                    title="Amount"
                    className="text-right"
                    value={formData.Amount}
                    // value={Number(formData?.Amount || 0).toFixed(2)}
                    handleInputChange={handleInputChange}
                    onBlur={handlePriceBlur}
                  />
                </div>
                <div className="lg:col-span-12 md:col-span-6 col-span-12">
                  <ATextArea
                    title={"Narration"}
                    name={"Narration"}
                    value={formData.Narration}
                    rows={3}
                    className={"shadow-md ring-1"}
                    handleInputChange={handleInputChange}
                    onKeyDown={""}
                  />
                </div>

                {/* 
                                <div className="col-span-12 md:col-span-6 dark:bg-primary w-full h-44 dark:bg-opacity-10 bg-white rounded-lg shadow">
                                    <label className="flex w-full h-28 sm:h-40 md:h-44 lg:h-56 xl:h-44 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                                        {formData?.Doc_Attach ? (
                                            <Image
                                                width={80}
                                                height={80}
                                                src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Doc_Attach}`}
                                                alt="Uploaded"
                                                className="w-full h-full object-contain rounded-lg"
                                            />
                                        ) : (
                                            <span className="text-gray-500 dark:text-gray-400 flex flex-col items-center">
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
                                                <span className="text-sm mt-1">Upload Document Image or PDF</span>
                                            </span>
                                        )}
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/png, image/jpeg, image/jpg, application/pdf, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, .xlsx"
                                            onChange={(event) =>
                                                handleFileChange1(event, "Doc_Attach")
                                            }
                                        // disabled={["2", "5", "1", "7"].includes(formData1.Enq_Stat)}
                                        />
                                    </label>

                                    {formData?.Doc_Attach && (
                                        <div className="mt-2">

                                            {formData?.Doc_Attach?.endsWith('.pdf') ? (
                                                <FileViewer
                                                    fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Doc_Attach}`}
                                                    celldata={<span className="font-medium text-primary dark:text-primary capitalize hover:underline">View PDF</span>}
                                                />
                                            ) : (
                                                <FileViewer
                                                    fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.Doc_Attach}`}
                                                    celldata={<span className="font-medium text-primary dark:text-primary capitalize hover:underline">View Document Image</span>}
                                                />
                                            )
                                            }
                                        </div>
                                    )}
                                </div> */}

                {[
                  "Doc_Attach",
                  "Doc_Attach_1",
                  "Doc_Attach_2",
                  "Doc_Attach_3",
                ].map((key) => (
                  <div
                    key={key}
                    className="col-span-12 md:col-span-6 dark:bg-primary w-full h-44 dark:bg-opacity-10 bg-white rounded-lg shadow my-4"
                  >
                    <label className="flex w-full h-28 sm:h-40 md:h-44 lg:h-56 xl:h-44 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                      {formData?.[key] ? (
                        formData?.[key]?.endsWith(".pdf") ? (
                          <iframe
                            src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.[key]}`}
                            className="w-full h-full rounded-lg"
                            title={`PDF Preview - ${key}`}
                          ></iframe>
                        ) : formData?.[key]?.endsWith(".xlsx") ? (
                          <div className="flex flex-col items-center justify-center text-center p-4">
                            <span className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                              Excel file cannot be previewed
                            </span>
                            <a
                              href={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.[key]}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary underline"
                              download
                            >
                              Download Excel File
                            </a>
                          </div>
                        ) : (
                          <Image
                            width={80}
                            height={80}
                            src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.[key]}`}
                            alt="Uploaded"
                            className="w-full h-full object-contain rounded-lg"
                          />
                        )
                      ) : (
                        <span className="text-gray-500 dark:text-gray-400 flex flex-col items-center">
                          <svg
                            className="w-6 h-6 text-gray-800 dark:text-white"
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
                          <span className="text-sm mt-1">
                            Upload Document Image or PDF
                          </span>
                        </span>
                      )}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/png, image/jpeg, image/jpg, application/pdf, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, .xlsx"
                        onChange={(event) => handleFileChange1(event, key)}
                      />
                    </label>

                    {formData?.[key] && (
                      <div className="mt-2">
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.[key]}`}
                          celldata={
                            <span className="font-medium text-primary dark:text-primary capitalize hover:underline">
                              View Document
                            </span>
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        <DialogContent className="w-full max-w-screen-xl  lg:h-[640px] md:h-[640px]  -mt-9 ">
          <DialogHeader>
            <div></div>
            <DialogTitle className="mt-2 ml-3 flex">
              {dialogMode === "view"
                ? "View Autovyn Ledg Data"
                : "Create Autovyn Ledg Data"}
            </DialogTitle>

            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div
                className="p-2"
                style={{ maxHeight: "600px", overflowY: "scroll" }}
              >
                <div className="grid grid-cols-12 gap-3">
                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      name="new_ledg_code"
                      title="Ledg Code"
                      value={formData?.newPartyData?.new_ledg_code ?? ""}
                      handleInputChange={handleInputChange}
                      type="text"
                      disabled // disable in view mode
                    />
                  </div>

                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      type="text"
                      name="new_party_name"
                      title="Party Name"
                      value={formData?.newPartyData?.new_party_name}
                      handleInputChange={handleInputChange}
                      disabled={dialogMode === "view" && !isEditMode} //  disable in view mode
                    />
                  </div>
                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      type="text"
                      name="new_party_ph1"
                      title="Mobile Number"
                      value={formData?.newPartyData?.new_party_ph1}
                      handleInputChange={handleInputChange}
                      disabled={dialogMode === "view" && !isEditMode} //  disable in view mode
                    />
                  </div>

                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      type="text"
                      name="new_bank_name"
                      title="Bank Name"
                      value={formData?.newPartyData?.new_bank_name}
                      handleInputChange={handleInputChange}
                      disabled={dialogMode === "view" && !isEditMode} //  disable in view mode
                    />
                  </div>

                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      title="Account No."
                      type="password"
                      name="new_ac_no"
                      value={formData?.newPartyData?.new_ac_no?.toString()}
                      handleInputChange={handleInputChange}
                      onCopy={(e) => e.preventDefault()}
                      onPaste={(e) => e.preventDefault()}
                      onCut={(e) => e.preventDefault()} // optional
                      disabled={dialogMode === "view" && !isEditMode} // disable in view mode
                    />
                  </div>
                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      title="Confirm Account No."
                      type="number"
                      name="Cnf_new_ac_no"
                      value={formData?.newPartyData?.Cnf_new_ac_no}
                      handleInputChange={handleInputChange}
                      onCopy={(e) => e.preventDefault()}
                      onPaste={(e) => e.preventDefault()}
                      onCut={(e) => e.preventDefault()} // optional
                      onKeyDown={(e) => {
                        if (e.key === "Tab") {
                          if (
                            formData?.newPartyData?.new_ac_no &&
                            formData?.newPartyData?.Cnf_new_ac_no &&
                            formData?.newPartyData?.new_ac_no !==
                              formData?.newPartyData?.Cnf_new_ac_no
                          ) {
                            e.preventDefault();
                            showSideAlert(
                              "Account No is Not Matched with Confirm Account No.",
                              "info"
                            );
                          }
                        }
                      }}
                      disabled={dialogMode === "view" && !isEditMode} // disable in view mode
                    />
                  </div>

                  <div className="lg:col-span-6 md:col-span-6 col-span-12">
                    <Ainput
                      type="text"
                      name="new_ifsc_code"
                      title="IFSC Code"
                      value={formData.newPartyData?.new_ifsc_code}
                      handleInputChange={handleInputChange}
                      disabled={dialogMode === "view" && !isEditMode} //  disable in view mode
                    />
                  </div>

                  <div className="dark:bg-primary w-full h-42 dark:bg-opacity-10 bg-white rounded-lg shadow mt-5 col-span-12">
                    <label className="flex w-full h-28 sm:h-40 md:h-42 lg:h-56 xl:h-44 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                      {formData?.newPartyData?.Chq_Attach ? (
                        <Image
                          width={80}
                          height={80}
                          src={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.newPartyData?.Chq_Attach}`}
                          alt="Uploaded"
                          className="w-full h-full object-contain rounded-lg"
                        />
                      ) : (
                        <span className="text-gray-500 dark:text-gray-400 flex flex-col items-center">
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
                          <span className="text-sm mt-1">
                            Upload Cheque Image
                          </span>
                        </span>
                      )}
                      <input
                        type="file"
                        className="hidden"
                        accept="image/png, image/jpeg, image/jpg"
                        onChange={(event) =>
                          handleFileChange(event, "Chq_Attach")
                        }
                        disabled={dialogMode === "view" && !isEditMode}
                        // disabled={["2", "5", "1", "7"].includes(formData1.Enq_Stat)}
                      />
                    </label>

                    {formData?.newPartyData?.Chq_Attach && (
                      <div className="mt-2">
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData?.newPartyData?.Chq_Attach}`}
                        />
                      </div>
                    )}
                  </div>

                  <div className="col-span-5"></div>
                  {dialogMode === "create" && (
                    <div className="col-span-2 flex justify-center mt-2">
                      <Button
                        variant={"save"}
                        onClick={AddNewLedgData}
                        className="w-full"
                      >
                        Save
                      </Button>
                    </div>
                  )}

                  {dialogMode === "view" && isEditMode && (
                    <div className="col-span-2 flex justify-center mt-2">
                      <Button
                        variant={"save"}
                        onClick={UpdateLedgData}
                        className="w-full"
                      >
                        Update
                      </Button>
                    </div>
                  )}

                  {dialogMode === "view" && !isEditMode && (
                    <Button
                      onClick={() => setIsEditMode(true)}
                      title="Edit"
                      variant={"update"}
                      className="w-full"
                    >
                      ✏️ Edit
                    </Button>
                  )}

                  {dialogMode === "view" && isEditMode && (
                    <div className="col-span-2 flex justify-center mt-2">
                      <Button
                        variant={"print"}
                        onClick={() => setIsEditMode(false)}
                        className="w-full"
                      >
                        Cancel
                      </Button>
                    </div>
                  )}

                  <div className="col-span-5"></div>
                  <HashloaderComponent isLoading={isClicked} />
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
