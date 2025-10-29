"use client";
import React, { useEffect, useRef, useState } from "react";
import DataTable from "./_approvertable";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import Fselect from "@/components/atoms/Fselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import { useReactToPrint } from "react-to-print";
import { FaTag } from "react-icons/fa";
import SelectSearch from "@/components/atoms/Select";
import FileViewer from "@/components/atoms/FileviewerBank";
import Printpage2 from "../payoutinvoicepending/PurchasePrint2";
import Ainput from "@/components/atoms/Input";

const Payoutinvoicepanding = ({}) => {
  const { formData, setFormData } = useFormData();
  const [invoice, setInvoice] = useState({});
  const [isClicked, setIsClicked] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [BranchData, setBranchData] = useState({});
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const [inv_no, setInvoNo] = useState("");
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);
  const [tabledata, setTabledata] = useState([]);
  const user = useCurrentUser();
  const componentRef = useRef();
  const printpage = useReactToPrint({
    content: () => componentRef.current,
  });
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

  const [rowSelections, setRowSelections] = useState({});

  // when tabledata changes (API fetch etc.), initialize selections
  useEffect(() => {
    if (tabledata && tabledata.length > 0) {
      const initial = tabledata.reduce((acc, row) => {
        acc[row.TRAN_ID] = row.ACCOUNT_CONFIRMATION || "";
        return acc;
      }, {});
      setRowSelections(initial);
    }
  }, [tabledata]);

  function getFormattedDateTime() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    const milliseconds = String(now.getMilliseconds()).padStart(3, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
  }

  const handleSelectChange = (rowId, value) => {
    console.log(rowId, value, "rowId, value");
    setRowSelections((prev) => ({
      ...prev,
      [rowId]: value,
    }));
  };

  const validateReceiptDetails = async (invoice_num) => {
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/CheckReceiptValidation`,
        { invoice_num },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log("Receipt validation passed:", res.data);
      return true;
    } catch (error) {
      console.error("Receipt validation error:", error);

      if (error.response?.status === 400) {
        const msg = error.response.data?.message || "Missing receipt details.";
        Swal.fire({
          icon: "warning",
          title: "Incomplete Receipt Details",
          text: msg,
        });
      } else if (error.response?.status === 404) {
        Swal.fire({
          icon: "error",
          title: "No Receipt Record Found",
          text: "No receipt details found for this invoice.",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Server Error",
          text: "Something went wrong while validating receipt details.",
        });
      }

      return false;
    }
  };

  const handleSave = async (row) => {
    console.log(row,'row')
    const selectedValue = rowSelections[row.TRAN_ID];
    if (!selectedValue) {
      Swal.fire({
        icon: "warning",
        title: "Not Allowed",
        text: "Please select Yes or No Before Saving.",
      });
      return;
    }

    if (!row?.Final_GSTInvoice) {
      Swal.fire({
        icon: "warning",
        title: "Missing GST Invoice",
        text: "Cannot save confirmation without GST Invoice uploaded.",
      });
      return;
    }

    const isReceiptValid = await validateReceiptDetails(row.invoice_num);
    if (!isReceiptValid) return;

    const formattedDateTime = getFormattedDateTime();
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/UpdateAccountConfirmation`,
        {
          TranId: row.TRAN_ID,
          invoice_num: row.invoice_num,
          ACCOUNT_CONFIRMATION: selectedValue,
          confirmation_date: formattedDateTime,
          confirmed_by: user?.name,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data);

      Swal.fire({
        icon: "success",
        title: `Successful`,
        text: "Account Confirmation Saved Successfully.",
      });
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const columns1 = [
    { Header: "SrNo", accessor: "TRAN_ID" },
    { Header: "Payout Of", accessor: "InvoiceTypeName" },
    { Header: "P Inv No", accessor: "invoice_num" },
    {
      Header: "Inv Date",
      accessor: "invoice_date",
      Cell: ({ value }) => {
        if (value) {
          const date = new Date(value); // Handle different formats
          const formattedDate = `${("0" + date.getDate()).slice(-2)}/${(
            "0" +
            (date.getMonth() + 1)
          ).slice(-2)}/${date.getFullYear()}`;
          return formattedDate;
        } else return "";
      },
    },
    { Header: "Financer name", accessor: "Financer_name" },
    { Header: "Description", accessor: "Description" },
    {
      Header: "Tax Amt",
      accessor: "Total_Taxable_Amt",
      align: "right",
      Cell: ({ value }) => value?.toFixed(2),
    },
    {
      Header: "Gst Amt",
      accessor: "Total_gstAmount1",
      align: "right",
      Cell: ({ value }) => value?.toFixed(2),
    },
    {
      Header: "Total Payout",
      accessor: "Total_totalfin",
      align: "right",
      Cell: ({ value }) => value?.toFixed(2),
    },
    { Header: "Dealer Location", accessor: "Dealer_Loc" },
    {
      Header: "Download Inv",
      accessor: "Download", // Ensure the accessor matches your data
      Cell: ({ row }) => (
        <button
          onClick={() => handleDownload1(row.original)}
          className="px-6 py-2 bg-exit text-white rounded hover:bg-primary"
        >
          Download
        </button>
      ),
    },
    {
      Header: "GST Inv",
      Cell: ({ row }) => {
        const { Final_GSTInvoice } = row.original; // Access SMBPath directly from the row data
        return Final_GSTInvoice ? (
          <div onClick={(e) => e.stopPropagation()}>
            <FileViewer
              fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${Final_GSTInvoice}`}
            />
          </div>
        ) : null; // Don't render anything if SMBPath is missing
      },
    },
    {
      Header: "Payout Receipt Amount",
      accessor: "Payout_Received_Amount",
      align: "right",
      Cell: ({ value }) => value?.toFixed(2) || "0.00",
    },
    {
      Header: "Payout TDS Amount",
      accessor: "Total_payout_tds",
      align: "right",
      Cell: ({ value }) => value?.toFixed(2) || "0.00",
    },
    {
      Header: "Payout GST-TDS Amount",
      accessor: "GST_TDSAmount",
      align: "right",
      Cell: ({ value }) => value?.toFixed(2) || "0.00",
    },
    {
      Header: "Accounts Confirmation Date",
      accessor: "confirmation_date",
      Cell: ({ value }) => {
        if (value) {
          const date = new Date(value); // Handle different formats
          const formattedDate = `${("0" + date.getDate()).slice(-2)}/${(
            "0" +
            (date.getMonth() + 1)
          ).slice(-2)}/${date.getFullYear()}`;
          return formattedDate;
        } else return "";
      },
    },
    {
      Header: "Confirmed By",
      accessor: "Confirmed_by",
      Cell: () => user?.name,
    },
  ];

  if (user?.role1?.includes("16.1.1")) {
    columns1.splice(15, 0, {
      Header: "Confirmed by A/C",
      accessor: "ACCOUNT_CONFIRMATION",
      Cell: ({ row }) => {
        const options = [
          { value: "1", label: "Yes" },
          { value: "0", label: "No" },
        ];

        return (
          <div className="flex items-center gap-1">
            <select
              name={`account_confirmation_${row.index}`}
              value={rowSelections[row.original.TRAN_ID] ?? ""}
              onChange={(e) => handleSelectChange(row.original.TRAN_ID, e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="w-44 rounded-md bg-white px-3 py-2 text-sm text-gray-700 shadow-sm 
                         focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
            >
              <option value="">-- Select --</option>
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <Button variant={"save"} onClick={() => handleSave(row.original)}>
              Save
            </Button>
          </div>
        );
      },
    });
  }

  function getFinancialYearStartDate() {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = month >= 4 ? today.getFullYear() : today.getFullYear() - 1;
    return `${year}-04-01`;
  }

  const [currentDate, setCurrentDate] = useState(getCurrentDate());
  const [dates, setDates] = useState({
    DATE_FROM: getFinancialYearStartDate(),
    DATE_TO: currentDate,
    ffin_code: "",
  });

  const [invoicenumdate, setInvoicnumdate] = useState({
    invoice_date: "",
    invoice_number: "",
    ffin_code: "",
    INVOICE_BRANCH: "",
  });
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prevData) => ({
        ...prevData,
        Financer: response.data.financer,
        Branch: response.data.branch1,
        fintype: response.data.fintype,
      }));
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setFormData((prevData) => ({
        ...prevData,
        Financer: response.data.financer,
      }));
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);

  const handleDownload = async (rowData) => {
    setsellectedrowdata([]);
    setBranchData({});
    setInvoNo("");
    setInvoice({});
    // setIsClicked(true)
    setIsReadyToPrint(false);
    console.log(rowData, "rowData");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/downloadprintout`,
        {
          PreInvoiceNum: rowData.TRAN_ID,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setsellectedrowdata(result.data.selectedrowdata);
      setBranchData(result.data.BranchData);
      setInvoNo(result.data.invno);
      setInvoice(result.data.invoice);
      setcompanylogo(result.data.BranchDatalogo);
      setMarutilogo(result.data.MarutilogoImg);
      setIsClicked(false);
      setIsReadyToPrint(true);
    } catch (err) {
      setIsClicked(false);
      setIsReadyToPrint(false);
      console.log(err);
    }
  };

  const data = async () => {
    //show button api
    setIsClicked(true);
    setTabledata([]);
    const loc = dates.branch?.map((Item) => Item.value);

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/viewinvoiceView`,
        {
          Created_by: user?.name,
          ffincode: dates.ffin_code,
          multi_loc: loc,
          dateFrom: dates.DATE_FROM,
          dateto: dates.DATE_TO,
          FINANCE_PAYMENT_MODE: user?.FINANCE_PAYMENT_MODE,
          FINANCE_DATE: user?.FINANCE_DATE,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data);

      if (result.data[0].length === 0) {
        Swal.fire({
          icon: "info",
          title: "Data Not Found",
          text: "There is no data between this date.",
        });
        setIsClicked(false);
      } else {
        setTabledata(result.data);
        setIsClicked(false);
      }
      setInvoicnumdate({
        invoice_number: null,
        invoice_date: null,
      });
    } catch (err) {
      console.log(err);
      setIsClicked(false);
    }
  };

  const printpage1 = useReactToPrint({
    content: () => componentRef.current,
  });

  const [sellectedrowdata1, setsellectedrowdata1] = useState([]);
  const [isReadyToPrint1, setIsReadyToPrint1] = useState(false);

  useEffect(() => {
    if (isReadyToPrint1) {
      printpage1(); // Call print when data is ready
      setIsReadyToPrint1(false); // Reset the flag
    }
  }, [isReadyToPrint1, printpage1]);

  const handleDownload1 = async (rowData) => {
    setsellectedrowdata([]);
    setBranchData({});
    setInvoNo("");
    setInvoice({});
    // setIsClicked(true)
    setIsReadyToPrint1(false);
    console.log(rowData, "rowData");
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/EntryPrint1`,
        {
          multi_loc: user.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setBranchData(result.data.BranchData);
      setcompanylogo(result.data.BranchDatalogo);
      setMarutilogo(result.data.MarutilogoImg);

      const result1 = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/InvoicePrintGetByTran`,
        {
          TranId: rowData?.TRAN_ID1,
          multi_loc: user.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      console.log(result1.data, "result1.data?");

      setsellectedrowdata1(result1.data?.InvoicePrintData);

      setIsClicked(false);
      setIsReadyToPrint1(true);
    } catch (err) {
      setIsClicked(false);
      setIsReadyToPrint1(false);
      console.log(err);
    }
  };

  // useEffect(() => {
  //   if (isReadyToPrint) {
  //     printpage(); // Call print when data is ready
  //     setIsReadyToPrint(false); // Reset the flag
  //   }
  // }, [isReadyToPrint, printpage]);
  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                <FaTag size={20} className="" />
                <span>ALL INVOICE VIEW</span>
              </div>
              <Button
                size={"default"}
                variant={"print"}
                onClick={() => {
                  history.back();
                }}
                className="mr-3"
              >
                back
              </Button>
            </div>
          </div>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="md:col-span-3 flex gap-x-2">
            <div className="w-1/2">
              <Ainput
                title="Date From"
                type="date"
                name="DATE_FROM"
                value={dates.DATE_FROM}
                handleInputChange={handleDateChange}
              />
            </div>

            {/* DATE TO */}
            <div className="w-1/2">
              <Ainput
                title="Date To"
                type="date"
                name="DATE_TO"
                value={dates.DATE_TO}
                handleInputChange={handleDateChange}
              />
            </div>
          </div>
          <div className="md:col-span-3 font-bold">
            <Fselect
              initialValue={dates.ffin_code}
              name={"ffin_code"}
              option={formData.Financer}
              handleInputChange={handleDateChange}
              title="Financier/HYP"
              errorMsg={!formData.Financer.length ? "No options Found" : ""}
              isSelectAll={true}
            />
          </div>
          <div className="md:col-span-3">
            <FselectMulti
              initialValue={dates.branch}
              name={"branch"}
              option={formData.Branch}
              handleInputChange={handleDateChange}
              title="branch"
              errorMsg={!formData.Branch.length ? "No options Found" : ""}
              isMulti={true}
            />
          </div>

          <div className="md:col-span-2 mt-6">
            <Button variant={"save"} onClick={data}>
              Show
            </Button>
          </div>
          <div className="md:col-span-3"></div>
          <div className="md:col-span-12">
            <div>
              <DataTable
                columns={columns1}
                data={tabledata}
                onRowDoubleClick={() => console.log("komlala")}
                setsellectedrowdata={setsellectedrowdata}
                height="500px"
                showRejectButton={false}
                rowSelections={rowSelections}
                setRowSelections={setRowSelections}
              />
            </div>
          </div>
        </div>
      </div>

      <HashloaderComponent isLoading={isClicked} />
      {/* <div className="hidden print:block" ref={componentRef}>
        <Printpage
          selectedrowdata={selectedrowdata}
          // MstData={MstData}
          invoice={invoice}
          BranchData={BranchData}
          inv_no={inv_no}
          companylogo={companylogo}
          Marutilogo={Marutilogo}
          // BankDeta={BankDeta}
          // Qr={Qr}
        ></Printpage>
      </div> */}

      <div className="hidden print:block" ref={componentRef}>
        <Printpage2
          selectedrowdata={sellectedrowdata1}
          selectedrowdata11={selectedrowdata}
          // MstData={MstData}
          invoice={invoicenumdate}
          BranchData={BranchData}
          inv_no={selectedrowdata[0]?.rowData.invoice_num}
          companylogo={companylogo}
          Marutilogo={Marutilogo}
          // BankDeta={BankDeta}
          // Qr={Qr}
        ></Printpage2>
      </div>
    </div>
  );
};

export default Payoutinvoicepanding;
