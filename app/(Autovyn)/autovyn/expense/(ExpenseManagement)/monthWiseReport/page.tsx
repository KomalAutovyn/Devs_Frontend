"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import { Button } from "@/components/ui/button";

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
import DataTable from "@/components/Templates/reactTable";


const Approver2 = ({ isUser, isReport = false }) => {
  const [filtereddata, setFiltereddata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [remark, setRemark] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [columns1, setcolumns1] = useState([]);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [loader, setloader] = useState(false);
  const [D1, setD1] = useState(0);
  const [D2, setD2] = useState(0);
  const [D3, setD3] = useState(0);
  const [selectedTemp, setselectedTemp] = useState();
  const [templates, setTemplates] = useState([]);
  const [Location, setLocation] = useState([]);

  const getCurrentDate = (monthsBack = 0) => {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();
    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    return `${year}-${month}-${day}`;
  };

  const user = useCurrentUser();
  const { toast } = useToast();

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
    branchapi();
    tabledataapi();
  }, []);

  useEffect(() => {
    filterByStatusD1D2D3(tabledata);
  }, [tabledata]);

  useEffect(() => {
    setFiltereddata([]);
    let statusValue = dates.status === 2 ? null : dates.status;
    setFiltereddata(filterByStatus(tabledata, statusValue));
  }, [dates.status]);

  const handleInputForm = (name, value) => {
    setselectedTemp(value);
  };

  const branchapi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/users/BranchApi`,
        { multi_loc: user?.branch },
        { headers: { compcode: user?.Comp_Code, name: user?.name } }
      );
      setLocation([
        {
          value: result.data.branch.map((i) => i.value).join(","),
          label: "ALL BRANCH",
        },
        ...result.data.branch,
      ]);
    } catch (error) {
      console.error("Error fetching branches:", error);
    }
  };

  const tabledataapi = async () => {
    setloader(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/Alltemplates`,
        { EMPCODE: user?.EMPCODE },
        { headers: { compcode: user?.Comp_Code, name: user?.name } }
      );
      const data = result.data.data?.map((item) => ({
        value: item.id?.toString(),
        label: item.name?.toString(),
      }));
      setTemplates([{ value: "ALL", label: "Select All" }, ...data]);
      setselectedTemp("ALL");
    } catch (error) {
      console.error("Error fetching templates:", error);
    } finally {
      setloader(false);
    }
  };

  const Status = [
    { value: 3, label: "All" },
    { value: 2, label: "Pending" },
    { value: 1, label: "Approved" },
    { value: 0, label: "Reject" },
  ];

  

  const handleDateChange = (name, value) => {
    setDates((prev) => ({ ...prev, [name]: value }));
    if (name === "status") {
      const statusValue = value === 2 ? null : value;
      setFiltereddata(filterByStatus(tabledata, statusValue));
    }
  };

  function filterByStatus(data, status) {
    if (status === 3) return data;
    return isUser
      ? data.filter((item) => item.Fin_Appr === status)
      : data.filter((item) => item.status_khud_ka === status);
  }

  function filterByStatusD1D2D3(data) {
    if (isUser) {
      setD1(data.filter((item) => item.Fin_Appr == null)?.length);
      setD2(data.filter((item) => item.Fin_Appr === 1)?.length);
      setD3(data.filter((item) => item.Fin_Appr === 0)?.length);
    } else {
      setD1(data.filter((item) => item.status_khud_ka == null)?.length);
      setD2(data.filter((item) => item.status_khud_ka === 1)?.length);
      setD3(data.filter((item) => item.status_khud_ka === 0)?.length);
    }
  }

  const renderDataCard = (title, icon, currentValue, previousValue, color, value) => (
    <div
      onClick={() => handleDateChange("status", value)}
      className={`cursor-pointer col-span-12 lg:col-span-2 bg-white hover:bg-gray-100 dark:bg-dark dark:hover:bg-[#090E34] rounded-lg shadow-md p-3 flex justify-center items-center gap-4`}
    >
      <div className="w-3/4">
        <p className={`text-2xl font-semibold flex items-center gap-x-2`}>
          {icon} <span className={`text-2xl text-${color}`}>{currentValue}</span>
        </p>
        <p className="hover:underline font-semibold dark:text-gray-400 uppercase text-xs flex items-center gap-x-2">
          {title}
        </p>
      </div>
      <div className="w-1/4 flex items-center gap-x-2">{previousValue}</div>
    </div>
  );

const showMonthwiseReport = async () => {
  try {
    setloader(true);
    setFiltereddata([]);
    setTabledata([]);
    setsellectedrowdata([]);

    const Location = dates.Location?.map((item) => item.value);
    const Template = selectedTemp;

    // if (!Location || Location.length === 0 || !Template) {
    //   toast({ title: "Please select Location and Template", variant: "destructive" });
    //   setloader(false);
    //   return;
    // }

    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/ExpenseAprvl/viewMonthwise`,
      { username: user?.name, EMPCODE: user?.EMPCODE, location: Location, Template },
      { headers: { compcode: user?.Comp_Code, name: user?.name } }
    );

    const responseData = result?.data?.data || [];
    if (!responseData.length) {
      setTabledata([]);
      setcolumns1([]);
      setloader(false);
      return;
    }

    // Map month numbers to names
   // Map month numbers to names
const monthMap = {
  1: "January",
  2: "February",
  3: "March",
  4: "April",
  5: "May",
  6: "June",
  7: "July",
  8: "August",
  9: "September",
  10: "October",
  11: "November",
  12: "December",
};

const transformedData = responseData.map((row) => {
  const newRow = { Template_Name: row.Template_Name };

  // Use backend amount columns instead of count
  for (let m = 4; m <= 12; m++) {
    newRow[monthMap[m]] = row[`Amt_${m}`] ?? 0;
  }
  for (let m = 1; m <= 3; m++) {
    newRow[monthMap[m]] = row[`Amt_${m}`] ?? 0;
  }

  // Add Total_Amount
  newRow.Total_Amount = row.Total_Amount ?? 0;

  return newRow;
});

// Create columns dynamically
let monthsToShow = Object.keys(transformedData[0]).filter(
  (k) => k !== "Template_Name" && k !== "Total_Amount"
);

const columns = [
  { Header: "TEMPLATE NAME", accessor: "Template_Name" },
  ...monthsToShow.map((col) => ({ Header: col, accessor: col })),
  { Header: "TOTAL AMOUNT", accessor: "Total_Amount" },
];

setTabledata(transformedData);
setcolumns1(columns);

  } catch (error) {
    console.error("Error fetching Month-wise report:", error);
  } finally {
    setloader(false);
  }
};


  useEffect(() => {
    showMonthwiseReport();
  }, [selectedTemp, dates.Location]);



  return (
    <div>
      <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-6 py-2">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-x-2 font-semibold text-base lg:text-xl text-pretty uppercase items-center">
              <Wallet className="w-8 h-8 text-green-500 mt-1" size={30} title="Expense Management" />
              <div>EXPENSE MONTH WISE REPORT</div>
            </div>
            <Button variant={"print"} onClick={() => history.back()}>
              Back
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-12 lg:gap-3 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 rounded-lg p-2">
          {/* <div className="md:col-span-2">
            <SelectSearch
              title="Status"
              options={Status}
              name="status"
              handleInputChange={handleDateChange}
              selectedValue={dates.status?.toString()}
            />
          </div> */}
          <div className="md:col-span-2 pt-1">
            <Fselect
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
              name="Location"
              option={Location}
              handleInputChange={handleDateChange}
              title="Branch"
              errorMsg={!Location.length ? "No options Found" : ""}
              isMulti={true}
              setFirst={true}
            />
          </div>
          <div className="md:col-span-2">
            <div className="h-full flex items-end">
              <Button onClick={showMonthwiseReport} variant={"save"}>
                Show
              </Button>
            </div>
          </div>

          {/* <div className="md:col-span-12 col-span-2 mt-2">
            <div className="md:flex gap-2">
              {renderDataCard(
                "PENDING EXPENSE",
                <LuClock className="text-yellow" size={24} />,
                D1,
                <FiMinus className="text-yellow" size={30} />,
                "yellow",
                "2"
              )}
              {renderDataCard(
                "APPROVED EXPENSE",
                <LuClipboardCheck className="text-primary" size={24} />,
                D2,
                <LuTrendingUp className="text-save" size={30} />,
                "primary",
                "1"
              )}
              {renderDataCard(
                "REJECTED EXPENSE",
                <LuClipboardX className="text-exit" size={24} />,
                D3,
                <LuTrendingDown className="text-exit" size={30} />,
                "exit",
                "0"
              )}
            </div>
          </div> */}

          <div className="md:col-span-12 col-span-2 mt-2">
            <DataTable
              columns={columns1}
              selectValue="Template_Name"
              data={tabledata}
              height="450px"
              filterPosition="FilterData"
              numericFilterColumns={[]}

            />
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={loader} />
    </div>
  );
};



export default Approver2;
