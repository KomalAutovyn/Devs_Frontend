"use client";
import React, { useEffect, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import AButton from "@/components/atoms/Buttton";
import DataTable from "./table";
import axios from "axios";
import Financeform from "../_finance";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import Swal from "sweetalert2";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import Fselect from "@/components/atoms/Fselect";
import HashloaderComponent from "@/components/Templates/hashloader";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaTag } from "react-icons/fa";
import FileViewer from "@/components/atoms/FileviewerBank";
import { toast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const columns1 = [
  { Header: "SrNo", accessor: "TRAN_ID" },
  { Header: "Payout Of", accessor: "InvoiceTypeName" },
  { Header: "P Inv No", accessor: "invoice_num" },
  {
    Header: "Invoice Date",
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
  {
    Header: "Financer",
    accessor: "Financer_name",
    style: { width: "200px" },
  },
  {
    Header: "Taxable Amount",
    accessor: "Total_Taxable_Amt",
    align: "right",
    Cell: ({ value }) => Number(value).toFixed(2),
  },
  {
    Header: "Gst Amount",
    accessor: "Total_gstAmount1",
    align: "right",
    Cell: ({ value }) => Number(value).toFixed(2),
  },

  { Header: "Total Payout", accessor: "Total_totalfin", align: "right" },
  { Header: "Outstanding", accessor: "Total_Outstanding", align: "right" },
  { Header: "Dealer Location", accessor: "INVOICE_BRANCH" },
  {
    Header: "Final GST Invoice Download",
    accessor: "Final_GSTInvoice",
    Cell: ({ row }) => {
      const { Final_GSTInvoice } = row.original; // Access SMBPath directly from the row data
      return Final_GSTInvoice ? (
        <div className="">
          <FileViewer
            fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${Final_GSTInvoice}`}
          />
        </div>
      ) : null; // Don't render anything if SMBPath is missing
    },
  },
];

const Payoutpaymentpanding = ({ backpage }) => {
  const { formData, setFormData } = useFormData();
  const [check, setCheck] = useState(true);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsClicked(true);
      try {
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
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);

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
  const user = useCurrentUser();
  const [showform, setShowform] = useState(false);
  const [showtable, setShowtable] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [tabledata, setTabledata] = useState([]);
  const [financer, setFinancer] = useState([]);
  const [branch, setBranch] = useState([]);
  const [rowdata, setRowdata] = useState({});
  const [dataFromChild, setDataFromChild] = useState(null);
  const [tableinputdata, setTableinputdata] = useState({});
  const [isDialogOpen1, setIsDialogOpen1] = useState(false);
  const [bankDetails, setBankdetails] = useState({
    data: [],
    FBank_Name: "",
    FAccount_No: "",
    FRecd_Amt: "",
    FCredit_Ref: "",
    FRemark: "",
    Receipt_Date: "",
    Receipt_No: "",
    Payout_TDS: "",
    GST_Amount: "",
  });

  const [services, setServices] = useState([
    {
      Receipt_Amt: null,
      TDS_Amt: null,
      GST_Amount: null,
      Receipt_No: null,
      Receipt_Date: null,
      Account_No: null,
      Bank_Name: null,
      Credit_Ref: null,
      Remark: null,
      Created_By: user?.name,
    },
  ]);

 const handleChange = (index, e) => {
  let { name, value } = e.target;
  const updatedServices = [...services];

  // Convert to uppercase for specific fields
  if (["Receipt_No", "Bank_Name", "Credit_Ref"].includes(name)) {
    value = value.toUpperCase();
  }

  // Restrict special characters for Receipt_No
  if (name === "Receipt_No") {
    // Only allow letters, numbers, spaces, / and -
    value = value.replace(/[^A-Z0-9\s/-]/gi, "");
  }

  updatedServices[index][name] = value;
  setServices(updatedServices);
};


  const handleShowStates = (showForm, showTable) => {
    setShowform(showForm);
    setShowtable(showTable);
  };

  const handleInputChange = (name, value) => {
    setTableinputdata((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleBankChange = (name, value) => {
    setBankdetails((prevData) => ({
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
    console.log(row, "row");

    const ids = selectedrowdata.map((item) => {
      return item.rowData?.TRAN_ID1;
    });
    if (ids.length === 0) {
      toast({
        title: "Select",
        description: "Please Select the Entry",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/Geticmextdtldata`,
        {
          tranId: row.invoice_num,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(response.data, "response.data");
      if (response.data?.Result && response.data.Result.length > 0) {
        // Map API response to services array
        setServices(
          response.data.Result.map((item) => ({
            Receipt_Amt: item.Receipt_Amt || null,
            TDS_Amt: item.TDS_Amt || null,
            GST_Amount: item.GST_Amount || null,
            Receipt_No: item.Receipt_No || null,
            Receipt_Date: item.Receipt_Date
              ? item.Receipt_Date.split("T")[0] // removes time part
              : null,
            Account_No: item.Account_No || null,
            Bank_Name: item.Bank_Name || null,
            Credit_Ref: item.Credit_Ref || null,
            Remark: item.Remark || null,
            Receipt_Image: item.Receipt_Image || null,
            Created_By: item.Created_By || user?.name,
          }))
        );
      } else {
        // Reset to default if no data
        setServices([
          {
            Receipt_Amt: null,
            TDS_Amt: null,
            GST_Amount: null,
            Receipt_No: null,
            Receipt_Date: null,
            Account_No: null,
            Bank_Name: null,
            Credit_Ref: null,
            Remark: null,
            Created_By: user?.name,
          },
        ]);
      }
    } catch (err) {
      console.log(err);
    }
    setIsDialogOpen1(true);
  };

  const backbotton = () => {
    setShowform(false);
    setShowtable(true);
  };
  useEffect(() => {
    const fetchData = async () => {
      setIsClicked(true);
      try {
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
        setIsClicked(false);
      } catch (err) {
        console.log(err);
      }
    };

    if (formData.Financer.length === 0) {
      fetchData();
    }
  }, [formData.Financer]);
  const handleDataFromChild = (data) => {
    setDataFromChild(data);
  };

  const data = async () => {
    //show button api
    setIsClicked(true);
    setCheck(true);
    const loc = dates.branch?.map((Item) => Item.value);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/payoutpaymentpendingTable`,
        {
          ffin_code: dates.ffin_code,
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
      console.log(result.data, "fffffff");
      if (result.data.length === 0) {
        Swal.fire({
          icon: "info",
          title: "Data Not Found",
          text: "There is no data between this date.",
        });
        setIsClicked(false);
        setCheck(false);
      } else {
        setTabledata(result.data);
        setIsClicked(false);
        setCheck(false);
      }
      setBankdetails({
        data: [],
        FBank_Name: "",
        FAccount_No: "",
        FRecd_Amt: "",
        FCredit_Ref: "",
        FRemark: "",
      });
    } catch (err) {
      console.log(err);
      setIsClicked(false);
      setCheck(false);
    }
  };

  const bankupdate = async () => {
    const apayout = selectedrowdata.map((item) => item?.rowData?.ffin_code);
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

    console.log(selectedrowdata, "selectedrowdata");
    const ids = selectedrowdata.map((item) => {
      return item.rowData?.TRAN_ID1;
    });
    const InvoiceTypeName = selectedrowdata.map((item) => {
      return item.rowData?.InvoiceTypeName;
    });
    if (ids.length === 0) {
      toast({
        title: "Select",
        description: "Please Select the Entry",
        variant: "destructive",
      });
      return;
    }

    console.log(ids, "ids");
    console.log(services, "services");

    const incompleteService = services.find(
      (item) =>
        !item.Receipt_Amt ||
        !item.Receipt_No ||
        !item.Receipt_Date ||
        !item.Remark
    );

    if (incompleteService) {
      toast({
        title: "Incomplete Entry",
        description:
          "Please fill Receipt Amount, Receipt No, Receipt Date, and Remark for all entries",
        variant: "destructive",
      });
      return;
    }

    const invalidAccount = services.find((item) => {
      const accNo = item.Account_No?.toString().trim();
    
      // ✅ Only validate if user entered something
      if (!accNo) return false;
    
      // ✅ Validate only non-empty account numbers
      return !/^\d+$/.test(accNo) || accNo.length < 9 || accNo.length > 18;
    });
    
    if (invalidAccount) {
      toast({
        title: "Invalid Account Number",
        description:
          "Please enter a valid numeric Account Number (9–18 digits).",
        variant: "destructive",
      });
      return;
    }

    const totalReceipt = services.reduce(
      (acc, item) => acc + Number(item.Receipt_Amt || 0),
      0
    );
    const totalTDS = services.reduce(
      (acc, item) => acc + Number(item.TDS_Amt || 0),
      0
    );
    const totalGST = services.reduce(
      (acc, item) => acc + Number(item.GST_Amount || 0),
      0
    );

    const grandTotal = totalReceipt + totalTDS + totalGST;

    // Get Total_totalfin from first selected row (adjust if multiple rows)
    const totalFin = Number(selectedrowdata[0]?.rowData?.Total_totalfin || 0);

    if (grandTotal > totalFin) {
      toast({
        title: "Amount Exceeded",
        description: `The sum of Receipt Amount, TDS, and GST (${grandTotal}) exceeds Total Finance Amount (${totalFin}).`,
        variant: "destructive",
      });
      return;
    }
    const Invoice_Num = selectedrowdata[0]?.id

    const updatedServices = services.map((s) => ({
      ...s,
      Created_By: user?.name,
        
    }));

    try {
      // setIsClicked(true);
      // setCheck(true);
      await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/updatebankdetails`,
        {
          data: ids,
          InvoiceNum: Invoice_Num,
          totalFin: totalFin,
          InvoiceTypeName: InvoiceTypeName,
          services: updatedServices,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setBankdetails({
        data: [],
        FBank_Name: "",
        FAccount_No: "",
        FRecd_Amt: "",
        FCredit_Ref: "",
        FRemark: "",
        Receipt_Date: "",
        Receipt_No: "",
        Payout_TDS: "",
        payout_GST_Amt: "",
        Receipt_Image: "",
      
      });
      await data()
      setIsDialogOpen1(false)
      Swal.fire({
        icon: "success",
        title: "Updated Successfully",
        text: "",
      });

      setTabledata([]);
      setCheck(false);
      setsellectedrowdata([]);
      data();
      setIsClicked(false);
    } catch (err) {
      console.log(err);
      setCheck(false);
      setIsClicked(false);
    }
  };

  const addRow = () => {
    setServices([
      ...services,
      { Amount: null, Quantity: null, MGA_Description: null },
    ]);
  };

  // Function to remove a row
  const removeRow = (index) => {
    const newServices = services.filter((_, i) => i !== index);
    setServices(newServices);
  };

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const totalReceipt = services.reduce(
      (acc, item) => acc + Number(item.Receipt_Amt || 0),
      0
    );
    const totalTDS = services.reduce(
      (acc, item) => acc + Number(item.TDS_Amt || 0),
      0
    );
    const totalGST = services.reduce(
      (acc, item) => acc + Number(item.GST_Amount || 0),
      0
    );

    setBankdetails((prev) => ({
      ...prev,
      FRecd_Amt: totalReceipt,
      Payout_TDS: totalTDS,
      GST_Amount: totalGST,
    }));
  }, [services]);

const handleFileChange = async (event, index) => {
  const file = event.target.files[0];
  if (!file) {
    toast({
      title: "Select Image To Upload",
      variant: "destructive",
    });
    return;
  }

  try {
    const formData = new FormData();
    formData.append("Image", file);
    

    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/payout/uploadeddocument1`,
      formData,
      {
        headers: {
          compcode: user?.Comp_Code,
          name: user?.name,
        },
      }
    );

    console.log(result.data, "uploaded path");

    // Set the uploaded image path to services array
    setServices((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, Receipt_Image: result.data } : item
      )
    );

    // Swal.fire({
    //   icon: "success",
    //   title: "Image Uploaded Successfully",
    // });
  } catch (error) {
    // Swal.fire({
    //   icon: "error",
    //   title: `${error.response?.data?.Message || "Upload failed"}`,
    // });
    console.error("Upload error:", error);
  }
};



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
            setShowStates={handleShowStates}
            financerType={
              selectedrowdata.length > 0
                ? selectedrowdata[0].rowData.Financer_Type
                : ""
            }
            frompayout={"payment"}
            dataapi={data}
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
                  <span>PENDING PAYOUT</span>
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
            <div className="md:col-span-12 ">
              <div>
                <DataTable
                  columns={columns1}
                  data={tabledata}
                  onRowDoubleClick={doubleclicked}
                  selectValue="invoice_num"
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
                title="Receipt Amount"
                type="number"
                name="FRecd_Amt"
                value={bankDetails.FRecd_Amt}
                handleInputChange={handleBankChange}
                redlabel="**"
                readOnly="true"
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                handleInputChange={handleBankChange}
                name="Payout_TDS"
                type="number"
                title={"TDS Amount"}
                value={bankDetails?.Payout_TDS}
                readOnly="true"
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                handleInputChange={handleBankChange}
                name="GST_Amount"
                type="number"
                title={"GST TDS Amount"}
                value={bankDetails?.GST_Amount}
                readOnly="true"
              />
            </div>
            {/* <div className="md:col-span-2">
              <Ainput
                title="Receipt No"
                type="text"
                name="Receipt_No"
                value={bankDetails.Receipt_No}
                handleInputChange={handleBankChange}
                redlabel="**"
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                title="Receipt Date"
                type="date"
                name="Receipt_Date"
                value={bankDetails.Receipt_Date}
                handleInputChange={handleBankChange}
                redlabel="**"
                max={today}
              />
            </div>
            <div className="md:col-span-1 mt-6">
              <Button variant={"save"} onClick={bankupdate}>
                Save
              </Button>
            </div>
            <div className="md:col-span-4 mt-5"></div>
            <div className="md:col-span-2">
              <Ainput
                title="Account Number"
                type="number"
                name="FAccount_No"
                value={bankDetails.FAccount_No}
                handleInputChange={handleBankChange}
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                title="Bank Name"
                type="text"
                name="FBank_Name"
                value={bankDetails.FBank_Name}
                handleInputChange={handleBankChange}
              />
            </div>
            <div className="md:col-span-2">
              <Ainput
                title="Credit Reference"
                type="text"
                name="FCredit_Ref"
                value={bankDetails.FCredit_Ref}
                handleInputChange={handleBankChange}
              />
            </div>
            <div className="md:col-span-4">
              <Ainput
                title="Remark"
                type="text"
                name="FRemark"
                value={bankDetails.FRemark}
                handleInputChange={handleBankChange}
                redlabel="**"
              />
            </div> */}
          </div>
        </div>
      )}

      <Dialog open={isDialogOpen1} onOpenChange={setIsDialogOpen1}>
        <DialogContent className="w-11/12 items-start">
          <DialogHeader>
            <div className="flex justify-between items-center">
              <DialogTitle className="capitalize p-1 font-serif text-yellow">
                Payout Details
              </DialogTitle>
              <Button
                variant={"save"}
                onClick={bankupdate}
                className="mr-2 px-6 text-sm"
              >
                Save
              </Button>
            </div>
            <hr className="bg-body-color" />

            <DialogDescription>
              <div className="mt-4 bg-off">
                <div className="">
                  <table className="table-auto w-full text-xs shadow-signUp rounded-lg">
                    <thead className="sticky top-0 z-10 bg-white dark:bg-input text-black dark:text-white">
                      <tr>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap w-10">
                          SRNo
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          Receipt Amount <span className="text-exit">**</span>
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          TDS Amount
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          GST Amount
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          Receipt No <span className="text-exit">**</span>
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          Receipt Date <span className="text-exit">**</span>
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          Account Number
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          Bank Name
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          Credit Reference
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap">
                          Remark <span className="text-exit">**</span>
                        </th>
                        <th className="py-3 border-t border-b border-body-color px-2 text-start whitespace-nowrap text-ellipsis w-72">
  Upload Image
</th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap w-32"></th>
                        <th className="py-3 border-t border-b border-body-color px-4 text-start whitespace-nowrap w-32"></th>
                      </tr>
                    </thead>

                    <tbody>
                      {services.length === 0 && (
                        <tr>
                          <td colSpan="8" className="text-center m-2">
                            <Button
                              type="button"
                              onClick={addRow}
                              variant={"update"}
                            >
                              Add New Row
                            </Button>
                          </td>
                        </tr>
                      )}

                      {services.map((service, index) => (
                        <tr
                          key={index}
                          className="border-t border-b border-body-color"
                        >
                          <td className="py-2 px-1">
                            <input
                              type="number"
                              step="0.01"
                              name="UTD"
                              value={index + 1}
                              disabled
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-14 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>

                          <td className="py-2 px-1">
                            <input
                              type="number"
                              name="Receipt_Amt"
                              value={service.Receipt_Amt}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>

                          <td className="py-2 px-1">
                            <input
                              type="number"
                              name="TDS_Amt"
                              value={service.TDS_Amt}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>

                          <td className="py-2 px-1">
                            <input
                              type="number"
                              name="GST_Amount"
                              value={service.GST_Amount}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>
                          <td className="py-2 px-1">
                            <input
                              type="text"
                              name="Receipt_No"
                              value={service.Receipt_No}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-52 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>
                          <td className="py-2 px-1">
                            <input
                              type="date"
                              name="Receipt_Date"
                              value={service.Receipt_Date}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-full rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                              max={today}
                            />
                          </td>
                          <td className="py-2 px-1">
                            <input
                              type="number"
                              name="Account_No"
                              value={service.Account_No}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-52 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>
                          <td className="py-2 px-1">
                            <input
                              type="text"
                              name="Bank_Name"
                              value={service.Bank_Name}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-60 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>
                          <td className="py-2 px-1">
                            <input
                              type="text"
                              name="Credit_Ref"
                              value={service.Credit_Ref}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-56 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>
                          <td className="py-2 px-1">
                            <input
                              type="text"
                              name="Remark"
                              value={service.Remark}
                              onChange={(e) => handleChange(index, e)}
                              className="flex h-9 w-96 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-300"
                            />
                          </td>
                  <td className="py-2 px-1">
  <input
    type="file"
    accept="image/*,application/pdf"
    onChange={(e) => handleFileChange(e, index)}
    className="flex h-9 w-96 rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm"
  />
  {service.Receipt_Image && (
    <div className="mt-1">
      <a
        href={`https://erp.autovyn.com/backend/fetch?filePath=${service.Receipt_Image}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline hover:text-blue-800"
      >
        View  File
      </a>
    </div>
  )}
</td>



                          <td className="py-2">
                            <Button
                              type="button"
                              onClick={addRow}
                              variant={"update"}
                              className="w-32 mr-1"
                            >
                              Add Row
                            </Button>
                          </td>

                          <td className="py-2">
                            <Button
                              type="button"
                              onClick={() => removeRow(index)}
                              variant={"print"}
                              className="w-32"
                            >
                              Remove
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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

export default Payoutpaymentpanding;
