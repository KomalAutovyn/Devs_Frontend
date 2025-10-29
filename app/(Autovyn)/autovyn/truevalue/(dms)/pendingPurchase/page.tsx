"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaBalanceScale } from "react-icons/fa";

const columns = [
  {
    Header: "Purchase Date",
    accessor: (row) => {
      const date = new Date(row.created_date);
      return date.toISOString().split("T")[0];
    },
  },
  { Header: "Buying ID", accessor: "TRANS_ID" },
  { Header: "Chassis No.", accessor: "CHASSIS_NUM" },
  { Header: "Engine No.", accessor: "ENGINE_NUM" },
  { Header: "Registration no.", accessor: "TRANS_REF_NUM" },
  { Header: "Saller", accessor: "CUST_NAME" },
  { Header: "Evaluator Name", accessor: "EXECUTIVE" },
  {
    Header: "Purchase price",
    accessor: "BASIC_PRICE",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
];

const Table1 = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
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

  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const PendingPurchaseData = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PendingPurchaseData`,
        {
          dateFrom: dates.DATE_FROM,
          multi_loc: user?.branch,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      setTabledata(result.data[0]);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    PendingPurchaseData();
  }, []);

  const onDoubleClick = async (row) => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvView`,
        {
          multi_loc: user?.branch,
          CHAS_NO: row.CHASSIS_NUM,
          ENGINE_NO: row.ENGINE_NUM,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const updatedFormData = {
        ...result.data,
        TvIcmMst: {
          ...result.data.TvIcmMst,
          LOC_CODE: user?.branch,
        },
        TvIcmDtl: {
          ...result.data.TvIcmDtl,
          PURCHASE_COST: result.data.TvIcmMst?.PURCHASE_COST,
        },
      };
      updatedFormData.valueforsave = false;
      updatedFormData.valueforupdate = true;
      updatedFormData.printvalue = true;
      updatedFormData.clickedonPurchase = true;
      (updatedFormData.clickedonthenondelivered = false),
        (updatedFormData.clickedondelivered = false),
        (updatedFormData.clickedonSale = true),
        setFormData(updatedFormData);
      back();
      setIsLoading(false);
    } catch (error) {
      console.error("Error occurred:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const router = useRouter();
  const back = () => {
    history.back();
  };

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
     
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                Pending PURCHASE tv cars
              </div>
              <div className="flex">
                <Button size={"default"} variant={"print"} onClick={back}>
                  back
                </Button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-2">
            <div className="lg:col-span-3 md:col-span-4 col-span-12">
              <Ainput
                title="date from"
                type="date"
                name="DATE_FROM"
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-4 col-span-12">
              <Ainput
                title="date from"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="col-span-4 lg:mt-5 md:mt-5">
              <Button
                size={"default"}
                variant={"update"}
                onClick={PendingPurchaseData}
              >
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
