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
import { Checkbox } from "antd";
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-white dark:bg-dark shadow-md rounded-lg p-6 border border-gray-200"
        >
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Voucher Acnt ID: <span className="text-gray-900">{item.acnt_id}</span>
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
            className={`text-sm font-bold px-3 py-1 rounded-full ${item.STATUS === "SUCCESS"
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
function MainTemplate({ typeOfPayment, pageHeading }: { typeOfPayment: string, pageHeading: string }) {
  const user = useCurrentUser();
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
      position: "top-end",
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
  }
  const [RunFn, setRunFn] = useState(false);
  const [formData, setFormdata] = useState<formDatainterface | any>({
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
    Min_Amount: null,
  });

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
  const Router = useRouter()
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
  })
  const baseUrl = process.env.NEXT_PUBLIC_URL_BANK;

  const [TransferFrom, setTransferFrom] = useState<[{ value: string, label: string, ACCOUNTNO: string }] | []>([]);
  const [Pendingtxn, setPendingtxn] = useState([]);
  const [TransferTo1, setTransferTo1] = useState<[{ value: string, label: string, Ifsc_Code1: string, Ac_No1: string }] | []>([]);
  const [isProcessingBalance, setisProcessingBalance] = useState({}); // Track processing state

  const [responses, setResponses] = useState<[{ message: string, status: string, name: string }] | []>([]); // Store responses from the server
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal open state
  const [BalanceFetch, setBalanceFetch] = useState(false); // Track processing state
  const [isProcessing, setIsProcessing] = useState(false); // Track processing state
  const [isDialogOpenOtppayment, setIsDialogOpenOtpPayment] = useState(false);
  const [SummryObject, setSummryObject] = useState<any>([]);
  const [isDialogSummary, setisDialogSummary] = useState(false);
  const [MustOpenPayment, setMustOpenPayment] = useState(false);
  const [MustOpenApprove, setMustOpenApprove] = useState(false);

  const [Otp, setOtp] = useState<number | null>(null)

  const userapi = async () => {
    try {
      const result = await axios.post(`${baseUrl}/vendorpayprocess/FindUser`,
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
          ...result.data.data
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
    }
    catch (error) {
      Swal.fire({
        icon: "error",
        title: `You are Not Verified Please try again later`,
        text: " ...",
      }).then(() => {
        // Router.push('/');
      });
      console.error("Error fetching data:", error);
    }
  }

  const handleInputChange = (name: any, value: any) => {
    if (name === "Transfer_From") {
      const selectedLedger = TransferTo1.find(
        (item) => item.value == value
      );
      if (selectedLedger) {
        setFormdata((prev) => ({
          ...prev,
          Transfer_To1: value,
          Trans_Acc1: selectedLedger.Ac_No1 || "",
          Trans_IFSC1: selectedLedger.Ifsc_Code1 || "",
        }));
      }
    }

    if (name === "Min_Amount") {
      if (!formData.Transfer_From) {
        showSideAlert("please select transfer from account then enter amount", "warning")
        return;
      }
      let total_balance_to_be_transfered = 0;
      for (const account of TransferFrom) {
        const Money = value;
        setFormdata((prev) => ({
          ...prev,
          [`amount-${account.value}`]: Money > 0 ? Money : null,
          [`check-${account.value}`]: Money > 0 ? true : false
        }));
        total_balance_to_be_transfered += parseFloat(Money > 0 ? Money : 0);
      }
      setFormdata((prev) => ({
        ...prev,
        Transfer_Amount: total_balance_to_be_transfered.toFixed(2)
      }))

    }
    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
    setRunFn(!RunFn);

  };
  useEffect(() => {
    processTransferData(formData);
  }, [RunFn])

  const FindAll = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/FindAllDataForselfTransfer`,
        {
          loc_code: user?.branch,
          Type: typeOfPayment
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD
          },
        }
      );

      setTransferFrom(result.data?.data?.TransferfromData[0]);
      setTransferTo1(result.data?.data.TransferToData[0]);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };
  const FindAllPending = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/getSelfBankPending`,
        {
          Loc_Code: user?.branch,
          Type: typeOfPayment
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD
          },
        }
      );

      setPendingtxn(result.data);
    } catch (error) {
      console.error("Error occurred while making the get request:", error);
    }
  };

  const checkLiveBalance = async (value) => {
    try {
      setisProcessingBalance({ [value]: true });
      const result1 = TransferFrom.find(item => item.value == value);
      const label = result1 ? result1.ACCOUNTNO : 'Label not found';
      if (label == 'Label not found') {
        return;
      }
      const result = await axios.post(`${baseUrl}/vendorpayprocess/CheckLiveBalance`,
        {
          Acc_No: label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD
          },
        }
      );

      setFormdata((prevData) => ({
        ...prevData,
        [`balance-${value}`]: result?.data?.data
      }));
      // setShowModal(true)
      setisProcessingBalance({});
    }
    catch (error) {
      // showSideAlert(`${error.response.data.message ? error.response.data.message : "error in fetching balance"}`, "error");
      setisProcessingBalance({});
      console.error("Error fetching data:", error);
    } finally {
      setisProcessingBalance({});

    }
  }
  const fetchAllBalances = async () => {
    // let updatedBalances = {};

    // TransferFrom.forEach(async (account) => {
    // });
    setBalanceFetch(true);
    for (const account of TransferFrom) {
      await checkLiveBalance(account.value);
    }
    setRunFn(!RunFn);
    setBalanceFetch(false);


    // setLoading(false);
  };
  function processTransferData(data) {
    let result = { ...data }; // Clone the original object to avoid mutations
    // Iterate over keys to find account-related fields
    // let total_balance_to_be_transfered = 0;
    // console.log("hii")
    let total_balance_to_be_transfered = 0;
    for (const account of TransferFrom) {
      if (account.value == formData.Transfer_From) {
        result[`check-${account.value}`] = false;
      }
      if (!result[`check-${account.value}`]) {
        result[`amount-${account.value}`] = null;
      }
      // if (result[`amount-${account.value}`] > result[`balance-${account.value}`] && result[`balance-${account.value}`] > 0) {
      //   result[`amount-${account.value}`] = result[`balance-${account.value}`];
      // }
      const Money = result[`amount-${account.value}`] ? result[`amount-${account.value}`] : 0;
      // console.log(Money);
      total_balance_to_be_transfered += parseFloat(Money > 0 ? Money : 0);
    }
    result["Transfer_Amount"] = total_balance_to_be_transfered.toFixed(2);
    setFormdata(result);
    return result;
  }
  useEffect(() => {
    // 
    // console.log(formData)
  }, [formData])
  const handleApprove = async (token111: string, account) => {
    try {
      // console.log("step 3")
      // return;
      const paymentData = {
        "Appr_Code": Auth?.User_Code,
        Book_Code: formData.BookName,
        "Remark": formData.Remark,
        FromAcc: formData.Transfer_From,
        Transfer_Amount: formData[`amount-${account.value}`],
        Trf_to_1: account.value,
        // Trf_to_2: formData.Transfer_To2,
        // Trf_to_3: formData.Transfer_To3,
        // Trf_to_4: formData.Transfer_To4,
        Trf_to_1_Amt: formData[`amount-${account.value}`],
        // Trf_to_2_Amt: formData.Trans_Amt2,
        // Trf_to_3_Amt: formData.Trans_Amt3,
        // Trf_to_4_Amt: formData.Trans_Amt4,
        Loc_Code: user?.branch
      };
      const transferAmount = parseFloat(paymentData.Transfer_Amount.toString());
      const amounts = [
        parseFloat(paymentData.Trf_to_1_Amt?.toString()) || 0,
        // parseFloat(paymentData.Trf_to_2_Amt?.toString()) || 0,
        // parseFloat(paymentData.Trf_to_3_Amt?.toString()) || 0,
        // parseFloat(paymentData.Trf_to_4_Amt?.toString()) || 0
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
        return
      }
      const transferAccounts = [
        paymentData.Trf_to_1,
        // paymentData.Trf_to_2,
        // paymentData.Trf_to_3,
        // paymentData.Trf_to_4,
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

      const result = await axios.post(`${baseUrl}/vendorpayprocess/selfBank_transfer`,
        {
          ...paymentData,
          token: token111,
          Type: typeOfPayment
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD
          },
        }
      ); // Simulating network delay
      setResponses((prev) => ([...prev, ...result.data.status]));
      // FindAllPending();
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
    if (MustOpenPayment) {
      setIsDialogOpenOtpPayment(true);
    } else {
      setIsDialogOpenOtpPayment(false);
    }
  }, [isDialogOpenOtppayment])


  const transferSummary = async () => {
    if (!formData.Trans_Acc1) {
      Swal.fire({
        icon: "warning",
        title: "Wait!",
        text: `Please select the transfer from account`,
      });
      return;
    }
    setisDialogSummary(true);

    setSummryObject([]);
    TransferFrom.forEach((account) => {
      if (formData[`check-${account.value}`]) {
        setSummryObject((prev) => ([
          ...prev,
          {
            FromAcc: account.ACCOUNTNO,
            Balance: formData[`balance-${account.value}`],
            TrfAmount: formData[`amount-${account.value}`]
          }
        ]))
      }
    })

  }

  const sendotpPayment = async () => {
    try {
      // const paymentData = {
      //   "Appr_Code": Auth?.User_Code,
      //   Book_Code: formData.BookName,
      //   "Remark": null,
      //   FromAcc: formData.Transfer_From,
      //   Transfer_Amount: formData.Transfer_Amount,
      //   Trf_to_1: formData.Transfer_To1,
      //   Trf_to_2: formData.Transfer_To2,
      //   Trf_to_3: formData.Transfer_To3,
      //   Trf_to_4: formData.Transfer_To4,
      //   Trf_to_1_Amt: formData.Trans_Amt1,
      //   Trf_to_2_Amt: formData.Trans_Amt2,
      //   Trf_to_3_Amt: formData.Trans_Amt3,
      //   Trf_to_4_Amt: formData.Trans_Amt4,
      //   Loc_Code: user?.branch
      // };
      // const transferAmount = parseFloat(paymentData.Transfer_Amount?.toString());
      // const amounts = [
      //   parseFloat(paymentData.Trf_to_1_Amt?.toString()) || 0,
      //   parseFloat(paymentData.Trf_to_2_Amt?.toString()) || 0,
      //   parseFloat(paymentData.Trf_to_3_Amt?.toString()) || 0,
      //   parseFloat(paymentData.Trf_to_4_Amt?.toString()) || 0
      // ];

      // console.log(amounts)
      // // Calculate the sum of valid transfer amounts
      // const sumOfTransfers = amounts.reduce((acc, curr) => acc + curr, 0);

      // // Check if the sum matches the Transfer_Amount
      // if (transferAmount != sumOfTransfers) {
      //   Swal.fire({
      //     icon: "warning",
      //     title: "Wait!",
      //     text: `Amount discrepancy detected. Expected: ${transferAmount}, Got: ${sumOfTransfers}`,
      //   });
      //   return
      // }
      // const transferAccounts = [
      //   paymentData.Trf_to_1,
      //   paymentData.Trf_to_2,
      //   paymentData.Trf_to_3,
      //   paymentData.Trf_to_4,
      // ].filter((account) => account !== null && account !== undefined);
      // if (transferAccounts.length === 0) {
      //   Swal.fire({
      //     icon: "warning",
      //     title: "Wait!",
      //     text: "No valid transfer-to accounts found.",
      //   });
      //   return;
      // }
      // Check for duplicate accounts
      // const hasDuplicateAccounts =
      //   new Set(transferAccounts).size !== transferAccounts.length;

      // if (hasDuplicateAccounts) {
      //   Swal.fire({
      //     icon: "warning",
      //     title: "Wait!",
      //     text: "Duplicate ledger codes detected. Each 'Trf_to' account must be unique.",
      //   });
      //   return;
      // }

      setIsProcessing(true);
      // const result1 = TransferFrom.find(item => item.value == formData.Transfer_From);
      // const label = result1 ? result1.ACCOUNTNO : 'Label not found';

      const result = await axios.post(`${baseUrl}/vendorpayprocess/PayentOtpSelfBank`,
        {
          EMPCODE: user?.EMPCODE,
          Type: typeOfPayment
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD
          },
        }
      );
      setisDialogSummary(false);
      setIsProcessing(false);
      setMustOpenPayment(true);
      setIsDialogOpenOtpPayment(true);
    }
    catch (error) {
      showSideAlert(`${error?.response?.data?.message ? error.response.data.message : "error in OTP sending"}`, "error");
      console.error("Error fetching data:", error);
    }
  }
  const VerifyOtpPayment = async () => {
    try {
      const result = await axios.post(`${baseUrl}/vendorpayprocess/verifyOtp`,
        {
          EMPCODE: user?.EMPCODE,
          otp: Otp
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD
          },
        }
      );
      setisDialogSummary(false);

      setMustOpenPayment(false)
      setIsDialogOpenOtpPayment(false);

      setIsProcessing(true);
      setIsModalOpen(true);
      setMustOpenApprove(true);
      setResponses([]);
      for (const account of TransferFrom) {
        // console.log("step 1")
        // console.log(formData[`check-${account.value}`]);
        if (formData[`check-${account.value}`]) {
          // console.log("step 2")
          await handleApprove(result.data.token, account);
        }
      }
      FindAllPending();
      setIsProcessing(false);

    }
    catch (error) {
      // setMustOpen(false)
      // setIsDialogOpenOtp(false);
      showSideAlert(`${error.response.data.message ? error.response.data.message : 'error in OTP verification please try again later'}`, "error")
    }
  }
  useEffect(() => {
    userapi();
  }, []);
  useEffect(() => {
    if (Auth?.ABCD) {
      FindAll();
      FindAllPending();
    }
  }, [Auth, user?.branch]);

  const handleInputChange1 = (name: string, value: string) => {
    setOtp(parseInt(value));
  };
  let totalBalance = 0;
  let totalTrfAmount = 0;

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
          <div className="flex gap-2 mr-2">
            <Button
              size={"default"}
              variant={"save"}
              className="w-full"
              onClick={transferSummary}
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

            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <Ainput
                title="Voucher Date"
                type="date"
                handleInputChange={handleInputChange}
                name="Voucher_Date"
                value={formData.Voucher_Date} redlabel={""}
              />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 p-2 shadow-md">
            <div className="lg:col-span-6 md:col-span-12 col-span-12 ">
              <div className="grid grid-cols-12 gap-2">

                <div className="col-span-12 ring-2 bg-white dark:bg-dark rounded p-2">
                  {/* <Eselect
                    title="Transfer To"
                    option={TransferTo1}
                    handleInputChange={handleInputChange}
                    name="Transfer_To1"
                    initialValue={formData.Transfer_To1}
                    className={"shadow-md ring-1"} isMulti={undefined} readOnly={undefined} disabled={undefined} autoFocus={undefined} redlabel={undefined} h={undefined} mb={undefined} onKeyDown={undefined} required={undefined} />
                  <div className="flex w-full justify-between">

                    <div className="lg:col-span-3 md:col-span-6 col-span-12">
                      <div className="text-sm font-medium text-gray-500">Account Number</div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_Acc1 || "N/A"}
                      </div>

                      <div className="text-sm font-medium text-gray-500">IFSC Code</div>
                      <div className="text-lg font-bold text-gray-800">
                        {formData.Trans_IFSC1 || "N/A"}
                      </div>
                    </div>
                    <div className="col-span-12 flex flex-wrap gap-2">
                      <Ainput
                        title="Amount"
                        type="text"
                        handleInputChange={handleInputChange}
                        name="Trans_Amt1"
                        className="ring-1 focus-visible:ring-2"
                        value={formData.Trans_Amt1}
                        disabled={true} redlabel={""}
                      />
                    </div>
                  </div> */}

                  <div className="lg:col-span-12 md:col-span-12 col-span-12">
                    <Eselect
                      title="Transfer From"
                      option={TransferFrom}
                      handleInputChange={handleInputChange}
                      name="Transfer_From"
                      initialValue={formData.Transfer_From}
                      className={"shadow-md ring-1"}
                      h={9} isMulti={undefined} readOnly={undefined} disabled={false} autoFocus={undefined} redlabel={undefined} mb={undefined} onKeyDown={undefined} required={undefined} />
                  </div>
                  <div className="lg:col-span-12 gap-2 md:col-span-4 col-span-12 mt-2 md:mt-6 flex items-end">
                    <Ainput
                      title=""
                      type="text"
                      handleInputChange={handleInputChange}
                      name="Transfer_Bal"
                      disabled={true}
                      value={formData[`balance-${formData.Transfer_From}`]}
                      className={"shadow-md ring-1 w-full"} redlabel={""}
                    />
                    <Button
                      variant={"update"}
                      className={` rounded hover:scale-95`}
                      onClick={() => checkLiveBalance(formData.Transfer_From)}
                      loading={isProcessingBalance[formData.Transfer_From]}
                    >
                      Show balance
                    </Button>
                  </div>
                  <div className="lg:col-span-12 md:col-span-4 col-span-12">
                    <Ainput
                      title="Transfer Amount"
                      type="text"
                      handleInputChange={handleInputChange}
                      name="Transfer_Amount"
                      value={formData.Transfer_Amount}
                      className={"shadow-md ring-1"} redlabel={""}
                    />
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

                <div className="col-span-12">
                  <CardList data={Pendingtxn} />

                </div>
              </div>
            </div>
            <div className="lg:col-span-6 md:col-span-12 col-span-12 p-2 ring-2 bg-white dark:bg-dark rounded">
              <div className="grid grid-cols-12 gap-2 ">
                <div className="lg:col-span-12 md:col-span-12 col-span-12  rounded px-2">
                  <label className="block text-lg font-medium border-b">Transfer To</label>
                  <div className="shadow-md px-4 rounded-md ">
                    <div className="flex gap-2 items-end mb-2">

                      <Button variant={"save"} loading={BalanceFetch} disabled={BalanceFetch} onClick={fetchAllBalances}>
                        Fetch Balances
                      </Button>
                      <Ainput
                        title="Account to be transfered"
                        type="text"
                        handleInputChange={handleInputChange}
                        name="Min_Amount"
                        value={formData.Min_Amount}
                        className={"shadow-md ring-1"} redlabel={""}
                      />
                    </div>
                    {TransferFrom.map((account) => (

                      <div key={account.value} className="flex flex-wrap items-center border-b pb-2">
                        {/* Checkbox to select the account */}
                        <label htmlFor={`account-${account.value}`} onClick={() => handleInputChange(`check-${account.value}`, !formData[`check-${account.value}`])} className="flex" >
                          <Checkbox
                            checked={formData[`check-${account.value}`]}
                            className="mr-2"
                            name={`account-${account.value}`}
                          />
                          {account.label} {/* Show Account Name */}
                        </label>
                        <div className="flex gap-2 items-end">

                          {/* Input field to enter amount */}
                          <Ainput
                            type="number"
                            placeholder="Trnasfer Amount"
                            name={`amount-${account.value}`}
                            handleInputChange={handleInputChange}
                            value={formData[`amount-${account.value}`] ? formData[`amount-${account.value}`] : null}
                            className="shadow-md ring-1 w-full"
                          // disabled={!formData.selectedAccounts?.includes(account.id)}
                          />
                          <Ainput
                            title=""
                            type="text"
                            // handleInputChange={handleInputChange}
                            name="Transfer_Bal"
                            // disabled={true}
                            value={formData[`balance-${account.value}`]?.toString()}
                            className={"shadow-md ring-1 w-full"}
                          />
                          <Button
                            variant={"update"}
                            className={` rounded hover:scale-95`}
                            onClick={() => checkLiveBalance(account.value)}
                            loading={isProcessingBalance[account.value]}
                            disabled={BalanceFetch || isProcessingBalance[account.value]}
                          >
                            Show balance
                          </Button>
                        </div>

                      </div>


                    ))}
                  </div>
                </div>
                {/* 
                <div className="lg:col-span-12 md:col-span-4 col-span-12">
                  <Ainput
                    title="Transfer Amount"
                    type="text"
                    handleInputChange={handleInputChange}
                    name="Transfer_Amount"
                    value={formData.Transfer_Amount}
                    className={"shadow-md ring-1"} redlabel={""}
                  />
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
                </div> */}
              </div>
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
                  {responses?.map((response, index) => (
                    <li key={index} className="flex items-center justify-between mb-2">
                      <span>Payment {response?.name}</span>
                      <div className="flex gap-2">
                        <span> {response?.message}</span>
                        <span className="flex items-center gap-2">
                          {response?.status == '1' && <FaCheckCircle className="text-green" />}
                          {response?.status == '0' && <FaTimesCircle className="text-exit" />}
                          {(response?.status != '0' && response?.status != '1') && <FaSpinner className="animate-spin text-yellow" />}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                {!isProcessing && (
                  <div className="flex justify-end mt-4">
                    <Button variant={"outline"} onClick={closeModal} >
                      Close
                    </Button>
                  </div>
                )}
              </>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogSummary} onOpenChange={setisDialogSummary}>
        <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
          <DialogHeader>
            <DialogTitle>Transfer Summary</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4">Transfer From Account:- {formData.Trans_Acc1}
                <div className="col-span-12 flex gap-x-10">
                  <table className="w-full text-sm text-left rtl:text-right">
                    <thead>
                      <tr className="bg-gray-200 text-gray-700">
                        <th>#</th>
                        <th>To Account</th>
                        <th className="text-right">Balance (₹)</th>
                        <th className="text-right">Transfer Amount (₹)</th>
                        <th className="text-right">Final Balance (₹)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SummryObject.map((account, index) => {
                        const balance = parseFloat(account.Balance);
                        const transferAmount = parseFloat(account.TrfAmount);
                        const remainingBalance = balance + transferAmount;
                        totalBalance += balance;
                        totalTrfAmount += transferAmount;

                        return (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{account.FromAcc}</td>
                            <td className="text-right">₹ {isNaN(balance) ? "N/A" : balance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                            <td className="text-right">₹ {isNaN(transferAmount) ? "N/A" : transferAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                            <td className="text-right">₹ {isNaN(remainingBalance) ? "N/A" : remainingBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>

                          </tr>
                        );
                      })}
                      <tr>
                        <td></td>
                        <td>Summary</td>

                        <td className="text-right">₹ {isNaN(totalBalance) ? "N/A" : totalBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                        <td className="text-right">₹ {isNaN(totalTrfAmount) ? "N/A" : totalTrfAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>

                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="col-span-12 flex gap-x-10">
                  <Button variant={"save"} className="mt-6" onClick={sendotpPayment} disabled={isNaN(totalTrfAmount)}>
                    Send Otp
                  </Button>
                  {isNaN(totalTrfAmount) && (<><div className="flex items-end text-exit font-semibold text-md">Transfer amounts can not be N/A please fill the amount in checked accounts</div></>)}
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <Dialog open={isDialogOpenOtppayment} onOpenChange={setIsDialogOpenOtpPayment}>
        <DialogContent className="w-full max-w-screen-md  bg-off dark:bg-input ">
          <DialogHeader>
            <DialogTitle>Login verification</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4">{`Please Enter The OTP Send To XXXXXXXX${Auth?.Mobile_No?.slice(8, 10)}`}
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
                  <Button variant={"save"} className="mt-6" onClick={VerifyOtpPayment}>
                    Submit
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div >
  )
}

export default MainTemplate

