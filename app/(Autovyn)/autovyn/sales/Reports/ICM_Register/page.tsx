"use client";

import DataTable from "@/components/Templates/reactTable";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useFormData } from "../ICM_Cost_Sheet/Context/FormDataContext";
import { useCurrentUser } from "@/app/hooks/use-current-user";
import { useRouter } from "next/navigation";
import HashloaderComponent from "@/components/Templates/hashloader";
import Ainput from "@/components/atoms/Input";
import Swal from "sweetalert2";
import Eselect from "@/components/atoms/Eselect";
import PaginatedTable from "@/components/Templates/PaginatedTable";
import { FaTag } from "react-icons/fa";
import MediumTitle from "@/components/atoms/MediumTitle";

const columns = [
  { Header: "SrNo", accessor: "Srno", Cell: ({ row }) => row.index + 1 },
  { Header: "Tran Id", accessor: "TRAN_ID", Cell: ({ row }) => row.index + 1 },
  { Header: "Billing Branch", accessor: "Loc_Name" },
  { Header: "Delivery Branch Location", accessor: "Org_Name" },
  { Header: "Customer Name", accessor: "Ledg_Name" },
  { Header: "Customer Id", accessor: "Cust_Id" },
  { Header: "Delivery Customer Id", accessor: "Del_CustId" },
  { Header: "Customer PAN No", accessor: "Pan_No" },
  { Header: "Customer GST No", accessor: "GST_No" },
  { Header: "State of Supply", accessor: "Stat_Code" },
  { Header: "District", accessor: "Dist_Code" },
  { Header: "Tehsil", accessor: "Teh_Code" },
  { Header: "Village", accessor: "Village" },
  { Header: "Aadhaar No", accessor: "Aadhar_No" },
  { Header: "Customer Mobile", accessor: "Ph1" },
  { Header: "Invoice No.", accessor: "Dms_inv" },
  {
    Header: "Invoice Date",
    accessor: "INV_Date",
    width: 10,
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
  {
    Header: "Invoice Date",
    accessor: "icm_date",
    width: 10,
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
  {
    Header: "Date of Vehicle Delivery",
    accessor: "delv_date",
    width: 10,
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
  {
    Header: "Booking Date",
    accessor: "book_date",
    width: 10,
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
  {
    Header: "Verify Date",
    accessor: "Verify_Date",
    width: 10,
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
  { Header: "Gatepass No.", accessor: "Gp_prefix" },
  { Header: "Commercial_or_Not", accessor: "COMM" },
  { Header: "Registration No", accessor: "REGN_NO" },
  {
    Header: "Registration Date",
    accessor: "wdv",
    width: 10,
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
  { Header: "Chassis No", accessor: "Chas_No" },
  {
    Header: "Insurance Date",
    accessor: "mi_date",
    width: 10,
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
  { Header: "Model", accessor: "modl_grp" },
  { Header: "Model Id", accessor: "Modl_Code" },
  { Header: "Model Variant", accessor: "MODEL_NAME" },
  { Header: "Color", accessor: "COLOUR" },
  { Header: "Basic Price", accessor: "BASIC_PRICE" },
  { Header: "Ex Showroom Price", accessor: "mrp_price" },
  { Header: "Tax Perc", accessor: "TAX_PERC" },
  { Header: "Consumer Offer", accessor: "Cons_Disc" },
  { Header: "MGA Disc", accessor: "alaal" },
  { Header: "MSSF", accessor: "MSSF" },
  { Header: "Corporate Offer", accessor: "Corp_Disc" },
  { Header: "Exchange Offer", accessor: "Exch_Disc" },
  { Header: "RIPS Support1", accessor: "RIPS1_Disc" },
  { Header: "RIPS Support2", accessor: "RIPS2_Disc" },
  { Header: "RIPS Support3", accessor: "RIPS3_Disc" },
  { Header: "MDS Offer", accessor: "MDS_Offer" },
  { Header: "Employee Scheme by MSIL", accessor: "Emp_Disc_MSIL1" },
  { Header: "Adnl Discount with Approval by GM SM", accessor: "MSIL_Disc" },
  { Header: "Adnl Disc MSIL", accessor: "Adnl_Disc_MSIL" },
  { Header: "RIPS MGA KIT", accessor: "RIPS_MGA_KIT" },
  // { Header: "ISL DISCOUNT DEALER SHARE", accessor: "ISL_DISCOUNT_DEALER_SHARE" },
  // { Header: "EXCHANGE DISCOUNT DEALER SHARE", accessor: "EXCHANGE_DISCOUNT_DEALER_SHARE" },
  { Header: "Post Sale Discount", accessor: "Adnl_disc" },
  { Header: "Total Discount", accessor: "Discount" },
  { Header: "Total Invoice Value", accessor: "Total_Invoice_Value" },
  { Header: "MGA", accessor: "MGA_Pric" },
  { Header: "Teflon", accessor: "NonMGA_Chrgs" },
  { Header: "Non MGA", accessor: "NonMGA_Oth" },
  { Header: "Road Tax", accessor: "RTO_Pric" },
  { Header: "TR", accessor: "RTO_Pric2" },
  { Header: "Choice No", accessor: "Choice_No" },
  { Header: "EW Type", accessor: "drpEW" },
  { Header: "Extended Warranty", accessor: "EW_Pric" },
  { Header: "CCP Chrgs", accessor: "PPC_Chrgs" },
  { Header: "Insurance Type", accessor: "Insurance_Type" },
   { Header: "Insurance Price", accessor: "Ins_Pric" },
  { Header: "Nexa Auto Card", accessor: "Nexa_Card" },
  { Header: "CNG Chrgs", accessor: "CNG_Chrgs" },
  { Header: "RC Card", accessor: "RC_Card" },
  { Header: "MCP Chrgs", accessor: "MCP_Chrgs" },
  { Header: "TCS Chrgs", accessor: "TCS_Chrgs" },
  { Header: "HPN Chrgs", accessor: "HPN_Chrgs" },
  { Header: "HSRP Chrgs", accessor: "HSRP_Chrgs" },
   { Header: "Eaching Chrgs", accessor: "EACHING_CHRG" },
  { Header: "Other Chrgs", accessor: "Oth_Chrgs" },
  { Header: "FasTag", accessor: "FasTag" },
  { Header: "Meter Patti", accessor: "Meter_Patti" },
  { Header: "Parking Tax", accessor: "Parking_Tax" },
  { Header: "Total Charged From Customer", accessor: "Total_Charged_From_Customer" },
  { Header: "Cash", accessor: "Book1_amt" },
  { Header: "Cards", accessor: "Book2_amt" },
  { Header: "Cheque Online", accessor: "Book3_amt" },
  { Header: "Transfer From Others", accessor: "party_sum" },
  { Header: "LEDGER NAME TRF FROM OTH", accessor: "prty_name" },
  { Header: "REMARKS TRF FROM OTH", accessor: "prty_rem" },
  { Header: "Total Payment Received", accessor: "Book_Tot" },
  { Header: "Credit Card Charges", accessor: "Card_Charges" },
  { Header: "PF Charges", accessor: "PF_Charges1" },
  { Header: "Net Loan Amt After PF Chrgs", accessor: "NET_LOAN" },
  { Header: "DO Pymt Recd", accessor: "DO_Pymt_Recd" },
  { Header: "Hypothecation By", accessor: "Fin_Code" },
  // { Header: "Leased By", accessor: "Leased_By" },
  { Header: "IN House Fin", accessor: "pymt_mode" },
  { Header: "TV Purchase Amt", accessor: "TV_AMT" },
  { Header: "Loan Paid By RMPL", accessor: "loan_paid_1" }, //isme compocde ????????
    { Header: "Third Party Insu Amt", accessor: "Thirdparty_InsuAmt" },
  { Header: "TV NetAmt", accessor: "TV_NetAmt" },
  { Header: "TV Pymt Recd", accessor: "TV_Pymt_Recd" },
  {
    Header: "TV Pymt Date",
    accessor: "TV_Pymt_date",
    width: 10,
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
  { Header: "Used Car Details1", accessor: "OldVeh1" },
  { Header: "Used Car Details2", accessor: "OldVeh2" },
  { Header: "Used Car Details3", accessor: "OldVeh3" },
  { Header: "Evaluator Name", accessor: "TV_Evaluator" },
  { Header: "Short Excess from Customers", accessor: "Net_Bal" },
  { Header: "Outstanding Referred By Mgmt", accessor: "IsMgmt" },
  { Header: "DSE EmpCode", accessor: "ERP_DSE" },
  { Header: "DSE Name", accessor: "DSE_Name" },
  { Header: "TLEmpCode", accessor: "ERP_TL" },
  { Header: "TL Name", accessor: "TL_Name" },
  { Header: "File Checked By", accessor: "USER_CODE" },
  { Header: "GP User", accessor: "GP_User" },
  { Header: "Remark", accessor: "Spl_Rem" },
  { Header: "GM Sales Remark", accessor: "GM_Rem" },
  { Header: "file No", accessor: "File_No" },
  { Header: "Cust Add1", accessor: "Ledg_Add1" },
  { Header: "Cust Add2", accessor: "Ledg_Add2" },
  { Header: "Email Id", accessor: "Email_Id" },
  { Header: "Customer Type", accessor: "drpCustType" },
  { Header: "Pin Code", accessor: "Pin_Code" },
  { Header: "Nomi Name", accessor: "Nomi_Name" },
  { Header: "NDOB", accessor: "NDOB" },
  { Header: "Financiar Branch", accessor: "BR_CODE" },
  { Header: "Financiar Dono", accessor: "Fin_Dono" },
  { Header: "PF Charges", accessor: "PF_Charges" },
  { Header: "PO No", accessor: "PO_No" },
  { Header: "PO Amt", accessor: "PO_Amt" },
  {
    Header: "PO Date",
    accessor: "PO_Date",
    width: 10,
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
  { Header: "VIN", accessor: "VIN" },
  { Header: "Engine No", accessor: "Engn_No" },
  { Header: "RTO Type", accessor: "RTO_Type" },
  { Header: "EW Policy Amt", accessor: "EW_PolicyAmt" },
  {
    Header: "EW Date",
    accessor: "EW_Date",
    width: 10,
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
  { Header: "EW Policy No", accessor: "EW_PolicyNo" },
  { Header: "DSE Payout", accessor: "DSE_Payout" },
  { Header: "Payout Rate", accessor: "Payout_Rate" },
  { Header: "Payout Amt", accessor: "Payout_Amt" },
  { Header: "Payout GST", accessor: "Payout_GST" },
  { Header: "Net Payout", accessor: "Net_Payout" },
  { Header: "FLoan Status", accessor: "FLoan_Status" },
  { Header: "FAccount No", accessor: "FAccount_No" },
  { Header: "Fin Recd Amt", accessor: "FRecd_Amt" },
  { Header: "Fin Credit Ref", accessor: "FCredit_Ref" },
  { Header: "Fin Remark", accessor: "FRemark" },
  { Header: "MI DATE", accessor: "MI_DATE" },
  { Header: "Policy Type", accessor: "Exl_Fld3" },
  { Header: "Insu Company", accessor: "Exl_Fld7" },
  { Header: "Part A Premium", accessor: "Part_A_Premium" },
  { Header: "MI Policy Amt", accessor: "MI_Policy_Amt" },
  { Header: "Zero Dep Status", accessor: "Zero_Dep_Status" },
  { Header: "Engine Cover Status", accessor: "EngineCoverStatus" },
  { Header: "RTI Status", accessor: "RTI_Status" },
  { Header: "DOB", accessor: "DOB" },
  { Header: "Veh Type", accessor: "Veh_Type" },
  { Header: "YOM", accessor: "YOM" },
  { Header: "MUL Invoice No", accessor: "MUL_Invoice_No" },
  {
    Header: "MUL Invoice Date",
    accessor: "MUL_Invoice_Date",
    width: 10,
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
  { Header: "DIRF Amt", accessor: "DIRF_Amt" },
  { Header: "Purchase Price", accessor: "Purchase_Price" },
  { Header: "Purchase Discount", accessor: "Purchase_Discount" },
  { Header: "Ledg Code", accessor: "Ledg_Code" },
  { Header: "Group Name", accessor: "Group_Name" },
  { Header: "Autovyn Customer Name", accessor: "Autovyn_Customer_Name" },
  { Header: "Doc Upload", accessor: "Doc_Upload" },
  { Header: "Insu Fin Post", accessor: "Insu_Fin_Post" },
  { Header: "EW Fin Post", accessor: "EW_Fin_Post" },
  { Header: "RTO Fin Post", accessor: "RTO_Fin_Post" },
  { Header: "Fastag FIn Post", accessor: "Fastag_FIn_Post" },
  { Header: "HP FIn Post", accessor: "HP_FIn_Post" },
  { Header: "DIMS FIn Post", accessor: "DIMS_FIn_Post" },
  { Header: "PTax FIn Post", accessor: "PTax_FIn_Post" },
  { Header: "NonMGA FIn Post", accessor: "NonMGA_FIn_Post" },
  { Header: "MCP FIn Post", accessor: "MCP_FIn_Post" },
  { Header: "CNG FIn Post", accessor: "CNG_FIn_Post" },
  { Header: "MeterPatti FIn Post", accessor: "MeterPatti_FIn_Post" },
  { Header: "TCS FIn Post", accessor: "TCS_FIn_Post" },
  { Header: "CCC FIn Post", accessor: "CCC_FIn_Post" },
  { Header: "RC Card FIn Post", accessor: "RC_Card_FIn_Post" },
  { Header: "Choice No Fin Post", accessor: "Choice_No_Fin_Post" },
  { Header: "PANCard FIn Post", accessor: "PANCard_FIn_Post" },
  { Header: "MGA Bill Amt", accessor: "MGA_Bill_Amt" },
  { Header: "MGA Diff", accessor: "MGA_Diff" },
  { Header: "MGA Disc Amt", accessor: "MGA_Disc_Amt" },
  { Header: "Modl Code", accessor: "Modl_Code1" },
  { Header: "Emp Disc DLR", accessor: "Emp_Disc_DLR" },
  { Header: "Emp Disc MSIL", accessor: "Emp_Disc_MSIL" },
  { Header: "Gross Total Premium", accessor: "Gross_Total_Premium" },
  { Header: "Zero Dep Status1", accessor: "Zero_Dep_Status1" },
  { Header: "Zero Dep Premium", accessor: "Zero_Dep_Premium" },
  { Header: "Engine Cover Premium", accessor: "Engine_Cover_Premium" },
  { Header: "RTI Premium", accessor: "RTI_Premium" },
  { Header: "Free Scheme", accessor: "Free_Scheme" },
  { Header: "Ledger Bal", accessor: "Ledger_Bal" },
  { Header: "MSSF Id", accessor: "MSSF_Id" },
  { Header: "OS Clear", accessor: "OS_Clear" },
  { Header: "Del OS", accessor: "Del_OS" },
  { Header: "TCN EXSC Value", accessor: "TCN_EXSC_Value" },
  { Header: "EXSC Taxable", accessor: "EXSC_Taxable" },
  { Header: "EXSC GST", accessor: "EXSC_GST" },
  { Header: "EXSC CESS", accessor: "EXSC_CESS" },
  { Header: "TCN ISLP Value", accessor: "TCN_ISLP_Value" },
  { Header: "ISLP Taxable", accessor: "ISLP_Taxable" },
  { Header: "ISLP GST", accessor: "ISLP_GST" },
  { Header: "ISLP CESS", accessor: "ISLP_CESS" },
  { Header: "TCN RMKP Value", accessor: "TCN_RMKP_Value" },
  { Header: "RMKP Taxable", accessor: "RMKP_Taxable" },
  { Header: "RMKP GST", accessor: "RMKP_GST" },
  { Header: "RMKP CESS", accessor: "RMKP_CESS" },
];
const Table4 = () => {
  const [tabledata, setTabledata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const user = useCurrentUser();

  const today = new Date();
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  // helper to format as yyyy-mm-dd (since input type="date" needs this format)
  const formatDate = (date: Date) => {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };
  const [formData, setFormData] = useState({
    Icm_Type: "",
    Date_From: formatDate(firstDayOfMonth), // e.g. 2025-09-01
    Date_To: formatDate(today),
  });

  const ICMTYPE = [
    { value: "1", label: "ICM Date" },
    { value: "2", label: "Delv. Date" },
    { value: "3", label: "DMS Invoice" },
    { value: "4", label: "BND" },
    { value: "5", label: "Autovyn Invoice" },
  ];

  const handleDateChange = (name: any, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

const GetICMData = async () => {
  try {
    setIsLoading(true);
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_URL}/icm/GetICMData`,
      {
        Icm_Type: formData.Icm_Type,
        Date_From: formData.Date_From,
        Date_To: formData.Date_To,
      },
      {
        headers: {
          compcode: user?.Comp_Code,
        },
      }
    );

    console.log(result.data, "ICM Data Response");

    setTabledata(result?.data?.Result);
      setIsLoading(false);
  } catch (error) {
    console.error("Error fetching ICM_MST data:", error);
    setTabledata([]);
    setIsLoading(false);
  }
};





 
  // useEffect(() => {
  //   GetICMData();
  // }, []);

  return (
    <div>
      <div>
        <div className="md:col-span-12 gap-2">
        <div className="rounded-t bg-white dark:bg-dark mb-0 px-6">
                  <div className="flex items-center justify-between py-1">
                    <div className="flex items-center">
                      <FaTag size={20} className="" title="sale" />
                      <MediumTitle text="ICM REGISTER" />
                    </div>
                    <Button
                      variant="print"
                      className="flex items-center gap-1"
                      onClick={() => window.history.back()}
                    >
                      Back
                    </Button>
                  </div>
                </div>
        </div>
        <div
          className="grid grid-cols-12 gap-1 shadow-signUp dark:bg-primary dark:bg-opacity-10 pb-4 rounded-lg p-2"
          id="pdfContent"
        >
          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title="DATE FROM"
              type="date"
              name="Date_From"
              value={formData.Date_From}
              handleInputChange={handleDateChange}
            />
          </div>

          <div className="lg:col-span-2 md:col-span-6 col-span-12">
            <Ainput
              title="DATE TO"
              type="date"
              name="Date_To"
              value={formData.Date_To}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <Eselect
              h={"9"}
              title={"ICM TYPE"}
              option={ICMTYPE}
              name={"Icm_Type"}
              initialValue={formData.Icm_Type}
              handleInputChange={handleDateChange}
            />
          </div>
          <div className="lg:col-span-2 md:col-span-6 col-span-12 mt-6">
            <Button onClick={GetICMData} variant={"update"}>
              show
            </Button>
          </div>

          <div className="col-span-12 "></div>
          <div className="col-span-12 -mt-0 md:-mt-10">
            <div>
              <PaginatedTable
                onRowDoubleClick={() => console.log("SHIVAM")}
                columns={columns}
                data={tabledata}
              />
            </div>
          </div>
        </div>
      </div>
      <HashloaderComponent isLoading={isLoading} />
    </div>
  );
};

export default Table4;
