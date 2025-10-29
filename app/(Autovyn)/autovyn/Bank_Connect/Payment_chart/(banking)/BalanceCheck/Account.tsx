"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AccountStatementFetcher from "./Statement";
const AccountBalanceFetcher = ({ accounts, Auth }) => {
  const [balances, setBalances] = useState({});
  const [totalBalance, settotalBalance] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingAccount, setfetchingAccount] = useState("");
  const [selectedAcc, setselectedAcc] = useState("");
  const user = useCurrentUser();
  const [statementShowModal, setStatementShowModal] = useState(false);

  // Mock API call (Replace with your actual API endpoint)
  const checkLiveBalance = async (ACCOUNTNO) => {
    try {
      // if (Auth.User_Level != 3) {
      //   return;
      // }
      setLoading(true);
      setfetchingAccount(ACCOUNTNO);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL_BANK}/vendorpayprocess/CheckLiveBalance`,
        {
          Acc_No: ACCOUNTNO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      setBalances((prev) => ({
        ...prev,
        [ACCOUNTNO]: new Intl.NumberFormat("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(result?.data?.data),
      }));
      setLoading(false);
    } catch (error) {
      // showSideAlert(`${error.response.data.message ? error.response.data.message : "error in fetching balance"}`, "error");
      setLoading(false);
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
      setfetchingAccount("");
    }
  };

  // useEffect(() => {
  const fetchAllBalances = async () => {
    // let updatedBalances = {};

    for (const account of accounts) {
      const balance = await checkLiveBalance(account.ACCOUNTNO);
    }

    setLoading(false);
  };

  // fetchAllBalances();
  // }, [accounts]);
  //   useEffect(() => {
  //     console.log(balances, "balances");
  //     const calculateTotalBalance = () => {
  //       return Object.values(balances).reduce((sum, value) => {
  //         console.log(value, "value");
  //         let numericValue = parseFloat(value.replace(/,/g, "")) || 0;
  //         if (numericValue < 0) {
  //           numericValue = 0;
  //         }
  //         return sum + numericValue;
  //       }, 0);
  //     };
  //     const totalBalance1 = calculateTotalBalance()?.toLocaleString("en-IN", {
  //       minimumFractionDigits: 2,
  //       maximumFractionDigits: 2,
  //     });
  //     settotalBalance(totalBalance1);
  //   }, [balances]);

  useEffect(() => {
    console.log(balances, "balances");

    let totalCurrent = 0;
    let totalCC = 0;

    Object.values(balances).forEach((value) => {
      let numericValue = parseFloat(value.replace(/,/g, "")) || 0;

      if (numericValue >= 0) {
        totalCurrent += numericValue;
      } else {
        totalCC += numericValue; // Keep negative as it is
      }
    });

    settotalBalance({
      current: totalCurrent.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
      cc: totalCC.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    });
  }, [balances]);

  return (
    <>
      <div>
        <div className="p-6 border border-gray-200  w-full rounded-xl shadow-lg bg-white dark:bg-dark dark:bg-gray-800 transition-all duration-300 hover:shadow-xl">
          <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-gray-100">
            Bank Account Balances
          </h2>

          {/* Fetch All Button */}
          <Button
            className="h-8"
            onClick={fetchAllBalances}
            variant={"update"}
            disabled={loading}
          >
            Fetch All Balances
          </Button>

          <div className="grid sm:grid-cols-2 gap-x-4 gird-cols-1">
            {accounts?.map((account) => (
              <div
                key={account.ACCOUNTNO}
                className="mb-2 border-b  border-gray-200 pb-2 flex flex-wrap justify-between items-center transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 rounded-sm"
              >
                <div className="text-gray-700 dark:text-gray-300">
                  Acc-No. {account.ACCOUNTNO} :
                </div>
                <div className="w-1/2">
                  <strong>₹ {balances[account.ACCOUNTNO]}</strong>
                </div>

                <div className="flex gap-2 justify-between">
                  <Button
                    className="h-7"
                    variant={"update"}
                    disabled={loading}
                    onClick={() => checkLiveBalance(account.ACCOUNTNO)}
                    loading={fetchingAccount === account.ACCOUNTNO}
                  >
                    Balance
                  </Button>
                  <Button
                    className="h-7"
                    variant={"update"}
                    disabled={loading}
                    onClick={() => {
                      setStatementShowModal(true);
                      setselectedAcc(account.ACCOUNTNO);
                    }}
                  >
                    Statement
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <Dialog
            open={statementShowModal}
            onOpenChange={setStatementShowModal}
          >
            <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-2xl  h-[650px] ">
              <DialogHeader className="">
                <DialogTitle></DialogTitle>
                <DialogDescription>
                  <AccountStatementFetcher
                    accounts={accounts}
                    Auth={Auth}
                    selectedAcc={selectedAcc}
                  />
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-4 mt-2">
          <div className="p-6 border border-gray-200 rounded-xl shadow-lg bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-xl">
            Total Current Account Balance:{" "}
            <strong>₹ {totalBalance.current}</strong>
          </div>
          <div className="p-6 border border-gray-200 rounded-xl shadow-lg bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-xl">
            Total CC Account Balance: <strong>₹ {totalBalance.cc}</strong>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountBalanceFetcher;
