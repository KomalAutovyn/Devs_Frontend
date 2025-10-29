"use client";
import { useState, useEffect } from "react"; //correct
import BookingDetailsPage from "../bookingRefund/page";
import ApproverPage from "../approver/page";
import Dash from "../dashboard/page";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { motion } from "framer-motion";
import { FaUsers } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import SelectSearch from "@/components/atoms/Select";
import Acheckbox from "@/components/atoms/Checkbox";
import Ainput from "@/components/atoms/Input";
import HashloaderComponent from "@/components/Templates/hashloader";

// import DataTable from "@/components/Templates/reactTable";
import ReportsRights from "@/components/Templates/ReportsRights";
import axios from "axios";
import { toast } from "@/components/ui/use-toast";
import DataTable from "./_approverTable";
import { MdAccountCircle } from "react-icons/md";


const Book = () => {
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
        
    
  };
const [isClicked, setIsClicked] = useState(false);
  const formatTime = (timeValue) => {
    if (!timeValue) return "";

    const timeStr = timeValue.toString().split(".")[0]; // Extract integer part
    const hours = Math.floor(timeStr); // Get hours
    const minutes = Math.round((timeStr % 1) * 60); // Convert decimal to minutes

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}`;
  };

  const columns = [
    { Header: "Status", accessor: "Status", width: 20 },
    {
      Header: "Date",
      accessor: "ACNT_DATE",
      Cell: ({ value }) => {
        if (!value) return ""; // If value is null, undefined, or empty, return nothing

        const dateObj = new Date(value);

        if (isNaN(dateObj.getTime())) return "";
        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    { Header: "Vch no.", accessor: "ACNT_NO", width: 20 },
    { Header: "Vch Ref", accessor: "Bill_Ref", width: 20 },
    { Header: "Vch Type", accessor: "Vch_Type", width: 20 },
    { Header: "Branch", accessor: "Branch", width: 20 },
    { Header: "Particulars", accessor: "Particulars", width: 20 },
    { Header: "Debit", accessor: "Debit", width: 20 },
    { Header: "Credit", accessor: "Credit", width: 20 },
    { Header: "Created By", accessor: "Created_By", width: 20 },
    { Header: "Cumulative Bal", accessor: "Cumulative_bal", width: 20 },
    { Header: "Narration", accessor: "Narration", width: 20 },
    { Header: "Instrument", accessor: "Instrument", width: 20 },
    { Header: "Chq No", accessor: "chq_no", width: 20 },
    {
      Header: "Chq date",
      accessor: "chq_date",
      Cell: ({ value }) => {
        if (!value) return ""; // If value is null, undefined, or empty, return nothing

        const dateObj = new Date(value);

        if (isNaN(dateObj.getTime())) return "";

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    {
      Header: "Entry Date",
      accessor: "ENTR_DATE",
      Cell: ({ value }) => {
        if (!value) return ""; // If value is null, undefined, or empty, return nothing

        const dateObj = new Date(value);

        if (isNaN(dateObj.getTime())) return "";

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    {
      Header: "Entry Time",
      accessor: "Entr_time",
      width: 20,
      Cell: ({ value }) => formatTime(value),
    },
    { Header: "Cost Center", accessor: "Cost_center", width: 20 },
    { Header: "Doc Upload", accessor: "upload", width: 20 },
    {
      Header: "Bank Reco date",
      accessor: "Bank_Date",
      Cell: ({ value }) => {
        if (!value) return ""; // If value is null, undefined, or empty, return nothing

        const dateObj = new Date(value);

        if (isNaN(dateObj.getTime())) return "";
        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    {
      Header: "GST Reco date",
      accessor: "GST_RECO_DATE",
      Cell: ({ value }) => {
        if (!value) return ""; // If value is null, undefined, or empty, return nothing

        const dateObj = new Date(value);

        if (isNaN(dateObj.getTime())) return "";

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    {
      Header: "TDS Reco date",
      accessor: "TDS_RECO_DATE",
      Cell: ({ value }) => {
        if (!value) return ""; // If value is null, undefined, or empty, return nothing

        const dateObj = new Date(value);

        if (isNaN(dateObj.getTime())) return "";

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    { Header: "LinkId", accessor: "Link_id", width: 20 },
    {
      Header: "Posting date",
      accessor: "audit_lockdate",
      Cell: ({ value }) => {
        if (!value) return ""; // If value is null, undefined, or empty, return nothing

        const dateObj = new Date(value);

        if (isNaN(dateObj.getTime())) return "";

        const currentDate = new Date();
        const futureDate = new Date(currentDate);
        futureDate.setDate(currentDate.getDate() + 10);

        const day = dateObj.getDate();
        const month = dateObj.toLocaleString("default", { month: "long" });
        const year = dateObj.getFullYear();
        const formattedDate = `${day} ${month} ${year}`;

        const isFutureDate = dateObj >= futureDate;
        const cellStyle = isFutureDate
          ? { border: "2px solid red", padding: "3px" }
          : {};

        return <div style={cellStyle}>{formattedDate}</div>;
      },
    },
    { Header: "Post By", accessor: "Audit_Remark", width: 20 },
  ];

  const [tableData, setTableData] = useState([]);
  const [Location, setLocation] = useState([]);
  const [selectedMonths, setSelectedMonths] = useState({});
  const [selectAll, setSelectAll] = useState(false);
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  // const formattedOneMonthAgo = today.toISOString().split("T")[0];
  const today = new Date();
  const user = useCurrentUser();
  const formattedToday = today.toISOString().split("T")[0];
  const [transactionsLength, setTransactionsLength] = useState(0);
  const [originalTransactionsLength, setOriginalTransactionsLength] =
    useState(0);

  const [dates, setDates] = useState({
    DATE_FROM: formattedToday,
    DATE_TO: formattedToday,
    zoom_transaction: false,
    loc_code: user?.branch,
    show_opening: "",
    debit: "",
    credit: "",
    closing: "",
    location: "",
    show_unposted_vch_also: "",
    hide_reversed_voucher: "",
    show_inter_branch_voucher: "",
    show_cancel_voucher: "",
    ignore: "",
  });

  const handleDateChange = (name, value) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const options = [
    "show_unposted_vch_also",
    "hide_reversed_voucher",
    "show_inter_branch_voucher",
    "show_cancel_voucher",
    "ignore",
  ];

  

  const fetchData = async () => {
    console.log("Fetching data with dates:", dates);

    if (!dates.DATE_FROM || !dates.DATE_TO) {
      toast({
        title: "Invalid Date Range",
        description: "Please select a valid date range before fetching data.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Reset original transaction length before fetching fresh data
      setIsClicked(true);
      setOriginalTransactionsLength(0);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/daybook/Daybookpost`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateTo: dates.DATE_TO,
          zoom_transaction: dates.zoom_transaction,
          show_unposted_vch_also: dates.show_unposted_vch_also
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );

      console.log("API Response:", result.data);
      
    setIsClicked(false);

      if (!result.data || result.data.transactions.length === 0) {
        toast({
          title: "No data found",
          description: "No records exist for the selected date range.",
          variant: "destructive",
        });
        setTableData([]);
        setTransactionsLength(0); // Reset transactions length if no data
        return;
      }

      const transactionsLength = result.data.transactions.length;

      // Store the original length when NOT using zoom
      if (!dates.zoom_transaction) {
        setOriginalTransactionsLength(transactionsLength);
        setTransactionsLength(transactionsLength);
      } else {
        setTransactionsLength(originalTransactionsLength || transactionsLength);
      }

      // Calculate total credit and debit
      const totalCredit = result.data.transactions.reduce(
        (sum, transaction) => sum + (Number(transaction?.Credit) || 0),
        0
      );

      const totalDebit = result.data.transactions.reduce(
        (sum, transaction) => sum + (Number(transaction?.Debit) || 0),
        0
      );

      const openingBalance = Number(result.data.amounts?.Opening) || 0;
      const closingBalance = openingBalance + totalDebit - totalCredit;

      console.log(
        "Total Credit:",
        totalCredit,
        "Total Debit:",
        totalDebit,
        "Closing Balance:",
        closingBalance
      );

      // Update the table
      setTableData(result.data.transactions);

      // Update the input fields
      setDates((prevData) => ({
        ...prevData,
        show_opening: openingBalance,
        debit: totalDebit,
        credit: totalCredit,
        closing: closingBalance,
      }));

      toast({
        title: "Fetch Successful",
        variant: "default",
      });
    } catch (err) {
      console.error("Error fetching data:", err);
      toast({
        title: err.response?.data?.Message || "Error fetching data",
        variant: "destructive",
      });
      setTableData([]);
      setTransactionsLength(0); // Reset on error
    }
  };

  const fetchUnpostedData = async () => {
    console.log("Fetching unposted vouchers with dates:", dates);

    if (!dates.DATE_FROM || !dates.DATE_TO) {
        toast({
            title: "Invalid Date Range",
            description: "Please select a valid date range before fetching data.",
            variant: "destructive",
        });
        return;
    }

    try {
        setOriginalTransactionsLength(0);

        const result = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/daybook/Daybookpost`,
            {
                loc_code: user?.branch,
                dateFrom: dates.DATE_FROM,
                dateTo: dates.DATE_TO,
                show_unposted_vch_also: true, // Only fetching for unposted vouchers
                
            },
            {
                headers: {
                    compcode: user?.Comp_Code,
                },
            }
        );

        console.log("API Response:", result.data);

        if (!result.data || result.data.transactions.length === 0) {
            toast({
                title: "No data found",
                description: "No unposted vouchers exist for the selected date range.",
                variant: "destructive",
            });
            setTableData([]);
            setTransactionsLength(0);
            return;
        }

        const transactionsLength = result.data.transactions.length;
        setOriginalTransactionsLength(transactionsLength);
        setTransactionsLength(transactionsLength);

        const totalCredit = result.data.transactions.reduce(
            (sum, transaction) => sum + (Number(transaction?.Credit) || 0),
            0
        );

        const totalDebit = result.data.transactions.reduce(
            (sum, transaction) => sum + (Number(transaction?.Debit) || 0),
            0
        );

        const openingBalance = Number(result.data.amounts?.Opening) || 0;
        const closingBalance = openingBalance + totalDebit - totalCredit;

        console.log(
            "Total Credit:", totalCredit,
            "Total Debit:", totalDebit,
            "Closing Balance:", closingBalance
        );

        setTableData(result.data.transactions);

        setDates((prevData) => ({
            ...prevData,
            show_opening: openingBalance,
            debit: totalDebit,
            credit: totalCredit,
            closing: closingBalance,
        }));

        toast({
            title: "Fetch Successful",
            variant: "default",
        });
    } catch (err) {
        console.error("Error fetching data:", err);
        toast({
            title: err.response?.data?.Message || "Error fetching data",
            variant: "destructive",
        });
        setTableData([]);
        setTransactionsLength(0);
    }
};


const fetchNonReversedData = async () => {
  console.log("Fetching non-reversed vouchers with dates:", dates);

  if (!dates.DATE_FROM || !dates.DATE_TO) {
      toast({
          title: "Invalid Date Range",
          description: "Please select a valid date range before fetching data.",
          variant: "destructive",
      });
      return;
  }

  try {
      setOriginalTransactionsLength(0);

      const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/daybook/Daybookpost`,
          {
              loc_code: user?.branch,
              dateFrom: dates.DATE_FROM,
              dateTo: dates.DATE_TO,
              hide_reversed_voucher: true, // Fetching non-reversed vouchers
          },
          {
              headers: {
                  compcode: user?.Comp_Code,
              },
          }
      );

      console.log("API Response:", result.data);

      if (!result.data || result.data.transactions.length === 0) {
          toast({
              title: "No data found",
              description: "No non-reversed vouchers exist for the selected date range.",
              variant: "destructive",
          });
          setTableData([]);
          setTransactionsLength(0);
          return;
      }

      const transactionsLength = result.data.transactions.length;
      setOriginalTransactionsLength(transactionsLength);
      setTransactionsLength(transactionsLength);

      const totalCredit = result.data.transactions.reduce(
          (sum, transaction) => sum + (Number(transaction?.Credit) || 0),
          0
      );

      const totalDebit = result.data.transactions.reduce(
          (sum, transaction) => sum + (Number(transaction?.Debit) || 0),
          0
      );

      const openingBalance = Number(result.data.amounts?.Opening) || 0;
      const closingBalance = openingBalance + totalDebit - totalCredit;

      console.log(
          "Total Credit:", totalCredit,
          "Total Debit:", totalDebit,
          "Closing Balance:", closingBalance
      );

      setTableData(result.data.transactions);

      setDates((prevData) => ({
          ...prevData,
          show_opening: openingBalance,
          debit: totalDebit,
          credit: totalCredit,
          closing: closingBalance,
      }));

      toast({
          title: "Fetch Successful",
          variant: "default",
      });
  } catch (err) {
      console.error("Error fetching data:", err);
      toast({
          title: err.response?.data?.Message || "Error fetching data",
          variant: "destructive",
      });
      setTableData([]);
      setTransactionsLength(0);
  }
};



  const fetchDataForBackButton = async () => {
    console.log("Fetching data with SEQ_NO = 1 and dates:", dates);
  
    if (!dates.DATE_FROM || !dates.DATE_TO) {
      toast({
        title: "Invalid Date Range",
        description: "Please select a valid date range before fetching data.",
        variant: "destructive",
      });
      return;
    }
  
    try {
      // Reset original transaction length before fetching fresh data
      setOriginalTransactionsLength(0);
  
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/daybook/Daybookpost`,
        {
          loc_code: user?.branch,
          dateFrom: dates.DATE_FROM,
          dateTo: dates.DATE_TO,
          zoom_transaction: false, // Force SEQ_NO = 1
        },
        {
          headers: {
            compcode: user?.Comp_Code,
          },
        }
      );
  
      console.log("API Response for Back Button:", result.data);
  
      if (!result.data || result.data.transactions.length === 0) {
        toast({
          title: "No data found",
          description: "No records exist for the selected date range.",
          variant: "destructive",
        });
        setTableData([]);
        setTransactionsLength(0);
        return;
      }
  
      const transactionsLength = result.data.transactions.length;
  
      // Store the original length (not using zoom)
      setOriginalTransactionsLength(transactionsLength);
      setTransactionsLength(transactionsLength);
  
      // Calculate total credit and debit
      const totalCredit = result.data.transactions.reduce(
        (sum, transaction) => sum + (Number(transaction?.Credit) || 0),
        0
      );
  
      const totalDebit = result.data.transactions.reduce(
        (sum, transaction) => sum + (Number(transaction?.Debit) || 0),
        0
      );
  
      const openingBalance = Number(result.data.amounts?.Opening) || 0;
      const closingBalance = openingBalance + totalDebit - totalCredit;
  
      console.log(
        "Total Credit:",
        totalCredit,
        "Total Debit:",
        totalDebit,
        "Closing Balance:",
        closingBalance
      );
  
      // Update the table
      setTableData(result.data.transactions);
  
      // Update input fields & ensure zoom transaction is unchecked
      setDates((prevData) => ({
        ...prevData,
        zoom_transaction: false, // Uncheck zoom transaction
        show_opening: openingBalance,
        debit: totalDebit,
        credit: totalCredit,
        closing: closingBalance,
      }));
  
      toast({
        title: "Fetch Successful",
        variant: "default",
      });
  
     
    } catch (err) {
      console.error("Error fetching data:", err);
      toast({
        title: err.response?.data?.Message || "Error fetching data",
        variant: "destructive",
      });
      setTableData([]);
      setTransactionsLength(0);
    }
  };


useEffect(() => {
  if (dates.show_unposted_vch_also) {
      fetchUnpostedData();
  }
}, [dates.show_unposted_vch_also]);

useEffect(() => {
  if (dates.hide_reversed_voucher) {
      fetchNonReversedData();
  }
}, [dates.hide_reversed_voucher]);


  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        console.log("Escape key pressed! Fetching data...");
        fetchDataForBackButton();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [fetchDataForBackButton]);
  

  
  

  useEffect(() => {
    fetchData();
  }, [dates.zoom_transaction]); // Runs fetchData when zoom_transaction changes

const handleDoubleClick = async (row) => {
  try {
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/daybook/DaybookByAcntNo`,
      {
        acnt_no: row.ACNT_NO,
        loc_code: user?.branch,
        dateFrom: dates.DATE_FROM,
        dateTo: dates.DATE_TO,
      },
      { headers: { compcode: user?.Comp_Code } }
    );

    if (!result.data || result.data.transactions.length === 0) {
      toast({
        title: "No data found",
        description: "No records exist for the selected account number and date range.",
        variant: "destructive",
      });
      return [];
    }

    const transactions = result.data.transactions;
    const amounts = result.data.amounts;

    const totalCredit = transactions.reduce((sum, t) => sum + (Number(t?.Credit) || 0), 0);
    const totalDebit = transactions.reduce((sum, t) => sum + (Number(t?.Debit) || 0), 0);

    const openingBalance = Number(amounts?.Opening) || 0;
    const closingBalance = openingBalance + totalDebit - totalCredit;

    setDates((prevData) => ({
      ...prevData,
      show_opening: openingBalance,
      debit: totalDebit,
      credit: totalCredit,
      closing: closingBalance,
    }));

    toast({ title: "Fetch Successful", variant: "default" });

    // ✅ return dataset so DataTable can update stack
    return transactions;
  } catch (err) {
    console.error("Error fetching data:", err);
    toast({
      title: err.response?.data?.message || "Error fetching data",
      variant: "destructive",
    });
    return [];
  }
};


  const handleCheckboxChange = (name, value) => {
    setSelectedMonths((prev) => ({
      ...prev,
      [name]: value,
    }));

    // If any checkbox is unchecked, uncheck "Select All"
    if (!value) {
      setSelectAll(false);
    } else {
      // Check if all checkboxes are selected, then mark "Select All" as true
      const allSelected = options.every(
        (item) =>
          selectedMonths[item.toLowerCase().replace(/\s+/g, "_")] ||
          name === item.toLowerCase().replace(/\s+/g, "_")
      );
      setSelectAll(allSelected);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/hrmsreport/findMasters`,
          {
            multiloc: user?.branch,
          },
          {
            headers: {
              compcode: user?.Comp_Code,
            },
          }
        );
        setLocation(response.data?.data?.Location[0]);
      } catch (err) {
        console.log(err);
      }
    };
    fetch();
  }, [user?.branch]);

  // const handleCheckboxChangeLocation = (Code) => {
  //   const updatedSelection = dates.location.includes(Code)
  //     ? dates.location.filter((code) => code !== Code)
  //     : [...dates.location, Code];
  //   handleDateChange("location", updatedSelection);
  // };

  // const handleSelectAllChangeLocation = () => {
  //   const allGodwCodes = Location.map((branch) => branch.value);
  //   console.log(
  //     dates.location.length === allGodwCodes.length ? [] : allGodwCodes,
  //     "this is here "
  //   );
  //   handleDateChange(
  //     "location",
  //     dates.location.length === allGodwCodes.length ? [] : allGodwCodes
  //   );
  // };

  return (
    <main className="grid grid-cols-12 w-full shadow dark:bg-primary dark:bg-opacity-10 rounded-lg gap-3 p-2">
      {/* Heading Section */}
      <section className="bg-blueGray-50 col-span-12">
        <div className="relative flex rounded-xl dark:bg-primary dark:bg-opacity-10 flex-col break-words w-full bg-blueGray-100 border-0">
          <div className="rounded-t bg-white dark:bg-dark px-4 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4 px-1 font-semibold text-base lg:text-xl uppercase">
                <MdAccountCircle size={34} title="Insurance" />
                <span>DAY BOOK</span>
              </div>
              <Button
                variant="print"
                onClick={() => window.history.back()}
                className="mt-5 md:mt-0"
              >
                Back
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="col-span-12 sm:col-span-6 lg:col-span-2">
        <Ainput
          title="Date From"
          type="date"
          name="DATE_FROM"
          value={dates.DATE_FROM}
          handleInputChange={handleDateChange}
        />
      </div>

      <div className="col-span-12 sm:col-span-6 lg:col-span-2">
        <Ainput
          title="Date To"
          type="date"
          name="DATE_TO"
          value={dates.DATE_TO}
          handleInputChange={handleDateChange}
        />
      </div>
      <div className="col-span-12 sm:col-span-6 lg:col-span-2 mt-6">
        <Button variant="save" className="w-full sm:w-auto" onClick={fetchData}>
          Show
        </Button>
      </div>

      {/* Table Section in One Block */}
      <div className="col-span-12 bg-gray-100 p-4 rounded-lg shadow overflow-auto">
        <DataTable
          columns={columns}
          data={tableData}
          onRowDoubleClick={handleDoubleClick}
        />
      </div>

      {/* Status Block */}
      <div className="col-span-12 bg-white dark:bg-input dark:bg-opacity-10 text-center font-semibold text-gray-800 py-1 rounded-lg shadow -mt-1">
        Status:
        <span className="text-green-600 font-bold"> P → Posted Voucher </span> |
        <span className="text-blue-600 font-bold"> U → Unposted Vch. </span> |
        <span className="text-yellow-600 font-bold"> R → Reversed Vch. </span> |
        <span className="text-red-600 font-bold"> C → Cancelled Vch. </span>
      </div>

      {/* <div className="col-span-12 md:col-span-4 sm:col-span-12 xs:col-span-12 -mt-1">
        <ReportsRights
          data={Location}
          selected={dates.location}
          handleCheckbox={handleCheckboxChangeLocation}
          SelectAllChange={handleSelectAllChangeLocation}
          Title={"Locations"}
        />
      </div> */}

      {/* <div className="col-span-12 sm:col-span-12 md:col-span-8 xs:col-span-12 bg-gray-100 p-2 bg-[#F5F7FA] shadow-lg border-1 border-[#D1D9E6] dark:bg-primary dark:bg-opacity-10 rounded-lg -mt-1"> */}
        {/* Vouchers Label */}
        {/* Vouchers Label */}
        {/* <h3 className="font-semibold text-lg mb-2">
          Vouchers: <span className="text-blue-600">{transactionsLength}</span>
        </h3> */}

        {/* Checkbox Block */}
        {/* <div className="grid grid-cols-12 gap-2 mt-2">
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Acheckbox
              name="show_unposted_vch_also"
              value={dates.show_unposted_vch_also}
              handleInputChange={handleDateChange}
              label=" Unposted Voucher "
            />
          </div>

          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Acheckbox
              name="hide_reversed_voucher"
              value={dates.hide_reversed_voucher}
              handleInputChange={handleDateChange}
              label="Hide Reversed Voucher"
            />
          </div>

          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Acheckbox
              name="show_inter_branch_voucher"
              value={dates.show_inter_branch_voucher}
              handleInputChange={handleDateChange}
              label=" Inter Branch Vch."
            />
          </div>

          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Acheckbox
              name="show_cancel_voucher"
              value={dates.show_cancel_voucher}
              handleInputChange={handleDateChange}
              label=" Cancel voucher"
            />
          </div>

          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Acheckbox
              name="ignore"
              value={dates.ignore}
              handleInputChange={handleDateChange}
              label="Ignore"
            />
          </div>
        </div> */}

        {/* Input Fields */}
        {/* <div className="grid grid-cols-12 gap-2 mt-4 text-center">
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Ainput
              title="Show Opening"
              type="text"
              name="show_opening"
              value={String(parseFloat(dates.show_opening ?? 0).toFixed(2))}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Ainput
              title="Debit"
              type="text"
              name="debit"
              value={String(parseFloat(dates.debit ?? 0).toFixed(2))}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Ainput
              title="Credit"
              type="text"
              name="credit"
              value={String(parseFloat(dates.credit ?? 0).toFixed(2))}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Ainput
              title="Closing"
              type="text"
              name="closing"
              value={String(parseFloat(dates.closing ?? 0).toFixed(2))}
              handleInputChange={handleDateChange}
            />
          </div>
        </div> */}

        {/* Buttons */}
        {/* <div className="grid grid-cols-12 gap-2 mt-4 text-center">
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Button variant="save" className="mt-2 w-full text-xs uppercase">
              Month View
            </Button>
          </div>
          <div className="lg:col-span-1 md:col-span-6 col-span-12">
            <Button variant="save" className="mt-2 w-full text-xs uppercase">
              Day View
            </Button>
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Button variant="save" className="mt-2 w-full text-xs uppercase">
              Ledg. Statement
            </Button>
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Button variant="save" className="mt-2 w-full text-xs uppercase">
              Ledg. Outstanding Print
            </Button>
          </div>
          <div className="lg:col-span-3 md:col-span-6 col-span-12">
            <Button variant="save" className="mt-2 w-full text-xs uppercase">
              Reverse
            </Button>
          </div>
        </div> */}

        {/* Additional Checkboxes */}
        {/* <div className="grid grid-cols-12 gap-2 mt-4">
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Acheckbox
              name="show_only_mismatch"
              value={dates.show_only_mismatch}
              handleInputChange={handleDateChange}
              label="Show Only Mismatch"
            />
          </div>
          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Acheckbox
              name="zoom_transaction"
              value={dates.zoom_transaction}
              handleInputChange={handleDateChange}
              label="Zoom Transaction"
            />
          </div>

          <div className="lg:col-span-4 md:col-span-6 col-span-12">
            <Acheckbox
              name="amt_ascending_order"
              value={dates.amt_ascending_order}
              handleInputChange={handleDateChange}
              label="Amt Ascending Order"
            />
          </div>
        </div> */}
      {/* </div> */}
      <HashloaderComponent isLoading={isClicked} />
    </main>
  );
};

export default Book;
