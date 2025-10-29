"use client";
import Einput from "@/components/atoms/Einput";
import { useFormData1 } from "./Context/FormDataContext";
import { useFormData } from "../Context/FormDataContext";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import Image from "next/image";
import { toast } from "@/components/ui/use-toast";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import axios from "axios";
import FileViewer from "@/components/atoms/Fileviewer";
import Ainput from "@/components/atoms/Input";
import TableComponent from "@/components/atoms/DynamicTable";
import HashloaderComponent from "@/components/Templates/hashloader";
import Swal from "sweetalert2";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog2";
import DataTable from "@/components/Templates/reactTable";
import Eselect from "@/components/atoms/Eselect";

function showSideAlert(message: any, type: any) {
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

export default function Booking({ paymentMode, disableFields, refresh }) {
  const { formData1, setFormData1 } = useFormData1();
  const [isLoading, setIsLoading] = useState(false);
  const { formData, setFormData } = useFormData();
  const [DisbaledGenerateBook, setDisbaledGenerateBook] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [Financier, setFinancier] = useState([]);
  const user = useCurrentUser();
  interface ReceiptItem {
    SNo: string;
    Export_Type: string;
    Date: string;
    Mode_Of_Payment: string;
    Status: string;
    Book_Amt: string;
    Loc_Code: string;
    ServerId: string;
  }

  function getCurrentDate(monthsBack = 0) {
    const today = new Date();
    today.setMonth(today.getMonth() - monthsBack);
    const year = today.getFullYear();
    let month: number | string = today.getMonth() + 1;
    let day: number | string = today.getDate();
    if (month < 10) {
      month = "0" + month;
    }
    if (day < 10) {
      day = "0" + day;
    }
    return `${year}-${month}-${day}`;
  }

  const handleFileChange = async (event: any, arrayKey: any) => {
    const file = event.target.files[0];
    if (file) {
      await updateDataImage(file, arrayKey);
    }
  };
  const updateDataImage = async (file: any, arrayKey: any) => {
    if (!file) {
      toast({
        title: "Select Image To Upload",
        variant: "destructive",
      });
      return;
    }

    try {
      const formData2 = new FormData();
      formData2.append("name", user?.name);
      formData2.append("Booking", file);

      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/uploadedImage`,
        formData2,
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
            token: user?.email,
          },
        }
      );

      console.log(result.data, "result");

      setFormData1((prevData) => ({
        ...prevData,
        book_attachment: result.data,
      }));

      toast({
        title: `Document Uploaded Successfully`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: `${error.response?.data.Message || "Upload failed"}`,
        variant: "destructive",
      });
      console.error("Error uploading image:", error);
    }
  };

  const handleInputChange = (name, value) => {
    setFormData1((prevRow) => ({
      ...prevRow,
      [name]: value,
    }));

    // if (name === "DO_REC_AMT") {
    //   const matchedItem = tableData.find(
    //     (item) => parseFloat(item.Book_Amt) === parseFloat(value)
    //   );

    //   if (matchedItem) {
    //     // If match found, set the corresponding Acnt_Date
    //     setFormData1((prev: any) => ({
    //       ...prev,
    //       DO_REC_DATE: matchedItem.Date, // Set date
    //     }));
    //   } else {
    //     // If no match, clear the DO_REC_DATE
    //     setFormData1((prev: any) => ({
    //       ...prev,
    //       DO_REC_DATE: "", // Clear date
    //     }));
    //   }
    // }
  };

  const [tableData, setTableData] = useState<ReceiptItem[]>(() => {
    if (
      Array.isArray(formData1.BookingReceipts) &&
      formData1.BookingReceipts.length > 0
    ) {
      return formData1.BookingReceipts.map((item, index) => ({
        SNo: item.SNo || (index + 1).toString(),
        Export_Type: item.Export_Type || "1",
        Date: item.Date || "",
        Mode_Of_Payment: item.Mode_Of_Payment || "",
        Status: item.Status || "",
        Book_Amt: item.Book_Amt || "",
        Loc_Code: item.Loc_Code || user?.branch || "1",
        ServerId: item.ServerId || "1",
      }));
    }
    return [createNewRow(1)];
  });

  // Function to create a new row with all required fields
  function createNewRow(index: number): ReceiptItem {
    return {
      SNo: index.toString(),
      Export_Type: "1",
      Date: "",
      Mode_Of_Payment: "",
      Status: "",
      Book_Amt: "",
      Loc_Code: user?.branch || "1",
      ServerId: "1",
    };
  }

  // Update context whenever table data changes

  useEffect(() => {
    setFormData1((prev) => ({
      ...prev,
      BookingReceipts: tableData,
    }));
  }, [tableData]);

  const columnsHeader = [
    "Date",
    "Mode Of Payment",
    "Receipt Amount",
    "CHEQUE Number",
    "Payment Status",
  ];
  const columnsApiData = [
    "Date",
    "Mode_Of_Payment",
    "Book_Amt",
    "Chq_No",
    "Status",
  ];

  const constraints = {
    Date: { type: "DATE", required: true, max: 50, disabled: true },
    Mode_Of_Payment: { type: "TEXT", required: true, disabled: true },
    Book_Amt: { type: "TEXT", required: true, disabled: true },
    Chq_No: { type: "TEXT", required: true, disabled: true },
    Status: { type: "TEXT", required: true, disabled: true },
  };

  const [totalAmount, setTotalAmount] = useState(0);
  const [PartRate, setPartRate] = useState([]);
  useEffect(() => {
    const sum = tableData.reduce((acc, row) => {
      if (row.Status === "Success") {
        const Book_Amt = parseFloat(row.Book_Amt) || 0;
        return acc + Book_Amt;
      }
      return acc;
    }, 0);

    // update formData1.Book_Amt directly
    setFormData1((prev) => ({
      ...prev,
      Book_Amt: sum,
    }));
    setTotalAmount(sum);
  }, [tableData]);

  useEffect(() => {
    BookingNumber();
  }, []);
  const BookingNumber = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/bookingAutoGenrateId`,
        { Loc_code: user?.branch },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );
      console.log(result, "resultkkkkkk");
      setFormData1((prevData) => ({
        ...prevData,
        Book_No: result.data.bookingId,
      }));
    } catch (error) {
      console.error("Error", error);
    }
  };
  const ViewBookingReceiptDataApi = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/ViewBookingReceipt`,
        {
          Ledg_Code: formData1?.Ledg_Code || "",
          Loc_Code: user?.loc_Code || user?.branch || "",
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      console.log(result.data, "result.data");
      const apiData = result.data.result || [];

      // Map API data to match table format
      const transformedData = apiData.map((item, index) => ({
        SNo: (index + 1).toString(),
        Export_Type: "1", // default or from API if available
        Date: item.Acnt_Date?.split("T")[0] || "", // Format ISO string
        Mode_Of_Payment: item.mode_of_payment || "",
        Status: item.Status || "",
        Chq_No: item.Chq_No?.toString() || "",
        Book_Amt: item.Post_Amt?.toString() || "",
        Loc_Code: user?.branch || "1",
        ServerId: "1",
      }));

      setTableData(transformedData);
    } catch (error) {
      console.error("Error", error);
    }
  };

  const isValidExpDelDate = (dateStr: string | undefined | null) => {
    if (!dateStr) return false;

    const inputDate = new Date(dateStr);
    if (isNaN(inputDate.getTime())) return false; // invalid date

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    inputDate.setHours(0, 0, 0, 0);

    return inputDate >= today;
  };

  useEffect(() => {
    ViewBookingReceiptDataApi();
  }, [formData1?.Ledg_Code]);

  const updatedata = async () => {
    console.log(formData1, "komalnuwaaall");
    if (formData1?.Mob_Ver !== "1") {
      showSideAlert("Please  Verifiy Mobile Number", "warning");
      setIsLoading(false);
      return;
    }
    if (!isValidExpDelDate(formData1.Exp_Del_Date)) {
      showSideAlert(
        "Please select today's date or a future date. in (Exp.Delv. Date)",
        "warning"
      );
      setIsLoading(false);
      return;
    }

    if (!formData1.Ledg_Code) {
      showSideAlert("Please Select Autovyn Cust ID.", "warning");
      setIsLoading(false);
      return;
    }
    if (!formData1.Book_No) {
      showSideAlert("Please Booking Number.", "warning");
      setIsLoading(false);
      return;
    }
    if (!formData1.Pan_No || formData1.IS_PAN !== "1") {
      showSideAlert(
        "Please verify the PAN Number before proceeding.",
        "warning"
      );
      setIsLoading(false);
      return;
    }
    if (!formData1.Aadhar_No || formData1.IS_AADHAR !== "1") {
      showSideAlert(
        "Please verify the Aadhaar Number before proceeding.",
        "warning"
      );
      setIsLoading(false);
      return;
    }
    if (!formData1.Book_Date) {
      showSideAlert("Please Enter Booking Date.", "warning");
      setIsLoading(false);
      return;
    }
    if (!formData1.Book_Rem) {
      showSideAlert("Please Enter Remark.", "warning");
      setIsLoading(false);
      return;
    }
    if (!Number(formData1.Book_Amt)) {
      showSideAlert("Please enter a valid Booking Amount.", "warning");
      setIsLoading(false);
      return;
    }
    const bookingDate = new Date(formData1?.Book_Date);
    const leadDate = new Date(formData1?.INV_Date);

    if (bookingDate < leadDate) {
      showSideAlert(
        "Booking date cannot be earlier than Lead Date.",
        "warning"
      );
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/updateenquiryforbooking`,
        {
          Tran_Id: formData1?.tran_id,
          Enq_Id: formData1?.Enq_id,
          Booking_Date: formData1?.Book_Date,
          Book_Rem: formData1?.Book_Rem,
          Book_No: formData1?.Book_No,
          Ledg_Code: formData1?.Ledg_Code,
          Pan_No: formData1?.Pan_No,
          BookReceipts: formData1?.BookingReceipts,
          book_attachment: formData1?.book_attachment,
          Book_Amt: formData1?.Book_Amt,
          Exp_Del_Date: formData1?.Exp_Del_Date,
          loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );
      console.log(result, "resultresultresultresult");
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Booking Generated successfully.",
      }).then(() => {
        refresh(); // 🔁 call the refresh function passed from parent
      });
      setDisbaledGenerateBook(true);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const ledgdata = async () => {
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/ViewAllledgData`,
        {
          Pan_No: formData1?.Pan_No || "",
          Ph1: formData1?.Ph1 || "",
          Ledg_Name: formData1?.Ledg_Name || "",
          Loc_Code: user?.loc_Code || user?.branch || "",
        },
        {
          headers: { compcode: user?.Comp_Code },
        }
      );

      const { Status, Message, Result } = result.data;

      const { PanData, LedgNamedata } = Result || {};

      if (Status === "false") {
        toast({
          title: Message || "No Ledger Found",
          variant: "destructive",
        });
        setIsDialogOpen(false);
        return;
      }

      if (PanData && PanData.length > 0) {
        setPartRate(PanData);
        setIsDialogOpen(true);
      } else if (LedgNamedata && LedgNamedata.length > 0) {
        setPartRate(LedgNamedata);
        setIsDialogOpen(true);
      } else {
        setIsDialogOpen(false);
      }

      console.log(result.data, "result.data");
    } catch (error) {
      console.error("Error", error);
    }
  };

  const handleRate = (Rate) => {
    const branch = user?.branch;
    console.log(branch, "branch");
    console.log(Rate.Loc_code, "branch");
    if (Rate.Loc_code == branch) {
      setFormData1((prev) => ({
        ...prev,
        Ledg_Code: Rate.Ledg_Code,
        Book_Date: getCurrentDate(),
      }));
      setIsDialogOpen(false);
    } else {
      // Optional: show a warning if Loc_Code is not 1
      toast({
        title: `Only Login Branch Data can be selected`,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    Dropdown();
  }, []);

  const Dropdown = async () => {
    // setIsLoading(true);
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/dropdown`,
        {
          loc_code: user?.branch,
        },
        {
          headers: { compcode: user?.Comp_Code, name: user?.name },
        }
      );

      console.log(result, "dropdown");

      setFinancier(result.data.data.financer);
    } catch (error) {
      console.error("Error", error);
    } finally {
      // setIsLoading(false);
    }
  };

  const updateDetails = async () => {
    console.log(formData1, "formdata");
    if (!formData1.DO_DATE || !formData1.DO_NUMBER || !formData1.DO_AMOUNT) {
      toast({
        title: "Please fill in all DO fields before submitting.",
        variant: "destructive",
      });
      return;
    }
    try {
      const result = await axios.post(
        `${process.env.NEXT_PUBLIC_URL}/quotation/updateDetails`,
        {
          Tran_Id: formData1?.tran_id,
          Do_Number: formData1?.DO_NUMBER,
          Do_Amount: formData1?.DO_AMOUNT,
          Do_Date: formData1?.DO_DATE,
          Do_Rec_Amt: formData1?.DO_REC_AMT,
          Do_Rec_Date: formData1?.DO_REC_DATE,
          Loc_code: user?.branch,
        },
        {
          headers: {
            compcode: user?.Comp_Code,
            name: user?.name,
          },
        }
      );

      console.log(result.data, "updateDetails response");

      if (result.data.Status === "true") {
        toast({
          title: `Details Updated Successfully`,
          variant: "default",
        });
        console.log("Update successful");
      }
    } catch (error) {
      console.error("Error", error);
    }
  };

  useEffect(() => {
    console.log(tableData, "tableData");

    let matchedRow;

    const sum = tableData.reduce((acc, row) => {
      if (row.Status === "Success") {
        const rowAmount = parseFloat(row.Book_Amt) || 0;
        if (rowAmount === Number(formData1.DO_REC_AMT)) {
          matchedRow = row;
        }
        return acc + rowAmount;
      }
      return acc;
    }, 0);

    // Update DO_DATE if matching amount found
    if (matchedRow) {
      setFormData1((prev) => ({
        ...prev,
        DO_REC_DATE: matchedRow.Date,
        DO_REC_AMT: matchedRow.Book_Amt,
      }));
    }
  }, [tableData, formData1.DO_REC_AMT]);

  return (
    <div>
      {formData1?.Enq_id && (
        <div className="w-full mt-1 p-0 shadow rounded-md dark:bg-primary dark:bg-opacity-10">
          <div className="rounded-t bg-white dark:bg-dark px-6 py-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="px-1 flex font-semibold text-base lg:text-xl text-pretty uppercase">
                Booking Details
              </div>
              <div>
                {formData.flag && (
                  <Button
                    variant={"update"}
                    onClick={updatedata}
                    disabled={
                      DisbaledGenerateBook ||
                      disableFields ||
                      formData1.Enq_Stat == "6" ||
                      formData1.Enq_Stat == "1" ||
                      formData1.Enq_Stat == "2" ||
                      formData1.Enq_Stat == "5" ||
                      formData1.Enq_Stat == "4" ||
                      formData1.Enq_Stat == "7"
                    }
                  >
                    Generate Booking
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 p-2">
            <div className="col-span-12 md:col-span-12">
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-12 md:col-span-1 sm:col-span-12">
                  <Ainput
                    title="Booking Number"
                    type="text"
                    name="Book_No"
                    value={formData1.Book_No}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="col-span-12  md:col-span-1 sm:col-span-12">
                  <Ainput
                    title="Autovyn Ledger Code"
                    type="text"
                    name="Ledg_Code"
                    value={formData1.Ledg_Code}
                    handleInputChange={handleInputChange}
                    disabled
                    redlabel="*"
                  />
                </div>
                <div className="col-span-12  md:col-span-1 sm:col-span-12">
                  <Button
                    variant={"save"}
                    className="mt-6 w-full"
                    onClick={ledgdata}
                    disabled={
                      DisbaledGenerateBook ||
                      disableFields ||
                      formData1.Enq_Stat == "6"
                    }
                  >
                    SHOW
                  </Button>
                </div>
                <div className="col-span-12  md:col-span-2 sm:col-span-12">
                  <Ainput
                    title="Customer Pan No"
                    type="text"
                    name="Pan_No"
                    value={formData1.Pan_No}
                    handleInputChange={handleInputChange}
                    disabled
                  />
                </div>

                <div className="col-span-12 md:col-span-1 sm:col-span-12">
                  <Ainput
                    title="Booking Date"
                    type="date"
                    name="Book_Date"
                    value={formData1.Book_Date}
                    handleInputChange={handleInputChange}
                    disabled={
                      formData1.Enq_Stat == "2" ||
                      formData1.Enq_Stat == "5" ||
                      formData1.Enq_Stat == "6" ||
                      formData1.Enq_Stat == "4" ||
                      formData1.Enq_Stat == "1" ||
                      formData1.Enq_Stat == "7" ||
                      disableFields
                    }
                    redlabel="*"
                  />
                </div>

                <div className="col-span-12 md:col-span-1 sm:col-span-12">
                  <Ainput
                    title="Booking Amount"
                    type="number"
                    name="Book_Amt"
                    value={formData1.Book_Amt?.toFixed(2)}
                    className="text-right"
                    handleInputChange={handleInputChange}
                    disabled
                    redlabel="*"
                  />
                </div>

                <div className="col-span-12  md:col-span-5  sm:col-span-12">
                  <Ainput
                    title="Remark"
                    type="text"
                    name="Book_Rem"
                    value={formData1.Book_Rem}
                    handleInputChange={handleInputChange}
                    disabled={
                      formData1.Enq_Stat == "2" ||
                      formData1.Enq_Stat == "5" ||
                      formData1.Enq_Stat == "6" ||
                      formData1.Enq_Stat == "4" ||
                      formData1.Enq_Stat == "1" ||
                      formData1.Enq_Stat == "7" ||
                      disableFields
                    }
                    redlabel="*"
                  />
                </div>

                {/* <div className="col-span-12 sm-col-span-6 md:col-span-12">

                                <p className="uppercase text-sm font-bold">Receipt Details</p>
                                <TableComponent
                                    AddBtn={true}
                                    columnsShow={columnsHeader}
                                    columns={columnsApiData}
                                    tableData={tableData}
                                    setTableData={setTableData}
                                    constraints={constraints}
                                    DropDownOp={{ Mode_Of_Payment: paymentMode }}
                                    setTableData={(newData) => {
                                        // Ensure all rows maintain the complete structure
                                        const completeData = newData.map((row, index) => ({
                                            SNo: row.SNo || (index + 1).toString(),
                                            Export_Type: row.Export_Type || "1",
                                            Date: row.Date || "",
                                            Mode_Of_Payment: row.Mode_Of_Payment || "",
                                            Book_Amt: row.Book_Amt || "",
                                            Loc_Code: row.Loc_Code || 1,
                                            ServerId: row.ServerId || "1",
                                            ...row
                                        }));
                                        setTableData(completeData);
                                    }}
                                    disabled={formData1.Enq_Stat == "2" || formData1.Enq_Stat == "5"}
                                />

                            </div>
                            <div className="col-span-12 sm:col-span-6 md:col-span-12">
                                <div className="flex justify-center items-center p-2 bg-gray-100 dark:bg-gray-700 rounded">
                                    <p className="font-medium">Sum Of Booking Amount:- </p>
                                    <p className="font-bold text-green ml-5">
                                        {totalAmount.toLocaleString('en-IN', {
                                            style: 'currency',
                                            currency: 'INR',
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </p>
                                </div>
                            </div> */}
              </div>
            </div>

            <div className="col-span-12 md:col-span-9">
              <div className="grid grid-cols-12 gap-2">
                <div className="col-span-12 sm-col-span-6 md:col-span-12 overflow-y-scroll h-[270px]">
                  <p className="uppercase text-sm font-bold">Receipt Details</p>
                  <TableComponent
                    columnsShow={columnsHeader}
                    columns={columnsApiData}
                    tableData={tableData}
                    setTableData={setTableData}
                    constraints={constraints}
                    // DropDownOp={{ Mode_Of_Payment: paymentMode }}
                    setTableData={(newData) => {
                      // Ensure all rows maintain the complete structure
                      const completeData = newData.map((row, index) => ({
                        SNo: row.SNo || (index + 1).toString(),
                        Export_Type: row.Export_Type || "1",
                        Date: row.Date || "",
                        Mode_Of_Payment: row.Mode_Of_Payment || "",
                        Status: row.Status || "",
                        Book_Amt: row.Book_Amt || "",
                        Loc_Code: row.Loc_Code || 1,
                        ServerId: row.ServerId || "1",
                        ...row,
                      }));
                      setTableData(completeData);
                    }}
                    disabledProp={true}
                  />
                </div>
                <div className="col-span-12 sm:col-span-6 md:col-span-12">
                  <div className="flex justify-center items-center p-2 bg-gray-100 dark:bg-gray-700 rounded">
                    <p className="font-medium">Sum Of Booking Amount:- </p>
                    <p className="font-bold text-green ml-5">
                      {totalAmount.toLocaleString("en-IN", {
                        style: "currency",
                        currency: "INR",
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right section - Image upload */}
            <div className="col-span-12 md:col-span-3 mt-0">
              <div className="flex items-center justify-between pb-1 mb-0 mr-4">
                <h2 className="text-lg font-semibold  mb-0">
                  FINANCE DO DETAILS
                </h2>
                <Button
                  variant={"update"}
                  onClick={updateDetails}
                  disabled={
                    formData1.Enq_Stat == "2" ||
                    formData1.Enq_Stat == "5" ||
                    formData1.Enq_Stat == "1" ||
                    formData1.Enq_Stat == "7"
                  }
                >
                  UPDATE
                </Button>
              </div>
              <hr className="border-gray-300 mb-0" />
              {/* Row 1: Preferred Financier + DO Number */}
              <div className="grid grid-cols-1 md:grid-cols-1 gap-3 mb-2 ">
                <Eselect
                  h={"9"}
                  title={"Preferred Financier"}
                  option={Financier}
                  name={"Fin_Code"}
                  initialValue={formData1?.Fin_Code}
                  handleInputChange={handleInputChange}
                  disabled={true}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-1 gap-3 mb-2">
                <Ainput
                  height={"7"}
                  title={"DO Number"}
                  type={"text"}
                  name={"DO_NUMBER"}
                  value={formData1.DO_NUMBER}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1.Enq_Stat == "2" ||
                    formData1.Enq_Stat == "5" ||
                    formData1.Enq_Stat == "1" ||
                    formData1.Enq_Stat == "7"
                  }
                  redlabel="*"
                />
              </div>

              {/* Row 2: DO Date + DO Amount */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                <Ainput
                  height={"7"}
                  title={"DO Date"}
                  type={"date"}
                  name={"DO_DATE"}
                  value={formData1.DO_DATE}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1.Enq_Stat == "2" ||
                    formData1.Enq_Stat == "5" ||
                    formData1.Enq_Stat == "1" ||
                    formData1.Enq_Stat == "7"
                  }
                  redlabel="*"
                />
                <Ainput
                  height={"7"}
                  title={"DO Amount"}
                  type={"number"}
                  name={"DO_AMOUNT"}
                  value={formData1.DO_AMOUNT}
                  handleInputChange={handleInputChange}
                  className="text-right"
                  disabled={
                    formData1.Enq_Stat == "2" ||
                    formData1.Enq_Stat == "5" ||
                    formData1.Enq_Stat == "1" ||
                    formData1.Enq_Stat == "7"
                  }
                  redlabel="*"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                <Ainput
                  height={"7"}
                  title={"DO Payment Received Date"}
                  type={"date"}
                  name={"DO_REC_DATE"}
                  value={formData1.DO_REC_DATE}
                  handleInputChange={handleInputChange}
                  disabled={
                    formData1.Enq_Stat == "2" ||
                    formData1.Enq_Stat == "5" ||
                    formData1.Enq_Stat == "1" ||
                    formData1.Enq_Stat == "7"
                  }
                />

                <Ainput
                  height={"7"}
                  title={"DO Payment Received Amount"}
                  type={"number"}
                  name={"DO_REC_AMT"}
                  value={formData1.DO_REC_AMT}
                  handleInputChange={handleInputChange}
                  className="text-right"
                  disabled={
                    formData1.Enq_Stat == "2" ||
                    formData1.Enq_Stat == "5" ||
                    formData1.Enq_Stat == "1" ||
                    formData1.Enq_Stat == "7"
                  }
                />
              </div>

              {/* Image Upload Section */}
              <div className="dark:bg-primary w-full h-44 dark:bg-opacity-10 bg-white rounded-lg shadow">
                <label className="flex w-full h-28 sm:h-40 md:h-44 lg:h-56 xl:h-44 items-center justify-center rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
                  {formData1?.book_attachment ? (
                    <Image
                      width={80}
                      height={80}
                      src={`https://erp.autovyn.com/backend/fetch?filePath=${formData1?.book_attachment}`}
                      alt="Uploaded"
                      className="w-full h-full object-contain rounded-lg"
                    />
                  ) : (
                    <span className="text-gray-500 dark:text-gray-400 flex flex-col items-center">
                      <svg
                        className="w-6 h-6 text-gray-800 dark:text-white"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fillRule="evenodd"
                          d="M12 3c.3 0 .6.1.8.4l4 5a1 1 0 1 1-1.6 1.2L13 7v7a1 1 0 1 1-2 0V6.9L8.8 9.6a1 1 0 1 1-1.6-1.2l4-5c.2-.3.5-.4.8-.4ZM9 14v-1H5a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-4v1a3 3 0 1 1-6 0Zm8 2a1 1 0 1 0 0 2 1 1 0 1 0 0-2Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-sm mt-1">Upload Image</span>
                    </span>
                  )}
                  <input
                    type="file"
                    className="hidden"
                    accept="image/png, image/jpeg, image/jpg"
                    onChange={(event) =>
                      handleFileChange(event, "book_attachment")
                    }
                    disabled={["2", "5", "1", "7"].includes(formData1.Enq_Stat)}
                  />
                </label>

                {formData1?.book_attachment && (
                  <div className="mt-2">
                    <FileViewer
                      fileLink={`https://erp.autovyn.com/backend/fetch?filePath=${formData1.book_attachment}`}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        {/* <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}> */}
        <DialogContent className="w-8/12 items-start mt-10 p-4 ">
          <DialogHeader>
            <DialogTitle className="capitalize">Select Chassis</DialogTitle>
            <hr className="bg-body-color" />
            <DialogDescription>
              <div className="grid grid-cols-1 gap-4 p-4">
                <div className="overflow-y-scroll h-96 no-visible-scrollbar">
                  <table className="table-auto w-full uppercase text-xs font-bold shadow rounded-lg p-2">
                    <thead className="sticky top-0 z-10 border-b border-body-color h-6 bg-white dark:bg-primary dark:bg-opacity-10 text-black dark:text-white">
                      <tr className="border-b border-body-color">
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Ledger Code
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Ledger Name
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Group Name
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Branch
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Pan Number
                        </th>
                        <th className="border text-xs text-left px-2 py-3 text-ellipsis whitespace-nowrap">
                          Mobile No
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white bg-opacity-60 dark:bg-input rounded-lg text-black dark:text-white">
                      {PartRate &&
                        PartRate.map((Rate, index) => (
                          <tr
                            key={index}
                            onClick={() => handleRate(Rate)}
                            className="hover:bg-grey cursor-pointer"
                          >
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.Ledg_Code}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.Ledg_Name}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.group_name}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.Branch_Name}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.Ledg_Pan}
                            </td>
                            <td className="border text-left px-2 border-body-color py-2 text-ellipsis whitespace-nowrap">
                              {Rate.Ledg_Ph1}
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
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
}
