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
export const Whatsapp = [
  {
    title: "Dashboard",
    url: "/autovyn/dashboards",
    ShortCut: "alt+d",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        {/* <GrUserAdmin size={30} className="" title="Presale" /> */}
        <MdDashboard size={30} className="" title="Dashboard" />
        {/* <FaCar size={30} className="" title="Presale" /> */}
      </div>
    ),
    key: "11",
    children: [
      {
        title: "Sales Dashboards",
        key: "11.1",
        url: "/autovyn/dashboards/Sales_Dashboards",
      
      },
      {
        title: "Workshop Dashboards",
        key: "11.2",
        url: "/autovyn/dashboards/Workshop_Dashboards",
       
      },
      {
        title: "Bodyshop Dashboards",
        key: "11.3",
        url: "/autovyn/dashboards/Bodyshop_Dashboards",
     
      },
      {
        title: "HRMS Dashboards",
        key: "11.4",
        url: "/autovyn/dashboards/HRMS_Dashboards",
       
      },
      {
        title: "Other Dashboards",
        key: "11.5",
        url: "/autovyn/dashboards/Other_Dashboards",
       
      },
      {
        title: "Workshop MIS",
        key: "99.2",
        url: "/autovyn/dashboards/Workshop_MIS",
       
      },
      {
        title: "Bodyshop MIS",
        key: "99.3",
        url: "/autovyn/dashboards/Bodyshop_MIS",
      
      },
    ],
  },
  
  {
    title: "Bank Connect",
    url: "/autovyn/Bank_Connect",
    ShortCut: "alt+i",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <RiBankFill size={30} className="" title="Insurance" />
      </div>
    ),
    key: "20",
    children: [
      {
        title: "Payment's",
        key: "1.8",
        url: "/autovyn/Bank_Connect/Payment_chart",
       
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
        <FaClipboardCheck size={30} className="" title="Presale" />
        {/* <FaCar size={30} className="" title="Presale" /> */}
      </div>
    ),
    key: "9",
    children: [
     

      {
        title: "Lead Management",
        key: "9.1",
        url: "/autovyn/preSales/quotation",
       
      },
      {
        title: "Discount Approval",
        key: "1.1",
        url: "/autovyn/preSales/discount",
      
      },
      {
        title: "Manual Discount",
        key: "1.12",
        ShortCut: "alt+a",
        url: "/autovyn/preSales/manualdiscount",
      
      },
      {
        title: "Booking Allotment",
        key: "9.2",
        url: "/autovyn/preSales/bookingAllotment",
    
      },
      {
        title: "Booking Refund",
        key: "1.11",
        url: "/autovyn/preSales/bookingrefund",
        
      },

      {
        title: "Customer Deal Sheet",
        Abbr: "Deal Sheet",
        Home_Visible: 1,
        key: "9.10",
        url: "/autovyn/preSales/Customer_Deal_Sheet",
     
      },

      {
        title: "Vehicle Delivery Tracker",
        key: "9.4",
        url: "/autovyn/preSales/Vehicle_Delivery_Tracker",

      },
      {
        title: "Manual Gatepass",
        key: "9.12",
        url: "/autovyn/preSales/Manual_Gatepass_chart",
    
      },
      {
        title: "Stock Management",
        key: "9.8",
        url: "/autovyn/preSales/Stock_Management",
    
      },
      {
        title: "New Car Audit",
        key: "9.6",
        url: "/autovyn/preSales/New_Car_Audit",
      
      },
      {
        title: "Customer Payment Tracker",
        key: "9.9",
        url: "/autovyn/preSales/Customer_Payment_Tracker",
    
      },

      {
        title: "RTO",
        key: "9.14",
        url: "/autovyn/preSales/Rto_chart",
      
      },
    ],
  },
  {
    title: "Sales",
    url: "/autovyn/sales",
    ShortCut: "alt+l",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaTag size={30} className="" title="Sales" />
      </div>
    ),
    key: "17",
    children: [
      {
        title: "MGA Approval (Post Delivery)",
        key: "10.1.1",
        url: "/autovyn/sales/MGA_Approval",
    
      },
      {
        title: "Inventory Management",
        key: "1.13",
        url: "/autovyn/sales/Inventory_chart",
     
      },
      {
        title: "Cost Sheet (ICM)",
        key: "17.1",
        url: "/autovyn/sales/ICM_Cost_Sheet",
       
      },
      {
        title: "Manual Invoice",
        key: "17.2",
        url: "/autovyn/sales/Manual_Invoice",
       
      },
      {
        title: "MSIL Offer Upload",
        key: "17.4",
        url: "/autovyn/sales/MSIL_Offer_Upload",
    
      },
      {
        title: "Finance Payout",
        key: "1.2",
        url: "/autovyn/sales/Finance_Payout",

      },
      {
        title: "MSIL RECEIVABLE",
        key: "17.5",
        url: "/autovyn/sales/MSIL_RECEIVABLE",
      
      },
      {
        title: "Reports",
        key: "17.3",
        url: "/autovyn/sales/Reports",
       
      },
    ],
  },
  {
    title: "Payroll",
    url: "/autovyn/payroll",
    ShortCut: "alt+y",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaUsers size={30} className="" title="Payroll" />
      </div>
    ),
    key: "2",
    children: [
      {
        title: "Masters",
        key: "2.1",
        url: "/autovyn/payroll/Master",
    
      },
      {
        title: "Recruitment Process",
        key: "2.2",
        url: "/autovyn/payroll/Recruitment_Process",
    
      },
      {
        title: "OnBoarding",
        key: "2.3",
        url: "/autovyn/payroll/OnBoarding",
     
      },
      {
        title: "HCM",
        key: "2.4",
        url: "/autovyn/payroll/HCM",
      
      },
      {
        title: "Attendance Punch",
        key: "2.5",
        url: "/autovyn/payroll/Attendance_Punch",
        
      },
      {
        title: "ARS",
        key: "2.6",
        url: "/autovyn/payroll/ARS",
   
      },
      {
        title: "Payroll",
        key: "2.8",
        url: "/autovyn/payroll/Payroll",
        
      },
      {
        title: "Reports",
        key: "2.16",
        url: "/autovyn/payroll/reports",
      
      },
      {
        title: "Excel Import",
        key: "2.7",
        url: "/autovyn/payroll/Excel_Import",
  
      },
      {
        title: "Compliance",
        key: "2.9",
        url: "/autovyn/payroll/Compliance",
     
      },
      {
        title: "Loan & Advance",
        key: "2.15",
        url: "/autovyn/payroll/Loan_&_Advance",
   
      },
      {
        title: "Travel Claims", //Employee Hiraricy
        key: "2.14",
        url: "/autovyn/payroll/Travel_Claims",
      
      },
      {
        title: "Employee Gatepass",
        key: "2.12",
        url: "/autovyn/payroll/Employee_Gatepass",
       
      },
      {
        title: "Employee Exit Process",
        key: "2.13",
        url: "/autovyn/payroll/Employee_Exit_Process",
      
      },
    ],
  },
  {
    title: "Insurance",
    url: "/autovyn/insurance",
    ShortCut: "alt+i",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaShieldAlt size={30} className="" title="Insurance" />
      </div>
    ),
    key: "3",
    children: [
      {
        title: "Entry Section",
        key: "3.1",
        url: "/autovyn/insurance/Entry_Section",
    
      },

      {
        title: "CRE Management",
        key: "3.2",
        url: "/autovyn/insurance/CRE_Management",
    
      },
      {
        title: "CRE Work",
        key: "3.4",
        url: "/autovyn/insurance/CRE_Work",
       
      },
      {
        title: "Manager View",
        key: "3.7",
        url: "/autovyn/insurance/Manager_View",
       
      },
      {
        title: "Dashboards",
        key: "3.3",
        url: "/autovyn/insurance/Dashboards",
        
      },
      {
        title: "Reports",
        key: "3.6",
        url: "/autovyn/insurance/Reports",
        
      },
    ],
  },
  {
    title: "Service",
    url: "/autovyn/service",
    ShortCut: "alt+w",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaTools size={30} className="" title="Service" />
      </div>
    ),
    key: "4",
    children: [
      {
        title: "Bodyshop Claim",
        key: "4.2",
        url: "/autovyn/service/Bodyshop_Claim",
       
      },
      {
        title: "WorkShop Management",
        key: "4.7",
        url: "/autovyn/service/JobCard/Box",
       
      },
      {
        title: "Parts Tracker",
        key: "4.3",
        url: "/autovyn/service/Parts_Tracker",
       
      },
      {
        title: "Part Suggestive Order",
        key: "4.4",
        url: "/autovyn/service/Part_Suggestive_Order",
      
      },
      {
        title: "Pick & Drop Collection",
        key: "4.5",
        url: "/autovyn/service/Pick_Drop_Collection",
      
      },
      {
        title: "Master",
        key: "4.8",
        url: "/autovyn/service/PartMaster/PartMasterBox",
      
      },
      {
        title: "Service Offer",
        key: "4.1",
        url: "/autovyn/service/Service_Offer",
       
      },
   
    ],
  },
  {
    title: "True Value",
    ShortCut: "alt+t",

    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaBalanceScale size={30} className="" title="True Value" />
      </div>
    ),
    url: "/autovyn/truevalue",
    key: "5",
    children: [
      {
        title: "TrueValue Dms",
        key: "5.1",
        url: "/autovyn/truevalue/TrueValue_Dms",
      
      },
      {
        title: "TrueValue Manual",
        key: "5.2",
        url: "/autovyn/truevalue/TrueValue_Manual",
      
      },
      {
        title: "Vehicle Transfer In/Out",
        key: "5.3",
        url: "/autovyn/truevalue/VehicleTransferInout",
    
      },
    ],
  },
  {
    title: "Incentive",
    url: "/autovyn/incentive",
    ShortCut: "alt+c",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <FaBoxOpen size={30} className="" title="Incentive" />
      </div>
    ),
    key: "6",
    children: [
      {
        title: "Incentive",
        key: "6.1",
        url: "/autovyn/incentive/Incentive",
    
      },
      {
        title: "Workshop Incentive",
        key: "6.2",
        url: "/autovyn/incentive/Workshop_Incentive",
       
      },
    ],
  },
  {
    title: "Asset",
    url: "/autovyn/asset",
    ShortCut: "alt+k",
    icon: (
      <div className="h-10 w-10 flex items-center justify-center rounded-lg cursor-pointer hover:text-gray-800 hover:duration-300 hover:ease-linear ">
        <AiOutlineAudit size={30} className="" title="Asset" />
      </div>
    ),
    key: "7",
    children: [
      {
        title: "Masters",
        key: "7.1",
        url: "/autovyn/asset/Masters",
      
      },
      {
        title: "View Section",
        key: "7.2",
        url: "/autovyn/asset/View_Section",
      
      },

      {
        title: "Employee Asset",
        key: "7.3",
        url: "/autovyn/asset/Employee_Asset",
    
      },
       {
        title: "Asset Branch Transfer",
        key: "7.6",
        url: "/autovyn/asset/Asset_Branch_Transfer",
   
      },
      {
        title: "Asset Pooling and Reallocation",
        key: "7.11",
        url: "/autovyn/asset/Asset_Pooling_and_Reallocation",
      
      },
      {
        title: "Asset Service",
        key: "7.9",
        url: "/autovyn/asset/Asset_Service",
           },
      {
        title: "Asset Reminders",
        key: "7.10",
        url: "/autovyn/asset/Asset_Reminders",
       
      },
      {
        title: "DashBoards",
        key: "7.7",
        url: "/autovyn/asset/DashBoards",
      
      },
      {
        title: "Report",
        key: "7.8",
        url: "/autovyn/asset/Report",
     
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
        title: "Masters",
        key: "12.4",
        url: "/autovyn/Purchase/Masters",
    
      },
      {
        title: "Purchase Request",
        key: "12.1",
        url: "/autovyn/Purchase/Purchase_Request",
      
      },
      {
        title: "Purchase Order",
        key: "12.2",
        url: "/autovyn/Purchase/Purchase_Order",
     
      },
      {
        title: "Purchase Entry",
        key: "12.3",
        url: "/autovyn/Purchase/Purchase_Entry",
      
      },
      {
        title: "Reports",
        key: "12.5",
        url: "/autovyn/Purchase/Reports",
     
      },
    ],
  },
  
  {
    title: "Expense Management",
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
        title: "Expense Mng't",
        key: "2.11",
        url: "/autovyn/expense/Expense_Mng",
     
      },
    ],
  },
  {
    title: "Demo Car Gatepass",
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
        title: "Demo GatePass",
        key: "2.10",
        url: "/autovyn/Demo_Car_Gatepass/Demo_Chart",
        
      },
      {
        title: "Fuel Management",
        key: "1.7",
        url: "/autovyn/Demo_Car_Gatepass/Fuel_chart",
      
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
        title: "Petty Cash",
        key: "1.4",
        url: "/autovyn/account/Petty_chart",
  
      },

      {
        title: "Budget",
        key: "1.6",
        url: "/autovyn/account/Budget_chart",
      
      },
      
      {
        title: "Ledger Master",
        key: "1.9",
        url: "/autovyn/account/Ledger_chart",
       
      },
      {
        title: "Voucher",
        key: "1.10",
        url: "/autovyn/account/Voucher_chart",
        
      },
      
      {
        title: "Daily Cash Updation",
        key: "1.14",
        url: "/autovyn/account/Dailycash_chart",
 
      },
      {
        title: "Masters",
        key: "1.15",
        url: "/autovyn/account/Masters",
        
      },
      {
        title: "Voucher",
        key: "1.16",
        url: "/autovyn/account/Voucher",
    
      },
      {
        title: "Financial View",
        key: "1.17",
        url: "/autovyn/account/Financial_View",
     
      },
      {
        title: "Financial Reports",
        key: "1.18",
        url: "/autovyn/account/Financial_Reports",
        
      },
      {
        title: "BRS",
        key: "1.19",
        url: "/autovyn/account/BRS",
      
      },
      {
        title: "GSTR",
        key: "1.20",
        url: "/autovyn/account/GSTR",
       
      },
      {
        title: "TDS - TCS",
        key: "1.21",
        url: "/autovyn/account/TDS_TCS",
      
      },
     
    ],
  },
 

];
