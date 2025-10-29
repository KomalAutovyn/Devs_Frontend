"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import axios from "axios";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useRouter } from "next/navigation";
import Eselect from "@/components/atoms/Eselect";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { CSSTransition, SwitchTransition } from "react-transition-group";
import { useTheme } from "@mui/material/styles";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MdAccountCircle } from "react-icons/md";
import { FaTag } from "react-icons/fa";

const Allcolumns = [
  {
    Header: "Created Date",
    accessor: "Created_At",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Created By", accessor: "Created_by" },
  { Header: "Invoice No", accessor: "Inv_no" },
  {
    Header: "Inv Date",
    accessor: "Inv_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },

  { Header: "Quantity", accessor: "QUANTITY" },
  {
    Header: "Rate per Item",
    accessor: "RATE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return (
        <div style={{ textAlign: "right" }}>{Number(value).toFixed(2)}</div>
      );
    },
  },
  {
    Header: "CGST Amount",
    accessor: "CGST_VALUE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return <div style={{ textAlign: "right" }}>{value}</div>;
    },
  },
  {
    Header: "SGST Amount",
    accessor: "SGST_VALUE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return <div style={{ textAlign: "right" }}>{value}</div>;
    },
  },
  {
    Header: "IGST Amount",
    accessor: "IGST_VALUE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return <div style={{ textAlign: "right" }}>{value}</div>;
    },
  },
  {
    Header: "Invoice Amount",
    accessor: "Inv_Amt",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>Rs. 0.00 /-</div>;
      return (
        <div style={{ textAlign: "right" }}>
          {"Rs. " + Math.round(Number(value)).toFixed(2) + " /-"}
        </div>
      );
    },
  },
  { Header: "Transfer-In Location", accessor: "TrfInLoc" },
  { Header: "Transfer-Out Location", accessor: "TrfOutLoc" },
  { Header: "ACTION", accessor: "ACTION" },
];
const columns = [
  {
    Header: "Created Date",
    accessor: "Created_At",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Created By", accessor: "Created_by" },
  { Header: "Invoice No", accessor: "Inv_no" },
  {
    Header: "Inv Date",
    accessor: "Inv_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Quantity", accessor: "QUANTITY" },
  {
    Header: "Rate per Item",
    accessor: "RATE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return (
        <div style={{ textAlign: "right" }}>{Number(value).toFixed(2)}</div>
      );
    },
  },
  {
    Header: "CGST Amount",
    accessor: "CGST_VALUE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return <div style={{ textAlign: "right" }}>{value}</div>;
    },
  },
  {
    Header: "SGST Amount",
    accessor: "SGST_VALUE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return <div style={{ textAlign: "right" }}>{value}</div>;
    },
  },
  {
    Header: "IGST Amount",
    accessor: "IGST_VALUE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return <div style={{ textAlign: "right" }}>{value}</div>;
    },
  },
  {
    Header: "Invoice Amount",
    accessor: "Inv_Amt",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>Rs. 0.00 /-</div>;
      return (
        <div style={{ textAlign: "right" }}>
          {"Rs. " + Math.round(Number(value)).toFixed(2) + " /-"}
        </div>
      );
    },
  },
  { Header: "ACTION", accessor: "ACTION" },
];
const transferOut = [
  {
    Header: "Created Date",
    accessor: "Created_At",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Created By", accessor: "Created_by" },
  { Header: "Invoice No", accessor: "Inv_no" },
  {
    Header: "Inv Date",
    accessor: "Inv_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Transfer-In Location", accessor: "TrfInLoc" },
  { Header: "Quantity", accessor: "QUANTITY" },
  {
    Header: "Rate per Item",
    accessor: "RATE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return (
        <div style={{ textAlign: "right" }}>{Number(value).toFixed(2)}</div>
      );
    },
  },
  {
    Header: "Invoice Amount",
    accessor: "Inv_Amt",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>Rs. 0.00 /-</div>;
      return (
        <div style={{ textAlign: "right" }}>
          {"Rs. " + Math.round(Number(value)).toFixed(2) + " /-"}
        </div>
      );
    },
  },
  { Header: "ACTION", accessor: "ACTION" },
];
const transferIn = [
  {
    Header: "Created Date",
    accessor: "Created_At",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Created By", accessor: "Created_by" },
  { Header: "Invoice No", accessor: "Inv_no" },
  {
    Header: "Inv Date",
    accessor: "Inv_Date",
    Cell: ({ value }) => {
      if (!value) return ""; // Check for null or undefined value and return empty string

      const dateObj = new Date(value);

      if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

      const day = dateObj.getDate();
      const month = dateObj.toLocaleString("default", { month: "short" });
      const year = dateObj.getFullYear();
      const formattedDate = `${day} ${month} ${year}`;

      return formattedDate;
    },
  },
  { Header: "Transfer-Out Location", accessor: "TrfOutLoc" },
  { Header: "Quantity", accessor: "QUANTITY" },
  {
    Header: "Rate per Item",
    accessor: "RATE",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>0.00</div>;
      return (
        <div style={{ textAlign: "right" }}>{Number(value).toFixed(2)}</div>
      );
    },
  },
  {
    Header: "Invoice Amount",
    accessor: "Inv_Amt",
    Cell: ({ value }) => {
      if (!value) return <div style={{ textAlign: "right" }}>Rs. 0.00 /-</div>;
      return (
        <div style={{ textAlign: "right" }}>
          {"Rs. " + Math.round(Number(value)).toFixed(2) + " /-"}
        </div>
      );
    },
  },
  { Header: "ACTION", accessor: "ACTION" },
];
const Table1 = () => {
  const { theme, setTheme } = useTheme();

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

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const user = useCurrentUser();
  const [formData, setFormData] = useState({
    ITEM_CODE: "",
  });
  const [Chassis, setChassis] = useState([]);
  const [tabledata, settabledata] = useState([]);
  const [tabledata1, settabledata1] = useState([]);
  const [tabledata2, settabledata2] = useState([]);
  const [tabledata3, settabledata3] = useState([]);
  const [tabledataAll, settabledataAll] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<number>(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
  const handleinput = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const data = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/findMasters`,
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
      console.log(result.data.Items, "result.data.Items");
      setChassis(result.data.ItemsList);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const data1 = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Inventory/ItemLedgerView`,
        {
          ITEM_CODE: formData.ITEM_CODE,
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      settabledata(result.data.Purchase);
      settabledata1(result.data.Sale);
      settabledata2(result.data.TransferOut);
      settabledata3(result.data.TransferIn);
      let mergedData = [
        ...result.data.Purchase,
        ...result.data.Sale,
        ...result.data.TransferOut,
        ...result.data.TransferIn,
      ];
      settabledataAll(mergedData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    data();
  }, []);
  // useEffect(() => {
  //   if (formData.ITEM_CODE !== "") data1();
  // }, [formData.ITEM_CODE]);

  const onDoubleClick = async (row) => {
    console.log(row);
  };

  return (
    <div className="relative">
      <div className={`${isLoading ? "blur-[1px]" : ""}`}>
        <div className="relative">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="px-1 flex items-center gap-2 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaTag
                  size={20}
                  className="text-gray-700 dark:text-gray-300"
                />
                <span>Item Ledger View</span>
              </div>
              <Button
                variant="print"
                onClick={() => window.history.back()}
                className="flex items-center gap-2"
              >
                Back
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 mb-2">
            <div className="lg:col-span-3 md:col-span-6 col-span-12 mb-2">
              <Eselect
                title="Parts & Service"
                name="ITEM_CODE"
                handleInputChange={handleinput}
                option={Chassis}
                initialValue={formData.ITEM_CODE?.toString()}
                h={9}
              />
            </div>

            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <label className="flex text-xs font-bold mt-1 mb-1">
                Date From
              </label>
              <DatePicker
                selected={dates.DATE_FROM || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())}`; // Only date, no time
                    handleDateChange("DATE_FROM", formatted); // Save only date
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full z-40 rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>

            <div className="lg:col-span-2 md:col-span-6 col-span-12">
              <label className="flex text-xs font-bold mt-1 mb-1">
                Date To
              </label>
              <DatePicker
                selected={dates.DATE_TO || ""}
                onChange={(selectedDate) => {
                  if (selectedDate) {
                    const pad = (n) => (n < 10 ? "0" + n : n);
                    const formatted = `${selectedDate.getFullYear()}-${pad(
                      selectedDate.getMonth() + 1
                    )}-${pad(selectedDate.getDate())}`; // Only date, no time
                    handleDateChange("DATE_TO", formatted); // Save only date
                  }
                }}
                dateFormat="dd/MM/yyyy"
                wrapperClassName="w-full"
                className="h-9 w-full z-40 rounded-md dark:bg-input bg-white dark:text-white px-3 py-1 text-sm text-black shadow-sm transition-colors placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
              />
            </div>
            <Button className="mt-6" variant={"update"} onClick={data1}>
              View
            </Button>
          </div>
          <div className="grid grid-cols-12 gap-x-2   shadow-signUp p-2">
            <div className="lg:col-span-6 md:col-span-12 col-span-12 mb-2 bg-white dark:bg-input flex items-center">
              <Box
                sx={{
                  maxWidth: { xs: 320, sm: 480, lg: 1000 },
                }}
              >
                <Tabs
                  value={activeTab}
                  onChange={handleChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  sx={{
                    minHeight: 36,
                  }}
                >
                  <Tab
                    label={
                      <span
                        style={{
                          color:
                            activeTab === 0
                              ? theme === "dark"
                                ? "#0000FF"
                                : "#0000FF"
                              : theme === "dark"
                              ? "white"
                              : "black",
                        }}
                      >
                        Purchase
                      </span>
                    }
                    sx={{
                      minHeight: 36,
                      padding: "6px 12px",
                    }}
                  />
                  <Tab
                    label={
                      <span
                        style={{
                          color:
                            activeTab === 1
                              ? theme === "dark"
                                ? "#0000FF"
                                : "#0000FF"
                              : theme === "dark"
                              ? "white"
                              : "black",
                        }}
                      >
                        Sale
                      </span>
                    }
                    sx={{ minHeight: 36, padding: "6px 12px" }}
                  />
                  <Tab
                    label={
                      <span
                        style={{
                          color:
                            activeTab === 2
                              ? theme === "dark"
                                ? "#0000FF"
                                : "#0000FF"
                              : theme === "dark"
                              ? "white"
                              : "black",
                        }}
                      >
                        Transfer-Out
                      </span>
                    }
                    sx={{ minHeight: 36, padding: "6px 12px" }}
                  />
                  <Tab
                    label={
                      <span
                        style={{
                          color:
                            activeTab === 3
                              ? theme === "dark"
                                ? "#0000FF"
                                : "#0000FF"
                              : theme === "dark"
                              ? "white"
                              : "black",
                        }}
                      >
                        Transfer-In
                      </span>
                    }
                    sx={{ minHeight: 36, padding: "6px 12px" }}
                  />
                  <Tab
                    label={
                      <span
                        style={{
                          color:
                            activeTab === 4
                              ? theme === "dark"
                                ? "#0000FF"
                                : "#0000FF"
                              : theme === "dark"
                              ? "white"
                              : "black",
                        }}
                      >
                        All Transactions
                      </span>
                    }
                    sx={{ minHeight: 36, padding: "6px 12px" }}
                  />
                </Tabs>
              </Box>
            </div>

            <div className="col-span-12 lg:h-[450px] h-full">
              <SwitchTransition>
                <CSSTransition
                  key={activeTab}
                  timeout={300}
                  classNames="slide-up"
                >
                  <div>
                    {activeTab === 0 && (
                      <DataTable
                        columns={columns}
                        data={tabledata}
                        onRowDoubleClick={onDoubleClick}
                        filterPosition="FilterData"
                        numericFilterColumns={[]}
                      />
                    )}
                    {activeTab === 1 && (
                      <DataTable
                        columns={columns}
                        data={tabledata1}
                        onRowDoubleClick={onDoubleClick}
                        filterPosition="FilterData"
                        numericFilterColumns={[]}
                      />
                    )}
                    {activeTab === 2 && (
                      <DataTable
                        columns={transferOut}
                        data={tabledata2}
                        onRowDoubleClick={onDoubleClick}
                        filterPosition="FilterData"
                        numericFilterColumns={[]}
                      />
                    )}
                    {activeTab === 3 && (
                      <DataTable
                        columns={transferIn}
                        data={tabledata3}
                        onRowDoubleClick={onDoubleClick}
                        filterPosition="FilterData"
                        numericFilterColumns={[]}
                      />
                    )}
                    {activeTab === 4 && (
                      <DataTable
                        columns={Allcolumns}
                        data={tabledataAll}
                        onRowDoubleClick={onDoubleClick}
                        filterPosition="FilterData"
                        numericFilterColumns={[]}
                      />
                    )}
                  </div>
                </CSSTransition>
              </SwitchTransition>
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table1;
