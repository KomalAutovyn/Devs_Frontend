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
  { Header: "S. no.", accessor: "aaaaaaaaaaa" },
  { Header: "Location", accessor: "Location" },
  { Header: "Ledger Name", accessor: "LedgerName" },
  { Header: "Invoice No.", accessor: "TV_PUR_INV" },
  { Header: "Invoice Date", accessor: "PurDate" },
  { Header: "Registration No.", accessor: "VEHREGNO" },
  { Header: "Evaluator Name", accessor: "EvalName" },
  { Header: "Vehicle Type", accessor: "VEH_TYPE" },
  {
    Header: "Purchase Cost",
    accessor: "PURCHASE_COST",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "SGST",
    accessor: "d",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "CGST",
    accessor: "f",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "IGST",
    accessor: "b",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Round Off",
    accessor: "a",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "MGA Exp.",
    accessor: "PUR_MGA_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Insurance Exp.",
    accessor: "PUR_INS_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Certification Exp.",
    accessor: "PUR_WARR_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "RF",
    accessor: "RF",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Exchange Exp.",
    accessor: "PUR_EXCH_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Interest Exp.",
    accessor: "PUR_INTEREST_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Other Exp.",
    accessor: "PUR_OTHER_EXP",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  { Header: "Remark", accessor: "REMARKS" },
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
    DATE_FROM: "2021-03-01",
    DATE_TO: currentDate,
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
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
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PurReport`,
        {
          DateFrom: dates.DATE_FROM,
          DateTo: dates.DATE_TO,
          Loc_Code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result);
      setTabledata(result.data?.data);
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
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                PURCHASE REGISTER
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
          </div>
          <DataTable
            columns={columns}
            data={tabledata}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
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
