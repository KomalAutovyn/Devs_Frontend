"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { FaBalanceScale } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Ainput from "@/components/atoms/Input";

const columns = [
  { Header: "delivery date", accessor: "DeliveryDate" },
  { Header: "Model variant", accessor: "MODEL_VARIANT" },
  { Header: "Chassis No.", accessor: "CHAS_NO" },
  { Header: "Engine No.", accessor: "ENGINE_NO" },
  { Header: "Registration no.", accessor: "VEHREGNO" },
  { Header: "customer name", accessor: "CUSTOMERNAME" },
  {
    Header: "Purchase price",
    accessor: "PURCHASE_COST",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
  {
    Header: "sale price",
    accessor: "TTL_CTC",
    Cell: ({ value }) => parseFloat(value).toFixed(2),
    align: "right",
  },
];

const Table4 = () => {
  const { formData, setFormData } = useFormData();
  const [tabledata, setTabledata] = useState([]);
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
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());

  const [date, setdate] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });
  const user = useCurrentUser();

  const handleDateChange = (name: any, value: any) => {
    setdate((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/Delivered`,
        {
          multi_loc: user?.branch,
          DATE_FROM: date?.DATE_FROM,
          DATE_TO: date?.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      const data = result.data.sort(
        (a, b) =>
          new Date(b.DeliveryDate.split("-").reverse().join("-")) -
          new Date(a.DeliveryDate.split("-").reverse().join("-"))
      );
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
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/TvViewManual`,
        {
          UTD: row.UTD,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "result");
      const updatedFormData = { ...result.data };
      updatedFormData.valueforsave = true;
      updatedFormData.valueforupdate = true;
      updatedFormData.printvalue = false;
      updatedFormData.clickedondelivered = true;
      updatedFormData.clickedonthenondelivered = true;
      updatedFormData.IsPurchase = true;
      updatedFormData.printvaluepur = true;
      updatedFormData.disableallpurchase = true;
      setFormData(updatedFormData);
      back();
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
                delivered tv cars
              </div>
              <div className="flex">
                <Button
                  size={"default"}
                  variant={"print"}
                  onClick={() => history.back()}
                >
                  back
                </Button>
              </div>
            </div>
          </div>
          <div
            className="grid grid-cols-12 md:grid-cols-12 gap-1 dark:bg-primary dark:bg-opacity-10 pb-4 p-2"
            id="pdfContent"
          >
            <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
              <Ainput
                title="DATE FROM"
                type="date"
                name="DATE_FROM"
                value={date.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <Ainput
                title="DATE TO"
                type="date"
                name="DATE_TO"
                value={date.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
            <div className="lg:col-span-3 md:col-span-6 col-span-4 mt-6">
              <Button variant={"save"} onClick={data}>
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

export default Table4;
