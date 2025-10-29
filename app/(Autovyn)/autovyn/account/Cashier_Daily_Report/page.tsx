// "use client"
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useCurrentUser } from "@/app/hooks/use-current-user";
// import Ainput from "@/components/atoms/Input";
// import { useRouter } from "next/navigation";
// import HashloaderComponent from "@/components/Templates/hashloader";
// import { Button } from "@/components/ui/button";
// import SelectSearch from "@/components/atoms/Select";
// import DataTable from "./Cashier_Table";

// export default function page() {

//     const user = useCurrentUser();
//     const columns1 = [
//         { Header: "sl No", accessor: "Sl_No", Cell: (row: any) => row.row.index + 1, },
//         { Header: "Bill No", accessor: "Bill_No", },
//         {
//             Header: "Bill Date", accessor: "acnt_date",
//             Cell: ({ value }: any) => {
//                 if (!value) return "N/A";
//                 const date = new Date(value);
//                 const day = String(date.getDate()).padStart(2, '0');
//                 const month = String(date.getMonth() + 1).padStart(2, '0');
//                 const year = date.getFullYear();
//                 return `${day}-${month}-${year}`;
//             }
//         },
//         { Header: "Job Card No", accessor: "Job_Card_No", },
//         { Header: "Service Type", accessor: "Ser_Type", },
//         { Header: "Registration No", accessor: "Reg_No", },
//         { Header: "Party Name", accessor: "Party_Name", },
//         { Header: "Bill Amt", accessor: "Bill_Amt",align: "right", Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"), },
//         { Header: "Cash", accessor: "Cash",align: "right", Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),  },
//         { Header: "Credit_Card", accessor: "Credit_Card", align: "right", Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"), },
//         { Header: "Upi", accessor: "Upi", align: "right", Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"), },
//         { Header: "Smart Hub", accessor: "Smart_Hub", align: "right", Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"), },
//         { Header: "Bank", accessor: "Bank", },
//         { Header: "Credit", accessor: "Credit", },
//         { Header: "P/D", accessor: "P/D", },
//         { Header: "Auto Points", accessor: "Auto_Points", },
//         { Header: "Disco Unt", accessor: "Disco_Unt", },
//         { Header: "Recpit No", accessor: "Recpit_No", },
//     ];

//     const columns = [
//         {
//             Header: "sl No",
//             accessor: "Sl_No",
//             Cell: (row: any) => row.row.index + 1,
//         },
//         {
//             Header: "Bill No",
//             accessor: "Bill_No",

//         },
//         {
//             Header: "Bill Date",
//             accessor: "Bill_Date",
//             Cell: ({ value }: any) => {
//                 if (!value) return "N/A";
//                 const date = new Date(value);
//                 const day = String(date.getDate()).padStart(2, '0');
//                 const month = String(date.getMonth() + 1).padStart(2, '0');
//                 const year = date.getFullYear();
//                 return `${day}-${month}-${year}`;
//             }
//         },
//         {
//             Header: "Job Card No",
//             accessor: "Job_No",
//         },
//         {
//             Header: "Service Type",
//             accessor: "Service_Type",
//         },
//         {
//             Header: "Registration No",
//             accessor: "Reg_No",
//         },
//         {
//             Header: "Party Name",
//             accessor: "Ledger_Name",
//         },
//         {
//             Header: "Bill Amt",
//             accessor: "Bill_Amt",
//             align: "right",
//             Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
//         },
//         {
//             Header: "Cash",
//             accessor: "Cash",
//             align: "right",
//             Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
//         },
//         {
//             Header: "Credit_Card",
//             accessor: "Credit_Card",
//             align: "right",
//             Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
//         },
//         {
//             Header: "Upi",
//             accessor: "Upi",
//             align: "right",
//             Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
//         },
//         {
//             Header: "Smart Hub",
//             accessor: "Smart_Hub",
//             align: "right",
//             Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
//         },
//         {
//             Header: "Bank",
//             accessor: "Bank",
//             align: "right",
//             Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
//         },
//         {
//             Header: "Credit",
//             accessor: "Credit",
//             align: "right",
//             Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
//         },
//         {
//             Header: "P/D",
//             accessor: "P/D",
//         },
//         {
//             Header: "Auto Points",
//             accessor: "Auto_Points",
//         },
//         {
//             Header: "Discount",
//             accessor: "Disco_Unt",
//         },
//         {
//             Header: "Remark",
//             accessor: "Remark",
//         },
//     ];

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

//     function formatDateToDDMMYYYY(date: Date): string {
//         const day = String(date.getDate()).padStart(2, '0');
//         const month = String(date.getMonth() + 1).padStart(2, '0');
//         const year = date.getFullYear();

//         return `${day}-${month}-${year}`;
//     }
//     const today = new Date();
//     const formattedDate = formatDateToDDMMYYYY(today);
//     const todayOneMonthBackDate = getCurrentDate(1);
//     const [currentDate, setCurrentDate] = useState(getCurrentDate());
//     const [data, setData] = useState();
//     const [isLoading, setIsLoading] = useState(false);
//     const [tabledata, setTabledata] = useState([]);
//     const [tabledata1, setTabledata1] = useState([]);

//     const [formData, setFormData] = useState({
//         loc_code: user?.branch,
//         Date: currentDate,
//         Opening_Bal: 0,
//         Today_Coll: 0,
//         Cash_to_bank: 0,
//         Cash_to_petty_cash: 0,
//         Payment_voucher: 0,
//         Closing_Bal: 0,
//         Books_Closing_Bal: 0,
//         Diffe_Bal: 0,
//         user_id: user?.id,
//         UID: 1

//     });

//     const totalColumns = ["Bill_Amt", "Cash", "Credit_Card", "Upi", "Smart_Hub", "Bank", "Credit"];

//     const handleInputChange = (name: any, value: any) => {
//         setFormData((prevData) => ({
//             ...prevData,
//             [name]: value,
//         }));
//     };

//     useEffect(() => {
//         calculateTotal()
//         console.log(formData, "formadada")
//     }, [formData?.Opening_Bal, formData?.Today_Coll])

//     const calculateTotal = () => {
//         const Opening_Bal1 = parseFloat(formData?.Opening_Bal || '0');
//         const Today_Bal1 = parseFloat(formData?.Today_Coll || '0');
//         return Opening_Bal1 + Today_Bal1;
//     };

//     const [branchdata, setBranchdata] = useState([]);

//     useEffect(() => {
//         branch()
//     }, [])

//     const branch = async () => {
//         try {
//             const response = await axios.post(
//                 `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/branch`,
//                 {
//                 },
//                 {
//                     headers: {
//                         compcode: user?.Comp_Code,name:user?.name,
//                     },
//                 }
//             );
//             setBranchdata(response.data.Result.Branch)
//         } catch (error) {
//             console.log("Error saving data:", error.response?.data || error.message);
//         }
//     }
//     const a = user?.multi
//     const selectedValues = a.split(',');
//     const filteredBranchData = branchdata?.filter(option => selectedValues.includes(option.value));

//     useEffect(() => {
//         // BillRegister()
//     }, [])
//     const BillRegister = async () => {
//         setIsLoading(true);
//         try {
//             // Fetch data from API
//             const result = await axios.post(
//                 `${process.env.NEXT_PUBLIC_URL}/Cashier_Daily_Report/getData`,
//                 {
//                     Date: formData?.Date,
//                     loc_code: formData?.loc_code,
//                     user_code: user?.id,
//                 },
//                 {
//                     headers: {
//                         compcode: user?.Comp_Code,name:user?.name,
//                     }
//                 }
//             );

//             console.log(result, "API Response");

//             // Transform and set table data
//             const fetchedData = result?.data?.Result || [];
//             const transformedData = fetchedData.map((item: any) => ({
//                 ...item,
//                 Cash: item?.Pymt_Mode === "CASH" ? item?.Rcpt_Amt : item?.C,
//                 Bank: item?.Pymt_Mode === "NEFT" ? item?.Rcpt_Amt : item?.C,
//                 Smart_Hub: item?.Pymt_Mode === "SMART HUB" ? item?.Rcpt_Amt : item?.C,
//             }));
//             setTabledata(transformedData);

//             const fetchedData1 = result?.data?.old || [];
//             const transformedData1 = fetchedData1.map((item: any) => ({
//                 ...item,
//                 Credit_Card:
//                 item?.Pymt_Mode === "CREDIT CARD / DEBIT CARD" ||
//                     item?.Pymt_Mode === "CREDIT CARD" ||
//                     item?.Pymt_Mode === "DEBIT CARD"
//                     ? item?.Rcpt_Amt
//                     : item?.C,
//                 Bank: item?.Pymt_Mode === "NEFT" ? item?.Rcpt_Amt : item?.C,
//                 Smart_Hub: item?.Pymt_Mode === "SMART HUB" ? item?.Rcpt_Amt : item?.C,
//                 Upi: item?.Pymt_Mode === "BHARAT PAY" ? item?.Rcpt_Amt : item?.C,
//             }));

//             setTabledata1(transformedData1);

//             const calculateCombinedTotals = (data1: any, data2: any, totalColumns: any) => {
//                 const combinedData = [...data1, ...data2];
//                 const totals = totalColumns.reduce((acc: any, columnName: any) => {
//                     acc[columnName] = combinedData.reduce(
//                         (sum, row) => sum + (row[columnName] || 0),
//                         0
//                     );
//                     return acc;
//                 }, {});
//                 return totals;
//             };

//             const totalColumns = ["Bill_Amt", "Cash","Credit_Card", "Credit", "Other_Column"];
//             const combinedTotals = calculateCombinedTotals(fetchedData, fetchedData, totalColumns);

//             console.log(combinedTotals, "Combined Totals");

//             setData(combinedTotals);
//             // setFormData((prevData) => ({
//             //     ...prevData,
//             //     Today_Coll: combinedTotals.Bill_Amt || 0,
//             // }));

//             const totalCash = transformedData.reduce((sum: number, item: any) => {
//                 return sum + (parseFloat(item.Cash) || 0);
//             }, 0);
//             setFormData((prevData) => ({
//                 ...prevData,
//                 Opening_Bal: result?.data?.Opening_Bal || 0,
//                 Today_Coll: totalCash,
//             }));
//         } catch (error) {
//             console.error("Error fetching data:", error);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const onRowDoubleClick = async (row: any) => {
//         console.log(row, "row");

//     };

//     return (
//         <div>
//             <div>
//                 <div className="md:col-span-12 gap-2">
//                     <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
//                         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                             <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
//                                 <div className="ml-2">Bill Register</div>
//                                 <button onClick={() => { console.log(user, formData, "combinedTotals") }}>check</button>
//                             </div>
//                             <button onClick={() => { console.log(tabledata, "tabledata") }}>check</button>
//                         </div>
//                     </div>
//                 </div>
//                 <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-b p-2">
//                     <div className="md:col-span-4 lg:col-span-2 col-span-12">
//                         <SelectSearch
//                             selectedValue={formData.loc_code.toString()}
//                             options={filteredBranchData}
//                             title={"Branch Name"}
//                             name={"loc_code"}
//                             handleInputChange={handleInputChange}
//                         />
//                     </div>
//                     <div className="md:col-span-4 lg:col-span-2 col-span-12">
//                         <Ainput
//                             title="Date"
//                             type="date"
//                             name="Date"
//                             value={formData.Date}
//                             handleInputChange={handleInputChange}
//                         />
//                     </div>

//                     <div className="md:col-span-2 lg:mt-5 mt-2 md:mt-5">
//                         <Button variant={"save"} className="mt-1" color="primary" onClick={BillRegister}>show</Button>
//                     </div>
//                     <div className="col-span-12  ">
//                         <DataTable
//                             columns={columns}
//                             data={tabledata}
//                             onRowDoubleClick={onRowDoubleClick}
//                             totalColumns={totalColumns}
//                         />
//                     </div>
//                 </div>
//             </div>

//             <div>
//                 <div className="md:col-span-12 gap-2 mt-1">
//                     <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
//                         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                             <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
//                                 <div className="ml-2">OlD & Others</div>
//                             </div>

//                         </div>
//                     </div>
//                 </div>
//                 <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-b p-2">
//                     <div className="col-span-12 ">
//                         <DataTable
//                             columns={columns1}
//                             data={tabledata1}
//                             onRowDoubleClick={onRowDoubleClick}
//                             totalColumns={totalColumns}
//                             combinedTotals={data}
//                         />
//                     </div>
//                 </div>

//                 <div className="mt-1 py-1 grid grid-cols-12">
//                     <div className="col-span-12 md:col-span-3"></div>
//                     <div className="col-span-12 md:col-span-5 shadow-signUp rounded">
//                         <div className="md:col-span-12 gap-2">
//                             <div className="rounded-t bg-white dark:bg-dark px-4 py-1">
//                                 <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                                     <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
//                                         <div className="ml-2">CASH CLOSING DATE:{formattedDate}</div>
//                                     </div>
//                                     <div>
//                                         <Button className="mr-1" variant={"update"}>Save</Button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="grid grid-cols-12 gap-2 mt-4 p-2">
//                             {/* Opening Balance */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">OPENING BALANCE</div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Opening_Bal"
//                                     type="number"
//                                     value={formData.Opening_Bal}
//                                     className="input-field"
//                                     placeholder="Amount"
//                                     onChange={handleInputChange}
//                                     disabled
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3"></div>

//                             {/* Today Collection */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">TODAY COLLECTION</div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Today_Coll"
//                                     type="number"
//                                     value={formData.Today_Coll}
//                                     className="input-field"
//                                     placeholder="Amount"
//                                     disabled
//                                     onChange={handleInputChange}
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3">

//                                 <div>
//                                     {calculateTotal()}
//                                 </div>
//                             </div>

//                             {/* Less */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">LESS</div>
//                             <div className="col-span-6 md:col-span-3"> </div>
//                             <div className="col-span-6 md:col-span-3"></div>

//                             {/* Cash Transfer */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">
//                                 CASH TO BANK A/C
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Cash_to_bank"
//                                     type="number"
//                                     value={formData.Cash_to_bank}

//                                     placeholder="Amount"
//                                     onChange={handleInputChange}
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Cash_Trf"
//                                     type="number"
//                                     disabled
//                                     className="input-field"
//                                     placeholder="Amount"
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>

//                             {/* Petty Cash */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">CASH TO PETTY CASH</div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Cash_to_petty_cash"
//                                     type="number"
//                                     value={formData.Cash_to_petty_cash}
//                                     // className="input-field"
//                                     placeholder="Amount"
//                                     onChange={handleInputChange}
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Petty_Cash"
//                                     type="number"
//                                     disabled
//                                     // value={formData.Petty_Cash2}
//                                     // className="input-field"
//                                     placeholder="Amount"
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>

//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base"> PAYMENT VOUCHER</div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Payment_voucher"
//                                     type="number"
//                                     value={formData.Payment_voucher}
//                                     placeholder="Amount"
//                                     onChange={handleInputChange}
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="pymt_Vocher2"
//                                     type="number"
//                                     disabled
//                                     // value={formData.pymt_Vocher2}
//                                     placeholder="Amount"
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>

//                             {/* Closing Balance */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">CLOSING BALANCE</div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Closing_Bal"
//                                     type="number"
//                                     disabled
//                                     placeholder="Amount"
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Closing_Bal"
//                                     type="number"
//                                     value={formData.Closing_Bal}
//                                     // className="input-field"
//                                     placeholder="Amount"
//                                     onChange={handleInputChange}
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>

//                             {/* Books Closing Balance */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">
//                                 BOOKS CLOSING BALANCE
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Books_Closing"
//                                     type="number"
//                                     disabled
//                                     className="input-field"
//                                     placeholder="Amount"
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Books_Closing"
//                                     type="number"
//                                     value={formData.Books_Closing_Bal}
//                                     // className="input-field"
//                                     placeholder="Amount"
//                                     onChange={handleInputChange}
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>

//                             {/* Difference */}
//                             <div className="col-span-12 md:col-span-6 text-sm md:text-base">DIFFERENCE</div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Difference"
//                                     type="number"
//                                     disabled
//                                     className="input-field"
//                                     placeholder="Amount"
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                             <div className="col-span-6 md:col-span-3">
//                                 <input
//                                     name="Diffe_Bal"
//                                     type="number"
//                                     value={formData.Diffe_Bal}
//                                     // className="input-field"
//                                     placeholder="Amount"
//                                     onChange={handleInputChange}
//                                     className="border-none text-right w-full rounded py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
//                                 />
//                             </div>
//                         </div>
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
import Ainput from "@/components/atoms/Input";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import { Button } from "@/components/ui/button";
import SelectSearch from "@/components/atoms/Select";
import DataTable from "./Cashier_Table";
import Swal from "sweetalert2";
import { MdAccountCircle } from "react-icons/md";

export default function page() {
  const user = useCurrentUser();
  const columns1 = [
    {
      Header: "Sr No",
      accessor: "Sl_No",
    },
    {
      Header: "Bill No",
      accessor: "Bill_No",
    },
    {
      Header: "Bill Date",
      accessor: "acnt_date",
      Cell: ({ value }: any) => {
        if (!value) return "N/A"; // Handle empty or null dates
        const date = new Date(value);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
      },
    },
    {
      Header: "Job Card No",
      accessor: "Job_No",
    },
    {
      Header: "Service Type",
      accessor: "Service_Type",
    },
    {
      Header: "Registration No",
      accessor: "Reg_No",
    },
    {
      Header: "Party Name",
      accessor: "Ledger_Name",
    },
    {
      Header: "Bill Amt",
      accessor: "Bill_Amt",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Cash",
      accessor: "Cash",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Credit Card",
      accessor: "Credit_Card",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Upi",
      accessor: "Upi",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Smart Hub",
      accessor: "Smart_Hub",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Bank",
      accessor: "Bank",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Credit",
      accessor: "Credit",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "P/D",
      accessor: "P/D",
    },
    {
      Header: "Auto Points",
      accessor: "Auto_Points",
    },
    {
      Header: "Discount",
      accessor: "Disco_Unt",
    },
    {
      Header: "Remark",
      accessor: "Remark",
    },
  ];

  const columns = [
    {
      Header: "Sr No",
      accessor: "Sl_No",
    },
    {
      Header: "Bill No",
      accessor: "Bill_No",
    },
    {
      Header: "Bill Date",
      accessor: "Bill_Date",
      Cell: ({ value }: any) => {
        if (!value) return "N/A"; // Handle empty or null dates
        const date = new Date(value);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
      },
    },
    {
      Header: "Job Card No",
      accessor: "Job_No",
    },
    {
      Header: "Service Type",
      accessor: "Service_Type",
    },
    {
      Header: "Registration No",
      accessor: "Reg_No",
    },
    {
      Header: "Party Name",
      accessor: "Ledger_Name",
    },
    {
      Header: "Bill Amt",
      accessor: "Bill_Amt",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Cash",
      accessor: "Cash",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Credit Card",
      accessor: "Credit_Card",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Upi",
      accessor: "Upi",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Smart Hub",
      accessor: "Smart_Hub",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Bank",
      accessor: "Bank",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "Credit",
      accessor: "Credit",
      align: "right",
      Cell: ({ value }: any) => (value ? parseFloat(value).toFixed(2) : "0.00"),
    },
    {
      Header: "P/D",
      accessor: "P/D",
    },
    {
      Header: "Auto Points",
      accessor: "Auto_Points",
    },
    {
      Header: "Discount",
      accessor: "Disco_Unt",
    },
    {
      Header: "Remark",
      accessor: "Remark",
    },
  ];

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

  function formatDateToDDMMYYYY(date: Date): string {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }
  const today = new Date();
  const formattedDate = formatDateToDDMMYYYY(today);
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [data, setData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const [tabledata1, setTabledata1] = useState([]);

  let [formData, setFormData] = useState({
    loc_code: user?.branch,
    Date: currentDate,
    Opening_Bal: 0,
    Today_Coll: 0,
    Cash_to_bank: null,
    Cash_to_petty_cash: null,
    Payment_voucher: null,
    Closing_Bal: 0,
    Books_Closing_Bal: 100,
    Diffe_Bal: 0,
    user_id: user?.id,
    UID: 1,
  });

  const totalColumns = [
    "Bill_Amt",
    "Cash",
    "Credit_Card",
    "Upi",
    "Smart_Hub",
    "Bank",
    "Credit",
  ];
  const calculateCombinedTotals = (
    data1: any,
    data2: any,
    totalColumns: any
  ) => {
    const combinedData = [...(data1 || []), ...(data2 || [])];
    return totalColumns.reduce((acc: any, columnName: any) => {
      acc[columnName] = combinedData.reduce(
        (sum, row) => sum + (Number(row[columnName]) || 0),
        0
      );

      return acc;
    }, {});
  };
  const combinedTotals = calculateCombinedTotals(
    tabledata,
    tabledata1,
    totalColumns
  );
  formData.Today_Coll = combinedTotals["Cash"];

  const handleInputChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleInputChange1 = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    calculateTotal();
  }, [formData?.Opening_Bal, formData?.Today_Coll]);

  const calculateTotal = () => {
    const Opening_Bal1 = parseFloat(formData?.Opening_Bal || "0");
    const Today_Bal1 = parseFloat(formData?.Today_Coll || "0");
    return Opening_Bal1 + Today_Bal1;
  };

  useEffect(() => {
    calculateTotalLess();
  }, [
    formData?.Cash_to_bank,
    formData?.Cash_to_petty_cash,
    formData?.Payment_voucher,
  ]);

  const calculateTotalLess = () => {
    const Cash_to_bank1 = parseFloat(formData?.Cash_to_bank || "0");
    const Cash_to_petty_cash1 = parseFloat(formData?.Cash_to_petty_cash || "0");
    const Payment_voucher1 = parseFloat(formData?.Payment_voucher || "0");
    return Cash_to_bank1 + Cash_to_petty_cash1 + Payment_voucher1;
  };

  useEffect(() => {
    closingBal();
  }, [
    formData?.Cash_to_bank,
    formData?.Cash_to_petty_cash,
    formData?.Payment_voucher,
    formData?.Opening_Bal,
    formData?.Today_Coll,
  ]);

  const closingBal = () => {
    const a = calculateTotal() - calculateTotalLess();
    setFormData((prev) => ({
      ...prev,
      Closing_Bal: a,
    }));
    return a;
  };

  useEffect(() => {
    Differ();
  }, [
    formData?.Closing_Bal,
    formData?.Books_Closing_Bal,
    formData?.Cash_to_bank,
    formData?.Cash_to_petty_cash,
    formData?.Payment_voucher,
  ]);

  const Differ = () => {
    const Closing_Bal1 = parseFloat(formData?.Closing_Bal || "0");
    const Books_Closing_Bal1 = parseFloat(formData?.Books_Closing_Bal || "0");
    const a = Closing_Bal1 - Books_Closing_Bal1;

    console.log(a, "aaaaaa");
    setFormData((prev) => ({
      ...prev,
      Diffe_Bal: a,
    }));
  };

  const [branchdata, setBranchdata] = useState([]);
  useEffect(() => {
    branch();
  }, []);
  const branch = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/PartSuggestive/branch`,
        {},
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setBranchdata(response.data.Result.Branch);
    } catch (error) {
      console.log("Error saving data:", error.response?.data || error.message);
    }
  };
  const a = user?.multi;
  const selectedValues = a.split(",");
  const filteredBranchData = branchdata?.filter((option) =>
    selectedValues.includes(option.value)
  );

  useEffect(() => {
    // BillRegister()
  }, []);

  const BillRegister = async () => {
    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Cashier_Daily_Report/getData`,
        {
          Date: formData?.Date,
          loc_code: formData?.loc_code,
          user_code: user?.id,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result, "API Response");

      const fetchedData = result?.data?.Result || [];
      const fetchedData1 = result?.data?.old || [];
      const transformedData = fetchedData.map((item: any) => ({
        ...item,
        Cash: item?.Pymt_Mode === "CASH" ? item?.Rcpt_Amt : item?.C,
        Credit_Card:
          item?.Pymt_Mode === "CREDIT CARD / DEBIT CARD" ||
          item?.Pymt_Mode === "CREDIT CARD" ||
          item?.Pymt_Mode === "DEBIT CARD"
            ? item?.Rcpt_Amt
            : item?.C,
        Bank: item?.Pymt_Mode === "NEFT" ? item?.Rcpt_Amt : item?.C,
        Smart_Hub: item?.Pymt_Mode === "SMART HUB" ? item?.Rcpt_Amt : item?.C,
        Upi: item?.Pymt_Mode === "BHARAT PAY" ? item?.Rcpt_Amt : item?.C,
      }));

      const transformedData1 = fetchedData1.map((item: any) => ({
        ...item,
        Cash: item?.Pymt_Mode === "CASH" ? item?.Rcpt_Amt : item?.C,
        Credit_Card:
          item?.Pymt_Mode === "CREDIT CARD / DEBIT CARD" ||
          item?.Pymt_Mode === "CREDIT CARD" ||
          item?.Pymt_Mode === "DEBIT CARD"
            ? item?.Rcpt_Amt
            : item?.C,
        Bank: item?.Pymt_Mode === "NEFT" ? item?.Rcpt_Amt : item?.C,
        Smart_Hub: item?.Pymt_Mode === "SMART HUB" ? item?.Rcpt_Amt : item?.C,
        Upi: item?.Pymt_Mode === "BHARAT PAY" ? item?.Rcpt_Amt : item?.C,
        // CHEQUE
        // ECS
      }));
      setTabledata(transformedData);
      setTabledata1(transformedData1);
      setFormData((prevData) => ({
        ...prevData,
        Opening_Bal: result?.data?.Opening_Bal,
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const Savedata = async () => {
    const updatedRecords1 = tabledata.map((record) => ({
      ...record,
      UID: 1,
      user_code: user?.id,
      Tran_Date: formData?.Date,
      Type: "1",
    }));

    const updatedRecords12 = tabledata1.map((record) => ({
      ...record,
      UID: 1,
      user_code: user?.id,
      Tran_Date: formData?.Date,
      Type: "2",
    }));
    console.log(updatedRecords1, "updatedRecords");
    console.log(updatedRecords12, "updatedRecords2");
    const mergedRecords = [...updatedRecords1, ...updatedRecords12];
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/Cashier_Daily_Report/insertData`,
        {
          mergedRecords: mergedRecords,
          formData: formData,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
      console.log(result);
      if (result?.data?.Status == "false") {
        Swal.fire({
          icon: "info",
          title: "info!",
          text: `Data for date ${formData?.Date} already exists. Insertion aborted.`,
        });
      } else {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: `Data insert Successfully`,
        });
      }
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onRowDoubleClick = async (row: any) => {
    console.log(row, "row");
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-medium text-base lg:text-xl text-pretty uppercase">
                <MdAccountCircle size={26} />
                <div>Bill Register</div>
              </div>
              <div className="flex gap-2">
                <Button variant="update" onClick={Savedata}>
                  Save
                </Button>
                <Button
                  variant="print"
                  onClick={() => window.history.back()}
                  className="flex items-center gap-2"
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-b p-2">
          <div className="md:col-span-4 lg:col-span-2 col-span-12">
            <SelectSearch
              selectedValue={formData.loc_code.toString()}
              options={filteredBranchData}
              title={"Branch Name"}
              name={"loc_code"}
              handleInputChange={handleInputChange}
            />
          </div>
          <div className="md:col-span-4 lg:col-span-2 col-span-12">
            <Ainput
              title="Date"
              type="date"
              name="Date"
              value={formData.Date}
              handleInputChange={handleInputChange}
            />
          </div>

          <div className="md:col-span-2 lg:mt-5 mt-2 md:mt-5">
            <Button
              variant={"save"}
              className="mt-1"
              color="primary"
              onClick={BillRegister}
            >
              show
            </Button>
          </div>
          <div className="col-span-12  ">
            <DataTable
              columns={columns}
              data={tabledata}
              onRowDoubleClick={onRowDoubleClick}
              totalColumns={totalColumns}
            />
          </div>
        </div>
      </div>

      <div>
        <div className="md:col-span-12 gap-2 mt-1">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                <div className="ml-2">OlD & Others</div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-b p-2">
          <div className="col-span-12 ">
            <DataTable
              columns={columns1}
              data={tabledata1}
              onRowDoubleClick={onRowDoubleClick}
              totalColumns={totalColumns}
              combinedTotals={combinedTotals}
            />
          </div>
        </div>

        <div className="mt-1 py-1 grid grid-cols-12">
          <div className="col-span-12 md:col-span-3"></div>
          <div className="col-span-12 md:col-span-5 shadow-signUp rounded">
            <div className="md:col-span-12 gap-2">
              <div className="rounded-t bg-white dark:bg-dark px-4 py-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex px-1 font-medium  text-base lg:text-xl text-pretty uppercase">
                    <div className="ml-2">
                      CASH CLOSING DATE: {formattedDate}
                    </div>
                  </div>
                  <div>
                    {/* <Button className="mr-1" variant={"update"} onClick={Savedata}>Save</Button> */}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-2 mt-4 p-2">
              {/* Opening Balance */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                OPENING BALANCE
              </div>
              <div className="col-span-6 text-right mr-8 md:col-span-3">
                {formData?.Opening_Bal?.toFixed(2)}
              </div>
              <div className="col-span-6 md:col-span-3"></div>

              {/* Today Collection */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                TODAY COLLECTION
              </div>
              <div className="col-span-6 text-right mr-8 md:col-span-3">
                {formData?.Today_Coll?.toFixed(2)}
              </div>
              <div className="col-span-6 md:col-span-3">
                <div className="text-right mr-8">
                  {calculateTotal()?.toFixed(2)}
                </div>
              </div>
              <hr className="col-span-12"></hr>
              {/* Less */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                LESS
              </div>
              <div className="col-span-6 md:col-span-3"> </div>
              <div className="col-span-6 md:col-span-3"></div>

              {/* Cash Transfer */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                CASH TO BANK A/C
              </div>
              <div className="col-span-6 md:col-span-3">
                <input
                  name="Cash_to_bank"
                  type="number"
                  value={formData.Cash_to_bank}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onFocus={(e) => {
                    e.target.value = formData.Cash_to_bank;
                  }}
                  onBlur={(e) => {
                    const value = parseFloat(e.target.value) || 0;
                    e.target.value = value.toFixed(2);
                    handleInputChange1({
                      target: { name: "Cash_to_bank", value: e.target.value },
                    });
                  }}
                  onChange={(e) => handleInputChange1(e)}
                />
              </div>
              <div className="col-span-6 md:col-span-3"></div>

              {/* Petty Cash */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                CASH TO PETTY CASH
              </div>
              <div className="col-span-6 md:col-span-3">
                <input
                  name="Cash_to_petty_cash"
                  type="number"
                  value={formData.Cash_to_petty_cash}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onFocus={(e) => {
                    e.target.value = formData.Cash_to_petty_cash;
                  }}
                  onBlur={(e) => {
                    const value = parseFloat(e.target.value) || 0;
                    e.target.value = value.toFixed(2);
                    handleInputChange1({
                      target: {
                        name: "Cash_to_petty_cash",
                        value: e.target.value,
                      },
                    });
                  }}
                  onChange={(e) => handleInputChange1(e)}
                />
              </div>
              <div className="col-span-6 md:col-span-3"></div>

              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                {" "}
                PAYMENT VOUCHER
              </div>
              <div className="col-span-6 md:col-span-3">
                <input
                  name="Payment_voucher"
                  type="number"
                  value={formData.Payment_voucher}
                  className="border-none text-right mb-1 w-full rounded dark:bg-input py-1 px-4 border-b-2 border-black focus:border-blue-500 focus:outline-none"
                  placeholder="Amount"
                  onFocus={(e) => {
                    e.target.value = formData.Payment_voucher;
                  }}
                  onBlur={(e) => {
                    const value = parseFloat(e.target.value) || 0;
                    e.target.value = value.toFixed(2);
                    handleInputChange1({
                      target: {
                        name: "Payment_voucher",
                        value: e.target.value,
                      },
                    });
                  }}
                  onChange={(e) => handleInputChange1(e)}
                />
              </div>
              <div className="col-span-6 text-right mr-8 md:col-span-3">
                {calculateTotalLess()?.toFixed(2)}
              </div>
              <hr className="col-span-12"></hr>
              {/* Closing Balance */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                CLOSING BALANCE
              </div>
              <div className="col-span-6 md:col-span-3"></div>
              <div className="col-span-6 text-right mr-8 md:col-span-3">
                {formData.Closing_Bal?.toFixed(2)}
              </div>

              {/* Books Closing Balance */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                BOOKS CLOSING BALANCE
              </div>
              <div className="col-span-6 md:col-span-3"></div>
              <div className="col-span-6 text-right mr-8 md:col-span-3">
                {formData.Books_Closing_Bal?.toFixed(2)}
              </div>
              <hr className="col-span-12"></hr>
              {/* Difference */}
              <div className="col-span-12 md:col-span-6 text-sm md:text-base">
                DIFFERENCE
              </div>
              <div className="col-span-6 md:col-span-3"></div>
              <div className="col-span-6 text-right mr-8 md:col-span-3">
                {formData.Diffe_Bal?.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
