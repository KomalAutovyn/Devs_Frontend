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
import AinputDate from "@/components/atoms/dateInput";
import Swal from "sweetalert2";
import { RiBankFill } from "react-icons/ri";

const columns = [
  // { Header: "Sr. No", accessor: "TXN_NO" },
  { Header: "Account No", accessor: "BANK_NAME" },
  {
    Header: "Txn Date",
    accessor: "TXN_DATE",
    sortType: (rowA: any, rowB: any) => {
      const dateA = new Date(rowA.values.TXN_DATE);
      const dateB = new Date(rowB.values.TXN_DATE);
      return dateA - dateB;
    },
  },
  { Header: "Transaction", accessor: "TXN_NO" },
  { Header: "Debit", accessor: "Debit", align: "right" },
  { Header: "Credit", accessor: "Credit", align: "right" },
  { Header: "Balance", accessor: "BALANCE", align: "right" },
  { Header: "Remark", accessor: "REMARKS" },
  // { Header: "Cheque no", accessor: "CHEQUENO" },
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
    ACCOUNTNO: null,
  });

  const baseUrl = process.env.NEXT_PUBLIC_URL_BANK;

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
  });

  useEffect(() => {
    if (user?.branch) {
      api();
    }
    // console.log(user, 'auasdiuasd');
  }, [user?.branch]);

  const userapi = async () => {
    try {
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/FindUser`,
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
          ...result.data.data,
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
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `You are Not Verified Please try again later`,
        text: " ...",
      }).then(() => {
        // Router.push('/');
      });
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    userapi();
  }, []);

  const api = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/StatementAccNo`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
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
    console.log(Options, "label");
    console.log(dates?.ACCOUNTNO, "ACCOUNTNO");
    try {
      const result1 = Options.find((item) => item.value == dates?.ACCOUNTNO);
      console.log("result1:", result1);
      const label = result1 ? result1.label : "Label not found";
      if (label == "Label not found") {
        return;
      }

      console.log(label, "label");
      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/GetStatement`,
        {
          Account_No: label,
          DATE_FROM: dates.DATE_FROM,
          DATE_TO: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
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
        <div className="rounded-t w-full bg-white dark:bg-dark mb-0 px-6 ">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <RiBankFill
                size={28}
                className="text-blue-600 dark:text-blue-400"
              />
              <MediumTitle text="Bank statement Grid" />
            </div>
            <Button variant={"print"} onClick={() => window.history.back()}>
              Back
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2 p-3 dark:bg-primary dark:bg-opacity-10  items-end">
          <div className="lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-6">
            <AinputDate
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-3 sm:col-span-6 col-span-6">
            <AinputDate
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
              name={"ACCOUNTNO"}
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
          <div className="lg:col-span-4 md:col-span-0 sm:col-span-0"></div>
          <div className="lg:col-span-3 col-span-12 text-save font-bold">
            Total Entries - {tabledata?.length}
          </div>
        </div>
      </div>
      <div className="col-span-12 gap-2 px-3 dark:bg-primary dark:bg-opacity-10 shadow-xl rounded-t-xl">
        <DataTable
          columns={columns}
          data={tabledata}
          filterPosition="FilterData"
          numericFilterColumns={[]}
        />
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table1;
