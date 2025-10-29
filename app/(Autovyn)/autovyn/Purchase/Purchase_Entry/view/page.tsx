
"use client"
import { FaUsers } from "react-icons/fa";
import { EButton } from "@/components/atoms/Ebutton";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import { useFormData } from "../Context/FormDataContext";
import { useRouter } from "next/navigation";
import Eselect from "@/components/atoms/Eselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import Ainput from "@/components/atoms/Input";
import { IoCart } from "react-icons/io5";
const columns1 = [
  { Header: "Sr No", accessor: "TRAN_ID" },
  { Header: "UTD", accessor: "UTD" },
  { Header: "Invoice No.", accessor: "INV_NO" },
  { Header: "Ledger Name", accessor: "LedgerName" },
  {
    Header: "Inv. Date", accessor: "InvoiceDate",
  },
  { Header: "Vendor Inv. Date", accessor: "VendorInvDate" },
  { Header: "Vendor Inv. No", accessor: "VendorInvNo" },
  {
    Header: "Invoice Amt.",
    accessor: "Inv_Amt",
    align: "right",
    Cell: ({ value }) => parseFloat(value).toFixed(2)  // Formatting to two decimal places
  },
];


const View = () => {
  const user = useCurrentUser();
  const router = useRouter();
  const [Datatable, setDatatable] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [FormData, setFormData] = useState({
    value: ""
  });

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log(name, value, "handle")
  }

  const tabledata_api = async () => {
    try {
      setIsLoading(true)
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Asset/EntryView`, {
        Loc_Code: user?.branch,
        TRAN_TYPE: 1,
        dateFrom: dates.DATE_FROM,
        dateto: dates.DATE_TO,
      }, {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      });
      setIsLoading(false)
      setDatatable(result.data.Data);
    } catch (error) {
      setIsLoading(false)
      console.error("Error fetching data:", error);
    }
  }

  useEffect(() => {
    tabledata_api();
  }, []);

  const onDoubleClicked = (row) => {
    setIsLoading(true)
    router.push(`/autovyn/Purchase/Purchase_Entry/PurchaseEntry?UTD=${row?.UTD}`);
    setIsLoading(true)
  }

  const PurchaseFunction = () => {
    setFormData((prev) => ({
      ...prev,
      value: "1",
    }));
  }

  const SaleFunction = () => {
    setFormData((prev) => ({
      ...prev,
      value: "2",
    }));
  }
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

  const handleBack = () => {
    history.back();
  };
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
  });
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <>
      <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
          <IoCart size={38} className="-mt-1" title="Purchase" />
            <div className="ml-4 flex">
              View  Purchase
            </div>
          </div>
          {/* <div className="flex"> */}
            <EButton className="ml-1" variant={"print"} onClick={handleBack} >
              Back
            </EButton>
          </div>
        {/* </div> */}
      </div>
      {/* <div
        className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"

      >
        <div className="md:col-span-2">
          <Ainput
            title="DATE FROM"
            type="date"
            name="DATE_FROM"
            value={dates.DATE_FROM}
            handleInputChange={handleDateChange}
          />
        </div>

        <div className="md:col-span-2">
          <Ainput
            title="DATE TO"
            type="date"
            name="DATE_TO"
            value={dates.DATE_TO}
            handleInputChange={handleDateChange}
          />
        </div>
        <Button className="mt-5" variant={"update"} onClick={PurchaseFunction} >
          View
        </Button>
      </div> */}
      <div className="mt-2">
        {/* <Eselect  widthdiv={52}
              option={[{value:"1", label:"Purchase Inventory" },{ value: "2", label: "Sale Inventory" }]}
              className={"w-52"}
              handleInputChange={handleInputChange} initialValue={FormData.value} name="value"
            /> */}
        <DataTable data={Datatable} onRowDoubleClick={onDoubleClicked} columns={columns1}  filterPosition="FilterData"
              numericFilterColumns={[]}/>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};

export default View;
