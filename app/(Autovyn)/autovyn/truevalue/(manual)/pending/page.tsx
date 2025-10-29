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
import Swal from "sweetalert2";
import SelectSearch from "@/components/atoms/Select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import AinputDate from "@/components/atoms/dateInput";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaBalanceScale } from "react-icons/fa";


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
  function showSideAlert(message: any, type: any) {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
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
  const getCurrentFinancialYearStart = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const startYear = 2021;
    return new Date(startYear, 3, 1); // April 1st of the current or previous year
  };

  const formatDateInput = (date) => {
    const year = date.getFullYear();
    let month = (date.getMonth() + 1).toString().padStart(2, "0"); // Month is zero-indexed
    let day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const CURRENT_FINANCIAL_YEAR_START = formatDateInput(
    getCurrentFinancialYearStart()
  );
  const CURRENT_DATE = formatDateInput(new Date());

  // console.log("Financial Year Start Date:", CURRENT_FINANCIAL_YEAR_START);
  // console.log("Current Date:", CURRENT_DATE);
  const [dates, setDates] = useState({
    DATE_FROM: CURRENT_FINANCIAL_YEAR_START,
    DATE_TO: CURRENT_DATE,
    Status: "",
    LAST_OFFERED_PRICE: 0,
    CUST_NAME: "",
    CUST_MOB: "",
  });
  const [tabledata, setTabledata] = useState([]);
  const [tabledata1, setTabledata1] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [formData1, setFormData1] = useState({
    images: [],
  });
  const handleRowClick = (rowData) => {
    setSelectedRowData(rowData);
    setIsModalVisible(true);
    const a = rowData?.LAST_OFFERED_PRICE
      ? JSON.parse(rowData?.LAST_OFFERED_PRICE)
      : [];
    setTabledata1(a);
  };

  const handleModalOk = () => {
    setIsModalVisible(false); // Close the modal when done
  };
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
      Cell: ({ value }) => parseFloat(value ? value : 0).toFixed(2),
      align: "right",
    },
    {
      Header: "Expected Sale price",
      accessor: "EXPECT_SALEVAL",
      Cell: ({ value }) => parseFloat(value ? value : 0).toFixed(2),
      align: "right",
    },
    {
      Header: "ICM Created(Y/N)",
      accessor: "UTD",
      Cell: ({ value }) => (
        <div
          style={{
            color: value ? "green" : "red",
          }}
        >
          {value ? "Yes" : "No"}
        </div>
      ),
      align: "right",
    },
    {
      Header: "Last Offered", // Adding the last column with a button
      Cell: ({ row }) => (
        <button
          onClick={() => handleRowClick(row.original)}
          className="uppercase border p-1  font-bold  border-primary text-primary hover:-rotate-1 hover:scale-105 dark:bg-primary dark:bg-opacity-10 bg-white transition-transform transform"
        >
          Update Price
        </button>
      ),
    },
  ];
  const columns1 = [
    { Header: "Customer Name", accessor: "CUST_NAME" },
    { Header: "Customer Mobile", accessor: "CUST_MOB" },
    {
      Header: "Entry Date",
      accessor: "Created_At",
      Cell: ({ value }) => {
        if (!value) return "";
        const date = new Date(value);
        const formattedDate = date
          .toLocaleDateString("en-GB")
          .split("/")
          .join("-");
        return formattedDate;
      },
    },
    {
      Header: "Offer price",
      accessor: "PRICE",
      Cell: ({ value }) => parseFloat(value).toFixed(2),
      align: "right",
    },
    { Header: "Offer Entered by", accessor: "Created_by" },
  ];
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
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/PendingSaleDataManual`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
          Status: dates.Status ? dates.Status : 1,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      const data = result.data[0].sort(
        (a, b) =>
          new Date(b.PurchaseDate?.split("-")?.reverse()?.join("-")) -
          new Date(a.PurchaseDate?.split("-")?.reverse()?.join("-"))
      );

      setTabledata(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isModalVisible) {
      setDates({
        ...dates,
        LAST_OFFERED_PRICE: 0,
        CUST_NAME: "",
        CUST_MOB: "",
      });
    }
  }, [isModalVisible]);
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
        PUR_TRAN_TYPE: !row.UTD ? row.TRAN_TYPE : 1,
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
          TRAN_TYPE: row.TRAN_TYPE,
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
          PUR_TRAN_TYPE: !row.UTD ? row.TRAN_TYPE : 1,
        },
        images: result.data.images || [],
      };
      updatedFormData.valueforsave = false;
      updatedFormData.valueforupdate = true;
      updatedFormData.invoiceapi = true;
      updatedFormData.printvalue = true;
      updatedFormData.IsPurchase = true;
      updatedFormData.clickedonpendingpurchase = false;
      updatedFormData.clickedonthenondelivered = false;
      updatedFormData.printvaluepur = true;
      updatedFormData.Salebutton = false;
      if (!updatedFormData?.TvIcmMst?.KM_DRIVEN) {
        updatedFormData.KM = false;
      } else {
        updatedFormData.KM = true;
      }
      if (!updatedFormData?.TvIcmMst?.PUR_EVAL_NAME) {
        updatedFormData.EV_NAME = false;
      } else {
        updatedFormData.EV_NAME = true;
      }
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

  const updateLastOffer = async (
    UTD: number,
    LAST_OFFERED_PRICE: number,
    CUST_NAME: string,
    CUST_MOB: string
  ) => {
    if (!UTD) {
      showSideAlert("Please Create ICM First", "warning");
      return;
    }
    if (!LAST_OFFERED_PRICE) {
      showSideAlert("Please Enter Offer Price", "warning");
      return;
    }
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Tvicm/UpdateLastOffer`,
        {
          PRICE: LAST_OFFERED_PRICE,
          CUST_NAME: CUST_NAME,
          CUST_MOB: CUST_MOB,
          TV_ICM_ID: UTD,
          Created_by: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );
      setIsLoading(false);
      setIsModalVisible(false);
      data();
      showSideAlert(result.data.message, "success");
    } catch (error) {
      showSideAlert(error?.response.data.message, "success");
    }
  };
  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaBalanceScale size={28} className="dark:text-white" />
                Pending tv cars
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
      <Dialog open={isModalVisible} onOpenChange={handleModalOk}>
        <DialogContent className="w-full max-w-screen-md p-4">
          <DialogHeader>
            Update Last Offered Price for {selectedRowData?.MODEL_VARIANT} (
            {selectedRowData?.VEHREGNO}) on <b>{CURRENT_DATE}</b>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="flex justify-between grid grid-cols-12 gap-2">
                <div className="col-span-2">
                  <Ainput
                    title="Offer Price"
                    type="number"
                    name="LAST_OFFERED_PRICE"
                    value={
                      dates.LAST_OFFERED_PRICE ? dates.LAST_OFFERED_PRICE : 0
                    }
                    handleInputChange={handleDateChange}
                    redlabel="*"
                  />
                </div>
                <div className="col-span-6">
                  <Ainput
                    title="Customer Name"
                    type="text"
                    name="CUST_NAME"
                    value={dates.CUST_NAME}
                    handleInputChange={handleDateChange}
                  />
                </div>
                <div className="col-span-4">
                  <Ainput
                    title="Customer Mobile"
                    type="text"
                    name="CUST_MOB"
                    value={dates.CUST_MOB}
                    handleInputChange={handleDateChange}
                  />
                </div>
                <div className="col-span-2 mt-5">
                  <Button
                    size={"default"}
                    variant={"update"}
                    onClick={() =>
                      updateLastOffer(
                        selectedRowData?.UTD,
                        dates?.LAST_OFFERED_PRICE,
                        dates?.CUST_NAME,
                        dates?.CUST_MOB
                      )
                    }
                  >
                    Update
                  </Button>
                </div>
              </div>
              <DataTable columns={columns1} data={tabledata1} />
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table1;
