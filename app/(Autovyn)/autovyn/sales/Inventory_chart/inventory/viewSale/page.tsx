
"use client"
import { FaTag, FaUsers } from "react-icons/fa";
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
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Swal from "sweetalert2";
import { MdAccountCircle } from "react-icons/md";


function showSideAlert(message: any, type: any) {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      container: "side-alert-container",
      popup: `side-alert-${type}`,
      title: "side-alert-title",
      icon: "side-alert-icon",
    },
  });

  Toast.fire({
    icon: type,
    title: message,
  });
}


const columns1 = [
  { Header: "Sr No", accessor: "TRAN_ID" },
  { Header: "UTD", accessor: "UTD" },
  { Header: "Invoice No.", accessor: "INV_NO" },
  { Header: "Ledger Name", accessor: "LedgerName" },
  { Header: "Inv. Date", accessor: "InvoiceDate" },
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
  const { formData1, setFormData1 } = useFormData();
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

      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/Accounts/EntryView`, {
        Loc_Code: user?.branch,
        TRAN_TYPE: 2,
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
    const branches = Array.isArray(user?.branch)
    ? user.branch
    : typeof user?.branch === "string"
    ? user.branch.split(",")
    : [];

  if (branches.length > 1) {
    showSideAlert("Select only one Branch and refresh", "info");
    return;
  }
    setIsLoading(true)
    // console.log(row,"rowdata")
    setFormData1({ UTD: row?.UTD, DRD_ID: row?.DRD_ID, TRAN_Id: row?.TRAN_ID, disablesaveupdate: true, value: 2, TRAN_TYPE: row?.TRAN_TYPE });
    router.push(`/autovyn/sales/Inventory_chart/inventory/sale`);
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
    tabledata_api();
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
      <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase items-center">
            <FaTag size={20} className="" />
            <div className="ml-4 flex">
              View Inventory Sale
            </div>
          </div>

          <div className="flex">
            {/* <Eselect  widthdiv={52}
              option={[{value:"1", label:"Purchase Inventory" },{ value: "2", label: "Sale Inventory" }]}
              className={"w-52"}
              handleInputChange={handleInputChange} initialValue={FormData.value} name="value"
            /> */}

            <Button className="ml-1" variant={"print"} onClick={handleBack} >
              Back
            </Button>
          </div>
        </div>
      </div>
      <div
        className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"

      >
        <div className="md:col-span-2">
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

        <div className="md:col-span-2">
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
        <Button className="mt-6" variant={"update"} onClick={SaleFunction} >
          View
        </Button>
      </div>
      <div className="mt-2">
        {/* <Eselect  widthdiv={52}
              option={[{value:"1", label:"Purchase Inventory" },{ value: "2", label: "Sale Inventory" }]}
              className={"w-52"}
              handleInputChange={handleInputChange} initialValue={FormData.value} name="value"
            /> */}
        <DataTable data={Datatable} onRowDoubleClick={onDoubleClicked} columns={columns1} filterPosition="FilterData"
                            numericFilterColumns={[]}/>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </>
  );
};

export default View;
