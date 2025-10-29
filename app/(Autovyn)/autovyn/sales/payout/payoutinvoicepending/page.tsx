"use client";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import DataTable from "./table";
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
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { useReactToPrint } from "react-to-print";
import Printpage from "./PurchasePrint1";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { FaTag } from "react-icons/fa";
import FileViewer from "../../../insurance/insurance/insurance/_FileViewer";

function showSideAlert(message: any, type: any) {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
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

const Payoutinvoicepanding = ({ backpage }) => {
  const { formData, setFormData } = useFormData();
  const [check, setCheck] = useState(true);
  const [invoice, setInvoice] = useState({});
  const [isClicked, setIsClicked] = useState(false);
  const [InvoiceBranch, setInvoiceBranch] = useState([]);
  const [isDialogOpen2, setIsDialogOpen2] = useState(false);
  const [inv_no, setInvoNo] = useState("");
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);
  const componentRef = useRef();
  const printpage = useReactToPrint({
    content: () => componentRef.current,
  });

  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [BranchData, setBranchData] = useState({});
  const [companylogo, setcompanylogo] = useState();
  const [Marutilogo, setMarutilogo] = useState();
  const fileRefs = useRef({});
  const inputRefs = useRef({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [fileToUpload, setFileToUpload] = useState(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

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
    { Header: "Payout Invoice", accessor: "InvoiceTypeName" },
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
      Header: "Actual Payout",
      accessor: "totalfin",
      Cell: ({ value }) => value?.toFixed(2),
    },
    { Header: "branch", accessor: "PREINVOICE_BRANCH" },
    {
      Header: "Download Pre Inv",
      accessor: "Download", // Ensure the accessor matches your data
      Cell: ({ row }) => (
        <button
          onClick={() => handleDownload(row.original)}
          className="px-6 py-2 bg-exit text-white rounded hover:bg-primary"
        >
          Download
        </button>
      ),
    },
    {
      Header: "Upload Final Inv",
      accessor: "uploadDoc",
      Cell: ({ row }) => {
        const hasInvoice = !!row.original.Final_GSTInvoice; // check if file exists

        return (
          <Button
            variant={hasInvoice ? "update" : "save"} // use update if invoice exists
            onClick={() => {
              setSelectedRow(row.original);
              setIsModalOpen(true);
            }}
            className="px-3"
          >
            {hasInvoice ? "Uploaded" : "Upload"}
          </Button>
        );
      },
    },
  ];

  const handleUpload = async (rowData) => {
    if (!fileToUpload) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileToUpload);
    formData.append("SrNo", rowData.TRAN_IDs);
    setIsClicked(true);

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/uploadeddocument`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      showSideAlert("Document Uploaded/Updated Successfully", "success");
      setIsModalOpen(false);
      setFileToUpload(null);
      setPreviewUrl(null);
      setIsClicked(false);
      await data();
    } catch (error) {
      setIsClicked(false);
      console.error("Upload failed:", error);
    }
  };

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

  useEffect(() => {
    if (isReadyToPrint) {
      printpage(); // Call print when data is ready
      setIsReadyToPrint(false); // Reset the flag
    }
  }, [isReadyToPrint, printpage]);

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

  const [tabledata, setTabledata] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [branch, setBranch] = useState([]);
  const [rowdata, setRowdata] = useState({});
  const [dataFromChild, setDataFromChild] = useState(null);
  const [invoicenumdate, setInvoicnumdate] = useState({
    invoice_date: "",
    invoice_number: "",
    ffin_code: "",
    INVOICE_BRANCH: "",
  });

  const handleShowStates = (showForm, showTable) => {
    setShowform(showForm);
    setShowtable(showTable);
  };

  const handleInputChange = (name, value) => {

    if (name === "invoice_number") {
      value = value.toUpperCase();
  
      const allowedPattern = /^[A-Z0-9-/]*$/;
  
      if (!allowedPattern.test(value)) {
        return;
      }
    }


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
      const mergedData = {
        ...result.data.icm_mst[0],
        ...result.data.icm_ext[0],
        ...result.data.newcar[0],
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

    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/viewpendingdatainvoice`,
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

  const generateData = async () => {
    console.log(user.Comp_Code, "user.Comp_Code");
    console.log(selectedrowdata, "selectedrowdata");
    const apayout = selectedrowdata.map((item) => item?.rowData?.ffin_code);
    const allSame = apayout.every((code) => code === apayout[0]);

    if (!selectedrowdata || selectedrowdata.length === 0) {
      Swal.fire({
        icon: "info",
        title: "No Selection",
        text: "Please select at least one row to proceed.",
      });
      return;
    }

    if (!allSame) {
      Swal.fire({
        icon: "info",
        title: " One Financer",
        text: "Please Select One Financer",
      });
      return;
    }

    console.log(selectedrowdata, "selectedrowdata");
    const missingDocs = selectedrowdata.filter(
      (item) =>
        !item.rowData?.Final_GSTInvoice || item.rowData.Final_GSTInvoice === ""
    );

    if (user?.comp_code?.startsWith("SEVA") && missingDocs.length > 0) {
      Swal.fire({
        icon: "warning",
        title: "Upload Required",
        text: "Please upload the Final Invoice document before saving.",
      });
      return; // stop execution
    }

    console.log(invoicenumdate, "invoicenumdate");
    if (
      (!invoicenumdate.invoice_number ||
        invoicenumdate.invoice_number === "") &&
      (!invoicenumdate.invoice_date || invoicenumdate.invoice_date === "")
    ) {
      Swal.fire({
        icon: "info",
        title: "Missing Invoice Information",
        text: "Please enter both invoice number and invoice date.",
      });
      return;
    }

    if (!/^[a-zA-Z0-9/-]+$/.test(invoicenumdate.invoice_number.trim())) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Invoice Number",
        text: "Invoice number can only contain letters, numbers, / and -.",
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
    //generate invoice
    const ids = selectedrowdata.map((item) => {
      return item.id;
    });

    if (!invoicenumdate.INVOICE_BRANCH || invoicenumdate.INVOICE_BRANCH.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Select Invoice Branch",
        text: "Please select a Invoice Branch before generating the invoice.",
      });
      return; // 🔹 stop function execution
    }
    {
      console.log(selectedrowdata, "selectedrowdata");
      const data1 = {
        data: ids,
        invoicenumber: invoicenumdate.invoice_number,
        date: invoicenumdate.invoice_date,
        INVOICE_BRANCH: invoicenumdate.INVOICE_BRANCH,
      };
      try {
        // setIsClicked(true);
        setCheck(true);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/payout/invoiceDetailssave`,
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
            title: "Invoice Details Saved Successfully",
            text: "",
          });
          setInvoicnumdate({
            invoice_number: null,
            invoice_date: null,
          });
          setTabledata([]);
          setCheck(false);
          setsellectedrowdata([]);
          await data();
          // await generatePdf(selectedrowdata)
          setIsClicked(false);
        }
      } catch (err) {
        console.log(err);
        setIsClicked(false);
        setCheck(false);

        if (err.response && err.response.data && err.response.data.message) {
          Swal.fire({
            icon: "info",
            title: "Duplicate",
            text: err.response.data.message, // shows backend message (e.g. "Invoice number already exists")
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Something went wrong while saving invoice details.",
          });
        }
      }
    }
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
            frompayout={"invoice"}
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
                  <span>PENDING INVOICE</span>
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
              {/* DATE FROM */}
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

            <div className="md:col-span-2">
              <Ainput
                title="Invoice Number"
                type="text"
                name="invoice_number"
                handleInputChange={handleInputChange}
                value={invoicenumdate.invoice_number}
              />
            </div>

            <div className="md:col-span-2">
              <Ainput
                title="Invoice Date"
                type="date"
                name="invoice_date"
                value={invoicenumdate.invoice_date}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="md:col-span-2 mt-6">
              <Button variant={"save"} onClick={generateData}>
                Save Invoice Details
              </Button>
            </div>
          </div>
        </div>
      )}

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
                        title="Select Invoice Branch"
                        name="INVOICE_BRANCH"
                        options={InvoiceBranch}
                        selectedValue={invoicenumdate?.INVOICE_BRANCH}
                        handleInputChange={handleInputChange}
                        className="text-right"
                      />

                      {/* Button in separate div with mt-5 */}
                      <div className="mt-6">
                        <Button variant={"update"} onClick={generateinvoice}>
                          Generate Invoice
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

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="w-full max-w-screen-md h-[600px] rounded-2xl shadow-lg dark:bg-dark bg-white p-6 flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              Upload Document
            </DialogTitle>
          </DialogHeader>

          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="w-full max-w-screen-md h-[600px] rounded-2xl shadow-lg dark:bg-dark bg-white p-6 flex flex-col">
              <DialogHeader>
                <DialogTitle className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                  Upload Document
                </DialogTitle>
              </DialogHeader>

              <div className="grid grid-cols-12 gap-4">
                {/* Always show drag-drop uploader */}
                <div className="col-span-12">
                  <label
                    htmlFor="file-upload"
                    className="h-48 flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl cursor-pointer hover:border-blue-500 transition"
                  >
                    <span className="text-gray-600 dark:text-gray-300 text-sm">
                      Click to browse or drag & drop file here
                    </span>
                    <input
                      id="file-upload"
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setFileToUpload(file);

                        if (file && file.type.startsWith("image/")) {
                          setPreviewUrl(URL.createObjectURL(file));
                        } else {
                          setPreviewUrl(null);
                        }
                      }}
                    />
                  </label>
                </div>

                {/* Always show upload button */}
                <div className="col-span-6 mt-5">
                  <Button
                    variant={selectedRow?.Final_GSTInvoice ? "update" : "save"}
                    onClick={() => handleUpload(selectedRow)}
                    disabled={!fileToUpload}
                    className="w-full"
                  >
                    {selectedRow?.Final_GSTInvoice
                      ? "Update Document"
                      : "Upload Document"}
                  </Button>
                </div>
                {selectedRow?.Final_GSTInvoice && (
                  <div className="col-span-6 ">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${selectedRow.Final_GSTInvoice}`}
                    />
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </DialogContent>
      </Dialog>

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
