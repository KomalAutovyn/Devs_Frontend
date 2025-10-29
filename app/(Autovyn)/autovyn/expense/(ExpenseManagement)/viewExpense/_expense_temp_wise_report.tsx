"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";
import DataTable from "./_approverTable";
import PaginatedTable from "./PaginatedTable";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { FaUsers } from "react-icons/fa";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import HashloaderComponent from "@/components/Templates/hashloader";
import {
  LuTarget,
  LuUserPlus,
  LuFileText,
  LuCircleX,
  LuDollarSign,
  LuClipboardCheck,
  LuRefreshCcwDot,
  LuTrendingDown,
  LuTrendingUp,
  LuClock,
  LuFolderOpen,
  LuClipboardX,
} from "react-icons/lu";
import { FiMinus } from "react-icons/fi";
import { Checkbox } from "antd";
import Fselect from "@/components/atoms/Fselect";
import FselectMulti from "@/components/atoms/Fselectmulti";
import { Wallet } from "lucide-react";

interface OrderBooking {
  UTD: number | null;
  Trans_ID: string | null;
  Trans_Date: string | null; // ISO 8601 date string
  Trans_Ref_Date: string | null; // ISO 8601 date string
  Variant_CD: string | null;
  ECOLOR_CD: string | null;
  Cust_Name: string | null;
  Team_Head: string | null;
  Loc_Cd: string | null;
  Godown_Code: number | null;
  EXECUTIVE: string | null;
  godw_name: string | null;
  TAXABLE_VALUE: number | null;
  Modl_Name: string | null;
  item_code: number | null;
  Modl_Grp: number | null;
  tran_id: number | null;
  Appr_1_Stat: string | null | null;
  Appr_2_Stat: string | null | null;
  Appr_3_Stat: string | null | null;
  SRM: string | null;
  Fin_Appr: string | null | null;
  is_gd: number | null;
  remark_dse: string | null;
  Approved_Amt: number | null | null;
  Refund_id: string | null | null;
  ImagePaths: string | null; // Assuming it is a string of concatenated paths
  Modl_Group_Name: string | null;
  Color: string | null;
}
const intialpop: OrderBooking = {
  UTD: null,
  Trans_ID: null,
  Trans_Date: null, // ISO 8601 date string
  Trans_Ref_Date: null, // ISO 8601 date string
  Variant_CD: null,
  ECOLOR_CD: null,
  Cust_Name: null,
  Team_Head: null,
  Loc_Cd: null,
  Godown_Code: null,
  EXECUTIVE: null,
  godw_name: null,
  TAXABLE_VALUE: null,
  Modl_Name: null,
  item_code: null,
  Modl_Grp: null,
  tran_id: null,
  Appr_1_Stat: null,
  SRM: null,
  Appr_2_Stat: null,
  Appr_3_Stat: null,
  Fin_Appr: null,
  is_gd: null,
  remark_dse: null,
  Approved_Amt: null,
  Refund_id: null,
  ImagePaths: null, // Assuming it is a string of concatenated paths
  Modl_Group_Name: null,
  Color: null,
};

// Cell: ({ value }) => {
//   if (!value) return ""; // Check for null or undefined value and return empty string

//   const dateObj = new Date(value);

//   if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string

//   const day = dateObj.getDate();
//   const month = dateObj.toLocaleString("default", { month: "long" });
//   const year = dateObj.getFullYear();
//   const formattedDate = `${day} ${month} ${year}`;

//   return formattedDate;
// },
const Approver2 = ({ isUser, isReport = false }) => {
  const column1 = [
    { Header: "Exp. Id", accessor: "Expense_Id" },
    {
      Header: "Date",
      accessor: "Created_At",
      Cell: ({ value }) => {
        if (!value) return ""; // Check for null or undefined value and return empty string
        const dateObj = new Date(value);
        if (isNaN(dateObj)) return ""; // Check if the date is invalid and return empty string
        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        return formattedDate;
      },
    },
    { Header: "Employee Name", accessor: "emp_name" },
    { Header: "Template Name", accessor: "Template_Name" },
    { Header: "Total Exp.", accessor: "total_exp", align: "center" },
    { Header: "Total Exp. Amount", accessor: "total", align: "right" },
    { Header: "Remark", accessor: "REMARK" },
    { Header: "Branch", accessor: "emp_location" },
    { Header: "Final Status", accessor: "Fin_Status" },
    {
      Header: "Approver 1",
      accessor: "apr1_name",
      Cell: ({ row }) => (
        <div
          className={`${
            row.original.Appr_1_Stat == 1
              ? "border-save border-2 p-1"
              : row.original.Appr_1_Stat == 0
              ? "border-exit border-2 p-1"
              : row.original.apr1_name
              ? "border-yellow border-2 p-1"
              : ""
          }`}
        >
          {row.original.apr1_name}
        </div>
      ),
    },
    {
      Header: "Approver 2",
      accessor: "apr2_name",
      Cell: ({ row }) => (
        <div
          className={`${
            row.original.Appr_2_Stat == 1
              ? "border-save border-2 p-1"
              : row.original.Appr_2_Stat == 0
              ? "border-exit border-2 p-1"
              : row.original.apr2_name
              ? "border-yellow border-2 p-1"
              : ""
          }`}
        >
          {row.original.apr2_name}
        </div>
      ),
    },
    {
      Header: "Approver 3",
      accessor: "apr3_name",
      Cell: ({ row }) => (
        <div
          className={`${
            row.original.Appr_3_Stat == 1
              ? "border-sav border-2 p-1"
              : row.original.Appr_3_Stat == 0
              ? "border-exit border-2 p-1"
              : row.original.apr3_name
              ? "border-yellow border-2 p-1"
              : ""
          }`}
        >
          {row.original.apr3_name}
        </div>
      ),
    },
  ];
  const [filtereddata, setFiltereddata] = useState([]);
  const [tabelDatata, settabelDatata] = useState([]);
  const [remark, setRemark] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [columns1, setcolumns1] = useState(column1);
  const [column, setcolumn] = useState([]);
  const [showdata, setShowdata] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [popupdata, setPopupdata] = useState<OrderBooking>(intialpop);
  const [loader, setloader] = useState(false);
  const [D1, setD1] = useState(0);
  const [D2, setD2] = useState(0);
  const [D3, setD3] = useState(0);
  const [showOldData, setShowOldData] = useState(false);
  const [oldData, setOldData] = useState(null);

  const user = useCurrentUser();
  const { toast } = useToast();
  const showdataforReapp = async () => {
    //show branch
    if (showOldData) {
      setShowOldData(false);
      return;
    }
    // setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/ShowBudget`,
        {
          popupdata,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      // setIsClicked(false);
      setShowOldData(true);
      setOldData(result.data[0]);
    } catch (err) {
      // setIsClicked(false);
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
    }
  };
  const [selectedTemp, setselectedTemp] = useState();
  const [templates, setTemplates] = useState([]);
  const [Location, setLocation] = useState([]);

  useEffect(() => {
    filterByStatusD1D2D3(tabledata);
  }, [tabledata]);
  useEffect(() => {
    branchapi();
    tabledataapi();
  }, []);

  const [varable, setvarable] = useState(0);

  const handleInputForm = (name, value) => {
    setselectedTemp(value);
    if (value) {
      setvarable((prev) => prev + 1);
    }
  };
  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/BranchApi`,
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
      setLocation([
        {
          value: result.data.branch.map((i) => i.value).join(","),
          label: "ALL BRANCH",
        },
        ...result.data.branch,
      ]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const tabledataapi = async () => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/Alltemplates`,
        {
          EMPCODE: user?.EMPCODE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data.data);
      result.data.data = await Promise.all(
        result.data.data?.map(async (item) => ({
          value: item.id?.toString(),
          label: item.name?.toString(),
        }))
      );
      setTemplates([
        { value: "ALL", label: "Select All" },
        ...result.data.data,
      ]);

      setselectedTemp(result.data.data[0].value);
      setTimeout(() => {
        setloader(false);
      }, 700);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const Status = [
    {
      value: 3,
      label: "All",
    },
    {
      value: 2,
      label: "Pending",
    },
    {
      value: 1,
      label: "Approved",
    },
    {
      value: 0,
      label: "Reject",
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

  const changeTableData = (option) => {
    handleDateChange("status", option);
  };

  const renderDataCard = (
    title,
    icon,
    currentValue,
    previousValue,
    color,
    value
  ) => {
    return (
      <div
        onClick={() => changeTableData(value)}
        className="cursor-pointer  col-span-12 lg:col-span-2 bg-white hover:dark:bg-[#090E34] hover:bg-[#F5F5F5] dark:bg-gray-800 rounded-lg shadow-md p-3 dark:bg-primary dark:bg-opacity-10 flex justify-center items-center gap-4"
      >
        <div className="w-3/4 ">
          <p className=" text-2xl font-semibold  uppercase  flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {icon}
            <p className={`text-2xl text-${color}`}>{currentValue}</p>
          </p>
          <p className="hover:underline font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2 text-ellipsis whitespace-nowrap">
            {title}
          </p>
        </div>
        <div className="w-1/4 flex items-center gap-x-2">
          {previousValue}
          <div></div>
        </div>
      </div>
    );
  };
  const todayOneMonthBackDate = getCurrentDate(1);
  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: todayOneMonthBackDate,
    DATE_TO: currentDate,
    branch: user?.branch,
    status: 2,
    DRIVE: false,
    Location: user?.branch,
  });
  useEffect(() => {
    showdatafortable();
  }, [selectedTemp, dates.Location]);

  const approver = async () => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/approveMainExpense`,
        {
          tran_id: popupdata,
          Appr_Code: user?.EMPCODE,
          Remark: remark,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      toast({
        title: "Approve Successfully",
        variant: "default",
      });

      setsellectedrowdata([]);
      setRemark(null);
      // let updatedTableData = [...tabledata];
      // updatedTableData[popupdata?.index] = result.data?.data;
      // setTabledata(updatedTableData);
      // setFiltereddata(filterByStatus(tabledata, dates.status));
      // setIsDialogOpen(false)
      // setPopupdata(intialpop)
      setloader(false);
      showdataforApprvertable();
      setIsDialogOpen(false);
    } catch (err) {
      setloader(false);

      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
      setsellectedrowdata([]);
      setRemark(null);
    }
  };
  const reject = async () => {
    //reject button
    setloader(true);

    const tran_id = selectedrowdata;
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/RejectMainExpense/`,
        {
          tran_id: popupdata,
          Appr_Code: user?.EMPCODE,
          Remark: remark,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      toast({
        title: "Rejected Successfully",
        variant: "default",
      });

      // setsellectedrowdata([]);
      // setRemark(null);
      setloader(false);

      // let updatedTableData = [...tabledata];
      // updatedTableData[popupdata?.index] = result.data?.data;
      // setTabledata(updatedTableData);
      // setFiltereddata(filterByStatus(tabledata, dates.status));
      setRemark(null);
      showdataforApprvertable();
      setIsDialogOpen(false);
      // setIsDialogOpen(false)
      // setPopupdata(intialpop)
    } catch (err) {
      console.log(err);
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
      setloader(false);
      setRemark(null);
    }
  };

  const handleDateChange = (name: any, value: any) => {
    if (name == "status") {
      setFiltereddata([]);
      let newVlaue = value;
      if (value == 2) {
        newVlaue = null;
      }
      setFiltereddata(filterByStatus(tabledata, newVlaue));
    }
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = (row, index) => {
    console.log(row);
    setcolumn([{ Header: "SRNO", accessor: "SRNO" }, ...row.column_array]);
    const expenseDetailsWithSrno = row.expense_details.map((item, index) => {
      return {
        SRNO: index + 1, // Add srno property, starting from 1
        ...item, // Spread the original object properties
      };
    });

    // Call settabelDatata with the modified array
    settabelDatata(expenseDetailsWithSrno);
    setRemark(null);
    setPopupdata(intialpop);
    setPopupdata({ ...row, index });
    setIsDialogOpen(true);
    setShowdata(true);
  };

  function filterByStatus(data, status) {
    if (status == 3) {
      return data;
    } else {
      if (isUser) {
        return data.filter((item) => item.Fin_Appr == status);
      } else {
        return data.filter((item) => item.status_khud_ka == status);
      }
    }
  }
  function filterByStatusD1D2D3(data) {
    console.log(data, "akjsdhkasdhkjsajd");
    if (isUser) {
      setD1(data.filter((item) => item.Fin_Appr == null)?.length);
      setD2(data.filter((item) => item.Fin_Appr == 1)?.length);
      setD3(data.filter((item) => item.Fin_Appr == 0)?.length);
    } else {
      setD1(data.filter((item) => item.status_khud_ka == null)?.length);
      setD2(data.filter((item) => item.status_khud_ka == 1)?.length);
      setD3(data.filter((item) => item.status_khud_ka == 0)?.length);
    }
  }
  useEffect(() => {
    setFiltereddata([]);
    let newVlaue = dates.status;
    if (dates.status == 2) {
      newVlaue = null;
    }
    setFiltereddata(filterByStatus(tabledata, newVlaue));
  }, [dates.status]);
  const showdatafortable = async () => {
    setloader(true);
    setFiltereddata([]);
    setTabledata([]);
    setsellectedrowdata([]);
    try {
      if (dates.status == "") {
        toast({
          title: `Please Select Status`,
          variant: "destructive",
        });
      } else {
        try {
          if (selectedTemp?.toString()?.includes(",") || !selectedTemp) return;
          let url = `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/viewExpense`;
          if (isReport) {
            url = `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/viewExpenseTemplateWiseReport`;
          }
          const Location = dates.Location.map((item) => item.value);
          const result = await axios.post(
            url,
            {
              username: user?.name,
              dateFrom: dates.DATE_FROM,
              dateto: dates.DATE_TO,
              status: dates.status,
              EMPCODE: isReport ? "" : user?.EMPCODE,
              location: Location,
              Team: dates.DRIVE,
              Template: selectedTemp,
            },
            {
              headers: {
                compcode: user?.Comp_Code,
                name: user?.name,
              },
            }
          );
          console.log(result, "ssk");
          const updatedData = result.data.map((item) => {
            // Find the corresponding status based on `item.statusValue`
            const Fin_Status =
              Status.find(
                (status) =>
                  (status.value == 2 ? null : status.value) === item.Fin_Appr
              )?.label || "Unknown";

            // Add the `status` key to the item
            return { ...item, Fin_Status };
          });
          setTabledata(updatedData);
          if (updatedData[0]) {
            if (selectedTemp == "ALL") {
              setcolumns1((prev) => [
                ...column1,
                ...[
                  { Header: "DESCRIPTION", accessor: "DESCRIPTION" },
                  // { "Header": "LOCATION", "accessor": "LOCATION" },
                  { Header: "RATE", accessor: "RATE" },
                  { Header: "QTY", accessor: "QTY" },
                  { Header: "AMOUNT", accessor: "AMOUNT" },
                  { Header: "FIELD 1", accessor: "F_1" },
                  { Header: "FIELD 2", accessor: "F_2" },
                  { Header: "FIELD 3", accessor: "F_3" },
                  { Header: "FIELD 4", accessor: "F_4" },
                  { Header: "FIELD 5", accessor: "F_5" },
                  { Header: "FIELD 6", accessor: "F_6" },
                  { Header: "FIELD 7", accessor: "F_7" },
                  { Header: "FIELD 8", accessor: "F_8" },
                  { Header: "FIELD 9", accessor: "F_9" },
                  { Header: "FIELD 10", accessor: "F_10" },
                ],
              ]);
            } else {
              setcolumns1((prev) => [
                ...column1,
                ...updatedData[0]?.column_array,
              ]);
            }
          } else {
            setcolumns1(column1);
          }

          let status;
          if (dates.status == 2) {
            status = null;
          } else {
            status = dates.status;
          }
          setloader(false);
          // console.log(result.data)
          setFiltereddata(filterByStatus(updatedData, status));
        } catch (err) {
          setloader(false);

          console.log(err);
        }
      }
    } catch (error) {
    } finally {
      setloader(false);
    }
  };
  useEffect(() => {
    console.log(columns1, "useEffect column1");
  }, [columns1]);
  const handleRemark = (name, value) => {
    setRemark(value);
  };

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between  gap-4">
              <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase items-center ">
                <Wallet
                  className="w-8 h-8 text-green-500 mt-1"
                  size={30}
                  title="Expense Management"
                />
                <div>
                  {" "}
                  {isReport
                    ? "Template wise Expense Report"
                    : isUser
                    ? "EXPENSE ADDED BY YOU"
                    : "EXPENSE APPROVER GRID"}
                </div>
              </div>
              <Button variant={"print"} onClick={() => history.back()}>
                Back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-2 md:grid-cols-12 lg:gap-3 gap-1  shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-2 ">
            <Ainput
              title="DATE FROM"
              type="date"
              name="DATE_FROM"
              value={dates.DATE_FROM}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2 ">
            <Ainput
              title="DATE TO"
              type="date"
              name="DATE_TO"
              value={dates.DATE_TO}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div>
          <div className="md:col-span-2 pt-1">
            <Fselect
              // setFirst={true}
              name="Templates"
              title="Templates"
              option={templates}
              initialValue={selectedTemp}
              handleInputChange={handleInputForm}
            />
          </div>
          <div className="md:col-span-2 pt-1">
            <FselectMulti
              initialValue={dates.Location?.toString()}
              name={"Location"}
              option={Location}
              handleInputChange={handleDateChange}
              title="Branch"
              errorMsg={!Location.length ? "No options Found" : ""}
              isMulti={true}
              setFirst={true}
            />
          </div>
          {isUser && !isReport && (
            <div className="md:col-span-2 flex items-end">
              <label
                htmlFor="DRIVE"
                onClick={() => handleDateChange("DRIVE", !dates.DRIVE)}
                className={`hover:shadow-md
                  cursor-pointer text-center flex justify-between px-2 w-full bg-[#dbeafe]  
                  ${
                    dates.DRIVE
                      ? "text-[#1e40af] dark:bg-[#dbeafe]"
                      : "text-[#7c7f85] dark:hover:bg-[#d8d9a278] dark:text-white dark:bg-[#5493e7a0]"
                  }
                    rounded h-[34px] flex items-center shadow-sm shadow-dark font-medium`}
              >
                <Checkbox checked={dates.DRIVE} className="mr-2" name="DRIVE" />

                {`Include Team`}
              </label>
            </div>
          )}
          <div className="md:col-span-2">
            <div className="h-full flex items-end">
              <Button onClick={showdatafortable} variant={"save"}>
                Show
              </Button>
            </div>
          </div>
          {/* <div className="md:col-span-3"></div> */}
          <div className="md:col-span-12 col-span-2">
            <div className="md:flex gap-2 mt-2">
              <div className="mt-1">
                {renderDataCard(
                  "PENDING EXPENSE",
                  <LuClock className="text-yellow" size={24} />, // Assuming a clock or pending icon
                  D1,
                  <FiMinus className="text-yellow" size={30} />,
                  "yellow",
                  "2"
                )}
              </div>
              <div className="mt-1">
                {renderDataCard(
                  "APPROVED EXPENSE",
                  <LuClipboardCheck className="text-primary" size={24} />,
                  D2,
                  <LuTrendingUp className="text-save" size={30} />,
                  "primary",
                  "1"
                )}
              </div>
              <div className="mt-1">
                {renderDataCard(
                  "REJECTED EXPENSE",
                  <LuClipboardX className="text-exit" size={24} />,
                  D3,
                  <LuTrendingDown className="text-exit" size={30} />,
                  "exit",
                  "0"
                )}
              </div>
            </div>
          </div>
          <div className="md:col-span-12 col-span-2">
            {filtereddata.length > 200 ? (
              <>
                <PaginatedTable
                  columns={columns1}
                  selectValue="Expense_Id"
                  data={filtereddata}
                  setsellectedrowdata={setsellectedrowdata}
                  height="400px"
                  onRowDoubleClick={doubleclicked}
                  key={dates.status}
                />
              </>
            ) : (
              <>
                <DataTable
                  status={dates.status}
                  columns={columns1}
                  selectValue="Expense_Id"
                  data={filtereddata}
                  setsellectedrowdata={setsellectedrowdata}
                  height="400px"
                  onRowDoubleClick={doubleclicked}
                  key={dates.status}
                />
              </>
            )}
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-full dark:bg-primaryop backdrop-blur-sm bg-off   max-w-screen-xl h-[590px] ">
          <DialogHeader>
            <DialogTitle>{popupdata.emp_name} ' s Details</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 h-full text-xs lg:text-sm  items-start">
                {/* <Button
                  onClick={showdataforReapp}
                  className="mb-2"
                  variant={"save"}
                >
                  Budget
                </Button> */}

                {showOldData && oldData && (
                  <div className="bg-exit bg-opacity-30 col-span-12 rounded-lg mb-4">
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Customer Name: {oldData.Cust_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Cancel Booking Id: {oldData.Trans_ID}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        SRM Name: {oldData.Team_Head}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        RM Name: {oldData.EXECUTIVE}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Branch {oldData.godw_name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Car Model: {oldData.Modl_Group_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Model Variant: {oldData.Modl_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">Color: {oldData.Color}</div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        DMS Booking Amount:{" "}
                        <span className="text-exit font-semibold">
                          {oldData.TAXABLE_VALUE} ₹
                        </span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Booking Amount Actual:{" "}
                        <span className="text-exit font-semibold">
                          {oldData.Booking_Amt_Actual} ₹
                        </span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Additional Amount:{" "}
                        <span className="text-exit font-semibold">
                          {oldData.Adnl_Amt} ₹
                        </span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Cancel Charges:{" "}
                        <span className="text-exit font-semibold">
                          {oldData.Cncl_Charges} ₹
                        </span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Final Refundable Amount:{" "}
                        <span className="text-exit font-semibold">
                          {oldData.Final_Amount} ₹
                        </span>
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Approver 1 Remark: {oldData?.Appr_1_Rem}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Approver 2 Remark: {oldData?.Appr_2_Rem}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Approver 3 Remark: {oldData?.Appr_3_Rem}
                      </div>
                    </div>
                    {oldData.Approved_Amt && (
                      <div className="col-span-12 lg:col-span-6 flex py-0.5 text-xs lg:text-sm">
                        <div className="ml-2 lg:ml-6">
                          Refund Amount:{" "}
                          <span className="text-save font-semibold">
                            {oldData.Approved_Amt} ₹
                          </span>
                        </div>
                      </div>
                    )}
                    <div className="col-span-12 flex py-0.5 text-xs lg:text-sm">
                      <div className="ml-2 lg:ml-6">
                        Reason of Cancellation: {oldData?.remark_dse}
                      </div>
                    </div>
                  </div>
                )}
                {showdata && (
                  <>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold text-exit  uppercase ml-6">
                        Total Amount: {popupdata.total}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Total Exp.: {popupdata.total_exp}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Added by: {popupdata.Created_emp_name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Template Name: {popupdata.Template_Name}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Approver 1 Remark: {popupdata.Appr_1_Rem}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Approver 2 Remark: {popupdata.Appr_2_Rem}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Status:{" "}
                        {popupdata.Fin_Appr == 1
                          ? "Approved"
                          : popupdata.Fin_Appr == 0
                          ? "Rejected"
                          : "Pending"}
                      </div>
                    </div>
                    <div className="col-span-12 lg:col-span-6 flex py-0.5 text-sm">
                      <div className="font-semibold  uppercase ml-6">
                        Remark: {popupdata.REMARK}
                      </div>
                    </div>
                    <div className="col-span-12 mt-4">
                      <DataTable
                        status={dates.status}
                        columns={column}
                        selectValue="tran_id"
                        data={tabelDatata}
                        setsellectedrowdata={setsellectedrowdata}
                        height="100px"
                        key={JSON.stringify(tabelDatata)}
                      />
                    </div>
                    {!isUser && popupdata.status_appr == null && (
                      <>
                        <div className="w-full md:flex gap-4 col-span-12">
                          <Ainput
                            title="Remark"
                            type="text"
                            name="remark"
                            className="w-full"
                            value={remark}
                            handleInputChange={handleRemark}
                            tabIndex={-1}
                          />
                          <div className="flex gap-4 w-1/2 sm:w-full col-span-12 items-end mt-3">
                            <Button variant="update" onClick={approver}>
                              Approve
                            </Button>
                            <Button variant="print" onClick={reject}>
                              Reject
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </DialogDescription>
          </DialogHeader>
          <HashloaderComponent isLoading={loader} />
        </DialogContent>
      </Dialog>
      <HashloaderComponent isLoading={loader} />
    </div>
  );
};

export default Approver2;
