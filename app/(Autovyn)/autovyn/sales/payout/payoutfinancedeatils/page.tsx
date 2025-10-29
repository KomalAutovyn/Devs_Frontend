"use client";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import DataTable from "@/components/Templates/reactTable";
import Swal from "sweetalert2";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import Ainput from "@/components/atoms/Input";
import MediumTitle from "@/components/atoms/MediumTitle";
import SelectSearch from "@/components/atoms/Select";
import { tree } from "next/dist/build/templates/app-page";
import Print from "./_print";
import Image from "next/image";
import { useReactToPrint } from "react-to-print";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";


const statusoption = [
  { label: "Pending", value: '0' },
  { label: "Already Filled", value: '1' },
]

function showSideAlert(message, type) {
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



const columns = [
  { Header: "Customer Id", accessor: "customer_id", align: "left" },
  { Header: "Customer Name", accessor: "customer_name", align: "left" },
  { Header: "Vin Number", accessor: "vin", align: "left" },
  { Header: "Invoice Number", accessor: "inv_no", align: "left" },
  {
    Header: "Invoice Date",
    accessor: "inv_dt",
    align: "left",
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
  { Header: "Financer Name", accessor: "financer", align: "left" },
  { Header: "Loan Type", accessor: "loan_type", align: "left" },
  { Header: "Fin Do No", accessor: "fin_dono", align: "left" },
  { Header: "Fin DoAmt", accessor: "fin_doamt", align: "right" },
  {
    Header: "Fin Do Date", accessor: "fin_do_date", align: "left",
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
  { Header: "Fin Pymt. Recd.", accessor: "fin_paymt_recd", align: "right" },
  {
    Header: "Fin Pymt. Recd. Date", accessor: "fin_paymt_recd_date", align: "left",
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
  { Header: "Loan Amount", accessor: "loan_amount", align: "right" },
  { Header: "Loan Account Number", accessor: "loan_account_number", align: "left" },
  { Header: "Los No.", accessor: "los", align: "left" },
  { Header: "Mssf Id", accessor: "mssf_id", align: "left" },
  { Header: "Roi", accessor: "roi", align: "left" },
  { Header: "Tenure Month", accessor: "tendermonth", align: "right" },
  { Header: "Payout % Tentative", accessor: "payoutpertentative", align: "right" },


];
interface Financedetails {
  customer_id: string | null;
  customer_name: string | null;
  inv_dt: string | null;
  inv_no: string | null;
  vin: string | null;
  loan_type: string | null;
  financer: string | null;
  loc_code: string | null;
  fin_dono: string | null;
  fin_do_date: string | null;
  fin_doamt: number | null;
  fin_paymt_recd: number | null;
  losNo: string | null;
  mssf_id: string | null;
  roi: number | null;
  tendermonth: string | null;
  finpaymtrec_date: string | null;
  cust_id: string | null;
  username: string | null;
  payoutpertentative: string | null,
  loan_account_number: string | null,
  loan_amount: string | null,
}
const PayoutPending = () => {
  const user = useCurrentUser();
  const { formData, setFormData } = useFormData();
  const initialfinancedetails: Financedetails = {
    loan_type: null,
    financer: null,
    loc_code: null,
    fin_dono: null,
    fin_do_date: null,
    fin_doamt: null,
    fin_paymt_recd: null,
    losNo: null,
    mssf_id: null,
    roi: null,
    tendermonth: null,
    finpaymtrec_date: null,
    cust_id: null,
    username: user?.name || null,
    customer_id: null,
    customer_name: null,
    inv_dt: null,
    inv_no: null,
    vin: null,
    payoutpertentative: null,
    loan_account_number: null,
    loan_amount: null


  }
  const [dateTime, setDateTime] = useState(new Date().toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true }));
  const [company, setCompany] = useState({})
  const [showPrint, SetShowPrint] = useState(false)
  const [financedetails, setFinancedetails] = useState<Financedetails>(initialfinancedetails);
  const [showtable, setShowtable] = useState(true);
  const [table, setTable] = useState([]);
  const [branch, setBranch] = useState([]);
  const [loantype, setLoanType] = useState([]);
  const [status, setStatus] = useState('0')
  const [isClicked, setIsClicked] = useState(false)


  const [dateRange, setDateRange] = useDateRange()

  const [TODATE, setCirrentdate] = useState(
    dateRange.to || new Date().toISOString().substring(0, 10)
  );

  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  }
  );
  const [FROMDATE, setOneMonthAgo] = useState(
    dateRange.from || new Date(new Date().getFullYear(), new Date().getMonth(), 2) // First day of the current month
      .toISOString()
      .substring(0, 10) // Format it as YYYY-MM-DD
  );

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payout`,
        {
          dateFrom: FROMDATE,
          dateto: TODATE,
          multi_loc: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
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
    fetchdata();
  }, []);

  const fetchalldata = async (inv_no) => {
    setIsClicked(false)
    setFinancedetails(initialfinancedetails)
    setIsClicked(true)
    try {
      const result = await axios.post(`${process.env.NEXT_PUBLIC_URL}/payout/findfinancedata`,
        { Cust_Id: inv_no, multi_loc: user?.branch },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      )
      console.log(result.data.result2, 'slls')
      setFinancedetails((prevData) => ({
        ...prevData,
        customer_id: result.data.result2.customer_id,
        customer_name: result.data.result2.customer_name,
        inv_no: result.data.result2.inv_no,
        vin: result.data.result2.vin,
        inv_dt: result.data.result2.inv_dt,
        loc_code: result.data.result2.loc_code,

      }));
      setFinancedetails((prevData) => ({
        ...prevData,
        ...result.data?.result,
      }));
      setCompany(result.data?.company)
      setIsClicked(false)
    } catch (err) {
      setIsClicked(false)
      console.log(err)
    }
  }


  const DoubleClick = async (rowdata) => {

    await fetchalldata(rowdata.inv_no)
    setFinancedetails((prevData) => ({
      ...prevData,
      cust_id: rowdata.customer_id,
    }));
    setShowtable(false);

  };

  const handlecurrentdate = (name: string, value: string) => {
    setCirrentdate(value);
  };
  const OneMonthagodate = (name: string, value: string) => {
    setOneMonthAgo(value);
  };
  const formatDate = (dateString) => {
    const dateObj = new Date(dateString);
    const day = dateObj.getDate();
    const month = dateObj.toLocaleString("default", { month: "long" });
    const year = dateObj.getFullYear();
    return `${day} ${month} ${year}`;
  };
  const fetchdata = async () => {
    setIsClicked(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/viewfinancedetailstable`,
        {
          dateFrom: FROMDATE,
          dateto: TODATE,
          status: status,
          branch: user?.branch
        },
        {
          headers: {
            compcode: user?.Comp_Code,name:user?.name,
          },
        }
      );

      setTable(response.data.financedetails);
      setBranch(response.data.branch);
      setLoanType(response.data.fintype);
      setIsClicked(false)
    } catch (error) {
      setIsClicked(false)
      // Handle the error here
      console.error("An error occurred while fetching data:", error);
    }
  };

  const handleInputChange = (name, value) => {
    setFinancedetails((prevData) => ({ ...prevData, [name]: value }));
  };
  const handlesave = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/updateFINANCEDETAILS`,
      financedetails,
      {
        headers: {
          compcode: user?.Comp_Code,name:user?.name,
        },
      }
    );
    if (response.status == 200) {
      showSideAlert("DATA Saved SUCCESSFULLY", "success");
      setFinancedetails({
        fintype: null,
        financier: null,
        loc_code: null,
        finDoNo: null,
        finDoNodate: null,
        finDoAmt: null,
        finPymtReceived: null,
        losno: null,
        mssfid: null,
        roi: null,
        tenuremonth: null,
        finPymtReceiveddate: null,
        cust_id: null,
        username: user?.name,
      });
      setShowtable(true);
      await fetchdata();
    }
  };
  const handlestatus = (name, value) => {
    setStatus(value)
  }



  useEffect(() => {
    const fetchData = async () => {
      if (financedetails.financer && financedetails.financer != '' && financedetails.loc_code && financedetails.loc_code != '' && status == '0') {
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_URL}/payout/findpayout`,
            {
              fincode: financedetails.financer,
              location: financedetails.loc_code
            },
            {
              headers: {
                compcode: user?.Comp_Code,name:user?.name,
              },
            }
          );
          if (response.data.amount) {
            Swal.fire({
              icon: "success",
              title: "Payout Percentage",
              text: "Payout Percentage Fetched Successfully",
            })
            setFinancedetails((prevData) => ({ ...prevData, payoutpertentative: response.data.amount || 0 }));
          } else {
            Swal.fire({
              icon: "info",
              title: "Payout Percentage",
              text: "No Payout Percentage Found In Master",
            })
          }

        } catch (err) {
          console.log(err)
        }

      }
    };
    fetchData()
  }, [financedetails.financer])


  return (
    <>

      {showtable && (
        <div className="shadow dark:bg-primary dark:bg-opacity-10 rounded-b">
          <div className="md:col-span-12 gap-2">
            <div className="rounded-t bg-white dark:bg-dark   px-6 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  PAYOUT Finance Details
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6  px-3">
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
              <AinputDate
                value={FROMDATE}
                name="FROMDATE"
                type={"date"}
                title={"Date From"}
                handleInputChange={OneMonthagodate}
              />
            </div>
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
              <AinputDate
                value={TODATE}
                name="TODATE"
                type={"date"}
                title={"Date To"}
                handleInputChange={handlecurrentdate}
              />
            </div>
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
              <SelectSearch
                title="status"
                options={statusoption}
                name={"status"}
                selectedValue={status}
                handleInputChange={handlestatus}

              />
            </div>
            <div className="col-span-12 lg:col-span-2 md:col-span-3 sm:col-span-6">
              <Button variant={"update"} className="mt-5" onClick={fetchdata}>
                show data
              </Button>
            </div>
          </div>
          <DataTable
            title={""}
            columns={columns}
            data={table}
            onRowDoubleClick={DoubleClick}
          />
          <HashloaderComponent isLoading={isClicked} />
        </div>
      )}
      {!showtable && (
        <div className="grid grid-cols-12 p-2 gap-2">
          <div className="col-span-12  lg:col-span-8 shadow-signUp rounded bg-gray-100 dark:bg-primary dark:bg-opacity-10">
            <div className="p-4">
              <div className="rounded-t bg-white dark:bg-dark mb-2 px-6 py-1 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <MediumTitle text={"Fill By Finance Team"} />
                <div className="flex justify-end mt-2 sm:mt-0 gap-x-2">
                  <>
                    <Button
                      variant={"print"}
                      onClick={() => setShowtable(true)}
                    >
                      Back
                    </Button>
                    <Button variant={"save"} onClick={handlesave}>
                      Save
                    </Button>
                    <Button variant={"update"} onClick={handlePrint}>
                      Print
                    </Button>
                  </>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-4 mt-4">
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.customer_name}
                    type={"text"}
                    title="Customer Name"
                    name={"customer_name"}
                    disabled
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.vin}
                    type={"text"}
                    title="Vin"
                    name={"vin"}
                    disabled
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.customer_id}
                    type={"text"}
                    title="customer Id"
                    name={"customer_id"}
                    disabled

                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.inv_no}
                    type={"text"}
                    title="Invoice No"
                    name={"inv_no"}
                    disabled
                  />
                </div>
                <div className="col-span-12 md:col-span-8">
                  <SelectSearch
                    selectedValue={financedetails.loc_code?.toString()}
                    disabled
                    handleInputChange={handleInputChange}
                    name={"loc_code"}
                    title={"Branch"}
                    options={branch}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <SelectSearch
                    selectedValue={financedetails.loan_type}
                    name={"loan_type"}
                    handleInputChange={handleInputChange}
                    title={"Loan Type"}
                    options={loantype}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <div className="">
                    <SelectSearch
                      handleInputChange={handleInputChange}
                      selectedValue={financedetails.financer}
                      name={"financer"}
                      title={"Financier/HYP"}
                      options={formData.Financer}
                    />
                  </div>
                </div>

                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.fin_dono}
                    type={"text"}
                    title="Fin Do No"
                    name={"fin_dono"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.fin_doamt}
                    type={"number"}
                    title="Fin Do Amount"
                    name={"fin_doamt"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.fin_do_date}
                    type={"date"}
                    title="Fin Do Date"
                    name={"fin_do_date"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.fin_paymt_recd}
                    type={"number"}
                    title="Fin. Pymt Recd"
                    name={"fin_paymt_recd"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.finpaymtrec_date}
                    type={"date"}
                    title="Fin. Pymt Recd date"
                    name={"finpaymtrec_date"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.loan_account_number}
                    type={"text"}
                    title="Loan Account Number"
                    name={"loan_account_number"}
                  />
                </div>


                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.loan_amount}
                    type={"number"}
                    title="Loan Amount"
                    name={"loan_amount"}
                  />
                </div>

                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.losNo}
                    type={"text"}
                    title="Los Number"
                    name={"losNo"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    value={financedetails.mssf_id}
                    handleInputChange={handleInputChange}
                    type={"text"}
                    title="Mssf Id"
                    name={"mssf_id"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    handleInputChange={handleInputChange}
                    value={financedetails.roi}
                    type={"text"}
                    title="Roi"
                    name={"roi"}
                  />
                </div>

                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    value={financedetails.tendermonth}
                    handleInputChange={handleInputChange}
                    type={"number"}
                    title="Tenure Month"
                    name={"tendermonth"}
                  />
                </div>
                <div className="col-span-12 md:col-span-4">
                  <Ainput
                    value={financedetails.payoutpertentative}
                    handleInputChange={handleInputChange}
                    type={"number"}
                    title="Tentative Payout (%)"
                    name={"payoutpertentative"}
                  />
                </div>
              </div>
            </div>
          </div>
          <HashloaderComponent isLoading={isClicked} />
        </div>
      )}
      {<div className="p-4  text-xs bg-white hidden print:block" ref={componentRef}>
        {dateTime}
        <div className="min-w-full border-collapse border  border-body-color  justify-between flex items-center gap-x-4">
          <div className="items-center justify-center">

            <Image src={"/logo.png"} alt='logo' height={50} width={50} />
          </div>
          <div className="capitalize text-xs items-center justify-center text-center">{company.Comp_Name}<br />
            {company?.Godw_Name}<br />

            {company?.Godw_Add1}<br />

            {company?.Godw_Add2}<br />

            {company?.Godw_Add3} <br /></div>
          <div className="">

            <Image src={"/maruti.png"} alt='logo' height={50} width={150} />
          </div>
        </div>
        <table className="min-w-full border-collapse border border-body-color bg-white">
          <thead className='hidden'>
            <tr>
              <th ></th>
              <th ></th>
            </tr>
          </thead>
          <tbody >
            <tr style={{ width: '40%' }}>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Customer Name:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.customer_name}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Customer ID:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.customer_id}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Invoice Number:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.inv_no}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">VIN:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.vin}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Branch:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.BranchName}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Financier/HYP:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.financer}</td>
            </tr>

            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Type:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.Loan_typeName}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Do Number:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.fin_dono}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Do Date:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">
                {financedetails.fin_do_date ? formatDate(financedetails.fin_do_date) : ''}

              </td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Do Amount:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.fin_doamt}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Payment Received:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.fin_paymt_recd}</td>
            </tr>

            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Finance Payment Received Date:</td>

              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.finpaymtrec_date ? formatDate(financedetails.finpaymtrec_date) : ''}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Loan Account Number:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.loan_account_number}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Loan Amount:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.loan_amount}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">MSSF ID:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.mssf_id}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Los:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.losNo}</td>
            </tr>

            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">ROI:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.roi}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Tenure Month:</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.tendermonth}</td>
            </tr>
            <tr>
              <td style={{ width: '40%' }} className="border border-body-color  capitalize text-xs px-2">Payout % Tentative</td>
              <td style={{ width: '60%' }} className="border border-body-color  capitalize text-xs px-2">{financedetails.payoutpertentative}</td>
            </tr>
          </tbody>
        </table>

      </div>}

    </>
  );
};

export default PayoutPending;
