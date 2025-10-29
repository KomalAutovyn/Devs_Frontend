"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import Eselect from "@/components/atoms/Eselect";
import ATextArea from "@/components/atoms/textArea";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FaCheckCircle, FaSpinner, FaTimesCircle } from "react-icons/fa";
import CheckBoxDesign from "@/components/atoms/CheckBoxDesigned";
import Fselect from "@/components/atoms/Fselectuser";
import { ConfirmDialog } from "@/components/ui/confirmationDialog";
import { handlemulti } from "@/components/Navbar";
import { useSession } from "next-auth/react";
import HashloaderComponent from "@/components/Templates/hashloader";
import { RiBankFill } from "react-icons/ri";
// import saveToExcel from "./savetifile";

interface Voucher {
  acnt_id: string;
  from_name: string;
  to_name: string;
  Post_Amt: number;
  STATUS: "CIB PENDING" | "SUCCESS"; // Assuming predefined statuses
}

interface CardListProps {
  data: Voucher[];
}
const CardList: React.FC<CardListProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-white dark:bg-dark shadow-md rounded-lg p-6 border border-gray-200"
        >
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Voucher Acnt ID:{" "}
            <span className="text-gray-900">{item.acnt_id}</span>
          </h2>
          <p className="text-sm text-gray-600 mb-1">
            <strong>From:</strong> {item.from_name}
          </p>
          <p className="text-sm text-gray-600 mb-1">
            <strong>To:</strong> {item.to_name}
          </p>
          <p className="text-sm text-gray-600 mb-3">
            <strong>Amount:</strong> ₹{item.Post_Amt}
          </p>
          <p
            className={`text-sm font-bold px-3 py-1 rounded-full ${
              item.STATUS === "SUCCESS"
                ? "bg-green text-green"
                : "bg-exit text-exit bg-opacity-10"
            }`}
          >
            {item.STATUS}
          </p>
        </div>
      ))}
    </div>
  );
};
function MainTemplate({
  typeOfPayment,
  pageHeading,
}: {
  typeOfPayment: string;
  pageHeading: string;
}) {
  const user = useCurrentUser();
  const { data: session, update } = useSession();
  const multibranch = async (branch, multi) => {
    await update({
      ...session,
      user: {
        ...session?.user,
        multi: branch,
        branch: multi,
      },
    });
  };

  const handlemulti = () => {
    multibranch(user.branch, user.multi);
    setConfirmOpen(false);
  };
  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "bottom-end",
      showConfirmButton: false,
      timer: 5000,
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
  interface formDatainterface {
    Template: string | null;
    SaveTemp: boolean;
    selectedTemplates: string | null;
    BookName: string | null;
    VoucherNo: string | null;
    Voucher_Date: string | null;
    Transfer_From: string | null;
    Transfer_To: string | null;
    Transfer_Bal: string | null;
    Transfer_Amount: number;
    Trans_Amt1: number;
    Transfer_To1: string | null;
    Trans_Acc1: string | null;
    Trans_IFSC1: string | null;
    Trans_Amt2: number;
    Transfer_To2: string | null;
    Trans_Acc2: string | null;
    Trans_IFSC2: string | null;
    Trans_Amt3: number;
    Transfer_To3: string | null;
    Trans_Acc3: string | null;
    Trans_IFSC3: string | null;
    Trans_Amt4: number;
    Transfer_To4: string | null;
    Trans_Acc4: string | null;
    Trans_IFSC4: string | null;
    Remark: string | null;
    DisableTransferFrom: boolean;
  }

  interface AuthInterface {
    OtpVerified: any;
    User_Level: number | null;
    User_Name: string;
    Mobile_No: string;
    Multi_Loc: string;
    User_Code: string | null;
    ABCD: string | number | null;
    Is_Admin: string | number | null;
    Show_Statement: number | null;
    Show_Balance: number | null;
  }
  const Router = useRouter();
  const [Auth, setAuth] = useState<AuthInterface>({
    OtpVerified: null,
    User_Level: null,
    User_Name: "",
    Mobile_No: "",
    Multi_Loc: "",
    User_Code: null,
    ABCD: null,
    Is_Admin: null,
    Show_Statement: null,
    Show_Balance: null,
  });
  const baseUrl = process.env.NEXT_PUBLIC_URL_BANK;

  const [TransferFrom, setTransferFrom] = useState<
    [{ value: string; label: string; ACCOUNTNO: string }] | []
  >([]);
  const [Pendingtxn, setPendingtxn] = useState([]);
  const [TransferTo1, setTransferTo1] = useState<
    [{ value: string; label: string; Ifsc_Code1: string; Ac_No1: string }] | []
  >([]);
  const [Templates, setTemplates] = useState<
    [{ value: string; label: string; Ifsc_Code1: string; Ac_No1: string }] | []
  >([]);
  const [isProcessingBalance, setisProcessingBalance] = useState(false); // Track processing state
  const [responses, setResponses] = useState<
    [{ message: string; status: string; name: string }] | []
  >([]); // Store responses from the server
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal open state
  const [isProcessing, setIsProcessing] = useState(false); // Track processing state
  const [isDialogOpenOtppayment, setIsDialogOpenOtpPayment] = useState(false);
  const [isSaveTemp, setisSaveTemp] = useState(false);
  const [SaveTempLoading, setSaveTempLoading] = useState(false);
  const [MustOpenPayment, setMustOpenPayment] = useState(false);
  const [MustOpenApprove, setMustOpenApprove] = useState(false);
  const [amountInWords, setAmountInWords] = useState<string>("");
  const [Otp, setOtp] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormdata] = useState<formDatainterface>({
    Template: "",
    selectedTemplates: "",
    SaveTemp: false,
    BookName: null,
    VoucherNo: null,
    Voucher_Date: getCurrentDate(),
    Transfer_From: null,
    Transfer_To: null,
    Transfer_Bal: null,
    Transfer_Amount: 0,
    Trans_Amt1: 0,
    Transfer_To1: null,
    Trans_Acc1: null,
    Trans_IFSC1: null,
    Trans_Amt2: 0,
    Transfer_To2: null,
    Trans_Acc2: null,
    Trans_IFSC2: null,
    Trans_Amt3: 0,
    Transfer_To3: null,
    Trans_Acc3: null,
    Trans_IFSC3: null,
    Trans_Amt4: 0,
    Transfer_To4: null,
    Trans_Acc4: null,
    Trans_IFSC4: null,
    Remark: null,
    DisableTransferFrom: false,
  });

  const userapi = async () => {
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/FindUser`,
        {
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      if (result.data.status) {
        setAuth((prev) => ({
          ...prev,
          ...result.data.data,
        }));
      } else {
        Swal.fire({
          icon: "error",
          title: `You are Not Verified Please try again later`,
          text: " ...",
        }).then(() => {
          // Router.push('/');
        });
      }
    } catch (error) {
      setIsLoading(false);
      Swal.fire({
        icon: "error",
        title: `You are Not Verified Please try again later`,
        text: " ...",
      }).then(() => {
        // Router.push('/');
      });
      console.error("Error fetching data:", error);
    }
  };

  const numberToWords = (num: number): string => {
    const ones = [
      "",
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
      "eleven",
      "twelve",
      "thirteen",
      "fourteen",
      "fifteen",
      "sixteen",
      "seventeen",
      "eighteen",
      "nineteen",
    ];
    const tens = [
      "",
      "",
      "twenty",
      "thirty",
      "forty",
      "fifty",
      "sixty",
      "seventy",
      "eighty",
      "ninety",
    ];

    const numToWords = (n: number): string => {
      if (n < 20) return ones[n];
      if (n < 100)
        return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
      if (n < 1000)
        return (
          ones[Math.floor(n / 100)] +
          " hundred" +
          (n % 100 ? " " + numToWords(n % 100) : "")
        );
      return "";
    };

    if (num === 0) return "zero";

    let words = "";

    const crore = Math.floor(num / 10000000);
    const lakh = Math.floor((num % 10000000) / 100000);
    const thousand = Math.floor((num % 100000) / 1000);
    const hundred = Math.floor((num % 1000) / 100);
    const remainder = num % 100;

    if (crore) words += numToWords(crore) + " crore ";
    if (lakh) words += numToWords(lakh) + " lakh ";
    if (thousand) words += numToWords(thousand) + " thousand ";
    if (hundred) words += ones[hundred] + " hundred ";
    if (remainder)
      words += (words !== "" ? "and " : "") + numToWords(remainder);

    return words.trim();
  };

  const handleInputChange = (name: any, value: any) => {
    if (name === "Transfer_Amount") {
      if (value.trim() === "") {
        setAmountInWords(""); // Don't show anything when input is empty
      } else {
        const numericValue = Number(value);
        if (!isNaN(numericValue)) {
          setAmountInWords(`${numberToWords(numericValue).toUpperCase()}`);
        } else {
          setAmountInWords("");
        }
      }
    }

    if (name === "Transfer_To1") {
      const selectedLedger = TransferTo1.find((item) => item.value == value);
      if (selectedLedger) {
        setFormdata((prev) => ({
          ...prev,
          Transfer_To1: value,
          Trans_Acc1: selectedLedger.Ac_No1 || "",
          Trans_IFSC1: selectedLedger.Ifsc_Code1 || "",
        }));
      }
    }
    if (name === "Transfer_To2") {
      const selectedLedger = TransferTo1.find((item) => item.value == value);
      if (selectedLedger) {
        setFormdata((prev) => ({
          ...prev,
          Transfer_To2: value,
          Trans_Acc2: selectedLedger.Ac_No1 || "",
          Trans_IFSC2: selectedLedger.Ifsc_Code1 || "",
        }));
      }
    }
    if (name === "Transfer_To3") {
      const selectedLedger = TransferTo1.find((item) => item.value == value);
      if (selectedLedger) {
        setFormdata((prev) => ({
          ...prev,
          Transfer_To3: value,
          Trans_Acc3: selectedLedger.Ac_No1 || "",
          Trans_IFSC3: selectedLedger.Ifsc_Code1 || "",
        }));
      }
    }
    if (name === "Transfer_To4") {
      const selectedLedger = TransferTo1.find((item) => item.value == value);
      if (selectedLedger) {
        setFormdata((prev) => ({
          ...prev,
          Transfer_To4: value,
          Trans_Acc4: selectedLedger.Ac_No1 || "",
          Trans_IFSC4: selectedLedger.Ifsc_Code1 || "",
        }));
      }
    }

    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const FindAll = async () => {
    try {
      setIsLoading(true);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/FindAllDataForselfTransfer`,
        {
          loc_code: user?.branch,
          Type: typeOfPayment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      setTransferFrom(result.data?.data?.TransferfromData[0]);
      setTransferTo1(result.data?.data.TransferToData[0]);
      setTemplates(result.data?.data.Templates[0]);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const FindAllPending = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/getSelfBankPending`,
        {
          Loc_Code: user?.branch,
          Type: typeOfPayment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      setPendingtxn(result.data);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  const SaveTemp = async () => {
    try {
      setSaveTempLoading(true);
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/SaveTemp`,
        {
          Loc_Code: user?.branch,
          From_Acc: formData.Transfer_From,
          To_Acc: formData.Transfer_To1,
          Created_By: Auth.User_Code,
          Template_Type: typeOfPayment,
          Template_Name: formData.Template,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      console.log(result.data, "result.data");
      showSideAlert(`${result.data.message}`, "success");
      // setPendingtxn(result.data);
      FindAll();
    } catch (error) {
      showSideAlert(
        `${
          error?.response?.data?.message
            ? error.response.data.message
            : "error creating template"
        }`,
        "error"
      );
      console.error("Error occurred while making the get request:", error);
    } finally {
      setSaveTempLoading(false);
      setFormdata((prev) => ({
        ...prev,
        Template: "",
        SaveTemp: false,
      }));
      setisSaveTemp(false);
    }
  };

  const checkLiveBalance = async () => {
    try {
      console.log("comes here");

      setisProcessingBalance(true);
      const result1 = TransferFrom.find(
        (item) => item.value == formData.Transfer_From
      );
      const label = result1 ? result1.ACCOUNTNO : "Label not found";
      if (label == "Label not found") {
        return;
      }
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/CheckLiveBalance`,
        {
          Acc_No: label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      setFormdata((prevData) => ({
        ...prevData,
        Transfer_Bal: result?.data?.data,
      }));
      // setShowModal(true)
      setisProcessingBalance(false);
    } catch (error) {
      // showSideAlert(`${error.response.data.message ? error.response.data.message : "error in fetching balance"}`, "error");
      setisProcessingBalance(false);
      console.error("Error fetching data:", error);
    } finally {
      setisProcessingBalance(false);
    }
  };
  const handleApprove = async (token111: string) => {
    try {
      // return;
      const paymentData = {
        Appr_Code: Auth?.User_Code,
        Book_Code: formData.BookName,
        Remark: formData.Remark,
        FromAcc: formData.Transfer_From,
        Transfer_Amount: formData.Transfer_Amount,
        Trf_to_1: formData.Transfer_To1,
        Trf_to_2: formData.Transfer_To2,
        Trf_to_3: formData.Transfer_To3,
        Trf_to_4: formData.Transfer_To4,
        Trf_to_1_Amt: formData.Trans_Amt1,
        Trf_to_2_Amt: formData.Trans_Amt2,
        Trf_to_3_Amt: formData.Trans_Amt3,
        Trf_to_4_Amt: formData.Trans_Amt4,
        Loc_Code: user?.branch,
      };

      const transferAmount = parseFloat(paymentData.Transfer_Amount.toString());
      const amounts = [
        parseFloat(paymentData.Trf_to_1_Amt?.toString()) || 0,
        parseFloat(paymentData.Trf_to_2_Amt?.toString()) || 0,
        parseFloat(paymentData.Trf_to_3_Amt?.toString()) || 0,
        parseFloat(paymentData.Trf_to_4_Amt?.toString()) || 0,
      ];

      // Calculate the sum of valid transfer amounts
      const sumOfTransfers = amounts.reduce((acc, curr) => acc + curr, 0);

      // Check if the sum matches the Transfer_Amount
      if (transferAmount != sumOfTransfers) {
        Swal.fire({
          icon: "warning",
          title: "Wait!",
          text: `Amount discrepancy detected. Expected: ${transferAmount}, Got: ${sumOfTransfers}`,
        });
        return;
      }
      const transferAccounts = [
        paymentData.Trf_to_1,
        paymentData.Trf_to_2,
        paymentData.Trf_to_3,
        paymentData.Trf_to_4,
      ].filter((account) => account !== null && account !== undefined);
      if (transferAccounts.length === 0) {
        Swal.fire({
          icon: "warning",
          title: "Wait!",
          text: "No valid transfer-to accounts found.",
        });
        return;
      }
      // Check for duplicate accounts
      const hasDuplicateAccounts =
        new Set(transferAccounts).size !== transferAccounts.length;

      if (hasDuplicateAccounts) {
        Swal.fire({
          icon: "warning",
          title: "Wait!",
          text: "Duplicate ledger codes detected. Each 'Trf_to' account must be unique.",
        });
      }

      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/selfBank_transfer`,
        {
          ...paymentData,
          token: token111,
          Type: typeOfPayment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      ); // Simulating network delay
      setResponses(result.data.status);
      FindAllPending();
      // Swal.fire({
      //   icon: "success",
      //   title: `good ${result.data.status}`,
      //   text: " ...",
      // });
      // return result.data.data[0]
    } catch (error) {
      console.error("Error fetching data:", error);
      Swal.fire({
        icon: "error",
        title: error?.response?.data?.message,
        text: " ...",
      });
    }
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setMustOpenApprove(false);
    setResponses([]);
  };
  useEffect(() => {
    if (MustOpenApprove) {
      setIsModalOpen(true);
    } else {
      setIsModalOpen(false);
    }
  }, [isModalOpen]);
  useEffect(() => {
    setFormdata((prev) => ({
      ...prev,
      Transfer_Bal: null,
      SaveTemp: false,
      Transfer_To1: Templates.find(
        (item) => item.value == formData.selectedTemplates
      )?.To_Acc,
      Trans_Amt1: 0,
      Transfer_From: Templates.find(
        (item) => item.value == formData.selectedTemplates
      )?.From_Acc,
    }));
    handleInputChange(
      "Transfer_To1",
      Templates.find((item) => item.value == formData.selectedTemplates)?.To_Acc
    );
  }, [formData.selectedTemplates]);

  useEffect(() => {
    if (MustOpenPayment) {
      setIsDialogOpenOtpPayment(true);
    } else {
      setIsDialogOpenOtpPayment(false);
    }
  }, [isDialogOpenOtppayment]);
  const sendotpPayment = async () => {
    try {
      if (formData.SaveTemp) {
        if (formData.Transfer_From && formData.Transfer_To1) {
        } else {
          showSideAlert(`please select the "FROM" and "TO" account`, "error");
          return;
        }
        if (formData.Transfer_From == formData.Transfer_To1) {
          showSideAlert(
            `please select the diffrent "FROM" and "TO" account`,
            "error"
          );
          return;
        }
        setisSaveTemp(true);
        return;
      }
      const paymentData = {
        Appr_Code: Auth?.User_Code,
        Book_Code: formData.BookName,
        Remark: null,
        FromAcc: formData.Transfer_From,
        Transfer_Amount: formData.Transfer_Amount,
        Trf_to_1: formData.Transfer_To1,
        Trf_to_2: formData.Transfer_To2,
        Trf_to_3: formData.Transfer_To3,
        Trf_to_4: formData.Transfer_To4,
        Trf_to_1_Amt: formData.Trans_Amt1,
        Trf_to_2_Amt: formData.Trans_Amt2,
        Trf_to_3_Amt: formData.Trans_Amt3,
        Trf_to_4_Amt: formData.Trans_Amt4,
        Loc_Code: user?.branch,
      };
      const transferAmount = parseFloat(
        paymentData.Transfer_Amount?.toString()
      );
      const amounts = [
        parseFloat(paymentData.Trf_to_1_Amt?.toString()) || 0,
        parseFloat(paymentData.Trf_to_2_Amt?.toString()) || 0,
        parseFloat(paymentData.Trf_to_3_Amt?.toString()) || 0,
        parseFloat(paymentData.Trf_to_4_Amt?.toString()) || 0,
      ];
      if (!transferAmount) {
        Swal.fire({
          icon: "warning",
          title: "Wait!",
          text: `please type transfer amount`,
        });
        return;
      }
      console.log(amounts);
      // Calculate the sum of valid transfer amounts
      const sumOfTransfers = amounts.reduce((acc, curr) => acc + curr, 0);

      // Check if the sum matches the Transfer_Amount
      if (transferAmount != sumOfTransfers) {
        Swal.fire({
          icon: "warning",
          title: "Wait!",
          text: `Amount discrepancy detected. Expected: ${transferAmount}, Got: ${sumOfTransfers}`,
        });
        return;
      }
      const transferAccounts = [
        paymentData.Trf_to_1,
        paymentData.Trf_to_2,
        paymentData.Trf_to_3,
        paymentData.Trf_to_4,
      ].filter((account) => account !== null && account !== undefined);
      if (transferAccounts.length === 0) {
        Swal.fire({
          icon: "warning",
          title: "Wait!",
          text: "No valid transfer-to accounts found.",
        });
        return;
      }
      // Check for duplicate accounts
      const hasDuplicateAccounts =
        new Set(transferAccounts).size !== transferAccounts.length;

      if (hasDuplicateAccounts) {
        Swal.fire({
          icon: "warning",
          title: "Wait!",
          text: "Duplicate ledger codes detected. Each 'Trf_to' account must be unique.",
        });
        return;
      }

      setIsProcessing(true);
      const result1 = TransferFrom.find(
        (item) => item.value == formData.Transfer_From
      );
      const label = result1 ? result1.ACCOUNTNO : "Label not found";

      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/PayentOtpSelfBank`,
        {
          EMPCODE: user?.EMPCODE,
          Type: typeOfPayment,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setIsProcessing(false);
      setMustOpenPayment(true);
      setIsDialogOpenOtpPayment(true);
    } catch (error) {
      showSideAlert(
        `${
          error?.response?.data?.message
            ? error.response.data.message
            : "error in OTP sending"
        }`,
        "error"
      );
      console.error("Error fetching data:", error);
    }
  };
  const VerifyOtpPayment = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/verifyOtp`,
        {
          EMPCODE: user?.EMPCODE,
          otp: Otp,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );

      setMustOpenPayment(false);
      setIsDialogOpenOtpPayment(false);

      setIsProcessing(true);
      setIsModalOpen(true);
      setMustOpenApprove(true);
      setResponses([]);
      await handleApprove(result.data.token);

      setIsProcessing(false);
    } catch (error) {
      // setMustOpen(false)
      // setIsDialogOpenOtp(false);
      showSideAlert(
        `${
          error.response.data.message
            ? error.response.data.message
            : "error in OTP verification please try again later"
        }`,
        "error"
      );
    }
  };
  useEffect(() => {
    userapi();
  }, []);
  useEffect(() => {
    setFormdata((prev) => ({
      ...prev,
      Transfer_From: null,
      DisableTransferFrom: false,
      selectedTemplates: "",
      Trans_Amt1: 0,
      Transfer_To1: null,
      Trans_Acc1: null,
      Trans_IFSC1: null,
    }));
    if (typeof user?.branch == "string" && typeOfPayment != "SELF_BANK") {
      setConfirmOpen(true);
    }
    if (Auth?.ABCD) {
      FindAll();
      FindAllPending();
    }
  }, [Auth, user?.branch]);
  // TransferFrom
  useEffect(() => {
    const selectedItems = TransferFrom.filter(
      (item: any) => item.isSelected === 1
    );
    console.log(selectedItems);

    if (
      selectedItems.length == 1 &&
      typeof user?.branch == "number" &&
      typeOfPayment != "SELF_BANK"
    ) {
      setFormdata((prev) => ({
        ...prev,
        Transfer_From: selectedItems[0].value,
        DisableTransferFrom: true,
      }));
    }
  }, [TransferFrom]); // dependencies

  const handleInputChange1 = (name: string, value: string) => {
    setOtp(parseInt(value));
  };

  return (
    <div>
      <div className="grid grid-col-12  w-full">
        <div className="col-span-12 bg-white dark:bg-dark rounded-md flex items-center justify-between px-3 py-1">
          <div className="flex items-center gap-2">
            <RiBankFill
              size={26}
              className="text-blue-600 dark:text-blue-400"
            />
            <MediumTitle text={pageHeading} />
          </div>

          <div className="grid grid-cols-2 gap-2 mr-2">
            <CheckBoxDesign
              firstvalue={formData.SaveTemp}
              className={"w-full h-9"}
              name={"SaveTemp"}
              disabled={formData.selectedTemplates ? true : false}
              title={"Save Template"}
              handleInputChange={handleInputChange}
            />
            <Button
              size={"default"}
              variant={"save"}
              className="w-full"
              onClick={() => sendotpPayment()}
            >
              Transfer
            </Button>
            {/* <Button
      size={"default"}
      variant={"update"}
      className="w-full"
      onClick={handleExport}
    >
      Save
    </Button> */}
          </div>
        </div>
        <div className="col-span-12 ">
          <div className="grid grid-cols-12 gap-2 p-2 shadow-md">
            {/* <div className="lg:col-span-4 md:col-span-6 col-span-12">
              <Eselect
                title="Book Name"
                option={BookNameData}
                handleInputChange={handleInputChange}
                name="BookName"
                initialValue={formData?.BookName?.toString()}
                h={9}
              />
            </div>

            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <Ainput
                title="Voucher Number"
                type="text"
                handleInputChange={handleInputChange}
                name="VoucherNo"
                value={formData.VoucherNo}
              />
            </div> */}

            <div className="lg:col-span-4 md:col-span-6 col-span-12 flex gap-2">
              <Ainput
                title="Voucher Date"
                type="date"
                handleInputChange={handleInputChange}
                name="Voucher_Date"
                value={formData.Voucher_Date}
                redlabel={""}
              />
              <Eselect
                title="Templates"
                option={Templates}
                handleInputChange={handleInputChange}
                name="selectedTemplates"
                initialValue={formData.selectedTemplates?.toString()}
                className={"shadow-md ring-1 -mt-1"}
                h={9}
                isMulti={undefined}
                readOnly={undefined}
                disabled={undefined}
                autoFocus={undefined}
                redlabel={undefined}
                mb={undefined}
                onKeyDown={undefined}
                required={undefined}
              />
              <Button
                size={"default"}
                variant={"save"}
                className="mt-6 h-9"
                onClick={() => {
                  setFormdata((prev) => ({
                    ...prev,
                    selectedTemplates: "",
                    Trans_Amt1: 0,
                    Transfer_To1: null,
                    Trans_Acc1: null,
                    Trans_IFSC1: null,
                  }));
                }}
              >
                Clear
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 p-2 shadow-md">
            <div className="lg:col-span-4 md:col-span-12 col-span-12 p-2 bg-white dark:bg-dark rounded">
              <div className="grid grid-cols-12 gap-2 ">
                <div className="lg:col-span-12 md:col-span-12 col-span-12">
                  <Eselect
                    title="Transfer From"
                    option={TransferFrom}
                    handleInputChange={handleInputChange}
                    name="Transfer_From"
                    initialValue={formData.Transfer_From}
                    className={"shadow-md ring-1"}
                    h={9}
                    isMulti={undefined}
                    readOnly={undefined}
                    disabled={
                      (formData.selectedTemplates ? true : false) ||
                      formData.DisableTransferFrom
                    }
                    autoFocus={undefined}
                    redlabel={undefined}
                    mb={undefined}
                    onKeyDown={undefined}
                    required={undefined}
                    style={undefined}
                  />
                </div>
                <div className="lg:col-span-12 gap-2 md:col-span-4 col-span-12 mt-2 md:mt-6 flex items-end">
                  <Ainput
                    title=""
                    type="text"
                    handleInputChange={handleInputChange}
                    name="Transfer_Bal"
                    disabled={true}
                    value={formData.Transfer_Bal}
                    className={"shadow-md ring-1 w-full"}
                    redlabel={""}
                  />
                  <Button
                    variant={"update"}
                    className={`h-8 rounded hover:scale-95`}
                    onClick={checkLiveBalance}
                    loading={isProcessingBalance}
                  >
                    Show balance
                  </Button>
                </div>
                <div className="lg:col-span-12 md:col-span-12 col-span-12">
                  <Ainput
                    title="Transfer Amount"
                    type="text"
                    handleInputChange={handleInputChange}
                    name="Transfer_Amount"
                    value={formData.Transfer_Amount}
                    className={"shadow-md ring-1"}
                    redlabel={""}
                  />

                  {amountInWords && (
                    <p className="text-base text-gray-600 font-bold whitespace-nowrap overflow-x-auto mt-1 capitalize">
                      {amountInWords?.toLowerCase()}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-12 md:col-span-12 col-span-12">
                  <ATextArea
                    title={"Remark"}
                    name={"Remark"}
                    value={formData.Remark}
                    rows={3}
                    className={"shadow-md ring-1"}
                    handleInputChange={handleInputChange}
                    onKeyDown={""}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 md:col-span-12 col-span-12 ">
              <div className="grid grid-cols-12 gap-2">
                <div className="lg:col-span-6 md:col-span-6 col-span-12 bg-white dark:bg-dark rounded p-2">
                  <Eselect
                    title="Transfer To"
                    option={TransferTo1}
                    handleInputChange={handleInputChange}
                    name="Transfer_To1"
                    initialValue={formData.Transfer_To1}
                    className={"shadow-md ring-1"}
                    isMulti={undefined}
                    readOnly={undefined}
                    disabled={formData.selectedTemplates ? true : false}
                    autoFocus={undefined}
                    redlabel={undefined}
                    h={undefined}
                    mb={undefined}
                    onKeyDown={undefined}
                    required={undefined}
                  />
                  <div className="flex w-full justify-between">
                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                      <div className="text-sm font-medium text-gray-500">
                        Account Number
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_Acc1 || "N/A"}
                      </div>

                      <div className="text-sm font-medium text-gray-500">
                        IFSC Code
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_IFSC1 || "N/A"}
                      </div>
                    </div>
                    <div className="lg:col-span-3 md:col-span-6 col-span-12 flex flex-wrap gap-2">
                      <Ainput
                        title="Amount"
                        type="text"
                        handleInputChange={handleInputChange}
                        name="Trans_Amt1"
                        className="ring-1 focus-visible:ring-2"
                        value={formData.Trans_Amt1}
                        disabled={!formData.Transfer_To1}
                        redlabel={""}
                      />
                      <div className="flex w-full justify-end">
                        <Button
                          size={"default"}
                          variant={"print"}
                          onClick={() => {
                            setFormdata((prev) => ({
                              ...prev,
                              Trans_Amt1: 0,
                              Transfer_To1: null,
                              Trans_Acc1: null,
                              Trans_IFSC1: null,
                            }));
                          }}
                          className=""
                          tabIndex={-1}
                        >
                          clear
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12 bg-white dark:bg-dark rounded p-2">
                  <Eselect
                    title="Transfer To"
                    option={TransferTo1}
                    handleInputChange={handleInputChange}
                    name="Transfer_To2"
                    disabled={formData.selectedTemplates ? true : false}
                    className={"shadow-md ring-1"}
                    initialValue={formData.Transfer_To2}
                    isMulti={undefined}
                    readOnly={undefined}
                    autoFocus={undefined}
                    redlabel={undefined}
                    h={undefined}
                    mb={undefined}
                    onKeyDown={undefined}
                    required={undefined}
                  />
                  <div className="flex w-full justify-between">
                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                      <div className="text-sm font-medium text-gray-500">
                        Account Number
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_Acc2 || "N/A"}
                      </div>

                      <div className="text-sm font-medium text-gray-500">
                        IFSC Code
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_IFSC2 || "N/A"}
                      </div>
                    </div>
                    <div className="lg:col-span-3 md:col-span-6 col-span-12 flex  flex-wrap gap-2">
                      <Ainput
                        title="Amount"
                        type="text"
                        handleInputChange={handleInputChange}
                        name="Trans_Amt2"
                        className="ring-1 focus-visible:ring-2"
                        value={formData.Trans_Amt2}
                        disabled={
                          !formData.Transfer_To2 || formData.selectedTemplates
                            ? true
                            : false
                        }
                        redlabel={""}
                      />
                      <div className="flex w-full justify-end">
                        <Button
                          size={"default"}
                          variant={"print"}
                          onClick={() => {
                            setFormdata((prev) => ({
                              ...prev,
                              Trans_Amt2: 0,
                              Transfer_To2: null,
                              Trans_Acc2: null,
                              Trans_IFSC2: null,
                            }));
                          }}
                          className=""
                          tabIndex={-1}
                        >
                          clear
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12 bg-white dark:bg-dark rounded p-2">
                  <Eselect
                    title="Transfer To"
                    option={TransferTo1}
                    handleInputChange={handleInputChange}
                    name="Transfer_To3"
                    className={"shadow-md ring-1"}
                    initialValue={formData.Transfer_To3}
                    isMulti={undefined}
                    readOnly={undefined}
                    disabled={formData.selectedTemplates ? true : false}
                    autoFocus={undefined}
                    redlabel={undefined}
                    h={undefined}
                    mb={undefined}
                    onKeyDown={undefined}
                    required={undefined}
                  />
                  <div className="flex w-full justify-between">
                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                      <div className="text-sm font-medium text-gray-500">
                        Account Number
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_Acc3 || "N/A"}
                      </div>

                      <div className="text-sm font-medium text-gray-500">
                        IFSC Code
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_IFSC3 || "N/A"}
                      </div>
                    </div>
                    <div className="lg:col-span-3 md:col-span-6 col-span-12  flex  flex-wrap gap-2">
                      <Ainput
                        title="Amount"
                        type="text"
                        handleInputChange={handleInputChange}
                        name="Trans_Amt3"
                        className="ring-1 focus-visible:ring-2"
                        value={formData.Trans_Amt3}
                        disabled={!formData.Transfer_To3}
                        redlabel={""}
                      />
                      <div className="flex w-full justify-end ">
                        <Button
                          size={"default"}
                          variant={"print"}
                          onClick={() => {
                            setFormdata((prev) => ({
                              ...prev,
                              Trans_Amt3: 0,
                              Transfer_To3: null,
                              Trans_Acc3: null,
                              Trans_IFSC3: null,
                            }));
                          }}
                          className=""
                          tabIndex={-1}
                        >
                          clear
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12 bg-white dark:bg-dark rounded p-2">
                  <Eselect
                    title="Transfer To"
                    option={TransferTo1}
                    handleInputChange={handleInputChange}
                    name="Transfer_To4"
                    className={"shadow-md ring-1"}
                    initialValue={formData.Transfer_To4}
                    isMulti={undefined}
                    readOnly={undefined}
                    disabled={formData.selectedTemplates ? true : false}
                    autoFocus={undefined}
                    redlabel={undefined}
                    h={undefined}
                    mb={undefined}
                    onKeyDown={undefined}
                    required={undefined}
                  />
                  <div className="flex w-full justify-between">
                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                      <div className="text-sm font-medium text-gray-500">
                        Account Number
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_Acc4 || "N/A"}
                      </div>

                      <div className="text-sm font-medium text-gray-500">
                        IFSC Code
                      </div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_IFSC4 || "N/A"}
                      </div>
                    </div>
                    <div className="lg:col-span-3 md:col-span-6 col-span-12  flex  flex-wrap gap-2">
                      <Ainput
                        title="Amount"
                        type="text"
                        handleInputChange={handleInputChange}
                        name="Trans_Amt4"
                        className="ring-1 focus-visible:ring-2"
                        value={formData.Trans_Amt4}
                        disabled={!formData.Transfer_To4}
                        redlabel={""}
                      />
                      <div className="flex w-full justify-end ">
                        <Button
                          size={"default"}
                          variant={"print"}
                          onClick={() => {
                            setFormdata((prev) => ({
                              ...prev,
                              Trans_Amt4: 0,
                              Transfer_To4: null,
                              Trans_Acc4: null,
                              Trans_IFSC4: null,
                            }));
                          }}
                          className=""
                          tabIndex={-1}
                        >
                          clear
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2 shadow-md">
            <div className=" col-span-12">
              <CardList data={Pendingtxn} />
            </div>
          </div>
        </div>
      </div>
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
          <DialogHeader>
            <DialogTitle>Payment Approval</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <>
                <ul>
                  {responses.map((response, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between mb-2"
                    >
                      <span>Payment {response?.name}</span>
                      <div className="flex gap-2">
                        <span> {response?.message}</span>
                        <span className="flex items-center gap-2">
                          {response?.status == "1" && (
                            <FaCheckCircle className="text-green" />
                          )}
                          {response?.status == "0" && (
                            <FaTimesCircle className="text-exit" />
                          )}
                          {response?.status != "0" &&
                            response?.status != "1" && (
                              <FaSpinner className="animate-spin text-yellow" />
                            )}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                {!isProcessing && (
                  <div className="flex justify-end mt-4">
                    <Button variant={"outline"} onClick={closeModal}>
                      Close
                    </Button>
                  </div>
                )}
              </>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog
        open={isDialogOpenOtppayment}
        onOpenChange={setIsDialogOpenOtpPayment}
      >
        <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
          <DialogHeader>
            <DialogTitle>Login verification</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4">
                {`Please Enter The OTP Send To XXXXXXXX${Auth?.Mobile_No?.slice(
                  8,
                  10
                )}`}
                <div className="col-span-12 flex gap-x-10">
                  <Ainput
                    handleInputChange={handleInputChange1}
                    value={Otp}
                    type={"number"}
                    title="Enter The Otp"
                    name={"otp"}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        VerifyOtpPayment();
                      }
                    }}
                    redlabel={""}
                  />
                  <Button
                    variant={"save"}
                    className="mt-6"
                    onClick={VerifyOtpPayment}
                  >
                    Submit
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isSaveTemp} onOpenChange={setisSaveTemp}>
        <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
          <DialogHeader>
            <DialogTitle>Give a template name</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4">
                <div className="">
                  <p>
                    {`Transfer from ${
                      TransferFrom.find(
                        (item) => item.value == formData.Transfer_From
                      )?.label
                    }`}
                  </p>
                  <p>
                    {`Transfer To ${
                      TransferTo1.find(
                        (item) => item.value == formData.Transfer_To1
                      )?.label
                    }`}
                  </p>
                </div>
                <div className="col-span-12 flex gap-x-10">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={formData.Template}
                    type={"text"}
                    title="Enter The template name"
                    name={"Template"}
                    redlabel={""}
                  />
                  <Button
                    variant={"save"}
                    loading={SaveTempLoading}
                    className="mt-6"
                    onClick={SaveTemp}
                  >
                    Add
                  </Button>
                </div>
                <p>Template will be created only for 1 transfer to account</p>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={confirmOpen}
        onCancel={() => {
          handlemulti();
        }}
        onConfirm={() => {
          setConfirmOpen(false);
        }}
        title="Multi Branch Enviroment"
        description="Please select bank account on your own or switch to single branch env."
      />
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}

export default MainTemplate;
