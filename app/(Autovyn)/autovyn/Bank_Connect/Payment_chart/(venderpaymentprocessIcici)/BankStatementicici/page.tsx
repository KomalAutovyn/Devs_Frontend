"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import SelectSearch from "@/components/atoms/Select";
import MediumTitle from "@/components/atoms/MediumTitle";
import Ainput from "@/components/atoms/Input";

const columns = [
  { Header: "Sr. No", accessor: "TXN_NO" },
  { Header: "Account No", accessor: "BANK_NAME" },
  {
    Header: "Txn Date", accessor: "TXNDATE",
    sortType: (rowA: any, rowB: any) => {
      const dateA = new Date(rowA.values.TXNDATE);
      const dateB = new Date(rowB.values.TXNDATE);
      return dateA - dateB;
    }
  },
  { Header: "Cheque no", accessor: "CHEQUENO" },
  { Header: "Ref number", accessor: "UNIQUEID" },
  { Header: "Debit", accessor: "Debit", align: "right" },
  { Header: "Credit", accessor: "Credit", align: "right" },
  { Header: "Running Balance", accessor: "BALANCE", align: "right" },
  { Header: "Remark", accessor: "REMARKS" },

];
const Table1 = () => {
  const user = useCurrentUser();
  const [branch, setBranch] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [Options, setOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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
  const todayOneMonthBackDate = getCurrentDate();
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    Account_No: null,
  });

  useEffect(() => {
    if (user?.branch) {
      api();
    }
    // console.log(user, 'auasdiuasd');
  }, [user?.branch]);


  const api = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/StatementAccNo`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      // console.log("API Response:", result.data);
      setOptions(result.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      // Handle errors, e.g., display an error message to the user
    }
  };

  const data = async () => {
    setIsLoading(true);
    // console.log("Hiiii");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/GetStatement`,
        {
          ...dates
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      // console.log(result.data)
      setTabledata(result.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };






  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12 gap-2 mb-4">
        <div className="rounded-t w-full bg-white dark:bg-dark mb-0 pb-5 px-6 ">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {" "}
            <div className="flex items-center">
              <MediumTitle text="Bank statement Grid" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-4 p-3 dark:bg-primary dark:bg-opacity-10 shadow-lg rounded-b-xl items-end">
          <div className="lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-6">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-6">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-6">
            <SelectSearch
              title="Account No"
              name={"Account_No"}
              options={Options}
              handleInputChange={handleDateChange}
              isSelectAll={false}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-6">
            <Button size={"default"} variant={"update"} onClick={data}>
              show
            </Button>
          </div>

          <div className="lg:col-span-3 col-span-12 text-save font-bold">
            Total Entries - {tabledata?.length}
          </div>
        </div>
      </div>
      <div className="col-span-12 gap-2 p-3 dark:bg-primary dark:bg-opacity-10 shadow-xl rounded-t-xl">

        <DataTable
          columns={columns}
          data={tabledata}
        />
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table1;
