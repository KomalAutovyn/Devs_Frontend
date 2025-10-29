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
import Printpage from "./PurchasePrint1";
import { FaTag } from "react-icons/fa";
import Ainput from "@/components/atoms/Input";

const Payoutinvoicepanding = ({ }) => {
  const { formData, setFormData } = useFormData();
  const [invoice, setInvoice] = useState({});
  const [isClicked, setIsClicked] = useState(false);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [BranchData, setBranchData] = useState({});
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const [inv_no, setInvoNo] = useState("");
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);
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

  const columns1 = [
    { Header: "SrNo.", accessor: "SrNo" },
    { Header: "Cases Count", accessor: "Count" },
    { Header: "Payout Of", accessor: "InvoiceTypeName" },
    { Header: "Pre Inv No", accessor: "TRAN_ID" },
    {
      Header: "Pre Inv Date",
      accessor: "preinvoice_date",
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
      accessor: "Taxable_Amt",
      Cell: ({ value }) => value?.toFixed(2),
    },
    {
      Header: "Gst Amt",
      accessor: "gstAmount1",
      Cell: ({ value }) => value?.toFixed(2),
    },
    {
      Header: "Total Payout",
      accessor: "totalfin",
      Cell: ({ value }) => value?.toFixed(2),
    },
    { Header: "branch", accessor: "PREINVOICE_BRANCH" },
    {
      Header: "Download",
      accessor: "Download", // Ensure the accessor matches your data
      Cell: ({ row }) => (
        <button
          onClick={() => handleDownload(row.original)}
          className="px-4 py-1 bg-exit text-white rounded hover:bg-primary"
        >
          Download
        </button>
      ),
    },
  ];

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
  const [tabledata, setTabledata] = useState([]);
  const [invoicenumdate, setInvoicnumdate] = useState({
    invoice_date: "",
    invoice_number: "",
    ffin_code: "",
    INVOICE_BRANCH: ""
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
        `${process.env.NEXT_PUBLIC_URL}/payout/viewPreinvoiceView`,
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
        setTabledata(result.data[0]);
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

  useEffect(() => {
    if (isReadyToPrint) {
      printpage(); // Call print when data is ready
      setIsReadyToPrint(false); // Reset the flag
    }
  }, [isReadyToPrint, printpage]);
  return (
    <div>
     
        <div>
          <div className="md:col-span-12 gap-2">
          <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaTag size={20} className="" />
                  <span>ALL PRE-INVOICE VIEW</span>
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
                  onRowDoubleClick={()=>console.log('komlala')}
                  setsellectedrowdata={setsellectedrowdata}
                  height="500px"
                  showRejectButton={false}
                />
              </div>
            </div>
          </div>
        </div>
    
      <HashloaderComponent isLoading={isClicked} />
      <div className="hidden print:block" ref={componentRef}>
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
      </div>
    </div>
  );
};

export default Payoutinvoicepanding;
