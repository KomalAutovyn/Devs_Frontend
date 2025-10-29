"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { HashLoader } from "react-spinners";
import { Dialog, DialogContent } from "@radix-ui/react-dialog";
import { DialogHeader } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import MarutiLogoSVG from "@/components/atoms/MarutiLogoSVG";
import { useReactToPrint } from "react-to-print";
import ImageA from "@/components/atoms/Image";
import { TIMEOUT } from "dns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { FaBalanceScale } from "react-icons/fa";


const columns = [
  { Header: "S. no.", accessor: "aaaaaaaaaaa" },
  { Header: "Location", accessor: "Location" },
  { Header: "Purchase Book", accessor: "PurBook" },
  { Header: "Purchase Invoice No.", accessor: "TV_PUR_INV" },
  { Header: "Purchase Ledger Name", accessor: "LedgerName" },
  { Header: "Purchase Invoice Date", accessor: "PurDate" },
  { Header: "Registration No.", accessor: "VEHREGNO" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  { Header: "Model Name", accessor: "MODEL_VARIANT" },
  { Header: "Model Variant", accessor: "MODEL_VAR" },
  { Header: "Registration Year", accessor: "REG_YEAR" },
  { Header: "km's Driven", accessor: "KM_DRIVEN" },
  { Header: "Evaluator Name", accessor: "EvalName" },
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
    accessor: "SGST",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "CGST",
    accessor: "CGST",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "IGST",
    accessor: "IGST",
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
  {
    Header: "Total Expenses",
    accessor: "", // No direct accessor since it's a calculated column
    Cell: ({ row }) => {
      const {
        PUR_MGA_EXP,
        PUR_INS_EXP,
        PUR_WARR_EXP,
        RF,
        PUR_EXCH_EXP,
        PUR_INTEREST_EXP,
        PUR_OTHER_EXP,
        PUR_CARR_EXP,
      } = row.original; // Accessing original row data

      const total = [
        PUR_MGA_EXP,
        PUR_INS_EXP,
        PUR_WARR_EXP,
        RF,
        PUR_EXCH_EXP,
        PUR_INTEREST_EXP,
        PUR_OTHER_EXP,
        PUR_CARR_EXP,
      ].reduce((sum, val) => sum + parseFloat(val ? val : 0), 0); // Summing all expense values

      return <div className="text-right">{total.toFixed(2)}</div>;
    },
  },
  {
    Header: "Total Cost",
    accessor: "", // No direct accessor since it's a calculated column
    Cell: ({ row }) => {
      const {
        PUR_MGA_EXP,
        PUR_INS_EXP,
        PUR_WARR_EXP,
        RF,
        PUR_EXCH_EXP,
        PUR_INTEREST_EXP,
        PUR_OTHER_EXP,
        PURCHASE_COST,
        PUR_CARR_EXP,
      } = row.original; // Accessing original row data

      const total = [
        PUR_MGA_EXP,
        PUR_INS_EXP,
        PUR_WARR_EXP,
        RF,
        PUR_EXCH_EXP,
        PUR_INTEREST_EXP,
        PUR_OTHER_EXP,
        PURCHASE_COST,
        PUR_CARR_EXP,
      ].reduce((sum, val) => sum + parseFloat(val ? val : 0), 0); // Summing all expense values

      return <div className="text-right">{total.toFixed(2)}</div>;
    },
  },
  {
    Header: "Expected Sale Pr.",
    accessor: "EXPECT_SALEVAL",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  { Header: "Purchase Remark", accessor: "REMARKS" },
  { Header: "Exchange Bonus", accessor: "EXCH_BONUS" },
  { Header: "Exchange Bonus Remark", accessor: "EXCH_BONUS_REMARK" },
  { Header: "Vehicle Price", accessor: "VEHICLE_PRICE" },
  { Header: "Vehicle Price Remark", accessor: "VEHICLE_PRICE_REMARK" },
  { Header: "Forclose Amount", accessor: "FORECLOSE_AMT" },
  { Header: "Forclose Amount Remark", accessor: "FORECLOSE_AMT_REMARK" },
  { Header: "HP Cancel", accessor: "HP_CANCEL" },
  { Header: "HP Cancel Remark", accessor: "HP_CANCEL_REMARK" },
  { Header: "NOC Deposit", accessor: "NOC_DEPOSIT" },
  { Header: "NOC Deposit Remark", accessor: "NOC_DEPOSIT_REMARK" },
  { Header: "RC Deposit", accessor: "RC_DEPOSIT" },
  { Header: "RC Deposit Remark", accessor: "RC_DEPOSIT_REMARK" },
  { Header: "Backlog", accessor: "BACKLOG" },
  { Header: "Backlog Remark", accessor: "BACKLOG_REMARK" },
  { Header: "Tax Error", accessor: "TAX_ERROR" },
  { Header: "Tax Error Remark", accessor: "TAX_ERROR_REMARK" },
  { Header: "Challan", accessor: "CHALLAN_REQ" },
  { Header: "Challan Remark", accessor: "Challan Remark" },
  { Header: "CNG Retesting", accessor: "CNG_RETESTING" },
  { Header: "CNG Retesting Remark", accessor: "CNG_RETESTING_REMARK" },
  { Header: "CNG Entry Charg.", accessor: "CNG_ENTRY_CHRG" },
  { Header: "CNG Entry Charg. Remark", accessor: "CNG_ENTRY_CHRG_REMARK" },
  { Header: "Remaining Amount", accessor: "Remaining_Amt" },
  { Header: "Transfer In New Car", accessor: "TRNSFER_NEW_CAR" },
  { Header: "Transfer In New Car Remark", accessor: "TRNSFER_NEW_CAR_REMARK" },
  { Header: "NOC Deposit Refund", accessor: "NOC_DEPOSIT_REFUND" },
  { Header: "NOC Deposit Refund Remark", accessor: "NOC_DEPOSIT_REMARK_REFUND" },
  { Header: "RC Deposit Refund", accessor: "RC_DEPOSIT_REFUND" },
  { Header: "RC Deposit Refund Remark", accessor: "RC_DEPOSIT_REMARK_REFUND" },
  { Header: "ForeClose Refund Amount", accessor: "FORECLOSE_AMT_REFUND" },
  { Header: "ForeClose Refund Amount Remark", accessor: "FORECLOSE_AMT_REMARK_REFUND" },
  { Header: "Sale Book", accessor: "SaleBook" },
  { Header: "Sale Invoice No.", accessor: "TV_SALE_INV" },
  { Header: "Sale Ledger Name", accessor: "LedgerNameSale" },
  { Header: "Mobile No", accessor: "SALE_CUST_MOB" },
  { Header: "Customer Add.", accessor: "SALE_CUST_ADD" },
  { Header: "City", accessor: "SaleCity" },
  { Header: "State", accessor: "SaleState" },
  { Header: "Customer Pin Code", accessor: "SALE_CUST_PIN" },
  { Header: "Customer Pan Card", accessor: "SALE_CUST_PAN" },
  { Header: "Customer Gst No.", accessor: "SALE_CUST_GST" },
  { Header: "Sale Invoice Date", accessor: "SaleDate" },
  { Header: "File No", accessor: "FILE_NO" },
  { Header: "Sale Financier", accessor: "SaleFinancier" },
  { Header: "Sale Fin Type", accessor: "SaleFintype" },
  { Header: "Sale DO No.", accessor: "SALE_FIN_DONO" },
  { Header: "Sale DSE Name", accessor: "DSENAME" },
  {
    Header: "Taxable",
    accessor: "Basic_Price",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "TOTAL MARGIN",
    accessor: "Assessable_Rate",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },

  {
    Header: "SGST",
    accessor: "sgstSale",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "CGST",
    accessor: "cgstSale",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "IGST",
    accessor: "igstSale",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Invoice Amount",
    accessor: "Inv_Amt",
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
    Header: "Insurance Charges",
    accessor: "SALE_INS",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "EW Charges",
    accessor: "SALE_EW",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Other Charges",
    accessor: "SALE_OC",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "MGA Charges",
    accessor: "MO1",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "RF Cost",
    accessor: "MO2",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Sale Discount",
    accessor: "SALE_DISC",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Total CTC",
    accessor: "TTL_CTC",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Round Off",
    accessor: "RoundOffSale",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Fin DO Amt",
    accessor: "FIN_DO_AMT",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Fin PF Chrgs",
    accessor: "FIN_PF_CHRG",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },
  {
    Header: "Net Fin Amt",
    accessor: "NET_FIN_AMT",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },

  {
    Header: "NET PNL",
    accessor: "NET_PNL",
    Cell: ({ value }) => (
      <div className="text-right">
        {parseFloat(value ? value : 0).toFixed(2)}
      </div>
    ),
  },

  { Header: "Sale Remark", accessor: "SALE_REMARKS" },
];
const Table1 = () => {
  const [dateTime, setDateTime] = useState("");
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const options = { year: "numeric", month: "long", day: "numeric" };
      const formattedDate = now.toLocaleDateString("en-US", options);
      const formattedTime = now.toLocaleTimeString("en-US", { hour12: false });
      const formattedDateTime = `${formattedDate} ${formattedTime}`;
      setDateTime(formattedDateTime);
    };

    updateDateTime();
    const intervalId = setInterval(updateDateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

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
    DATE_FROM: todayOneMonthBackDate,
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

  const [purchase, SetPurchase] = useState({});

  useEffect(() => {
    data();
  }, []);
  const data = async () => {
    setIsDialogOpen(true);
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/IcmRegisterNew`,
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
      console.log(result, "IcmRegister");
      setTabledata(result.data?.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
      setIsDialogOpen(false);
    }
  };

  const [data1, setData1] = useState([]);
  const printdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PrintData`,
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
      console.log(result.data, "printdaat");
      setData1(result.data.a[0][0]);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };

  useEffect(() => {
    printdata();
  }, []);

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const onDoubleclciked = (row: any) => {
    SetPurchase(row);
    const totalconst = [
      row.PUR_MGA_EXP,
      row.PUR_INS_EXP,
      row.PUR_WARR_EXP,
      row.RF,
      row.PUR_EXCH_EXP,
      row.PUR_INTEREST_EXP,
      row.PUR_OTHER_EXP,
      row.PUR_CARR_EXP,
    ].reduce((sum, val) => sum + parseFloat(val ? val : 0), 0);

    SetPurchase({
      ...row,
      total: totalconst,
    });
  };
  useEffect(() => {
    if (purchase && Object.keys(purchase).length > 0) {
      handlePrint();
    }
  }, [purchase]);

  return (
    <>
      <div className="">
        <div className={`${isLoading ? "blur-[1px]" : ""}`}>
          <div className="">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                DELIVERY REGISTER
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
              onRowDoubleClick={onDoubleclciked}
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

      {/* hidden print:block */}
      <div className="hidden print:block" ref={componentRef}>
        <div className="grid grid-cols-12 justify-between ml-2 mr-2 mt-2">
          <div className="col-span-2 flex align-text-bottom justify-center">
            {/* <ImageA alt="image" src="/logo.png" height={80} width={100} className="h-16" /> */}
          </div>
          <div className="col-span-8">
            <p className="flex justify-center uppercase text-2xl text-center font-medium">
              {data1?.Comp_Name}
            </p>
            <p className="flex justify-center uppercase font-serif  -mt-1">
              {data1?.Godw_Add2}
            </p>
            <p className="flex justify-center uppercase font-serif -mt-1">
              {data1?.Godw_Add3}
            </p>
            <p className="flex justify-center uppercase font-serif -mt-1">
              {data1?.Godw_Name}
            </p>
            <p className="flex justify-center uppercase font-serif -mt-1 ">
              {data1?.Godw_Add1}
            </p>
          </div>
          <div className="col-span-2 flex align-text-bottom justify-center relative">
            {/* <ImageA alt="image" src="/images.png" className="object-contain h-full w-full mt-4 -ml-6" /> */}
            {/* <MarutiLogoSVG  height={10} width={20}/> */}
          </div>
        </div>
        <div className="grid grid-cols-12 justify-between ml-2 mr-2">
          <div className="col-span-3  justify-center">
            <p className="flex justify-start uppercase -mt-1">
              cin: - {data1?.GST_No}
            </p>
            <p className="flex justify-start uppercase -mt-1 ">
              {" "}
              Date: - {getCurrentDate()}
            </p>
          </div>
          <div className="col-span-6 ">
            <p className="flex justify-center uppercase text-base -mt-1">
              {""}
            </p>
          </div>
          <div className="col-span-3  justify-start">
            <p className="flex justify-start uppercase -mt-1 ">
              pan: - {data1?.PAN_No}
            </p>
            <p className="flex justify-start uppercase text-sm  -mt-1 ">
              gstin: - {data1?.GST_No}
            </p>
          </div>
        </div>

        <hr className=" ml-2 mr-2 mt-1" />

        <div className="grid grid-cols-12 gap-2 ml-2 mr-2">
          <div className="col-span-6 border border-gray-300 p-2">
            <h2 className="text-lg font-bold ">PURCHASE INFORMATION</h2>
            <table className="min-w-full divide-y divide-gray-200">
              <tbody>
                <tr className="bg-gray-50">
                  <td
                    style={{ width: "40%" }}
                    className="border border-body-color capitalize text-xs px-2 font-bold"
                  >
                    Purchase Ledger Name
                  </td>
                  <td
                    style={{ width: "60%" }}
                    className="border border-body-color capitalize text-xs px-2"
                  >
                    {purchase.LedgerName}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-[13px] font-bold px-2">
                    Registration No
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.VEHREGNO}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs font-bold px-2">
                    Purchase Book
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.PurBook}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Purchase Invoice No
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.TV_PUR_INV}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Purchase Invoice Date
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.PurDate}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Chassis No
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.CHAS_NO}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Engine No
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.ENGINE_NO}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Model Name
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.MODEL_VARIANT}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Model Variant
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.MODEL_VAR}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Registration Year
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.REG_YEAR}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    KM's Driven
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.KM_DRIVEN}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Purchase Cost
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.PURCHASE_COST}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SGST
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.SGST?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    CGST
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.CGST?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    IGST
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.IGST?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    MGA EXP
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.PUR_MGA_EXP?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Insurance EXP
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.PUR_INS_EXP?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    RTO EXP
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase.PUR_CARR_EXP?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    RF
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.RF?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Exchange EXP
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.PUR_EXCH_EXP
                      ? purchase.PUR_EXCH_EXP.toFixed(2)
                      : "0.00"}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Interest EXP
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.PUR_INTEREST_EXP
                      ? purchase.PUR_INTEREST_EXP.toFixed(2)
                      : "0.00"}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Other EXP
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.PUR_OTHER_EXP
                      ? purchase.PUR_OTHER_EXP.toFixed(2)
                      : "0.00"}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Total Expenses
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.total?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Total Cost
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {(purchase.total + purchase.PURCHASE_COST).toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Expected Sale PR
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.EXPECT_SALEVAL
                      ? purchase.EXPECT_SALEVAL.toFixed(2)
                      : "0.00"}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    Purchase Remark
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.REMARKS}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="col-span-6 border border-gray-300 p-2 ">
            <h2 className="font-bold text-lg">SALE INFORMATION</h2>
            <hr className="w-full opacity-10" />
            <table className="min-w-full divide-y divide-gray-200 ">
              <tbody>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE BOOK
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SaleBook}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE INVOICE NO.
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.TV_SALE_INV}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE LEDGER NAME
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.LedgerNameSale}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    MOBILE NO.
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_CUST_MOB}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    CUSTOMER ADD.
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_CUST_ADD}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    CITY
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SaleCity}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    STATE
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SaleState}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    CUSTOMER PIN CODE
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_CUST_PIN}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    CUSTOMER PAN CARD
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_CUST_PAN}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    CUSTOMER GST NO.
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_CUST_GST}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE INVOICE DATE
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SaleDate}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    FILE NO.
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.FILE_NO}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE FINANCIER
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SaleFinancier}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE FIN TYPE
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SaleFintype}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE DO NO.
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_FIN_DONO}
                  </td>
                </tr>
                {/* <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">SALE DSE NAME</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.DSENAME}</td>
                </tr> */}
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    TAXABLE
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.Basic_Price?.toFixed(2)}
                  </td>
                </tr>

                {/* <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">SGST</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.sgstSale?.toFixed(2)}</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">CGST</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.cgstSale?.toFixed(2)}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">IGST</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.igstSale?.toFixed(2)}</td>
                </tr> */}
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE INVOICE AMOUNT
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.Inv_Amt?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    RTO Charges
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_RTO?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    INSURANCE CHARGES
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_INS?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    EW CHARGES
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_EW?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    MGA CHARGES
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.MO1?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    RF COST
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.MO2?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    OTHER CHARGES
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_OC?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    SALE DISCOUNT
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.SALE_DISC?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    TOTAL CTC
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.TTL_CTC?.toFixed(2)}
                  </td>
                </tr>
                {/* <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">ROUND OFF</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.RoundOffSale?.toFixed(2)}</td>
                </tr> */}
                {/* <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">FIN DO AMT</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.FIN_DO_AMT?.toFixed(2)}</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">FIN PF CHRGS</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.FIN_PF_CHRG?.toFixed(2)}</td>
                </tr>
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">NET FIN AMT</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.NET_FIN_AMT?.toFixed(2)}</td>
                </tr> */}
                <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    TOTAL MARGIN
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.Assessable_Rate?.toFixed(2)}
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">
                    NET MARGIN
                  </td>
                  <td className="border border-body-color capitalize text-xs px-2">
                    {purchase?.NET_PNL?.toFixed(2)}
                  </td>
                </tr>
                {/* <tr className="bg-white">
                  <td className="border border-body-color capitalize text-xs px-2 font-bold">SALE REMARK</td>
                  <td className="border border-body-color capitalize text-xs px-2">{purchase?.SALE_REMARKS}</td>
                </tr> */}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 mt-2 text-sm  flex justify-evenly  border ml-2 mr-2 py-1">
          <span className="">Evaluator Name : - {purchase?.EvalName}</span>
          <span className="">DSE Name: - {purchase?.DSENAME}</span>
        </div>

        <div className="col-span-12 mt-8 text-sm  flex justify-between p-1">
          <span className="">Accounts Head</span>
          <span className="">GM/SM Signature</span>
          <span className="">SRM Signature</span>
          <span className="">MGA Head</span>
          <span className="font-bold">Customer Signature</span>
        </div>
        <hr className="w-full ml-2 mr-2" />
        <div className="col-span-12 ml-2 mr-2 flex justify-end">
          <p>Printed on: - {dateTime}</p>
        </div>
      </div>
    </>
  );
};

export default Table1;
