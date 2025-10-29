"use client";

import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import { RxCross1 } from "react-icons/rx";
import { useEffect, useState } from "react";
import { BsCurrencyRupee } from "react-icons/bs";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import { Checkbox } from "antd";
import Swal from "sweetalert2";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import HashloaderComponent from "@/components/Templates/hashloader";
import ATextArea from "@/components/atoms/textArea";
import { error } from "console";
import { MdAccountCircle } from "react-icons/md";

const Page = () => {
  const user = useCurrentUser();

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
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [Error, setError] = useState("");
  const [otp, setOtp] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(120);
  const [formData, setFormData] = useState({
    empcode: user?.EMPCODE,
    otp: "",
    user_code: user?.id,
    Loc_Code: user?.branch,
    Cash_Ledg: "",
    Acnt_Date: currentDate,
    Opening_Bal: "",
    Cash_Receipt: "",
    Cash_Payment: "",
    bank_deposit: "",
    Closing_Bal: "",
    Physical_Bal: "",
    Cash_Short: "",
    Cash_Access: 0,
    Note_2000: 0,
    Note_500: 0,
    Note_200: 0,
    Note_100: 0,
    Note_50: 0,
    Note_20: 0,
    Note_10: 0,
    Note_5: 0,
    Note_2: 0,
    Note_1: 0,
    Qty_2000: 0,
    Qty_500: 0,
    Qty_200: 0,
    Qty_100: 0,
    Qty_50: 0,
    Qty_20: 0,
    Qty_10: 0,
    Qty_5: 0,
    Qty_2: 0,
    Qty_1: 0,
    Remark: "",
    Day_Close: false,
    Close_Time: "",
    CSI_Receipt: "",
    BC_Receipt: "",
  });

  const denominations = [500, 200, 100, 50, 20, 10, 5, 2, 1];

  const handleQuantityChange = (note, value) => {
    const quantity = Number(value);
    setFormData((prev) => ({
      ...prev,
      [`Qty_${note}`]: quantity,
      [`Note_${note}`]: quantity ? quantity * note : 0,
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const totalAmount = denominations
    .reduce((acc, note) => {
      return acc + (formData[`Note_${note}`] || 0);
    }, 0)
    .toFixed(2);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      Physical_Bal: totalAmount,
    }));
  }, [totalAmount]);

  useEffect(() => {
    closbal();
  }, [
    formData.Opening_Bal,
    formData.Cash_Receipt,
    formData.Cash_Payment,
    formData.bank_deposit,
  ]);
  const closbal = () => {
    const Opening_Bal1 = parseFloat(formData?.Opening_Bal || 0);
    const Cash_Receipt1 = parseFloat(formData?.Cash_Receipt || 0);
    const Cash_Payment1 = parseFloat(formData?.Cash_Payment || 0);
    const bank_deposit = parseFloat(formData?.bank_deposit || 0);
    const total = Opening_Bal1 + Cash_Receipt1 - Cash_Payment1 - bank_deposit;
    console.log(total, "totaltotal");

    setFormData((prev) => ({
      ...prev,
      Closing_Bal: total,
    }));
    console.log(formData?.Closing_Bal, "bal");
  };

  useEffect(() => {
    short_eccess_amount();
  }, [totalAmount, formData.Closing_Bal]);

  const short_eccess_amount = () => {
    const phybal = parseFloat(totalAmount || 0);
    const Closing_Bal1 = parseFloat(formData?.Closing_Bal || 0);
    const total = Closing_Bal1 - phybal;
    console.log(total, "totaltotal");
    setFormData((prev) => ({
      ...prev,
      Cash_Short: total,
    }));
    // console.log(formData?.Cash_Short,"bal")
  };

  const handleInputChange1 = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    getclosingbalance();
  }, []);

  const getclosingbalance = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/cash_sheet/getClosingBal`,
        {
          loc_code: user?.branch,
          user_code: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(response, "Data fatch successfully.");
      const data = response.data.Result.Closing_Bal;
      setFormData((prev) => ({
        ...prev,
        Opening_Bal: data,
      }));
      console.log(response, "Data saved successfully.");
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };
  const [timerId, setTimerId] = useState(null);

  const sandotponsubmit = async () => {
    setIsDialogOpen(true);
    setTimeRemaining(120);
    setError("");

    if (timerId) {
      clearInterval(timerId);
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/cash_sheet/sendOtp`,
        {
          empcode: formData?.empcode,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      if (response.data.Status === "false") {
        setIsDialogOpen(false);
        Swal.fire({
          icon: "warning",
          title: "Warning!",
          text: `${response.data.Message}`,
        });
      } else {
        setOtp(response.data.Otp);
        console.log(response, "Data saved successfully.");
        const timerId = setInterval(() => {
          setTimeRemaining((prev) => {
            if (prev <= 1) {
              clearInterval(timerId);
              setOtp(null); // Invalidate the OTP
              setError("OTP has expired. Please request a new OTP.");
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        // Store timerId to clear it later if needed
        setTimerId(timerId); // You'll need to create a state for timerId
      }
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  // You'll also need a state to hold the timerId

  const resendotp = async () => {
    setIsDialogOpen(true);
    setTimeRemaining(120);
    setError("");
    setFormData((prev) => ({
      ...prev,
      otp: "",
    }));
    if (timerId) {
      clearInterval(timerId);
    }
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/cash_sheet/sendOtp`,
        {
          empcode: formData?.empcode,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (response.data.Status === "false") {
        setIsDialogOpen(false);
        Swal.fire({
          icon: "warning",
          title: "Warning!",
          text: `${response.data.Message}`,
        });
      } else {
        setOtp(response.data.Otp);
        console.log(response, "Data saved successfully.");
        const timerId = setInterval(() => {
          setTimeRemaining((prev) => {
            if (prev <= 1) {
              clearInterval(timerId);
              setOtp(null); // Invalidate the OTP
              setError("OTP has expired. Please request a new OTP.");
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        // Store timerId to clear it later if needed
        setTimerId(timerId); // You'll need to create a state for timerId
      }
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const savedata = async () => {
    if (otp != formData.otp) {
      return setError("please Enter Correct OTP");
    }
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/cash_sheet/savecashsheet`,
        {
          formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response, "Data saved successfully.");
      if (response.data.Status == "true") {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Data Submit successfully.",
        });
        refresh();
        getclosingbalance();
        setIsDialogOpen(false);
        setError("");
        setIsLoading(false);
      } else if (response.data.Status == "false") {
        Swal.fire({
          icon: "warning",
          title: " Warning!",
          text: `${response.data.Message}`,
        });
        refresh();
        getclosingbalance();
        return setError("Please Enter Correct OTP");
      }
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const refresh = () => {
    setFormData({
      empcode: user?.EMPCODE,
      otp: "",
      user_code: user?.id,
      Loc_Code: user?.branch,
      Cash_Ledg: "",
      Acnt_Date: currentDate,
      Opening_Bal: "",
      Cash_Receipt: "",
      Cash_Payment: "",
      bank_deposit: "",
      Closing_Bal: "",
      Physical_Bal: "",
      Cash_Short: "",
      Cash_Access: 0,
      Note_2000: 0,
      Note_500: 0,
      Note_200: 0,
      Note_100: 0,
      Note_50: 0,
      Note_20: 0,
      Note_10: 0,
      Note_5: 0,
      Note_2: 0,
      Note_1: 0,
      Qty_2000: 0,
      Qty_500: 0,
      Qty_200: 0,
      Qty_100: 0,
      Qty_50: 0,
      Qty_20: 0,
      Qty_10: 0,
      Qty_5: 0,
      Qty_2: 0,
      Qty_1: 0,
      Remark: "",
      Day_Close: false,
      Close_Time: "",
      CSI_Receipt: "",
      BC_Receipt: "",
    });
  };

  return (
    <>
      <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="px-1 flex items-center gap-2 font-semibold text-base lg:text-xl text-pretty uppercase">
            <MdAccountCircle
              size={28}
              className="text-green-600 dark:text-green-400"
            />
            Daily Cash Balance Updation
          </div>
          <div>
            <Button
              className="mr-1"
              variant={"update"}
              onClick={sandotponsubmit}
            >
              submit
            </Button>
            <Button
              className="mr-1"
              variant={"print"}
              onClick={() => {
                history.back();
              }}
            >
              back
            </Button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2">
        <div className="lg:col-span-7 col-span-12">
          <div className="col-span-12 py-1 lg:text-base text-sm flex justify-between bg-white dark:bg-dark mt-1 font-bold px-6">
            <span>Currency Denomination</span>
          </div>
          <div className="grid grid-cols-12 shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded mt-1 gap-x-4">
            <hr className="col-span-12" />
            <div className="col-span-12 py-2 dark:bg-dark rounded font-bold text-sm flex justify-between px-6">
              <span>Note</span>
              <span></span>
              <span className="">Quantity</span>
              <span></span>
              <span className="text-end">Total </span>
            </div>
            <hr className="col-span-12" />
            {denominations.map((note) => (
              <div
                key={note}
                className="col-span-12 font-bold text-sm flex justify-between px-6"
              >
                <span className="mt-2 w-20">{note}</span>
                <span className="">
                  <RxCross1 className="mt-2" />
                </span>
                <span className="">
                  <input
                    type="number"
                    className="border-none dark:bg-input w-full mt-1 py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                    placeholder="Quantity"
                    value={formData[`Qty_${note}`] || ""}
                    onChange={(e) => handleQuantityChange(note, e.target.value)}
                  />
                </span>
                <span className="">=</span>
                <span className="flex mt-2 w-40 justify-end">
                  <BsCurrencyRupee className="mt-1" />
                  {(formData[`Note_${note}`] || 0).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="col-span-12 mt-5">
              <hr />
            </div>
            <div className="col-span-12 mb-1  font-bold text-sm flex justify-between px-6">
              <span className="mt-2"></span>
              <span></span>
              <span className="mt-2 lg:text-base text-sm">
                Physical Balance
              </span>
              <span></span>
              <span className="mt-2 lg:text-base text-sm flex">
                <BsCurrencyRupee className="mt-1" />
                {totalAmount}
              </span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 col-span-12 mt-1">
          <div className="bg-white lg:text-base text-sm  py-1 dark:bg-dark rounded px-6 font-bold col-span-12">
            Cash Summary
          </div>
          <div className="grid grid-cols-12  shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded mt-1">
            <hr className="col-span-12" />
            <div className="col-span-12  flex justify-between px-2 font-bold py-1">
              <span>Date</span>
              <span>
                <input
                  name="Acnt_Date"
                  type="date"
                  disabled={true}
                  value={formData.Acnt_Date}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input py-0.5 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="date"
                  onChange={handleInputChange}
                />
              </span>
            </div>
            <hr className="col-span-12 -mt-1 mb-1" />
            <div className=" rounded px-2 flex justify-between font-bold col-span-12">
              <span className="text-ellipsis whitespace-nowrap mt-1 text-sm">
                Opening Balance
              </span>
              <span>
                <input
                  name="Opening_Bal"
                  type="number"
                  disabled={true}
                  value={Number(formData.Opening_Bal).toFixed(2)}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input  py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onChange={handleInputChange}
                />
              </span>
            </div>
            <div className=" rounded px-2 flex justify-between font-bold col-span-12">
              <span className="text-ellipsis whitespace-nowrap mt-1 text-sm">
                Cash Receipt
              </span>
              <span>
                <input
                  name="Cash_Receipt"
                  type="number"
                  value={formData.Cash_Receipt}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onFocus={(e) => {
                    e.target.value = formData.Cash_Receipt;
                  }}
                  onBlur={(e) => {
                    const value = parseFloat(e.target.value) || 0;
                    e.target.value = value.toFixed(2);
                    handleInputChange({
                      target: { name: "Cash_Receipt", value: e.target.value },
                    });
                  }}
                  onChange={(e) => handleInputChange(e)}
                />
              </span>
            </div>
            <div className=" rounded px-2 flex justify-between font-bold col-span-12">
              <span className="text-ellipsis whitespace-nowrap mt-1 text-sm">
                Cash Payment
              </span>
              <span>
                <input
                  name="Cash_Payment"
                  type="number"
                  value={formData.Cash_Payment}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onFocus={(e) => {
                    e.target.value = formData.Cash_Payment;
                  }}
                  onBlur={(e) => {
                    const value = parseFloat(e.target.value) || 0;
                    e.target.value = value.toFixed(2);
                    handleInputChange({
                      target: { name: "Cash_Payment", value: e.target.value },
                    });
                  }}
                  onChange={(e) => handleInputChange(e)}
                />
              </span>
            </div>
            <div className=" rounded px-2 flex justify-between font-bold col-span-12">
              <span className="text-ellipsis whitespace-nowrap mt-1 text-sm">
                Cash Deposit In Bank
              </span>
              <span>
                <input
                  name="bank_deposit"
                  type="number"
                  value={formData.bank_deposit}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onFocus={(e) => {
                    e.target.value = formData.bank_deposit;
                  }}
                  onBlur={(e) => {
                    const value = parseFloat(e.target.value) || 0;
                    e.target.value = value.toFixed(2);
                    handleInputChange({
                      target: { name: "bank_deposit", value: e.target.value },
                    });
                  }}
                  onChange={(e) => handleInputChange(e)}
                />
              </span>
            </div>
            <div className=" rounded px-2 flex justify-between font-bold col-span-12">
              <span className="text-ellipsis whitespace-nowrap mt-1 text-sm">
                Closing Balance
              </span>
              <span>
                <input
                  name="Closing_Bal"
                  value={Number(formData.Closing_Bal).toFixed(2)}
                  type="number"
                  disabled={true}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input  py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onChange={handleInputChange}
                />
              </span>
            </div>
          </div>

          <div className="bg-white mt-2 py-1 dark:bg-dark rounded px-6 font-bold col-span-12">
            Difference In Cash
          </div>
          <div className="grid grid-cols-12 shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded mt-1">
            <div className="rounded mb-1 px-2 flex justify-between font-bold  col-span-12">
              <span className="text-ellipsis whitespace-nowrap mt-2 text-sm">
                Cash Short/Excess
              </span>
              <span>
                <span></span>
                <input
                  name="Cash_Short"
                  type="number"
                  disabled={true}
                  value={Number(formData.Cash_Short).toFixed(2)}
                  className={`border-none text-right w-full rounded dark:bg-input mt-1 py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none ${
                    Number(formData.Cash_Short) > 0
                      ? "text-exit"
                      : Number(formData.Cash_Short) < 0
                      ? "text-primary"
                      : "text-save"
                  }`}
                  placeholder="Amount"
                  onChange={handleInputChange}
                />
              </span>
            </div>
            {/* <div className="rounded flex px-2 font-bold  col-span-12">
                            <span className="mt-2">
                                <Acheckbox
                                          name="Day_Close"
                                          value={formData.Day_Close}
                                          handleInputChange={handleInputChange1}
                                ></Acheckbox>

                            </span>
                            <span className="text-ellipsis whitespace-nowrap mt-2 text-sm">Day Close (OTP Verification)</span>
                        </div> */}
          </div>
          <div className="grid grid-cols-12 pl-2 pr-2  dark:bg-primary shadow-signUp dark:bg-opacity-10 rounded  mt-2 pb-2">
            <div className="col-span-12  ">
              <span className="text-ellipsis whitespace-nowrap mr-2 font-bold text-sm">
                Remark
              </span>
              <input
                name="Remark"
                type="text"
                className="border-none w-full rounded dark:bg-input mt-1 py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                placeholder="Remark"
                value={formData?.Remark}
                onChange={handleInputChange}
              />
              {/* <ATextArea  title="remark" name="Remark"
                                  
                                    onChange={handleInputChange}
                                    ></ATextArea> */}
            </div>
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off  max-w-screen-md xs:h-auto  overflow-y-scroll">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3 flex ">
              {" "}
              <DialogTitle>Please Fill the OTP</DialogTitle>
            </DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div className="grid grid-cols-12  gap-2 p-4">
                <div className="flex col-span-12 justify-between">
                  <div className="col-span-12 text-exit">{Error}</div>
                  <div className="col-span-12 text-lg text-exit">
                    {Math.floor(timeRemaining / 60)}:
                    {("0" + (timeRemaining % 60)).slice(-2)}
                  </div>
                </div>

                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Ainput
                    title="OTP"
                    type="text"
                    name="otp"
                    disabled={
                      Error == "OTP has expired. Please request a new OTP."
                        ? true
                        : false
                    }
                    value={formData.otp}
                    handleInputChange={handleInputChange1}
                  ></Ainput>
                </div>
                <div className="lg:col-span-6 md:col-span-6 col-span-12">
                  <Button
                    className="lg:mt-6 md:mt-6 mt-2"
                    variant={"update"}
                    onClick={savedata}
                    disabled={
                      Error == "OTP has expired. Please request a new OTP."
                        ? true
                        : false
                    }
                  >
                    submit
                  </Button>
                  <Button
                    className="lg:mt-6 md:mt-6 mt-2 ml-4"
                    variant={"save"}
                    onClick={resendotp}
                  >
                    resend otp
                  </Button>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};

export default Page;
