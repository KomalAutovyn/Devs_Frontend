import { MdAccountCircle, MdFileUpload } from "react-icons/md";
import { AiOutlineAudit } from "react-icons/ai";
import { IoIdCard, IoCart } from "react-icons/io5";
import { GiCarWheel } from "react-icons/gi";
import { FaFolderOpen, FaTag } from "react-icons/fa";
import {
  FaUsers,
  FaShieldAlt,
  FaBoxOpen,
  FaTools,
  FaClipboardCheck,
} from "react-icons/fa";
import { MdDashboard, MdAutoMode } from "react-icons/md";
import { GrUserAdmin } from "react-icons/gr";
import { FaBalanceScale } from "react-icons/fa";
import { Car, BadgeCheck, Wallet } from "lucide-react";
import { RiBankFill } from "react-icons/ri";
import Image from "next/image";
export const treeData = [
  {
    title: "Dashboard",
    url: "/autovyn/dashboards",
    ShortCut: "alt+d",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
        {/* <MdDashboard size={30} className="" title="Dashboard" /> */}
        <Image src="/sidebaricon/Dashboard.png" alt="Autovyn" width={25} height={25} />
        {/* <FaCar size={30} className="" title="Presale" /> */}
      </div>
    ),
    key: "11",
    children: [
      {
        title: "Sales Dashboards |",
        key: "11.1",
        url: "/autovyn/dashboards/Sales_Dashboards",
        children: [
          {
            title: "Sales At a Glance |",
            key: "11.1.2",
            ShortCut: "alt+a",
            Abbr: "Sales At a Glance |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/sales",
          },
          {
            title: "Model Wise Sales Dashboard |",
            key: "11.1.4",
            Abbr: "Model Wise Sales |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/modelwisesales",
          },
          {
            title: "Discount Dashboard (Graphical View) |",
            key: "11.1.3",
            Abbr: "Discount Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/discount",
          },
          {
            title: "Sales Total Discount Analysis (DMS Inv Date) |",
            key: "11.1.11",
            Abbr: "Sales Total Discount |",
            ShortCut: "alt+b",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Sales_Total_Discount_Analysis_Inv_Date",
          },
          {
            title: "Sales Total Discount Analysis (Delivery Date) |",
            key: "11.1.14",
            Abbr: "Sales Total Discount |",
            // ShortCut: "alt+b",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Sales_Total_Discount_Analysis_Delv_Date",
          },
          {
            title: "Discount Comparison ( LY vs CY ) |",
            key: "11.1.1",
            Abbr: "Discount LY vs CY |",
            ShortCut: "alt+c",
            Home_Visible: 1,
            url: "/autovyn/dashboards/discountdashboard",
          },
          {
            title: "Stock vs Booking Analysis|",
            key: "11.1.5",
            Abbr: "Stock vs Booking |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/stockandbooking",
          },
          {
            title: "New Vehicle Sale Report |",
            key: "11.1.6",
            Abbr: "Vehicle Sales |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/NewCarSaleReport",
          },
          {
            title: "Quantative Dashboard |",
            key: "11.1.10",
            Abbr: "Quantative Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Quantative_Dashboard",
          },
          {
            title: "Stock View |",
            key: "11.1.9",
            Abbr: "Stock View |",
            ShortCut: "alt+d",
            Home_Visible: 1,
            url: "/autovyn/dashboards/stock_view",
          },
          {
            title: "Payment Details Report |",
            key: "11.1.12",
            Abbr: "Payment Details Report |",
            ShortCut: "alt+Z",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Sales_Dashboards/Payment_Details_Report",
          },
          // {
          //   title: "Vahan Excel Import |",
          //   key: "11.1.7",
          //   Abbr: "Vahan Import |",
          //   Home_Visible: 1,
          //   url: "/autovyn/dashboards/Vahan_Excel_Import",
          // },
          // {
          //   title: "Vahan Pending List |",
          //   key: "11.1.8",
          //   Abbr: "Vahan Pending |",
          //   Home_Visible: 1,
          //   url: "/autovyn/dashboards/Vahan_Pending_List",
          // },
        ],
      },
      {
        title: "Workshop Dashboards |",
        key: "11.2",
        url: "/autovyn/dashboards/Workshop_Dashboards",
        children: [
          {
            title: "Workshop At a Glance |",
            Abbr: "Workshop At a Glance |",
            ShortCut: "alt+e",
            key: "11.2.4",
            url: "/autovyn/dashboards/workdashboard",
          },
          {
            title: "Workshop Load Dashboard  |",
            Abbr: "Workshop Load |",
            ShortCut: "alt+f",
            key: "11.2.1",
            url: "/autovyn/dashboards/workshopdashboard",
          },
          {
            title: "Workshop Labour Dashboard  |",
            Abbr: "Workshop Labour |",
            ShortCut: "alt+g",
            key: "11.2.2",
            url: "/autovyn/dashboards/workshoplabour",
          },
          {
            title: "Workshop Labour Discount Dashboard |",
            Abbr: "Workshop Labour Discount |",
            ShortCut: "alt+i",
            key: "11.2.3",
            url: "/autovyn/dashboards/workshoplabourdiscount",
          },
          {
            title: "Workshop Spares Dashboard |",
            ShortCut: "alt+j",
            Abbr: "Workshop Spares |",
            key: "11.2.5",
            url: "/autovyn/dashboards/workshopspares",
          },
          {
            title: "Workshop Spares Discount Dashboard |",
            Abbr: "Workshop Spares Discount |",
            ShortCut: "alt+k",
            key: "11.2.6",
            url: "/autovyn/dashboards/workshopsparesdiscount",
          },
          {
            title: "WorkShop Profit Dashboard |",
            Abbr: "Profit Dashboard |",
            Home_Visible: 1,
            key: "11.2.7",
            url: "/autovyn/dashboards/Workshop_Profit",
          },
          {
            title: "WorkShop Bill Wise Profit |",
            Abbr: "Bill Wise Profit |",
            Home_Visible: 1,
            key: "11.2.9",
            url: "/autovyn/dashboards/Workshop_BillWise_Profit",
          },
          {
            title: "Profit Margin Form |",
            Abbr: "Profit Margin |",
            Home_Visible: 1,
            key: "11.2.8",
            url: "/autovyn/dashboards/Profit_Margin",
          },
          {
            title: "Find Missing Invoice Sequence|",
            Abbr: "Find Missing Invoice |",
            Home_Visible: 1,
            key: "11.2.10",
            url: "/autovyn/dashboards/Find_Missing_Bill_Seq",
          },
        ],
      },
      {
        title: "Bodyshop Dashboards |",
        key: "11.3",
        url: "/autovyn/dashboards/Bodyshop_Dashboards",
        children: [
          {
            title: "Bodyshop At a Glance |",
            Abbr: "Bodyshop At a Glance |",
            ShortCut: "alt+l",
            key: "11.3.1",
            url: "/autovyn/dashboards/bodydashboard",
          },
          {
            title: "Bodyshop Load Dashboard  |",
            Abbr: "Bodyshop Load |",
            ShortCut: "alt+m",
            Home_Visible: 1,
            key: "11.3.2",
            url: "/autovyn/dashboards/bodyshopLoad",
          },
          {
            title: "Bodyshop Labour Dashboard  |",
            Abbr: "Bodyshop Labour |",
            ShortCut: "alt+n",
            Home_Visible: 1,
            key: "11.3.3",
            url: "/autovyn/dashboards/bodyshoplabour",
          },
          {
            title: "Bodyshop Labour Discount Dashboard  |",
            Abbr: "Bodyshop Labour Discount |",
            ShortCut: "alt+o",
            Home_Visible: 1,
            key: "11.3.4",
            url: "/autovyn/dashboards/bodyshoplabourdiscount",
          },
          {
            title: "Bodyshop Spares Dashboard  |",
            key: "11.3.5",
            ShortCut: "alt+p",
            Abbr: "Bodyshop Spares |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/bodyshopspares",
          },
          {
            title: "Bodyshop Spares Discount Dashboard  |",
            Abbr: "Bodyshop Spares Discount |",
            ShortCut: "alt+q",
            Home_Visible: 1,
            key: "11.3.6",
            url: "/autovyn/dashboards/bodyshopsparesdiscount",
          },
          {
            title: "BodyShop Profit |",
            Abbr: "BodyShop Profit |",
            Home_Visible: 1,
            key: "11.3.7",
            url: "/autovyn/dashboards/BodyShop_Profit",
          },
          {
            title: "BodyShop Bill Wise Profit |",
            Abbr: "BodyShop Bill Wise Profit |",
            Home_Visible: 1,
            key: "11.3.9",
            url: "/autovyn/dashboards/bodyshop_BillWise_Profit",
          },
        ],
      },
      {
        title: "HRMS Dashboards |",
        key: "11.4",
        url: "/autovyn/dashboards/HRMS_Dashboards",
        children: [
          {
            title: "HR Dashboard |",
            Abbr: "HR Dashboard |",
            ShortCut: "alt+r",
            Home_Visible: 1,
            key: "11.4.1",
            url: "/autovyn/dashboards/HR_Dashboard",
          },
          {
            title: "Attendance Dashboard |",
            Abbr: "Attendance Dashboard |",
            ShortCut: "alt+t",
            Home_Visible: 1,
            key: "11.4.2",
            url: "/autovyn/dashboards/Attendance_Dashboard",
          },
          {
            title: "Mispunch Dashboard |",
            Abbr: "Mispunch Dashboard |",
            ShortCut: "alt+u",
            Home_Visible: 1,
            key: "11.4.3",
            url: "/autovyn/dashboards/Mispunch_Dashboard",
          },
          {
            title: "GatePass Dashboard |",
            key: "11.4.4",
            Abbr: "GatePass Dashboard |",
            ShortCut: "alt+v",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Gatepass_Dashboard",
          },
        ],
      },
      {
        title: "Other Dashboards |",
        key: "11.5",
        url: "/autovyn/dashboards/Other_Dashboards",
        children: [
          {
            title: "Bank Dashboard |",
            key: "11.5.1",
            Abbr: "Bank Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Bank_Dashboard",
          },
          {
            title: "Cash Dashboard |",
            key: "11.5.2",
            Abbr: "Cash Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Cash_Dashboard",
          },
          {
            title: "VAS Dashboard |",
            key: "11.5.3",
            Abbr: "VAS Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/dashboards/Vas_Dashboard",
          },
        ],
      },
      {
        title: "Workshop MIS |",
        key: "99.2",
        url: "/autovyn/dashboards/Workshop_MIS",
        children: [
          {
            title: "Dashboard |",
            key: "99.2.4",
            ShortCut: "alt+a",
            url: "/autovyn/dashboards/Workshop_MIS/workdashboard",
          },
          {
            title: "Load Dashboard  |",
            key: "99.2.1",
            ShortCut: "alt+b",
            url: "/autovyn/dashboards/Workshop_MIS/workshopdashboard",
          },
          {
            title: "Labour Dashboard  |",
            key: "99.2.2",
            ShortCut: "alt+c",
            url: "/autovyn/dashboards/Workshop_MIS/workshoplabour",
          },
          {
            title: "Labour Discount Dashboard |",
            key: "99.2.3",
            ShortCut: "alt+d",
            url: "/autovyn/dashboards/Workshop_MIS/workshoplabourdiscount",
          },
          {
            title: "Spares Dashboard |",
            key: "99.2.5",
            ShortCut: "alt+d",

            url: "/autovyn/dashboards/Workshop_MIS/workshopspares",
          },
          {
            title: "Spares Discount Dashboard |",
            key: "99.2.6",
            ShortCut: "alt+e",
            url: "/autovyn/dashboards/Workshop_MIS/workshopsparesdiscount",
          },
          {
            title: "WorkShop Profit |",
            key: "99.2.7",
            ShortCut: "alt+f",
            url: "/autovyn/dashboards/Workshop_MIS/Workshop_Profit",
          },
          {
            title: "WorkShop Bill Wise Profit |",
            key: "99.2.9",
            url: "/autovyn/dashboards/Workshop_MIS/Workshop_BillWise_Profit",
          },
          {
            title: "Profit Margin |",
            key: "99.2.8",
            url: "/autovyn/dashboards/Workshop_MIS/Profit_Margin",
          },
          {
            title: "Find Missing Invoice Sequence |",
            key: "99.2.11",
            url: "/autovyn/dashboards/Workshop_MIS/Find_Missing_Bill_Seq",
          },
        ],
      },
      {
        title: "Bodyshop MIS |",
        key: "99.3",
        url: "/autovyn/dashboards/Bodyshop_MIS",
        children: [
          {
            title: "Dashboard |",
            key: "99.3.1",
            ShortCut: "alt+g",
            url: "/autovyn/dashboards/Bodyshop_MIS/bodydashboard",
          },
          {
            title: "Load Dashboard  |",
            key: "99.3.2",

            url: "/autovyn/dashboards/Bodyshop_MIS/bodyshopLoad",
          },
          {
            title: "Labour Dashboard  |",
            key: "99.3.3",
            ShortCut: "alt+i",
            url: "/autovyn/dashboards/Bodyshop_MIS/bodyshoplabour",
          },
          {
            title: "Labour Discount Dashboard  |",
            key: "99.3.4",
            ShortCut: "alt+j",
            url: "/autovyn/dashboards/Bodyshop_MIS/bodyshoplabourdiscount",
          },
          {
            title: "Spares Dashboard  |",
            key: "99.3.5",
            ShortCut: "alt+k",
            url: "/autovyn/dashboards/Bodyshop_MIS/bodyshopspares",
          },
          {
            title: "Spares Discount Dashboard  |",
            key: "99.3.6",
            ShortCut: "alt+l",
            url: "/autovyn/dashboards/Bodyshop_MIS/bodyshopsparesdiscount",
          },
          {
            title: "BodyShop Profit |",
            key: "99.3.7",
            url: "/autovyn/dashboards/Bodyshop_MIS/BodyShop_Profit",
          },
          {
            title: "BodyShop Bill Wise Profit |",
            key: "99.3.9",
            url: "/autovyn/dashboards/Bodyshop_MIS/bodyshop_BillWise_Profit",
          },
        ],
      },
    ],
  },
  // {
  //   title: "Accounts",
  //   icon: (
  //     <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
  //       <MdAccountCircle size={30} className="" title="Account" />
  //     </div>
  //   ),
  //   url: "/autovyn/Accounts",
  //   ShortCut: "alt+a",
  //   key: "15",
  //   children: [
  //     {
  //       title: "Masters |",
  //       key: "15.1",
  //       url: "/autovyn/Accounts/Masters",
  //       // ShortCut: "ctrl+M",
  //       children: [
  //         {
  //           title: "Customer Account |",
  //           Abbr: "Customer |",
  //           ShortCut: "alt+a",
  //           Home_Visible: 1,
  //           key: "15.1.1",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Vendor Account |",
  //           Abbr: "Vendor |",
  //           Home_Visible: 1,
  //           key: "15.1.2",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Ledger Account |",
  //           Abbr: "Ledger |",
  //           Home_Visible: 1,
  //           ShortCut: "alt+b",
  //           key: "15.1.3",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Bank/Cash Account |",
  //           Abbr: "Bank/Cash |",
  //           Home_Visible: 1,
  //           key: "15.1.4",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Fixed Assets |",
  //           Abbr: "Fixed Assets |",
  //           Home_Visible: 1,
  //           key: "15.1.5",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Account Group  |",
  //           Abbr: "Group |",
  //           ShortCut: "alt+c",
  //           Home_Visible: 1,
  //           key: "15.1.6",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Co. Act. Group |",
  //           Abbr: "Co. Act. |",
  //           Home_Visible: 1,
  //           key: "15.1.7",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Group Visibility |",
  //           Abbr: "Group Visibility |",
  //           Home_Visible: 1,
  //           key: "15.1.8",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Voucher Master  |",
  //           Abbr: "Voucher |",
  //           ShortCut: "alt+d",
  //           key: "15.1.9",
  //           Home_Visible: 1,
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "DMS File Mapper |",
  //           Abbr: "File Mapper |",
  //           Home_Visible: 1,
  //           key: "15.1.10",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Standard Narration  |",
  //           Abbr: "Narration |",
  //           Home_Visible: 1,
  //           key: "15.1.11",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Instrument Type  |",
  //           Abbr: "Instrument |",
  //           Home_Visible: 1,
  //           key: "15.1.12",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Cost Center  |",
  //           Abbr: "Cost Center |",
  //           Home_Visible: 1,
  //           key: "15.1.13",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Financier Master |",
  //           Abbr: "Financier |",
  //           Home_Visible: 1,
  //           key: "15.1.14",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Fin. Branch Master |",
  //           Abbr: "Fin. Branch |",
  //           Home_Visible: 1,
  //           key: "15.1.17",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "DSE/Executive Master |",
  //           Abbr: "Executive |",
  //           Home_Visible: 1,
  //           key: "15.1.18",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Chassis Master |",
  //           Abbr: "Chassis |",
  //           Home_Visible: 1,
  //           key: "15.1.19",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Vehicle Model Master |",
  //           Abbr: "Vehicle Model |",
  //           Home_Visible: 1,
  //           key: "15.1.20",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Stock Item Head |",
  //           Abbr: "Stock Item |",
  //           Home_Visible: 1,
  //           key: "15.1.21",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Stock Cost Center |",
  //           Abbr: "Stock Cost Center |",
  //           Home_Visible: 1,
  //           key: "15.1.22",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Voucher |",
  //       key: "15.2",
  //       url: "/autovyn/Accounts/Voucher",
  //       children: [
  //         {
  //           title: "Receipt Voucher |",
  //           Abbr: "Receipt |",
  //           Home_Visible: 1,
  //           ShortCut: "alt+e",
  //           key: "15.2.1",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Payment Voucher |",
  //           Abbr: "Payment |",
  //           Home_Visible: 1,
  //           ShortCut: "alt+f",
  //           key: "15.2.2",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Contra Voucher |",
  //           Abbr: "Contra |",
  //           Home_Visible: 1,
  //           ShortCut: "alt+g",
  //           key: "15.2.4",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Journal Voucher (JV) |",
  //           Abbr: "JV |",
  //           Home_Visible: 1,
  //           ShortCut: "alt+i",
  //           key: "15.2.5",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "JV (Income/Expense) Voucher |",
  //           Abbr: "JV (Income/Exp.) |",
  //           ShortCut: "alt+j",
  //           Home_Visible: 1,
  //           key: "15.2.6",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Sale/Income Voucher  |",
  //           Abbr: "Sale Voucher |",
  //           ShortCut: "alt+k",
  //           Home_Visible: 1,
  //           key: "15.2.7",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Purchase/Expense Voucher  |",
  //           Abbr: "Purchase Voucher |",
  //           Home_Visible: 1,
  //           key: "15.2.8",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Credit Note (Against Sale)  |",
  //           Abbr: "CRN (Sale) |",
  //           Home_Visible: 1,
  //           key: "15.2.9",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Debit Note (Against Sale)  |",
  //           Abbr: "DRN (Sale) |",
  //           key: "15.2.10",
  //           Home_Visible: 1,
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Credit Note (Against Purchase)  |",
  //           Abbr: "CRN (Purc) |",
  //           Home_Visible: 1,
  //           key: "15.2.11",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Debit Note (Against Purchase)  |",
  //           Abbr: "DRN (Purc) |",
  //           Home_Visible: 1,
  //           key: "15.2.12",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Memorandum Voucher  |",
  //           Abbr: "Memorandum |",
  //           Home_Visible: 1,
  //           key: "15.2.13",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Part Branch Transfer  |",
  //           Abbr: "Part Trf |",
  //           Home_Visible: 1,
  //           key: "15.2.14",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Vehicle Transfer  Out |",
  //           Abbr: "Trf-Out |",
  //           Home_Visible: 1,
  //           key: "15.2.15",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Vehicle Transfer  In |",
  //           Abbr: "Trf-In |",
  //           Home_Visible: 1,
  //           key: "15.2.16",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Financial View |",
  //       key: "15.3",
  //       url: "/autovyn/Accounts/Financial_View",
  //       children: [
  //         {
  //           title: "Day Book |",
  //           Abbr: "Day Book |",
  //           ShortCut: "alt+l",
  //           Home_Visible: 1,
  //           key: "15.3.1",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Trial Balance |",
  //           Abbr: "Trial Balance |",
  //           ShortCut: "alt+m",
  //           Home_Visible: 1,
  //           key: "15.3.2",
  //           url: "/autovyn/Accounts/Financial_View/Trail_Balance",
  //         },
  //         {
  //           title: "Profit & Loss (P&L) |",
  //           Abbr: "P&L |",
  //           Home_Visible: 1,
  //           key: "15.3.3",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Balance Sheet |",
  //           Abbr: "Balance Sheet |",
  //           Home_Visible: 1,
  //           key: "15.3.4",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Ledger View |",
  //           Abbr: "Ledger View |",
  //           ShortCut: "alt+n",
  //           Home_Visible: 1,
  //           key: "15.3.6",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Group View |",
  //           Abbr: "Group View |",
  //           Home_Visible: 1,
  //           key: "15.3.7",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Sundry Debtors |",
  //           Abbr: "Sundry Debtors |",
  //           Home_Visible: 1,
  //           key: "15.3.8",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Sundry Creditors |",
  //           Abbr: "Sundry Creditors |",
  //           Home_Visible: 1,
  //           key: "15.3.9",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Statistics View |",
  //           Abbr: "Statistics View |",
  //           Home_Visible: 1,
  //           key: "15.3.10",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Book View |",
  //           Abbr: "Book View |",
  //           Home_Visible: 1,
  //           key: "15.3.11",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //       ],
  //     },
  //     {
  //       title: "Financial Reports |",
  //       key: "15.4",
  //       url: "/autovyn/Accounts/Financial_Reports",
  //       children: [
  //         {
  //           title: "Ledger Specific Reports |",
  //           Abbr: "Ledger Reports |",
  //           ShortCut: "alt+o",
  //           Home_Visible: 1,
  //           key: "15.4.1",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Group Specific Reports |",
  //           Abbr: "Group Reports |",
  //           ShortCut: "alt+p",
  //           Home_Visible: 1,
  //           key: "15.4.2",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Service Outstanding Reports |",
  //           Abbr: "Service Outstanding Reports |",
  //           Home_Visible: 1,
  //           key: "15.4.3",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Day Book Excel Export |",
  //           Abbr: "Day Book Excel Export |",
  //           Home_Visible: 1,
  //           key: "15.4.4",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Export Unposted Vouchers |",
  //           Abbr: "Export Unposted Vouchers |",
  //           Home_Visible: 1,
  //           key: "15.4.5",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Exceptional Reports |",
  //           Abbr: "Exceptional Reports |",
  //           Home_Visible: 1,
  //           key: "15.4.6",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //       ],
  //     },
  //     {
  //       title: "BRS |",
  //       key: "15.5",
  //       url: "/autovyn/Accounts/BRS",
  //       children: [
  //         {
  //           title: "Bank Reconciliation |",
  //           Abbr: "Bank Reconciliation |",
  //           ShortCut: "alt+q",
  //           Home_Visible: 1,
  //           key: "15.5.1",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Centralized Bank Balance Updation|",
  //           Abbr: "Bank Bal. Updation |",
  //           Home_Visible: 1,
  //           key: "15.5.2",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Centralized Bank Balance View |",
  //           Abbr: "Bank Bal. View |",
  //           ShortCut: "alt+r",
  //           Home_Visible: 1,
  //           key: "15.5.3",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Centralized Bank Balance Import |",
  //           Abbr: "Bank Bal. Import |",
  //           Home_Visible: 1,
  //           key: "15.5.4",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "BRS Status Report |",
  //           Abbr: "BRS Report |",
  //           ShortCut: "alt+t",
  //           Home_Visible: 1,
  //           key: "15.5.5",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Generate Bank Reco. Backup File |",
  //           Abbr: "Bank Reco. Backup |",
  //           Home_Visible: 1,
  //           key: "15.5.6",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //       ],
  //     },
  //     {
  //       title: "GSTR |",
  //       key: "15.6",
  //       url: "/autovyn/Accounts/GSTR",
  //       children: [
  //         {
  //           title: "GSTR-1 |",
  //           Abbr: "GSTR-1 |",
  //           ShortCut: "alt+u",
  //           Home_Visible: 1,
  //           key: "15.6.1",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "GSTR-3B |",
  //           Abbr: "GSTR-3B |",
  //           Home_Visible: 1,
  //           ShortCut: "alt+v",
  //           key: "15.6.2",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Input/Output Register |",
  //           Abbr: "Input/Output |",
  //           Home_Visible: 1,
  //           key: "15.6.3",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Import GSTR-1 Portal IRN File |",
  //           Abbr: "Import IRN |",
  //           ShortCut: "alt+w",
  //           Home_Visible: 1,
  //           key: "15.6.4",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Portal IRN vs Autovyn Data |",
  //           Abbr: "IRN vs Autovyn |",
  //           Home_Visible: 1,
  //           key: "15.6.5",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Import GSTR-2B Portal  |",
  //           Abbr: "Import GSTR-2B |",
  //           Home_Visible: 1,
  //           key: "15.6.6",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "GSTR-2B (Autovyn vs Portal 2B) |",
  //           Abbr: "Autovyn vs 2B |",
  //           Home_Visible: 1,
  //           key: "15.6.7",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "GSTR-2B (Portal 2B vs Autovyn) |",
  //           Abbr: "2B vs Autovyn |",
  //           Home_Visible: 1,
  //           key: "15.6.8",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "GST Exeptional Report|",
  //           Abbr: "GST Exeptional |",
  //           Home_Visible: 1,
  //           key: "15.6.9",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Check Duplicate Voucher Number|",
  //           Abbr: "Check Duplicate Voucher Number |",
  //           Home_Visible: 1,
  //           key: "15.6.10",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Pending IRN Data|",
  //           Abbr: "Pending IRN |",
  //           Home_Visible: 1,
  //           key: "15.6.11",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Find PAN/GST/TAN NO Wise Transactions |",
  //           Abbr: "PAN Transactions |",
  //           Home_Visible: 1,
  //           key: "15.6.12",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "GST No. Wise B2B Transactions |",
  //           Abbr: "GST Wise B2B Tran. |",
  //           Home_Visible: 1,
  //           key: "15.6.13",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Check Missing Seq. In Document Series |",
  //           Abbr: "Check Missing Seq. |",
  //           Home_Visible: 1,
  //           key: "15.6.14",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "Update GST Reco. Date From Excel |",
  //           Abbr: "GST Reco. Date |",
  //           Home_Visible: 1,
  //           key: "15.6.15",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //       ],
  //     },
  //     {
  //       title: "TDS - TCS |",
  //       key: "15.7",
  //       url: "/autovyn/Accounts/TDS_TCS",
  //       children: [
  //         {
  //           title: "TDS Section Master |",
  //           Abbr: "TDS Section |",
  //           Home_Visible: 1,
  //           ShortCut: "alt+x",
  //           key: "15.7.1",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "TDS Deduction Report |",
  //           Abbr: "TDS Deduction |",
  //           Home_Visible: 1,
  //           key: "15.7.2",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "TDS Detailed Report |",
  //           Abbr: "TDS Detailed |",
  //           ShortCut: "alt+y",
  //           Home_Visible: 1,
  //           key: "15.7.3",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Employee TDS Calculation Sheet |",
  //           Abbr: "TDS Calc. |",
  //           Home_Visible: 1,
  //           key: "15.7.4",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Employee Investment Updation |",
  //           Abbr: "Employee Investment |",
  //           Home_Visible: 1,
  //           key: "15.7.5",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "TDS Month Wise Report |",
  //           Abbr: "TDS Month Wise |",
  //           Home_Visible: 1,
  //           key: "15.7.6",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Update TDS Reco. Date On Tran ID |",
  //           Abbr: "Update TDS Reco. Date |",
  //           Home_Visible: 1,
  //           key: "15.7.7",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "TCS Section Master |",
  //           Abbr: "TCS Section |",
  //           Home_Visible: 1,
  //           key: "15.7.8",
  //           url: "/autovyn/Accounts/Under_Development",
  //           border: true,
  //         },
  //         {
  //           title: "TCS Deduction Report |",
  //           Abbr: "TCS Deduction  |",
  //           Home_Visible: 1,
  //           key: "15.7.9",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "TCS Detailed Report |",
  //           Abbr: "TCS Detailed   |",
  //           Home_Visible: 1,
  //           key: "15.7.10",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "TCS Summary |",
  //           Abbr: "TCS Summary |",
  //           Home_Visible: 1,
  //           key: "15.7.11",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "PAN Wise TCS Details |",
  //           Abbr: "PAN Wise TCS |",
  //           Home_Visible: 1,
  //           key: "15.7.12",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //         {
  //           title: "Import TCS Data From Excel Sheet |",
  //           Abbr: "Import TCS Data |",
  //           Home_Visible: 1,
  //           key: "15.7.13",
  //           url: "/autovyn/Accounts/Under_Development",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Document Upload |",
  //       key: "15.8",
  //       url: "/autovyn/Accounts/Document_Upload",
  //       children: [

  //         {
  //           title: "Document Management |",
  //           key: "15.8.1",
  //           // ShortCut: "alt+k",
  //           url: "/autovyn/Accounts/Document_Upload/Document_Management",
  //         },
  //         {
  //           title: "Document View |",
  //           key: "15.8.2",
  //           // ShortCut: "alt+l",
  //           url: "/autovyn/Accounts/Document_Upload/Documents_View",
  //         },
  //         {
  //           title: "At - A - Glance |",
  //           key: "15.8.3",
  //           // ShortCut: "alt+l",
  //           url: "/autovyn/Accounts/Document_Upload/At_a_Glance",
  //         },
  //       ],
  //     },
  //   ],
  // }
  {
    title: "Bank Connect",
    url: "/autovyn/Bank_Connect",
    ShortCut: "alt+i",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <RiBankFill size={30} className="" title="Insurance" /> */}
        <Image src="/sidebaricon/Bank Connect.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "20",
    children: [
      {
        title: "Payment's |",
        key: "1.8",
        url: "/autovyn/Bank_Connect/Payment_chart",
        children: [
          {
            title: "Vendor Payment |",
            key: "1.8.1",
            url: "/autovyn/Bank_Connect/Payment_chart/Api_Banking",
          },
          {
            title: "Bank Statement |",
            key: "1.8.2",
            url: "/autovyn/Bank_Connect/Payment_chart/BankStatement",
          },
          {
            title: "Self Bank transfer |",
            key: "1.8.3",
            url: "/autovyn/Bank_Connect/Payment_chart/SelfBankTrf",
          },
          {
            title: "Corporate Credit Card |",
            key: "1.8.4",
            url: "/autovyn/Bank_Connect/Payment_chart/Corp_Credit_Card",
          },
          {
            title: "HSBC Auto Debit |",
            key: "1.8.5",
            url: "/autovyn/Bank_Connect/Payment_chart/hsbc_payment",
          },
          {
            title: "MSIL Payment |",
            key: "1.8.6",
            url: "/autovyn/Bank_Connect/Payment_chart/Msil_Payment",
          },
          {
            title: "Quick Vendor Payment |",
            key: "1.8.7",
            url: "/autovyn/Bank_Connect/Payment_chart/quickVendorPymt",
          },
          {
            title: "Balance summary |",
            key: "1.8.8",
            url: "/autovyn/Bank_Connect/Payment_chart/BalanceCheck",
          },
          {
            title: "Balance Trf to CC |",
            key: "1.8.9",
            url: "/autovyn/Bank_Connect/Payment_chart/ManyToOneSelfTrf",
          },
          {
            title: "CC to Others |",
            key: "1.8.10",
            url: "/autovyn/Bank_Connect/Payment_chart/CcToOtherTrf",
          },
          {
            title: "Export Banking User Rights |",
            key: "1.8.11",
            url: "/autovyn/Bank_Connect/Payment_chart/Banking_User_Rights",
          },
          {
            title: "Banking Detailed Report |",
            key: "1.8.12",
            url: "/autovyn/Bank_Connect/Payment_chart/Banking_Detailed_Report",
          },
        ],
      },
    ],
  },
  {
    title: "Presale",
    url: "/autovyn/preSales",
    ShortCut: "alt+e",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
        {/* <FaClipboardCheck size={30} className="" title="Presale" /> */}
        <Image src="/sidebaricon/preSales.png" alt="Autovyn" width={25} height={25} />
        {/* <FaCar size={30} className="" title="Presale" /> */}
      </div>
    ),
    key: "9",
    children: [
      // {
      //   title: "Booking Document Attachments |",
      //   key: "9.15",
      //   url: "/autovyn/preSales/Booking_Document_Attachment",
      //   children: [
      //     {
      //       title: "Booking Document Attachments|",
      //       key: "9.15.1",
      //       Abbr: "Booking Document Attachments |",
      //       Home_Visible: 1,
      //       ShortCut: "",
      //       url: "/autovyn/preSales/Booking_Document_Attachment/Booking_Doc_Attachment_View",
      //     },
      //   ],
      // },

      {
        title: "Lead Management |",
        key: "9.1",
        url: "/autovyn/preSales/quotation",
        children: [
          {
            title: "Processflow",
            key: "9.1.14",
            Abbr: "Processflow |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/Processflow",
          },
          {
            title: "New Lead Generation |",
            key: "9.1.2",
            Abbr: "Lead Generation |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/newlead",
          },

          {
            title: "Lead Management View |",
            key: "9.1.3",
            Abbr: "Lead View |",
            Home_Visible: 1,
            ShortCut: "alt+e",
            url: "/autovyn/preSales/quotation/leadview",
          },
          {
            title: "Lead Followup Details |",
            key: "9.1.4",
            Abbr: "Lead Followup |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/leadfollowUp",
          },

          {
            title: "Vehicle Quotation |",
            key: "9.1.5",
            Abbr: "Quotation |",
            Home_Visible: 1,
            ShortCut: "alt+f",
            url: "/autovyn/preSales/quotation/quotationform",
          },

          {
            title: "Quotation View |",
            key: "9.1.6",
            Abbr: "Quotation View |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/quotationview",
          },

          {
            title: "Quotation Report",
            key: "9.1.7",
            Abbr: "Quotation Report |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/quotationReport",
          },
          {
            title: "Customer Lead Import |",
            Abbr: "Customer Lead Import |",
            Home_Visible: 1,
            key: "9.1.1",
            url: "/autovyn/preSales/quotation/leadexcel",
          },

          {
            title: "Invoice",
            key: "9.1.8",
            Abbr: "Invoice |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/newlead/InvoicePage",
          },
          {
            title: "Company Price List Import |",
            key: "9.1.10",
            Abbr: "Company Price List Import |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/Company_Price_List",
          },
          {
            title: "Upload Whatsapp Document |",
            key: "9.1.11",
            Abbr: "Upload Whatsapp Document |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/Upload_Whatsapp_Document",
          },
          //  {
          //   title: "",
          //   key: "9.1.9",
          //   Abbr: "De-allot |",
          //   Home_Visible: 1,
          //   url: "/autovyn/preSales/quotation/De-Allot",
          // },
          {
            title: "Approver Grid | ",
            key: "9.1.12",
            Abbr: "Approvergrid |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/Approvergrid",
          },
          {
            title: "Miss Followup view |",
            key: "9.1.13",
            Abbr: "MissLeadFollwup |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/MissLeadFollwup",
          },
          {
            title: "Vehicle Out |",
            key: "9.1.16",
            Abbr: "VEHICLE OUT  |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/vehicle_out",
          },
          {
            title: "Vehicle In |",
            key: "9.1.17",
            Abbr: "VEHICLE IN  |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/vehicle_in",
          },
          {
            title: "Excel Import |",
            key: "9.1.18",
            Abbr: "IMPORT |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/import",
          },
          {
            title: "Basic Dashboard |",
            key: "9.1.15",
            Abbr: "Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/Basic_Dashboard",
          },
          {
            title: "Detail Dashboard |",
            key: "9.1.19",
            Home_Visible: 1,
            url: "/autovyn/preSales/quotation/Dashboard_Detail",
          },
        ],
      },
      {
        title: "Discount Approval |",
        key: "1.1",
        url: "/autovyn/preSales/discount",
        children: [
          {
            title: "Booking Data View|",
            key: "1.1.1",
            Abbr: "Booking View |",
            Home_Visible: 1,
            ShortCut: "alt+c",
            url: "/autovyn/preSales/discount/booking",
          },
          {
            title: "Discount Approver Grid |",
            key: "1.1.3",
            Abbr: " Approver Grid |",
            Home_Visible: 1,
            ShortCut: "alt+d",
            url: "/autovyn/preSales/discount/approvergrid",
          },
          {
            title: "Recent Approvals |",
            key: "1.1.10",
            Abbr: "Recent Approvals |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/recentapprover",
          },
          {
            title: "Discount Re-Approval |",
            key: "1.1.6",
            Abbr: "Re-Approval |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/reapproval",
          },
          {
            title: "Discount Status For Accounts |",
            key: "1.1.5",
            Abbr: "For Accounts |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/discountaccounts",
          },
          {
            title: "Discount Dashboard |",
            key: "1.1.4",
            Abbr: "Discount Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/dashboard",
          },

          {
            title: "Discount Report User Wise |",
            key: "1.1.7",
            Abbr: "User Wise Discount |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/discountreportuser",
          },
          {
            title: "Discount Report Branch Wise |",
            key: "1.1.8",
            Abbr: "Branch Wise Discount |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/discountreportbranch",
          },
          {
            title: "Discount Detailed Report |",
            key: "1.1.9",
            Abbr: "Discount Report-1 |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/discountreport",
          },
          {
            title: "Discount Detailed Report-2 |",
            key: "1.1.12",
            Abbr: "Discount Report-2 |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/discountreports",
          },
          {
            title: "Maruti Offers |",
            key: "1.1.11",
            Abbr: "Deal Sheet |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/Maruti_Offers",
          },
          {
            title: "Set Active Models |",
            key: "1.1.13",
            Abbr: "Active Models |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/Available_Model",
          },
          {
            title: "Adnl Discount Parameter |",
            key: "1.1.14",
            Abbr: "Adnl Discount |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/Adnl_Discount_Parameter",
          },
          {
            title: "Update Approval |",
            key: "1.1.15",
            Abbr: "Update Approval |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/Update_Approval",
          },
          {
            title: "SEQUENCE|",
            key: "1.1.16",
            Abbr: "Sequence |",
            Home_Visible: 1,
            url: "/autovyn/preSales/discount/Sequence",
          },
        ],
      },
      {
        title: "Manual Discount |",
        key: "1.12",
        ShortCut: "alt+a",
        url: "/autovyn/preSales/manualdiscount",
        children: [
          {
            title: "Discount Entry |",
            key: "1.12.1",
            // ShortCut: "alt+b",
            url: "/autovyn/preSales/manualdiscount/booking",
          },
          {
            title: "Discount Grid |",
            key: "1.12.2",
            // ShortCut: "alt+c",
            url: "/autovyn/preSales/manualdiscount/discountgrid",
          },
          {
            title: "Approver Grid |",
            key: "1.12.3",
            // ShortCut: "alt+d",
            url: "/autovyn/preSales/manualdiscount/approvergrid",
          },
          {
            title: "Discount Report |",
            key: "1.12.5",
            // ShortCut: "alt+e",
            url: "/autovyn/preSales/manualdiscount/discountreport",
          },
          {
            title: "Discount Report User Wise |",
            key: "1.12.7",
            // ShortCut: "alt+f",
            url: "/autovyn/preSales/manualdiscount/discountreportuser",
          },
          {
            title: "Discount Report Branch Wise |",
            key: "1.12.8",
            // ShortCut: "alt+g",
            url: "/autovyn/preSales/manualdiscount/discountreportbranch",
          },
        ],
      },
      {
        title: "Booking Allotment |",
        key: "9.2",
        url: "/autovyn/preSales/bookingAllotment",
        children: [
          {
            title: "Booking Data View |",
            Abbr: "Booking Data |",
            Home_Visible: 1,
            ShortCut: "alt+g",
            key: "9.2.1",
            url: "/autovyn/preSales/bookingAllotment/bookingData",
          },
          {
            title: "Chassis Allotment History |",
            key: "9.2.2",
            Abbr: "Chassis History |",
            Home_Visible: 1,
            url: "/autovyn/preSales/bookingAllotment/allotmentDetails",
          },
          {
            title: "Allotment Status on Available Stock |",
            key: "9.2.3",
            Abbr: "Allotment Status |",
            Home_Visible: 1,
            ShortCut: "alt+i",
            url: "/autovyn/preSales/bookingAllotment/vehicleDetails",
          },
          {
            title: "Approver Grid |",
            key: "9.2.4",
            Abbr: "Approver Grid |",
            Home_Visible: 1,
            url: "/autovyn/preSales/bookingAllotment/approvergrid",
          },

          {
            title: "Booking Document Attachments|",
            key: "9.2.5",
            Abbr: "Booking Document Attachments |",
            Home_Visible: 1,
            ShortCut: "",
            url: "/autovyn/preSales/bookingAllotment/Booking_Doc_Attachment_View",
            // url: "/autovyn/preSales/Booking_Document_Attachment/Booking_Doc_Attachment_View",
          },
        ],
      },
      {
        title: "Booking Refund |",
        key: "1.11",
        url: "/autovyn/preSales/bookingrefund",
        children: [
          {
            title: "Process Flow |",
            key: "1.11.5",
            url: "/autovyn/preSales/bookingrefund/processflow",
          },
          {
            title: "Booking |",
            key: "1.11.1",
            url: "/autovyn/preSales/bookingrefund/bookingpage",
          },
          {
            title: "Approver Grid |",
            key: "1.11.2",
            url: "/autovyn/preSales/bookingrefund/approverGrid",
          },
          {
            title: "Branch Wise Report |",
            key: "1.11.3",
            url: "/autovyn/preSales/bookingrefund/branchReport",
          },
          {
            title: "Refund Report |",
            key: "1.11.4",
            url: "/autovyn/preSales/bookingrefund/refundreport",
          },
        ],
      },

      {
        title: "Customer Deal Sheet |",
        Abbr: "Deal Sheet |",
        Home_Visible: 1,
        key: "9.10",
        url: "/autovyn/preSales/Customer_Deal_Sheet",
        children: [
          {
            title: "Customer Deal Sheet (By DSE) |",
            Abbr: "Deal Sheet |",
            ShortCut: "alt+a",
            Home_Visible: 1,
            key: "9.10.1",
            url: "/autovyn/preSales/Deal_Sheet",
          },
          {
            title: "My Deals (DSE Wise)  |",
            key: "9.10.2",
            ShortCut: "alt+b",
            Abbr: "My Deals |",
            Home_Visible: 1,
            url: "/autovyn/preSales/Deal_Sheet/MyDeals",
          },
          {
            title: "Discount Paramters For Deal Sheet |",
            Abbr: "Discount Paramters |",
            Home_Visible: 1,
            key: "9.10.4",
            url: "/autovyn/preSales/Deal_Sheet/discount_parameters",
          },
          {
            title: "Company Offers |",
            Abbr: "Company Offers |",
            Home_Visible: 1,
            key: "9.10.5",
            url: "/autovyn/account/discount/Company_Offers",
          },
          {
            title: "Company Offers Import |",
            Abbr: "Company Offers Import |",
            Home_Visible: 1,
            key: "9.10.8",
            url: "/autovyn/preSales/Deal_Sheet/Company_Offers_Import",
          },
          {
            title: "Price List Import |",
            Abbr: "Price List Import |",
            Home_Visible: 1,
            key: "9.10.3",
            url: "/autovyn/preSales/Deal_Sheet/Price_List_Import",
          },
          {
            title: "Approver Grid |",
            key: "9.10.6",
            Abbr: "Approver Grid |",
            Home_Visible: 1,
            url: "/autovyn/preSales/Deal_Sheet/Approver_Grid",
          },
          {
            title: "Insurance Partner |",
            Abbr: "Insurance Partner |",
            Home_Visible: 1,
            key: "9.10.7",
            url: "/autovyn/preSales/Deal_Sheet/Insurance_Partner",
          },
        ],
      },

      {
        title: "Vehicle Delivery Tracker |",
        key: "9.4",
        url: "/autovyn/preSales/Vehicle_Delivery_Tracker",
        children: [
          {
            title: "Vehicle Docket Entry |",
            key: "9.4.1",
            Abbr: "Entry |",
            Home_Visible: 1,
            ShortCut: "alt+j",
            url: "/autovyn/preSales/icmTracker",
          },
          {
            title: "Vehicle Docket View |",
            key: "9.4.2",
            Abbr: "View |",
            Home_Visible: 1,
            ShortCut: "alt+k",
            url: "/autovyn/preSales/icmTracker/vehicleView",
          },
          {
            title: "Date Wise Delivery View |",
            key: "9.4.3",
            Abbr: "Delivery View |",
            Home_Visible: 1,
            url: "/autovyn/preSales/icmTracker/DeliveryView",
          },
          {
            title: "Reports & Analytics |",
            key: "9.4.4",
            Abbr: "Report |",
            Home_Visible: 1,
            url: "/autovyn/preSales/icmTracker/Report",
          },
        ],
      },
      {
        title: "Manual Gatepass |",
        key: "9.12",
        url: "/autovyn/preSales/Manual_Gatepass_chart",
        children: [
          {
            title: "Manual Gatepass |",
            key: "9.12.1",
            ShortCut: "alt+n",
            url: "/autovyn/preSales/Manual_Gatepass/Manual_Gatepass_Form",
          },
          {
            title: "View Manual Gatepass |",
            key: "9.12.2",
            ShortCut: "alt+o",
            url: "/autovyn/preSales/Manual_Gatepass/Gatepass_View",
          },
        ],
      },
      {
        title: "Stock Management |",
        key: "9.8",
        url: "/autovyn/preSales/Stock_Management",
        children: [
          {
            title: "Stock Input |",
            key: "9.8.1",
            url: "/autovyn/preSales/Stock_Management/Stock_Input",
          },
          {
            title: "Live Stock |",
            key: "9.8.2",
            url: "/autovyn/preSales/Stock_Management/Live_Stock",
          },
          {
            title: "Delivered Vehicles |",
            key: "9.8.5",
            url: "/autovyn/preSales/Stock_Management/Delivered_Vehicles",
          },
          {
            title: "Qr Scan |",
            key: "9.8.3",
            url: "/autovyn/preSales/Stock_Management/Qr_Scan",
          },
          {
            title: "Internal Branch Master |",
            key: "9.8.4",
            url: "/autovyn/preSales/Stock_Management/Internal_Branch_Master",
          },
          {
            title: "Approver Grid |",
            key: "9.8.6",
            url: "/autovyn/preSales/Stock_Management/approvergrid",
          },
        ],
      },
      {
        title: "New Car Audit |",
        key: "9.6",
        url: "/autovyn/preSales/New_Car_Audit",
        children: [
          {
            title: "Audit |",
            key: "9.6.1",
            url: "/autovyn/preSales/newCarAudit",
          },
          {
            title: "Audit Scan |",
            key: "9.6.2",
            url: "/autovyn/preSales/newCarAuditScan",
          },
          {
            title: "Audit Report |",
            key: "9.6.3",
            url: "/autovyn/preSales/auditReport",
          },
        ],
      },
      {
        title: "Customer Payment Tracker |",
        key: "9.9",
        url: "/autovyn/preSales/Customer_Payment_Tracker",
        children: [
          {
            title: "Add Payment |",
            key: "9.9.1",
            Abbr: "Add Payment |",
            Home_Visible: 1,
            ShortCut: "alt+l",
            url: "/autovyn/preSales/Payment_Tracker",
          },
          {
            title: "Approver Grid |",
            Abbr: "Approver Grid |",
            Home_Visible: 1,
            ShortCut: "alt+m",
            key: "9.9.2",
            url: "/autovyn/preSales/Payment_Tracker/Approver_Grid",
          },
          {
            title: "Dashboard |",
            key: "9.9.3",
            Abbr: "Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/preSales/Payment_Tracker/dashboard",
          },
        ],
      },

      {
        title: "RTO |",
        key: "9.14",
        url: "/autovyn/preSales/Rto_chart",
        children: [
          {
            title: "ICM VIEW |",
            key: "9.14.1",
            url: "/autovyn/preSales/RTO_VIEW",
          },
          // {
          //   title: "",
          //   key: "9.14.2",
          //   url: "/autovyn/preSales/RTO",
          // },
        ],
      },
    ],
  },
  {
    title: "Sales",
    url: "/autovyn/sales",
    ShortCut: "alt+l",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <FaTag size={30} className="" title="Sales" /> */}
        <Image src="/sidebaricon/Sales.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "17",
    children: [
      {
        title: "MGA Approval (Post Delivery) |",
        key: "10.1.1",
        url: "/autovyn/sales/MGA_Approval",
        children: [
          {
            title: "Process Flow |",
            key: "10.1.6",
            url: "/autovyn/sales/MGA_Approval/MGAApproval/Processflow",
            ShortCut: "alt+a",
          },
          {
            title: "MGA Request Form |",
            key: "10.1.2",
            ShortCut: "alt+b",
            url: "/autovyn/sales/MGA_Approval/MGAApproval",
          },
          {
            title: "MGA View |",
            key: "10.1.3",
            ShortCut: "alt+c",
            url: "/autovyn/sales/MGA_Approval/MGAApproval/MGAView",
          },
          {
            title: "MGA Approval |",
            ShortCut: "alt+d",
            key: "10.1.4",
            url: "/autovyn/sales/MGA_Approval/MGAApproval/ApproverGrid",
          },
          {
            title: "MGA Details |",
            key: "10.1.5",
            ShortCut: "alt+e",
            url: "/autovyn/sales/MGA_Approval/MGAApproval/MGADetails",
          },
          {
            title: "MGA Update |",
            key: "10.1.8",
            ShortCut: "alt+f",
            url: "/autovyn/sales/MGA_Approval/MGAApproval/MGAUpdate",
          },
          {
            title: "Report |",
            key: "10.1.7",
            ShortCut: "alt+g",
            url: "/autovyn/sales/MGA_Approval/MGAApproval/Reports",
          },
          {
            title: "Dashboard |",
            key: "10.1.9",
            url: "/autovyn/sales/MGA_Approval/MGAApproval/Dashboards",
          },
        ],
      },
      {
        title: "Inventory Management |",
        key: "1.13",
        url: "/autovyn/sales/Inventory_chart",
        children: [
          {
            title: "Process Flow |",
            key: "1.13.16",
            url: "/autovyn/sales/Inventory_chart/inventory/ProcessFlow",
          },
          {
            title: "Ledger Masters |",
            key: "1.13.1",
            url: "/autovyn/sales/Inventory_chart/inventory",
          },
          {
            title: "View Item Master |",
            key: "1.13.2",
            url: "/autovyn/sales/Inventory_chart/inventory/ItemViewMaster",
          },
          {
            title: "Item Master |",
            key: "1.13.3",
            url: "/autovyn/sales/Inventory_chart/inventory/itemMaster",
          },
          {
            title: "Items Excel Import |",
            key: "1.13.4",
            url: "/autovyn/sales/Inventory_chart/inventory/itemMasterExcel",
          },
          {
            title: "BranchWise Opening Excel Import |",
            key: "1.13.15",
            url: "/autovyn/sales/Inventory_chart/inventory/Branchwise_Opening_Excel_Import",
          },
          {
            title: "Purchase Entry |",
            key: "1.13.5",
            url: "/autovyn/sales/Inventory_chart/inventory/purchase",
          },
          {
            title: "Sale Entry |",
            key: "1.13.6",
            url: "/autovyn/sales/Inventory_chart/inventory/sale",
          },
          {
            title: "Purchase View |",
            key: "1.13.7",
            url: "/autovyn/sales/Inventory_chart/inventory/view",
          },
          {
            title: "Sale View |",
            key: "1.13.9",
            url: "/autovyn/sales/Inventory_chart/inventory/viewSale",
          },
          {
            title: "Item Wise Transaction |",
            key: "1.13.8",
            url: "/autovyn/sales/Inventory_chart/inventory/ItemWiseTransaction",
          },
          {
            title: "Cancel Entry |",
            key: "1.13.10",
            url: "/autovyn/sales/Inventory_chart/inventory/entryCancel",
          },
          {
            title: "Stock Transfer - Out |",
            key: "1.13.11",
            url: "/autovyn/sales/Inventory_chart/inventory/Trfout",
          },
          {
            title: "Stock Transfer - Out View|",
            key: "1.13.17",
            url: "/autovyn/sales/Inventory_chart/inventory/Stock_Transfer_OutView",
          },
          {
            title: "Stock Transfer - In |",
            key: "1.13.12",
            url: "/autovyn/sales/Inventory_chart/inventory/TrfIn",
          },
          {
            title: "Stock Transfer - In View|",
            key: "1.13.18",
            url: "/autovyn/sales/Inventory_chart/inventory/Stock_Transfer_InView",
          },
          {
            title: "Item Ledger View |",
            key: "1.13.13",
            url: "/autovyn/sales/Inventory_chart/inventory/ItemLedgerView",
          },
          {
            title: "Purchase Import |",
            key: "1.13.14",
            url: "/autovyn/sales/Inventory_chart/inventory/purchaseImport",
          },
        ],
      },
      {
        title: "Cost Sheet (ICM) |",
        key: "17.1",
        url: "/autovyn/sales/ICM_Cost_Sheet",
        children: [
          {
            title: "Vehicle Checklist (Pending List) |",
            key: "17.1.1",
            Abbr: "ICM Pending |",
            Home_Visible: 1,
            ShortCut: "alt+a",
            url: "/autovyn/sales/ICM_Cost_Sheet/IcmPendingList",
          },
          {
            title: "Vehicle Checklist (Non-Delivered Vech.) |",
            key: "17.1.2",
            Abbr: "ICM Non-Delivered |",
            Home_Visible: 1,
            ShortCut: "alt+b",
            url: "/autovyn/sales/ICM_Cost_Sheet/IcmNonDelList",
          },
          {
            title: "Vehicle Checklist (Delivered Vech.) |",
            key: "17.1.3",
            Abbr: "ICM Delivered |",
            ShortCut: "alt+c",
            Home_Visible: 1,
            url: "/autovyn/sales/ICM_Cost_Sheet/IcmDelList",
          },
          {
            title: "Vehicle Checklist (At a Glance All ) |",
            key: "17.1.4",
            Abbr: "ICM All |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
            border: true,
          },
          {
            title: "ICM Manual Entry (Direct Billing) |",
            key: "17.1.5",
            Abbr: "ICM Manual |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICM_Cost_Sheet/mainPage",
          },
          {
            title: "ICM Bulk Document Upload |",
            key: "17.1.6",
            Abbr: "Document Upload |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
        ],
      },
      {
        title: "Manual Invoice |",
        key: "17.2",
        url: "/autovyn/sales/Manual_Invoice",
        children: [
          {
            title: "ICM Pending Invoices |",
            key: "17.2.1",
            Abbr: "Pending Inovice |",
            Home_Visible: 1,
            ShortCut: "alt+d",
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Manual Invoice View |",
            key: "17.2.2",
            Abbr: "Invoice View |",
            Home_Visible: 1,
            ShortCut: "alt+e",
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Vehicle Sale Register |",
            key: "17.2.3",
            Abbr: "Sale Register |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Download Bulk Invoices |",
            key: "17.2.4",
            Abbr: "Download Bulk Invoices |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
        ],
      },
      {
        title: "MSIL Offer Upload |",
        key: "17.4",
        url: "/autovyn/sales/MSIL_Offer_Upload",
        children: [
          {
            title: "Consumer Offer Upload |",
            key: "17.4.1",
            Abbr: "Consumer Offer |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Exchange Offer Upload |",
            key: "17.4.2",
            Abbr: "Exchange Offer |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Corporate Offer Upload |",
            key: "17.4.3",
            Abbr: "Corporate Offer  |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Vehicle Price List Upload |",
            key: "17.4.4",
            Abbr: "Vehicle Price List |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
        ],
      },
      {
        title: "Finance Payout |",
        key: "1.2",
        url: "/autovyn/sales/Finance_Payout",
        children: [
          {
            title: "Process Flow |",
            key: "1.2.13",
            Abbr: "Process Flow |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/ProcessFlow",
          },
          {
            title: "Dashboard |",
            key: "1.2.1",
            Abbr: "Dashboard |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout",
          },
          {
            title: "All Invoices (Opt. for Convert Fin. Type) |",
            key: "1.2.12",
            Abbr: "All Invoices |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/convertfinancer",
          },
          {
            title: "Payout Details Pending |",
            key: "1.2.3",
            Abbr: "Payout Details Pending |",
            Home_Visible: 1,
            ShortCut: "alt+i",
            url: "/autovyn/sales/payout/payoutpendingdata",
          },
          {
            title: "Payout Documents (Upload & Email) |",
            key: "1.2.4",
            Abbr: "Documents Upload |",
            Home_Visible: 1,
            ShortCut: "alt+j",
            url: "/autovyn/sales/payout/payoutdocument",
          },
          {
            title: "Pending Pre-Invoice |",
            Abbr: "Pending Pre-Invoice |",
            Home_Visible: 1,
            ShortCut: "alt+k",
            key: "1.2.14",
            url: "/autovyn/sales/payout/payoutpreinvoice",
          },
          {
            title: "Pending Invoice |",
            key: "1.2.5",
            Abbr: "Pending Invoice |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/payoutinvoicepending",
          },
          {
            title: "Pending Payout |",
            key: "1.2.6",
            Abbr: "Pending Payout |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/payoutpaymentpending",
          },
          {
            title: "Booster Invoice |",
            key: "1.2.20",
            Abbr: "Booster Invoice |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/Booster_Invoice",
          },
          {
            title: "Payout Received |",
            key: "1.2.7",
            Abbr: "Payout Received |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/payoutpaymentreceived",
          },
          {
            title: "All Invoice View |",
            key: "1.2.19",
            Abbr: "All Invoice View |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/Invoice_View",
          },
          {
            title: "All Pre-Invoice View |",
            key: "1.2.18",
            Abbr: "All Pre-Invoice View |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/PreInvoice_View",
          },
          {
            title: "Chassis Wise Detailed Report |",
            key: "1.2.21",
            Abbr: "Chassis Wise Detailed Report |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/Chassis_Detailed_Report",
          },
          {
            title: "Invoice Detailed Report |",
            key: "1.2.22",
            Abbr: "Invoice Detailed Report |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/Inv_Detailed_Report",
          },
          {
            title: "Finance Report |",
            key: "1.2.8",
            Abbr: "Finance Report |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/payoutreport",
          },
          {
            title: "RAW File For Report |",
            key: "1.2.17",
            Abbr: "RAW File For Report |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/Finpayout_Report",
          },
          // {
          //   title: "Master Report |",
          //   key: "1.2.15",
          //   url: "/autovyn/sales/payout/FlDP",
          // },
          // {
          //   title: "Variance Report |",
          //   key: "1.2.11",
          //   url: "/autovyn/sales/payout/variancereport",
          // },
          {
            title: "Payout Report (Channel Wise) |",
            key: "1.2.16",
            Abbr: "Payout Report (Channel Wise) |",
            Home_Visible: 1,
            url: "/autovyn/sales/payout/payoutreportsegment",
          },
          
        ],
      },
      {
        title: "MSIL RECEIVABLE |",
        key: "17.5",
        url: "/autovyn/sales/MSIL_RECEIVABLE",
        children: [
          // {
          //   title: "MSIL Consumer Offer Excel Upload |",
          //   key: "17.5.1",
          //   Abbr: "Consumer Offer Upload |",
          //   ShortCut: "alt+l",
          //   Home_Visible: 1,
          //   url: "/autovyn/sales/MSIL_RECEIVABLE/Consumer_Offer_Upload",
          // },
          // {
          //   title: "MSIL Consumer Form |",
          //   key: "17.5.2",
          //   Abbr: "Consumer Offer Form |",
          //   ShortCut: "alt+m",
          //   Home_Visible: 1,
          //   url: "/autovyn/sales/MSIL_RECEIVABLE/Consumer_Offer_Form",
          // },
          // {
          //   title: "Vahan Excel Import |",
          //   key: "17.5.3",
          //   Abbr: "Vahan Import |",
          //   Home_Visible: 1,
          //   url: "/autovyn/sales/MSIL_RECEIVABLE/Vahan_Excel_Import",
          // },
          {
            title: "Consumable Receivable Tracker |",
            key: "17.5.1",
            Abbr: "Consumable Receivable |",
            Home_Visible: 1,
            url: "/autovyn/sales/MSIL_RECEIVABLE/Consumer_Receivable",
          },
          {
            title: "New Car Profitablity Margin Setup |",
            key: "17.5.2",
            Abbr: "New Car Profitablity Margin Setup |",
            Home_Visible: 1,
            url: "/autovyn/sales/MSIL_RECEIVABLE/New_Car_Profitablity_Margin_Setup",
          },
          {
            title: "LumSum Offer Head |",
            key: "17.5.3",
            Abbr: "LumSum Offer Head |",
            Home_Visible: 1,
            url: "/autovyn/sales/MSIL_RECEIVABLE/Lumsum_offer_head",
          },
        ],
      },
      {
        title: "Reports |",
        key: "17.3",
        url: "/autovyn/sales/Reports",
        children: [
          {
            title: "ICM Register |",
            key: "17.3.1",
            Abbr: "ICM Register |",
            Home_Visible: 1,
            ShortCut: "alt+f",
            url: "/autovyn/sales/Reports/ICM_Register",
          },
          {
            title: "ICM Delivery Register | ",
            key: "17.3.2",
            Abbr: "Delivery Register |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Outstanding Reports |",
            key: "17.3.3",
            Abbr: "Outstanding Reports |",
            Home_Visible: 1,
            ShortCut: "alt+g",
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Finance Outstanding Reports |",
            key: "17.3.4",
            Abbr: "Finance Outstanding Reports |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
          {
            title: "Pending Finance Posting View |",
            key: "17.3.5",
            Abbr: "Pending Finance Posting |",
            Home_Visible: 1,
            url: "/autovyn/sales/ICMPayableMapper",
          },
        ],
      },
    ],
  },
  {
    title: "Payroll",
    url: "/autovyn/payroll",
    ShortCut: "alt+y",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <FaUsers size={30} className="" title="Payroll" /> */}
        <Image src="/sidebaricon/Payroll.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "2",
    children: [
      {
        title: "Masters |",
        key: "2.1",
        url: "/autovyn/payroll/Master",
        children: [
          {
            title: "Employee Master |",
            key: "2.1.1",
            url: "/autovyn/payroll/Master/Employee_Master",
            ShortCut: "alt+a",
          },
          {
            title: "Employee View |",
            key: "2.1.2",
            ShortCut: "alt+b",
            url: "/autovyn/payroll/Master/Employee_Master_View",
          },
          {
            title: "Salary Approver Grid |",
            key: "2.1.9",
            url: "/autovyn/payroll/Master/Salary_Approver_Grid",
          },
          {
            title: "Employee Master With Basic Info |",
            key: "2.1.3",
            ShortCut: "alt+c",
            url: "/autovyn/payroll/Master/Emp_Master_Basic_Info",
          },
          {
            title: "Employee At a Glance |",
            key: "2.1.4",
            url: "/autovyn/payroll/Master/Employee_At_a_Glance",
          },
          {
            title: "Employee Salary Structure |",
            key: "2.1.5",
            url: "/autovyn/payroll/Master/Employee_Salary_Structure",
          },
          // {
          //   title: "Miscellaneous Masters|",
          //   key: "2.1.6",
          //   ShortCut: "alt+d",
          //   url: "/autovyn/payroll/Master/Miscellaneous_Masters",
          // },
          {
            title: "HR Master |",
            key: "2.1.7",
            ShortCut: "alt+e",
            url: "/autovyn/payroll/Master/HR_Master",
          },
          {
            title: "WishWell |",
            key: "2.1.8",
            url: "/autovyn/payroll/Master/wishwell",
          },
        ],
      },
      {
        title: "Recruitment Process |",
        key: "2.2",
        url: "/autovyn/payroll/Recruitment_Process",
        children: [
               {
            title: "Processflow",
            key: "2.2.10",
            Abbr: "Processflow |",
            Home_Visible: 1,
            url: "/autovyn/payroll/Recruitment_Process/Processflow",
          },
          {
            title: "Create Job Opening |",
            key: "2.5.4",
            ShortCut: "alt+f",
            url: "/autovyn/payroll/Recruitment_Process/Job_Opening",
          },
          {
            title: "Candidate Registration Form |",
            key: "2.2.2",
            ShortCut: "alt+g",
            url: "/autovyn/payroll/Recruitment_Process/Candidate_Registratio_Form",
          },
          // {
          //   title: "",
          //   key: "2.2.3",
          //   url: "/autovyn/payroll/Recruitment_Process/Shortlisted_Candidate",
          // },
          {
            title: "Resume Bank |",
            key: "2.5.1",
            ShortCut: "alt+i",
            url: "/autovyn/payroll/Recruitment_Process/Resume_Bank",
          },
          {
            title: "Shortlisted Applications |",
            key: "2.5.5",
            url: "/autovyn/payroll/Recruitment_Process/Shortlisted_Applications",
          },
          {
            title: "Interview Scheduling |",
            key: "2.2.6",
            url: "/autovyn/payroll/Recruitment_Process/Interview_Scheduling",
          },
          {
            title: "Interview QRCode |",
            key: "2.2.7",
            url: "/autovyn/payroll/Recruitment_Process/Interview_QRCode",
          },
          {
            title: "Bulk Resume Upload |",
            key: "2.2.8",
            url: "/autovyn/payroll/Recruitment_Process/Bulk_Resume_Upload",
          },
          {
            title: "Search Resume |",
            key: "2.2.9",
            url: "/autovyn/payroll/Recruitment_Process/Resume_View",
          },
        ],
      },
      {
        title: "OnBoarding |",
        key: "2.3",
        url: "/autovyn/payroll/OnBoarding",
        children: [
          {
            title: "Letter Template Creator |",
            key: "2.3.1",
            url: "/autovyn/payroll/OnBoarding/Letter_Creator",
            ShortCut: "alt+j",
          },
          {
            title: "Print Letter |",
            key: "2.3.2",

            url: "/autovyn/payroll/OnBoarding/Print_Letter",
          },
          {
            title: "Document Management |",
            key: "2.3.3",
            ShortCut: "alt+k",
            url: "/autovyn/payroll/OnBoarding/Document_Management",
          },
          {
            title: "Document View |",
            key: "2.3.4",
            ShortCut: "alt+l",
            url: "/autovyn/payroll/OnBoarding/Documents_View",
          },
          {
            title: "Employee Asset |",
            key: "2.3.5",
            url: "/autovyn/payroll/OnBoarding/Employee_Asset",
          },
          {
            title: "Employee Asset Reports |",
            key: "2.3.6",
            url: "/autovyn/payroll/OnBoarding/Employee_Asset_Reports",
          },
          {
            title: "Import Asset |",
            key: "2.3.7",
            url: "/autovyn/payroll/OnBoarding/Import_Asset",
          },
          {
            title: "HR Policies |",
            key: "2.3.8",
            url: "/autovyn/payroll/OnBoarding/HR_Policies",
          },
          {
            title: "HR Policies View |",
            key: "2.3.9",
            url: "/autovyn/payroll/OnBoarding/HR_Policies_View",
          },
          {
            title: "Policies Logs Report |",
            key: "2.3.10",
            url: "/autovyn/payroll/OnBoarding/Policies_Report",
          },
        ],
      },
      {
        title: "HCM |",
        key: "2.4",
        url: "/autovyn/payroll/HCM",
        children: [
          {
            title: "Employee Location Transfer |",
            key: "2.4.1",
            ShortCut: "alt+m",
            url: "/autovyn/payroll/HCM/Employee_Location_Transfer",
          },
          {
            title: "Separation Date Update |",
            key: "2.4.2",
            url: "/autovyn/payroll/HCM/Separation_Date_Update",
          },
          {
            title: "Employee Reference Check |",
            key: "2.4.3",
            ShortCut: "alt+n",
            url: "/autovyn/payroll/HCM/Reference_Check_Form",
          },
          {
            title: "Employee Reference View |",
            key: "2.4.4",
            url: "/autovyn/payroll/HCM/Reference_Check_Form/Reference_View",
          },
          {
            title: "Manpower Budget Dashboard |",
            key: "2.4.5",
            url: "/autovyn/payroll/HCM/Manpower_Budget_Dashboard",
          },
          {
            title: "Manpower Budget Creation |",
            key: "2.4.6",
            url: "/autovyn/payroll/HCM/Manpower_Budget_Creation",
          },
          {
            title: "Employee Attrition Ratio |",
            key: "2.4.7",
            url: "/autovyn/payroll/HCM/Employee_Attrition_Ratio",
          },
          {
            title: "Employee Vacant Position |",
            key: "2.4.8",
            url: "/autovyn/payroll/HCM/Employee_Vacant_Position",
          },
          {
            title: "Employee Hierarchy View |",
            key: "2.4.9",
            url: "/autovyn/payroll/HCM/Employee_Hierarchy_View",
          },
          {
            title: "Employee Salary Review |",
            key: "2.4.10",
            url: "/autovyn/payroll/HCM/Employee_Salary_Review",
          },
          {
            title: "Employee Appraisal |",
            key: "2.4.11",
            url: "/autovyn/payroll/HCM/Employee_Appraisal",
          },
          {
            title: "Employee Appraisal View |",
            key: "2.4.12",
            url: "/autovyn/payroll/HCM/Employee_Appraisal_View",
          },
        ],
      },
      {
        title: "Attendance Punch |",
        key: "2.5",
        url: "/autovyn/payroll/Attendance_Punch",
        children: [
          {
            title: "Attendance Calendar |",
            key: "2.2.4",
            ShortCut: "alt+o",
            url: "/autovyn/payroll/Attendance_Punch/Attendance_Calendar",
          },
          {
            title: "Add Attendance |",
            key: "2.5.2",
            ShortCut: "alt+p",
            url: "/autovyn/payroll/Attendance_Punch/Add_Attendance",
          },
          {
            title: "Attendance Punching Approval |",
            key: "2.5.3",
            url: "/autovyn/payroll/Attendance_Punch/Attendance_Punching_Approval",
          },
          {
            title: "Mispunch Request |",
            key: "2.2.1",
            ShortCut: "alt+q",
            url: "/autovyn/payroll/Attendance_Punch/Mispunch_Request",
          },
          {
            title: "Mispunch Approval Grid |",
            key: "2.2.5",
            ShortCut: "alt+r",
            url: "/autovyn/payroll/Attendance_Punch/Mispunch_Approval_Grid",
          },
          {
            title: "Mispunch Dashboard |",
            key: "2.5.6",
            url: "/autovyn/payroll/Attendance_Punch/Mispunch_Dashboard",
          },
          {
            title: "Leave Request |",
            key: "2.5.7",
            url: "/autovyn/payroll/Attendance_Punch/Leave_Request",
          },
          {
            title: "Leave Approval Grid |",
            key: "2.5.8",
            url: "/autovyn/payroll/Attendance_Punch/Leave_Approval_Grid",
          },
                     {
            title: "Shift Approval Grid |",
            key: "2.5.12",
            url: "/autovyn/payroll/Attendance_Punch/Shift_Approver_Grid",
          },
          // {
          //   title: "Mispunch Report |",
          //   key: "2.5.12",
          //   url: "/autovyn/payroll/Attendance_Punch/Mispunch_Report",
          // },
          {
            title: "Attendance Tracking |",
            key: "2.5.10",
            url: "/autovyn/payroll/Attendance_Punch/Attendance_Tracking",
          },
          {
            title: "Attendance Tracking 1 |",
            key: "2.5.11",
            url: "/autovyn/payroll/Attendance_Punch/Attendance_Tracking1",
          },

          {
            title: "Self Attendance View |",
            key: "2.6.12",
            url: "/autovyn/payroll/Attendance_Punch/Self_Attendance_View",
          },
        ],
      },
      {
        title: "ARS |",
        key: "2.6",
        url: "/autovyn/payroll/ARS",
        children: [
          {
            title: "Online Mark Attendance |",
            key: "2.6.1",
            url: "/autovyn/payroll/ARS/Online_Mark_Attendance",
          },
          {
            title: "Attendance Regularization |",
            key: "2.6.2",
            ShortCut: "alt+t",
            url: "/autovyn/payroll/ARS/Attendance_Regularization",
          },
          // {
          //   title: "Mobile App Approval|",
          //   key: "2.6.3",
          //   url: "/autovyn/payroll/ARS/Mobile_App_Attendance_Regularization",
          // },

          {
            title: "Reset Attn. From Machine Logs |",
            key: "2.6.4",
            url: "/autovyn/payroll/ARS/Reset_Attendance_1",
          },
          {
            title: "Attn. Calculation By Branch |",
            key: "2.6.5",
            url: "/autovyn/payroll/ARS/Attendance_Calculation_By_Branch",
          },
          {
            title: "Attn. Calculation By Region |",
            key: "2.6.6",
            url: "/autovyn/payroll/ARS/Attendance_Calculation_By_Region",
          },
          {
            title: "Attn. Calculation From Excel |",
            key: "2.6.7",
            url: "/autovyn/payroll/ARS/Attendance_Calculation_From_Excel",
          },
          {
            title: "Attn. Calculation With CompOff |",
            key: "2.6.8",
            url: "/autovyn/payroll/ARS/Attendance_Calculation_With_CompOff",
          },
          // {
          //   title: "Attn. Calculation |",
          //   key: "2.6.5",
          //   url: "/autovyn/payroll/ARS/Attendance_Calculation_1",
          // },
          // {
          //   title: "Attn. Calculation For Region |",
          //   key: "2.6.6",
          //   url: "/autovyn/payroll/ARS/Attendance_Calculation_3",
          // },

          // {
          //   title: "Attn. Calculation From Excel |",
          //   key: "2.6.7",
          //   url: "/autovyn/payroll/ARS/Attendance_Calculation_4",
          // },
          // {
          //   title: "Attn. Calculation With CompOff |",
          //   key: "2.6.8",
          //   url: "/autovyn/payroll/ARS/Attendance_Calculation_5",
          // },
          {
            title: "Attendance Lock |",
            key: "2.6.9",
            url: "/autovyn/payroll/ARS/Attendance_Lock",
          },
          {
            title: "Attendance Detailed Report|",
            key: "2.8.7",
            url: "/autovyn/payroll/ARS/Attendance_Detailed_Report",
          },
          {
            title: "Attendance Summary Report |",
            key: "2.6.11",
            url: "/autovyn/payroll/ARS/Attendance_Summary_Report",
          },
        ],
      },
      {
        title: "Payroll |",
        key: "2.8",
        url: "/autovyn/payroll/Payroll",
        children: [
          {
            title: "Employee Deduction |",
            ShortCut: "alt+w",
            key: "2.8.1",
            url: "/autovyn/payroll/Payroll/Employee_Deduction",
          },
          {
            title: "Employee Deduction View |",
            key: "2.8.2",
            ShortCut: "alt+x",
            url: "/autovyn/payroll/Payroll/Employee_Deduction_View",
          },
          {
            title: "Salary Disbursement |",
            key: "2.8.3",
            ShortCut: "alt+y",
            url: "/autovyn/payroll/Payroll/Salary_Disbursement",
          },
          {
            title: "Salary Calculation (By Excel) |",
            key: "2.8.4",
            url: "/autovyn/payroll/Payroll/Salary_Calculation_By_Excel",
          },
          {
            title: "Salary Calculation (All Locations) |",
            key: "2.8.5",
            url: "/autovyn/payroll/Payroll/Salary_Calculation_By_location",
          },
          {
            title: "Salary Calculation (Selected Region) |",
            key: "2.8.6",
            url: "/autovyn/payroll/Payroll/Salary_Calculation_By_Region",
          },
          {
            title: "Salary Payslip |",
            key: "2.6.10",
            url: "/autovyn/payroll/Payroll/Salary_Payslip",
          },
          // {
          //   title: "Salary Reports |",
          //   key: "2.8.8",
          //   url: "/autovyn/payroll/Payroll/Salary_Reports",
          // },
          {
            title: "Salary Bank Transfer Sheet |",
            key: "2.8.9",
            url: "/autovyn/payroll/Payroll/Salary_Bank_Transfer_Sheet",
          },
          {
            title: "Salary Lock |",
            key: "2.8.10",
            url: "/autovyn/payroll/Payroll/Salary_Lock",
          },
          {
            title: "PF Structure |",
            key: "2.8.11",
            url: "/autovyn/payroll/Payroll/PF_Structure",
          },
          {
            title: "Self Salary Slip |",
            key: "2.8.12",
            url: "/autovyn/payroll/Payroll/SelfSalarySlip",
          },
          {
            title: "Release Note |",
            key: "2.8.13",
            url: "/autovyn/payroll/Payroll/Release_Note",
          },
        ],
      },
      {
        title: "Reports |",
        key: "2.16",
        url: "/autovyn/payroll/reports",
        children: [
          {
            title: "Attendance Single Line Report |",
            key: "2.16.1",
            url: "/autovyn/payroll/reports/Attendance_Single_Line_Report",
          },
          {
            title: "Multi Line Attendance Report |",
            key: "2.16.2",
            url: "/autovyn/payroll/reports/Multi_Line_Attendance_Report",
          },
          {
            title: "Over Time Report |",
            key: "2.16.3",
            url: "/autovyn/payroll/reports/Over_Time_Report",
          },
          {
            title: "GatePass Report |",
            key: "2.16.4",
            url: "/autovyn/payroll/reports/GatePass_Report",
          },
          {
            title: "Mobile Attendance Report |",
            key: "2.16.5",
            url: "/autovyn/payroll/reports/Mobile_Attendance_Report",
          },
          {
            title: "Salary Report |",
            key: "2.16.6",
            url: "/autovyn/payroll/reports/Salary_Report",
          },
          {
            title: "Salary Report With All status |",
            key: "2.16.7",
            url: "/autovyn/payroll/reports/Salary_Report_With_All_status",
          },
          {
            title: "Daily Machine Punching Report |",
            key: "2.16.8",
            url: "/autovyn/payroll/reports/Daily_Machine_Punching_Report",
          },
          {
            title: "Leave Balance Report |",
            key: "2.16.9",
            url: "/autovyn/payroll/reports/Leave_Balance_Report",
          },
          {
            title: "Salary Structure Report |",
            key: "2.16.10",
            url: "/autovyn/payroll/reports/SalaryStructuer_Report",
          },

          {
            title: "Employee Rejection Report |",
            key: "2.16.11",
            url: "/autovyn/payroll/reports/Employee_Rejection_Report",
          },
          {
            title: "Manual Attendance Report |",
            key: "2.16.12",
            url: "/autovyn/payroll/reports/Manual_Attendance_Report",
          },
          {
            title: "Attendance Performance Register |",
            key: "2.5.9",
            url: "/autovyn/payroll/reports/Attendance_Performance_Register",
          },
          {
            title: "Monthly Salary Register |",
            key: "2.16.14",
            url: "/autovyn/payroll/reports/monthlySalary",
          },
          {
            title: "Detail EmployeeMaster Report |",
            key: "2.16.13",
            url: "/autovyn/payroll/reports/Detail_EmployeeMaster_Report",
          },
          {
            title: "Management Report |",
            key: "2.16.15",
            url: "/autovyn/payroll/reports/management",
          },
          {
            title: "Department Wise Report |",
            key: "2.16.16",
            url: "/autovyn/payroll/reports/DepWiseReport",
          },
          {
            title: "Employee Month Report |",
            key: "4.6.1",
            ShortCut: "alt+l",
            url: "/autovyn/payroll/reports/EmpMonthReport",
          },
          {
            title: "Retail PerFormance Report |",
            key: "2.16.17",
            ShortCut: "",
            url: "/autovyn/payroll/reports/RetailPerFormanceReport",
          },
          {
            title: "PerFormance Report |",
            key: "2.16.18",
            ShortCut: "",
            url: "/autovyn/payroll/reports/PerFormanceReport",
          },
          {
            title: "Attendance Without Salary Report |",
            key: "2.16.19",
            ShortCut: "",
            url: "/autovyn/payroll/reports/Attendance_Without_Salary",
          },
           {
            title: "Shift History Report |",
            key: "2.16.20",
            ShortCut: "",
            url: "/autovyn/payroll/reports/shift_history",
          },
        ],
      },
      {
        title: "Excel Import |",
        key: "2.7",
        url: "/autovyn/payroll/Excel_Import",
        children: [
          {
            title: "Employee Master Import |",
            key: "2.7.1",
            ShortCut: "alt+u",
            url: "/autovyn/payroll/Excel_Import/Employee_Master_Import",
          },
          {
            title: "Salary Structure Import |",
            key: "2.7.2",
            ShortCut: "alt+v",
            url: "/autovyn/payroll/Excel_Import/Salary_Structure_Import",
          },
          {
            title: "Employee Shift Import |",
            key: "2.7.3",
            url: "/autovyn/payroll/Excel_Import/Employee_Shift_Import",
          },
          {
            title: "Bulk Roaster Creation |",
            key: "2.7.4",
            url: "/autovyn/payroll/Excel_Import/Bulk_Roaster_Creation",
          },
          {
            title: "Salary Attendance Data From Excel Import |",
            key: "2.7.5",
            url: "/autovyn/payroll/Excel_Import/Salary_Attendance_Data_Import",
          },
          {
            title: "Import Salary Sheet |",
            key: "2.7.6",
            url: "/autovyn/payroll/Excel_Import/Import_Salary_Sheet",
          },
          {
            title: "Employee Deductions Import |",
            key: "2.7.7",
            url: "/autovyn/payroll/Excel_Import/Employee_Deductions_Import",
          },
          {
            title: "Employee Incentive Import |",
            key: "2.7.8",
            url: "/autovyn/payroll/Excel_Import/Employee_Incentive_Import",
          },
          {
            title: "Required Fields Update EmpMstr Import |",
            key: "2.7.9",
            ShortCut: "",
            url: "/autovyn/payroll/Excel_Import/ReqFieldsUpdate_EmpMaster",
          },
        ],
      },
      {
        title: "Compliance |",
        key: "2.9",
        url: "/autovyn/payroll/Compliance",
        children: [
          {
            title: "Provident Fund . |",
            key: "2.9.1",
            ShortCut: "alt+z",
            url: "/autovyn/payroll/Compliance/Provident_Fund",
          },
          {
            title: "ESIC .|",
            key: "2.9.2",
            url: "/autovyn/payroll/Compliance/ESIC",
          },
          {
            title: "Professional Tax  .|",
            key: "2.9.3",
            url: "/autovyn/payroll/Compliance/Professional_Tax",
          },
          {
            title: "Income Tax . |",
            key: "2.9.4",
            url: "/autovyn/payroll/Compliance/Income_Tax",
          },
          {
            title: "Employee Investment Declaration |",
            key: "2.9.5",
            url: "/autovyn/payroll/Compliance/Employee_Investment_Declaration",
          },
          {
            title: "TDS Calculation Sheet |",
            key: "2.12.1",
            url: "/autovyn/payroll/Compliance/TDS_Calculation_Sheet",
          },
          // {
          //   title: "Employee Investment Declaration |",
          //   key: "2.9.7",
          //   url: "/autovyn/payroll/Compliance/Employee_Investment_Declaration",
          // },
        ],
      },
      {
        title: "Loan & Advance |",
        key: "2.15",
        url: "/autovyn/payroll/Loan_&_Advance",
        children: [
          {
            title: "Loan & Advance Request |",
            key: "2.15.1",
            url: "/autovyn/payroll/Loan_&_Advance/Loan_&_Advance_Request",
          },
          {
            title: "Approver 1 Grid |",
            key: "2.15.2",
            url: "/autovyn/payroll/Loan_&_Advance/Approver_1_Grid",
          },
          {
            title: "Approver 2 Grid |",
            key: "2.15.3",
            url: "/autovyn/payroll/Loan_&_Advance/Approver_2_Grid",
          },
          {
            title: "Approver 3 Grid |",
            key: "2.15.4",
            url: "/autovyn/payroll/Loan_&_Advance/Approver_3_Grid",
          },
          {
            title: "Accounts View |",
            key: "2.15.5",
            url: "/autovyn/payroll/Loan_&_Advance/Accounts_View",
          },
          {
            title: "Employee Wise Loan & Advance View |",
            key: "2.15.6",
            url: "/autovyn/payroll/Loan_&_Advance/Loan_&_Advance_View",
          },
        ],
      },
      {
        title: "Travel Claims |", //Employee Hiraricy
        key: "2.14",
        url: "/autovyn/payroll/Travel_Claims",
        children: [
          {
            title: "Add Travel Expense |",
            key: "2.14.1",
            url: "/autovyn/payroll/Travel_Claims/Add_Travel_Expense",
          },
          {
            title: "Employee Travel Expense View |",
            key: "2.14.2",
            url: "/autovyn/payroll/Travel_Claims/Employee_Travel_Expense_View",
          },
          {
            title: "Team Travel Expense View |",
            key: "2.14.3",
            url: "/autovyn/payroll/Travel_Claims/Team_Travel_Expense_View",
          },
        ],
      },
      {
        title: "Employee Gatepass |",
        key: "2.12",
        url: "/autovyn/payroll/Employee_Gatepass",
        children: [
          {
            title: "Employee Gatepass Request |",
            key: "2.9.6",
            url: "/autovyn/payroll/Employee_Gatepass/Employee_Gatepass_Request",
          },
          {
            title: "Employee Gatepass Approval |",
            key: "2.12.2",
            url: "/autovyn/payroll/gatepassapprove",
          },
          {
            title: "Employee Gatepass Guard View |",
            key: "2.12.3",
            url: "/autovyn/payroll/guardview",
          },
        ],
      },
      {
        title: "Employee Exit Process |",
        key: "2.13",
        url: "/autovyn/payroll/Employee_Exit_Process",
        children: [
          {
            title: "Employee Self Exit |",
            key: "2.13.1",
            url: "/autovyn/payroll/Employee_Exit_Process/Employee_Self_Exit",
          },
          {
            title: "HOD View |",
            key: "2.13.2",
            url: "/autovyn/payroll/Employee_Exit_Process/Hod_View",
          },
          {
            title: "HOD Approval | ",
            key: "2.13.3",
            url: "/autovyn/payroll/Employee_Exit_Process/HOD_approval",
          },
          {
            title: "Employee Exit by HOD | ",
            key: "2.13.4",
            url: "/autovyn/payroll/Employee_Exit_Process/Employee_Exit_by_HOD",
          },
          {
            title: "HR View |",
            key: "2.13.5",
            url: "/autovyn/payroll/Employee_Exit_Process/Hr_View",
          },
          {
            title: "Employee Exit by HR |",
            key: "2.13.6",
            url: "/autovyn/payroll/Employee_Exit_Process/Employee_Exit_By_HR",
          },
          {
            title: "CEO View |",
            key: "2.13.7",
            url: "/autovyn/payroll/Employee_Exit_Process/CEO_View",
          },
        ],
      },
    ],
  },
  {
    title: "Insurance",
    url: "/autovyn/insurance",
    ShortCut: "alt+i",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <FaShieldAlt size={30} className="" title="Insurance" /> */}
        <Image src="/sidebaricon/Insurance.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "3",
    children: [
      {
        title: "Entry Section |",
        key: "3.1",
        url: "/autovyn/insurance/Entry_Section",
        children: [
          {
            title: "Process Flow |",
            key: "3.1.5",
            ShortCut: "alt+a",
            url: "/autovyn/insurance/ProcessFlow",
          },
          {
            title: "LEAD Import |",
            key: "3.1.1",
            ShortCut: "alt+a",
            url: "/autovyn/insurance/insurance",
          },
          {
            title: "Manual Entry |",
            key: "3.1.2",
            ShortCut: "alt+b",
            url: "/autovyn/insurance/insurance/LeadEntry",
          },
          {
            title: "Auto Lead Entry Update |",
            key: "3.1.3",
            url: "/autovyn/insurance/insurance/updateleads",
          },
          {
            title: "All Imported Data |",
            key: "3.1.4",
            url: "/autovyn/insurance/insurance/allimported",
          },
        ],
      },

      {
        title: "CRE Management |",
        key: "3.2",
        url: "/autovyn/insurance/CRE_Management",
        children: [
          {
            title: "SET CRE Target |",
            key: "3.2.1",
            url: "/autovyn/insurance/insurance/creview",
          },
          {
            title: "Reassign Leads To Cre |",
            key: "3.2.2",
            ShortCut: "alt+c",
            url: "/autovyn/insurance/insurance/creassign",
          },
          {
            title: "Excel Import Reassign Leads To Cre |",
            key: "3.2.6",
            url: "/autovyn/insurance/insurance/creassignExcel",
          },
          {
            title: "Cre Target Form |",
            key: "3.2.3",
            url: "/autovyn/insurance/insurance/crecreation",
          },
          {
            title: "Executive import |",
            key: "3.2.4",
            url: "/autovyn/insurance/insurance/dseimport",
          },
          {
            title: "Manual Executive Section |",
            key: "3.2.5",
            url: "/autovyn/insurance/insurance/dsemanual",
          },
        ],
      },
      {
        title: "CRE Work |",
        key: "3.4",
        url: "/autovyn/insurance/CRE_Work",
        children: [
          {
            title: "Lead Entry |",
            key: "3.4.1",
            ShortCut: "alt+d",
            url: "/autovyn/insurance/insurance/insuranceview",
          },
          {
            title: "Payment Details Entry |",
            ShortCut: "alt+e",
            key: "3.4.2",
            url: "/autovyn/insurance/insurance/paymentdetails",
          },
          {
            title: "Delivery Details Entry |",
            key: "3.4.3",
            url: "/autovyn/insurance/insurance/deliverydetails",
          },
          {
            title: "Closed Entry |",
            key: "3.4.4",
            url: "/autovyn/insurance/insurance/Updation",
          },
          {
            title: "Policy Document View |",
            key: "3.4.5",
            url: "/autovyn/insurance/insurance/UploadData",
          },
          {
            title: "Web Policies Import Section |",
            key: "3.4.6",
            url: "/autovyn/insurance/insurance/PaymentImport",
          },
          {
            title: "Web Policies |",
            key: "3.4.7",
            url: "/autovyn/insurance/insurance/webpolicy",
          },
        ],
      },
      {
        title: "Manager View |",
        key: "3.7",
        url: "/autovyn/insurance/Manager_View",
        children: [
          {
            title: "View All Entry |",
            ShortCut: "alt+f",
            key: "3.7.1",
            url: "/autovyn/insurance/insurance/managerview",
          },
          {
            title: "Policy Import Section |",
            key: "3.7.2",
            url: "/autovyn/insurance/insurance/PolicyImport",
          },
          {
            title: "Lead cancellation |",
            key: "3.7.3",
            ShortCut: "alt+g",
            url: "/autovyn/insurance/insurance/cancleleads",
          },
        ],
      },
      {
        title: "Dashboards |",
        key: "3.3",
        url: "/autovyn/insurance/Dashboards",
        children: [
          {
            title: "CRE Dashboard |",
            key: "3.3.1",
            url: "/autovyn/insurance/insurance/credashboard",
          },
          {
            title: "Manager Dashboard |",
            key: "3.3.2",
            url: "/autovyn/insurance/insurance/dashboard",
          },
        ],
      },
      {
        title: "Reports |",
        key: "3.6",
        url: "/autovyn/insurance/Reports",
        children: [
          {
            title: "Reports |",
            ShortCut: "alt+i",
            key: "3.6.1",
            url: "/autovyn/insurance/insurance/reports",
          },
          {
            title: "Delete Lead |",
            ShortCut: "",
            key: "3.6.2",
            url: "/autovyn/insurance/insurance/reports/DeleteLead",
          },
        ],
      },
    ],
  },
  {
    title: "Service",
    url: "/autovyn/service",
    ShortCut: "alt+w",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <FaTools size={30} className="" title="Service" /> */}
        <Image src="/sidebaricon/Service.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "4",
    children: [
      {
        title: "Bodyshop Claim |",
        key: "4.2",
        url: "/autovyn/service/Bodyshop_Claim",
        children: [
          {
            title: "Vehicle Entry |",
            key: "4.2.1",
            ShortCut: "alt+c",
            url: "/autovyn/service/bodyShopClaim",
          },
          {
            title: "View |",
            key: "4.2.2",
            ShortCut: "alt+d",
            url: "/autovyn/service/bodyShopClaim/vehicleView",
          },
          {
            title: "Manager View |",
            key: "4.2.3",
            url: "/autovyn/service/bodyShopClaim/managerBodyShopClaim",
          },
          {
            title: "DMS Sheet Import |",
            key: "4.2.4",
            url: "/autovyn/service/bodyShopClaim/jobCardImport",
          },
          {
            title: "Jobcards Tracking |",
            key: "4.2.5",
            url: "/autovyn/service/bodyShopClaim/bodyShopDashboard",
          },
          {
            title: "Claim Report |",
            key: "4.2.6",
            url: "/autovyn/service/bodyShopClaim/claimReport",
          },
        ],
      },
      {
        title: "WorkShop Management |",
        key: "4.7",
        url: "/autovyn/service/JobCard/Box",
        children: [
          {
            title: "Processflow |",
            key: "4.7.1",
            ShortCut: "",
            url: "/autovyn/service/JobCard/Processflow",
          },
          {
            title: "Job Card |",
            key: "4.7.2",
            ShortCut: "",
            url: "/autovyn/service/JobCard",
          },
          {
            title: "Job Card View |",
            key: "4.7.3",
            ShortCut: "",
            url: "/autovyn/service/JobCard/JobCardView",
          },
          {
            title: "Job Estimate |",
            key: "4.7.4",
            ShortCut: "",
            url: "/autovyn/service/JobCard/JobEstimate",
          },
          {
            title: "Job Estimate View |",
            key: "4.7.5",
            ShortCut: "",
            url: "/autovyn/service/JobCard/JobEstimateView",
          },
          {
            title: "Requisition Slip |",
            key: "4.7.6",
            ShortCut: "",
            url: "/autovyn/service/JobCard/RequisitionSlip",
          },
          {
            title: "Requisition Slip View |",
            key: "4.7.7",
            ShortCut: "",
            url: "/autovyn/service/JobCard/RequisitionSlipView",
          },
          {
            title: "Performa Invoice |",
            key: "4.7.8",
            ShortCut: "",
            url: "/autovyn/service/JobCard/Performa_Invoice",
          },
          {
            title: "Performa Invoice View |",
            key: "4.7.9",
            ShortCut: "",
            url: "/autovyn/service/JobCard/PerformaInvoiceView",
          },
          {
            title: "Cash Memo Invoice|",
            key: "4.7.10",
            ShortCut: "",
            url: "/autovyn/service/JobCard/CashMemoInvoice",
          },
          {
            title: "Cash Memo Invoice View|",
            key: "4.7.11",
            ShortCut: "",
            url: "/autovyn/service/JobCard/CashMemoInvoiceView",
          },
          {
            title: "Debit Memo Invoice |",
            key: "4.7.12",
            ShortCut: "",
            url: "/autovyn/service/JobCard/DebitMemoInvoice",
          },
          {
            title: "Debit Memo Invoice View |",
            key: "4.7.13",
            ShortCut: "",
            url: "/autovyn/service/JobCard/DebitMemoInvoiceView",
          },
        ],
      },
      {
        title: "Parts Tracker |",
        key: "4.3",
        url: "/autovyn/service/Parts_Tracker",
        children: [
          {
            title: "Holdup Report |",
            key: "4.3.1",
            ShortCut: "alt+e",
            url: "/autovyn/service/BodyShopReports",
          },
          {
            title: "Customer Part Order |",
            key: "4.3.2",
            ShortCut: "alt+f",
            url: "/autovyn/service/Customer_Part_Order",
          },
          {
            title: "Customer Part View |",
            key: "4.3.3",
            url: "/autovyn/service/Customer_Part_View",
          },
        ],
      },
      {
        title: "Part Suggestive Order |",
        key: "4.4",
        url: "/autovyn/service/Part_Suggestive_Order",
        children: [
          {
            title: "Minimum Stock Import |",
            key: "4.4.1",
            ShortCut: "alt+g",
            url: "/autovyn/service/MinStockImport",
          },
          {
            title: "Part Stock Register Import |",
            key: "4.4.2",
            url: "/autovyn/service/PartStockImport",
          },
          {
            title: "Part Suggestive Order |",
            key: "4.4.3",
            ShortCut: "alt+i",
            url: "/autovyn/service/PartSuggestiveOrder",
          },
          {
            title: "Report |",
            key: "4.4.4",
            url: "/autovyn/service/PartReport",
          },
        ],
      },
      {
        title: "Pick & Drop Collection |",
        key: "4.5",
        url: "/autovyn/service/Pick_Drop_Collection",
        children: [
          {
            title: "In Service Form |",
            key: "4.5.1",
            url: "/autovyn/service/PicknDropCollection/InService",
          },
          {
            title: "In Service View |",
            key: "4.5.2",
            ShortCut: "alt+j",
            url: "/autovyn/service/PicknDropCollection/InServiceView",
          },
          {
            title: "Pick & Drop View |",
            key: "4.5.5",
            url: "/autovyn/service/PicknDropCollection/PickDropView",
          },
          {
            title: "Out Service View |",
            key: "4.5.4",
            ShortCut: "alt+k",
            url: "/autovyn/service/PicknDropCollection/OutServiceView",
          },
          {
            title: "",
            key: "4.5.3",
            url: "/autovyn/service/PicknDropCollection/Formsection",
          },
        ],
      },
      {
        title: "Master |",
        key: "4.8",
        url: "/autovyn/service/PartMaster/PartMasterBox",
        children: [

          {
            title: "Part Master |",
            key: "4.8.1",
            ShortCut: "alt+m",
            url: "/autovyn/service/PartMaster",
          },

          {
            title: "Part Master View |",
            key: "4.8.2",
            ShortCut: "",
            url: "/autovyn/service/PartMaster/PartMasterView",
          },

          {
            title: "Labour Master |",
            key: "4.8.3",
            ShortCut: "alt+n",
            url: "/autovyn/service/PartMaster/LabourMaster",
          },

          {
            title: "Labour Master View |",
            key: "4.8.4",
            ShortCut: "",
            url: "/autovyn/service/PartMaster/LabourMasterView",
          },
        ],
      },
      {
        title: "Service Offer |",
        key: "4.1",
        url: "/autovyn/service/Service_Offer",
        children: [
          {
            title: "Offer Master |",
            key: "4.1.1",
            ShortCut: "alt+a",
            url: "/autovyn/service/serviceOffers/offerMaster",
          },
          {
            title: "Customer Excel Import |",
            key: "4.1.2",
            ShortCut: "alt+b",
            url: "/autovyn/service/serviceOffers/customerImport",
          },
          {
            title: "Apply Offer |",
            key: "4.1.3",
            url: "/autovyn/service/serviceOffers/applyOffer",
          },
          {
            title: "Offer Report |",
            key: "4.1.4",
            url: "/autovyn/service/serviceOffers/offerReport",
          },
          {
            title: "DashBoard |",
            key: "4.1.5",
            url: "/autovyn/service/serviceOffers/dashboard",
          },
          {
            title: "What's App History |",
            key: "4.1.6",
            url: "/autovyn/service/serviceOffers/WhatsAppHst",
          },
        ],
      },
      // {
      //   title: "Employee Month Report |",
      //   key: "4.6",
      //   url: "/autovyn/service/Employee_Month_Report",
      //   children: [
      //     {
      //       title: "Employee Month Report |",
      //       key: "4.6.1",
      //       ShortCut: "alt+l",
      //       url: "/autovyn/service/EmpMonthReport",
      //     },
      //   ],
      // },
    ],
  },
  {
    title: "True Value",
    ShortCut: "alt+t",

    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <FaBalanceScale size={30} className="" title="True Value" /> */}
        <Image src="/sidebaricon/TrueValue.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    url: "/autovyn/truevalue",
    key: "5",
    children: [
      {
        title: "TrueValue Dms |",
        key: "5.1",
        url: "/autovyn/truevalue/TrueValue_Dms",
        children: [
          {
            title: "Dms Main |",
            key: "5.1.1",
            ShortCut: "alt+a",
            url: "/autovyn/truevalue/dmsmain",
          },
          {
            title: "Pending Purchase |",
            key: "5.1.2",
            ShortCut: "alt+b",
            url: "/autovyn/truevalue/pendingPurchase",
          },
          {
            title: "Pending Sale |",
            key: "5.1.3",
            ShortCut: "alt+c",
            url: "/autovyn/truevalue/pendingSale",
          },
          {
            title: "Non Delivered |",
            key: "5.1.4",
            ShortCut: "alt+d",
            url: "/autovyn/truevalue/nonDelivered",
          },
          {
            title: "Delivered |",
            key: "5.1.5",
            ShortCut: "alt+e",
            url: "/autovyn/truevalue/delivered",
          },
          {
            title: "Approver Grid |",
            key: "5.1.6",
            ShortCut: "alt+f",
            url: "/autovyn/truevalue/approverDms",
          },
        ],
      },
      {
        title: "TrueValue Manual |",
        key: "5.2",
        url: "/autovyn/truevalue/TrueValue_Manual",
        children: [
          {
            title: "Purchase Enquiry |",
            key: "5.2.14",
            ShortCut: "alt+g",
            url: "/autovyn/truevalue/tvPurchaseEnquiry",
          },
          {
            title: "Purchase Enquiry View |",
            key: "5.2.15",
            url: "/autovyn/truevalue/tvPurchaseEnquiryView",
          },
          {
            title: "Purchase Enquiry Approval |",
            key: "5.2.16",
            ShortCut: "alt+i",
            url: "/autovyn/truevalue/approverPurchase",
          },
          {
            title: "Purchase Unpost |",
            key: "5.2.12",
            ShortCut: "alt+j",
            url: "/autovyn/truevalue/unPostedPurchase",
          },
          {
            title: "Manual Main |",
            key: "5.2.1",
            ShortCut: "alt+k",
            url: "/autovyn/truevalue/manualmain",
          },
          {
            title: "Stock TV Car |",
            key: "5.2.2",
            ShortCut: "alt+l",
            url: "/autovyn/truevalue/pending",
          },
          {
            title: "Non Delivered |",
            key: "5.2.3",
            ShortCut: "alt+m",
            url: "/autovyn/truevalue/nonDeliveredm",
          },
          {
            title: "Delivered |",
            key: "5.2.4",
            ShortCut: "alt+n",
            url: "/autovyn/truevalue/deliveredm",
          },
          {
            title: "Approver Grid |",
            key: "5.2.5",
            ShortCut: "alt+o",
            url: "/autovyn/truevalue/approver",
          },
          {
            title: "Dashboard |",
            key: "5.2.6",
            ShortCut: "alt+p",
            url: "/autovyn/truevalue/dashboard",
          },
          {
            title: "Purchase Register |",
            key: "5.2.7",
            ShortCut: "alt+q",
            url: "/autovyn/truevalue/purReport",
          },
          {
            title: "Sale Register |",
            key: "5.2.8",
            ShortCut: "alt+r",
            url: "/autovyn/truevalue/saleReport",
          },
          {
            title: "ICM Register |",
            key: "5.2.9",
            url: "/autovyn/truevalue/icmRegister",
          },
          {
            title: "Stock Report |",
            key: "5.2.10",
            ShortCut: "alt+t",
            url: "/autovyn/truevalue/stockReport",
          },
          {
            title: "Delivery Register |",
            key: "5.2.11",
            ShortCut: "alt+u",
            url: "/autovyn/truevalue/icmRegisterSalesD",
          },
          {
            title: "Sale Summary |",
            key: "5.2.13",
            ShortCut: "alt+v",
            url: "/autovyn/truevalue/saleSummary",
          },
        ],
      },
      {
        title: "Vehicle Transfer In/Out |",
        key: "5.3",
        url: "/autovyn/truevalue/VehicleTransferInout",
        children: [
          {
            title: "True Value Vehicle Out |",
            key: "5.3.1",
            ShortCut: "",
            url: "/autovyn/truevalue/VehicleTransferInout/Vehicle_Out",
          },
          {
            title: "True Value Vehicle In |",
            key: "5.3.2",
            url: "/autovyn/truevalue/VehicleTransferInout/Vehicle_In",
          },
        ],
      },
    ],
  },
  {
    title: "Incentive",
    url: "/autovyn/incentive",
    ShortCut: "alt+c",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <FaBoxOpen size={30} className="" title="Incentive" /> */}
        <Image src="/sidebaricon/Incentive.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "6",
    children: [
      {
        title: "Incentive |",
        key: "6.1",
        url: "/autovyn/incentive/Incentive",
        children: [
          {
            title: "Process Flow |",
            key: "6.1.10",
            url: "/autovyn/incentive/Process_Flow",
            ShortCut: "alt+a",
          },
          {
            title: "Master |",
            key: "6.1.1",
            url: "/autovyn/incentive/hire",
            ShortCut: "alt+a",
          },
          {
            title: "Dse Master |",
            key: "6.1.8",
            ShortCut: "alt+b",
            url: "/autovyn/incentive/DseMaster",
          },
          {
            title: "TL Master |",
            key: "6.1.9",
            ShortCut: "alt+c",
            url: "/autovyn/incentive/TlMaster",
          },
          // {
          //   title: "Master View |",
          //   key: "6.1.2",
          //   ShortCut: "alt+d",
          //   url: "/autovyn/incentive/hire",
          // },
          {
            title: "DSE Master Import |",
            key: "6.1.3",
            ShortCut: "alt+e",
            url: "/autovyn/incentive/dseExcelImport",
          },
          {
            title: "TL Master Import |",
            key: "6.1.4",
            ShortCut: "alt+f",
            url: "/autovyn/incentive/tlExcelImport",
          },
          {
            title: "Incentive Policy |",
            key: "6.1.10",
            ShortCut: "alt+g",
            url: "/autovyn/incentive/incentivePolicy",
          },
          {
            title: "Reports |",
            key: "6.1.5",
            url: "/autovyn/incentive/increport",
          },
          {
            title: "Exchange TV Import |",
            key: "6.1.6",
            ShortCut: "alt+i",
            url: "/autovyn/incentive/trueValueImport",
          },
          {
            title: "New Car Payout |",
            key: "6.1.7",
            ShortCut: "alt+j",
            url: "/autovyn/incentive/NewCarPayout",
          },
        ],
      },
      {
        title: "Workshop Incentive |",
        key: "6.2",
        url: "/autovyn/incentive/Workshop_Incentive",
        children: [
          {
            title: "Process Flow |",
            key: "6.2.13",
            url: "/autovyn/incentive/Workshop_Incentive/Process_Flow",
            ShortCut: "alt+k",
          },
          {
            title: "Labour Master Import |",
            key: "6.2.1",
            url: "/autovyn/incentive/Workshop_Incentive/Labour_Master",
            ShortCut: "alt+k",
          },
          {
            title: "Labour Analysis Import |",
            key: "6.2.2",
            url: "/autovyn/incentive/Workshop_Incentive/Labour_Analysis_Report",
            ShortCut: "alt+L",
          },
          {
            title: "Labour Analysis Import SA |",
            key: "6.2.11",
            url: "/autovyn/incentive/Workshop_Incentive/Labour_Analysis_Report_SA",
            ShortCut: "",
          },
          {
            title: "Team Import (Mach Helper SA FC) |",
            key: "6.2.3",
            url: "/autovyn/incentive/Workshop_Incentive/Team_Import_Mach_Helper_SA_FC",
            ShortCut: "alt+M",
          },
          {
            title: "Team Import (Alignment & Electric) |",
            key: "6.2.4",
            url: "/autovyn/incentive/Workshop_Incentive/Team_Import_Alignment_&_Electric",
            ShortCut: "alt+N",
          },
          {
            title: "Team Import (Electric) |",
            key: "6.2.5",
            url: "/autovyn/incentive/Workshop_Incentive/Team_Import_Electric",
            ShortCut: "alt+O",
          },
          {
            title: "Team Import (Other) |",
            key: "6.2.6",
            url: "/autovyn/incentive/Workshop_Incentive/Team_Import_Other",
            ShortCut: "alt+P",
          },
          {
            title: "Incentive (Mach_Helper_FC) |",
            key: "6.2.7",
            url: "/autovyn/incentive/Workshop_Incentive/Incentive_Mach_Helper_FC",
            ShortCut: "alt+Q",
          },
          {
            title: "Incentive (SA) |",
            key: "6.2.12",
            url: "/autovyn/incentive/Workshop_Incentive/Incentive_SA",
            ShortCut: "alt+Q",
          },
          {
            title: "Incentive (Alignment & Electric) |",
            key: "6.2.8",
            url: "/autovyn/incentive/Workshop_Incentive/Incentive_Aligement_&_Electric",
            ShortCut: "alt+R",
          },
          // {
          //   title: "Incentive (Electric) |",
          //   key: "6.2.9",
          //   url: "/autovyn/incentive/Workshop_Incentive/Incentive_Electric",
          //   ShortCut: "alt+S",
          // },
          {
            title: "Incentive (Other) |",
            key: "6.2.10",
            url: "/autovyn/incentive/Workshop_Incentive/Incentive_Other",
            ShortCut: "alt+T",
          },
        ],
      },
    ],
  },
  {
    title: "Asset",
    url: "/autovyn/asset",
    ShortCut: "alt+k",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <AiOutlineAudit size={30} className="" title="Asset" /> */}
        <Image src="/sidebaricon/Asset.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "7",
    children: [
      {
        title: "Masters |",
        key: "7.1",
        url: "/autovyn/asset/Masters",
        children: [
          {
            title: "Process Flow |",
            key: "7.1.6",
            url: "/autovyn/asset/processflow",
            ShortCut: "alt+a",
          },
          {
            title: "Fixed Asset Masters |",
            key: "7.1.1",
            url: "/autovyn/asset/Fixed_Asset_Masters",
            ShortCut: "alt+b",
          },
          {
            title: "Consumable Asset Masters |",
            key: "7.1.2",
            url: "/autovyn/asset/Consumableasset",
          },
          {
            title: "Vendor Masters |",
            key: "7.1.7",
            url: "/autovyn/asset/vendorMaster",
          },
          {
            title: "Set Prefix Name |",
            key: "7.1.4",
            url: "/autovyn/asset/PrefixName",
          },
          {
            title: "Asset Creation |",
            key: "7.1.3",
            url: "/autovyn/asset/assetview",
            ShortCut: "alt+c",
          },
          {
            title: "Master ExcelImport |",
            key: "7.1.8",
            url: "/autovyn/asset/MasterExcelImport",
          },
        ],
      },
      {
        title: "View Section |",
        key: "7.2",
        url: "/autovyn/asset/View_Section",
        children: [
          {
            title: "All Asset View |",
            key: "7.2.1",
            url: "/autovyn/asset/allassetview",
            ShortCut: "alt+d",
          },

          {
            title: "Stock View |",
            key: "7.2.3",
            url: "/autovyn/asset/stockview",
            ShortCut: "alt+e",
          },
          {
            title: "SubCategory View |",
            key: "7.2.4",
            url: "/autovyn/asset/Categorywiseview",
          },
        ],
      },

      {
        title: "Employee Asset |",
        key: "7.3",
        url: "/autovyn/asset/Employee_Asset",
        children: [
          {
            title: "Employee Asset Request |",
            key: "7.3.1",
            url: "/autovyn/asset/assetissue",
            ShortCut: "alt+f",
          },
          {
            title: "Employee Asset Request Approval |",
            key: "7.3.2",
            url: "/autovyn/asset/assetissue/assetissueapproval",
            ShortCut: "alt+g",
          },
          {
            title: "Employee Asset Allocation |",
            key: "7.3.3",
            url: "/autovyn/asset/assetissue/StoreManager",
            ShortCut: "alt+i",
          },
          {
            title: "Direct Employee Asset Issue |",
            key: "7.3.4",
            url: "/autovyn/asset/assetissue/DirectAssetIssue",
          },
          {
            title: "Common Asset Issue |",
            key: "7.3.5",
            url: "/autovyn/asset/assetissue/commonAssetIssue",
          },
        ],
      },
      //       {
      //         title: "Purchase Order |",
      //         key: "7.4",
      //         url: "#",
      //         children: [
      //           {
      //             title: "Purchase Request |",
      //             key: "7.4.6",
      //             url: "/autovyn/asset/AssetRequest",
      //           },
      //           {
      //             title: "Purchase Request View |",
      //             key: "7.4.7",
      //             url: "/autovyn/asset/AssetRequestView",
      //           },
      //           {
      //             title: "Purchase Request Approval |",
      //             key: "7.4.8",
      //             url: "/autovyn/asset/PurchaseRequestApproval",
      //           },
      // {
      //             title: "Purchase Request To Order |",
      //             key: "7.4.9",
      //             url: "/autovyn/asset/AssetRequestToOrder",
      //           },
      //           {
      //             title: "Create Purchase Order |",
      //             key: "7.4.1",
      //             url: "/autovyn/asset/purchaseorder",
      //           },
      //           {
      //             title: "Edit Purchase Order |",
      //             key: "7.4.2",
      //             url: "/autovyn/asset/viewpurchaseorder",
      //           },
      //           {
      //             title: "Purchase Order Approval |",
      //             key: "7.4.3",
      //             url: "/autovyn/asset/purchaseapproval",
      //           },
      //           {
      //             title: "All Purchase Order View |",
      //             key: "7.4.4",
      //             url: "/autovyn/asset/PurchaseView",
      //           },
      //           {
      //             title: "Back Order View |",
      //             key: "7.4.5",
      //             url: "/autovyn/asset/backOrders",
      //           },
      //         ],
      //       },
      //       {
      //         title: "Purchase Entry |",
      //         key: "7.5",
      //         url: "#",
      //         children: [
      //           {
      //             title: "Assets Purchase Entry |",
      //             key: "7.5.1",
      //             url: "/autovyn/asset/PurchaseEntry",
      //           },
      //           {
      //             title: "Purchased Asset Entry |",
      //             key: "7.5.2",
      //             url: "/autovyn/asset/purchaseassetentry",
      //           },
      //           {
      //             title: "Purchase View |",
      //             key: "7.5.3",
      //             url: "/autovyn/asset/view",
      //           },

      //         ],
      //       },
      {
        title: "Asset Branch Transfer |",
        key: "7.6",
        url: "/autovyn/asset/Asset_Branch_Transfer",
        children: [
          {
            title: "Asset Branch Transfer Request |",
            key: "7.6.1",
            url: "/autovyn/asset/branchtransfer",
            ShortCut: "alt+j",
          },
          {
            title: "Branch Transfer Request View |",
            key: "7.6.2",
            url: "/autovyn/asset/branchtransfer/BranchRequestView",
          },
          {
            title: "Asset Branch Transfer Request Receive |",
            key: "7.6.3",
            url: "/autovyn/asset/orderview",
          },
          {
            title: "Direct Asset Branch Transfer |",
            key: "7.6.4",
            url: "/autovyn/asset/branchtransfer/Assettransfer",
          },
          {
            title: "View Direct Asset Branch Transfer |",
            key: "7.6.5",
            ShortCut: "alt+k",
            url: "/autovyn/asset/branchtransfer/ViewAssettransfer",
          },
          {
            title: "Direct Transferred Asset |",
            key: "7.6.6",
            url: "/autovyn/asset/branchtransfer/DirectTransferredAsset",
          },
        ],
      },
      {
        title: "Asset Pooling and Reallocation |",
        key: "7.11",
        url: "/autovyn/asset/Asset_Pooling_and_Reallocation",
        children: [
          {
            title: "Asset Pooling |",
            key: "7.11.1",
            ShortCut: "alt+l",
            url: "/autovyn/asset/assetpooling",
          },
          {
            title: "Asset Pooling View |",
            key: "7.11.2",
            url: "/autovyn/asset/assetpollingview",
          },
          {
            title: "Asset Reallocation |",
            key: "7.11.3",
            ShortCut: "alt+m",
            url: "/autovyn/asset/assetreallocation",
          },
          {
            title: "Asset Reallocation Form |",
            key: "7.11.4",
            url: "/autovyn/asset/assetreallocationform",
          },
        ],
      },
      {
        title: "Asset Service |",
        key: "7.9",
        url: "/autovyn/asset/Asset_Service",
        children: [
          {
            title: "Employee Asset Service Request |",
            key: "7.9.2",
            ShortCut: "alt+n",
            url: "/autovyn/asset/assetservice/EmployeeAssetService",
          },
          {
            title: "Asset Service Approval |",
            key: "7.9.3",
            ShortCut: "alt+o",
            url: "/autovyn/asset/assetservice/ApproverGrid",
          },
          {
            title: "Asset Service |",
            key: "7.9.1",
            url: "/autovyn/asset/assetservice",
          },
        ],
      },
      {
        title: "Asset Reminders |",
        key: "7.10",
        url: "/autovyn/asset/Asset_Reminders",
        children: [
          {
            title: "Create Reminder |",
            key: "7.10.1",
            ShortCut: "alt+p",
            url: "/autovyn/asset/addreminder",
          },
        ],
      },
      {
        title: "DashBoards |",
        key: "7.7",
        url: "/autovyn/asset/DashBoards",
        children: [
          {
            title: "Asset Stock Dashboard |",
            key: "7.7.1",
            url: "/autovyn/asset/AssetDashboard",
            ShortCut: "alt+q",
          },
          {
            title: "Asset Issue Dashboard |",
            key: "7.7.2",
            ShortCut: "alt+r",
            url: "/autovyn/asset/AssetIssueDashboard",
          },
        ],
      },
      {
        title: "Report |",
        key: "7.8",
        url: "/autovyn/asset/Report",
        children: [
          {
            title: "Employee Wise Asset Issue |",
            key: "7.8.1",
            url: "/autovyn/asset/Reports",
          },
          {
            title: "Asset Wise Issue |",
            key: "7.8.2",
            url: "/autovyn/asset/Reports/AssetWiseIssue",
            ShortCut: "alt+t",
          },
          {
            title: "Location Wise Asset |",
            key: "7.8.3",
            url: "/autovyn/asset/Reports/LocationWise",
            ShortCut: "alt+u",
          },
          {
            title: "Asset Wise |",
            key: "7.8.4",
            url: "/autovyn/asset/Reports/AssetDetails",
            ShortCut: "alt+v",
          },
          {
            title: "Asset Transfer Report|",
            key: "7.8.5",
            url: "/autovyn/asset/AssetTransfer",
          },
          {
            title: "AMC Expiry Report |",
            key: "7.8.6",
            url: "/autovyn/asset/Reports/AmcReport",
            ShortCut: "alt+w",
          },
          {
            title: "Limited Assets Report |",
            key: "7.8.7",
            url: "/autovyn/asset/Reports/AssetMinQty",
          },
        ],
      },
    ],
  },
  {
    title: "Purchase",
    url: "/autovyn/Purchase",
    ShortCut: "alt+u",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <IoCart size={38} className="" title="Purchase" />
      </div>
    ),
    key: "12",
    children: [
      {
        title: "Masters |",
        key: "12.4",
        url: "/autovyn/Purchase/Masters",
        children: [
          {
            title: "Approval Hierarchy |",
            key: "12.4.1",
            url: "/autovyn/Purchase/Masters/Approval_Hierarchy",
          },
          {
            title: "Category Master |",
            key: "12.4.2",
            url: "/autovyn/Purchase/Masters/Category_Master",
          },
          {
            title: "Subcategory Master |",
            key: "12.4.3",
            url: "/autovyn/Purchase/Masters/Subcategory_Master",
          },
          {
            title: "Item Master |",
            key: "12.4.4",
            url: "/autovyn/Purchase/Masters/ItemMaster",
          },
          {
            title: "Item Master View |",
            key: "12.4.5",
            url: "/autovyn/Purchase/Masters/ItemMasterView",
          },
        ],
      },
      {
        title: "Purchase Request |",
        key: "12.1",
        url: "/autovyn/Purchase/Purchase_Request",
        children: [
          {
            title: "Process Flow |",
            key: "12.1.5",
            url: "/autovyn/Purchase/Purchase_Request/PurchaseProcessFlow",
          },
          {
            title: "Purchase Request |",
            ShortCut: "alt+a",
            key: "12.1.1",
            url: "/autovyn/Purchase/Purchase_Request/PurchaseRequest",
          },
          // {
          //   title: "Purchase Request View |",
          //   key: "12.1.2",
          //   ShortCut: "alt+b",
          //   url: "/autovyn/asset/AssetRequestView",
          // },
          {
            title: "Purchase Inventory Approval |",
            key: "12.1.3",
            ShortCut: "alt+c",
            url: "/autovyn/Purchase/Purchase_Request/PurchaseInventoryApproval",
          },
          {
            title: "Special Purchase Inventory Approval |",
            key: "12.1.6",
            url: "/autovyn/Purchase/Purchase_Request/SpecialPurchaseInventoryApproval",
          },
          {
            title: "Purchase Request To Order |",
            key: "12.1.4",
            url: "/autovyn/Purchase/Purchase_Request/PurchaseRequestToOrder",
          },
          {
            title: "All Purchase Request View |",
            key: "12.1.2",
            url: "/autovyn/Purchase/Purchase_Request/PurchaseRequestReport",
          },
        ],
      },
      {
        title: "Purchase Order |",
        key: "12.2",
        url: "/autovyn/Purchase/Purchase_Order",
        children: [
          {
            title: "Create Purchase Order |",
            key: "12.2.1",
            ShortCut: "alt+d",
            url: "/autovyn/Purchase/Purchase_Order/purchaseorder",
          },
          {
            title: "Edit Purchase Order |",
            key: "12.2.2",
            ShortCut: "alt+e",
            url: "/autovyn/Purchase/Purchase_Order/viewpurchaseorder",
          },
          {
            title: "Purchase Order Approval |",
            key: "12.2.3",
            url: "/autovyn/Purchase/Purchase_Order/purchaseapproval",
          },
          {
            title: "All Purchase Order View |",
            key: "12.2.4",
            url: "/autovyn/Purchase/Purchase_Order/PurchaseView",
          },
          {
            title: "Back Order View |",
            key: "12.2.5",
            url: "/autovyn/Purchase/Purchase_Order/backOrders",
          },
        ],
      },
      {
        title: "Purchase Entry |",
        key: "12.3",
        url: "/autovyn/Purchase/Purchase_Entry",
        children: [
          {
            title: "Assets Purchase Entry |",
            key: "12.3.1",
            ShortCut: "alt+f",
            url: "/autovyn/Purchase/Purchase_Entry/PurchaseEntry",
          },
          {
            title: "Purchased Asset Entry |",
            key: "12.3.2",
            url: "/autovyn/Purchase/Purchase_Entry/purchaseassetentry",
          },
          {
            title: "Purchase View |",
            key: "12.3.3",
            url: "/autovyn/Purchase/Purchase_Entry/view",
          },
        ],
      },
      {
        title: "Reports |",
        key: "12.5",
        url: "/autovyn/Purchase/Reports",
        children: [
          {
            title: "Purchase Request Report |",
            key: "12.5.1",
            url: "/autovyn/Purchase/Reports/Purchase_Report",
          },
          {
            title: "Purchase Order Detailed Report |",
            key: "12.5.3",
            url: "/autovyn/Purchase/Reports/All_Purchase_Request_View",
          },
          {
            title: "Purchase Order Comparison |",
            key: "12.5.4",
            url: "/autovyn/Purchase/Reports/All_Purchase_Order_Report",
          },
          {
            title: "Category Wise Report |",
            key: "12.5.2",
            url: "/autovyn/Purchase/Reports/CategoryWiseReport",
          },
        ],
      },
    ],
  },
  // {
  //   title: "MGA",
  //   url: "/autovyn/MGA",
  //   ShortCut: "alt+m",
  //   icon: (
  //     <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
  //       {/* <GrUserAdmin size={34} className="" title="Presale" /> */}
  //       <IoIdCard size={38} className="" title="MGA" />
  //       {/* <FaCar size={34} className="" title="Presale" /> */}
  //     </div>
  //   ),
  //   key: "10",
  //   children: [
  //     {
  //       title: "MGA Approval (Post Delivery)",
  //       key: "10.1.1",
  //       url: "/autovyn/MGA/MGA_Approval",
  //       children: [
  //         {
  //           title: "Process Flow |",
  //           key: "10.1.6",
  //           url: "/autovyn/MGA/MGAApproval/Processflow",
  //           ShortCut: "alt+a",
  //         },
  //         {
  //           title: "MGA Request Form |",
  //           key: "10.1.2",
  //           ShortCut: "alt+b",
  //           url: "/autovyn/MGA/MGAApproval",
  //         },
  //         {
  //           title: "MGA View |",
  //           key: "10.1.3",
  //           ShortCut: "alt+c",
  //           url: "/autovyn/MGA/MGAApproval/MGAView",
  //         },
  //         {
  //           title: "MGA Approval |",
  //           ShortCut: "alt+d",
  //           key: "10.1.4",
  //           url: "/autovyn/MGA/MGAApproval/ApproverGrid",
  //         },
  //         {
  //           title: "MGA Details |",
  //           key: "10.1.5",
  //           ShortCut: "alt+e",
  //           url: "/autovyn/MGA/MGAApproval/MGADetails",
  //         },
  //         {
  //           title: "MGA Update |",
  //           key: "10.1.8",
  //           ShortCut: "alt+f",
  //           url: "/autovyn/MGA/MGAApproval/MGAUpdate",
  //         },
  //         {
  //           title: "Report |",
  //           key: "10.1.7",
  //           ShortCut: "alt+g",
  //           url: "/autovyn/MGA/MGAApproval/Reports",
  //         },
  //         {
  //           title: "Dashboard |",
  //           key: "10.1.9",
  //           url: "/autovyn/MGA/MGAApproval/Dashboards",
  //         },
  //       ],
  //     },
  //   ],
  // },
  {
    title: "Admin",
    url: "/autovyn/admin",
    ShortCut: "alt+u",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <GrUserAdmin size={30} className="" title="Admin" /> */}
        <Image src="/sidebaricon/Admin.png" alt="Autovyn" width={25} height={25} />
      </div>
    ),
    key: "8",
    children: [
      {
        title: "Admin |",
        key: "8.1",
        url: "/autovyn/admin/Admin",
        children: [
          {
            title: "Company User Rights |",
            key: "8.1.1",
            url: "/autovyn/admin/rights",
            ShortCut: "alt+a",
          },
          {
            title: "User Rights |",
            key: "8.1.11",
            url: "/autovyn/admin/UserLevelRights",
            ShortCut: "alt+b",
          },
          {
            title: "Dealer Rights |",
            key: "8.1.10",
            url: "/autovyn/admin/DealerRights",
          },
          {
            title: "Expense Template Rights |",
            key: "8.1.16",
            url: "/autovyn/admin/Expense_Template_Rights",
          },
          {
            title: "Whatsapp Rights |",
            key: "8.1.18",
            url: "/autovyn/admin/Whatsapp_Rights",
          },
          {
            title: "Employeemaster Salary Break Rights |",
            key: "8.1.19",
            url: "/autovyn/admin/Employeemaster_Salary_Break_Rights",
          },
          {
            title: "Approval Matrix |",
            key: "8.1.2",
            ShortCut: "alt+c",
            url: "/autovyn/admin/approvalrights",
          },
          {
            title: "Hierarchy Window |",
            key: "8.1.3",
            url: "/autovyn/admin/HierarchyWindow",
          },
          {
            title: "Hierarchy Window Loaction Wise |",
            key: "8.1.4",
            url: "/autovyn/admin/HierarchyByLocation",
          },
          {
            title: "Approval Matrix Excel Import |",
            key: "8.1.5",
            url: "/autovyn/admin/approvalmatrixexcel",
          },
          {
            title: "User Excel Import |",
            key: "8.1.6",
            url: "/autovyn/admin/userexcelimport",
          },
          {
            title: "User Rights Excel Import |",
            key: "8.1.7",
            url: "/autovyn/admin/userrightsexcel",
          },
          {
            title: "Message View |",
            key: "8.1.8",
            url: "/autovyn/admin/MessageView",
          },
          {
            title: "Aadhaar Pan Log View |",
            key: "8.1.17",
            url: "/autovyn/admin/AadhaarPanLogsView",
          },
          {
            title: "Api Verification |",
            key: "8.1.9",
            url: "/autovyn/admin/ApiVerification",
          },
          {
            title: "Release Notes Form |",
            key: "8.1.12",
            url: "/autovyn/admin/release_notes",
          },
          {
            title: "My Shortcuts |",
            key: "8.1.13",
            url: "/autovyn/admin/My_Shortcuts",
          },
          {
            title: "Generate Api Key |",
            key: "8.1.14",
            url: "/autovyn/admin/Generate_Api_Key",
          },
          {
            title: "Employee Master With Basic Info |",
            key: "8.1.15",
            url: "/autovyn/payroll/Master/Emp_Master_Basic_Info",
          },

        ],
      },
      {
        title: "Daily Task Manager |",
        key: "9.5",
        url: "/autovyn/admin/Daily_chart",
        children: [
          {
            title: "Daily Task |",
            key: "9.5.1",
            url: "/autovyn/admin/Daily_chart/DailyTaskManager",
          },

          {
            title: "Manager View |",
            key: "9.5.2",
            url: "/autovyn/admin/Daily_chart/DailyTaskManager/ManagerView",
          },
        ],
      },
      {
        title: "HRMS |",
        key: "8.2",
        url: "/autovyn/admin/HRMS",
        children: [
          {
            title: "Profile Update |",
            key: "8.2.1",
            ShortCut: "alt+d",
            url: "/autovyn/admin/mandatory",
          },
          {
            title: "Attendance Status |",
            key: "8.2.2",
            url: "/autovyn/admin/AttendanceStatus",
          },
        ],
      },
      // {
      //   title: "Cost Sheet |",
      //   key: "8.3",
      //   url: "/autovyn/admin/Cost_Sheet",
      //   children: [
      //     {
      //       title: "ICM |",
      //       key: "8.3.1",
      //       ShortCut: "alt+e",
      //       url: "/autovyn/sales/icmCostSheet/mainPage",
      //     },
      //     {
      //       title: "ICM Payable Ledger Mapper |",
      //       key: "8.3.2",
      //       url: "/autovyn/sales/ICMPayableMapper",
      //     },
      //   ],
      // },
      {
        title: "TV Setup |",
        key: "8.4",
        url: "/autovyn/admin/TV_Setup",
        children: [
          {
            title: "Approval Matrix |",
            key: "8.4.1",
            ShortCut: "alt+f",
            url: "/autovyn/admin/TvApproval",
          },
        ],
      },
      {
        title: "User excel |",
        key: "8.5",
        url: "/autovyn/admin/User_excel",
        children: [
          {
            title: "User Rights Report |",
            key: "8.5.1",
            ShortCut: "alt+g",
            url: "/autovyn/admin/user",
          },
          {
            title: "User Rights Update (Excel) |",
            key: "8.5.2",
            url: "/autovyn/admin/User_Rights_Excel_Update",
          },
        ],
      },
      {
        title: "Master |",
        key: "8.6",
        url: "/autovyn/admin/Master",
        children: [
          {
            title: "Miscellaneous Masters |",
            key: "2.1.6",
            url: "/autovyn/admin/Master/Miscellaneous_Masters",
          },
          {
            title: "Logo Upload |",
            key: "8.6.2",
            url: "/autovyn/admin/Master/Logo_Upload",
          },
          {
            title: "Model Master |",
            key: "8.6.3",
            url: "/autovyn/admin/Master/Model_Master",
          },
          {
            title: "Group Master |",
            key: "1.22.1",
            url: "/autovyn/admin/Master/Groupmaster",
          },
          {
            title: "Insurance Master |",
            key: "1.22.2",
            url: "/autovyn/admin/Master/InsuranceMaster",
          },
        ],
      },
      {
        title: "Query Analyzer |",
        key: "8.7",
        url: "/autovyn/admin/QueryAnalyzer",
        children: [
          {
            title: "Query Analyzer |",
            key: "8.7.1",
            url: "/autovyn/admin/QueryAnalyzer/QueryAnalyzer",
          },
        ],
      },
    ],
  },
  {
    title: "Expense Mg'mt",
    url: "/autovyn/expense",
    ShortCut: "alt+x",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <Wallet
          className="w-8 h-8 text-green-500"
          size={30}
          title="Expense Management"
        />
        {/* <DollarSign className="absolute w-4 h-4 text-gray-700 -top-1 right-2" size={30} title="Expense Management" /> */}
        {/* <GrUserAdmin size={30} className="" title="Admin" /> */}
      </div>
    ),
    key: "13",
    children: [
      {
        title: "Expense Mng't |",
        key: "2.11",
        url: "/autovyn/expense/Expense_Mng",
        children: [
          {
            title: "Processflow |",
            key: "2.11.9",
            url: "/autovyn/expense/Processflow",
          },
          {
            title: "View Expense |",
            key: "2.11.1",
            ShortCut: "alt+q",
            url: "/autovyn/expense/viewExpense",
          },
          {
            title: "Add Expense |",
            key: "2.11.2",
            ShortCut: "alt+b",
            url: "/autovyn/expense/addExpense",
          },
          {
            title: "Approve Expense |",
            key: "2.11.3",
            ShortCut: "alt+c",
            url: "/autovyn/expense/approveExpense",
          },
          {
            title: "Add Template |",
            key: "2.11.4",
            ShortCut: "alt+d",
            url: "/autovyn/expense/addTemplate",
          },
          {
            title: "Location Wise Report |",
            key: "2.11.6",
            ShortCut: "alt+e",
            url: "/autovyn/expense/ExpenseReport",
          },
          {
            title: "DashBoard |",
            key: "2.11.5",
            ShortCut: "alt+f",
            url: "/autovyn/expense/expensedashboard",
          },
          {
            title: "Add Budget |",
            key: "2.11.7",
            ShortCut: "alt+g",
            url: "/autovyn/expense/addBudget",
          },
          {
            title: "Template Wise Report |",
            key: "2.11.8",
            url: "/autovyn/expense/TemplateWiseReport",
          },
          {
            title: "Month Wise Report |",
            key: "2.11.10",
            url: "/autovyn/expense/monthWiseReport",
          },
        ],
      },
    ],
  },
  {
    title: "Demo Car",
    url: "/autovyn/Demo_Car_Gatepass",
    ShortCut: "alt+g",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <GrUserAdmin size={30} className="" title="Admin" /> */}
        <Car
          className="w-8 h-8 text-blue-500"
          size={30}
          title="Demo Car Gatepass"
        />
      </div>
    ),
    key: "14",
    children: [
      {
        title: "Demo GatePass |",
        key: "2.10",
        url: "/autovyn/Demo_Car_Gatepass/Demo_Chart",
        children: [
          {
            title: "Process Flow |",
            key: "2.10.12",
            ShortCut: "alt+a",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/Process_Flow",
          },
          {
            title: "Demo Car Master |",
            key: "2.10.5",
            ShortCut: "alt+a",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/DemoCarMaster",
          },
          {
            title: "Dashboard Window |",
            key: "2.10.1",
            ShortCut: "alt+b",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/DashboardWindow",
          },
          {
            title: "DemoCar Master Excel Import |",
            key: "2.10.9",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/ExcelImportDemoCar",
          },
          {
            title: "DemoGatepass Request |",
            key: "2.10.2",
            ShortCut: "alt+c",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass",
          },
          {
            title: "DemoGatepass Approval |",
            key: "2.10.3",
            ShortCut: "alt+d",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/approvergrid",
          },
          {
            title: "Guard View |",
            key: "2.10.4",
            ShortCut: "alt+e",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/GuardView",
          },
          {
            title: "Report |",
            key: "2.10.6",
            ShortCut: "alt+f",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Report",
          },
          {
            title: "Ride Wise Report |",
            key: "2.10.7",
            ShortCut: "alt+g",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Report/RideWiseReport",
          },
          {
            title: "Update In/Out Km |",
            key: "2.10.8",
            ShortCut: "alt+i",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Report/UpdateInOutKm",
          },
          {
            title: "Criteria Wise Report |",
            key: "2.10.10",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/criteria",
          },
          {
            title: "DemoCar Detailed Report |",
            key: "2.10.11",
            url: "/autovyn/Demo_Car_Gatepass/Demo_Chart/DemoCarGatepass/Detailed_Report",
          },
        ],
      },
      {
        title: "Fuel Management |",
        key: "1.7",
        url: "/autovyn/Demo_Car_Gatepass/Fuel_chart",
        children: [
          {
            title: "New Car Fuel Slip |",
            key: "1.7.1",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/newcarfuelslip",
          },
          {
            title: "Branch Master |",
            key: "1.7.2",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/branchmaster",
          },
          {
            title: "Demo Car Master |",
            key: "1.7.3",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/democarmaster",
          },
          {
            title: "Demo Car Fuel Slip |",
            key: "1.7.4",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/democarfuelslip",
          },
          {
            title: "Demo Car Slip Print |",
            key: "1.7.5",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/democarslipprint",
          },
          {
            title: "Inter Branch Slip |",
            key: "1.7.6",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/interbranchslip",
          },
          {
            title: "Inter Branch Print |",
            key: "1.7.7",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/interbranchprint",
          },
          {
            title: "Fuel Slip Register |",
            key: "1.7.8",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/report",
          },
          {
            title: "Fuel Slip Re-Print |",
            key: "1.7.9",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/fuelSlipRePrint",
          },
          {
            title: "DemoCar Master Excel Import",
            key: "1.7.10",
            url: "/autovyn/Demo_Car_Gatepass/Fuel_chart/ExcelImportDemoCar",
          },
        ],
      },
    ],
  },
  {
    title: "Accounts ERP",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer  hover:duration-300 hover:ease-linear ">
        <MdAccountCircle size={30} className="" title="Account" />
      </div>
    ),
    url: "/autovyn/account",
    key: "1",
    ShortCut: "",
    children: [
      {
        title: "Petty Cash |",
        key: "1.4",
        url: "/autovyn/account/Petty_chart",
        children: [
          {
            title: "Petty Cash Raiser |",
            key: "1.4.1",
            url: "/autovyn/account/pettycash",
          },
          {
            title: "Petty Cash Approve |",
            key: "1.4.2",
            url: "/autovyn/account/pettycashapprover",
          },
          {
            title: "Petty Cash Cashier |",
            key: "1.4.3",
            url: "/autovyn/account/pettycashcashier",
          },
        ],
      },

      {
        title: "Budget |",
        key: "1.6",
        url: "/autovyn/account/Budget_chart",
        children: [
          {
            title: "Create Budget |",
            key: "1.6.1",
            url: "/autovyn/payroll/budgeting",
          },
          {
            title: "Budget DashBoard |",
            key: "1.6.2",
            url: "/autovyn/payroll/budgetDashboard",
          },
          {
            title: "Branch Expense |",
            key: "1.6.3",
            url: "/autovyn/account/Branch_Expense",
          },
          {
            title: "Expense Allocation |",
            key: "1.6.4",
            url: "/autovyn/account/Expense_Allocation",
          },
        ],
      },
      // {
      //   title: "Fuel Management |",
      //   key: "1.7",
      //   url: "/autovyn/account/Fuel_chart",
      //   children: [
      //     {
      //       title: "New Car Fuel Slip |",
      //       key: "1.7.1",
      //       url: "/autovyn/account/newcarfuelslip",
      //     },
      //     {
      //       title: "Branch Master |",
      //       key: "1.7.2",
      //       url: "/autovyn/account/branchmaster",
      //     },
      //     {
      //       title: "Demo Car Master |",
      //       key: "1.7.3",
      //       url: "/autovyn/account/democarmaster",
      //     },
      //     {
      //       title: "Demo Car Fuel Slip |",
      //       key: "1.7.4",
      //       url: "/autovyn/account/democarfuelslip",
      //     },
      //     {
      //       title: "Demo Car Slip Print |",
      //       key: "1.7.5",
      //       url: "/autovyn/account/democarslipprint",
      //     },
      //     {
      //       title: "Inter Branch Slip |",
      //       key: "1.7.6",
      //       url: "/autovyn/account/interbranchslip",
      //     },
      //     {
      //       title: "Inter Branch Print |",
      //       key: "1.7.7",
      //       url: "/autovyn/account/interbranchprint",
      //     },
      //     {
      //       title: "Fuel Slip Register |",
      //       key: "1.7.8",
      //       url: "/autovyn/account/report",
      //     },
      //     {
      //       title: "Fuel Slip Re-Print |",
      //       key: "1.7.9",
      //       url: "/autovyn/account/fuelSlipRePrint",
      //     },
      //     {
      //       title: "DemoCar Master Excel Import",
      //       key: "1.7.10",
      //       url: "/autovyn/account/ExcelImportDemoCar",
      //     },
      //   ],
      // },
      // {
      //   title: "Payment's |",
      //   key: "1.8",
      //   url: "/autovyn/account/Payment_chart",
      //   children: [
      //     {
      //       title: "Vendor Payment |",
      //       key: "1.8.1",
      //       url: "/autovyn/account/Api_Banking",
      //     },
      //     {
      //       title: "Bank Statement |",
      //       key: "1.8.2",
      //       url: "/autovyn/account/BankStatement",
      //     },
      //     {
      //       title: "Self Bank transfer |",
      //       key: "1.8.3",
      //       url: "/autovyn/account/SelfBankTrf",
      //     },
      //     {
      //       title: "Corporate Credit Card |",
      //       key: "1.8.4",
      //       url: "/autovyn/account/Corp_Credit_Card",
      //     },
      //     {
      //       title: "HSBC Auto Debit |",
      //       key: "1.8.5",
      //       url: "/autovyn/account/hsbc_payment",
      //     },
      //     {
      //       title: "MSIL Payment |",
      //       key: "1.8.6",
      //       url: "/autovyn/account/Msil_Payment",
      //     },
      //     {
      //       title: "Quick Vendor Payment |",
      //       key: "1.8.7",
      //       url: "/autovyn/account/quickVendorPymt",
      //     },
      //     {
      //       title: "Balance summary |",
      //       key: "1.8.8",
      //       url: "/autovyn/account/BalanceCheck",
      //     },
      //     {
      //       title: "Balance Trf to CC |",
      //       key: "1.8.9",
      //       url: "/autovyn/account/ManyToOneSelfTrf",
      //     },
      //     {
      //       title: "CC to Others |",
      //       key: "1.8.10",
      //       url: "/autovyn/account/CcToOtherTrf",
      //     },
      //     {
      //       title: "Export Banking User Rights |",
      //       key: "1.8.11",
      //       url: "/autovyn/account/Banking_User_Rights",
      //     },
      //     {
      //       title: "Banking Detailed Report |",
      //       key: "1.8.12",
      //       url: "/autovyn/account/Banking_Detailed_Report",
      //     },
      //   ],
      // },
      {
        title: "Ledger Master |",
        key: "1.9",
        url: "/autovyn/account/Ledger_chart",
        children: [
          {
            title: "Ledger View |",
            key: "1.9.1",
            url: "/autovyn/account/LedgMaster/LedgView",
          },
          {
            title: "New Ledger |",
            key: "1.9.2",
            url: "/autovyn/account/LedgMaster/LedgNew",
          },
        ],
      },
      {
        title: "Voucher |",
        key: "1.10",
        url: "/autovyn/account/Voucher_chart",
        children: [
          {
            title: "Voucher Master |",
            key: "1.10.1",
            url: "/autovyn/account/VoucherMaster",
          },
          {
            title: "Payment Request |",
            key: "1.10.2",
            url: "/autovyn/account/PaymentVoucher",
          },
          {
            title: "Payment Request View |",
            key: "1.10.3",
            url: "/autovyn/account/PaymentVoucherView",
          },
        ],
      },
      // {
      //   title: "Inventory Management |",
      //   key: "1.13",
      //   url: "/autovyn/account/Inventory_chart",
      //   children: [
      //     {
      //       title: "Ledger Masters |",
      //       key: "1.13.1",
      //       url: "/autovyn/account/inventory",
      //     },
      //     {
      //       title: "View Item Master |",
      //       key: "1.13.2",
      //       url: "/autovyn/account/inventory/ItemViewMaster",
      //     },
      //     {
      //       title: "Item Master |",
      //       key: "1.13.3",
      //       url: "/autovyn/account/inventory/itemMaster",
      //     },
      //     {
      //       title: "Items Excel Import |",
      //       key: "1.13.4",
      //       url: "/autovyn/account/inventory/itemMasterExcel",
      //     },
      //     {
      //       title: "BranchWise Opening Excel Import |",
      //       key: "1.13.15",
      //       url: "/autovyn/account/inventory/Branchwise_Opening_Excel_Import",
      //     },
      //     {
      //       title: "Purchase Entry |",
      //       key: "1.13.5",
      //       url: "/autovyn/account/inventory/purchase",
      //     },
      //     {
      //       title: "Sale Entry |",
      //       key: "1.13.6",
      //       url: "/autovyn/account/inventory/sale",
      //     },
      //     {
      //       title: "Purchase View |",
      //       key: "1.13.7",
      //       url: "/autovyn/account/inventory/view",
      //     },
      //     {
      //       title: "Sale View |",
      //       key: "1.13.9",
      //       url: "/autovyn/account/inventory/viewSale",
      //     },
      //     {
      //       title: "Item Wise Transaction |",
      //       key: "1.13.8",
      //       url: "/autovyn/account/inventory/ItemWiseTransaction",
      //     },
      //     {
      //       title: "Cancel Entry |",
      //       key: "1.13.10",
      //       url: "/autovyn/account/inventory/entryCancel",
      //     },
      //     {
      //       title: "Stock Transfer - Out |",
      //       key: "1.13.11",
      //       url: "/autovyn/account/inventory/Trfout",
      //     },
      //     {
      //       title: "Stock Transfer - In |",
      //       key: "1.13.12",
      //       url: "/autovyn/account/inventory/TrfIn",
      //     },
      //     {
      //       title: "Item Ledger View |",
      //       key: "1.13.13",
      //       url: "/autovyn/account/inventory/ItemLedgerView",
      //     },
      //     {
      //       title: "Purchase Import |",
      //       key: "1.13.14",
      //       url: "/autovyn/account/inventory/purchaseImport",
      //     },
      //   ],
      // },
      {
        title: "Daily Cash Updation |",
        key: "1.14",
        url: "/autovyn/account/Dailycash_chart",
        children: [
          {
            title: "Daily Cash Balance Updation |",
            key: "1.14.1",
            url: "/autovyn/account/Daily_Cash_Bal_Updation",
          },
          {
            title: "Cashier view |",
            key: "1.14.2",
            url: "/autovyn/account/Cashier_view",
          },
          {
            title: "CEO Branchwise view |",
            key: "1.14.3",
            url: "/autovyn/account/CEO_branch_view",
          },
          {
            title: "CEO Ledgerwise view |",
            key: "1.14.4",
            url: "/autovyn/account/CEO_ledger_view",
          },
          {
            title: "Cashier Daily Report |",
            key: "1.14.5",
            url: "/autovyn/account/Cashier_Daily_Report",
          },
          {
            title: "Cashier View |",
            key: "1.14.6",
            url: "/autovyn/account/Cashier_Daily_Report/CashierView",
          },
        ],
      },
      {
        title: "Masters |",
        key: "1.15",
        url: "/autovyn/account/Masters",
        // ShortCut: "ctrl+M",
        children: [
          {
            title: "Customer Account |",
            Abbr: "Customer |",
            ShortCut: "alt+a",
            Home_Visible: 1,
            key: "1.15.1",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Vendor Account |",
            Abbr: "Vendor |",
            Home_Visible: 1,
            key: "1.15.2",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Ledger Account |",
            Abbr: "Ledger |",
            Home_Visible: 1,
            ShortCut: "alt+b",
            key: "1.15.3",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Bank/Cash Account |",
            Abbr: "Bank/Cash |",
            Home_Visible: 1,
            key: "1.15.4",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Fixed Assets |",
            Abbr: "Fixed Assets |",
            Home_Visible: 1,
            key: "1.15.5",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Account Group  |",
            Abbr: "Group |",
            ShortCut: "alt+c",
            Home_Visible: 1,
            key: "1.15.6",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Co. Act. Group |",
            Abbr: "Co. Act. |",
            Home_Visible: 1,
            key: "1.15.7",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Group Visibility |",
            Abbr: "Group Visibility |",
            Home_Visible: 1,
            key: "1.15.8",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Voucher Master  |",
            Abbr: "Voucher |",
            ShortCut: "alt+d",
            key: "1.15.9",
            Home_Visible: 1,
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "DMS File Mapper |",
            Abbr: "File Mapper |",
            Home_Visible: 1,
            key: "1.15.10",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Standard Narration  |",
            Abbr: "Narration |",
            Home_Visible: 1,
            key: "1.15.11",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Instrument Type  |",
            Abbr: "Instrument |",
            Home_Visible: 1,
            key: "1.15.12",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Cost Center  |",
            Abbr: "Cost Center |",
            Home_Visible: 1,
            key: "1.15.13",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Financier Master |",
            Abbr: "Financier |",
            Home_Visible: 1,
            key: "1.15.14",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Fin. Branch Master |",
            Abbr: "Fin. Branch |",
            Home_Visible: 1,
            key: "1.15.17",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "DSE/Executive Master |",
            Abbr: "Executive |",
            Home_Visible: 1,
            key: "1.15.18",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Chassis Master |",
            Abbr: "Chassis |",
            Home_Visible: 1,
            key: "1.15.19",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Vehicle Model Master |",
            Abbr: "Vehicle Model |",
            Home_Visible: 1,
            key: "1.15.20",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Stock Item Head |",
            Abbr: "Stock Item |",
            Home_Visible: 1,
            key: "1.15.21",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Stock Cost Center |",
            Abbr: "Stock Cost Center |",
            Home_Visible: 1,
            key: "1.15.22",
            url: "/autovyn/account/Unnder_Development",
          },
        ],
      },
      {
        title: "Voucher |",
        key: "1.16",
        url: "/autovyn/account/Voucher",
        children: [
          {
            title: "Receipt Voucher |",
            Abbr: "Receipt |",
            Home_Visible: 1,
            ShortCut: "alt+e",
            key: "1.16.1",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Payment Voucher |",
            Abbr: "Payment |",
            Home_Visible: 1,
            ShortCut: "alt+f",
            key: "1.16.2",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Contra Voucher |",
            Abbr: "Contra |",
            Home_Visible: 1,
            ShortCut: "alt+g",
            key: "1.16.4",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Journal Voucher (JV) |",
            Abbr: "JV |",
            Home_Visible: 1,
            ShortCut: "alt+i",
            key: "1.16.5",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "JV (Income/Expense) Voucher |",
            Abbr: "JV (Income/Exp.) |",
            ShortCut: "alt+j",
            Home_Visible: 1,
            key: "1.16.6",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Sale/Income Voucher  |",
            Abbr: "Sale Voucher |",
            ShortCut: "alt+k",
            Home_Visible: 1,
            key: "1.16.7",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Purchase/Expense Voucher  |",
            Abbr: "Purchase Voucher |",
            Home_Visible: 1,
            key: "1.16.8",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Credit Note (Against Sale)  |",
            Abbr: "CRN (Sale) |",
            Home_Visible: 1,
            key: "1.16.9",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Debit Note (Against Sale)  |",
            Abbr: "DRN (Sale) |",
            key: "1.16.10",
            Home_Visible: 1,
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Credit Note (Against Purchase)  |",
            Abbr: "CRN (Purc) |",
            Home_Visible: 1,
            key: "1.16.11",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Debit Note (Against Purchase)  |",
            Abbr: "DRN (Purc) |",
            Home_Visible: 1,
            key: "1.16.12",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Memorandum Voucher  |",
            Abbr: "Memorandum |",
            Home_Visible: 1,
            key: "1.16.13",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Part Branch Transfer  |",
            Abbr: "Part Trf |",
            Home_Visible: 1,
            key: "1.16.14",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Vehicle Transfer  Out |",
            Abbr: "Trf-Out |",
            Home_Visible: 1,
            key: "1.16.15",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Vehicle Transfer  In |",
            Abbr: "Trf-In |",
            Home_Visible: 1,
            key: "1.16.16",
            url: "/autovyn/account/Unnder_Development",
          },
        ],
      },
      {
        title: "Financial View |",
        key: "1.17",
        url: "/autovyn/account/Financial_View",
        children: [
          {
            title: "Day Book |",
            Abbr: "Day Book |",
            ShortCut: "alt+l",
            Home_Visible: 1,
            key: "1.17.1",
            url: "/autovyn/account/Financial_View/DayBook",
          },
          {
            title: "Trial Balance |",
            Abbr: "Trial Balance |",
            ShortCut: "alt+m",
            Home_Visible: 1,
            key: "1.17.2",
            url: "/autovyn/account/Financial_View/TrialBalance",
          },
          {
            title: "Profit & Loss (P&L) |",
            Abbr: "P&L |",
            Home_Visible: 1,
            key: "1.17.3",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Balance Sheet |",
            Abbr: "Balance Sheet |",
            Home_Visible: 1,
            key: "1.17.4",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Ledger View |",
            Abbr: "Ledger View |",
            ShortCut: "alt+n",
            Home_Visible: 1,
            key: "1.17.6",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Group View |",
            Abbr: "Group View |",
            Home_Visible: 1,
            key: "1.17.7",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Sundry Debtors |",
            Abbr: "Sundry Debtors |",
            Home_Visible: 1,
            key: "1.17.8",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Sundry Creditors |",
            Abbr: "Sundry Creditors |",
            Home_Visible: 1,
            key: "1.17.9",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Statistics View |",
            Abbr: "Statistics View |",
            Home_Visible: 1,
            key: "1.17.10",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Book View |",
            Abbr: "Book View |",
            Home_Visible: 1,
            key: "1.17.11",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
        ],
      },
      {
        title: "Financial Reports |",
        key: "1.18",
        url: "/autovyn/account/Financial_Reports",
        children: [
          {
            title: "Ledger Specific Reports |",
            Abbr: "Ledger Reports |",
            ShortCut: "alt+o",
            Home_Visible: 1,
            key: "1.18.1",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Group Specific Reports |",
            Abbr: "Group Reports |",
            ShortCut: "alt+p",
            Home_Visible: 1,
            key: "1.18.2",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Service Outstanding Reports |",
            Abbr: "Service Outstanding Reports |",
            Home_Visible: 1,
            key: "1.18.3",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Day Book Excel Export |",
            Abbr: "Day Book Excel Export |",
            Home_Visible: 1,
            key: "1.18.4",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Export Unposted Vouchers |",
            Abbr: "Export Unposted Vouchers |",
            Home_Visible: 1,
            key: "1.18.5",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Exceptional Reports |",
            Abbr: "Exceptional Reports |",
            Home_Visible: 1,
            key: "1.18.6",
            url: "/autovyn/account/Unnder_Development",
          },
        ],
      },
      {
        title: "BRS |",
        key: "1.19",
        url: "/autovyn/account/BRS",
        children: [
          {
            title: "Bank Reconciliation |",
            Abbr: "Bank Reconciliation |",
            ShortCut: "alt+q",
            Home_Visible: 1,
            key: "1.19.1",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Centralized Bank Balance Updation|",
            Abbr: "Bank Bal. Updation |",
            Home_Visible: 1,
            key: "1.19.2",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Centralized Bank Balance View |",
            Abbr: "Bank Bal. View |",
            ShortCut: "alt+r",
            Home_Visible: 1,
            key: "1.19.3",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Centralized Bank Balance Import |",
            Abbr: "Bank Bal. Import |",
            Home_Visible: 1,
            key: "1.19.4",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "BRS Status Report |",
            Abbr: "BRS Report |",
            ShortCut: "alt+t",
            Home_Visible: 1,
            key: "1.19.5",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Generate Bank Reco. Backup File |",
            Abbr: "Bank Reco. Backup |",
            Home_Visible: 1,
            key: "1.19.6",
            url: "/autovyn/account/Unnder_Development",
          },
        ],
      },
      {
        title: "GSTR |",
        key: "1.20",
        url: "/autovyn/account/GSTR",
        children: [
          {
            title: "GSTR-1 |",
            Abbr: "GSTR-1 |",
            ShortCut: "alt+u",
            Home_Visible: 1,
            key: "1.20.1",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "GSTR-3B |",
            Abbr: "GSTR-3B |",
            Home_Visible: 1,
            ShortCut: "alt+v",
            key: "1.20.2",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Input/Output Register |",
            Abbr: "Input/Output |",
            Home_Visible: 1,
            key: "1.20.3",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Import GSTR-1 Portal IRN File |",
            Abbr: "Import IRN |",
            ShortCut: "alt+w",
            Home_Visible: 1,
            key: "1.20.4",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Portal IRN vs Autovyn Data |",
            Abbr: "IRN vs Autovyn |",
            Home_Visible: 1,
            key: "1.20.5",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Import GSTR-2B Portal  |",
            Abbr: "Import GSTR-2B |",
            Home_Visible: 1,
            key: "1.20.6",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "GSTR-2B (Autovyn vs Portal 2B) |",
            Abbr: "Autovyn vs 2B |",
            Home_Visible: 1,
            key: "1.20.7",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "GSTR-2B (Portal 2B vs Autovyn) |",
            Abbr: "2B vs Autovyn |",
            Home_Visible: 1,
            key: "1.20.8",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "GST Exeptional Report|",
            Abbr: "GST Exeptional |",
            Home_Visible: 1,
            key: "1.20.9",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Check Duplicate Voucher Number|",
            Abbr: "Check Duplicate Voucher Number |",
            Home_Visible: 1,
            key: "1.20.10",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Pending IRN Data|",
            Abbr: "Pending IRN |",
            Home_Visible: 1,
            key: "1.20.11",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Find PAN/GST/TAN NO Wise Transactions |",
            Abbr: "PAN Transactions |",
            Home_Visible: 1,
            key: "1.20.12",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "GST No. Wise B2B Transactions |",
            Abbr: "GST Wise B2B Tran. |",
            Home_Visible: 1,
            key: "1.20.13",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Check Missing Seq. In Document Series |",
            Abbr: "Check Missing Seq. |",
            Home_Visible: 1,
            key: "1.20.14",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "Update GST Reco. Date From Excel |",
            Abbr: "GST Reco. Date |",
            Home_Visible: 1,
            key: "1.20.15",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
        ],
      },
      {
        title: "TDS - TCS |",
        key: "1.21",
        url: "/autovyn/account/TDS_TCS",
        children: [
          {
            title: "TDS Section Master |",
            Abbr: "TDS Section |",
            Home_Visible: 1,
            ShortCut: "alt+x",
            key: "1.21.1",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "TDS Deduction Report |",
            Abbr: "TDS Deduction |",
            Home_Visible: 1,
            key: "1.21.2",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "TDS Detailed Report |",
            Abbr: "TDS Detailed |",
            ShortCut: "alt+y",
            Home_Visible: 1,
            key: "1.21.3",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Employee TDS Calculation Sheet |",
            Abbr: "TDS Calc. |",
            Home_Visible: 1,
            key: "1.21.4",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Employee Investment Updation |",
            Abbr: "Employee Investment |",
            Home_Visible: 1,
            key: "1.21.5",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "TDS Month Wise Report |",
            Abbr: "TDS Month Wise |",
            Home_Visible: 1,
            key: "1.21.6",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Update TDS Reco. Date On Tran ID |",
            Abbr: "Update TDS Reco. Date |",
            Home_Visible: 1,
            key: "1.21.7",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "TCS Section Master |",
            Abbr: "TCS Section |",
            Home_Visible: 1,
            key: "1.21.8",
            url: "/autovyn/account/Unnder_Development",
            border: true,
          },
          {
            title: "TCS Deduction Report |",
            Abbr: "TCS Deduction  |",
            Home_Visible: 1,
            key: "1.21.9",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "TCS Detailed Report |",
            Abbr: "TCS Detailed   |",
            Home_Visible: 1,
            key: "1.21.10",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "TCS Summary |",
            Abbr: "TCS Summary |",
            Home_Visible: 1,
            key: "1.21.11",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "PAN Wise TCS Details |",
            Abbr: "PAN Wise TCS |",
            Home_Visible: 1,
            key: "1.21.12",
            url: "/autovyn/account/Unnder_Development",
          },
          {
            title: "Import TCS Data From Excel Sheet |",
            Abbr: "Import TCS Data |",
            Home_Visible: 1,
            key: "1.21.13",
            url: "/autovyn/account/Unnder_Development",
          },
        ],
      },
      // {
      //   title: "Extra Master |",
      //   key: "1.22",
      //   url: "#",
      //   children: [
      //     {
      //       title: "Group Master |",
      //       key: "1.22.1",
      //       url: "/autovyn/payroll/Groupmaster",
      //     },
      //     {
      //       title: "Insurance Master |",
      //       key: "1.22.2",
      //       url: "/autovyn/payroll/InsuranceMaster",
      //     },
      //   ],
      // },
    ],
  },
  {
    title: "Honda Autowheels",
    url: "/autovyn/Auto_wheels",
    ShortCut: "alt+o",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
        <GiCarWheel size={30} className="" title="Dashboard" />
        {/* <FaCar size={30} className="" title="Presale" /> */}
      </div>
    ),
    key: "16",
    children: [
      {
        title: "Honda |",
        key: "16.1",
        url: "/autovyn/Auto_wheels/Autowheels_Import",
        children: [
          {
            title: "Sale Register Import  (Sales) |",
            key: "16.1.1",
            ShortCut: "alt+a",
            url: "/autovyn/Auto_wheels/Sales_Import",
          },
          {
            title: "Sale Register Import (WorkShop) |",
            key: "16.1.6",
            ShortCut: "alt+b",
            url: "/autovyn/Auto_wheels/Workshop_Import",
          },
          {
            title: "AMC Import |",
            key: "16.1.2",
            ShortCut: "alt+c",
            url: "/autovyn/Auto_wheels/AMC_Import",
          },
          {
            title: "EW Import |",
            key: "16.1.3",
            ShortCut: "alt+d",
            url: "/autovyn/Auto_wheels/EW_Import",
          },
          {
            title: "Price List Import |",
            key: "16.1.4",
            ShortCut: "alt+e",
            url: "/autovyn/Auto_wheels/Price_List",
          },
          {
            title: "Purchase Import |",
            key: "16.1.5",
            ShortCut: "alt+f",
            url: "/autovyn/Auto_wheels/Purchase_Import",
          },
          {
            title: "Insurance Import |",
            key: "16.1.7",
            ShortCut: "alt+g",
            url: "/autovyn/Auto_wheels/Insurance_Import",
          },
        ],
      },
    ],
  },
  // {
  //   title: "MIS Dashboard",
  //   url: "/autovyn/MIS_Dashboards",
  //   ShortCut: "alt+b",
  //   icon: (
  //     <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
  //       {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
  //       <MdDashboard size={30} className="" title="Dashboard" />
  //       {/* <FaCar size={30} className="" title="Presale" /> */}
  //     </div>
  //   ),
  //   key: "99",
  //   children: [
  //     {
  //       title: "Workshop Dashboards |",
  //       key: "99.2",
  //       url: "/autovyn/MIS_Dashboards/Workshop_Dashboards",
  //       children: [
  //         {
  //           title: "Dashboard |",
  //           key: "99.2.4",
  //           ShortCut: "alt+a",
  //           url: "/autovyn/MIS_Dashboards/workdashboard",
  //         },
  //         {
  //           title: "Load Dashboard  |",
  //           key: "99.2.1",
  //           ShortCut: "alt+b",
  //           url: "/autovyn/MIS_Dashboards/workshopdashboard",
  //         },
  //         {
  //           title: "Labour Dashboard  |",
  //           key: "99.2.2",
  //           ShortCut: "alt+c",
  //           url: "/autovyn/MIS_Dashboards/workshoplabour",
  //         },
  //         {
  //           title: "Labour Discount Dashboard |",
  //           key: "99.2.3",
  //           ShortCut: "alt+d",
  //           url: "/autovyn/MIS_Dashboards/workshoplabourdiscount",
  //         },
  //         {
  //           title: "Spares Dashboard |",
  //           key: "99.2.5",
  //           ShortCut: "alt+d",

  //           url: "/autovyn/MIS_Dashboards/workshopspares",
  //         },
  //         {
  //           title: "Spares Discount Dashboard |",
  //           key: "99.2.6",
  //           ShortCut: "alt+e",
  //           url: "/autovyn/MIS_Dashboards/workshopsparesdiscount",
  //         },
  //         {
  //           title: "WorkShop Profit |",
  //           key: "99.2.7",
  //           ShortCut: "alt+f",
  //           url: "/autovyn/MIS_Dashboards/Workshop_Profit",
  //         },
  //         {
  //           title: "WorkShop Bill Wise Profit |",
  //           key: "99.2.9",
  //           url: "/autovyn/MIS_Dashboards/Workshop_BillWise_Profit",
  //         },
  //         {
  //           title: "Profit Margin |",
  //           key: "99.2.8",
  //           url: "/autovyn/MIS_Dashboards/Profit_Margin",
  //         },
  //         {
  //           title: "Find Missing Invoice Sequence|",
  //           key: "99.2.11",
  //           url: "/autovyn/dashboards/Find_Missing_Bill_Seq",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Bodyshop Dashboards |",
  //       key: "99.3",
  //       url: "/autovyn/MIS_Dashboards/Bodyshop_Dashboards",
  //       children: [
  //         {
  //           title: "Dashboard |",
  //           key: "99.3.1",
  //           ShortCut: "alt+g",
  //           url: "/autovyn/MIS_Dashboards/bodydashboard",
  //         },
  //         {
  //           title: "Load Dashboard  |",
  //           key: "99.3.2",

  //           url: "/autovyn/MIS_Dashboards/bodyshopLoad",
  //         },
  //         {
  //           title: "Labour Dashboard  |",
  //           key: "99.3.3",
  //           ShortCut: "alt+i",
  //           url: "/autovyn/MIS_Dashboards/bodyshoplabour",
  //         },
  //         {
  //           title: "Labour Discount Dashboard  |",
  //           key: "99.3.4",
  //           ShortCut: "alt+j",
  //           url: "/autovyn/MIS_Dashboards/bodyshoplabourdiscount",
  //         },
  //         {
  //           title: "Spares Dashboard  |",
  //           key: "99.3.5",
  //           ShortCut: "alt+k",
  //           url: "/autovyn/MIS_Dashboards/bodyshopspares",
  //         },
  //         {
  //           title: "Spares Discount Dashboard  |",
  //           key: "99.3.6",
  //           ShortCut: "alt+l",
  //           url: "/autovyn/MIS_Dashboards/bodyshopsparesdiscount",
  //         },
  //         {
  //           title: "BodyShop Profit |",
  //           key: "99.3.7",
  //           url: "/autovyn/MIS_Dashboards/BodyShop_Profit",
  //         },
  //         {
  //           title: "BodyShop Bill Wise Profit |",
  //           key: "99.3.9",
  //           url: "/autovyn/MIS_Dashboards/bodyshop_BillWise_Profit",
  //         },
  //       ],
  //     },
  //   ],
  // },
  {
    title: "Doc's Mg'mt",
    url: "/autovyn/Document_Management",
    // ShortCut: "alt+z",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaFolderOpen size={30} className="" title="Document_Upload" />
      </div>
    ),
    key: "19",
    children: [
      {
        title: "Document Management |",
        key: "19.1",
        url: "/autovyn/Document_Management/Document_Managment",
        children: [
          {
            title: "Doc. Management |",
            key: "19.1.1",
            // ShortCut: "alt+k",
            url: "/autovyn/Document_Management/Document_Managment/Document_Management",
          },
          {
            title: "Document View |",
            key: "19.1.2",
            // ShortCut: "alt+l",
            url: "/autovyn/Document_Management/Document_Managment/Documents_View",
          },
          {
            title: "At - A - Glance |",
            key: "19.1.3",
            // ShortCut: "alt+l",
            url: "/autovyn/Document_Management/Document_Managment/At_a_Glance",
          },
        ],
      },
    ],
  },
  {
    title: "Excel Import",
    url: "/autovyn/excel_import_utility",
    // ShortCut: "alt+z",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <MdFileUpload size={30} className="" title="excel_import_utility" />
      </div>
    ),
    key: "18",
    children: [
      {
        title: "Excel Import Utility |",
        key: "18.1",
        url: "/autovyn/excel_import_utility/excel_chart",
        children: [
          {
            title: "Aadhaar Verify By Excel |",
            key: "18.1.1",
            url: "/autovyn/excel_import_utility/excel_import_utility/aadhaarVerifyByExcelImport",
            // ShortCut: "alt+a",
          },
          {
            title: "Pan Verify By Excel  |",
            key: "18.1.2",
            // ShortCut: "alt+b",
            url: "/autovyn/excel_import_utility/excel_import_utility/panVerifyByExcelImport",
          },
        ],
      },
      {
        title: "Hyundai Excel Import |",
        key: "18.2",
        url: "/autovyn/excel_import_utility/hyuindai_chart",
        children: [
          {
            title: "Counter Sale Register |",
            key: "18.2.1",
            url: "/autovyn/excel_import_utility/counter",
          },
          {
            title: "Vehicle Purchase Import |",
            key: "18.2.2",
            url: "/autovyn/excel_import_utility/vehicle",
          },
          {
            title: "Spare Purchase Register |",
            key: "18.2.3",
            url: "/autovyn/excel_import_utility/spare",
          },
          {
            title: "Workshop Import |",
            key: "18.2.4",
            url: "/autovyn/excel_import_utility/workshop",
          },
          {
            title: "Summary Import |",
            key: "18.2.5",
            url: "/autovyn/excel_import_utility/summary",
          },
          {
            title: "Purchase Summary Import |",
            key: "18.2.6",
            url: "/autovyn/excel_import_utility/purcSummary",
          },
        ],
      },
    ],
  },
  {
    title: "Auto Net",
    url: "/autovyn/Auto_Net",
    // ShortCut: "alt+z",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear mt-4">
        <MdAutoMode size={30} className="" title="Auto_Net" />
      </div>
    ),
    key: "21",
    children: [
      {
        title: "Spare Part |",
        key: "21.1",
        url: "/autovyn/Auto_Net/Box",
        children: [
          {
            title: "Processflow",
            key: "21.1.7",
            Abbr: "Processflow |",
            Home_Visible: 1,
            url: "/autovyn/Auto_Net/Processflow",
          },
          {
            title: "Purchase Entry |",
            key: "21.1.1",
            url: "/autovyn/Auto_Net/Purchase_Entry",
          },
          {
            title: "Purchase Entry View |",
            key: "21.1.2",
            url: "/autovyn/Auto_Net/Purchase_View",
          },
          {
            title: "Cash Sale Counter |",
            key: "21.1.3",
            url: "/autovyn/Auto_Net/Cash_Sale_Counter",
          },
          {
            title: "Cash Sale Counter View |",
            key: "21.1.4",
            url: "/autovyn/Auto_Net/Cash_Sale_Counter/CashSaleCounterView",
          },
          {
            title: "Credit Sale Counter |",
            key: "21.1.5",
            url: "/autovyn/Auto_Net/Credit_Sale_Counter",
          },
          {
            title: "Credit Sale Counter View |",
            key: "21.1.6",
            url: "/autovyn/Auto_Net/Credit_Sale_Counter/Credit_Sale_Counter_View",
          },


        ],
      },

    ],
  },
];
