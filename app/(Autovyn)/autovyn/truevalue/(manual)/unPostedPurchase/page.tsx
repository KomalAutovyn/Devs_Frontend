"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { FaBalanceScale } from "react-icons/fa";

const columns = [
  { Header: "Purchase date", accessor: "PurchaseDate" },
  { Header: "Model Name", accessor: "MODEL_VARIANT" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  { Header: "Registration no.", accessor: "VEHREGNO" },
  { Header: "Seller", accessor: "SellerName" },
  {
    Header: "Purchase price",
    accessor: "PURCHASE_COST",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
  // {
  //   Header: "ICM Created(Y/N)",
  //   accessor: "UTD",
  //   Cell: ({ value }) => (
  //     <div
  //       style={{
  //         color: value ? "green" : "red",
  //       }}
  //     >
  //       {value ? "Yes" : "No"}
  //     </div>
  //   ),
  //   align: "right",
  // },
];
const option = [
  {
    value: "1",
    label: "Existing Stock",
  },
  {
    value: "2",
    label: "Created Purchase",
  },
];
const Table1 = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();



  const getCurrentFinancialYearStart = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const startYear = 2021;
    return new Date(startYear, 3, 1); // April 1st of the current or previous year
};

const formatDateInput = (date) => {
    const year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is zero-indexed
    let day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const CURRENT_FINANCIAL_YEAR_START = formatDateInput(getCurrentFinancialYearStart());
const CURRENT_DATE = formatDateInput(new Date());

// console.log("Financial Year Start Date:", CURRENT_FINANCIAL_YEAR_START);
// console.log("Current Date:", CURRENT_DATE);
  const [dates,setDates] =useState( {
    DATE_FROM:CURRENT_FINANCIAL_YEAR_START,  
    DATE_TO:CURRENT_DATE,  
    Status: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/UnpostPurchaseData`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      const data = result.data[0].sort((a, b) => new Date(b.PurchaseDate.split('-').reverse().join('-')) - new Date(a.PurchaseDate.split('-').reverse().join('-')));
      setTabledata(data);
} catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    data();
  }, []);

  const onDoubleClick = async (row) => {
    setIsLoading(true);
    localStorage.removeItem("formData");
    setFormData((prevData) => ({
      ...prevData,
      TvIcmMst: {
        ...prevData.TvIcmMst,
        UTD: row.UTD,
      },
    }));
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvViewManual`,
        {
          multi_loc: user?.branch,
          TV_PUR_INV: row.TV_PUR_INV,
          VEHREGNO: row.VEHREGNO,
          UTD: row.UTD,
          DRD_ID: row.DRD_ID,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      const updatedFormData = {
        ...result.data,
        TvIcmMst: {
          ...result.data.TvIcmMst,
          LOC_CODE: user?.branch,
        },
      };
      console.log(result,"result")
      updatedFormData.valueforsave = false;
      updatedFormData.valueforupdate = true;

      if(!updatedFormData?.TvIcmMst?.KM_DRIVEN){
        updatedFormData.KM=false
      }else{
        updatedFormData.KM=true
      }
      if(!updatedFormData?.TvIcmMst?.PUR_EVAL_NAME){
        updatedFormData.EV_NAME=false
      }else{
        updatedFormData.EV_NAME=true
      }
      setFormData(updatedFormData);
      back();
      console.log(updatedFormData,"updatedFormData")
    } catch (error) {
      console.error("Error occurred:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const back = () => {
    router.push("/autovyn/truevalue/manualmain");
  };

  const router = useRouter();


  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                Unposted TV Purchase
              </div>
              <div className="flex">
                <Button size={"default"} variant={"print"} onClick={()=>history.back()}>
                  back
                </Button>
              </div>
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
                Date From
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

            <div className="col-span-2 mt-6">
              <Button size={"default"} variant={"update"} onClick={data}>
                show
              </Button>
            </div>
          </div>
          <DataTable
            columns={columns}
            data={tabledata}
            onRowDoubleClick={onDoubleClick}
            filterPosition="FilterData"
            numericFilterColumns={[]}
          />
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table1;
