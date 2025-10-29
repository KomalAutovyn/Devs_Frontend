"use client";
import { useRef, useState, useEffect } from "react";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Ainput from "@/components/atoms/Input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import VendorTable from "./_VendorTable";
import Swal from "sweetalert2";
import AinputDate from "@/components/atoms/dateInput";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { RiBankFill } from "react-icons/ri";
import MediumTitle from "@/components/atoms/MediumTitle";
// import DataTable from "../../../expense/(ExpenseManagement)/viewExpense/_approverTable";

const DetailedReport = ({}) => {
  const [loading, setLoading] = useState(false);
  const user = useCurrentUser();
  const [Message, setMessage] = useState({});
  const [tabledataStatement, setTabledataStatement] = useState([]);
  const hasFetchedInitially = useRef(false); // To prevent double fetch

  function getCurrentDate(monthsBack = 0, daysBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    today.setDate(today.getDate() - daysBack);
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
  const OneDayBackDate = getCurrentDate(1, 0);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: OneDayBackDate,
    DATE_TO: currentDate,
  });

  const formatDateToDDMMYYYY = (dateInput) => {
    const date = new Date(dateInput);
    const day = String(date.getDate()).padStart(2, "0"); // Add leading 0 if necessary
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed in JS
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };
  const columns2 = [
    {
      Header: "Acnt Id",
      accessor: "ACNT_ID",
      Hidden: true,
      HeaderAlign: "center",
    },
    {
      Header: "Vch Date",
      accessor: "Acnt_Date",
      Cell: ({ value }) => formatDateToDDMMYYYY(value),
      HeaderAlign: "center",
    },
    {
      Header: "Type",
      accessor: "TYPE",
      Hidden: true,
      HeaderAlign: "center",
    },
    {
      Header: "Book Name",
      accessor: "BOOK_NAME",
      Hidden: true,
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Locatin",
      accessor: "LOCATION",
      Hidden: true,
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Branch",
      accessor: "LOCATIONNAME",
      Hidden: true,
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Vch No",
      accessor: "Acnt_No",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Payment Type",
      accessor: "Pymt_type",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Vendor",
      accessor: "Party_Name",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Amount",
      accessor: "Post_Amt",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Created By",
      accessor: "USER_NAME_",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Ledger Narration",
      accessor: "Ledg_Narr2",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Account No",
      accessor: "ACCOUNT_No",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "IFSC",
      accessor: "IFSC",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Bank Narration",
      accessor: "BANK_NARR",
      Cell: ({ value }) => (
        <div className="w-[190px] truncate">{value == null ? " " : value}</div>
      ),
      headerClassName: "w-[190px]",
      HeaderAlign: "center",
    },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver1 Date",
      accessor: "App1_Date",
      Cell: ({ value }) => formatDateToDDMMYYYY(value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver1 Remark",
      accessor: "App1_Rem",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver2 Date",
      accessor: "App2_Date",
      Cell: ({ value }) => formatDateToDDMMYYYY(value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver2 Remark",
      accessor: "App2_Rem",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver 3",
      accessor: "apr3_name",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver3 Date",
      accessor: "App3_Date",
      Cell: ({ value }) => formatDateToDDMMYYYY(value),
      HeaderAlign: "center",
    },
    {
      Header: "Approver3 Remark",
      accessor: "App3_Rem",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Status",
      accessor: "STATUS",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "UTR",
      accessor: "UTR",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Bank Response",
      accessor: "BANK_RESPONSE",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Dated",
      accessor: "TRF_DATE",
      Cell: ({ value }) => formatDateToDDMMYYYY(value),
      HeaderAlign: "center",
    },
    {
      Header: "Trf Amt",
      accessor: "TRF_AMT",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "Unique Id",
      accessor: "UNIQUE_ID",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
    {
      Header: "CIB Pending",
      accessor: "CIBPENDING",
      Cell: ({ value }) => (value == null ? " " : value),
      HeaderAlign: "center",
    },
  ];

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

  const ShowDetailData = async () => {
    setTabledataStatement([]);
    try {
      setLoading(true);

      const result = await axios.post(
        `${baseUrl}/vendorpayprocess/ShowDetailData`,
        {
          DATE_FROM: dates.DATE_FROM,
          DATE_TO: dates.DATE_TO,
          loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            authorization111: Auth.ABCD,
          },
        }
      );
      console.log(result, "result.data");
      setTabledataStatement(result.data?.Result);
    } catch (error) {
      setTabledataStatement([]);
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value?.toString(),
    }));
  };

  return (
    <div
      className="grid grid-cols-12 gap-2 pb-4 rounded-lg p-2"
      id="pdfContent"
    >
      <div className="col-span-12  dark:bg-opacity-10 dark:bg-primary shadow rounded-lg">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6 py-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RiBankFill
              size={26}
              className="text-blue-600 dark:text-blue-400"
            />
            <MediumTitle text="Banking Detailed Report" />
          </div>
          <Button variant="print" onClick={() => window.history.back()}>
            Back
          </Button>
        </div>
      </div>
      <div className="col-span-2">
        <label className="flex text-xs font-bold mt-1 mb-1">Date From</label>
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
      <div className="col-span-2">
        <label className="flex text-xs font-bold mt-1 mb-1">Date To</label>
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
      <div className="md:col-span-2 sm:col-span-6 flex items-end col-span-4">
        <Button
          variant={"save"}
          className="w-[100px]"
          loading={loading}
          disabled={loading}
          onClick={ShowDetailData}
        >
          Show
        </Button>
      </div>
      <div className="col-span-12">
        <VendorTable
          columns={columns2}
          data={tabledataStatement}
          onRowDoubleClick={() => {}}
          height={"400px"}
          check={undefined}
          setsellectedrowdata={undefined}
          handleapprove={undefined}
          handlereject={undefined}
          selectValue={undefined}
          texta={undefined}
          status={undefined}
          filterPosition="FilterData"
          numericFilterColumns={[]}
        />
      </div>
    </div>
  );
};

export default DetailedReport;
