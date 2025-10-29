// "use client"
// import DataTable from "@/components/Templates/reactTable";
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useCurrentUser } from "@/app/hooks/use-current-user";
// import Ainput from "@/components/atoms/Input";
// import HashloaderComponent from "@/components/Templates/hashloader";
// import { Button } from "@/components/ui/button";

// export default function page() {

//     const user = useCurrentUser();
//     const [tabledata, setTabledata] = useState([]);

//     // const formatDate = (dateString: any) => {
//     //     const date = new Date(dateString);
//     //     const day = String(date.getDate()).padStart(2, '0');
//     //     const month = String(date.getMonth() + 1).padStart(2, '0');
//     //     const year = date.getFullYear();
//     //     return `${day}-${month}-${year}`;
//     // };

//     const columns = [

//         {
//             Header: "sl No",
//             accessor: "Sl_No",
//             Cell: (row: any) => row.row.index + 1,
//         },
//         { Header: "OPENING BALANCE", accessor: "Opening_Bal",},
//         { Header: "TODAY COLLECTION", accessor: "Today_Coll" },
//         { Header: "CASH TO BANK A/C", accessor: "Cash_to_bank" },
//         { Header: "CASH TO PETTY CASH", accessor: "Email_Id" },
//         { Header: "PAYMENT VOUCHER", accessor: "Payment_voucher" },
//         { Header: "CLOSING BALANCE", accessor: "Closing_Bal" },
//         { Header: "BOOKS CLOSING BALANCE", accessor: "Books_Closing_Bal" },
//         { Header: "DIFFERENCE", accessor: "Diffe_Bal" },
//     ]

//     function getCurrentDate(monthsBack = 0) {
//         const today = new Date();
//         today.setMonth(today.getMonth() - monthsBack);
//         const year = today.getFullYear();
//         let month = today.getMonth() + 1;
//         let day = today.getDate();
//         if (month < 10) {
//             month = "0" + month;
//         }
//         if (day < 10) {
//             day = "0" + day;
//         }
//         return `${year}-${month}-${day}`;
//     }

//     const [isLoading, setIsLoading] = useState(false);
//     const todayOneMonthBackDate = getCurrentDate(1);
//     const [currentDate, setCurrentDate] = useState(getCurrentDate());
//     const [dates, setDates] = useState({

//         DATE: currentDate,

//     });

//     const handleDateChange = (name: any, value: any) => {
//         setDates((prevData) => ({
//             ...prevData,
//             [name]: value,
//         }));
//     };

//     const CashierView = async () => {
//         setIsLoading(true);

//         try {

//             const result = await axios.post(
//                 `${process.env.NEXT_PUBLIC_URL}/Cashier_Daily_Report/view`,
//                 {
//                     loc_code: user?.branch,
//                     date: dates?.DATE,
//                 },
//                 {
//                     headers: { compcode: user?.Comp_Code,name:user?.name},
//                 }
//             );

//             console.log(result?.data?.Result, "result?.data?.Result")
//             setTabledata(result?.data?.Result);
//         } catch (error) {
//             console.error("Error", error);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const onRowDoubleClick = async (row: any) => {
//         console.log(row);

//     };

//     return (
//         <div>
//             <div>
//                 <div className="md:col-span-12 gap-2">
//                     <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
//                         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                             <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
//                                 <div className="ml-2">Cashier View</div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2">
//                     {/* <div className="lg:col-span-2 md:col-span-6 col-span-12 ">
//                         <Ainput
//                             title="DATE FROM"
//                             type="date"
//                             name="DATE_FROM"
//                             value={dates.DATE_FROM}
//                             handleInputChange={handleDateChange}
//                         />
//                     </div> */}
//                     <div className="lg:col-span-2 md:col-span-6 col-span-12">
//                         <Ainput
//                             title="Date"
//                             type="date"
//                             name="DATE"
//                             value={dates.DATE}
//                             handleInputChange={handleDateChange}
//                         />
//                     </div>

//                     <div className="md:col-span-2 lg:mt-5 mt-2 md:mt-5">
//                         <Button variant={"save"} className="mt-1" color="primary" onClick={CashierView} >show</Button>
//                     </div>
//                     <div className="col-span-12">
//                         <DataTable
//                             columns={columns}
//                             data={tabledata}
//                             onRowDoubleClick={onRowDoubleClick}
//                         />
//                     </div>
//                 </div>
//             </div>
//             <HashloaderComponent isLoading={isLoading} />
//         </div>
//     )
// }

"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import AinputDate from "@/components/atoms/dateInput";
import Ainput from "@/components/atoms/Input";
import { MdAccountCircle } from "react-icons/md";

export default function Page() {
  const user = useCurrentUser();
  const [tabledata, setTabledata] = useState([]);
  const [branchdata, setBranchdata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Helper function to get the current date
  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return `${year}-${month}-${day}`;
  }

  const [dates, setDates] = useState({
    DATE: getCurrentDate(),
  });

  const handleDateChange = (name: string, value: string) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Fetch API data
  const showapi = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Cashier_Daily_Report/view`,
        {
          date: dates.DATE,
          loc_code: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result, "view api");

      if (
        result.data?.Status === "true" &&
        Array.isArray(result.data?.Result)
      ) {
        const formattedData = result.data.Result.map((item) => ({
          loc_code: item.loc_code,
          Opening_Bal: item.Opening_Bal || 0,
          closing_bal: item.closing_bal || 0,
          cash_to_bank: item.cash_to_bank || 0,
          cash_to_petty_cash: item.cash_to_petty_cash || 0,
          books_closing_bal: item.books_closing_bal || 0,
          diffe_bal: item.diffe_bal || 0,
          payment_voucher: item.payment_voucher || 0,
          today_coll: item.today_coll || 0,
        }));
        setTabledata(formattedData);
      } else {
        setTabledata([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDoubleClick = (data: any) => {
    console.log(data);
  };

  return (
    <div>
      <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center px-1 font-medium text-base lg:text-xl text-pretty uppercase">
              <MdAccountCircle size={28} className="mr-2" /> {/* Icon */}
              <div>Cashier View</div>
            </div>
            <div className="flex items-center gap-2">
              <Ainput
                type="date"
                name="DATE"
                className="bg-body-color"
                value={dates.DATE}
                handleInputChange={handleDateChange}
              />
              <Button variant={"save"} onClick={showapi} className="mt-1">
                Show
              </Button>
              <Button
                variant={"print"}
                className="mt-1"
                onClick={() => window.history.back()}
              >
                Back
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 mt-1 gap-2">
        {tabledata.map((data, index) => {
          // const locLabel = branchdata?.find((loc) => loc.value == data.loc_code)?.label || "Unknown Branch";
          return (
            <div
              key={index}
              onDoubleClick={() => handleDoubleClick(data)}
              className="lg:col-span-4 hover:cursor-pointer md:col-span-6 col-span-12 gap-1 shadow dark:bg-primary dark:bg-opacity-10 rounded-lg p-2"
            >
              <div className="flex justify-center bg-white dark:bg-primary dark:bg-opacity-10 rounded item-center">
                <span className="ml-2 font-semibold">
                  Branch - {data.loc_code}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">OPENING BALANCE</span>
                <span>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.Opening_Bal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">TODAY COLLECTION</span>
                <span>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.closing_bal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">CASH TO BANK A/C</span>
                <span>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.cash_to_bank)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">CASH TO PETTY CASH</span>
                <span>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.cash_to_petty_cash)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">PAYMENT VOUCHER</span>
                <span>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.payment_voucher)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">CLOSING BALANCE</span>
                <span>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.closing_bal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">BOOKS CLOSING BALANCE</span>
                <span>
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.books_closing_bal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">DIFFERENCE</span>
                <span
                  className={`ml-2 font-bold ${
                    data.diffe_bal < 0
                      ? "text-exit"
                      : data.diffe_bal > 0
                      ? "text-primary"
                      : "text-save"
                  }`}
                >
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                  }).format(data.diffe_bal)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
