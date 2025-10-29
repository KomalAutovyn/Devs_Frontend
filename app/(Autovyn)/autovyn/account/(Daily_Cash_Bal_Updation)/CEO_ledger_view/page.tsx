"use client";
import DataTable from "@/components/Templates/reactTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Swal from "sweetalert2";
import AinputDate from "@/components/atoms/dateInput";
import { MdAccountCircle } from "react-icons/md";

export default function page() {
  const [tabledata, setTabledata] = useState([]);
  const [subtabledata, setSubTabledata] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rowata, setRowdata] = useState({});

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

  const [isLoading, setIsLoading] = useState(false);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE: currentDate,
  });
  const [branchdata, setBranchdata] = useState([]);

  useEffect(() => {
    branch();
  }, []);

  const branch = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/branch`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setBranchdata(response.data.Result.Branch);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    showapi();
  }, []);
  const user = useCurrentUser();

  const showapi = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/cash_sheet/getceoledgerreport`,
        {
          date: dates?.DATE,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result.data, "result.dataresult.data");
      if (result.data.Status == "true") {
        setTabledata(result.data.Result);
      } else {
        //   Swal.fire({
        //     icon: "info",
        //     title: "Info!",
        //     text: "There is no data.",
        // });
        setTabledata([]);
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();

  const handleBack = () => {
    history.back();
  };

  //   const extractDatePart = (dateTime) => {
  //     if (dateTime === "1900-01-01T00:00:00.000Z") {
  //         return "";
  //     }
  //     const date = new Date(dateTime);
  //     const day = String(date.getDate()).padStart(2, '0');
  //     const month = String(date.getMonth() + 1).padStart(2, '0');
  //     const year = date.getFullYear();
  //     return `${day}-${month}-${year}`;
  // };;

  const handleDoubleClick = (data) => {
    setRowdata(data);
    setIsDialogOpen(true);
    const locLabel =
      branchdata?.find((loc) => loc.value == data.Loc_Code)?.label ||
      "Unknown Branch";
    setRowdata((prevData) => ({
      ...prevData,
      location: locLabel,
    }));
  };

  const formatCurrency = (value) => {
    if (value === null || value === undefined)
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
      }).format(0);
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(value);
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center px-1 font-medium text-base lg:text-xl text-pretty uppercase">
                <MdAccountCircle
                  size={26}
                  title="CEO Ledger"
                />
                <div className="ml-1">CEO ledger wise view</div>
              </div>
              <div className="mt-2 lg:flex md:flex sm:mt-0">
                <div className="-mt-2 flex">
                  <Ainput
                    type="date"
                    name="DATE"
                    className="bg-body-color"
                    value={dates.DATE}
                    handleInputChange={handleDateChange}
                  />
                  <Button
                    variant={"save"}
                    className="mt-2 ml-4"
                    color="primary"
                    onClick={showapi}
                  >
                    show
                  </Button>
                </div>
                <Button variant="print" className="ml-4" onClick={handleBack}>
                  back
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 mt-1 gap-2">
          {tabledata.map((data, index) => {
            const locLabel =
              branchdata?.find((loc) => loc.value == data.Loc_Code)?.label ||
              "Unknown Branch";
            return (
              <div
                key={index}
                onDoubleClick={() => handleDoubleClick(data)}
                className="lg:col-span-4 hover:cursor-pointer md:col-span-6 col-span-12 gap-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg p-2"
              >
                <div className=" flex justify-between bg-white dark:bg-primary dark:bg-opacity-10 rounded ">
                  <span className="ml-2 mr-2 font-semibold">{locLabel}</span>
                  <span className="ml-2 mr-2 font-semibold">
                    {data?.user_name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Opening Balance</span>
                  <span>
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                    }).format(data.Opening_Bal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Closing Balance</span>
                  <span>
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                    }).format(data.Closing_Bal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Physical Balance</span>
                  <span>
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                    }).format(data.Physical_Bal)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Cash Short/Excess</span>
                  <span
                    className={`ml-2 font-bold ${
                      data.Cash_Short < 0
                        ? "text-exit"
                        : data.Cash_Short > 0
                        ? "text-primary"
                        : "text-save"
                    }`}
                  >
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                    }).format(data.Cash_Short)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop bg-off max-w-screen-md xs:h-auto overflow-y-scroll">
          <DialogHeader>
            <DialogTitle className="mt-2 ml-3 flex">Detail</DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div
                style={{ maxHeight: "500px", overflowY: "scroll" }}
                className="grid grid-cols-12 gap-2 p-4"
              >
                <div className=" uppercase col-span-12 flex items-center justify-center">
                  <div>{rowata?.location}</div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">Account Date</div>
                  <div className="text-end">{rowata?.Acnt_Date}</div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">Opening Balance</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Opening_Bal)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">Cash Receipt</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Cash_Receipt)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">Cash Payment</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Cash_Payment)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">Bank Deposit</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.bank_deposit)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">Closing Balance</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Closing_Bal)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">Physical Balance</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Physical_Bal)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">500 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_500)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">200 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_200)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">100 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_100)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">50 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_50)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">20 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_20)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">10 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_10)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">5 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_5)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">2 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_2)}
                  </div>
                </div>
                <div className=" uppercase lg:col-span-6 md:col-span-6 col-span-12 flex">
                  <div className="w-40 font-semibold">1 Rupees</div>
                  <div className="text-end">
                    {formatCurrency(rowata?.Note_1)}
                  </div>
                </div>
                <div className=" uppercase col-span-12 flex">
                  <div className="w-40 font-semibold">Cash Short/Excess</div>
                  <div
                    className={`text-end font-bold ${
                      rowata?.Cash_Short < 0
                        ? "text-exit"
                        : rowata?.Cash_Short > 0
                        ? "text-primary"
                        : "text-save"
                    }`}
                  >
                    {formatCurrency(rowata?.Cash_Short)}
                  </div>
                </div>
                <div className=" uppercase col-span-12 flex">
                  <div className="w-40 font-semibold">Remark</div>
                  <div className="text-end">{rowata?.Remark ?? "N/A"}</div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
