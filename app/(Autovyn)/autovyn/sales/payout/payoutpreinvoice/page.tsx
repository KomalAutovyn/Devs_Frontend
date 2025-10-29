"use client";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import DataTable from "../approvertable";
import axios from "axios";
import Financeform from "../_finance";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import Fselect from "@/components/atoms/Fselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useReactToPrint } from "react-to-print";
import Printpage from "./PurchasePrint1";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SelectSearch from "@/components/atoms/Select";
import { FaTag } from "react-icons/fa";

const columns1 = [
  { Header: "Sr No.", accessor: "TRAN_ID" },
  { Header: "Model", accessor: "Model_Group" },
  // { Header: "Customer Id.", accessor: "Cust_Id" },
  { Header: "Invoice No", accessor: "DMS_Inv" },
  {
    Header: "Date",
    accessor: "INV_Date",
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
  { Header: "Customer Name", accessor: "Ledg_Name" },
  { Header: "Disb Amt", accessor: "DisbAmt" },
  { Header: "Tax Amt", accessor: "Taxable_Amt", align: "right" },
  { Header: "Gst Amt", accessor: "gstAmount1", align: "right" },
  { Header: "Total Payout", accessor: "totalfin1", align: "right" },
  { Header: "Actual Payout", accessor: "totalfin", align: "right" },
 
  { Header: "Financer", accessor: "Financer_name" },
  { Header: "Financer Branch", accessor: "fin_branch" },
  // { Header: "Financer Type", accessor: "Financer_Type" },
  { Header: "Dealer Location", accessor: "branch" },
  { Header: "Chassis", accessor: "Chas_No" },
  { Header: "Gst Included", accessor: "gstinc" },
];

const Payoutinvoicepanding = ({ backpage }) => {
  const { formData, setFormData } = useFormData();
  const [check, setCheck] = useState(true);
  const [invoice, setInvoice] = useState({});
  const [isClicked, setIsClicked] = useState(false);
  const [InvoiceBranch, setInvoiceBranch] = useState([]);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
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

  const [showform, setShowform] = useState(false);
  const [showtable, setShowtable] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [branch, setBranch] = useState([]);
  const [rowdata, setRowdata] = useState({});
  const [dataFromChild, setDataFromChild] = useState(null);
  const [invoicenumdate, setInvoicnumdate] = useState({
    invoice_date: "",
    invoice_number: "",
    ffin_code: "",
  });

  const handleShowStates = (showForm, showTable) => {
    setShowform(showForm);
    setShowtable(showTable);
  };

  const handleInputChange = (name, value) => {
    setInvoicnumdate((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handlecalculate = (name, value) => {
    setInvoicnumdate((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleInputChange1 = (name: any, value: any) => {
    setInvoice((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const doubleclicked = async (row) => {
    //take cust_id from selected row and fill that id data in the finance form
    setIsClicked(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/searchfinanceapprove`,
        {
          Tran_Id: row.TRAN_ID,
          FINANCE_DATE: user?.FINANCE_DATE
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result.data,'result.data')
      const mergedData = {
        ...result.data.icm_mst[0],
        ...result.data.icm_ext[0],
        ...result.data.newcar[0],
        Payout_Amt: result.data.icm_ext[0]?.gPayout 
      };
      console.log(mergedData, "mergedData");
      setRowdata(mergedData);
      setShowtable(false);
      setShowform(true);
      setIsClicked(false);
    } catch (err) {
      setIsClicked(false);
      console.log(err);
    }
  };

  const backbotton = () => {
    setShowform(false);
    setShowtable(true);
  };
  const user = useCurrentUser();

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
      setInvoiceBranch(response.data.branch);
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);

  const handleDataFromChild = (data) => {
    setDataFromChild(data);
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
      }));
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);
  const data = async () => {
    //show button api
    setIsClicked(true);
    setTabledata([]);
    const loc = dates.branch?.map((Item) => Item.value);
    setCheck(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/viewpendingdatainvoicepre`,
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
      console.log(result.data[0], "data ");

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
      setCheck(false);
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
    }
  };
  const [inv_no, setInvoNo] = useState("");

  const generateData = async () => {
    console.log(selectedrowdata,'selectedrowdata')
   
    const apayout = selectedrowdata.map((item) => item?.rowData?.ffin_code);
    const preinvoice_date = selectedrowdata.filter(
      (item) => item?.rowData?.preinvoice_date != null
    );
    const allSame = apayout.every((code) => code === apayout[0]);
    // If not all ffin_code values are the same, show an alert
    if (!allSame) {
      Swal.fire({
        icon: "info",
        title: " One Financer",
        text: "Please Select One Financer",
      });
      return;
    }
    if (preinvoice_date.length > 0) {
      Swal.fire({
        icon: "info",
        title: "Already Generated",
        text: "Pre Invoice Already Generated",
      });
      return;
    }

    if (invoice.Remark == "" || invoice.Remark == null) {
      Swal.fire({
        icon: "info",
        title: "Remark",
        text: "Plz Enter Remark",
      });
      return;
    }
    if (invoice.Description == "" || invoice.Description == null) {
      Swal.fire({
        icon: "info",
        title: "Description",
        text: "Plz Enter Description",
      });
      return;
    }

     const missingTotalFin = selectedrowdata.filter(
    (item) =>
      item?.rowData?.totalfin === null ||
      item?.rowData?.totalfin === undefined ||
      item?.rowData?.totalfin === ""
  );

  if (missingTotalFin.length > 0) {
    Swal.fire({
      icon: "info",
      title: "Missing TotalFin",
      text: "Please Fill Total Payout By Double Click on the row",
    });
    return;
  }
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
      setInvoiceBranch(response.data.branch);
    };
    setIsClicked(true);
    fetchData();
    setIsDialogOpen2(true);
    setIsClicked(false);
  };

  const generateinvoice = async () => {

    console.log(invoice,'invoice')

    if (!invoice?.PREINVOICE_BRANCH || invoice.PREINVOICE_BRANCH.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Select Pre-Invoice Branch",
        text: "Please select a Pre-Invoice Branch before generating the invoice.",
      });
      return; // 🔹 stop function execution
    }

    //generate invoice
    const ids = selectedrowdata.map((item) => {
      return item.id;
    });
    const data1 = {
      data: ids,
      invoicenumber: invoicenumdate.invoice_number,
      date: invoicenumdate.invoice_date,
      otherpayout: invoice.otherpayout,
      Taxable: invoice.Taxable,
      gst: invoice.gst,
      apayout: invoice.apayout,
      Remark: invoice.Remark,
      user: user?.name,
      Description: invoice.Description,
      PREINVOICE_BRANCH: invoice.PREINVOICE_BRANCH,
    };
    
    console.log(invoice, "invoiceinvoiceinvoice");
    try {
      setIsClicked(true);
      setCheck(true);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/invoicegenerate`,
        data1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      if (result.status == 200) {
        Swal.fire({
          icon: "success",
          title: "Invoice Generated Successfully",
          text: "",
        });
        setInvoNo(result.data.Invoice || null);
        // console.log(selectedrowdata, 'slslsl')
        // console.log(data1, "data1")
        // setTabledata([])
        // setCheck(false);
        // setsellectedrowdata([]);
        // await data();
        // await generatePdf(selectedrowdata)
        await Print_api();
        setTimeout(async () => {
          await data();
        }, 3000);
        setIsClicked(false);
      }
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
    }
    // }
  };
  useEffect(() => {
    // Extract apayout data from selectedrowdata
    const apayout = selectedrowdata.map((item) => item.rowData.totalfin);
    // Calculate the sum of apayout
    const apayoutSum = apayout.reduce((acc, value) => acc + value, 0);
    // Calculate GST as 18% of the inclusive apayoutSum
    const gstAmount = ((apayoutSum * 18) / 118).toFixed(2);
    // Calculate taxable amount (apayoutSum without GST)
    const taxableAmount = (apayoutSum - parseFloat(gstAmount)).toFixed(2);
    // Update the invoice state
    setInvoice((prevData) => ({
      ...prevData,
      apayout: apayoutSum.toFixed(2), // Sum of apayout
      gst: gstAmount, // GST amount (calculated)
      Taxable: taxableAmount, // Taxable amount (calculated)
    }));
  }, [selectedrowdata]);

  const componentRef = useRef();
  const printpage = useReactToPrint({
    content: () => componentRef.current,
  });

  useEffect(() => {
    if (invoice?.otherpayout) {
      const gstAmount = (invoice.otherpayout * (18 / 118)).toFixed(2);
      const gstAmountNum = parseFloat(gstAmount); // Convert to number for further calculations
      // Calculate the taxable amount (apayout minus gst)
      const taxableAmount = (invoice.otherpayout - gstAmountNum).toFixed(2);
      const taxableAmountNum = parseFloat(taxableAmount); // Convert to number
      const apayout = selectedrowdata.map((item) => item.rowData.totalfin);
      // Calculate the sum of apayout
      const apayoutSum = apayout.reduce((acc, value) => acc + value, 0);
      // Calculate GST as 18% of the inclusive apayoutSum
      const gstAmountfrom = ((apayoutSum * 18) / 118).toFixed(2);
      // Calculate taxable amount (apayoutSum without GST)
      const taxableAmountfrom = (
        apayoutSum - parseFloat(gstAmountfrom)
      ).toFixed(2);
      setInvoice((prev) => ({
        ...prev,
        // Add the new GST amount to the previous GST
        gst: `${(parseFloat(gstAmountfrom) + gstAmountNum).toFixed(2)}`,
        // Add the new taxable amount to the previous taxable value
        Taxable: `${(parseFloat(taxableAmountfrom) + taxableAmountNum).toFixed(
          2
        )}`,
        apayout: `${(
          parseFloat(apayoutSum) + parseFloat(invoice?.otherpayout)
        ).toFixed(2)}`,
      }));
    }
  }, [invoice?.otherpayout]);

  const [BranchData, setBranchData] = useState({});
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();

  const Print_api = async () => {
    setIsReadyToPrint(false);
    const loc = dates.branch?.map((Item) => Item.value);

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/EntryPrint1`,
        {
          multi_loc: loc,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setBranchData(result.data.BranchData);
      setIsReadyToPrint(true);
      setcompanylogo(result.data.BranchDatalogo);
      setMarutilogo(result.data.MarutilogoImg);
      // setMstData(result.data.PrintData)
      // setBankDeta(result.data.bankDetails)
      // setQr(result.data.qr)
      // setIsReadyToPrint(true);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
      setIsReadyToPrint(false);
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
      {showform && (
        <div>
          <Financeform
            back={backbotton}
            header="PAYOUT INVOICE PENDING"
            rowdata={rowdata}
            financer={financer}
            branch={branch}
            financerType={
              selectedrowdata.length > 0
                ? selectedrowdata[0].rowData.Financer_Type
                : ""
            }
            setShowStates={handleShowStates}
            dataapi={data}
            frompayout={"preinvoice"}
          />
        </div>
      )}
      {showtable && (
        <div>
          <div className="md:col-span-12 gap-2">
            <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
                  <FaTag size={20} className="" />
                  <span>PENDING PRE-INVOICE</span>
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
                  onRowDoubleClick={doubleclicked}
                  selectValue="TRAN_ID"
                  setsellectedrowdata={setsellectedrowdata}
                  height="300px"
                  showRejectButton={false}
                  sendDataToParent={handleDataFromChild}
                  check={check}
                />
              </div>
            </div>
            <div className="md:col-span-1">
              <Ainput
                title="Other Payout"
                type="number"
                name="otherpayout"
                handleInputChange={handleInputChange1}
                value={invoice.otherpayout}
              />
            </div>
            <div className="md:col-span-1">
              <Ainput
                title="Tax Amt"
                type="number"
                name="Taxable"
                handleInputChange={handlecalculate}
                value={invoice.Taxable}
              />
            </div>
            <div className="md:col-span-1">
              <Ainput
                title="Gst Amt"
                type="number"
                name="gst"
                handleInputChange={handlecalculate}
                value={invoice.gst}
              />
            </div>
            <div className="md:col-span-1">
              <Ainput
                title="Actual Payout"
                type="number"
                name="apayout"
                handleInputChange={handlecalculate}
                value={invoice.apayout}
              />
            </div>
            {/* <div className="md:col-span-2">
              <Ainput
                title="invoice number"
                type="text"
                name="invoice_number"
                handleInputChange={handleInputChange}
                value={invoicenumdate.invoice_number}
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                title="invoice date"
                type="date"
                name="invoice_date"
                handleInputChange={handleInputChange}
                value={invoicenumdate.invoice_date}
              />
            </div> */}

            <div className="md:col-span-2">
              <Ainput
                title="Description"
                type="text"
                name="Description"
                handleInputChange={handleInputChange1}
                value={invoice.Description}
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                title="Remark"
                type="text"
                name="Remark"
                handleInputChange={handleInputChange1}
                value={invoice.Remark}
              />
            </div>
            <div className="md:col-span-2 mt-6">
              <Button variant={"save"} onClick={generateData}>
                Generate Pre Invoice
              </Button>
            </div>
          </div>
        </div>
      )}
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

      <Dialog open={isDialogOpen2} onOpenChange={setIsDialogOpen2}>
        <DialogContent className="w-full max-w-screen-md h-[200px] dark:bg-dark bg-off">
          <DialogHeader>
            <DialogTitle className="flex">
              <DialogTitle>Select Branch</DialogTitle>
            </DialogTitle>
            <hr className="bg-body-color mx-2" />
            <DialogDescription>
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-12">
                  <div className=" dark:bg-primary dark:bg-opacity-10 p-2">
                    {/* Nested responsive grid with controlled gap */}
                    <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2">
                      {/* Input Field */}
                      <SelectSearch
                        title="Select PreInvoice Branch"
                        name="PREINVOICE_BRANCH"
                        options={InvoiceBranch}
                        selectedValue={invoice?.PREINVOICE_BRANCH}
                        handleInputChange={handleInputChange1}
                        className="text-right"
                      />

                      {/* Button in separate div with mt-5 */}
                      <div className="mt-6">
                        <Button variant={"update"} onClick={generateinvoice}>
                          Generate Pre Invoice
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Payoutinvoicepanding;
