"use client";

import { useCurrentUser } from "@/app/hooks/use-current-user";
import MediumTitle from "@/components/atoms/MediumTitle";
import ChartCard from "@/components/chartcard";
import axios from "axios";
import { useEffect, useState } from "react";
import { LuRefreshCcwDot } from "react-icons/lu";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DataTable from "@/app/(Autovyn)/autovyn/dashboards/Bank_Dashboard/_datatable";
import { MdDashboard } from "react-icons/md";
import { Button } from "@/components/ui/button";

const BankItem = ({ name, accounts }) => {
  const [data, setData] = useState(accounts);
  const handleRowDoubleClick = (rowData) => { };
  const columns = [
    { Header: "Ledger Name", accessor: "bank_Name" },
    {
      Header: "Balance",
      accessor: "Balance",
      Cell: ({ value }) => {
        // Format the balance value to display two decimal places
        const formattedBalance = parseFloat(value).toFixed(2);
        return formattedBalance;
      },
    },
  ];
  return (
    <div className="col-span-12 lg:col-span-4 md:col-span-6 bg-white dark:bg-primary dark:bg-opacity-10 p-2 rounded-lg">
      <DataTable
        onRowDoubleClick={handleRowDoubleClick}
        columns={columns}
        data={data}
        title={`${name} LEDGER`}
      />
    </div>
  );
};
const BankList = ({ data, searchInput }) => {
  const filteredData = data.filter((item) =>
    item[0].toLowerCase().includes(searchInput.toLowerCase())
  );
  return (
    <div className="grid grid-cols-12 w-full   rounded-lg gap-2 ">
      {filteredData.map((item, index) => (
        <BankItem key={index} name={item[0]} accounts={item.slice(1)} />
      ))}
    </div>
  );
};

const Page = () => {
  const user = useCurrentUser();
  const [isClicked, setIsClicked] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [searchInput, setSearchInput] = useState("");
  const [data1, setdata1] = useState([]);
  useEffect(() => {
    handleDashboard();
  }, []);

  const handleDashboard = async () => {
    setdata1([]);
    setIsClicked(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/dashboards/cashBal`,
        {
          date: startDate,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setdata1(response?.data);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);

      console.log(err);
    }
  };

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-2 p-2">
      <section className=" bg-blueGray-50  col-span-12 ">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col  break-words w-full  bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark px-3  rounded-lg shadow">
            <div className="flex items-center justify-between py-1">
              <div className="flex items-center">
                <MdDashboard
                  size={24}
                  className=" dark:text-white"
                />
                <MediumTitle text={"Cash Dashboard"} />
              </div>
              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
      </section>
      <div className="col-span-12 lg:col-span-4 ">
        <label className="block text-xs font-bold mb-1">
          Search Bank
        </label>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="py-2 px-3 rounded-lg shadow w-full bg-white dark:bg-input"
          placeholder="Search..."
        />
      </div>

      <div className="col-span-12 lg:col-span-4 ">
        <div className="flex">
          <div className="w-full">
            <label className="block  text-xs font-bold mb-1 ">
              Select Date
            </label>
            <DatePicker
              selected={startDate}
              dateFormat="dd/MM/yyyy"
              onChange={(date) => setStartDate(date)}
              className="py-2 px-3 rounded-lg shadow w-full bg-white dark:bg-input"
            />
          </div>
          <div
            onClick={handleDashboard}
            className="bg-primary w-full  text-center font-bold text-white h-10  flex justify-center mt-5  rounded-md relative bg-sky-500"
          >
            <LuRefreshCcwDot
              className={`absolute  h-5 w-8 mt-3   ${isClicked ? "animate-spin" : ""
                }`}
            />
          </div>
        </div>
      </div>

      <div
        className="col-span-12 lg:col-span-6 "
        onClick={handleDashboard}
      ></div>
      <div className={` col-span-12`}>
        <div className="w-full    p-1">
          <BankList data={data1} searchInput={searchInput} />
        </div>
      </div>
    </main>
  );
};

export default Page;
