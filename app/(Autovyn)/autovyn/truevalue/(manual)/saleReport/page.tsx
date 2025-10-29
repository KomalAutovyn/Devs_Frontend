"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { HashLoader } from "react-spinners";
import { Dialog, DialogContent } from "@radix-ui/react-dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { FaBalanceScale } from "react-icons/fa";

const columns = [
  { Header: "Registration No.", accessor: "VEHREGNO" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Customer Type", accessor: "SALE_CUST_TYPE" },
  { Header: "Customer Name", accessor: "LedgerNameSale" },
  { Header: "DSE Name", accessor: "DSENAME" },
  { Header: "Financier Name", accessor: "FinancierName" },
  { Header: "Vehicle Type", accessor: "VEH_TYPE" },
  {
    Header: "Sale Month",
    accessor: (row) => `${row.SaleMonth} - ${row.SaleYear}`,
  },
  { Header: "TAT(in Days)", accessor: "Tat" },
  {
    Header: "Purchase Value",
    accessor: "PURCHASE_COST",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase RF Cost",
    accessor: "RF",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase RTO",
    accessor: "PUR_CARR_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase Insurance",
    accessor: "PUR_INS_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase MGA",
    accessor: "PUR_MGA_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase Other Charges",
    accessor: "PUR_OTHER_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase Exchange Charges",
    accessor: "PUR_EXCH_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase Interest Charges",
    accessor: "PUR_INTEREST_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Purchase Total Expense",
    accessor: (row) => {
      const totalPurCost =
        (parseFloat(row.PURCHASE_COST) || 0)
        + (parseFloat(row.RF) || 0)
        + (parseFloat(row.PUR_CARR_EXP) || 0)
        + (parseFloat(row.PUR_MGA_EXP) || 0)
        + (parseFloat(row.PUR_OTHER_EXP) || 0)
        + (parseFloat(row.PUR_EXCH_EXP) || 0)
        + (parseFloat(row.PUR_INTEREST_EXP) || 0)
        + (parseFloat(row.PUR_INS_EXP) || 0)
      return totalPurCost.toFixed(2);
    },
  },
  
  {
    Header: "Gross Margin",
    accessor: (row) => {
      const totalCost =
        (parseFloat(row.Inv_Amt) || 0) - (parseFloat(row.PURCHASE_COST) || 0);
      return totalCost.toFixed(2);
    },
    Cell: ({ value }) => <div className="text-right">{value}</div>,
  },
  {
    Header: "Finance DO Amount",
    accessor: "FIN_DO_AMT",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "RTO Charges",
    accessor: "SALE_RTO",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  
  {
    Header: "Insurance",
    accessor: "SALE_INS",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Accessories",
    accessor: "MO1",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Sale Rf",
    accessor: "MO2",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Total Other Costs",
    accessor: (row) => {
      const totalCost =
        (parseFloat(row.SALE_EW) || 0) + (parseFloat(row.SALE_PUC) || 0);
      return totalCost.toFixed(2);
    },
    Cell: ({ value }) => <div className="text-right">{value}</div>,
  },
  {
    Header: "Sale Value",
    accessor: "Inv_Amt",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "RTO Advance Amount",
    accessor: "MO3",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Total Margin",
    accessor: "TOTAL_MARGIN",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Taxable Value",
    accessor: "TOTAL_VALUE",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Net P&L",
    accessor: "NET_PNL",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "GST",
    accessor: "GST_AMT",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "TCS",
    accessor: "SALE_TCS",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Profit Perc.",
    accessor: (row) => {
      const saleAmount = parseFloat(row.SALE_INV_AMT) || 0;
      const purchaseCost = parseFloat(row.PURCHASE_COST) || 0;
      const rf = parseFloat(row.RF) || 0;
      const purMgaExp = parseFloat(row.PUR_MGA_EXP) || 0;
      const purInsExp = parseFloat(row.PUR_INS_EXP) || 0;
      const purWarrExp = parseFloat(row.PUR_WARR_EXP) || 0;
      const purMngmtExp = parseFloat(row.PUR_MNGMT_EXP) || 0;
      const purExchExp = parseFloat(row.PUR_EXCH_EXP) || 0;
      const purFuelExp = parseFloat(row.PUR_FUEL_EXP) || 0;
      const purInterestExp = parseFloat(row.PUR_INTEREST_EXP) || 0;
      const purOtherExp = parseFloat(row.PUR_OTHER_EXP) || 0;
  
      const totalCost = purchaseCost + rf + purMgaExp + purInsExp + purWarrExp +
        purMngmtExp + purExchExp + purFuelExp + purInterestExp + purOtherExp;
  
      const profit = saleAmount - totalCost;
      const profitPercentage = ((profit / totalCost) * 100).toFixed(2);
      
      return profitPercentage;
    },
    Cell: ({ value }) => <div className="text-right">{value}%</div>,
  }
  
];
const Table1 = () => {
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

  function getNextDate(monthsToAdd = 0, daysToAdd = 1) {
    const today = new Date();
    today.setMonth(today.getMonth() + monthsToAdd);
    today.setDate(today.getDate() + daysToAdd);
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

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getNextDate());
  const [dates, setDates] = useState({
    DATE_FROM: "2024-04-01",
    DATE_TO: currentDate,
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [TotalSale, setTotalSale] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const valueToSend = false;

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    data();
  }, []);

  const data = async () => {
    setIsDialogOpen(true);
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/SaleReport`,
        {
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      console.log(result);
      setTabledata(result.data?.data);
      setTotalSale(result.data?.data?.length)
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
      setIsDialogOpen(false);
    }
  };
  const onDoubleclciked = (row) => {};

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                SALE REGISTER
              </div>
              <Button
                className="mr-1 mb-1"
                variant={"print"}
                onClick={()=>history.back()}
              >
                Back
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-3">
              <label className="flex text-xs font-bold mt-1 mb-1">
                Date From
              </label>
              <DatePicker
                selected={dates.DATE_FROM || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_FROM", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
            <div className="col-span-3">
            <label className="flex text-xs font-bold mt-1 mb-1">
                Date To
              </label>
              <DatePicker
                selected={dates.DATE_TO || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const now = new Date(); // get current time
                    // apply current time to selected date
                    selectedDate.setHours(
                      now.getHours(),
                      now.getMinutes(),
                      now.getSeconds()
                    );

                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())} ${pad(
                      selectedDate.getHours()
                    )}:${pad(selectedDate.getMinutes())}:${pad(
                      selectedDate.getSeconds()
                    )}`;

                    handleDateChange("DATE_TO", formatted); // save date + current time
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
            <div className="col-span-4 mt-6">
              <Button size={"default"} variant={"update"} onClick={data}>
                show
              </Button>
            </div>
            <div className="col-span-12">
             Total Sale - {TotalSale} Units
            </div>
          </div>
          <DataTable columns={columns} data={tabledata} filterPosition="FilterData"
                            numericFilterColumns={[]}/>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="fixed inset-0 flex items-center justify-center bg-transparent bg-opacity-5">
          <DialogHeader>{isLoading && <HashLoader />}</DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Table1;
