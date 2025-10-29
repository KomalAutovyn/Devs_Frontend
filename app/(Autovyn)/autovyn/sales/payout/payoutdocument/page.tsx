"use client";
import React, { useEffect, useRef, useState } from "react";
import Ainput from "@/components/atoms/Input";
import SelectSearch from "@/components/atoms/Select";
import DataTable from "./_approverTable";
import Financeform from "../_finance";
import axios from "axios";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useFormData } from "../Context/FormDataContext";
import Swal from "sweetalert2";
import { Button } from "@/components/ui/button";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import FileViewer from "@/components/atoms/Fileviewer";
import { useToast } from "@/components/ui/use-toast";
import { ImCross } from "react-icons/im";
import Fselect from "@/components/atoms/Fselect";
import { FcCheckmark } from "react-icons/fc";
import { useReactToPrint } from "react-to-print";
import Printpage from "../PurchasePrint1";
import FselectMulti from "@/components/atoms/Fselectmulti";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import HashloaderComponent from "@/components/Templates/hashloader";
import { useDateRange } from "@/app/hooks/use-date-range";
import AinputDate from "@/components/atoms/dateInput";
import { FaTag } from "react-icons/fa";

const Payoutpendingdata = () => {
  const columns1 = [
    { Header: "SrNo.", accessor: "TRAN_ID" },
    { Header: "Model", accessor: "Model_Group" },
    { Header: "Invoice", accessor: "DMS_Inv" },
    {
      Header: "Date",
      accessor: "INV_Date",
      Cell: ({ value }) => {
        const date = new Date(value); // Handle different formats
        const formattedDate = `${("0" + date.getDate()).slice(-2)}-${(
          "0" +
          (date.getMonth() + 1)
        ).slice(-2)}-${date.getFullYear()}`;
        return formattedDate;
      },
    },
    // { Header: "Do No.", accessor: "Fin_Dono" },
    { Header: "Customer Name", accessor: "Ledg_Name" },
    // { Header: "Customer Id.", accessor: "Cust_Id" },

    // { Header: "Chassis", accessor: "Chas_No" },
    { Header: "Financier", accessor: "Financer_name" },
    { Header: "Financier Branch", accessor: "fin_branch" },
    { Header: "Dealer Location", accessor: "branch" },

    {
      Header: "Inv Copy",
      accessor: "vechical_invoice",
      align: "center",
      Cell: ({ value }) => {
        if (value) {
          return (
            <FcCheckmark
              title={"vehicle invoice"}
              style={{
                fontSize: "20px",
                fontWeight: "bold",
              }}
              className="text-center"
            />
          );
        } else {
          return (
            <ImCross
              size={10}
              className="text-center"
              style={{ color: "red" }}
              title="NO Image"
            />
          );
        }
      },
      exportValue: (value) => (value ? "Yes" : "No"),
    },
    {
      Header: "Ins Copy",
      accessor: "insurance_policy",
      align: "center",
      Cell: ({ value }) => {
        if (value) {
          return (
            <FcCheckmark
              title={"vehicle invoice"}
              style={{
                fontSize: "28px",
                fontWeight: "bold",
              }}
              className="text-center"
            />
          );
        } else {
          return (
            <ImCross
              size={10}
              className="text-center"
              style={{ color: "red" }}
              title="NO Image"
            />
          );
        }
      },
      exportValue: (value) => (value ? "Yes" : "No"),
    },
    // {
    //   Header: "Rto Copy",
    //   accessor: "Rto_Copy",
    //   align: "center",
    //   Cell: ({ value }) => {
    //     if (value) {
    //       return (
    //         <FcCheckmark
    //           title={"Rto Copy"}
    //           style={{
    //             fontSize: "28px",
    //             fontWeight: "bold",
    //           }}
    //           className="text-center"
    //         />
    //       );
    //     } else {
    //       return (
    //         <ImCross
    //           size={10}
    //           className="text-center"
    //           style={{ color: "red" }}
    //           title="NO Image"
    //         />
    //       );
    //     }
    //   },
    //   exportValue: (value) => (value ? "Yes" : "No"),
    // },
    {
      Header: "Mail Send Date",
      accessor: "Emaildate",
      Cell: ({ value }) => {
        if (value) {
          const date = new Date(value);
    
          const formattedDate = `${("0" + date.getUTCDate()).slice(-2)}-${(
            "0" + (date.getUTCMonth() + 1)
          ).slice(-2)}-${date.getUTCFullYear()} ${("0" + date.getUTCHours()).slice(
            -2
          )}:${("0" + date.getUTCMinutes()).slice(-2)}`;
    
          return formattedDate;
        } else return "";
      },
    }
  ];
  const { toast } = useToast();
  const { formData, setFormData } = useFormData();
  const user = useCurrentUser();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [check, setCheck] = useState(true);
  const [selectedrowdata, setsellectedrowdata] = useState([]);
  const [remark, setRemark] = useState(null);
  const [cc, setCc] = useState(null);
  const [subject, setsubject] = useState(null);
  const [year, setyear] = useState(null);
  const [financer, setfinancer] = useState(null);
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [compLogo, setCompLogo] = useState(null);
  const [MarutiLogo, setMarutiLogo] = useState(null);

  useEffect(() => {
    fetchCompLogoAndMarutiLogo();
  }, []);

  const fetchCompLogoAndMarutiLogo = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/getMarutiLogoAndCompLogo`,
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
      console.log(result, "fetchCompLogoAndMarutiLogo");
      setCompLogo(result.data.complogo);
      setMarutiLogo(result.data.MarutilogoImg);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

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
  // Function to get the start date of the current financial year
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
    Image: null,
  });
  const [rowdata, setRowdata] = useState({});
  const [tabledata, setTabledata] = useState([]);
  const handleDateChange = (name: any, value: any) => {
    setDates((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const doubleclicked = async (row) => {
    console.log(row, "row");
    setRowdata(row);
    setIsDialogOpen(true);
  };
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setDates((prevData) => ({
      ...prevData,
      Image: file,
    }));
  };
  const updatedata = async (Image_Index) => {
    if (!dates.Image) {
      return;
    }
    try {
      const formdata1 = new FormData();
      formdata1.append("UTD", rowdata.TRAN_ID);
      formdata1.append("EMPCODE", user?.EMPCODE);
      formdata1.append("Image", dates.Image);
      formdata1.append("Image_Index", Image_Index);
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/UploadImages`,
        formdata1,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      setDates((prevData) => ({
        ...prevData,
        Image: null,
      }));

      if (Image_Index == 1) {
        setRowdata((prev) => ({
          ...prev,
          vechical_invoice: result.data,
        }));
      } else if (Image_Index == 2) {
        setRowdata((prev) => ({
          ...prev,
          insurance_policy: result.data,
        }));
      } else if (Image_Index == 3) {
        setRowdata((prev) => ({
          ...prev,
          Rto_Copy: result.data,
        }));
      }
      toast({
        title: "Image Uploaded Successfully",
        variant: "default",
      });
      document.getElementById("imageInput").value = "";
    } catch (error) {
      console.error("Error Uploading :", error);
      document.getElementById("imageInput").value = "";
    }
  };

  const data = async () => {
    if (dates.ffin_code == "") {
      Swal.fire({
        icon: "info",
        title: "Select Financer ",
        text: " ...",
      });
    } else {
      setTabledata([]);
      const loc = dates.branch?.map((Item) => Item.value);
      try {
        setIsClicked(true);
        const loc = dates.branch?.map((Item) => Item.value);
        const result = await axios.post(
          `${process.env.NEXT_PUBLIC_URL}/payout/viewpayoutdocument`,
          {
            Created_by: user?.name,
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

        console.log(result.data,'result.data')
        if (result.data.length === 0) {
          Swal.fire({
            icon: "info",
            title: "Data Not Found",
            text: "There is no data between this date.",
          });
        } else {
          setTabledata(result.data);
        }
        setIsClicked(false);
      } catch (err) {
        console.log(err);
        setIsClicked(false);
      }
    }
  };
  useEffect(() => {
    if (dates.ffin_code) {
      data();
    }
    if (!isDialogOpen) {
      setCheck(false);
    }
  }, [isDialogOpen]);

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
      console.log(response, "res");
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

  const approver = async () => {
   console.log(selectedrowdata,'selectedrowdata')
   const isinvoice = selectedrowdata.filter(
     (item) => item.rowData.vechical_invoice == null
     );
     console.log(isinvoice.length,'isinvoice.length')
    if (isinvoice.length > 0) {
      Swal.fire({
        icon: "info",
        title: `Invoice Copy`,
        text: "Please Upload Vehicle Invoice Copy",
      });
      return;
    }
     const insurance_policy = selectedrowdata.filter(
    (item) => item.rowData.insurance_policy === null
  );
  if (insurance_policy.length > 0) {
    Swal.fire({
      icon: "info",
      title: `Insurance Missing`,
      text: "Please Upload Insurance Policy Copy",
    });
    return;
  }


  //    const rto_copy = selectedrowdata.filter(
  //   (item) => item.rowData.Rto_Copy === null
  // );
  // if (rto_copy.length > 0) {
  //   Swal.fire({
  //     icon: "info",
  //     title: `RTO Copy Missing`,
  //     text: "Please Upload RTO Copy",
  //   });
  //   return;
  // }
    if (remark == "" || remark == null) {
      Swal.fire({
        icon: "info",
        title: `Enter Email ID`,
        text: "Please Enter Email ID",
      });
      return;
    }
    if (subject == "" || subject == null) {
      Swal.fire({
        icon: "info",
        title: `Enter Month`,
        text: "Please Enter Month For The Email Subject",
      });
      return;
    }
    if (year == "" || year == null) {
      Swal.fire({
        icon: "info",
        title: `Enter Year`,
        text: "Please Enter Year For The Email Subject",
      });
      return;
    }
    if (year == "" || year == null) {
      Swal.fire({
        icon: "info",
        title: `Enter Financer`,
        text: "Please Enter Financer For The Email Subject",
      });
      return;
    }
    if (selectedrowdata.length > 15) {
      Swal.fire({
        icon: "info",
        title: `15`,
        text: "Cannot Send More Then 15 On Email",
      });
      return;
    }
    setCheck(true);
    const financername = formData.Financer.filter(
      (item) => item.value == financer
    );
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/sendemail`,
        {
          tran_id: selectedrowdata,
          Remark: remark,
          cc: cc,
          subject: subject,
          year: year,
          financer: financername[0].label,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      Swal.fire({
        icon: "success",
        title: `Email`,
        text: "Email Send  Successfully",
      });
      setsellectedrowdata([]);
      setCheck(false);
      setRemark(null);
      await data();
    } catch (err) {
      toast({
        title: `${err.response.data.Message}`,
        variant: "destructive",
      });
      setsellectedrowdata([]);
      setCheck(false);
      setRemark(null);
    }
  };
  const handleRemark = (name, value) => {
    setRemark(value);
  };
  const handlecc = (name, value) => {
    setCc(value);
  };
  const handleyear = (name, value) => {
    setyear(value);
  };
  const handlesubject = (name, value) => {
    setsubject(value);
  };
  const handlefinancer = (name, value) => {
    setfinancer(value);
  };
  const [BranchData, setBranchData] = useState({});
  const [MstData, setMstData] = useState({});
  const [BankDeta, setBankDeta] = useState({});
  const [Qr, setQr] = useState({});
  const [customerName, setCustomerName] = useState(null);
  const Print_api = async (UTD) => {
    setIsReadyToPrint(false);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/payout/EntryPrint`,
        {
          UTD: UTD,
          multi_loc: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );
      setBranchData(result.data.BranchData);
      setMstData(result.data.PrintData);
      setBankDeta(result.data.bankDetails);
      setQr(result.data.qr);
      setIsReadyToPrint(true);
      setCustomerName(result.data.PrintData.Ledger_Name || null);
    } catch (error) {
      console.error("Error fetching sequence number:", error);
      setIsReadyToPrint(false);
    }
  };
  const componentRef = useRef();
  const printpage = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: customerName,
  });
  useEffect(() => {
    if (isReadyToPrint) {
      printpage(); // Call print when data is ready
      setIsReadyToPrint(false); // Reset the flag
    }
  }, [isReadyToPrint, printpage]);
  return (
    <div>
      <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark px-3 py-2">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 px-1 font-semibold text-base lg:text-xl text-pretty uppercase">
              <FaTag size={20} className="" />
              <span>PAYOUT DOCUMENT UPLOAD </span>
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
              selectValue="TRAN_ID"
              check={check}
              setsellectedrowdata={setsellectedrowdata}
              height="400px"
              texta="Send Email"
              handleapprove={approver}
              remark={remark}
              handleRemark={handleRemark}
              cc={cc}
              handlecc={handlecc}
              status={2}
              handlesubject={handlesubject}
              subject={subject}
              handleyear={handleyear}
              year={year}
              Financeroption={formData.Financer}
              handlefinancer={handlefinancer}
              financer={financer}
            />
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent
          className="w-full dark:bg-primaryop bg-off max-w-screen-lg xs:h-[550px]"
          style={{ overflow: "hidden" }}
        >
          <DialogHeader>
            <DialogTitle className="flex gap-x-6 uppercase">
              <div className="mt-2">{rowdata?.Ledg_Name} ' s Details</div>
              <Button
                variant={"print"}
                onClick={() => Print_api(rowdata.TRAN_ID)}
                size={"sm"}
              >
                Print Invoice
              </Button>
            </DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-12 h-full text-xs lg:text-sm  items-start">
                <div className="col-span-12 flex gap-x-2">
                  <div className="grid grid-cols-12 gap-2">
                    <div className="col-span-12 h-full  lg:col-span-4  p-1 gap-2  border rounded border-body-color">
                      <div className="">
                        <label className="flex  uppercase  text-[20px] font-bold mt-1">
                          Upload Vehicle Invoice
                        </label>
                        <input
                          type="file"
                          id="imageInput"
                          title="upload image"
                          name="uploadDoc"
                          accept="application/pdf"
                          onChange={(event) => handleFileChange(event)}
                          className="flex  h-8 w-fit mt-2  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                      <Button
                        variant={"update"}
                        onClick={() => updatedata(1)}
                        className={`text-xs w-full mt-2`}
                        size={"sm"}
                      >
                        Upload Invoice
                      </Button>
                      <div className="items-center text-center justify-center mt-2 ">
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${rowdata?.vechical_invoice}`}
                          celldata={""}
                        />
                      </div>
                    </div>
                    <div className="col-span-12 h-full  lg:col-span-4  p-1 gap-2 border rounded border-body-color">
                      <div className="">
                        <label className="flex   uppercase  text-[20px] font-bold mt-1">
                          Upload Insurance Policy
                        </label>
                        <input
                          type="file"
                          id="imageInput"
                          title="upload image"
                          accept="application/pdf"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event)}
                          className="flex  h-8 w-full mt-2  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                      <Button
                        variant={"update"}
                        onClick={() => updatedata(2)}
                        className={`text-xs mt-2 w-full`}
                        size={"sm"}
                      >
                        Upload policy
                      </Button>
                      <FileViewer
                        fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${rowdata?.insurance_policy}`}
                        celldata={""}
                      />
                    </div>
                    {/* <div className="col-span-12 h-full lg:col-span-4  p-1 gap-x-2 border rounded border-body-color">
                      <div className="">
                        <label className="flex   uppercase  text-[20px] font-bold mt-1">
                          Upload Rto Copy
                        </label>
                        <input
                          type="file"
                          id="imageInput"
                          title="upload image"
                          accept="application/pdf"
                          name="uploadDoc"
                          onChange={(event) => handleFileChange(event)}
                          className="flex  h-8 w-full mt-2  rounded-md dark:bg-input bg-white px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                        />
                      </div>
                      <Button
                        variant={"update"}
                        onClick={() => updatedata(3)}
                        className={`text-xs mt-2 w-full`}
                        size={"sm"}
                      >
                        Upload Rto
                      </Button>
                      <div className="items-center text-center justify-center mt-2">
                        <FileViewer
                          fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${rowdata?.Rto_Copy}`}
                          celldata={""}
                        />
                      </div>
                    </div> */}
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
      <div className="hidden print:block" ref={componentRef}>
        <Printpage
          MstData={MstData}
          BranchData={BranchData}
          BankDeta={BankDeta}
          Qr={Qr}
          MarutiLogo={MarutiLogo}
          compLogo={compLogo}
        ></Printpage>
      </div>
      <HashloaderComponent isLoading={isClicked} />
    </div>
  );
};

export default Payoutpendingdata;
